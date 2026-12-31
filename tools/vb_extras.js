/* GENERADO con AlmacenRAVE/tools/ong/armar-extras.py: no editar a mano. */
/* Sistema VB ONG · Calculadora (Alt + C) · la misma de Almacén RAVE (V27.69 CajaCalculatorPro) · 2026-12-15
   Ventana flotante y arrastrable: calculadora comercial (memoria, IVA, porcentajes, historial), contador de billetes para el
   arqueo y calculador de margen. Capa: no toca dispensas, caja ni datos. Evaluador propio (sin eval). Atajo global Alt + C;
   también el botón «Calculadora» de la Dispensa y de la Caja. */
(function(){
if(typeof document==='undefined'||window.__vbCalc)return;window.__vbCalc=1;
const CM={acts:{},VIEWS:{}};const user=()=>typeof ME!=='undefined'&&!!ME&&!!document.getElementById('uxtop');
const KEY='vb.calc.v1',IVA=1.21,DEN=[20000,10000,2000,1000,500,200,100];
const CSS=`
.vbk-btn{margin-left:auto;display:inline-flex;align-items:center;gap:.45rem;min-height:40px;padding:.3rem .8rem;border-radius:12px;border:1px solid var(--bd,#E5E0D8);background:var(--s1,#fff);color:var(--tx,#1E242B);font-weight:600;font-size:.9rem;cursor:pointer;align-self:center;white-space:nowrap}
.vbk-btn:hover,.vbk-btn.on{border-color:var(--ac,#C8963E);background:var(--selbg,color-mix(in srgb,var(--ac,#C8963E) 10%,transparent))}
.vbk-btn svg{width:18px;height:18px;flex:none}
.vbk-btn kbd,.vbk kbd{font:600 .7rem/1 ui-monospace,Menlo,Consolas,monospace;padding:.18rem .4rem;border-radius:6px;border:1px solid var(--bd,#E5E0D8);background:var(--s2,#FAF9F6);color:var(--mu,#7a7468)}
.vbk{position:fixed;z-index:50;width:min(320px,94vw);background:var(--s1,#fff);color:var(--tx,#1E242B);border:1px solid var(--bd,#E5E0D8);border-radius:16px;box-shadow:0 24px 60px rgba(0,0,0,.28),0 4px 14px rgba(0,0,0,.12);font-family:inherit;user-select:none;-webkit-user-select:none;touch-action:none}
.vbk[hidden]{display:none}
.vbk *{box-sizing:border-box}
.vbk-bar{display:flex;align-items:center;gap:.5rem;padding:.55rem .7rem .55rem .9rem;border-bottom:1px solid var(--bd,#E5E0D8);background:var(--s2,#FAF9F6);border-radius:16px 16px 0 0;cursor:grab;touch-action:none}
.vbk.drag .vbk-bar{cursor:grabbing}
.vbk-bar b{flex:1;font-size:.9rem;font-weight:700}
.vbk-x{all:unset;cursor:pointer;width:30px;height:30px;display:inline-flex;align-items:center;justify-content:center;border-radius:8px;font-size:1.05rem;color:var(--mu,#7a7468)}
.vbk-x:hover{background:rgba(127,127,127,.18)}
.vbk-tabs{display:grid;grid-template-columns:repeat(3,1fr);gap:.25rem;padding:.5rem .6rem 0}
.vbk-tab{all:unset;cursor:pointer;text-align:center;padding:.45rem .2rem;border-radius:10px;font-size:.84rem;font-weight:600;color:var(--mu,#7a7468);border:1px solid transparent}
.vbk-tab[aria-selected=true]{color:var(--tx,#1E242B);background:var(--s2,#FAF9F6);border-color:var(--bd,#E5E0D8);box-shadow:inset 0 -2px 0 var(--ac,#C8963E)}
.vbk-pane{padding:.6rem .7rem .75rem}
.vbk-pane[hidden]{display:none}
.vbk-disp{border:1px solid var(--bd,#E5E0D8);border-radius:12px;padding:.5rem .7rem;background:var(--s2,#FAF9F6);margin-bottom:.55rem;position:relative}
.vbk-top{display:flex;align-items:center;justify-content:space-between;min-height:24px;font-size:.74rem;color:var(--mu,#7a7468)}
.vbk-mem{font-weight:700;color:var(--actx,var(--ac-d,var(--ac,#B47B2B)))}
.vbk-hbtn{all:unset;cursor:pointer;display:inline-flex;align-items:center;gap:.25rem;padding:.15rem .45rem;border-radius:8px;font-weight:600}
.vbk-hbtn:hover,.vbk-hbtn[aria-expanded=true]{background:rgba(127,127,127,.16)}
.vbk-expr{min-height:1.3rem;text-align:right;font-size:.95rem;color:var(--mu,#7a7468);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;direction:rtl}
.vbk-expr span{direction:ltr;unicode-bidi:plaintext}
.vbk-row{display:flex;align-items:center;gap:.4rem}
.vbk-tot{flex:1;text-align:right;font-family:inherit;font-size:1.7rem;font-weight:700;line-height:1.25;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.vbk-tot.err{font-size:1rem;color:#c0392b;font-family:inherit}
.vbk-cp{all:unset;cursor:pointer;flex:none;min-width:34px;height:34px;display:inline-flex;align-items:center;justify-content:center;border-radius:9px;border:1px solid var(--bd,#E5E0D8);background:var(--s1,#fff);font-size:.9rem;padding:0 .35rem}
.vbk-cp:hover{border-color:var(--ac,#C8963E)}.vbk-cp.ok{color:#2c8f55;border-color:rgba(46,160,90,.6)}
.vbk-hist{position:absolute;left:0;right:0;top:100%;margin-top:4px;z-index:2;max-height:210px;overflow:auto;border:1px solid var(--bd,#E5E0D8);border-radius:12px;background:var(--s1,#fff);box-shadow:0 12px 30px rgba(0,0,0,.2)}
.vbk-hist[hidden]{display:none}
.vbk-hist button{all:unset;cursor:pointer;display:block;width:100%;box-sizing:border-box;padding:.45rem .7rem;border-bottom:1px solid var(--bd,#E5E0D8)}
.vbk-hist button:last-child{border-bottom:0}.vbk-hist button:hover{background:var(--selbg,color-mix(in srgb,var(--ac,#C8963E) 10%,transparent))}
.vbk-hist small{display:block;color:var(--mu,#7a7468);font-size:.74rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.vbk-hist b{display:block;text-align:right;font-size:.95rem}
.vbk-hist p{margin:0;padding:.7rem;font-size:.82rem;color:var(--mu,#7a7468);text-align:center}
.vbk-fn{display:grid;grid-template-columns:repeat(6,1fr);gap:.3rem;margin-bottom:.35rem}
.vbk-keys{display:grid;grid-template-columns:repeat(4,1fr);gap:.35rem}
.vbk-k{all:unset;box-sizing:border-box;cursor:pointer;text-align:center;min-height:42px;display:flex;align-items:center;justify-content:center;border-radius:11px;border:1px solid var(--bd,#E5E0D8);background:var(--s1,#fff);font-weight:600;font-size:1.02rem;transition:background .1s,transform .05s}
.vbk-k:hover{background:var(--selbg,color-mix(in srgb,var(--ac,#C8963E) 12%,transparent))}.vbk-k:active{transform:scale(.96)}
.vbk-k:focus-visible,.vbk-tab:focus-visible,.vbk-x:focus-visible,.vbk-cp:focus-visible,.vbk-hbtn:focus-visible,.vbk-btn:focus-visible{outline:2px solid var(--ac,#C8963E);outline-offset:1px}
.vbk-k.f{min-height:34px;font-size:.74rem;background:var(--s2,#FAF9F6);color:var(--tx,#1E242B)}
.vbk-k.op{background:var(--s2,#FAF9F6);color:var(--actx,var(--ac-d,var(--ac,#B47B2B)));font-size:1.15rem}
.vbk-k.ac{color:#c0392b}
.vbk-k.eq{background:var(--ac,#C8963E);border-color:var(--ac,#C8963E);color:var(--ac-ink,#fff);font-size:1.2rem}.vbk-k.eq:hover{background:var(--ac,#B47B2B);filter:brightness(.92);border-color:var(--ac,#B47B2B)}
.vbk-sum{display:flex;align-items:center;gap:.4rem;border:1px solid var(--bd,#E5E0D8);border-radius:12px;padding:.6rem .7rem;background:var(--s2,#FAF9F6);margin-bottom:.6rem}
.vbk-sum div{flex:1}.vbk-sum small{display:block;font-size:.72rem;letter-spacing:.04em;text-transform:uppercase;color:var(--mu,#7a7468);font-weight:600}
.vbk-sum b{display:block;font-family:inherit;font-size:1.5rem;line-height:1.25}
.vbk-mini{all:unset;cursor:pointer;padding:.35rem .6rem;border-radius:9px;border:1px solid var(--bd,#E5E0D8);background:var(--s1,#fff);font-size:.8rem;font-weight:600}
.vbk-mini:hover{border-color:var(--ac,#C8963E)}
.vbk-den{display:grid;grid-template-columns:78px 1fr 92px;gap:.5rem;align-items:center;padding:.22rem 0}
.vbk-den label{font-weight:700;font-size:.92rem}
.vbk-den input,.vbk-f input{width:100%;min-height:38px;padding:.3rem .55rem;border:1px solid var(--bd,#E5E0D8);border-radius:9px;background:var(--s1,#fff);color:inherit;font:inherit;text-align:right;user-select:text;-webkit-user-select:text}
.vbk-den input:focus,.vbk-f input:focus{outline:2px solid var(--ac,#C8963E);outline-offset:0;border-color:var(--ac,#C8963E)}
.vbk-den output{text-align:right;font-size:.88rem;color:var(--mu,#7a7468);white-space:nowrap}.vbk-den output.on{color:var(--tx,#1E242B);font-weight:700}
.vbk-f{margin-bottom:.6rem}.vbk-f label{display:block;font-size:.8rem;font-weight:600;margin-bottom:.2rem;color:var(--mu,#7a7468)}
.vbk-q{display:flex;gap:.35rem;margin-top:.4rem}.vbk-q .vbk-mini{flex:1;text-align:center}.vbk-q .vbk-mini.on{background:var(--ac,#C8963E);border-color:var(--ac,#C8963E);color:var(--ac-ink,#fff)}
.vbk-res{border:1px solid var(--bd,#E5E0D8);border-radius:12px;padding:.7rem;background:var(--s2,#FAF9F6)}
.vbk-res .l{display:flex;justify-content:space-between;align-items:center;gap:.5rem;padding:.15rem 0;font-size:.9rem}
.vbk-res .g{color:#1a8f5a;font-weight:700}
.vbk-res .p{font-family:inherit;font-size:1.5rem;font-weight:700}
.vbk-hint{font-size:.74rem;color:var(--mu,#7a7468);margin:.45rem 0 0;text-align:center}
@media(max-width:560px){.vbk{width:min(340px,96vw)}.vbk-k{min-height:46px}.vbk-btn kbd{display:none}}
`;
function style(){let st=document.getElementById('vbk-css');if(!st){st=document.createElement('style');st.id='vbk-css';document.head.appendChild(st);}if(st.textContent!==CSS)st.textContent=CSS;}

/* ---- utilidades ---- */
const r2=n=>Math.round((n+Number.EPSILON)*100)/100;
const fmt=n=>'$ '+r2(n).toLocaleString('es-AR',{minimumFractionDigits:0,maximumFractionDigits:2});
const plain=n=>{const s=r2(n).toFixed(2).replace(/\.?0+$/,'');return s.replace('.',',');};
const parseNum=v=>{const s=String(v==null?'':v).trim().replace(/\./g,'').replace(',','.');const n=parseFloat(s);return isNaN(n)?0:n;};
const OPS='+−×÷';
/* evaluador seguro: descenso recursivo, sin eval. Porcentajes relativos: 1000 + 10% = 1100 · 1000 − 15% = 850 · 200 × 10% = 20 */
function evaluate(src){
 let s=String(src).replace(/\s/g,'').replace(/÷/g,'/').replace(/×/g,'*').replace(/−/g,'-');
 let open=0;for(const ch of s){if(ch==='(')open++;else if(ch===')')open--;}
 s=s.replace(/[+\-*/,]+$/,'');while(open-->0)s+=')';
 if(!s)throw new Error('vacío');
 let i=0;const peek=()=>s[i];
 const number=()=>{const m=/^(\d+(?:,\d*)?|,\d+)/.exec(s.slice(i));if(!m)throw new Error('sintaxis');i+=m[0].length;return parseFloat(m[0].replace(',','.'));};
 const primary=()=>{let v;const c=peek();
  if(c==='('){i++;const r=expr();if(peek()!==')')throw new Error('sintaxis');i++;v=r.v;}
  else if(c==='-'){i++;const r=primary();return{v:-r.v,pct:r.pct};}
  else if(c==='+'){i++;return primary();}
  else v=number();
  let pct=false;while(peek()==='%'){i++;v=v/100;pct=true;}return{v,pct};};
 const term=()=>{let r=primary();let single=true;
  while(peek()==='*'||peek()==='/'){const op=s[i++];const b=primary();single=false;
   if(op==='*')r={v:r.v*b.v};else{if(b.v===0)throw new Error('div0');r={v:r.v/b.v};}}
  return{v:r.v,pct:single&&r.pct};};
 function expr(){let r=term();
  while(peek()==='+'||peek()==='-'){const op=s[i++];const b=term();const rhs=b.pct?r.v*b.v:b.v;r={v:op==='+'?r.v+rhs:r.v-rhs};}
  return r;}
 const out=expr();if(i!==s.length)throw new Error('sintaxis');
 if(!isFinite(out.v))throw new Error('div0');
 return r2(out.v);}

/* ---- estado (se recuerda en este equipo) ---- */
let st={x:null,y:null,tab:'calc',bills:{},mem:0,hist:[],open:false};
try{const o=JSON.parse(localStorage.getItem(KEY)||'null');if(o&&typeof o==='object')st=Object.assign(st,o,{open:false});}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify({x:st.x,y:st.y,tab:st.tab,bills:st.bills,mem:st.mem,hist:st.hist.slice(0,10)}));}catch(e){}};
let expr='',just=false,last=0,err='',histOpen=false,mg={cost:'',pct:''};
let root=null;

/* ---- calculadora ---- */
const isDigit=c=>/\d/.test(c||'');
const lastCh=()=>expr.slice(-1);
function press(k){err='';
 if(just&&(isDigit(k)||k===','||k==='('||k==='mr')){expr='';just=false;}else if(just)just=false;
 if(isDigit(k)){if(lastCh()===')'||lastCh()==='%')expr+='×';expr+=k;}
 else if(k===','){const seg=expr.split(/[+−×÷()%]/).pop();if(seg.includes(','))return;if(lastCh()===')'||lastCh()==='%')expr+='×';expr+=seg===''?'0,':',';}
 else if(OPS.includes(k)){if(!expr){if(k==='−')expr='−';return render();}
  const l=lastCh();if(l==='('){if(k==='−')expr+='−';}else if(OPS.includes(l)){expr=expr.slice(0,-1)+k;}else if(l===','){expr=expr.slice(0,-1)+k;}else expr+=k;}
 else if(k==='%'){if(isDigit(lastCh())||lastCh()===')')expr+='%';}
 else if(k==='()'){const open=(expr.match(/\(/g)||[]).length,close=(expr.match(/\)/g)||[]).length,l=lastCh();
  if(!expr||OPS.includes(l)||l==='(')expr+='(';else if(open>close&&(isDigit(l)||l===')'||l==='%'))expr+=')';else expr+='×(';}
 else if(k==='bs'){expr=expr.slice(0,-1);}
 else if(k==='ac'){expr='';last=0;}
 else if(k==='='){return equal();}
 else if(k==='mr'){if(st.mem){const l=lastCh();if(!expr||OPS.includes(l)||l==='(')expr+=plain(st.mem);}}
 render();}
function cur(){if(!expr)return last;try{return evaluate(expr);}catch(e){return null;}}
function pushHist(e,r){st.hist.unshift({e,r});st.hist=st.hist.slice(0,10);save();}
function equal(){if(!expr)return render();try{const r=evaluate(expr);pushHist(expr,r);last=r;expr=plain(r);just=true;err='';}catch(e){err=e.message==='div0'?'No se puede dividir por 0':'Revisá la cuenta';}render();}
function mem(op){const v=cur();if(op==='mc'){st.mem=0;}else if(v===null){err='Revisá la cuenta';return render();}else if(op==='m+')st.mem=r2(st.mem+v);else if(op==='m-')st.mem=r2(st.mem-v);save();render();}
function iva(dir){const v=cur();if(v===null||(!expr&&!last)){err=expr?'Revisá la cuenta':'';return render();}
 const r=r2(dir>0?v*IVA:v/IVA);pushHist(plain(v)+(dir>0?' +IVA':' −IVA'),r);last=r;expr=plain(r);just=true;err='';render();}
function copy(text,btn){const done=()=>{if(!btn)return;const o=btn.dataset.o||btn.textContent;btn.dataset.o=o;btn.classList.add('ok');btn.textContent='✓';btn.title='Copiado';clearTimeout(btn._t);btn._t=setTimeout(()=>{btn.classList.remove('ok');btn.textContent=o;btn.title='Copiar';},1400);};
 const fb=()=>{const ta=document.createElement('textarea');ta.value=text;ta.style.cssText='position:fixed;opacity:0';document.body.appendChild(ta);ta.select();try{document.execCommand('copy');done();}catch(e){}ta.remove();};
 try{navigator.clipboard.writeText(text).then(done,fb);}catch(e){fb();}}
const E=s=>String(s).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
const q=sel=>root&&root.querySelector(sel);
function render(){if(!root)return;
 const m=q('.vbk-mem');m.hidden=!st.mem;m.textContent=st.mem?'M: '+fmt(st.mem):'';
 const v=expr?(()=>{try{return evaluate(expr);}catch(e){return null;}})():last;
 const t=q('.vbk-tot');if(err){t.className='vbk-tot err';t.textContent=err;}else{t.className='vbk-tot';t.textContent=fmt(v===null?(last||0):v);}
 q('.vbk-expr span').textContent=expr?expr.replace(/([+−×÷])/g,' $1 '):' ';
 q('.vbk-cp.main').dataset.val=plain(v===null?last:v);
 const h=q('.vbk-hist');h.hidden=!histOpen;q('.vbk-hbtn').setAttribute('aria-expanded',histOpen?'true':'false');
 if(histOpen)h.innerHTML=st.hist.length?st.hist.map((x,i)=>`<button type="button" data-hi="${i}"><small>${E(x.e.replace(/([+−×÷])/g,' $1 '))}</small><b>${fmt(x.r)}</b></button>`).join(''):'<p>Todavía no hay operaciones.</p>';}

/* ---- billetes ---- */
function billsTotal(){return DEN.reduce((a,d)=>a+d*(Math.max(0,parseInt(st.bills[d],10)||0)),0);}
function renderBills(){if(!root)return;let tot=0;DEN.forEach(d=>{const n=Math.max(0,parseInt(st.bills[d],10)||0);tot+=n*d;const o=q(`output[data-d="${d}"]`);if(o){o.textContent=fmt(n*d);o.classList.toggle('on',n>0);}});
 q('.vbk-btot').textContent=fmt(tot);const u=q('[data-k="toarq"]');if(u)u.hidden=!arqInput();}
const arqInput=()=>{const L=[...document.querySelectorAll('#arTot,input[data-aq="decl"]')].filter(x=>x.offsetParent!==null);return L[0]||null;};

/* ---- margen ---- */
function renderMargin(){if(!root)return;const c=parseNum(mg.cost),p=parseNum(mg.pct);const price=r2(c*(1+p/100)),gain=r2(price-c);
 q('.vbk-gain').textContent=(gain>=0?'+ ':'− ')+fmt(Math.abs(gain));q('.vbk-price').textContent=fmt(price);
 q('.vbk-real').textContent=price>0?(r2(gain/price*100)).toLocaleString('es-AR')+' %':'—';
 root.querySelectorAll('[data-pct]').forEach(b=>b.classList.toggle('on',parseNum(b.dataset.pct)===p&&mg.pct!==''));
 q('.vbk-cp.price').dataset.val=plain(price);}

/* ---- ventana ---- */
const ICON='<img class="vbx-ic" width="20" height="20" alt="" aria-hidden="true" draggable="false" src="data:image/webp;base64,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">';
function build(){style();root=document.createElement('div');root.className='vbk';root.id='vbkalc';root.hidden=true;root.setAttribute('role','dialog');root.setAttribute('aria-label','Herramientas de cálculo');
 const key=(k,l,c)=>`<button type="button" class="vbk-k ${c||''}" data-k="${k}">${l}</button>`;
 root.innerHTML=`<div class="vbk-bar"><span aria-hidden="true">${ICON.replace('<svg','<svg width="18" height="18"')}</span><b>Herramientas de cálculo</b><button type="button" class="vbk-x" data-k="close" aria-label="Cerrar (Esc)" title="Cerrar (Esc)">✕</button></div>
 <div class="vbk-tabs" role="tablist">${[['calc','Calc'],['bill','Billetes'],['marg','Margen']].map(([k,t])=>`<button type="button" role="tab" class="vbk-tab" data-tab="${k}" aria-selected="${st.tab===k}">${t}</button>`).join('')}</div>
 <div class="vbk-pane" data-pane="calc"><div class="vbk-disp"><div class="vbk-top"><span class="vbk-mem" hidden></span><button type="button" class="vbk-hbtn" aria-expanded="false" style="margin-left:auto"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l3 2"/></svg>Historial</button></div><div class="vbk-hist" hidden></div>
 <div class="vbk-expr"><span>&nbsp;</span></div><div class="vbk-row"><div class="vbk-tot">$ 0</div><button type="button" class="vbk-cp main" title="Copiar" aria-label="Copiar resultado" data-k="copy">⧉</button></div></div>
 <div class="vbk-fn">${key('mc','MC','f')}${key('mr','MR','f')}${key('m+','M+','f')}${key('m-','M−','f')}${key('iva+','+IVA','f')}${key('iva-','−IVA','f')}</div>
 <div class="vbk-keys">${key('ac','AC','ac')}${key('()','( )','op')}${key('%','%','op')}${key('÷','÷','op')}${key('7','7')}${key('8','8')}${key('9','9')}${key('×','×','op')}${key('4','4')}${key('5','5')}${key('6','6')}${key('−','−','op')}${key('1','1')}${key('2','2')}${key('3','3')}${key('+','+','op')}${key('0','0')}${key(',',',')}${key('bs','⌫')}${key('=','=','eq')}</div>
 <p class="vbk-hint">Teclado: números, + − * /, % ( ), Enter y Retroceso</p></div>
 <div class="vbk-pane" data-pane="bill" hidden><div class="vbk-sum"><div><small>Total efectivo</small><b class="vbk-btot">$ 0</b></div><button type="button" class="vbk-mini" data-k="breset">Reset</button><button type="button" class="vbk-cp" data-k="bcopy" title="Copiar" aria-label="Copiar total">⧉</button></div>
 ${DEN.map(d=>`<div class="vbk-den"><label for="vbkb${d}">$ ${d.toLocaleString('es-AR')}</label><input id="vbkb${d}" data-d="${d}" inputmode="numeric" autocomplete="off" placeholder="0" aria-label="Cantidad de billetes de ${d}"><output data-d="${d}" for="vbkb${d}">$ 0</output></div>`).join('')}
 <button type="button" class="vbk-mini" data-k="toarq" hidden style="width:100%;margin-top:.5rem;text-align:center">Pasar al arqueo (efectivo contado)</button></div>
 <div class="vbk-pane" data-pane="marg" hidden><div class="vbk-f"><label for="vbkm-c">Costo del producto ($)</label><input id="vbkm-c" inputmode="decimal" autocomplete="off" placeholder="0" data-m="cost"></div>
 <div class="vbk-f"><label for="vbkm-p">Margen de ganancia (%)</label><input id="vbkm-p" inputmode="decimal" autocomplete="off" placeholder="0" data-m="pct"><div class="vbk-q">${[20,30,50].map(p=>`<button type="button" class="vbk-mini" data-pct="${p}">${p}%</button>`).join('')}</div></div>
 <div class="vbk-res"><div class="l"><span>Ganancia neta</span><b class="g vbk-gain">+ $ 0</b></div><div class="l"><span>Margen real sobre el precio</span><span class="vbk-real">—</span></div><div class="l" style="margin-top:.3rem;align-items:flex-end"><span>Precio sugerido</span><span style="display:flex;align-items:center;gap:.4rem"><b class="p vbk-price">$ 0</b><button type="button" class="vbk-cp price" data-k="mcopy" title="Copiar" aria-label="Copiar precio sugerido">⧉</button></span></div></div>
 <p class="vbk-hint">El margen se calcula sobre el costo: precio = costo + costo × margen.</p></div>`;
 document.body.appendChild(root);
 DEN.forEach(d=>{const i=root.querySelector(`input[data-d="${d}"]`);if(st.bills[d])i.value=st.bills[d];});
 tab(st.tab,true);place();render();renderBills();renderMargin();
 root.addEventListener('click',onClick);
 root.addEventListener('input',e=>{const t=e.target;if(t.dataset.d&&t.tagName==='INPUT'){t.value=t.value.replace(/\D/g,'').slice(0,5);st.bills[t.dataset.d]=t.value;save();renderBills();}
  else if(t.dataset.m){mg[t.dataset.m]=t.value.replace(/[^\d,.]/g,'');t.value=mg[t.dataset.m];renderMargin();}});
 root.querySelector('.vbk-bar').addEventListener('pointerdown',dragStart);}
function place(){const w=root.offsetWidth||320,h=root.offsetHeight||460;let x=st.x,y=st.y;
 if(x==null||y==null){x=Math.max(8,innerWidth-w-28);y=Math.max(8,Math.min(140,innerHeight-h-8));}
 x=Math.min(Math.max(8-w+80,x),innerWidth-80);y=Math.min(Math.max(0,y),innerHeight-48);root.style.left=x+'px';root.style.top=y+'px';}
function tab(k,quiet){st.tab=k;if(!root)return;root.querySelectorAll('.vbk-tab').forEach(b=>b.setAttribute('aria-selected',String(b.dataset.tab===k)));root.querySelectorAll('.vbk-pane').forEach(p=>p.hidden=p.dataset.pane!==k);if(k!=='calc'){histOpen=false;render();}if(k==='bill')renderBills();if(!quiet)save();}
function onClick(e){const b=e.target.closest('button');if(!b)return;
 if(b.dataset.tab)return tab(b.dataset.tab);
 if(b.dataset.hi!==undefined){const x=st.hist[+b.dataset.hi];if(x){expr=plain(x.r);just=false;last=x.r;histOpen=false;err='';render();}return;}
 if(b.classList.contains('vbk-hbtn')){histOpen=!histOpen;return render();}
 if(b.dataset.pct){mg.pct=b.dataset.pct;const i=q('[data-m="pct"]');i.value=mg.pct;return renderMargin();}
 const k=b.dataset.k;if(!k)return;
 if(k==='close')return setOpen(false);
 if(k==='copy')return copy(b.dataset.val||plain(cur()||0),b);
 if(k==='bcopy')return copy(String(billsTotal()),b);
 if(k==='mcopy')return copy(b.dataset.val||'0',b);
 if(k==='breset'){st.bills={};root.querySelectorAll('input[data-d]').forEach(i=>i.value='');save();return renderBills();}
 if(k==='toarq'){const i=arqInput();if(i){i.value=String(billsTotal());i.dispatchEvent(new Event('input',{bubbles:true}));try{CM.toast('Efectivo contado cargado en el arqueo');}catch(_){}}return;}
 if(k==='mc'||k==='m+'||k==='m-')return mem(k);
 if(k==='iva+')return iva(1);if(k==='iva-')return iva(-1);
 press(k);}
/* arrastre desde la barra superior (mouse, lápiz o dedo) */
let dg=null;
function dragStart(e){if(e.target.closest('button'))return;const r=root.getBoundingClientRect();dg={dx:e.clientX-r.left,dy:e.clientY-r.top,id:e.pointerId};e.currentTarget.setPointerCapture(e.pointerId);root.classList.add('drag');
 e.currentTarget.onpointermove=ev=>{if(!dg)return;st.x=ev.clientX-dg.dx;st.y=ev.clientY-dg.dy;place();};
 e.currentTarget.onpointerup=e.currentTarget.onpointercancel=ev=>{dg=null;root.classList.remove('drag');ev.currentTarget.onpointermove=ev.currentTarget.onpointerup=ev.currentTarget.onpointercancel=null;save();};}
function setOpen(v){if(v&&!root)build();if(!root)return;st.open=v;root.hidden=!v;if(v){place();render();renderBills();}
 document.querySelectorAll('.vbk-btn').forEach(b=>{b.classList.toggle('on',v);b.setAttribute('aria-pressed',String(v));});}
function toggle(){setOpen(!(root&&!root.hidden));}
CM.acts['calc-toggle']=()=>toggle();window.vbCalc=CM.calcToggle=toggle;CM.calcBtn=()=>{style();return`<button type="button" class="vbk-btn${root&&!root.hidden?' on':''}" data-act="calc-toggle" aria-pressed="${!!(root&&!root.hidden)}" title="Calculadora (Alt+C)">${ICON}Calculadora <kbd>Alt+C</kbd></button>`;};

/* ---- teclado: Alt+C global · Esc cierra · teclado físico sólo en Calc y sin campo enfocado ---- */
const typing=el=>!!el&&(/^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName)||el.isContentEditable);
document.addEventListener('keydown',e=>{
 if(e.altKey&&!e.ctrlKey&&!e.metaKey&&e.code==='KeyC'){if(!user())return;e.preventDefault();e.stopPropagation();return toggle();}
 if(!root||root.hidden)return;
 if(e.key==='Escape'){if(document.querySelector('.ov'))return;e.preventDefault();return setOpen(false);}
 if(st.tab!=='calc'||typing(document.activeElement)||e.ctrlKey||e.metaKey||e.altKey||document.querySelector('.ov'))return;
 const k=e.key;let m=null;
 if(/^\d$/.test(k))m=k;else if(k==='+')m='+';else if(k==='-')m='−';else if(k==='*'||k==='x'||k==='X')m='×';else if(k==='/')m='÷';else if(k===','||k==='.')m=',';else if(k==='%')m='%';else if(k==='('||k===')')m=k;else if(k==='Enter'||k==='=')m='=';else if(k==='Backspace')m='bs';else if(k==='Delete')m='ac';
 if(m===null)return;e.preventDefault();e.stopPropagation();
 if(m==='('||m===')'){const l=lastCh();if(just){expr='';just=false;}if(m==='('){if(isDigit(l)||l===')'||l==='%')expr+='×';expr+='(';}else if(((expr.match(/\(/g)||[]).length>(expr.match(/\)/g)||[]).length))expr+=')';render();return;}
 press(m);},true);
/* se cierra sola al salir de la sesión */
setInterval(()=>{try{if(root&&!root.hidden&&!user())setOpen(false);}catch(e){}},1500);

/* ---- botón en la Caja y en el arqueo ---- */
['caja','cierre'].forEach(k=>{const v=CM.VIEWS&&CM.VIEWS[k];if(!v)return;CM.VIEWS[k]=function(){const h=v.apply(this,arguments);try{const i=h.indexOf('</h1>');if(i>0)return h.slice(0,i+5)+'<div style="margin-top:8px">'+CM.calcBtn()+'</div>'+h.slice(i+5);}catch(e){}return h;};});
})();

/* Vincular Business 1.0 · Funciones nuevas para los sistemas ONG: calendario, consultar sin cargar, motivo, informes, avisos y sonidos.
   Fuente: AlmacenRAVE/tools/ong/extras.js (no editar la copia). Es una capa: lee lo que el sistema ya tiene y respeta los permisos de cada usuario.
   Los importes van en centavos. Cada función se prende o apaga con ad.on(clave). */
(function(){
if(window.VBExtra)return;
function crear(ad){
const d=document,esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const N=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim(),n2=(x,m)=>Number(x||0).toLocaleString('es-AR',{maximumFractionDigits:m==null?2:m});
const TF=(f,r)=>{try{return f()}catch(e){return r}},hoy=ad.hoy,okK=k=>/^\d{4}-\d{2}-\d{2}$/.test(k||''),add=(k,n)=>{const x=new Date(k+'T12:00:00Z');x.setUTCDate(x.getUTCDate()+n);return x.toISOString().slice(0,10)},dmy=k=>k.slice(8)+'/'+k.slice(5,7)+'/'+k.slice(0,4);
const PC=()=>innerWidth>=900,vivo=()=>TF(ad.ok,false);
const TX=Object.assign({prod:'Producto',porprod:'Por producto',pac:'Paciente',porpac:'Por paciente',us:'Persona',porus:'Por quien entregó',med:'Medio',pormed:'Por medio',ops:'Entregas',vacio:'No hay entregas para mostrar en estas fechas.',fl:'Flores',kfl:'Flores entregadas',val:'Aportes',kval:'Aportes y ventas',kpac:'Pacientes atendidos',sinpac:'Venta de mostrador (sin paciente)',lleva:'Quién lo lleva',entrega:'Quién lo entrega',prods:'Productos',meds:'Medios',ult:'Últimas entregas'},ad.txt),FL=TX.fl!==null;
const B=ad.btn,P=ad.pri,I=ad.inp;
/* ---------- estilo ---------- */
const st=d.createElement('style');st.id='vbx-css';st.textContent=`.vbx,.vbx-m,.vbx-i{${ad.vars}}
.vbx-t{position:relative;box-sizing:border-box;width:40px;min-width:40px;height:40px;padding:0;display:inline-flex;align-items:center;justify-content:center;flex:none}.vbx-t svg{width:20px!important;height:20px!important;flex:none}.vbx-t[aria-pressed=true]{border-color:var(--xA)}.vbx-n{position:absolute;top:-6px;right:-6px;min-width:18px;height:18px;padding:0 4px;box-sizing:border-box;border-radius:99px;background:#c0392b;color:#fff;font-size:11px;font-weight:700;line-height:18px;text-align:center}
.vbx{position:fixed;z-index:${ad.z||96};width:min(384px,96vw);display:flex;flex-direction:column;background:var(--xF);color:var(--xT);border:1px solid var(--xL);border-radius:16px;box-shadow:0 24px 60px rgba(0,0,0,.28)}.vbx[hidden]{display:none}
.vbx-b{display:flex;align-items:center;gap:8px;padding:8px 8px 8px 14px;border-bottom:1px solid var(--xL);cursor:grab;touch-action:none;flex:none}.vbx-b svg{width:18px;height:18px}.vbx-b b{flex:1}.vbx-x{all:unset;box-sizing:border-box;width:40px;height:40px;text-align:center;line-height:40px;border-radius:9px;cursor:pointer}.vbx-c{overflow:auto;padding:10px 13px 15px;overscroll-behavior:contain}
.vbx-m1{display:flex;align-items:center;gap:5px;margin-bottom:5px}.vbx-m1 b{flex:1;text-align:center;font-size:16px}.vbx b::first-letter,.vbx h4::first-letter{text-transform:uppercase}.vbx-m1 button{all:unset;box-sizing:border-box;border:1px solid var(--xL);border-radius:10px;min-width:40px;height:40px;text-align:center;font-weight:700;cursor:pointer}.vbx-m1 .h{padding:0 13px;font-size:14px}
.vbx-g{display:grid;grid-template-columns:repeat(7,1fr);gap:2px}.vbx-g em{font-style:normal;text-align:center;font-size:12px;color:var(--xM);font-weight:700;padding:3px 0}.vbx-d{all:unset;box-sizing:border-box;border:1px solid transparent;font-weight:600;font-size:15px;height:42px;border-radius:10px;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px}.vbx-d:hover{background:var(--xS)}.vbx-d.o{color:var(--xM);font-weight:400}.vbx-d.y{border-color:var(--xA)}.vbx-d[aria-pressed=true]{background:var(--xA);color:var(--xK)}.vbx-d span{display:flex;gap:2px;height:6px}.vbx-d i,.vbx-f i{width:6px;height:6px;border-radius:50%;display:inline-block}.vbx-d[aria-pressed=true] i{box-shadow:0 0 0 1px #fff}
.vbx-f{display:flex;flex-wrap:wrap;gap:5px;margin-top:10px}.vbx-f button{all:unset;box-sizing:border-box;display:inline-flex;align-items:center;gap:6px;border:1px solid var(--xL);border-radius:99px;font-size:12.5px;font-weight:600;padding:3px 10px;min-height:32px;cursor:pointer}.vbx-f button[aria-pressed=false]{opacity:.6;text-decoration:line-through}.vbx h4{margin:15px 0 5px;font-size:15.5px}.vbx ul{list-style:none;margin:0;padding:0}.vbx-i1{display:flex;align-items:center;gap:10px;border-bottom:1px solid var(--xL);border-left:3px solid var(--c);padding-left:10px}.vbx-i1>input{width:20px;height:20px;margin:0;flex:none;accent-color:var(--xA)}.vbx-i1 button{all:unset;box-sizing:border-box;flex:1;min-width:0;padding:8px 0;min-height:46px;cursor:pointer;overflow-wrap:anywhere}.vbx-i1 button b{display:block;font-size:14.5px}.vbx-i1 small{color:var(--xM);font-size:13px}.vbx-i1.k b{text-decoration:line-through;color:var(--xM)}.vbx-0{color:var(--xM);padding:8px 0}
.vbx details{margin-top:11px;border:1px solid var(--xL);border-radius:12px;padding:8px 11px}.vbx summary{cursor:pointer;font-weight:700;font-size:14.5px}.vbx form{margin-top:13px;border-top:1px solid var(--xL);padding-top:8px}.vbx label{display:block;margin:8px 0 4px;font-size:13.5px;font-weight:600}.vbx form .in,.vbx form input,.vbx form select{width:100%;box-sizing:border-box;font-size:16px}.vbx-2{display:grid;grid-template-columns:1fr 1fr;gap:10px}.vbx-3{display:flex;gap:8px;justify-content:flex-end;margin-top:12px}.vbx-e{color:var(--xR);margin:7px 0 0;font-size:14px;min-height:0}.vbx-e:empty{display:none}.vbx-w{width:100%;margin-top:13px;justify-content:center}
.vbx button:focus-visible,.vbx-i button:focus-visible,.vbx-m button:focus-visible,.vbx-i tr:focus-visible{outline:3px solid var(--xA);outline-offset:1px}
.vbx-m{position:fixed;inset:0;z-index:${(ad.z||96)+4};background:rgba(0,0,0,.5);display:flex;align-items:center;justify-content:center;padding:14px;color:var(--xT)}.vbx-m>div{background:var(--xF);border:1px solid var(--xL);border-radius:18px;width:min(560px,100%);max-height:calc(100dvh - 28px);overflow:auto;padding:18px;box-sizing:border-box;box-shadow:0 24px 60px rgba(0,0,0,.35)}.vbx-m.g>div{width:min(760px,100%)}.vbx-h{display:flex;align-items:center;gap:8px}.vbx-h h2{flex:1;margin:0;font-size:1.2rem}.vbx-m .no{color:var(--xM);font-size:14px;margin:6px 0 12px}
.vbx-q{display:block;width:100%;box-sizing:border-box;font-size:17px;min-height:48px}.vbx-l{display:grid;gap:7px;margin-top:11px;max-height:48vh;overflow:auto}.vbx-l button{all:unset;box-sizing:border-box;display:flex;gap:12px;align-items:center;border:1px solid var(--xL);border-radius:12px;padding:9px 13px;min-height:48px;cursor:pointer}.vbx-l button:hover{background:var(--xS)}.vbx-l span{flex:1;min-width:0}.vbx-l small,.vbx-p small{display:block;color:var(--xM);font-size:13px}.vbx-l b{white-space:nowrap}.vbx-p{text-align:center;padding:14px 0 4px}.vbx-p .n{font-weight:700;font-size:18px}.vbx-p .v{font-size:clamp(38px,10vw,54px);font-weight:800;line-height:1.15;font-variant-numeric:tabular-nums}.vbx-p .v small{display:inline;font-size:17px;font-weight:600}.vbx-p .${B.split(' ')[0]}{margin-top:13px;min-height:46px}
.vbx-o{border:0;padding:0;margin:14px 0 0;display:grid;grid-template-columns:1fr 1fr;gap:8px;min-width:0}.vbx-o legend{font-weight:700;padding:0;margin-bottom:8px}.vbx-o label{display:flex;align-items:center;gap:10px;border:1px solid var(--xL);border-radius:12px;padding:8px 13px;min-height:48px;box-sizing:border-box;cursor:pointer;font-weight:600;margin:0}.vbx-o input{flex:none;width:19px;height:19px;margin:0;accent-color:var(--xA)}.vbx-o label:has(:checked){border-color:var(--xA);background:var(--xS)}.vbx-u{list-style:none;margin:8px 0;padding:0}.vbx-u li{display:flex;justify-content:space-between;gap:14px;padding:7px 0;border-bottom:1px solid var(--xL)}.vbx-u li span{min-width:0;overflow-wrap:anywhere}.vbx-u li small{color:var(--xM)}.vbx-u li b{white-space:nowrap}.vbx-m h4{margin:15px 0 4px}
.vbx-s{display:grid;gap:12px}.vbx-s label{display:grid;gap:5px;font-weight:600;font-size:14.5px}.vbx-s label.c{display:flex;align-items:center;gap:10px;min-height:40px}.vbx-s .c input{width:20px;height:20px;margin:0;flex:none;accent-color:var(--xA)}
.vbx-i .r1{display:flex;flex-wrap:wrap;gap:7px;align-items:center;margin:12px 0}.vbx-i .r1 [aria-pressed=true],.vbx-i .r1 [aria-selected=true]{background:var(--xA);color:var(--xK);border-color:var(--xA)}.vbx-i .r1 label{display:flex;align-items:center;gap:7px;font-weight:600}.vbx-i .k4{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:13px;margin:13px 0}.vbx-i .k4>div{background:var(--xF);border:1px solid var(--xL);border-left:3px solid var(--xA);border-radius:14px;padding:13px 15px;display:grid;gap:3px;min-width:0}.vbx-i .k4 b{font-size:23px;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}.vbx-i small{color:var(--xM);font-size:13px}.vbx-i .cj{background:var(--xF);border:1px solid var(--xL);border-radius:16px;padding:15px}.vbx-i table{width:100%;border-collapse:collapse}.vbx-i th{text-align:left;font-size:13px;color:var(--xM);padding:8px;border-bottom:1px solid var(--xL)}.vbx-i td{padding:10px 8px;border-bottom:1px solid var(--xL);vertical-align:middle}.vbx-i .r{text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums}.vbx-i tbody tr{cursor:pointer}.vbx-i tbody tr:hover{background:var(--xS)}.vbx-i .ba{display:block;height:5px;border-radius:9px;background:var(--xS);margin-top:6px;max-width:280px}.vbx-i .ba i{display:block;height:100%;border-radius:9px;background:var(--xA)}.vbx-i .up{color:var(--xV);font-weight:700}.vbx-i .dn{color:var(--xR);font-weight:700}.vbx-i .tw{overflow-x:auto}
.vbx-fn{border-top:1px solid var(--xL)}.vbx-fn:first-of-type{border-top:0}
html.vbx-ar ${ad.toastSel}{top:calc(76px + env(safe-area-inset-top))!important;bottom:auto!important}@media(min-width:900px){html.vbx-de ${ad.toastSel}{top:76px!important;bottom:auto!important;left:auto!important;right:18px!important;transform:none!important}}
@media(max-width:899px){.vbx{left:0!important;right:0;bottom:0;top:auto!important;width:100%;max-height:88dvh!important;border-radius:18px 18px 0 0;z-index:${(ad.z||96)+2}}.vbx-b{cursor:default}.vbx-d{height:44px}.vbx-m{padding:0;align-items:flex-end}.vbx-m>div{border-radius:18px 18px 0 0;max-height:94dvh;width:100%!important}.vbx-o{grid-template-columns:1fr}.vbx-i .k4{grid-template-columns:1fr 1fr;gap:9px}.vbx-i .k4 b{font-size:19px}.vbx-i thead{display:none}.vbx-i tbody tr{display:grid;grid-template-columns:1fr auto;padding:10px 0;border-bottom:1px solid var(--xL)}.vbx-i td{border:0;padding:2px 4px;display:block}.vbx-i td:first-child{grid-column:1/-1}.vbx-i td[data-l]{text-align:left}.vbx-i td[data-l]::before{content:attr(data-l) ": ";color:var(--xM);font-size:13px}}
@media print{.vbx,.vbx-m,.vbx-np{display:none!important}}`;d.head.appendChild(st);
const sv=p=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>';
/* los mismos dibujos de color de Almacén RAVE (p5k-iconos.js) */
const ICO='<img class="vbx-ic" width="20" height="20" alt="" aria-hidden="true" draggable="false" src="data:image/webp;base64,UklGRvYDAABXRUJQVlA4WAoAAAAQAAAANwAANwAAQUxQSNsAAAABgLNt2/nl/WfbmmzbtusjmKNtbR1N1ubNNj9Bq2273t/v1/8OU0NETAD5CVXNbfhsLv8luo1br4CbhfJcBCsfXkH3otkJDb7iPmeyanhFfoll4fgC9XqlwTT8Ct7MIPuEdi9F83uFj6CV4dXRhvAGaMt447QNvNnvNo83QUvFK/4vKhEvnxaOF0/TeIbzpJFptFNhBi+0esLciXWgwEJiFenBnbCVGcM58SfsBVKPMJ67dQhHTTvXrO7JFT7P9FQH25uIcCDaGU0tiBXuAoS7amhaFp8z4wzJHxwAVlA4IPQCAACQDwCdASo4ADgAPj0YiEMiIaEY+420IAPEsgBebuBtf0L/D8l/s6KB2sNs7zyXoA3iv0AOlF/dL0crmdXbf3jOU/4Bs5yDfvLP5daGIVBZmbQGA6WwGHFu1QSqhFPn/HUL6wYIlkvFOEYXpkDyWLMiSbVBMuv5EYobHPy7ZTh+zYJ1qK8AAP7x3SUguxKitgH6l60EEBsHtDZAanBX/hh/Cn6ot7J9cRZs92/GN0C/x/+1PhYw86cv1dyK1baQmmhHi8cfpL9oWT1R9XdrdeN7Ov592WyLndOuKy2Ju8TEfrXF3EX+JAhpbkQYmGjE8ZUA+JBhxpY1SfNY3Lt8Xwe9Tis+9AzdHx3aqISOYb772flDSpGmKIaUvgnWA1fqJmymm8wKXTOHWTZ3TPYkp9wcGnvN0wuMucwjth9zEpG7s+Ejx+4vnf23rNH/QUhtmoCyWpRSrCCX86xHYNLB5WwR+sO6NYDiAT+1xxi9nEycI5eZBl2lxSQ6+x/XBgTXxit7Mlhj5MXP9eJSNecpJtmX8RDOr5gCBxLKL6bB2hBCt3Fp7d5gbRHTxFVfQk95cmqARHg4w5XWYOgTrbIVDPHnerCOTgNFVPuBu9yr91NRD3YsdUmeHHSEubKPz9So2aZ2Wkmo0H6lKgtNFDrTJm15NkvzQaDmFdFccqCn5gexf1lQ2G2Nvq0Tst7odB/XtezpG0TA8IwZOP+rB1ek9X2QL/H2KiGy2wVHisohJ7Zr7kvgBRQ+xRxLyA7IQZpedIcg0JxyzRIw7P8DExOCwucn1Z7k394OkhbmQUf8f8Xd6wggLtic7/E5b4mAn+OJP7/6/sq8pWQGvrBbJfVCcSlalIWSB2igRUNQm45xju+C03TlsRNmb31Z0NUnArT/H5S2fJfG73X0TKPT/LcU9bNFd3tlwAnwiJ73uizE4TxgV/UPhWyWYnlMfHIghYhYeSqSlmDCzzksEQlcv3KN8Vv7zHyepPYl7KGh3jdP0pM4c5t8oAA=">',
 ICAL='<img class="vbx-ic" width="20" height="20" alt="" aria-hidden="true" draggable="false" src="data:image/webp;base64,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">';
/* ---------- ventana ---------- */
let M=null,volver=null;
function cierra(){if(!M)return;const m=M;M=null;m.remove();if(m._fin)m._fin();if(volver&&d.contains(volver))TF(()=>volver.focus({preventScroll:true}));}
function ventana(tit,html,o){o=o||{};cierra();volver=d.activeElement;const w=M=d.createElement('div');w.className='vbx-m'+(o.g?' g':'');w.innerHTML=`<div role="dialog" aria-modal="true" aria-label="${esc(tit)}"><div class="vbx-h"><h2>${esc(tit)}</h2><button type="button" class="${B}" data-x aria-label="Cerrar">✕</button></div>${html}</div>`;w._fin=o.fin;d.body.appendChild(w);w.querySelector('[data-x]').focus({preventScroll:true});
 w.addEventListener('click',e=>{if(e.target.closest('[data-x]')||(e.target===w&&!o.fijo))cierra()});
 w.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Escape'){e.preventDefault();cierra()}else if(e.key==='Tab'){const F=[...w.querySelectorAll('button,input,select,a[href]')].filter(x=>!x.disabled&&x.offsetParent);if(!F.length)return;const a=F[0],z=F[F.length-1];if(e.shiftKey&&d.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&d.activeElement===z){e.preventDefault();a.focus()}}});return w;}
/* ---------- calendario ---------- */
const MES=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'],DIA=['domingo','lunes','martes','miércoles','jueves','viernes','sábado'];
const TP=ad.tipos,KC='vb.cal.'+ad.clave,s={k:'',m:'',off:[],x:null,y:null,form:null};TF(()=>Object.assign(s,JSON.parse(localStorage.getItem(KC)||'{}')));s.k='';s.form=null;
const guarda=()=>TF(()=>localStorage.setItem(KC,JSON.stringify({off:s.off,x:s.x,y:s.y})));
function junta(a,b){const E=[];TF(()=>ad.fechas(a,b,(k,ty,t,su,o)=>{if(okK(k)&&k>=a&&k<=b)E.push(Object.assign({k,ty,t:String(t||''),s:String(su||'')},o||{}))}));return E.sort((x,y)=>x.k<y.k?-1:x.k>y.k?1:(x.done?1:0)-(y.done?1:0)||((x.h||'')<(y.h||'')?-1:1));}
const atras=()=>junta(add(hoy(),-60),add(hoy(),-1)).filter(e=>e.tarde&&!e.done);
const titulo=k=>{const x=new Date(k+'T12:00:00Z'),h=hoy();return(k===h?'Hoy, ':k===add(h,1)?'Mañana, ':'')+DIA[x.getUTCDay()]+' '+x.getUTCDate()+' de '+MES[x.getUTCMonth()]};
let W=null;const fila=(e,f)=>`<li class="vbx-i1${e.done?' k':''}" style="--c:${TP[e.ty][2]}">${e.rec?`<input type="checkbox" data-he="${esc(e.rec)}" ${e.done?'checked':''} ${ad.recs.puede()?'':'disabled'} aria-label="Hecho: ${esc(e.t)}">`:`<span aria-hidden="true">${TP[e.ty][1]}</span>`}<button type="button" ${e.rec?`data-ed="${esc(e.rec)}"`:`data-ir="${esc(e.go||'')}"`}><b>${esc(e.t)}</b><small>${[f?dmy(e.k):'',e.h,e.rec?'':TP[e.ty][0],e.s].filter(Boolean).map(esc).join(' · ')}</small></button></li>`;
function pinta(){if(!W||W.hidden)return;const h=hoy();if(!s.k)s.k=h;if(!s.m)s.m=s.k.slice(0,7);const[y,m]=s.m.split('-').map(Number),p1=s.m+'-01',ini=add(p1,-((new Date(p1+'T12:00:00Z').getUTCDay()+6)%7)),fin=add(ini,41),E=junta(ini,fin),V=E.filter(e=>!s.off.includes(e.ty)),D={};V.forEach(e=>(D[e.k]=D[e.k]||[]).push(e));
 const ty=Object.keys(TP).filter(t=>E.some(e=>e.ty===t)||s.off.includes(t)),L=s.k>=ini&&s.k<=fin?D[s.k]||[]:junta(s.k,s.k).filter(e=>!s.off.includes(e.ty)),AT=atras().filter(e=>!s.off.includes(e.ty)),F=s.form,Q=F?ad.recs.quienes():[];let g='';
 for(let i=0;i<42;i++){const k=add(ini,i);if(i===35&&k.slice(0,7)!==s.m)break;const x=(D[k]||[]).filter(e=>!e.done),t=[...new Set(x.map(e=>e.ty))].slice(0,4);g+=`<button type="button" class="vbx-d${k.slice(0,7)!==s.m?' o':''}${k===h?' y':''}" data-dia="${k}" aria-pressed="${k===s.k}" aria-label="${esc(titulo(k))}${x.length?', '+x.length+(x.length===1?' cosa':' cosas'):''}">${+k.slice(8)}<span>${t.map(z=>`<i style="background:${TP[z][2]}"></i>`).join('')}</span></button>`}
 const c=W.querySelector('.vbx-c'),sc=c.scrollTop;c.innerHTML=`<div class="vbx-m1"><button type="button" data-mes="-1" aria-label="Mes anterior">‹</button><b aria-live="polite">${MES[m-1]} ${y}</b><button type="button" data-mes="1" aria-label="Mes siguiente">›</button><button type="button" class="h" data-hoy>Hoy</button></div><div class="vbx-g" role="group" aria-label="Días">${['L','M','M','J','V','S','D'].map(x=>`<em aria-hidden="true">${x}</em>`).join('')}${g}</div>
 ${ty.length>1?`<div class="vbx-f">${ty.map(t=>`<button type="button" data-ty="${t}" aria-pressed="${!s.off.includes(t)}"><i style="background:${TP[t][2]}"></i>${TP[t][0]}</button>`).join('')}</div>`:''}${AT.length?`<details><summary>⚠️ ${AT.length} ${AT.length===1?'atrasado':'atrasados'}</summary><ul>${AT.slice(-20).map(e=>fila(e,1)).join('')}</ul></details>`:''}
 <h4>${esc(titulo(s.k))}</h4><ul>${L.map(e=>fila(e)).join('')||'<li class="vbx-0">No hay nada para este día.</li>'}</ul>
 ${F?`<form novalidate><label for="vx-t">${F.id?'Cambiar recordatorio':'Nuevo recordatorio'}</label><input class="${I}" id="vx-t" maxlength="90" autocomplete="off" placeholder="${TX.rph||'Ej.: llamar al laboratorio'}" value="${esc(F.t||'')}"><div class="vbx-2"><div><label for="vx-d">Día</label><input class="${I}" id="vx-d" type="date" value="${F.k||s.k}"></div><div><label for="vx-h">Hora (opcional)</label><input class="${I}" id="vx-h" type="time" value="${esc(F.h||'')}"></div></div><label for="vx-q">Para</label><select class="${I}" id="vx-q"><option value="">Todo el equipo</option>${Q.map(q=>`<option value="${esc(q[0])}" ${F.q===q[0]?'selected':''}>${esc(q[1])}</option>`).join('')}</select><p class="vbx-e" role="alert"></p><div class="vbx-3"><button type="button" class="${B}" data-no>Cancelar</button><button type="submit" class="${P}">Guardar</button></div></form>`:ad.recs.puede()?`<button type="button" class="${B} vbx-w" data-nu>+ Agregar recordatorio</button>`:''}`;c.scrollTop=sc;}
const val=i=>{const e=d.getElementById(i);return e?e.value:''},lee=()=>({id:(s.form||{}).id,t:val('vx-t'),k:val('vx-d'),h:val('vx-h'),q:val('vx-q')});
function arma(){W=d.createElement('section');W.className='vbx';W.id='vbxCal';W.setAttribute('role','dialog');W.setAttribute('aria-label','Calendario');W.hidden=true;W.innerHTML=`<div class="vbx-b">${ICO}<b>Calendario</b><button type="button" class="vbx-x" aria-label="Cerrar calendario">✕</button></div><div class="vbx-c"></div>`;d.body.appendChild(W);
 W.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const x=b.dataset,foco=q=>{const f=W.querySelector(q);f&&f.focus()};if(b.classList.contains('vbx-x'))return abre(false);
  if(x.dia){if(s.form){s.form=lee();s.form.k=x.dia}s.k=x.dia;s.m=x.dia.slice(0,7);pinta();return foco('[data-dia="'+x.dia+'"]')}
  if(x.mes){const[y,m]=s.m.split('-').map(Number);if(s.form)s.form=lee();s.m=new Date(Date.UTC(y,m-1+(+x.mes),1)).toISOString().slice(0,7);pinta();return foco('[data-mes="'+x.mes+'"]')}
  if('hoy' in x){s.k=hoy();s.m=s.k.slice(0,7);return pinta()}if(x.ty){s.off=s.off.includes(x.ty)?s.off.filter(z=>z!==x.ty):s.off.concat(x.ty);guarda();return pinta()}
  if('nu' in x){s.form={k:s.k,q:ad.recs.yo()};pinta();return foco('#vx-t')}if('no' in x){s.form=null;return pinta()}
  if(x.ed){if(!ad.recs.puede())return;const r=ad.recs.leer(x.ed);if(!r)return;s.form=r;s.k=r.k;s.m=r.k.slice(0,7);pinta();return foco('#vx-t')}
  if(x.ir){ad.ir(x.ir);if(!PC())abre(false)}});
 W.addEventListener('change',e=>{const i=e.target.dataset.he;if(!i||!ad.recs.puede())return;ad.recs.hecho(i,e.target.checked);pinta();boton(1);const f=[...W.querySelectorAll('[data-he]')].find(x=>x.dataset.he===i);f&&f.focus({preventScroll:true})});
 W.addEventListener('submit',e=>{e.preventDefault();e.stopPropagation();const f=lee(),er=W.querySelector('.vbx-e');f.t=f.t.replace(/[<>]/g,'').trim();if(f.t.length<3){er.textContent='Escribí qué hay que recordar.';return W.querySelector('#vx-t').focus()}if(!okK(f.k)){er.textContent='Elegí el día.';return}ad.recs.guardar(f);s.form=null;s.k=f.k;s.m=f.k.slice(0,7);pinta();boton(1);ad.toast('Agendado para el '+dmy(f.k)+(f.h?' a las '+f.h:'')+'.')});
 W.addEventListener('keydown',e=>{const x=d.activeElement&&d.activeElement.dataset&&d.activeElement.dataset.dia,n={ArrowLeft:-1,ArrowRight:1,ArrowUp:-7,ArrowDown:7}[e.key];if(e.key==='Escape'){e.preventDefault();e.stopPropagation();return abre(false)}if(x&&n){e.preventDefault();s.k=add(x,n);s.m=s.k.slice(0,7);pinta();const f=W.querySelector('[data-dia="'+s.k+'"]');f&&f.focus()}if(e.key!=='Tab'&&!(e.altKey&&e.code==='KeyA'))e.stopPropagation()});
 const H=W.querySelector('.vbx-b');H.addEventListener('pointerdown',e=>{if(e.target.closest('button')||!PC())return;const r=W.getBoundingClientRect(),dx=e.clientX-r.left,dy=e.clientY-r.top;TF(()=>H.setPointerCapture(e.pointerId));H.onpointermove=v=>{s.x=v.clientX-dx;s.y=v.clientY-dy;lugar()};H.onpointerup=H.onpointercancel=()=>{H.onpointermove=H.onpointerup=H.onpointercancel=null;guarda()}});}
function lugar(){if(!PC()){W.style.left=W.style.top=W.style.maxHeight='';return}const w=W.offsetWidth||384;let x=s.x==null?innerWidth-w-28:s.x,y=s.y==null?76:s.y;x=Math.min(Math.max(8,x),innerWidth-w-8);y=Math.min(Math.max(8,y),innerHeight-160);W.style.left=x+'px';W.style.top=y+'px';W.style.maxHeight=(innerHeight-y-10)+'px'}
let antes=null;function abre(v){if(v===undefined)v=!W||W.hidden;if(v&&(!vivo()||!ad.on('calendario')))return;if(v&&!W)arma();if(!W)return;if(v){antes=d.activeElement;s.k=hoy();s.m=s.k.slice(0,7);s.form=null;W.hidden=false;pinta();lugar();const x=W.querySelector('[data-dia][aria-pressed=true]');x&&x.focus({preventScroll:true})}else{const f=W.contains(d.activeElement);W.hidden=true;s.form=null;if(f&&antes&&d.contains(antes))antes.focus({preventScroll:true})}const b=d.getElementById('vbxBtn');b&&b.setAttribute('aria-pressed',!!v);}
let cuenta=0,cuando=0;function boton(ya){const a=ad.barra();if(!a)return;let b=d.getElementById('vbxBtn');if(!vivo()||!ad.on('calendario')){if(b)b.remove();if(W&&!W.hidden)abre(false)}else{if(ya||Date.now()-cuando>30000){cuando=Date.now();cuenta=junta(hoy(),hoy()).filter(e=>!e.done).length+atras().length}
 if(!b||!d.contains(b)){b=d.createElement('button');b.type='button';b.id='vbxBtn';b.className=ad.clsTop+' vbx-t';b.title='Calendario (Alt + A)';b.innerHTML=ICO;b.setAttribute('aria-pressed','false');b.onclick=()=>abre();a.before(b)}
 let n=b.querySelector('.vbx-n');if(cuenta){if(!n){n=d.createElement('span');n.className='vbx-n';b.appendChild(n)}const t=cuenta>99?'99+':String(cuenta);if(n.textContent!==t)n.textContent=t}else if(n)n.remove();const l='Calendario (Alt + A)'+(cuenta?', '+cuenta+' para hoy o atrasados':'');if(b.getAttribute('aria-label')!==l)b.setAttribute('aria-label',l)}
 let c=d.getElementById('vbxCalc');if(!vivo()||!ad.calc){if(c)c.remove()}else if((!c||!d.contains(c))&&PC()){c=d.createElement('button');c.type='button';c.id='vbxCalc';c.className=ad.clsTop+' vbx-t';c.title='Calculadora (Alt + C)';c.setAttribute('aria-label',c.title);c.innerHTML=ICAL;c.onclick=()=>ad.calc();(d.getElementById('vbxBtn')||a).before(c)}else if(c&&!PC())c.remove();}
const dichos=new Set();function horas(){if(!vivo()||!ad.on('calendario'))return;const x=new Date(),t=String(x.getHours()).padStart(2,'0')+':'+String(x.getMinutes()).padStart(2,'0'),v=x.getHours()*60+x.getMinutes();junta(hoy(),hoy()).forEach(e=>{if(!e.rec||!e.h||e.done||dichos.has(e.rec+e.k+e.h))return;const[a,b]=e.h.split(':').map(Number),z=v-(a*60+b);if(z>=0&&z<10){dichos.add(e.rec+e.k+e.h);ad.toast('📅 '+e.h+' · '+e.t);suena()}})}
/* ---------- consultar sin cargar ---------- */
function consulta(){if(!vivo()||!ad.on('consulta')||!ad.consulta.puede()||M)return;let el=null,tm=0;const w=ventana(TX.ctit||'Consultar aporte y stock',`<p class="no">${TX.cno||'Pasá el lector o escribí el nombre. No se carga en la dispensa.'}</p><input class="${I} vbx-q" id="vx-c" autocomplete="off" placeholder="${TX.cph||'Código, lote o nombre'}" aria-label="${TX.cph||'Código, lote o nombre'}"><div id="vx-r" aria-live="polite"></div>`);
 const q=w.querySelector('#vx-c'),r=w.querySelector('#vx-r'),ficha=x=>{el=x;ad.consulta.anota&&ad.consulta.anota(x);r.innerHTML=`<div class="vbx-p"><div class="n">${esc(x.n)}</div>${x.s?`<small>${esc(x.s)}</small>`:''}<div class="v">${esc(ad.plata(x.p))}<small> ${esc(x.por)}</small></div><small>Quedan ${esc(x.st)}</small><button type="button" class="${P}" data-ag ${x.hay?'':'disabled'}>+ ${TX.cag||'Agregar a la dispensa'}</button></div>`};
 const busca=(t,fin)=>{const c=t.replace(/\s+/g,''),A=ad.consulta.lista(),x=A.find(y=>y.cods.some(z=>z&&(z===c||z.toLowerCase()===c.toLowerCase())));if(x){ficha(x);q.select();return}const L=A.filter(y=>N(t).split(' ').every(z=>N(y.n+' '+(y.s||'')+' '+y.cods.join(' ')).includes(z)));if(fin&&L.length===1){ficha(L[0]);q.select();return}el=null;r.innerHTML=L.length?`<div class="vbx-l">${L.slice(0,14).map(y=>`<button type="button" data-ve="${esc(y.id)}"><span>${esc(y.n)}${y.s?`<small>${esc(y.s)}</small>`:''}</span><b>${esc(ad.plata(y.p))}</b></button>`).join('')}</div>${L.length>14?`<p class="no">Hay ${L.length-14} más: escribí otra palabra.</p>`:''}`:`<p class="no">${/^\d{6,}$/.test(c)?'El código '+esc(c)+' no está cargado.':'No encontré ningún producto.'}</p>`;if(fin)q.select()};
 q.oninput=()=>{clearTimeout(tm);const t=q.value.trim();if(!t){r.innerHTML='';return}tm=setTimeout(()=>{if(t.length>1&&!/^\d{4,}$/.test(t))busca(t,false)},220)};q.addEventListener('keydown',e=>{if(e.key!=='Enter')return;e.preventDefault();clearTimeout(tm);const t=q.value.trim();if(t)busca(t,true)});
 r.addEventListener('click',e=>{const v=e.target.closest('[data-ve]');if(v){const x=ad.consulta.lista().find(y=>y.id===v.dataset.ve);if(x)ficha(x);q.focus();q.select();return}if(e.target.closest('[data-ag]')&&el){const x=el;volver=null;cierra();ad.consulta.agregar(x.id)}});setTimeout(()=>q.focus(),40);}
/* ---------- motivo cuando la dispensa entera queda sin entregar ---------- */
const MOT0=['El paciente se arrepintió','No le alcanzó la plata','Me equivoqué al cargar','Era una consulta','Se cargó en otra dispensa','Era una prueba'];
function motivo(tit,L,ok,cb){if(!ad.on('motivo')||!L.length)return cb('');const MOT=TX.mot||MOT0,w=ventana(tit,`<p class="no">${TX.mno||'Queda sin entregar y registrado en la auditoría.'}</p><ul class="vbx-u">${L.map(l=>`<li><span>${esc(n2(l.q,3)+(l.u?' '+l.u:'')+' × '+l.n)}</span><b>${esc(ad.plata(l.v))}</b></li>`).join('')}</ul><form novalidate><fieldset class="vbx-o"><legend>Motivo (obligatorio)</legend>${MOT.concat('Otro').map((m,i)=>`<label><input type="radio" name="mt" value="${i<MOT.length?esc(m):'*'}"><span>${esc(m)}</span></label>`).join('')}</fieldset><div data-ot hidden style="margin-top:12px"><label for="vx-o" style="font-weight:600">Contá qué pasó</label><input class="${I} vbx-q" id="vx-o" maxlength="120" autocomplete="off"></div><p class="vbx-e" role="alert"></p><div class="vbx-3"><button type="button" class="${B}" data-x>Volver</button><button type="submit" class="${P}">${esc(ok)}</button></div></form>`,{fijo:1});
 const f=w.querySelector('form'),er=w.querySelector('.vbx-e'),ot=w.querySelector('[data-ot]');f.onchange=e=>{if(e.target.name!=='mt')return;er.textContent='';ot.hidden=e.target.value!=='*';if(!ot.hidden)w.querySelector('#vx-o').focus()};
 f.onsubmit=e=>{e.preventDefault();e.stopPropagation();const r=f.querySelector('[name=mt]:checked');if(!r){er.textContent='Elegí un motivo: es obligatorio.';return}const v=r.value==='*'?w.querySelector('#vx-o').value.replace(/[<>·]/g,' ').replace(/\s+/g,' ').trim():r.value;if(v.length<4){er.textContent='Escribí qué pasó (4 letras o más).';return}cierra();ad.log('Control: motivo',v+' · '+L.map(l=>n2(l.q,3)+(l.u?' '+l.u:'')+' × '+l.n).join(', ').slice(0,180));cb(v)};setTimeout(()=>{const x=w.querySelector('[name=mt]');x&&x.focus()},40);}
/* ---------- informes ---------- */
const G={tab:'prod',per:'mes',a:'',b:'',q:'',n:40},PER=[['hoy','Hoy'],['7','7 días'],['mes','Este mes'],['ant','Mes pasado'],['otro','Elegir fechas']],dias=(a,b)=>Math.round((Date.parse(b)-Date.parse(a))/864e5)+1;
function rango(){const h=hoy(),m=h.slice(0,8)+'01';if(G.per==='hoy')return[h,h];if(G.per==='7')return[add(h,-6),h];if(G.per==='ant'){const f=add(m,-1);return[f.slice(0,8)+'01',f]}if(G.per==='otro'&&G.a&&G.b)return G.a<=G.b?[G.a,G.b]:[G.b,G.a];return[m,h]}
function previo(a,b){if(G.per==='mes'){const f=add(a,-1),i=f.slice(0,8)+'01',z=add(i,dias(a,b)-1);return[i,z>f?f:z]}if(G.per==='ant'){const f=add(a,-1);return[f.slice(0,8)+'01',f]}const n=dias(a,b);return[add(a,-n),add(a,-1)]}
const TABS=()=>[['prod',TX.porprod],ad.inf.pacientes()&&['pac',TX.porpac],['usr',TX.porus],['dia','Por día'],['med',TX.pormed]].filter(Boolean);
function calc(a,b){const M0={prod:new Map(),pac:new Map(),usr:new Map(),dia:new Map(),med:new Map()},T={v:0,n:0,g:0,p:new Set()},toma=(m,k,n)=>{let x=m.get(k);if(!x)m.set(k,x={k,n,v:0,g:0,q:0,ops:0,O:[]});return x};
 ad.inf.ops(a,b).forEach(o=>{const g=o.items.reduce((x,i)=>x+(i.u==='g'?i.q:0),0);T.v+=o.v;T.n++;T.g+=g;if(o.pk)T.p.add(o.pk);const vis=new Set();o.items.forEach(i=>{const x=toma(M0.prod,i.k,i.n);x.v+=i.v;x.q+=i.q;x.u=i.u;x.sub=i.s;if(!vis.has(i.k)){vis.add(i.k);x.ops++;x.O.push(o)}});
  [[M0.pac,o.pk||'',o.pk?o.pn:TX.sinpac],[M0.usr,o.us||'—',o.us||'—'],[M0.dia,o.f,dmy(o.f)],[M0.med,o.me||'—',o.me||'—']].forEach(([m,k,n])=>{const x=toma(m,k,n);x.v+=o.v;x.g+=g;x.ops++;x.O.push(o)})});return{M:M0,T}}
const flecha=(x,y)=>y>0&&Math.round((x-y)/y*100)===0?'<small>igual</small>':y>0?`<span class="${x<y?'dn':'up'}">${x>=y?'+':''}${n2((x-y)/y*100,0)} %</span>`:x>0?'<small>nuevo</small>':'—',GR=g=>n2(g,1)+' Gr.',un=u=>u==='g'?' Gr.':u==='u'?' Und.':u?' '+u:'';
let X=null;function datos(){const[a,b]=rango(),[c,z]=previo(a,b);return X={a,b,c,z,A:calc(a,b),B:calc(c,z)}}
const lista=()=>[...X.A.M[G.tab].values()].filter(x=>!G.q||N(x.n).includes(N(G.q))).sort((x,y)=>G.tab==='dia'?(x.k<y.k?1:-1):y.v-x.v||y.ops-x.ops);
const CAB={prod:TX.prod,pac:TX.pac,usr:TX.us,dia:'Día',med:TX.med};
function tabla(){const L=lista(),mx=Math.max(1,...L.map(x=>x.v)),p=G.tab==='prod',dd=G.tab==='dia';if(!L.length)return'<p class="vbx-0">'+TX.vacio+'</p>';return`<div class="tw"><table><thead><tr><th>${CAB[G.tab]}</th><th class="r">${TX.ops}</th>${FL?`<th class="r">${p?'Cantidad':TX.fl}</th>`:''}<th class="r">${TX.val}</th>${dd?'':'<th class="r">Contra antes</th>'}</tr></thead><tbody>${L.slice(0,G.n).map(x=>{const y=X.B.M[G.tab].get(x.k);return`<tr tabindex="0" data-if="${esc(x.k)}"><td><b>${esc(x.n)}</b>${x.sub?` <small>${esc(x.sub)}</small>`:''}<span class="ba" aria-hidden="true"><i style="width:${Math.max(1,Math.round(x.v/mx*100))}%"></i></span></td><td class="r" data-l="${TX.ops}">${x.ops}</td>${FL?`<td class="r" data-l="${p?'Cantidad':TX.fl}">${p?n2(x.q)+un(x.u):GR(x.g)}</td>`:''}<td class="r" data-l="${TX.val}"><b>${esc(ad.plata(x.v))}</b></td>${dd?'':`<td class="r" data-l="Contra antes">${flecha(x.v,y?y.v:0)}</td>`}</tr>`}).join('')}</tbody></table></div>${L.length>G.n?`<p style="text-align:center"><button type="button" class="${B}" data-imas>Ver más (${L.length-G.n})</button></p>`:''}`}
function informes(){if(!TABS().some(t=>t[0]===G.tab))G.tab='prod';datos();const T=X.A.T,Y=X.B.T,K=(t,v,z)=>`<div><small>${t}</small><b>${v}</b><small>${z}</small></div>`,ant=(x,y)=>y>0?flecha(x,y)+' contra antes':'sin datos antes';
 return`<div class="vbx-i"><div class="r1" role="group" aria-label="Fechas">${PER.map(([k,t])=>`<button type="button" class="${B}" data-iper="${k}" aria-pressed="${G.per===k}">${t}</button>`).join('')}${G.per==='otro'?`<label>Desde <input class="${I}" type="date" data-ifa="a" value="${X.a}" max="${hoy()}" style="width:auto"></label><label>Hasta <input class="${I}" type="date" data-ifa="b" value="${X.b}" max="${hoy()}" style="width:auto"></label>`:''}</div>
 <small>Del ${dmy(X.a)} al ${dmy(X.b)}, comparado con ${X.c===X.z?'el '+dmy(X.c):'el período del '+dmy(X.c)+' al '+dmy(X.z)}.</small>
 <div class="k4">${K(TX.kval,esc(ad.plata(T.v)),ant(T.v,Y.v))}${K(TX.ops,n2(T.n,0),ant(T.n,Y.n))}${FL?K(TX.kfl,GR(T.g),ant(T.g,Y.g)):K(ad.inf.kpi[0],esc(ad.plata(ad.inf.kpi[1](X.a,X.b))),ad.inf.kpi[2])}${K(TX.kpac,T.p.size,ant(T.p.size,Y.p.size))}</div>
 <div class="r1" role="tablist">${TABS().map(([k,t])=>`<button type="button" role="tab" class="${B}" data-itab="${k}" aria-selected="${G.tab===k}">${t}</button>`).join('')}<span style="flex:1"></span>${ad.inf.csv()?`<button type="button" class="${B} vbx-np" data-icsv>Descargar planilla</button>`:''}</div>
 <div class="cj"><input class="${I} vbx-q vbx-np" data-iq type="search" autocomplete="off" placeholder="Buscar ${CAB[G.tab].toLowerCase()}" aria-label="Buscar" value="${esc(G.q)}"><div data-il>${tabla()}</div></div>${ad.inf.nota?`<p><small>${esc(ad.inf.nota)}</small></p>`:''}</div>`}
function detalle(k){const x=X.A.M[G.tab].get(k);if(!x)return;const y=X.B.M[G.tab].get(k),sub=(t,f)=>{const m={};x.O.forEach(o=>f(o,(n,v,q)=>{const z=m[n]=m[n]||{v:0,q:''};z.v+=v}));const L=Object.entries(m).sort((a,b)=>b[1].v-a[1].v).slice(0,8);return L.length?`<h4>${t}</h4><ul class="vbx-u">${L.map(([n,z])=>`<li><span>${esc(n)}</span><b>${esc(ad.plata(z.v))}</b></li>`).join('')}</ul>`:''},p=G.tab==='prod',suyo=(o,g,n)=>o.items.filter(i=>i.k===k).forEach(i=>g(n,i.v));
 ventana(x.n,`<ul class="vbx-u"><li><span>${TX.val}</span><b>${esc(ad.plata(x.v))}</b></li><li><span>${TX.ops}</span><b>${x.ops}</b></li><li><span>Período anterior</span><b>${esc(ad.plata(y?y.v:0))}</b></li></ul>${p?(ad.inf.pacientes()?sub(TX.lleva,(o,g)=>suyo(o,g,o.pk?o.pn:TX.sinpac)):'')+sub(TX.entrega,(o,g)=>suyo(o,g,o.us||'—')):sub(TX.prods,(o,g)=>o.items.forEach(i=>g(i.n,i.v)))+(G.tab==='med'?'':sub(TX.meds,(o,g)=>g(o.me||'—',o.v)))}<h4>${TX.ult}</h4><ul class="vbx-u">${x.O.slice().sort((a,b)=>(b.f+b.h)<(a.f+a.h)?-1:1).slice(0,10).map(o=>`<li><span>${esc(dmy(o.f)+(o.h?' '+o.h:''))}${o.id?` <small>${esc(o.id)}</small>`:''}<br><small>${esc(o.items.map(i=>(FL?n2(i.q)+un(i.u)+' ':'')+i.n).join(', '))}</small></span><b>${esc(ad.plata(o.v))}</b></li>`).join('')}</ul>`,{g:1})}
const refI=()=>{const b=d.querySelector('.vbx-i');if(b)b.outerHTML=informes()};
d.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('.vbx-i button,.vbx-i tr');if(!t)return;const x=t.dataset;if(x.iper){if(x.iper==='otro'&&G.per!=='otro'){const[a,b]=rango();G.a=a;G.b=b}G.per=x.iper;G.n=40;refI()}else if(x.itab){G.tab=x.itab;G.q='';G.n=40;refI()}else if('imas' in x){G.n+=80;d.querySelector('[data-il]').innerHTML=tabla()}else if(x.if!=null)detalle(x.if);else if('icsv' in x){const c=v=>{v=typeof v==='number'?String(v).replace('.',','):String(v);if(/^[=+\-@\t]/.test(v)&&!/^-?[\d,]+$/.test(v))v="'"+v;return'"'+v.replace(/"/g,'""')+'"'};ad.descargar('informe_'+G.tab+'_'+X.a+'_'+X.b+'.csv','\ufeff'+[[CAB[G.tab],'Desde','Hasta',TX.ops,G.tab==='prod'?'Cantidad':FL?'Flores (g)':'Cantidad',''+TX.val,'Período anterior']].concat(lista().map(z=>[z.n,dmy(X.a),dmy(X.b),z.ops,Math.round((G.tab==='prod'||!FL?z.q||z.ops:z.g)*100)/100,z.v/100,((X.B.M[G.tab].get(z.k)||{}).v||0)/100])).map(f=>f.map(c).join(';')).join('\r\n'))}});
d.addEventListener('input',e=>{if(e.target.matches&&e.target.matches('.vbx-i [data-iq]')){G.q=e.target.value;G.n=40;d.querySelector('[data-il]').innerHTML=tabla()}});
d.addEventListener('change',e=>{const t=e.target;if(t.matches&&t.matches('.vbx-i [data-ifa]')){const v=t.value;if(okK(v)){G[t.dataset.ifa]=v;refI()}}});
d.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.matches&&e.target.matches('.vbx-i tr[data-if]')){e.preventDefault();detalle(e.target.dataset.if)}});
/* ---------- avisos y sonidos (de este equipo) ---------- */
const KA='vb.avisos.'+ad.clave,AV={pos:'abajo',seg:4,vol:80};TF(()=>Object.assign(AV,JSON.parse(localStorage.getItem(KA)||'{}')));const avPone=()=>{d.documentElement.classList.toggle('vbx-ar',AV.pos==='arriba');d.documentElement.classList.toggle('vbx-de',AV.pos==='derecha')};avPone();
const vol=()=>Math.max(0,Math.min(100,+AV.vol||0))/100;TF(()=>{const f=speechSynthesis.speak.bind(speechSynthesis);speechSynthesis.speak=u=>{const v=vol();if(!v)return;u.volume=v;return f(u)}});
function suena(){const v=vol();if(!v)return;TF(()=>{const C=window.AudioContext||window.webkitAudioContext,c=new C();[[880,0],[1175,.2]].forEach(([f,t])=>{const o=c.createOscillator(),g=c.createGain();o.frequency.value=f;g.gain.setValueAtTime(.25*v,c.currentTime+t);g.gain.exponentialRampToValueAtTime(.001,c.currentTime+t+.25);o.connect(g);g.connect(c.destination);o.start(c.currentTime+t);o.stop(c.currentTime+t+.3)});setTimeout(()=>c.close(),900)})}
function avCuerpo(){const S=(k,t,O)=>`<label>${t}<select class="${I}" data-av="${k}">${O.map(([v,n])=>`<option value="${v}" ${String(AV[k])===String(v)?'selected':''}>${n}</option>`).join('')}</select></label>`;return`<div class="vbx-s">${S('pos','Dónde aparecen los carteles',[['abajo','Abajo'],['arriba','Arriba, al centro'],['derecha','Arriba, a la derecha']])}${S('seg','Cuánto duran',[[3,'3 segundos'],[4,'4 segundos'],[6,'6 segundos'],[10,'10 segundos']])}${S('vol','Volumen',[[0,'Sin sonido'],[30,'Bajo'],[80,'Normal'],[100,'Fuerte']])}<div><button type="button" class="${B}" data-avp>🔊 Probar</button></div></div>`}
function avisos(){if(vivo())ventana('Avisos y sonidos','<p class="no">Vale sólo para este equipo.</p>'+avCuerpo())}
d.addEventListener('change',e=>{const k=e.target.dataset&&e.target.dataset.av;if(!k||!(k in AV))return;AV[k]=k==='pos'?e.target.value:+e.target.value;TF(()=>localStorage.setItem(KA,JSON.stringify(AV)));avPone();e.stopPropagation()},true);d.addEventListener('input',e=>{if(e.target.dataset&&e.target.dataset.av)e.stopPropagation()},true);
d.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('[data-avp]')){ad.toast('Así se ven los avisos en este equipo.');suena()}},true);
/* ---------- teclado y latido ---------- */
d.addEventListener('keydown',e=>{if(e.key==='Escape'&&M&&!M.contains(d.activeElement)){e.preventDefault();e.stopPropagation();return cierra()}if(e.key==='Escape'&&!M&&W&&!W.hidden&&!W.contains(d.activeElement)&&!TF(ad.modal,false)){e.preventDefault();e.stopPropagation();return abre(false)}if(!e.altKey||e.ctrlKey||e.metaKey||e.repeat||!vivo())return;if(e.code==='KeyA'&&ad.on('calendario')){e.preventDefault();e.stopPropagation();abre()}else if(e.code==='KeyP'&&ad.on('consulta')&&ad.consulta.puede()&&!TF(ad.modal,false)){e.preventDefault();e.stopPropagation();consulta()}},true);
setInterval(()=>TF(()=>{if(!vivo()){if(M)cierra();if(W&&!W.hidden)abre(false)}boton();horas()}),15000);
return{calendario:abre,consulta,motivo,informes,avisos,avCuerpo,boton,pinta,cierra,suena,seg:()=>+AV.seg||4,abierta:()=>!!M,junta,FN:[['calendario','Calendario y recordatorios','El botón de calendario arriba en todas las pantallas (Alt + A).'],['consulta','Consultar aporte y stock','Ver un aporte o precio sin cargarlo en la dispensa (Alt + P).'],['motivo','Motivo de dispensas sin entregar','Si se borra toda la dispensa o se descarta una pausa, pide el motivo.'],['informes','Informes','Por producto, paciente, persona, día y medio, comparados con el período anterior.']]};}
window.VBExtra={crear,VERSION:'1.0'};
})();
/* ---------- Vincular Business 1.0 · conexión con el sistema del taller (Seba Chávez) ----------
   Capa: lee órdenes, turnos, tareas y ventas; sólo escribe recordatorios (lista nueva DB.recs, viaja sola por la nube, sin SQL).
   El mecánico y limpieza no ven precios, ventas ni informes. Cada función se prende o apaga en Configuración → Módulos. */
(function(){
if(window.__vbX||typeof DB==='undefined'||typeof V==='undefined'||!window.VBExtra)return;window.__vbX=1;
const VBV='1.0',d=document,E=h,mod=k=>modOn('x_'+k),cent=n=>Math.round((+n||0)*100),RC=()=>Array.isArray(DB.recs)?DB.recs:(DB.recs=[]);
const cn=id=>{const c=id&&cliOf(id);return c?c.n:''},vn=id=>{const v=id&&vehOf(id);return v?[v.pat,v.marca,v.mod].filter(x=>x&&x!=='—').join(' '):''},hm=t=>{const x=new Date(t);return isNaN(x)?'':String(x.getHours()).padStart(2,'0')+':'+String(x.getMinutes()).padStart(2,'0')};
const vende=()=>can('ventas')&&canPrice(),usu=id=>(DB.users.find(u=>u.id===id)||{}).n||'';
const agrega=()=>{setTimeout(()=>{const q=[...d.querySelectorAll('.itbl [data-chg=vtline][data-f=qty]')].pop();if(q){q.focus();q.select()}},60)};
const VX=window.VBExtra.crear({clave:'taller',btn:'btn s',pri:'btn p',inp:'vbx-in',clsTop:'tb',toastSel:'#toast',z:80,
 vars:'--xF:var(--card);--xT:var(--tx);--xM:var(--mut);--xL:var(--bd);--xS:var(--hov);--xA:#FF841A;--xK:#0B0B0D;--xR:var(--bad);--xV:var(--ok)',
 txt:{rph:'Ej.: llamar al proveedor',ctit:'Consultar precio y stock',cno:'Pasá el lector o escribí el nombre. No se carga en la venta.',cph:'Código, marca o nombre',cag:'Agregar a la venta',mno:'Queda sin cobrar y registrado en Control de caja.',mot:['El cliente se arrepintió','No le alcanzó la plata','Me equivoqué al cargar','Era una consulta de precio','Se cargó en una orden de trabajo','Era una prueba'],porprod:'Por producto o servicio',prod:'Detalle',pac:'Cliente',porpac:'Por cliente',us:'Responsable',porus:'Por responsable',pormed:'Por medio de pago',ops:'Ventas y órdenes',vacio:'No hay ventas ni órdenes entregadas en estas fechas.',fl:null,val:'Importe',kval:'Vendido',kpac:'Clientes atendidos',sinpac:'Consumidor final',lleva:'Quién lo compra',entrega:'Quién lo hizo',prods:'Productos y servicios',meds:'Medios de pago',ult:'Últimas ventas y órdenes'},
 ok:()=>!!ME&&!!DB&&!!$('#uxtop'),modal:()=>!$('#modal').hidden||!!$('#uxk'),on:mod,hoy:TODAY,plata:c=>fmt(c/100).replace(/,00$/,''),toast:m=>toast(m),ir:k=>go(k),
 log:(a,t)=>{if(/^Control:/.test(a)){const L=DB.ctl||(DB.ctl=[]);L.unshift({ts:Date.now(),user:ME?ME.n:'',a,d:t});if(L.length>600)L.length=600}else audit(a,t);save()},
 barra:()=>d.querySelector('#uxtop .bell'),calc:()=>window.vbCalc&&window.vbCalc(),
 tipos:{nota:['Recordatorios','📝','#C8963E'],turno:['Turnos','🕐','#2563eb'],tarea:['Tareas','📌','#7c3aed'],service:['Service','🔧','#1a8f5a'],equipo:['Equipamiento','🛠️','#c0392b']},
 fechas:(a,b,p)=>{RC().forEach(r=>{if(!r.q||r.q===ME.id||isBoss())p(r.k,'nota',r.t,r.q?usu(r.q):'',{h:r.h||'',rec:r.id,done:!!r.done,tarde:1})});
  if(can('turnos'))DB.turnos.forEach(t=>{if(t.estado!=='Cancelado')p(t.fecha,'turno',cn(t.cliId)||'Turno',[vn(t.vehId),t.srv].filter(Boolean).join(' · '),{h:String(t.hora).padStart(2,'0')+':00',done:!!t.otId||t.estado==='Cumplido',go:'turnos'})});
  if(modOn('tareas')&&can('tareas'))(isBoss()?DB.tareas||[]:misTareas()).forEach(t=>p(t.venc,'tarea',t.t,isBoss()?usu(t.uid):'',{done:t.est==='Hecha',go:'tareas',tarde:1}));
  if(can('clientes'))DB.vehs.forEach(v=>{if(v.proxFecha)p(v.proxFecha,'service','Service de '+vn(v.id),cn(v.cliId),{go:'clientes'})});
  if(can('equipo'))(DB.equip||[]).forEach(e=>{if(e.prox)p(e.prox,'equipo','Mantenimiento: '+e.n,'',{go:'equipo'})})},
 recs:{puede:()=>true,yo:()=>ME.id,quienes:()=>DB.users.filter(u=>u.n&&u.activo!==false&&(u.id===ME.id||isBoss())).map(u=>[u.id,u.n]),leer:id=>{const r=RC().find(x=>x.id===id);return r?{id:r.id,t:r.t,k:r.k,h:r.h||'',q:r.q||''}:null},
  guardar:f=>{let r=RC().find(x=>x.id===f.id);const n=!r;if(n)RC().push(r={id:uid('rc')});Object.assign(r,{t:f.t,k:f.k,h:f.h,q:f.q});audit('Recordatorio '+(n?'nuevo':'cambiado'),f.t);save()},hecho:(id,v)=>{const r=RC().find(x=>x.id===id);if(r){r.done=v?1:0;audit('Recordatorio '+(v?'hecho':'pendiente'),r.t);save()}}},
 consulta:{puede:vende,anota:x=>{audit('Consulta de precio',x.n);save()},
  lista:()=>DB.repuestos.filter(r=>r.activo).map(r=>({id:r.id,n:r.desc,s:[r.marca,r.cod].filter(Boolean).join(' · '),p:cent(r2(r.pv*(1+(+r.iva||0)/100))),por:'con IVA',st:r.qty+' u.',hay:r.qty>0,cods:repCodes(r).map(String)})),
  agregar:id=>{const r=repOf(id);if(!r)return;if(VIEW!=='ventas')go('ventas');const ya=UI.vt.lines.filter(l=>l.repId===r.id).reduce((a,l)=>a+l.qty,0);if(ya+1>r.qty){toast('Stock insuficiente: hay '+r.qty+' de '+r.desc+'.',1);return}UI.vt.lines.push({k:'rep',repId:r.id,desc:r.desc+' ('+r.marca+')',qty:1,pu:r.pv,pu0:r.pv,iva:r.iva,costo:r.pc,dt:'%',dv:0});renderView();agrega()}},
 inf:{pacientes:()=>true,csv:isBoss,nota:'Suma las ventas de mostrador y las órdenes entregadas, con IVA y descuentos. Las órdenes cuentan el día que se entregaron.',kpi:['Mano de obra',(a,b)=>DB.ots.reduce((x,o)=>{if(o.estado!=='Entregado'||!(o.entregada>=a&&o.entregada<=b))return x;return x+reparte(o).filter(i=>i.m).reduce((y,i)=>y+i.v,0)},0),'de las órdenes entregadas'],
  ops:(a,b)=>{const o=[];DB.ots.forEach(x=>{if(x.estado!=='Entregado'||!(x.entregada>=a&&x.entregada<=b))return;const M=[...new Set((x.pagos||[]).map(p=>p.medio))];if(+x.ccTomado>0)M.push('Cuenta corriente');o.push({f:x.entregada,h:'',id:otNum(x),pk:x.cliId,pn:cn(x.cliId),us:usu(x.mecId)||x.entregadaPor||'—',me:M.join(' + ')||'Sin cobro',v:cent(otTotal(x).total),items:reparte(x)})});
   (DB.ventas||[]).forEach(x=>{if(x.anulada||x.fecha<a||x.fecha>b)return;o.push({f:x.fecha,h:hm(x.t),id:'VT-'+String(x.num).padStart(4,'0'),pk:x.cliId||'',pn:x.cliN||'',us:x.u||'—',me:x.medio,v:cent(x.total),items:reparte({items:x.lines},cent(x.total))})});return o}},
 descargar:(n,t)=>{const a=d.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'text/csv;charset=utf-8'}));a.download=n;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000);audit('Informe descargado',n);save()}});
/* el total de la orden o venta (con descuentos e IVA) repartido entre sus renglones, sin perder centavos */
function reparte(o,tot){tot=tot==null?cent(otTotal(o).total):tot;const L=(o.items||[]).filter(i=>i.qty>0),W=L.map(i=>Math.max(0,lnNet(i)*(o.sinIva?1:1+(+i.iva||0)/100))),s=W.reduce((a,b)=>a+b,0);let q=tot;return L.map((i,n)=>{const v=n===L.length-1?q:Math.round(s?tot*W[n]/s:tot/L.length);q-=v;return{k:(i.k==='mo'?'M':'R')+(i.repId||norm(i.desc)),n:i.desc,s:i.k==='mo'?'mano de obra':'',q:+i.qty,u:'u',v,m:i.k==='mo'}})}
window.vbExtras=VX;
/* carteles: duración elegida en este equipo */
toast=function(m,bad){const t=$('#toast');t.textContent=m;t.className='on'+(bad?' bad':'');clearTimeout(toast.k);toast.k=setTimeout(()=>t.className='',Math.max(VX.seg()*1000,String(m).length*55))};
const st=d.createElement('style');st.textContent=`.vbx-in{width:100%;box-sizing:border-box;min-height:44px;padding:8px 12px;border:1px solid var(--bd);border-radius:11px;background:var(--card);color:var(--tx);font:inherit;font-size:16px}
#uxtop .vbx-t svg{display:block}.vbx-m h2{font-size:1.15rem}.vbx .btn,.vbx-m .btn,.vbx-i .btn{min-height:42px}.vbx input[type=checkbox],.vbx-m input[type=radio]{min-height:0;width:20px}.vbx-o label{color:var(--tx)}
.vbk,.vbk-btn{--s1:var(--card);--s2:var(--hov);--mu:var(--mut);--ac:#FF841A;--ac-ink:#0B0B0D}#toast{z-index:120}
#side .uxp button:not(.b2),#side .uxp button:not(.b2) *{color:#0B0B0D!important}#side .uxs>.sh{color:#b4bcc7}
@media(max-width:900px){#uxtop .vbx-t{margin:0}}@media(max-width:900px){#side nav .si button.on,#side nav .si button.on *{color:#0B0B0D!important}#side nav .si button.on .badge2{color:#fff!important}}@media(max-width:350px){.vbx-i .k4 b{font-size:16px}}`;d.head.appendChild(st);
/* Informes: dueño y jefe de taller */
NAV.splice(NAV.findIndex(n=>n[0]==='reportes')+1,0,['informes','📈','Informes de ventas']);if(PERM.jefe.indexOf('informes')<0)PERM.jefe.push('informes');
{const s=UXSEC.find(x=>x[0]==='sys');s[2].splice(s[2].indexOf('reportes')+1,0,'informes')}if(typeof UX_DESC!=='undefined')UX_DESC.informes='Qué se vende, a quién y quién lo hizo, comparado con el período anterior. Tocá una fila para ver el detalle.';
V.informes=()=>isBoss()&&mod('informes')?'<div class="bar"><h2>Informes de ventas</h2></div>'+VX.informes():'<div class="card"><p>'+(isBoss()?'Los informes están apagados: se prenden en Configuración → Módulos.':'Sólo el dueño y el jefe de taller ven los informes.')+'</p></div>';
/* Módulos y Configuración */
MODS.push(['x_calendario','Calendario y recordatorios','El botón de calendario arriba en todas las pantallas (Alt + A): turnos, tareas, service y recordatorios'],['x_consulta','Consultar precio y stock','Ver un precio sin cargarlo en la venta (Alt + P)'],['x_motivo','Motivo de ventas sin cobrar','Si se vacía toda la venta de mostrador, pide el motivo. Se ve en Control de caja'],['x_informes','Informes de ventas','Por producto o servicio, cliente, responsable, día y medio de pago']);
window.cfAvi=()=>'<div class="card"><h3>Avisos y sonidos</h3><p class="sm mut">Vale sólo para este equipo.</p><div class="vbx-i">'+VX.avCuerpo()+'</div></div><div class="card"><h3>Vincular Business '+VBV+'</h3><p class="sm mut" style="margin:0">Sistema de gestión para talleres.</p></div>';
{const c0=V.config;V.config=()=>{const s=c0();if(ME.rol!=='dueno'||UI.cfTab!=='fun')return s;const i=s.lastIndexOf('</div></div>');return i<0?s:s.slice(0,i)+cfAvi()+s.slice(i)}}
/* Venta de mostrador: consultar, directo a la cantidad y motivo si la venta entera queda sin cobrar */
ACT.vbxc=()=>VX.consulta();
{const v0=V.ventas;V.ventas=()=>{const s=v0();if(!vende()||!mod('consulta'))return s;const i=s.indexOf('<span class="sp"></span>');return i<0?s:s.slice(0,i)+'<button class="btn s" data-act="vbxc" title="Ver un precio sin cargarlo (Alt + P)">🔎 Consultar precio</button>'+s.slice(i)}}
const lin=()=>UI.vt.lines.map(l=>({n:l.desc,q:+l.qty||0,u:'u.',v:cent(lnNet(l)*(UI.vt.sinIva?1:1+(+l.iva||0)/100))}));
{const v=ACT.vtvaciar,x=ACT.vtdel;ACT.vtvaciar=e=>{if(!UI.vt.lines.length)return v(e);VX.motivo('Vaciar la venta',lin(),'Vaciar sin cobrar',()=>v(e))};ACT.vtdel=e=>{if(UI.vt.lines.length!==1)return x(e);VX.motivo('Quitar el único producto',lin(),'Quitar',()=>{if(UI.vt.lines.length===1)x({i:0})})}}
/* la barra de arriba se rehace al cambiar de usuario o de pantalla */
{const r=renderShell;renderShell=function(){const x=r.apply(this,arguments);if(!mod('informes')){const b=$('#nav_informes');b&&b.remove()}setTimeout(()=>VX.boton(1),0);return x}}
d.addEventListener('change',e=>{if(/^x_/.test((e.target.dataset||{}).m||(e.target.dataset||{}).k||''))setTimeout(()=>{VX.boton(1)},50)});
{const r=renderView;let n=0;renderView=function(){const x=r.apply(this,arguments);
 /* los módulos nuevos no son pantallas: sin botón «Abrir», salvo Informes */
 d.querySelectorAll('.cfmod [data-act=go][data-v^=x_]').forEach(b=>{if(b.dataset.v==='x_informes')b.dataset.v='informes';else b.remove()});return x}
 new MutationObserver(()=>{if(n)return;n=1;requestAnimationFrame(()=>{n=0;const t=$('#uxtop'),b=$('#vbxBtn');if(t&&ME&&(!b||!t.contains(b)))VX.boton()})}).observe($('#app'),{childList:true,subtree:true})}
if(ME)renderShell();
})();
