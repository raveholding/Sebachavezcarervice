"""Vincular Business 1.0 en el taller: calendario, consulta, motivo, informes, avisos, calculadora y permisos. Uso: python3 tools/pruebas/x1.py (sólo modo práctica)"""
import os
from playwright.sync_api import sync_playwright
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))));fallas=[]
def chk(c,n,x=''):
    print(('ok    ' if c else 'FALLA ')+n,'' if c else x);c or fallas.append(n)
with sync_playwright() as pw:
    b=pw.chromium.launch()
    for w in(1366,390):
        c=b.new_context(viewport={'width':w,'height':850},accept_downloads=True);p=c.new_page();er=[];p.on('pageerror',lambda e:er.append(str(e)[:200]));W=lambda t=250:p.wait_for_timeout(t);ev=p.evaluate
        F=lambda n:p.screenshot(path='/tmp/sb-%d-%s.png'%(w,n));des=lambda n:chk(ev("document.documentElement.scrollWidth-innerWidth")<=2,'sin desborde: '+n)
        def entra(u):ev("u=>{ACT.login({id:u})}",u);W(500)
        p.goto('file://'+R+'/index.html#practica');W(900);chk(p.locator('#vbxBtn').count()==0,'en el ingreso no aparece el calendario');entra('u1');F('panel');des('panel')
        chk(p.locator('#vbxBtn').is_visible(),'calendario arriba');p.click('#vbxBtn');W();F('cal');t=p.inner_text('#vbxCal');chk('Turnos' in t,'calendario abre',t[:300])
        chk(ev("vbExtras.junta('2020-01-01','2030-01-01').filter(e=>e.ty==='turno').length===DB.turnos.filter(t=>t.estado!=='Cancelado').length"),'todos los turnos')
        p.click('#vbxCal [data-nu]');W();p.fill('#vx-t','Llamar al proveedor');p.fill('#vx-h','10:30');F('rec');p.click('#vbxCal form [type=submit]');W(400);chk(ev("DB.recs.some(r=>r.t==='Llamar al proveedor')"),'guarda el recordatorio')
        p.reload();W(900);ev("!ME&&ACT.login({id:'u1'})");W(400);chk(ev("DB.recs.length")==1,'sigue al volver')
        chk(ev("Object.keys(nubeRegistros()).some(k=>k.indexOf('recs')===0)"),'el recordatorio viaja por la nube')
        ev("go('ventas')");W();chk(p.locator('#vbxBtn').is_visible(),'calendario en Ventas');des('ventas');F('venta');p.click('[data-act=vbxc]');W();F('cons');cod=ev("DB.repuestos.find(r=>r.activo&&r.qty>2&&r.pv>0).cod");p.fill('#vx-c',cod);p.keyboard.press('Enter');W();tx=p.inner_text('.vbx-m');esp=ev("c=>{const r=DB.repuestos.find(r=>r.cod===c);return fmt(r2(r.pv*(1+r.iva/100))).replace(/,00$/,'')}",cod);chk(esp in tx and 'aporte' not in tx.lower() and 'dispensa' not in tx,'precio con IVA',[esp,tx]);F('cons2')
        chk(ev("UI.vt.lines.length")==0,'consultar no carga');p.click('[data-ag]');W(400);chk(ev("UI.vt.lines.length")==1 and ev("document.activeElement.dataset.f")=='qty','agrega y va a la cantidad',ev("document.activeElement.outerHTML.slice(0,120)"))
        ev("ACT.vtdel({i:0})");W();chk(p.locator('.vbx-m [name=mt]').count()==7,'pide motivo');F('mot');p.click('.vbx-m [type=submit]');W(100);chk(ev("UI.vt.lines.length")==1,'sin motivo no quita');p.locator('.vbx-m [name=mt]').first.check();p.click('.vbx-m [type=submit]');W(400);chk(ev("UI.vt.lines.length")==0 and ev("DB.ctl.some(x=>x.a==='Control: motivo')"),'quita y queda registrado')
        p.fill('#vt_q',cod);p.keyboard.press('Enter');W(150);chk(ev("document.activeElement.id")=='vt_rqty','Enter en el código pasa a la cantidad');p.keyboard.type('2');p.keyboard.press('Enter');W(300);chk(ev("(UI.vt.lines[0]||{}).qty")==2 and ev("document.activeElement.id")=='vt_q','Enter en la cantidad agrega y vuelve al buscador',ev("[JSON.stringify(UI.vt.lines),document.activeElement.id]"))
        n=ev("DB.ventas.length");st=ev("c=>DB.repuestos.find(r=>r.cod===c).qty",cod);ev("UI.vt.medio='Transferencia';renderView();$('#vt_medio').value='Transferencia'");ev("ACT.vtcobrar({})");W(400);ev("closeModal()");chk(ev("DB.ventas.length")==n+1 and ev("c=>DB.repuestos.find(r=>r.cod===c).qty",cod)==st-2,'cobrar sigue igual y descuenta stock')
        ev("go('informes')");W(400);t=p.inner_text('.vbx-i');F('inf');des('informes');chk('paciente' not in t.lower() and 'dispensa' not in t.lower(),'textos del taller',t[:400])
        tot=ev("(()=>{const a=TODAY().slice(0,8)+'01',b=TODAY();let s=0;DB.ots.forEach(o=>{if(o.estado==='Entregado'&&o.entregada>=a&&o.entregada<=b)s+=Math.round(otTotal(o).total*100)});DB.ventas.forEach(v=>{if(v.fecha>=a&&v.fecha<=b&&!v.anulada)s+=Math.round(v.total*100)});return fmt(s/100).replace(/,00$/,'')})()");chk(tot in t,'el total coincide',[tot,t[:300]])
        for k in('pac','usr','dia','med','prod'):p.click('[data-itab=%s]'%k);W(120);chk(p.locator('.vbx-i tbody tr').count()>0,'informe por '+k)
        p.locator('.vbx-i tbody tr').first.click();W();F('det');p.keyboard.press('Escape');W()
        with p.expect_download() as dl:p.click('[data-icsv]')
        chk(len(open(dl.value.path(),encoding='utf-8-sig').read())>80,'planilla')
        ev("UI.cfTab='mod';go('config')");W();des('módulos');F('mod');chk('Calendario y recordatorios' in p.inner_text('#view'),'interruptores en Módulos')
        ev("document.querySelector('#md_x_calendario').click()");W(400);chk(p.locator('#vbxBtn').count()==0,'se apaga el calendario',ev("[JSON.stringify(DB.cfg.mods),document.querySelectorAll('#vbxBtn').length,modOn('x_calendario'),ME&&ME.id]"));ev("document.querySelector('#md_x_calendario').click()");W(400);chk(p.locator('#vbxBtn').count()==1,'se vuelve a prender')
        ev("UI.cfTab='fun';go('config')");W();chk('Vincular Business 1.0' in p.inner_text('#view'),'versión 1.0');p.locator('.vbx-i').first.scroll_into_view_if_needed();F('avi');des('avisos')
        p.keyboard.press('Alt+c');W();chk(p.locator('#vbkalc').is_visible(),'calculadora');F('calc');p.keyboard.press('Alt+c');W()
        V=ev("NAV.map(n=>n[0])")
        for v in V:
            ev("v=>go(v)",v);W(60)
            if ev("document.documentElement.scrollWidth-innerWidth")>2:chk(False,'desborde en '+v)
        chk(not er,'%d pantallas sin errores'%len(V),er)
        ev("ACT.logout?ACT.logout():renderLogin()");W();entra('u4');chk(p.locator('#vbxBtn').count()==1 and p.locator('#nav_informes').count()==0,'mecánico: calendario sí, informes no')
        ev("go('informes')");W();chk('$' not in p.inner_text('#view'),'mecánico no ve importes en informes',p.inner_text('#view')[:200]);p.keyboard.press('Escape');ev("go('repuestos')");W();p.keyboard.press('Alt+p');W();chk(p.locator('#vx-c').count()==0,'mecánico no consulta precios');p.click('#vbxBtn');W();chk('$' not in p.inner_text('#vbxCal'),'calendario del mecánico sin importes');F('mec')
        chk(ev("vbExtras.junta('2020-01-01','2030-01-01').every(e=>e.ty!=='service')"),'mecánico no ve service de clientes');chk(not er,'sin errores al final',er);c.close()
print('FALLAS:',fallas or 'ninguna')
