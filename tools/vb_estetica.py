#!/usr/bin/env python3
"""Estética final de Vincular Business (negro #0B0B0D y naranja #FF841A) para el sistema del taller.
Sólo cambia colores, letra y la pantalla de ingreso (pantalla dividida con pie VB): no toca funciones ni datos.
- vb_skin.py taller y vb_login_skin.py taller: copias de AlmacenRAVE/tools/demos (las mismas que usó la demo del taller, V27.64-V27.66).
- Bloque propio (vb-skin-seba): botones principales y «Instalar aplicación» en naranja, que quedaban en azul.
Idempotente. Uso: python3 tools/vb_estetica.py index.html"""
import sys, os, re, subprocess
H = os.path.dirname(os.path.abspath(__file__)); p = sys.argv[1]
for s in ('vb_skin.py', 'vb_login_skin.py'):
    subprocess.run([sys.executable, os.path.join(H, s), 'taller', p], check=True)
CSS = ('<style id="vb-skin-seba">'
       'html .btn.p,html[data-theme] .btn.p,html[data-theme] .btn.p.s{background:#FF841A!important;border-color:#FF841A!important;color:#0B0B0D!important}'
       'html .btn.p:hover,html[data-theme] .btn.p:hover{background:#E86F05!important;border-color:#E86F05!important}'
       '#vbinst{background:#FF841A!important;color:#0B0B0D!important}#vbinst:hover{background:#E86F05!important}'
       '</style>')
s = open(p, encoding='utf-8').read()
s = re.sub(r'<style id="vb-skin-seba">.*?</style>', '', s, flags=re.S)
i = s.rindex('</head>'); s = s[:i] + CSS + '\n' + s[i:]
open(p, 'w', encoding='utf-8').write(s); print('estética VB ok', p)
