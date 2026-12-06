"""Agrega la sincronización con la nube (Supabase) al index.html del taller.
Uso: python3 tools/nube_patch.py index.html
Lee la clave publicable y el id del taller de tools/nube.cfg (líneas clave=valor: key=..., taller=...).
Si no están, el módulo queda apagado y el sistema funciona igual que antes (sólo en el equipo)."""
import sys, os, re
HERE = os.path.dirname(os.path.abspath(__file__))
p = sys.argv[1]
s = open(p, encoding='utf-8').read()
js = open(os.path.join(HERE, 'vb_nube.js'), encoding='utf-8').read()
cfg = {}
f = os.path.join(HERE, 'nube.cfg')
if os.path.exists(f):
    for ln in open(f, encoding='utf-8'):
        if '=' in ln and not ln.strip().startswith('#'):
            k, v = ln.split('=', 1); cfg[k.strip()] = v.strip()
key, taller = cfg.get('key', ''), cfg.get('taller', '')
if key:
    assert re.fullmatch(r'[A-Za-z0-9._-]{20,400}', key), 'clave publicable inválida'
    assert not key.startswith('sb_secret_'), 'NO usar la clave secreta: va la publicable'
    js = js.replace("'__NUBE_KEY__'", repr(key))
if taller:
    assert re.fullmatch(r'[0-9a-f-]{36}', taller), 'taller_id inválido'
    js = js.replace("'__NUBE_TALLER__'", repr(taller))
a = "(function init(){"
assert s.count(a) == 1
assert 'const NUBE_URL=' not in s, 'el módulo de nube ya está aplicado'
s = s.replace(a, js + "\n" + a)
open(p, 'w', encoding='utf-8').write(s)
print('ok nube' + ('' if key and taller else ' (apagada: falta tools/nube.cfg)'))
