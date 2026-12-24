#!/usr/bin/env python3
"""Estética final de Vincular Business (negro #0B0B0D y naranja #FF841A) para el sistema del taller.
Sólo cambia colores, letra y la pantalla de ingreso (pantalla dividida con pie VB): no toca funciones ni datos.
- vb_skin.py taller y vb_login_skin.py taller: copias de AlmacenRAVE/tools/demos (las mismas que usó la demo del taller, V27.64-V27.66).
- Bloque propio (vb-skin-seba): botones principales y «Instalar aplicación» en naranja, que quedaban en azul, y el ingreso también en claro.
- Botón «Modo claro / Modo oscuro» en la pantalla de ingreso (vb-tema-login), que guarda el mismo ajuste de la barra superior.
Idempotente. Uso: python3 tools/vb_estetica.py index.html"""
import sys, os, re, subprocess
H = os.path.dirname(os.path.abspath(__file__)); p = sys.argv[1]
for s in ('vb_skin.py', 'vb_login_skin.py'):
    subprocess.run([sys.executable, os.path.join(H, s), 'taller', p], check=True)
CSS = ('<style id="vb-skin-seba">'
       'html .btn.p,html[data-theme] .btn.p,html[data-theme] .btn.p.s{background:#FF841A!important;border-color:#FF841A!important;color:#0B0B0D!important}'
       'html .btn.p:hover,html[data-theme] .btn.p:hover{background:#E86F05!important;border-color:#E86F05!important}'
       '#vbinst{background:#FF841A!important;color:#0B0B0D!important}#vbinst:hover{background:#E86F05!important}'
       # ingreso en tema claro (el diseño VB del acceso venía sólo en oscuro)
       'html[data-theme=light] .vbl-on{background:#F4F4F5!important}'
       'html[data-theme=light] .vbl-card{background:#fff!important;border-color:#E4E4E7!important;color:#18181B!important;box-shadow:0 18px 50px rgba(0,0,0,.08)!important}'
       'html[data-theme=light] .vbl-card .ubtn{background:#fff!important;border-color:#E4E4E7!important;color:#18181B!important}'
       'html[data-theme=light] .vbl-foot{color:#52525B}html[data-theme=light] .vbl-foot b{color:#18181B}html[data-theme=light] .vbl-foot a{border-color:#D4D4D8;color:#52525B}'
       # botón de tema en la pantalla de ingreso
       '#vbltema{position:fixed;top:14px;right:14px;z-index:60;min-height:44px;padding:8px 14px;border-radius:22px;border:1px solid rgba(255,255,255,.18);background:#141417;color:#F4F4F5;font:600 14px "Plus Jakarta Sans",Inter,system-ui,sans-serif;cursor:pointer}'
       'html[data-theme=light] #vbltema{background:#fff;color:#18181B;border-color:#D4D4D8}#vbltema:focus-visible{outline:3px solid #FF841A;outline-offset:2px}'
       '</style>')
JS = r'''<script id="vb-tema-login">(function(){
 /* Claro / oscuro desde la pantalla de ingreso: guarda el mismo ajuste que el botón de tema de la barra superior */
 function oscuro(){return document.documentElement.getAttribute('data-theme')==='dark'}
 function pinta(){var b=document.getElementById('vbltema'),L=document.getElementById('login');var ver=!!(L&&!L.hidden&&L.offsetParent!==null)&&!/menu/i.test(location.hash);
  if(!ver){if(b)b.hidden=true;return}
  if(!b){b=document.createElement('button');b.id='vbltema';b.type='button';document.body.appendChild(b);
   b.addEventListener('click',function(){var n=oscuro()?'light':'dark';try{localStorage.setItem('vb.theme',n)}catch(e){}
    if(typeof themeApply==='function')themeApply();else document.documentElement.setAttribute('data-theme',n);pinta()})}
  var d=oscuro();b.hidden=false;b.textContent=d?'☀️ Modo claro':'🌙 Modo oscuro';b.setAttribute('aria-label',d?'Pasar a modo claro':'Pasar a modo oscuro')}
 setInterval(pinta,700);document.addEventListener('DOMContentLoaded',pinta);setTimeout(pinta,300);
})();</script>'''

s = open(p, encoding='utf-8').read()
s = re.sub(r'<style id="vb-skin-seba">.*?</style>', '', s, flags=re.S)
s = re.sub(r'<script id="vb-tema-login">.*?</script>', '', s, flags=re.S)
i = s.rindex('</head>'); s = s[:i] + CSS + '\n' + s[i:]
j = s.rindex('</body>'); s = s[:j] + JS + '\n' + s[j:]
open(p, 'w', encoding='utf-8').write(s); print('estética VB ok', p)
