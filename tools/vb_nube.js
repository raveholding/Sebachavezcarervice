/* ===== Nube (Supabase) · sincronización por registro =====
   - El sistema sigue guardando todo en el equipo (funciona sin internet).
   - Cada elemento de cada lista (cliente, OT, repuesto, venta…) es una fila de public.registros.
   - Sube lo que cambió y baja lo que cambiaron otros equipos cada 15 s, al volver internet y después de guardar.
   - Conflictos: gana el cambio del equipo que todavía no subió (último en subir gana, por registro).
   - Menú digital público: los pedidos y turnos online se mandan a public.pedidos_publicos y llegan a todos los equipos.
   Sólo para el sistema real (no en #practica). Configuración: NUBE_URL, NUBE_KEY (clave publicable) y NUBE_TALLER. */
const NUBE_URL='https://mkzygcblwurwfsytdzwx.supabase.co';
const NUBE_KEY='__NUBE_KEY__';
const NUBE_TALLER='__NUBE_TALLER__';
const NUBE_ON=MODO==='real'&&!/^__/.test(NUBE_KEY)&&!/^__/.test(NUBE_TALLER);
const NUBE_LS='sbcs_nube_'+MODO, NUBE_HS='sbcs_nube_hash_'+MODO;
const NUBE_UNSHIFT=new Set(['audit','entregas','garantias','ots','pedidos','ptsMov','solic','ventas']);
const NUBE_SKIP=new Set(['ver','modo','undoPrecios']);
const NUBE={s:null,hs:{},busy:false,est:'off',err:'',t:0,pend:0,timer:0};
try{NUBE.s=JSON.parse(localStorage.getItem(NUBE_LS)||'null')}catch(e){}
try{NUBE.hs=JSON.parse(localStorage.getItem(NUBE_HS)||'{}')||{}}catch(e){}
function nubeGuardarEstado(){try{localStorage.setItem(NUBE_LS,JSON.stringify(NUBE.s));localStorage.setItem(NUBE_HS,JSON.stringify(NUBE.hs))}catch(e){}}
function nubeHash(str){let a=5381,b=52711;for(let i=0;i<str.length;i++){const c=str.charCodeAt(i);a=((a<<5)+a)^c;b=((b<<5)+b)^c}return (a>>>0).toString(36)+(b>>>0).toString(36)+str.length.toString(36)}
const NUBE_SEP='\u0001';

/* --- DB → registros {clave:{col,id,data,j}} --- */
function nubeRegistros(){const R={};
 Object.keys(DB).forEach(k=>{if(NUBE_SKIP.has(k))return;const v=DB[k];
  if(Array.isArray(v)&&v.every(x=>x&&typeof x==='object'&&!Array.isArray(x))){
   v.forEach(x=>{const j=JSON.stringify(x);const id=x.id!=null&&x.id!==''?String(x.id).slice(0,80):'h'+nubeHash(j);R[k+NUBE_SEP+id]={col:k,id,data:x,j}})}
  else{const j=JSON.stringify(v===undefined?null:v);R['meta'+NUBE_SEP+k]={col:'meta',id:k,data:v,j}}});
 return R}

/* --- HTTP --- */
const NUBE_SINRESP='No se pudo llegar a la nube. Revisá que haya internet y que el proyecto de Supabase esté activo (no pausado).';
async function nubeFetch(u,o){try{return await fetch(u,o)}catch(e){throw new Error(NUBE_SINRESP)}}
async function nubeHttp(path,o){o=o||{};const hd=Object.assign({apikey:NUBE_KEY,'Content-Type':'application/json'},o.headers||{});
 if(!o.anon&&NUBE.s&&NUBE.s.token)hd.Authorization='Bearer '+NUBE.s.token;
 let r=await nubeFetch(NUBE_URL+path,{method:o.method||'GET',headers:hd,body:o.body?JSON.stringify(o.body):undefined});
 if(r.status===401&&!o.anon&&!o.retry&&NUBE.s&&NUBE.s.refresh){await nubeRefrescar();return nubeHttp(path,Object.assign({},o,{retry:true}))}
 if(!r.ok){let m='';try{const j=await r.json();m=j.msg||j.message||j.error_description||j.error||''}catch(e){}throw new Error(m||('Error '+r.status))}
 const tx=await r.text();return tx?JSON.parse(tx):null}
async function nubeRefrescar(){const r=await nubeFetch(NUBE_URL+'/auth/v1/token?grant_type=refresh_token',{method:'POST',headers:{apikey:NUBE_KEY,'Content-Type':'application/json'},body:JSON.stringify({refresh_token:NUBE.s.refresh})});
 if(!r.ok){NUBE.s.token='';NUBE.est='login';nubeGuardarEstado();throw new Error('La sesión de la nube venció: volvé a conectar.')}
 const j=await r.json();NUBE.s.token=j.access_token;NUBE.s.refresh=j.refresh_token;nubeGuardarEstado()}

/* --- Conectar este equipo --- */
async function nubeConectar(mail,pass){
 const r=await nubeFetch(NUBE_URL+'/auth/v1/token?grant_type=password',{method:'POST',headers:{apikey:NUBE_KEY,'Content-Type':'application/json'},body:JSON.stringify({email:mail,password:pass})});
 if(!r.ok)throw new Error('Correo o contraseña de la nube incorrectos.');
 const j=await r.json();NUBE.s={token:j.access_token,refresh:j.refresh_token,uid:j.user&&j.user.id,mail,cursor:'',taller:NUBE_TALLER};
 const m=await nubeHttp('/rest/v1/miembros?select=taller_id,rol&taller_id=eq.'+NUBE_TALLER+'&user_id=eq.'+NUBE.s.uid+'&activo=is.true');
 if(!m||!m.length){NUBE.s=null;nubeGuardarEstado();throw new Error('Esa cuenta no tiene acceso a este taller.')}
 const n=await nubeHttp('/rest/v1/registros?select=id&taller_id=eq.'+NUBE_TALLER+'&limit=1');
 const nubeVacia=!n||!n.length, localVacio=!DB.clientes.length&&!DB.repuestos.length&&!DB.ots.length&&!DB.ventas.length;
 NUBE.hs={};
 if(nubeVacia){NUBE.s.modoInicial='subir'}
 else if(localVacio){NUBE.s.modoInicial='bajar'}
 else NUBE.s.modoInicial='preguntar';
 nubeGuardarEstado();return NUBE.s.modoInicial}
function nubeDesconectar(){NUBE.s=null;NUBE.hs={};NUBE.est='off';nubeGuardarEstado();nubeChip()}

/* --- Bajar cambios --- */
function nubeAplicar(row,R){const key=row.coleccion+NUBE_SEP+row.id,loc=R[key];
 if(loc&&NUBE.hs[key]!==undefined&&nubeHash(loc.j)!==NUBE.hs[key])return false; // cambio local sin subir: gana el local
 if(!loc&&NUBE.hs[key]!==undefined&&!row.borrado)return false; // borrado local sin subir
 const j=JSON.stringify(row.data);
 if(row.coleccion==='meta'){
  if(row.borrado)return false;
  if(loc&&loc.j===j){NUBE.hs[key]=nubeHash(j);return false}
  if(row.id==='seq'&&DB.seq&&row.data&&typeof row.data==='object'){const s=Object.assign({},row.data);Object.keys(DB.seq).forEach(k=>{s[k]=Math.max(+DB.seq[k]||0,+s[k]||0)});DB.seq=s}
  else DB[row.id]=row.data;
  NUBE.hs[key]=nubeHash(j);return true}
 if(!Array.isArray(DB[row.coleccion]))DB[row.coleccion]=[];const arr=DB[row.coleccion];
 const ix=loc?arr.indexOf(loc.data):-1;
 if(row.borrado){if(ix>=0)arr.splice(ix,1);delete NUBE.hs[key];return ix>=0}
 if(loc&&loc.j===j){NUBE.hs[key]=nubeHash(j);return false}
 if(ix>=0)arr[ix]=row.data;else if(NUBE_UNSHIFT.has(row.coleccion))arr.unshift(row.data);else arr.push(row.data);
 NUBE.hs[key]=nubeHash(j);return true}
async function nubeBajar(){let cambios=0,desde=NUBE.s.cursor||'';
 // primera página con 30 s de solapamiento por si un cambio se guardó con hora anterior al último leído
 let d=desde?new Date(new Date(desde).getTime()-30000).toISOString():'';
 for(let vuelta=0;vuelta<500;vuelta++){
  const rows=await nubeHttp('/rest/v1/registros?select=coleccion,id,data,borrado,actualizado&taller_id=eq.'+NUBE_TALLER+(d?'&actualizado=gt.'+encodeURIComponent(d):'')+'&order=actualizado.asc&limit=1000');
  if(!rows||!rows.length)break;
  const R=nubeRegistros();rows.forEach(r=>{if(nubeAplicar(r,R))cambios++});
  const ult=rows[rows.length-1].actualizado;if(!desde||ult>desde)desde=ult;
  if(rows.length<1000)break;d=ult}
 if(desde)NUBE.s.cursor=desde;
 if(cambios){try{migrar(DB)}catch(e){}NUBE_SAVE0();if(ME){const u=userOf(ME.id);if(u)ME=u}nubeRepintar()}
 return cambios}
function nubeRepintar(){const m=$('#modal');if(m&&!m.hidden){NUBE.repintar=true;return}try{if(typeof renderView==='function'&&ME)renderView()}catch(e){}}

/* --- Subir cambios --- */
async function nubeSubir(){const R=nubeRegistros(),rows=[],hs={};
 Object.keys(R).forEach(k=>{const h2=nubeHash(R[k].j);if(NUBE.hs[k]!==h2){rows.push({taller_id:NUBE_TALLER,coleccion:R[k].col,id:R[k].id,data:R[k].data===undefined?null:R[k].data,borrado:false});hs[k]=h2}});
 Object.keys(NUBE.hs).forEach(k=>{if(!R[k]){const p=k.split(NUBE_SEP);rows.push({taller_id:NUBE_TALLER,coleccion:p[0],id:p[1],data:{},borrado:true});hs[k]=null}});
 NUBE.pend=rows.length;
 for(let i=0;i<rows.length;i+=200){const lote=rows.slice(i,i+200);
  await nubeHttp('/rest/v1/registros?on_conflict=taller_id,coleccion,id',{method:'POST',body:lote,headers:{Prefer:'resolution=merge-duplicates,return=minimal'}});
  lote.forEach(r=>{const k=r.coleccion+NUBE_SEP+r.id;if(hs[k]===null)delete NUBE.hs[k];else NUBE.hs[k]=hs[k]});NUBE.pend=Math.max(0,rows.length-i-200);nubeGuardarEstado()}
 return rows.length}

/* --- Pedidos y turnos del menú público --- */
async function nubeTraerPedidos(){const rows=await nubeHttp('/rest/v1/pedidos_publicos?select=id,tipo,data&taller_id=eq.'+NUBE_TALLER+'&procesado=is.false&order=creado.asc&limit=200');
 if(!rows||!rows.length)return 0;let n=0;
 rows.forEach(r=>{const d=r.data||{};const col=r.tipo==='turno'?'solic':'pedidos';if(!Array.isArray(DB[col]))DB[col]=[];
  if(!DB[col].some(x=>x.id===d.id)){const s=col==='solic'?'sol':'ped';DB.seq[s]=(DB.seq[s]||0)+1;d.num=DB.seq[s];DB[col].unshift(d);n++}});
 if(n){NUBE_SAVE0();nubeRepintar();try{renderShellBadge()}catch(e){}toast(n===1?'Llegó un pedido o turno del menú digital.':'Llegaron '+n+' pedidos o turnos del menú digital.')}
 await nubeHttp('/rest/v1/pedidos_publicos?id=in.('+rows.map(r=>r.id).join(',')+')',{method:'PATCH',body:{procesado:true},headers:{Prefer:'return=minimal'}});
 return n}
async function nubeEnviarPublico(){if(!Array.isArray(DB.pedidos)&&!Array.isArray(DB.solic))return;
 const env=[];(DB.pedidos||[]).forEach(p=>{if(!p.nubeEnv)env.push(['pedido',p])});(DB.solic||[]).forEach(p=>{if(!p.nubeEnv)env.push(['turno',p])});
 for(const [tipo,p] of env){try{const d=Object.assign({},p);delete d.nubeEnv;
  await nubeHttp('/rest/v1/pedidos_publicos',{method:'POST',anon:true,body:{taller_id:NUBE_TALLER,tipo,data:d},headers:{Prefer:'return=minimal'}});p.nubeEnv=true}catch(e){}}
 if(env.length)NUBE_SAVE0()}

/* --- Ciclo --- */
function nubeSync(manual){if(!NUBE_ON||!NUBE.s||!NUBE.s.token)return Promise.resolve();
 // si ya hay una sincronización en curso, se encadena otra al terminar (para no perder cambios recientes)
 if(NUBE.busy){NUBE.otra=NUBE.otra||NUBE.run.then(()=>{NUBE.otra=null;return nubeSync(manual)});return NUBE.otra}
 NUBE.run=nubeSync1(manual);return NUBE.run}
async function nubeSync1(manual){if(!navigator.onLine){NUBE.est='sinred';nubeChip();return}
 NUBE.busy=true;NUBE.est='sync';nubeChip();
 try{
  if(NUBE.s.modoInicial==='preguntar'){NUBE.est='off';nubePreguntarInicial();return}
  if(NUBE.s.modoInicial==='bajar'){NUBE.s.cursor='';await nubeBajar();NUBE.s.modoInicial='';nubeGuardarEstado()}
  else if(NUBE.s.modoInicial==='subir'){NUBE.hs={};NUBE.s.modoInicial='';await nubeSubir();await nubeBajar()}
  else{await nubeBajar();await nubeSubir()}
  await nubeTraerPedidos();
  NUBE.est='ok';NUBE.err='';NUBE.t=Date.now();nubeGuardarEstado();if(manual)toast('Sincronizado con la nube.')}
 catch(e){NUBE.est=NUBE.s&&NUBE.s.token?'error':'login';NUBE.err=e.message||String(e);if(manual)toast('Nube: '+NUBE.err,1)}
 finally{NUBE.busy=false;nubeChip()}}
function nubePreguntarInicial(){
 modal({title:'Primera conexión a la nube',hideOk:true,cancel:false,body:'<p>Este equipo ya tiene datos y la nube también. ¿Con cuáles seguimos?</p>'+
  '<p class="sm">• <b>Usar los de la nube</b>: este equipo baja los datos de la nube. Antes se guarda una copia automática de lo que hay acá.<br>• <b>Subir los de este equipo</b>: los datos de este equipo se suman a la nube (si un mismo registro está en los dos, queda el de este equipo).</p>'+
  '<div class="row"><button class="btn pri" data-act="nubeini" data-m="bajar">Usar los de la nube</button><button class="btn" data-act="nubeini" data-m="subir">Subir los de este equipo</button></div>'})}
ACT.nubeini=d=>{if(!NUBE.s)return;
 if(d.m==='bajar'){try{if(typeof snapSave==='function')snapSave('Antes de bajar los datos de la nube')}catch(e){}
  const keep=MODO==='practica'?seed():seedReal();Object.keys(DB).forEach(k=>{if(!NUBE_SKIP.has(k)&&k!=='users'&&k!=='cfg')DB[k]=keep[k]});NUBE.hs={}}
 NUBE.s.modoInicial=d.m;nubeGuardarEstado();$('#modal').hidden=true;nubeSync(true)};

/* --- Estado visible --- */
function nubeChip(){if(!NUBE_ON||/menu/i.test(location.hash))return;let c=$('#nubechip');
 if(!c){c=document.createElement('button');c.id='nubechip';c.className='btn s';c.setAttribute('data-act','nubeabrir');
  c.style.cssText='position:fixed;left:10px;bottom:10px;z-index:50;min-height:36px;padding:4px 10px;border-radius:18px;font-size:.85rem;box-shadow:0 1px 4px rgba(0,0,0,.18)';document.body.appendChild(c)}
 c.hidden=!ME;
 const t={off:'☁ Sin conectar',login:'☁ Volver a conectar',sync:'☁ Sincronizando…',ok:'☁ En la nube',sinred:'☁ Sin internet: se sube al volver',error:'☁ Error de nube'}[NUBE.s&&NUBE.s.token?NUBE.est==='off'?'ok':NUBE.est:(NUBE.s?'login':'off')]||'☁';
 c.textContent=t;c.title=NUBE.err||'';c.setAttribute('aria-label','Estado de la nube: '+t)}
ACT.nubeabrir=()=>{const con=NUBE.s&&NUBE.s.token,duen=ME&&ME.rol==='dueno';
 let b='<p>Los datos de este sistema se guardan en el equipo y, si está conectado, también en la nube del taller para que todos los equipos vean lo mismo.</p>';
 if(con){b+='<p><b>Conectado</b> como '+h(NUBE.s.mail||'')+'.<br>Última sincronización: '+(NUBE.t?new Date(NUBE.t).toLocaleTimeString('es-AR'):'todavía no')+(NUBE.err?'<br><span style="color:var(--bad)">'+h(NUBE.err)+'</span>':'')+'</p>'+
  '<div class="row"><button class="btn pri" data-act="nubeya">Sincronizar ahora</button>'+(duen?'<button class="btn" data-act="nubesalir">Desconectar este equipo</button>':'')+'</div>'}
 else if(duen){b+='<p class="sm">Ingresá el correo y la contraseña de la cuenta de nube del taller (no es tu clave del sistema).</p>'+
  '<label>Correo<input id="nb_m" type="email" autocomplete="username" value="'+h(NUBE.s&&NUBE.s.mail||'')+'"></label><label>Contraseña<input id="nb_p" type="password" autocomplete="current-password"></label>'+
  '<div class="row"><button class="btn pri" data-act="nubeconectar">Conectar este equipo</button></div>'}
 else b+='<p>Este equipo no está conectado. Pedile al dueño que lo conecte.</p>';
 modal({title:'Nube del taller',hideOk:true,cancel:'Cerrar',body:b})};
ACT.nubeconectar=async()=>{const m=($('#nb_m')||{}).value||'',p=($('#nb_p')||{}).value||'';if(!m||!p){merr('Completá correo y contraseña.');return}
 try{await nubeConectar(m.trim(),p);$('#modal').hidden=true;audit('Nube conectada',m.trim());NUBE.est='sync';nubeChip();nubeSync(true)}catch(e){merr(e.message)}};
ACT.nubeya=()=>{$('#modal').hidden=true;nubeSync(true)};
ACT.nubesalir=()=>{audit('Nube desconectada',NUBE.s&&NUBE.s.mail||'');nubeDesconectar();$('#modal').hidden=true;toast('Este equipo quedó desconectado de la nube. Los datos siguen en el equipo.')};

/* --- Enganche con save() --- */
const NUBE_SAVE0=save;
if(NUBE_ON){
 save=function(){NUBE_SAVE0();clearTimeout(NUBE.timer);
  if(/menu/i.test(location.hash))NUBE.timer=setTimeout(nubeEnviarPublico,300);
  else NUBE.timer=setTimeout(()=>nubeSync(false),2000)};
 setInterval(()=>{if(!/menu/i.test(location.hash)){nubeSync(false);nubeChip()}else nubeEnviarPublico()},15000);
 window.addEventListener('online',()=>{/menu/i.test(location.hash)?nubeEnviarPublico():nubeSync(false)});
 window.addEventListener('offline',()=>{NUBE.est='sinred';nubeChip()});
 setInterval(()=>{const m=$('#modal');if(NUBE.repintar&&(!m||m.hidden)){NUBE.repintar=false;nubeRepintar()}},1000);
 setTimeout(()=>{nubeChip();if(/menu/i.test(location.hash))nubeEnviarPublico();else nubeSync(false)},1500);
}
