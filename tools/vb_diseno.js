/* >>> p33-inventario.js */
/* ===== V27.49 · Inventario rápido y legible (sólo Almacén RAVE) =====
   Problemas que resuelve: con 3.800+ artículos la tabla dibujaba todo de una (lenta y eterna), en celular el nombre del producto
   quedaba cortado fuera de la pantalla, los botones se apilaban y los filtros ocupaban media pantalla.
   - Muestra de a 60 artículos con «Ver 60 más» / «Ver todos» (el buscador sigue buscando en todo el inventario).
   - Celular y tablet (≤ 820 px): cada artículo es una tarjeta: nombre arriba completo, precio grande, stock con color
     (rojo = sin stock o negativo, amarillo = bajo), costo y margen en chico y los botones Editar · Stock · Eliminar en una fila.
   - Filtros secundarios (precio desde/hasta, orden, agrupar, stock bajo, archivados) plegados en «Más filtros».
   - Chip rápido «⚠️ Stock bajo» al lado de los rubros. */
const INV_STEP=window.innerWidth<=820?30:60;let invCap=INV_STEP,invCapOn=false,invFullN=0,invSig='',invMoreOpen=false;
const invNarrow=()=>window.innerWidth<=820;
if(typeof invSortL==='function'&&typeof invCapOn!=='undefined'){const _s=invSortL;invSortL=function(L){const r=_s.apply(this,arguments);if(!invCapOn)return r;invFullN+=r.length;return r.length>invCap?r.slice(0,invCap):r;};}
function invSigNow(){return JSON.stringify([invF.q,invF.rub,invF.low,invF.arch,invF.pmin,invF.pmax,invF.sort]);}
A.invMore=el=>{invCap=el&&el.dataset.all?1e9:invCap+INV_STEP;const y=window.scrollY;rerender();window.scrollTo(0,y);};
A.invLow=()=>{invF.low=!invF.low;rerender();};
function invPost(){const v=$('#view');if(!v)return;const tb=v.querySelector('table.inv');if(!tb)return;
 // etiquetas por columna (para la vista en tarjetas)
 const th=[...tb.querySelectorAll('thead th')].map(t=>t.textContent.replace(/[↕▲▼]/g,'').trim());
 tb.querySelectorAll('tbody tr:not(.rgroup)').forEach(tr=>{[...tr.children].forEach((td,i)=>{if(th[i]!=null)td.setAttribute('data-l',th[i]);if(i===tr.children.length-1&&td.querySelector('[data-act]'))td.classList.add('inv-act');});});
 tb.classList.add('inv2');
 // columnas que no aportan: «Precios por presentación» si ningún artículo visible tiene presentaciones
 const pi=th.findIndex(t=>/^Precios por/i.test(t));if(pi>=0){const cells=[...tb.querySelectorAll('tbody tr:not(.rgroup)')].map(tr=>tr.children[pi]).filter(Boolean);
  if(cells.length&&cells.every(td=>/^(sin presentaciones|—|-|)$/i.test((td.textContent||'').trim()))){const h=tb.querySelectorAll('thead th')[pi];if(h)h.classList.add('inv-hidecol');cells.forEach(td=>td.classList.add('inv-hidecol'));}}
 // agrupado por rubro: la columna «Rubro» repite el título del grupo
 const ri=th.findIndex(t=>(t==='Rubro'||t==='Categoría'));if(ri>=0&&invF.group&&!invF.rub){const h=tb.querySelectorAll('thead th')[ri];if(h)h.classList.add('inv-grpcol');tb.querySelectorAll('tbody tr:not(.rgroup)').forEach(tr=>{const c=tr.children[ri];if(c)c.classList.add('inv-grpcol');});}
 // contador real y «ver más»
 const shown=tb.querySelectorAll('tbody tr:not(.rgroup)').length;const n=invFullN;
 const lv=v.querySelector('.card .row span.sm.mut[aria-live]');if(lv)lv.textContent=n+' resultado'+(n===1?'':'s');
 if(n>shown&&shown>0){const d=document.createElement('div');d.className='inv-pager';d.innerHTML=`<span class="sm mut">Mostrando ${(shown).toLocaleString('es-AR')} de ${(n).toLocaleString('es-AR')}</span><button class="btn" data-act="invMore">Ver ${INV_STEP} más</button><button class="btn ghost" data-act="invMore" data-all="1">Ver todos</button>`;tb.closest('.tw').after(d);}
 // chip rápido de stock bajo
 const tabs=v.querySelector('.rtabs');if(tabs&&!tabs.querySelector('.inv-lowchip')){const lowN=S.products.filter(p=>!p.archived&&p.stock<=5).length;if(lowN){const b=document.createElement('button');b.type='button';b.className='rtab inv-lowchip'+(invF.low?' on':'');b.dataset.act='invLow';b.setAttribute('aria-pressed',String(!!invF.low));b.innerHTML='⚠️ Stock bajo <b>'+(lowN).toLocaleString('es-AR')+'</b>';const add=tabs.querySelector('.rtab.add');tabs.insertBefore(b,add||null);}}
 // filtros secundarios plegados en pantallas chicas
 const iq=v.querySelector('#iq');const row=iq&&iq.parentElement;
 if(row&&invNarrow()&&!row.querySelector('.inv-more')){const det=document.createElement('details');det.className='inv-more';if(invMoreOpen||invF.pmin||invF.pmax||invF.sort||invF.arch)det.open=true;
  const act=[invF.pmin||invF.pmax?1:0,invF.sort?1:0,invF.arch?1:0,!invF.group?1:0].reduce((a,b)=>a+b,0);
  det.innerHTML='<summary>⚙️ Más filtros'+(act?' <b class="inv-dot">'+act+'</b>':'')+'</summary><div class="inv-more-b"></div>';const box=det.querySelector('.inv-more-b');
  ['#ipmin','#ipmax','#isort'].forEach(s=>{const e=row.querySelector(s);if(e)box.appendChild(e);});
  [...row.querySelectorAll('label.chk')].forEach(l=>box.appendChild(l));
  [...row.querySelectorAll('button[data-act=rubEdit]')].forEach(b=>box.appendChild(b));
  det.addEventListener('toggle',()=>{invMoreOpen=det.open;});row.appendChild(det);row.classList.add('inv-frow');
  const hint=v.querySelector('.card > p.sm.mut');if(hint&&/tildá artículos/.test(hint.textContent))hint.classList.add('inv-hide-m');}
}
{const _sp=showPanel;showPanel=function(id){const isInv=(id||curScreen)==='inventario'||(!id&&curScreen==='inventario');
 if(isInv){const s=invSigNow();if(s!==invSig){invSig=s;invCap=INV_STEP;}invFullN=0;invCapOn=true;}
 let r;try{r=_sp.apply(this,arguments);}finally{invCapOn=false;}
 try{if(curScreen==='inventario')invPost();}catch(e){}return r;};}
(function(){const st=document.createElement('style');st.textContent=`
.inv-pager{display:flex;align-items:center;justify-content:center;gap:.6rem;flex-wrap:wrap;margin:.8rem 0 .2rem}
.inv-pager .btn{min-height:44px}
.rtab.inv-lowchip{border-color:#b7791f}
.rtab.inv-lowchip.on{background:#b7791f;color:#fff}
details.inv-more{flex:1 1 100%}
details.inv-more>summary{cursor:pointer;min-height:44px;display:flex;align-items:center;gap:.4rem;font-weight:600;list-style:none}
details.inv-more>summary::-webkit-details-marker{display:none}
.inv-dot{background:var(--gold);color:#1a1408;border-radius:999px;padding:0 .45rem;font-size:.8rem}
.inv-more-b{display:grid;grid-template-columns:1fr 1fr;gap:.5rem;padding:.3rem 0 .4rem}
.inv-more-b select,.inv-more-b .chk,.inv-more-b .btn{grid-column:1/-1}
.inv-more-b input,.inv-more-b select{max-width:none!important;width:100%}
table.inv2 td.r,table.inv2 [data-l="Precio"],table.inv2 [data-l="Costo"],table.inv2 [data-l="Stock"]{font-variant-numeric:tabular-nums}
@media (min-width:821px){
 table.inv2 td.inv-act{white-space:nowrap}
 table.inv2 td.inv-act>*{display:inline-flex;vertical-align:middle;margin:0 0 0 .25rem}
 table.inv2 td.rb{min-width:185px}
 table.inv2 .inv-hidecol,table.inv2 .inv-grpcol{display:none}
 table.inv2 td.inv-act .btn{padding:0 .55rem;min-height:34px}
 table.inv2 td[data-l="Rubro"],table.inv2 td[data-l="Categoría"]{max-width:150px}
 table.inv2 td[data-l="Rubro"] .tag,table.inv2 td[data-l="Rubro"]>span,table.inv2 td[data-l="Categoría"] .tag,table.inv2 td[data-l="Categoría"]>span{max-width:140px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;display:inline-block;vertical-align:middle}
 table.inv2 td[data-l^="Precios por"]{font-size:12px;color:var(--mut);max-width:120px}
}
@media (max-width:820px){
 .inv-frow #iq{max-width:none!important;flex:1 1 100%;min-height:46px;font-size:16px}
 .inv-hide-m{display:none}
 #view .tw:has(table.inv2){overflow:visible}
 table.inv2,table.inv2 tbody{display:block;width:100%}
 table.inv2 thead{display:none}
 table.inv2 tr{display:flex;flex-wrap:wrap;align-items:center;gap:.25rem .9rem;padding:.75rem .8rem;margin:0 0 .55rem;border:1px solid var(--line);border-left:4px solid var(--rc,var(--line));border-radius:12px;background:var(--raise,transparent)}
 table.inv2 tr.rgroup{border:0;background:transparent;padding:.6rem .1rem .2rem;margin:.4rem 0 .2rem}
 table.inv2 tr.rgroup td{display:flex;align-items:center;gap:.4rem;flex-wrap:wrap;padding:0;border:0}
 table.inv2 td{display:block;padding:0;border:0;text-align:left;min-width:0}
 table.inv2 td.ck{order:-1;flex:0 0 auto}
 table.inv2 td.ck input{width:22px;height:22px}
 #view .rtabs:has(.inv-lowchip),#view .card>.rtabs{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch;padding-bottom:2px}
 #view .card>.rtabs .rtab{flex:0 0 auto}
 table.inv2 td.rb{flex:1 1 220px;font-size:15px;line-height:1.3;white-space:normal;overflow-wrap:anywhere}
 table.inv2 td[data-l="Precio"]{order:2;font-size:18px;font-weight:800;margin-right:auto}
 table.inv2 td[data-l="Stock"]{order:3;font-weight:700}
 table.inv2 td[data-l="Costo"],table.inv2 td[data-l="Margen"],table.inv2 td[data-l="Menú"]{order:4;font-size:12.5px;color:var(--mut)}
 table.inv2 td[data-l="Costo"]::before{content:'Costo '}
 table.inv2 td[data-l="Margen"]::before{content:'Margen '}
 table.inv2 td[data-l="Menú"]:not(:has(.tag))::before{content:'Menú: '}
 table.inv2 td.inv-act{order:9;flex:1 1 100%;display:flex;gap:.5rem;margin-top:.35rem}
 table.inv2 td.inv-act .btn{flex:1 1 0;min-height:44px;margin:0}
 table.inv2 td.inv-act .btn.danger{flex:0 0 52px}
}`;document.head.appendChild(st);})();

/* >>> p34-caja.js */
/* ===== V27.50 · Caja más corta y rápida (sólo Almacén RAVE) =====
   Antes, en el celular la pantalla de Caja medía más de 3.000 px: la tabla «Caja de cada rubro» apretada y con párrafos
   largos, los botones de ingreso/egreso perdidos abajo y los filtros de ventas siempre abiertos.
   - Botones grandes «+ Ingreso · − Egreso · Arqueo y cierre» justo debajo del estado de la caja.
   - «Caja de cada rubro» y la explicación, plegadas (se ve el total; se abre con un toque).
   - Filtros de «Ventas de esta caja» plegados en «🔎 Filtros» (se abren solos si hay alguno puesto).
   - En celular, números en 2 columnas y las tablas (movimientos, rubros) como tarjetas.
   Ayudas reutilizables para los próximos módulos: vbCards(tabla) y vbFold(elemento, título, abierto). */
function vbCards(tb){if(!tb||tb.classList.contains('vbc'))return;const th=[...tb.querySelectorAll('thead th')].map(t=>t.textContent.replace(/[↕▲▼]/g,'').trim());
 tb.querySelectorAll('tbody tr').forEach(tr=>{const c=[...tr.children];if(c.length===1)return tr.classList.add('vbc-full');c.forEach((td,i)=>{if(th[i])td.setAttribute('data-l',th[i]);if(!th[i]&&i>0&&td.querySelector('button,[data-act]'))td.classList.add('vbc-act');});});
 tb.classList.add('vbc');}
const VB_FOLD={};
function vbFold(el,key,title,open){if(!el||el.closest('details.vbf'))return null;const d=document.createElement('details');d.className='vbf';d.dataset.k=key;
 d.open=VB_FOLD[key]!=null?VB_FOLD[key]:!!open;d.innerHTML='<summary>'+title+'</summary>';el.parentNode.insertBefore(d,el);d.appendChild(el);
 d.addEventListener('toggle',()=>{VB_FOLD[key]=d.open;});return d;}
const cjNarrow=()=>window.innerWidth<=820;
function cjFiltersOn(){try{return !!(CJF.ch||CJF.st||CJF.med||CJF.q||CJF.vend||CJF.h1||CJF.h2);}catch(e){return false;}}
function cjFoldSales(){const f=document.querySelector('#cj-sales .cjflt');if(!f)return;vbFold(f,'cjflt','🔎 Filtros y búsqueda de ventas'+(cjFiltersOn()?' <b class="vbf-dot">activos</b>':''),cjFiltersOn());}
if(typeof cjRefresh==='function'){const _r=cjRefresh;cjRefresh=function(){const r=_r.apply(this,arguments);try{cjFoldSales();vbAutoCards(document.getElementById('cj-sales'));}catch(e){}return r;};}
function cjPost(){const v=$('#view');if(!v)return;const s=typeof openSess==='function'?openSess():null;if(!s)return;
 // 1) acciones rápidas arriba
 const io=[...v.querySelectorAll('.row')].find(r=>r.querySelector('[data-act=mov][data-type=ingreso]'));
 if(io&&!v.querySelector('.cj-quick')){const q=document.createElement('div');q.className='cj-quick';q.setAttribute('role','group');q.setAttribute('aria-label','Acciones de caja');
  q.innerHTML='<button class="btn" data-act="mov" data-type="ingreso">➕ Ingreso</button><button class="btn" data-act="mov" data-type="egreso">➖ Egreso</button><button class="btn gold" data-act="nav" data-id="arqueo">🧮 Arqueo y cierre</button>';
  const top=v.querySelector('.row h1')&&v.querySelector('.row h1').parentElement.querySelector('[data-act=nav][data-id=arqueo]');if(top)top.classList.add('cj-hide-m');
  const hero=v.querySelector('.ux-hero');(hero?hero:v.querySelector('.grid.g4')||io).after(q);io.remove();}
 // 2) caja de cada rubro plegada, con el total en el título
 const rc=[...v.querySelectorAll('.card')].find(c=>{const h=c.querySelector('h3');return h&&/Caja de cada/.test(h.textContent);});
 if(rc){const h=rc.querySelector('h3');let tot='';const tr=[...rc.querySelectorAll('tbody tr')].find(x=>/^Total/i.test((x.children[0]||{}).textContent||''));if(tr&&tr.children[1])tot=' · '+tr.children[1].textContent.trim();
  const box=document.createElement('div');while(h.nextSibling)box.appendChild(h.nextSibling);rc.appendChild(box);
  const ps=[...box.querySelectorAll(':scope > p.sm, :scope > p.sm.mut')];if(ps.length){const ex=document.createElement('div');ps.forEach(p=>ex.appendChild(p));box.appendChild(ex);vbFold(ex,'cjrubx','ℹ️ ¿Cómo se calcula?',false);}
  const t=h.textContent;h.remove();const d=vbFold(box,'cjrub','🧾 '+esc(t)+'<b class="vbf-tot">'+esc(tot)+'</b>',false);if(d)d.classList.add('vbf-h');
  rc.querySelectorAll('table').forEach(vbCards);}
 // 3) movimientos como tarjetas en celular
 v.querySelectorAll('.card').forEach(c=>{const h=c.querySelector('h3');if(h&&/^Movimientos/.test(h.textContent))c.querySelectorAll('table').forEach(vbCards);});
 cjFoldSales();
 v.classList.add('cj2');}
/* V27.52 · en celular, toda tabla que no entra en la pantalla pasa sola a tarjetas (todos los módulos, salvo Vender) */
const VB_NOCARDS=new Set(['vender','pos','arqueo']);
function vbAutoCards(root){if(!cjNarrow()||VB_NOCARDS.has(curScreen))return;const v=root||$('#view');if(!v)return;
 v.querySelectorAll('table:not(.vbc):not(.inv):not(.nocards)').forEach(tb=>{if(tb.closest('.ov,#modal-root,[data-nocards]'))return;const w=tb.closest('.tw')||tb.parentElement;
  const cols=tb.querySelectorAll('thead th').length;if(cols<3)return;if(tb.scrollWidth>(w.clientWidth||v.clientWidth)+4||cols>=5){vbCards(tb);if(w&&w.classList.contains('tw'))w.classList.add('vbc-w');}});}
{const _sp=showPanel;showPanel=function(){const r=_sp.apply(this,arguments);try{vbAutoCards();requestAnimationFrame(()=>{try{vbAutoCards();}catch(e){}});setTimeout(()=>{try{vbAutoCards();}catch(e){}},350);}catch(e){}return r;};}
{const _sp=showPanel;showPanel=function(){const r=_sp.apply(this,arguments);try{if(curScreen==='caja')cjPost();else{const v=$('#view');if(v)v.classList.remove('cj2');}}catch(e){}return r;};}
(function(){const st=document.createElement('style');st.textContent=`
.cj-quick{display:grid;grid-template-columns:1fr 1fr 1.4fr;gap:.5rem;margin:.8rem 0}
.cj-quick .btn{min-height:52px;font-size:15px;font-weight:700;margin:0;justify-content:center}
details.vbf{margin:.2rem 0}
details.vbf>summary{cursor:pointer;min-height:44px;display:flex;align-items:center;gap:.4rem;flex-wrap:wrap;font-weight:700;list-style:none}
details.vbf>summary::-webkit-details-marker{display:none}
details.vbf>summary::after{content:'▾';margin-left:auto;opacity:.6;transition:transform .15s}
details.vbf[open]>summary::after{transform:rotate(180deg)}
details.vbf-h>summary{font-size:1.05rem}
.vbf-tot{margin-left:.3rem;font-variant-numeric:tabular-nums}
.vbf-dot{background:var(--gold);color:#1a1408;border-radius:999px;padding:0 .5rem;font-size:.75rem}
@media (max-width:820px){
 .cj2 .grid.g4{grid-template-columns:1fr 1fr!important;gap:.5rem}
 .cj2 .grid.g4>.card.kpi{padding:.7rem .8rem;margin:0}
 .cj2 .grid.g4>.card.kpi b{font-size:1.2rem}
 .cj2 .grid.g4>.card.kpi span{font-size:12px}
 .cj-quick{grid-template-columns:1fr 1fr}
 .cj-hide-m{display:none!important}
 .cj-quick .btn.gold{grid-column:1/-1}
 .cj2 .tw:has(table.vbc){overflow:visible}
 .tw.vbc-w{overflow:visible}
 nav.ux-tabs{max-width:100%;overflow-x:auto;scrollbar-width:none}
 table.vbc,table.vbc tbody{display:block;width:100%}
 table.vbc thead{display:none}
 table.vbc tr{display:flex;flex-wrap:wrap;align-items:center;gap:.1rem .7rem;padding:.5rem .65rem;margin:0 0 .4rem;font-size:13.5px;border:1px solid var(--line);border-radius:10px}
 table.vbc tr.vbc-full{border:0;padding:.3rem 0}
 table.vbc td{display:block;padding:0;border:0;text-align:left;min-width:0;font-variant-numeric:tabular-nums}
 table.vbc td:first-child{flex:1 1 100%;font-weight:700}
 table.vbc td[data-l]:not(:first-child):not(.vbc-act)::before{content:attr(data-l) ': ';font-size:11.5px;color:var(--mut);font-weight:400}
 table.vbc td.vbc-act{flex:1 1 100%}
 table.vbc td.vbc-act .btn{min-height:40px}
}`;document.head.appendChild(st);})();

/* >>> p35-mermas.js */
/* ===== V27.51 · Mermas y devoluciones más claras (sólo Almacén RAVE) =====
   - Botón «➕ Cargar merma» en la misma pantalla: buscás el artículo y se abre el ajuste con el tipo «rotura» ya elegido
     (antes había que ir a Inventario → Stock).
   - En celular: los contadores en 0 se ocultan (queda la pérdida total y lo que pasó), la explicación va plegada
     y las tablas de mermas y devoluciones se ven como tarjetas (la pérdida ya no queda cortada fuera de la pantalla).
   Usa vbCards / vbFold de p34-caja.js. */
A.mmNew=()=>{if(!can('edit_products'))return toast('Sin permiso',1);
 const w=modal('Cargar merma',`<label for="mm-q">¿Qué artículo?</label><input id="mm-q" autocomplete="off" placeholder="Nombre o código" style="font-size:16px"><div id="mm-r" class="mm-r" role="listbox" aria-label="Artículos"></div><p class="sm mut">Después elegís el tipo (rotura, vencimiento, robo/faltante, consumo interno), la cantidad y el motivo.</p>`,{okText:'Cerrar',noCancel:true});
 const q=w.querySelector('#mm-q'),r=w.querySelector('#mm-r');
 const paint=()=>{const t=norm(q.value.trim());const L=t?S.products.filter(p=>!p.archived&&!isKit(p)&&(norm(p.name).includes(t)||String(p.code||'')===q.value.trim())).slice(0,8):[];
  r.innerHTML=L.map(p=>`<button type="button" class="btn mm-it" data-id="${esc(p.id)}"><b>${esc(pfull(p))}</b><span class="sm mut">stock ${esc(stockTxt(p))}</span></button>`).join('')||(t?'<p class="sm mut">No hay artículos con ese nombre.</p>':'');};
 let tm;q.addEventListener('input',()=>{clearTimeout(tm);tm=setTimeout(paint,150);});
 r.addEventListener('click',e=>{const b=e.target.closest('.mm-it');if(!b)return;const ov=w.closest('.ov')||w;const x=ov.querySelector('[data-m=ok]');if(x)x.click();
  setTimeout(()=>{A.padj({dataset:{id:b.dataset.id}});const t=$('#aj-t');if(t&&[...t.options].some(o=>o.value==='rotura')){t.value='rotura';t.dispatchEvent(new Event('change',{bubbles:true}));}const d=$('#aj-d');if(d)d.focus();},60);});
 setTimeout(()=>q.focus(),40);};
function mmPost(){const v=$('#view');if(!v)return;
 const h=v.querySelector('h1');const row=h&&h.parentElement;
 if(row&&!v.querySelector('[data-act=mmNew]')&&can('edit_products')){const b=document.createElement('button');b.className='btn gold mm-new';b.dataset.act='mmNew';b.textContent='➕ Cargar merma';row.appendChild(b);}
 const info=[...v.querySelectorAll(':scope > p.sm.mut')].find(p=>/Ajustar stock/.test(p.textContent));if(info)vbFold(info,'mminfo','ℹ️ ¿Cómo se cargan?',false);
 v.querySelectorAll('.grid.g4 > .card.kpi').forEach(k=>{const b=k.querySelector('b');if(b&&/^(\$\s?)?0$/.test(b.textContent.trim().replace(/ /g,' ')))k.classList.add('mm-zero');});
 v.querySelectorAll('.card table').forEach(vbCards);v.classList.add('mm2');}
{const _sp=showPanel;showPanel=function(){const r=_sp.apply(this,arguments);try{if(curScreen==='mermas')mmPost();else{const v=$('#view');if(v)v.classList.remove('mm2');}}catch(e){}return r;};}
(function(){const st=document.createElement('style');st.textContent=`
.mm-new{min-height:46px}
.mm-r{display:flex;flex-direction:column;gap:.4rem;margin:.5rem 0;max-height:50vh;overflow:auto}
.mm-r .mm-it{display:flex;justify-content:space-between;align-items:center;gap:.6rem;min-height:48px;text-align:left;margin:0}
@media (max-width:820px){
 .mm2 .grid.g4{grid-template-columns:1fr 1fr!important;gap:.5rem}
 .mm2 .grid.g4>.card.kpi{padding:.7rem .8rem;margin:0}
 .mm2 .grid.g4>.card.kpi.mm-zero{display:none}
 .mm2 .grid.g4>.card.kpi b{font-size:1.2rem}
 .mm2 .mm-new{flex:1 1 100%}
 .mm2 .tw:has(table.vbc){overflow:visible}
}`;document.head.appendChild(st);})();

/* >>> p36-orden.js */
/* ===== V27.53 · Orden del contenido en todas las pantallas (celular y tablet ≤ 820 px · sólo Almacén RAVE) =====
   Las mismas reglas en todo el sistema, para que se sienta un solo producto:
   1) Título arriba a lo ancho; la acción principal (botón dorado) grande, debajo.
   2) «Exportar CSV / Excel» juntos en un solo botón «⬇️ Exportar».
   3) Textos de ayuda largos plegados en «ℹ️ Ayuda» (los cortos quedan a la vista).
   4) Tarjetas de números en 2 columnas compactas.
   No cambia lo que hace cada pantalla: sólo el orden y lo que se ve primero. Vender queda como está. */
const VB_ORD_SKIP=new Set(['vender','pos']);
function vbOrden(){if(!cjNarrow()||VB_ORD_SKIP.has(curScreen))return;const v=$('#view');if(!v||v.dataset.ord==='1')return;v.dataset.ord='1';
 // 1) título y acción principal
 v.querySelectorAll('.row').forEach(r=>{const h=r.querySelector(':scope > h1');if(!h)return;r.classList.add('vb-hrow');const g=r.querySelector(':scope > .btn.gold');if(g)g.classList.add('vb-main');});
 // 2) exportar en un solo botón
 v.querySelectorAll('span.row.noprint').forEach(sp=>{const bs=sp.querySelectorAll(':scope > [data-act=exp]');if(bs.length<2||sp.closest('details'))return;
  const d=document.createElement('details');d.className='vb-exp';d.innerHTML='<summary class="btn sm">⬇️ Exportar</summary><div class="vb-exp-m"></div>';const m=d.querySelector('.vb-exp-m');
  bs.forEach(b=>{b.textContent=b.textContent.replace(/^Exportar\s*/,'');m.appendChild(b);});sp.replaceWith(d);});
 // 3) ayudas largas plegadas (se agrupan las que van seguidas)
 const longP=p=>{if(p.closest('table,.kpi,label,details,.ov,#modal-root,.ux-hero,.inv-pager,.cj-quick'))return false;if(p.querySelector('input,select,textarea,button'))return false;
  const t=(p.textContent||'').trim();return t.length>150&&(p.classList.contains('mut')||p.classList.contains('sm'));};
 const done=new Set();
 [...v.querySelectorAll('p')].forEach(p=>{if(done.has(p)||!longP(p))return;const grp=[p];let n=p.nextElementSibling;while(n&&n.tagName==='P'&&longP(n)){grp.push(n);n=n.nextElementSibling;}
  grp.forEach(x=>done.add(x));const box=document.createElement('div');p.before(box);grp.forEach(x=>box.appendChild(x));vbFold(box,'ayuda:'+curScreen+':'+done.size,'ℹ️ Ayuda',false);});
 // 5) filas de botones que no entran: pasan a la línea de abajo
 const par=new Set();v.querySelectorAll('.btn').forEach(b=>{const p=b.parentElement;if(p&&!p.closest('table,nav,.rtabs,.ux-tabs,details.vb-exp'))par.add(p);});
 par.forEach(r=>{if(r.scrollWidth>r.clientWidth+2&&getComputedStyle(r).display.includes('flex'))r.classList.add('vb-wrap');});
 // 4) números compactos
 v.querySelectorAll('.grid').forEach(g=>{const k=g.querySelectorAll(':scope > .kpi, :scope > .card.kpi');if(k.length>=2)g.classList.add('vb-kpis');});
 v.classList.add('vb-ord');
 try{const a=document.querySelector('#top #as-open');if(a&&!a.getAttribute('aria-label'))a.setAttribute('aria-label','Asistente');const o=document.querySelector('#top [data-act=logout]');if(o&&!o.getAttribute('aria-label'))o.setAttribute('aria-label','Salir');}catch(e){}}
{const _sp=showPanel;showPanel=function(){const v0=$('#view');if(v0)delete v0.dataset.ord;const r=_sp.apply(this,arguments);try{const v=$('#view');if(v){v.classList.remove('vb-ord');delete v.dataset.ord;}vbOrden();}catch(e){}return r;};}
document.addEventListener('click',e=>{document.querySelectorAll('details.vb-exp[open]').forEach(d=>{if(!d.contains(e.target)||e.target.closest('.vb-exp-m [data-act]'))setTimeout(()=>{d.open=false;},0);});},true);
(function(){const st=document.createElement('style');st.textContent=`
details.vb-exp{position:relative;display:inline-block}
details.vb-exp>summary{list-style:none;cursor:pointer}
details.vb-exp>summary::-webkit-details-marker{display:none}
.vb-exp-m{position:absolute;right:0;top:calc(100% + 4px);z-index:30;display:flex;flex-direction:column;gap:.3rem;padding:.4rem;border:1px solid var(--line);border-radius:10px;background:var(--bg,#fff);box-shadow:0 8px 24px rgba(0,0,0,.15);min-width:140px}
.vb-exp-m .btn{margin:0;justify-content:flex-start;min-height:42px}
@media (max-width:430px){
 #top #as-open,#top [data-act=logout]{font-size:0!important;min-width:44px;padding:0 .55rem}
 #top #as-open::before{content:'🤖';font-size:18px}
 #top [data-act=logout]::before{content:'🚪';font-size:18px}
}
@media (max-width:820px){
 .vb-ord .vb-hrow{flex-wrap:wrap;gap:.5rem;align-items:center}
 .vb-ord .vb-wrap{flex-wrap:wrap!important;gap:.45rem;overflow:visible!important}
 .vb-ord .vb-wrap>*{max-width:100%;flex-shrink:0}
 .vb-ord .vb-wrap>.btn{white-space:normal;text-align:center}
 .vb-ord .vb-wrap>.btn.gold{flex:1 1 100%;width:auto!important;max-width:none!important;min-height:46px;justify-content:center}
 .vb-ord .vb-hrow>h1{flex:1 1 100%;margin-bottom:.1rem}
 .vb-ord .vb-hrow>.vb-main{flex:1 1 100%;min-height:48px;order:9;justify-content:center;font-size:15px}
 .vb-ord .vb-hrow>select{max-width:none!important;flex:1 1 140px}
 .vb-ord .grid.vb-kpis{grid-template-columns:1fr 1fr!important;gap:.5rem}
 .vb-ord .grid.vb-kpis>.kpi{padding:.7rem .8rem;margin:0;min-width:0}
 .vb-ord .grid.vb-kpis>.kpi b{font-size:1.2rem;overflow-wrap:anywhere}
 .vb-ord .grid.vb-kpis>.kpi span{font-size:12px}
}`;document.head.appendChild(st);})();

/* >>> p38-precios-secciones.js */
/* ===== V27.55 · Historial de precios por artículo y pantallas largas en secciones (sólo Almacén RAVE) =====
   1) Precios y etiquetas → Historial: por defecto, una tarjeta por artículo con el último cambio (antes → después y %),
      cuántos cambios tuvo y el detalle plegado. «Todos los cambios» sigue disponible.
   2) En celular, las pantallas largas (Fidelización, Configuración, Legal, Integraciones, Menú, Dispositivos…) muestran
      cada bloque como una sección plegable: se ve la lista de títulos y se abre la que se necesita. */
let giHistMode='art';
A.giHistMode=el=>{giHistMode=el.dataset.m;const b=$('#gi-hbox');if(b)b.innerHTML=giHistHTML();};
{const _gh=giHistHTML;giHistHTML=function(){if(giHistMode!=='art')return giHistSw()+_gh.apply(this,arguments);
 const q=giNorm(val('gi-hq')||'');const cv=can('view_cost');const L=giLog().slice(-1500).filter(e=>(cv||e.f!=='cost')&&(!q||giNorm(e.name).includes(q)));
 const by=new Map();for(let i=L.length-1;i>=0;i--){const e=L[i];const k=(e.pid||e.name)+'';if(!by.has(k))by.set(k,[]);by.get(k).push(e);}
 const pct=e=>e.from>0?((e.to>=e.from?'+':'')+(Math.round((e.to-e.from)/e.from*1000)/10).toString().replace('.',',')+' %'):'';
 const card=([k,es])=>{const last=es.find(e=>e.f!=='cost')||es[0];const up=last.to>=last.from;const p=pct(last);
  return `<div class="gh-it"><div class="gh-h"><b>${esc(last.name)}</b><span class="sm mut">${es.length} cambio${es.length===1?'':'s'}</span></div>
  <div class="gh-l"><span class="sm mut">${esc(GI_FLD(last.f))}</span> <span>${money(last.from)} → <b>${money(last.to)}</b></span>${p?` <span class="tag ${up?'warn':'ok'}">${p}</span>`:''}<span class="sm mut gh-d">${esc(fmtDT(last.ts))} · ${esc(last.origin||'')}${last.user?' · '+esc(last.user):''}</span></div>
  ${es.length>1?`<details class="gh-more"><summary class="sm">Ver los ${es.length} cambios</summary>${es.map(e=>`<div class="gh-r sm"><span>${esc(fmtDT(e.ts))}</span><span>${esc(GI_FLD(e.f))}</span><span>${money(e.from)} → <b>${money(e.to)}</b> ${pct(e)?'('+pct(e)+')':''}</span><span class="mut">${esc(e.origin||'')}</span></div>`).join('')}</details>`:''}</div>`;};
 const arr=[...by.entries()];const shown=arr.slice(0,120);
 return giHistSw()+`<p class="sm mut">${arr.length} artículo${arr.length===1?'':'s'} con cambios${q?' que coinciden':''}. Se muestra el último cambio de cada uno.</p>`
  +(shown.length?`<div class="gh-list">${shown.map(card).join('')}</div>`:'<p class="mut">Todavía no hay cambios registrados.</p>')+(arr.length>shown.length?`<p class="sm mut">Se muestran 120 de ${arr.length}: usá el filtro para encontrar un artículo.</p>`:'');};}
function giHistSw(){return `<div class="gh-sw" role="group" aria-label="Cómo ver el historial"><button class="btn sm ${giHistMode==='art'?'gold':''}" data-act="giHistMode" data-m="art" aria-pressed="${giHistMode==='art'}">Por artículo</button><button class="btn sm ${giHistMode!=='art'?'gold':''}" data-act="giHistMode" data-m="all" aria-pressed="${giHistMode!=='art'}">Todos los cambios</button></div>`;}
/* ---------- pantallas largas en secciones (celular) ---------- */
const VB_ACC=new Set(['fidel','fidplus','legal','config','integ','menuadmin','dispositivos','modulos','monedero','seguridad','canales','rrhh','push','portal','portalb2b','nube']);
function vbAcc(){if(!cjNarrow()||!VB_ACC.has(curScreen))return;const v=$('#view');if(!v)return;
 const hd=c=>{const f=c.firstElementChild;if(!f)return null;if(/^H[23]$/.test(f.tagName))return f;if(f.classList.contains('row')){const h=f.querySelector(':scope > h2, :scope > h3');if(h)return h;}return null;};
 const cards=[...v.querySelectorAll('.card')].filter(c=>!c.parentElement.closest('.card')&&!c.classList.contains('kpi')&&!c.closest('details,.ov')&&hd(c));
 if(cards.length<3)return;let n=0;
 cards.forEach((c,i)=>{const h=hd(c);const t=h.innerHTML;const first=c.firstElementChild;const body=document.createElement('div');
  if(first===h){while(h.nextSibling)body.appendChild(h.nextSibling);h.remove();}else{h.remove();while(c.firstChild)body.appendChild(c.firstChild);}c.appendChild(body);
  const d=vbFold(body,'acc:'+curScreen+':'+(h.textContent||'').trim().slice(0,40),'<span class="vb-acc-t">'+t+'</span>',i===0);if(d){d.classList.add('vb-acc');c.classList.add('vb-acc-c');n++;}});
 if(n)v.classList.add('vb-accv');}
{const _sp=showPanel;showPanel=function(){const r=_sp.apply(this,arguments);try{const v=$('#view');if(v)v.classList.remove('vb-accv');vbAcc();}catch(e){}return r;};}
(function(){const st=document.createElement('style');st.textContent=`
.gh-sw{display:flex;gap:.4rem;margin:.2rem 0 .6rem}
.gh-sw .btn{min-height:40px;margin:0}
.gh-list{display:flex;flex-direction:column;gap:.45rem}
.gh-it{border:1px solid var(--line);border-radius:12px;padding:.6rem .75rem}
.gh-h{display:flex;justify-content:space-between;gap:.6rem;align-items:baseline}
.gh-l{display:flex;flex-wrap:wrap;gap:.2rem .6rem;align-items:center;margin-top:.2rem;font-variant-numeric:tabular-nums}
.gh-d{flex:1 1 100%}
.gh-more{margin-top:.3rem}.gh-more>summary{cursor:pointer;min-height:36px;display:flex;align-items:center;color:var(--gold-ink,var(--gold));font-weight:600}
.gh-r{display:grid;grid-template-columns:auto auto 1fr auto;gap:.2rem .6rem;padding:.3rem 0;border-top:1px dashed var(--line);font-variant-numeric:tabular-nums}
@media (max-width:820px){.gh-r{grid-template-columns:1fr 1fr}
 .vb-accv .card.vb-acc-c{padding-top:.35rem;padding-bottom:.35rem;margin-bottom:.55rem}
 .vb-accv details.vb-acc>summary{font-size:1.02rem;min-height:50px}
 .vb-accv details.vb-acc[open]>summary{margin-bottom:.3rem}
 .vb-acc-t{flex:1}
}`;document.head.appendChild(st);})();

/* >>> secciones de a una (p39) */
/* ---------- secciones de a una ---------- */
if(typeof uxCgLoad==='function'){const _l=uxCgLoad;uxCgLoad=function(id){if(UX_CG[id])return _l.apply(this,arguments);let s='';try{s=localStorage.getItem('rave.ux.sec.'+id)||'';}catch(e){}return /^(\d+|all)$/.test(s)?s:'0';};}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#ux-secnav [data-sec]');if(!b||UX_CG[curScreen])return;try{localStorage.setItem('rave.ux.sec.'+curScreen,b.dataset.sec);}catch(x){}},true);

/* >>> p40-diseno.js */
/* ===== V27.57 · Diseño profesional en TODAS las pantallas (computadora y celular · sólo Almacén RAVE) =====
   Lo de Inventario llevado al resto del sistema, sin cambiar lo que hace cada pantalla:
   1) Textos de ayuda largos plegados en «ℹ️ Ayuda» también en la computadora (en el celular ya estaban).
   2) Notas técnicas para el instalador (migraciones .sql, Supabase, Edge Functions…) fuera de la vista del dueño:
      plegadas en «🛠 Notas para el instalador» al final de su bloque.
   3) Se sacan las marcas internas «[VERIFICAR …]» que se veían en pantalla.
   4) Estilo parejo: tarjetas, títulos, tablas (encabezado fijo al bajar, fila resaltada al pasar el mouse), avisos y botones.
   5) Barra de arriba en una sola fila: el selector de tema muestra sólo los íconos. */
const VB_TECH=/\.sql\b|SQL Editor|\bSupabase\b|Edge Function|service[_ ]role|\bRPC\b|migraci[oó]n|clave publicable|\bsecret(o)?s?\b de la funci/i;
function vbTopA11y(){try{const m=document.querySelector('#top a[href="#menu"]');if(m){m.setAttribute('aria-label','Ver menú público');m.title='Ver menú público';}const a=document.querySelector('#top #as-open');if(a){a.setAttribute('aria-label','Asistente');a.title='Asistente';}document.querySelectorAll('#top .tag').forEach(t=>{const x=(t.textContent||'').trim();t.classList.toggle('vb-top-q',x==='Operativo'||/^Perif[ée]ricos 0\/0$/.test(x)||x==='');});const o=document.querySelector('#top [data-act=logout]');if(o){o.setAttribute('aria-label','Salir');o.title='Salir';}}catch(e){}}
const VB_SKIP_PRO=new Set(['vender','pos']);
function vbMovable(e){return !e.id&&!e.querySelector('[id],input,select,textarea,button,a.btn,[data-act]')&&!e.closest('table,label,details,.ov,#modal-root,.kpi,.ux-hero,#ux-secnav,#ux-cg-head,.inv-pager,.cj-quick,.es-cam');}
function vbStripVerif(root){const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>/\[VERIFICAR/i.test(n.nodeValue)?1:2});const L=[];while(w.nextNode())L.push(w.currentNode);
 L.forEach(n=>{n.nodeValue=n.nodeValue.replace(/\s*\[VERIFICAR[^\]]*\]/gi,'');});}
function vbTechNotes(v){const cand=[...v.querySelectorAll('p, .warnbox, .okbox, div.sm, small')].filter(e=>vbMovable(e)&&VB_TECH.test(e.textContent||'')&&!e.parentElement.closest('.vb-tech'));
 const by=new Map();cand.forEach(e=>{if(cand.some(o=>o!==e&&o.contains(e)))return;const host=e.closest('.card')||v;if(!by.has(host))by.set(host,[]);by.get(host).push(e);});
 by.forEach((L,host)=>{const box=document.createElement('div');box.className='vb-tech';L.forEach(e=>box.appendChild(e));host.appendChild(box);vbFold(box,'tech:'+curScreen,'🛠 Notas para el instalador',false);});}
function vbHelpWide(v){if(cjNarrow())return;const longP=p=>vbMovable(p)&&(p.classList.contains('mut')||p.classList.contains('sm'))&&(p.textContent||'').trim().length>170&&!p.classList.contains('ux-sub');
 const done=new Set();[...v.querySelectorAll('p')].forEach(p=>{if(done.has(p)||!longP(p))return;const grp=[p];let n=p.nextElementSibling;while(n&&n.tagName==='P'&&longP(n)){grp.push(n);n=n.nextElementSibling;}
  grp.forEach(x=>done.add(x));const box=document.createElement('div');p.before(box);grp.forEach(x=>box.appendChild(x));vbFold(box,'ayuda:'+curScreen+':'+done.size,'ℹ️ Ayuda',false);});}
function vbPro(){vbTopA11y();if(VB_SKIP_PRO.has(curScreen))return;const v=$('#view');if(!v)return;try{vbStripVerif(v);}catch(e){}try{vbTechNotes(v);}catch(e){}try{vbHelpWide(v);}catch(e){}v.classList.add('vb-pro');}
{const _sp=showPanel;showPanel=function(){const r=_sp.apply(this,arguments);try{vbPro();}catch(e){}return r;};}
(function(){const st=document.createElement('style');st.textContent=`
/* tarjetas y títulos */
.vb-pro .card{border-radius:14px;box-shadow:0 1px 2px rgba(20,14,4,.05),0 6px 18px rgba(20,14,4,.05)}
.vb-pro .card>h3:first-child,.vb-pro .card>.row:first-child>h3{font-size:1.05rem;letter-spacing:.005em}
.vb-pro h1{letter-spacing:-.01em}
/* ayudas y notas plegadas: discretas */
details.vbf[data-k^="ayuda"]>summary,details.vbf[data-k^="tech"]>summary{font-size:13px;font-weight:600;min-height:34px;color:var(--mut);gap:.35rem}
details.vbf[data-k^="ayuda"][open],details.vbf[data-k^="tech"][open]{background:var(--raise,rgba(0,0,0,.02));border-radius:10px;padding:0 .7rem .4rem}
details.vbf[data-k^="ayuda"]>summary::after,details.vbf[data-k^="tech"]>summary::after{margin-left:.2rem}
.vb-tech{margin-top:.4rem}
/* tablas */
.vb-pro .tw{border-radius:12px}
.vb-pro table:not(.vbc) thead th{font-size:11.5px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:var(--mut);position:sticky;top:0;z-index:1;background:var(--card,var(--bg,#fff))}
.vb-pro table:not(.vbc) tbody tr:hover>td{background:rgba(201,151,59,.07)}
.vb-pro table td.r,.vb-pro table th.r{font-variant-numeric:tabular-nums}
/* avisos */
.vb-pro .warnbox,.vb-pro .okbox{border-radius:12px}
/* botones: altura cómoda y pareja */
.vb-pro .btn:not(.sm){min-height:40px}
/* barra de arriba en una fila: el tema sólo con íconos */
@media (max-width:1700px) and (min-width:821px){
 #top .th-seg [data-t] span{display:none}#top .th-seg [data-t]{padding:0 .5rem;min-width:36px}
 #top .ux-av .sm{display:none}
 #top .tag.vb-top-q{display:none}
 #top .ux-search .ux-sph{display:none}#top .ux-search{min-width:0}
 #top #as-open,#top [data-act=logout],#top a[href="#menu"]{font-size:0!important;min-width:40px;padding:0 .55rem}
 #top #as-open::before{content:'🤖';font-size:17px}#top [data-act=logout]::before{content:'🚪';font-size:17px}#top a[href="#menu"]::before{content:'🌐';font-size:17px}
}
`;document.head.appendChild(st);})();

/* >>> ajuste demos: en celular ningún bloque de números ensancha la pantalla */
(function(){const st=document.createElement('style');st.id='vbd-fix';st.textContent='.vb-main svg,.vb-hrow .btn svg{width:1.15em;height:1.15em;flex:none}@media(max-width:560px){.vb-kpis>*,.vb-ord .card{min-width:0;max-width:100%}.vb-kpis{overflow-wrap:anywhere}#view{overflow-x:clip}}';document.head.appendChild(st);})();
