"""Certificate badge: course, Field tools, the four separate tools, awards only, nobody, database down, hostile text, a pass just recorded, language switch. Made-up people."""
import asyncio,json,sys
from playwright.async_api import async_playwright
B='http://localhost:8931/'; T='TESTuser000000000000A'
S=lambda v:{'stringValue':v}; I=lambda v:{'integerValue':str(v)}; M=lambda **k:{'mapValue':{'fields':k}}
FULL={'name':S('Maria Fernanda Sample-Rodriguez'),'pass':M(score=I(37),total=I(40),at=S('2026-12-20T15:00:00Z')),'awards':{'arrayValue':{'values':[M(k=S('ftr'),m=S('2026-12'),at=S('2027-01-02T15:00:00Z')),M(k=S('x'),t=S('<img src=x onerror=window.__bad=1>'),m=S('2026-11'),at=S('2026-12-02T15:00:00Z'))]}}}
AW={'name':S('Joe Sample'),'awards':{'arrayValue':{'values':[M(k=S('qc'),m=S('2026-11'),at=S('2026-12-02T15:00:00Z'))]}}}
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        async def ctx(w,mode):
            cx=await b.new_context(viewport={'width':w,'height':820}); hits=[]
            async def rt(r):
                if '/certificates/' in r.request.url:
                    hits.append(r.request.url.split('/certificates/')[1].split('?')[0])
                    if mode=='down': return await r.abort()
                    if mode=='denied': return await r.fulfill(status=403,body='{}',headers={'access-control-allow-origin':'*'})
                    if mode=='none': return await r.fulfill(status=404,body='{}',headers={'access-control-allow-origin':'*'})
                    return await r.fulfill(status=200,content_type='application/json',headers={'access-control-allow-origin':'*'},body=json.dumps({'fields':FULL if mode=='full' else AW}))
                await r.fulfill(status=200,content_type='application/json',headers={'access-control-allow-origin':'*'},body='{}')
            await cx.route('https://firestore.googleapis.com/**',rt); pg=await cx.new_page(); er=[]; pg.on('pageerror',lambda e:er.append(str(e)[:120])); return cx,pg,hits,er
        say="(()=>{const b=document.querySelector('.ct-b');return [b?b.getAttribute('aria-label')+' | '+b.querySelector('small').textContent:'no badge','side '+(document.documentElement.scrollWidth-innerWidth)]})()"
        for w in (1300,390,340):
            cx,pg,hits,er=await ctx(w,'full')
            for n,u in (('course',f'training.html?lang=en&t={T}#bond'),('es','training-es.html#moca'),('tools','training.html?tools&lang=en#t-dayone'),('remote','remote/?from=tools&l=en'),('signal','signal-path/?from=tools&l=en'),('speed','speed-check/?from=tools&l=en'),('billing','billing/?from=tools&l=en'),('customer','speed-check/?p=300&g=XB8&d=x')):
                await pg.goto('about:blank'); await pg.goto(B+u); await pg.wait_for_timeout(1300); print(w,n,await pg.evaluate(say)); await pg.screenshot(path=f'/tmp/k_{n}_{w}.png',clip={'x':0,'y':0,'width':w,'height':330})
                if n=='billing': await pg.click('[data-l=es]'); await pg.wait_for_timeout(200); print('   to Spanish',await pg.evaluate(say)); await pg.click('.ct-b'); await pg.wait_for_timeout(200); await pg.screenshot(path=f'/tmp/k_open_{w}.png'); await pg.click('.ct-a li:nth-child(3) button'); await pg.wait_for_timeout(150); await pg.screenshot(path=f'/tmp/k_award_{w}.png'); print('   award',await pg.evaluate("[document.querySelector('.ct-c .h').textContent,document.querySelector('.ct-c .x').textContent,document.querySelector('.ct-c .d').textContent,window.__bad||0]")); await pg.keyboard.press('Escape')
            print('  reads',len(hits),set(hits),'errors',er); await cx.close()
        for mode in ('award','none','denied','down'):
            cx,pg,hits,er=await ctx(1300,mode); await pg.goto(B+f'training.html?lang=en&t={T}#bond'); await pg.wait_for_timeout(1300); print(mode,await pg.evaluate(say))
            if mode=='award': await pg.click('.ct-b'); print('   opens on',await pg.evaluate("document.querySelector('.ct-c .h').textContent"))
            else:
                await pg.evaluate("RFCert.passed('Sam Sample',36,40)"); await pg.wait_for_timeout(300); print('   cap window',await pg.evaluate("!!document.querySelector('.dn-c .cap-f')")); await pg.click('.dn-r a'); await pg.wait_for_timeout(200); print('   just passed:',await pg.evaluate("[document.querySelector('.ct-c .h').textContent,document.querySelector('.ct-c .n').textContent,document.querySelector('.ct-c .s').textContent]")); await pg.reload(); await pg.wait_for_timeout(1300); print('   after reload',await pg.evaluate(say))
                await pg.goto('about:blank'); await pg.goto(B+'training.html?lang=en&t=OTHERuser00000000000B#bond'); await pg.wait_for_timeout(1300); print('   someone else on this device',await pg.evaluate(say))
            print('  errors',er); await cx.close()
        cx,pg,hits,er=await ctx(1300,'full'); await pg.goto(B+'training.html?lang=en#bond'); await pg.wait_for_timeout(1300); print('no Homerun login',await pg.evaluate(say),'reads',len(hits)); await cx.close()
        await b.close()
asyncio.run(main())
