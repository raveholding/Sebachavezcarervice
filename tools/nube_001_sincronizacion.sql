-- SebaChavez Car Service · Nube (opción A: sincronización por registro)
-- Pegar completo en el SQL Editor de Supabase y apretar Run.

-- 1) Talleres y miembros (login con Supabase Auth, un usuario por persona)
create table public.talleres (
  id uuid primary key default gen_random_uuid(),
  nombre text not null,
  creado timestamptz not null default now()
);

create type public.rol_taller as enum ('dueno','jefe','recepcion','mecanico','limpieza');

create table public.miembros (
  taller_id uuid not null references public.talleres(id) on delete cascade,
  user_id   uuid not null references auth.users(id) on delete cascade,
  rol       public.rol_taller not null,
  nombre    text not null default '',
  app_user_id text,            -- id del usuario dentro de la app (DB.users[].id, ej. 'u1')
  activo    boolean not null default true,
  primary key (taller_id, user_id)
);
create index on public.miembros(user_id);

-- Funciones auxiliares para RLS (security definer para no recursar en RLS de miembros)
create or replace function public.es_miembro(t uuid) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists(select 1 from public.miembros m
                where m.taller_id = t and m.user_id = (select auth.uid()) and m.activo)
$$;
create or replace function public.rol_en(t uuid) returns public.rol_taller
language sql stable security definer set search_path = '' as $$
  select m.rol from public.miembros m
  where m.taller_id = t and m.user_id = (select auth.uid()) and m.activo
$$;

-- 2) Registros: una fila por elemento de cada colección de la app
--    coleccion = 'clientes' | 'vehs' | 'ots' | 'repuestos' | 'ventas' | 'turnos' | 'provs' | 'ocs' |
--                'cajas' | 'movs' | 'kardex' | 'audit' | 'garantias' | 'tareas' | ... | 'meta'
--    'meta' guarda los objetos sueltos: cfg, turno, listas (rubrosRep, marcas, rubrosFin).
create table public.registros (
  taller_id  uuid not null references public.talleres(id) on delete cascade,
  coleccion  text not null check (coleccion ~ '^[a-zA-Z][a-zA-Z0-9_]{0,40}$'),
  id         text not null check (length(id) between 1 and 80),
  data       jsonb not null,
  borrado    boolean not null default false,
  version    bigint not null default 1,
  actualizado timestamptz not null default now(),
  actualizado_por uuid default auth.uid(),
  primary key (taller_id, coleccion, id)
);
-- Para bajar cambios: "dame todo lo modificado desde mi última sincronización"
create index registros_sync_idx on public.registros(taller_id, actualizado);

-- La hora y la versión las pone el servidor (no confiar en el reloj de cada equipo)
create or replace function public.registros_tocar() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.actualizado := clock_timestamp();
  new.actualizado_por := auth.uid();
  if tg_op = 'UPDATE' then new.version := old.version + 1; end if;
  return new;
end $$;
create trigger registros_tocar before insert or update on public.registros
for each row execute function public.registros_tocar();

alter table public.talleres  enable row level security;
alter table public.miembros  enable row level security;
alter table public.registros enable row level security;

create policy "ver mi taller" on public.talleres for select to authenticated
  using (public.es_miembro(id));
create policy "ver miembros de mi taller" on public.miembros for select to authenticated
  using (public.es_miembro(taller_id));
create policy "dueño gestiona miembros" on public.miembros for all to authenticated
  using (public.rol_en(taller_id) = 'dueno') with check (public.rol_en(taller_id) = 'dueno');

create policy "leer registros" on public.registros for select to authenticated
  using (public.es_miembro(taller_id));
create policy "crear registros" on public.registros for insert to authenticated
  with check (public.es_miembro(taller_id));
create policy "editar registros" on public.registros for update to authenticated
  using (public.es_miembro(taller_id)) with check (public.es_miembro(taller_id));
-- Sin política de DELETE: se borra con borrado=true para que el borrado llegue a todos los equipos.

-- 3) Numeración sin choques entre equipos (OT, turnos, OC, ventas…)
create table public.numeradores (
  taller_id uuid not null references public.talleres(id) on delete cascade,
  tipo text not null,
  ultimo bigint not null default 0,
  primary key (taller_id, tipo)
);
alter table public.numeradores enable row level security;
create policy "leer numeradores" on public.numeradores for select to authenticated
  using (public.es_miembro(taller_id));

create or replace function public.siguiente_numero(t uuid, p_tipo text) returns bigint
language plpgsql security definer set search_path = '' as $$
declare n bigint;
begin
  if not public.es_miembro(t) then raise exception 'sin acceso'; end if;
  insert into public.numeradores(taller_id, tipo, ultimo) values (t, p_tipo, 1)
  on conflict (taller_id, tipo) do update set ultimo = public.numeradores.ultimo + 1
  returning ultimo into n;
  return n;
end $$;
revoke all on function public.siguiente_numero(uuid, text) from public, anon;
grant execute on function public.siguiente_numero(uuid, text) to authenticated;

-- 4) Menú digital público: pedidos y turnos online (alta anónima, sin lectura)
create table public.pedidos_publicos (
  id uuid primary key default gen_random_uuid(),
  taller_id uuid not null references public.talleres(id) on delete cascade,
  tipo text not null check (tipo in ('pedido','turno','club')),
  data jsonb not null check (pg_column_size(data) < 20000),
  creado timestamptz not null default now(),
  procesado boolean not null default false
);
alter table public.pedidos_publicos enable row level security;
create policy "público envía" on public.pedidos_publicos for insert to anon, authenticated
  with check (procesado = false);
create policy "taller lee" on public.pedidos_publicos for select to authenticated
  using (public.es_miembro(taller_id));
create policy "taller marca procesado" on public.pedidos_publicos for update to authenticated
  using (public.es_miembro(taller_id)) with check (public.es_miembro(taller_id));

-- 5) Cambios en vivo entre equipos
alter publication supabase_realtime add table public.registros, public.pedidos_publicos;

-- 6) Fotos de diagnóstico (bucket privado, carpeta = id del taller)
insert into storage.buckets (id, name, public) values ('fotos', 'fotos', false)
on conflict (id) do nothing;
create policy "fotos del taller: leer" on storage.objects for select to authenticated
  using (bucket_id = 'fotos' and public.es_miembro(((storage.foldername(name))[1])::uuid));
create policy "fotos del taller: subir" on storage.objects for insert to authenticated
  with check (bucket_id = 'fotos' and public.es_miembro(((storage.foldername(name))[1])::uuid));
