"""The Simple and Normal branches (simple.js): first question, every simple lesson played through in the course, switching, shared progress, audio, next/previous, note on lessons with no simple version. Serve the repo on 8931 first."""
import asyncio,json,sys
from playwright.async_api import async_playwright
B='http://localhost:8931/'; OUT='/tmp/lk/br/'
IDS=['iscan','windows','tap','scan','split','pht','xm-spectrum','lab-xm2','ck-3']
KEY="const h=document.querySelector('.sp-host').shadowRoot;"
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required'])
        for f,w,ht,dk in (('training.html',390,800,0),('training-es.html',390,800,1),('training.html',1280,800,0),('training-es.html',820,900,0)):
            c=await b.new_context(viewport={'width':w,'height':ht}); await c.route(lambda u:'localhost' not in u,lambda r:r.fulfill(status=200,content_type='application/json',headers={'access-control-allow-origin':'*'},body='{}') if 'firestore' in r.request.url else r.abort())
            if dk: await c.add_init_script("localStorage.setItem('rf-mode','dark')")
            pg=await c.new_page(); er=[]; pg.on('pageerror',lambda e:er.append(str(e)[:160])); ev=pg.evaluate; T=f"{w}{'d' if dk else ''}"; n=[0]
            async def shot(k): n[0]+=1; await pg.screenshot(path=f'{OUT}{T}_{n[0]:02d}_{k}.png')
            done=lambda: ev("Object.keys((JSON.parse(localStorage.getItem('rf-progress')||'{}').done)||{}).filter(x=>%s.includes(x)).length"%json.dumps(IDS))
            await pg.goto(B+f+'?pick#start'); await pg.wait_for_timeout(1500); await shot('pick'); print(T,'asks:',await ev("!!document.querySelector('dialog[open]')"))
            await pg.click('dialog [data-br=simple]'); await pg.wait_for_timeout(300); await shot('start')
            await ev("location.hash='cheat'"); await pg.wait_for_timeout(700); await shot('notready'); print('  note on a normal-only lesson:',await pg.locator('#m-cheat .sp-note').is_visible())
            await ev("location.hash='iscan'"); await pg.wait_for_timeout(900); print('  audio silent:',await ev("__voAudio.paused"),'| normal hidden:',await ev("[...document.querySelectorAll('#m-iscan>*:not(.sp-host)')].every(e=>!e.offsetHeight)"))
            L=json.loads(await ev("""(async()=>{const t=await(await fetch('simple.js')).text();const a=t.slice(t.indexOf("(function(){")+12,t.indexOf('const CSS_TEXT='));return new Function(a+";return JSON.stringify(LESSONS.filter(l=>'iscan windows tap scan split pht xm-spectrum lab-xm2 ck-3'.split(' ').includes(l.id)).map(l=>({id:l.id,calls:l.calls,steps:l.steps.map(s=>({k:s.k,a:s.a,r:s.r&&s.r.map(r=>r.a),n:(s.it||[]).length,o:(s.o||[]).length,rows:s.rows,go:s.go,w:s.w,h:s.h}))})))")()})()"""))
            K=lambda s: pg.click('.sp-host '+s)
            for li,l in enumerate(L):
                if li: assert await ev("location.hash")=='#'+l['id'],(await ev("location.hash"),l['id'])
                await pg.wait_for_timeout(250)
                for i,s in enumerate(l['steps'][:2] if l.get('calls') else l['steps']):
                    k=s['k']
                    async def q(a,sz):
                        await K(f'[data-a="{[x for x in range(sz) if x!=a][0]}"]'); await K(f'[data-a="{a}"]')
                    if i in(0,3): await shot(l['id']+str(i))
                    if k=='pick': await q(s['a'],s['o'])
                    elif k=='rounds':
                        for j,a in enumerate(s['r']):
                            await q(a,s['o'])
                            if j<len(s['r'])-1: await K('[data-next]')
                    elif k=='slide':
                        for v in('max','min'): await ev(f"(()=>{{{KEY}const e=h.getElementById('sl');e.value=e.{v};e.dispatchEvent(new Event('input',{{bubbles:true}}))}})()")
                        await ev(f"(()=>{{{KEY}h.getElementById('sl').dispatchEvent(new Event('change',{{bubbles:true}}))}})()")
                    elif k in('exp','check'):
                        for j in range(s['n']): await K(f'[data-i="{j}"]')
                    elif k=='run': await K('[data-run]'); await pg.wait_for_timeout(5200); await K('[data-up]')
                    elif k=='seq':
                        for j in range(s['n']): await K(f'[data-seq="{j}"]')
                        await q(s['a'],s['o'])
                    elif k=='set':
                        for j,r in enumerate(s['rows']): await K(f'[data-set="{j},{r[3]}"]')
                    elif k=='tree':
                        for j,r in enumerate(s['rows']):
                            if r[2]: await K(f'[data-tr="{j}"]')
                    elif k=='shots':
                        for j in range(s['n']-1): await K('[data-shot]')
                    elif k=='meter':
                        for j,g in enumerate(s['go']):
                            await K(f'[data-loc="{g[0]}"]'); await K(f'[data-tile="{g[1]}"]')
                            if j<len(s['go'])-1: await K('[data-more]')
                        await q(s['a'],s['o'])
                    elif k=='call':
                        for x in('tap','drop','gb','out'): await K(f'[data-sc="{x}"]')
                        await q(s['w'],3); await q(s['w'],3)
                    o=await ev("document.documentElement.scrollWidth-innerWidth")
                    if o>0: print('  SIDEWAYS',l['id'],i,o)
                    if li==1 and i==2:   # switch in the middle and back: same lesson, same place
                        a=await ev(f"(()=>{{{KEY}return h.querySelector('h2').textContent}})()"); await pg.click('#top [data-br=normal]'); await pg.wait_for_timeout(400); nv=await ev("[location.hash,!!document.querySelector('#m-windows .card').offsetHeight]"); await shot('normal')
                        await pg.click('#top [data-br=simple]'); await pg.wait_for_timeout(300); print('  switch: normal shows',nv,'| back to the same screen:',a==await ev(f"(()=>{{{KEY}return h.querySelector('h2').textContent}})()"))
                        await ev(f"(()=>{{{KEY}for(const v of['max','min']){{const e=h.getElementById('sl');e.value=e[v];e.dispatchEvent(new Event('input',{{bubbles:true}}))}}h.getElementById('sl').dispatchEvent(new Event('change',{{bubbles:true}}))}})()")
                    await K('[data-next]')
                await pg.wait_for_timeout(200)
                if li in(0,8): await shot(l['id']+'end')
                await ev("document.querySelectorAll('.dn-t').forEach(e=>e.remove())")
                if li<8: await K('[data-go]')
            print('  done after all nine:',await done(),'(9) | exam opens:',await ev("(()=>{const d=JSON.parse(localStorage.getItem('rf-progress')).done;return !!d['lab-xm2']})()")); await pg.wait_for_timeout(900); await shot('section'); await pg.keyboard.press('Escape')
            await ev("location.hash='quiz'"); await pg.wait_for_timeout(600); print('  final exam locked:',await ev("/Locked|Bloquead/.test(document.getElementById('fq-pos').textContent)"))
            # next / previous skip a lesson's hidden parts in Simple, and step through them in Normal
            await ev("location.hash='pht'"); await pg.wait_for_timeout(500); x=await ev("(()=>{document.getElementById('next').click();return location.hash})()"); await ev("document.querySelector('#top [data-br=normal]').click();location.hash='pht'"); await pg.wait_for_timeout(600); y=await ev("(()=>{document.getElementById('next').click();return location.hash})()"); print('  next from 3.6: simple',x,'normal',y)
            await pg.reload(); await pg.wait_for_timeout(1200); print('  remembered:',await ev("localStorage.getItem('rf-branch')"),'asks again:',await ev("!!document.querySelector('dialog.sp-dl')"),'errors',er); await c.close()
        await b.close()
asyncio.run(main())
