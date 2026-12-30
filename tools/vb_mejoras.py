#!/usr/bin/env python3
"""Agrega al final de index.html las mejoras de Vincular Business (tools/vb_mejoras.js): barra superior pareja, menú que se pliega y asistente.
Uso: python3 tools/vb_mejoras.py index.html  (se puede repetir: reemplaza el bloque)."""
import sys,os,re
p=sys.argv[1];s=open(p,encoding='utf8').read()
js=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'vb_mejoras.js'),encoding='utf8').read()
js+='\n'+open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'vb_control.js'),encoding='utf8').read()
js+='\n'+open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'vb_extras.js'),encoding='utf8').read()
s=re.sub(r'<script id="vb-mejoras">.*?</script>\n?','',s,flags=re.S)
i=s.rfind('</body>');s=s[:i]+'<script id="vb-mejoras">'+js.replace('</script','<\\/script')+'</script>\n'+s[i:]
open(p,'w',encoding='utf8').write(s);print('mejoras VB ok',p)
