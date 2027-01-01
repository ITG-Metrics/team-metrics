"""3.8 and 3.9 by following only what the page says to do next: phone ES, computer EN. Then a second phone picks up where the first one stopped. Made-up person, no network."""
exec(open('/home/claude/warrior-site/tools/check/srv.py').read().split('async def main')[0])
import json
C='CANDsample00000000000000000000000A'; B='https://itg-metrics.github.io/team-metrics/'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        for w,h,f in ((390,844,'training-es.html'),(1400,900,'training.html')):
            db={'done':{},'calls':{},'keys':0}
            async def phone():
                c=await b.new_context(viewport={'width':w,'height':h},has_touch=w<500,is_mobile=w<500); pg=await c.new_page(); pg.er=[]; pg.on('pageerror',lambda e:pg.er.append(str(e)[:160])); await pg.route('**/*',rt)
                async def fs(r):
                    H={'access-control-allow-origin':'*','access-control-allow-headers':'*','access-control-allow-methods':'*'}; u=r.request.url
                    if '/candidates/' in u: return await r.fulfill(status=200,headers=H,content_type='application/json',body='{"fields":{"fullName":{"stringValue":"Sam Sample"}}}')
                    if r.request.method=='PATCH':
                        x=json.loads(r.request.post_data)['fields']
                        for k in ('done','calls'):
                            if k in x: db[k]=x[k]['mapValue'].get('fields',{})
                        db['keys']=max(db['keys'],len(db['calls']))
                    await r.fulfill(status=200,headers=H,content_type='application/json',body=json.dumps({'fields':{k:{'mapValue':{'fields':db[k]}} for k in ('done','calls')}}))
                await pg.route('**/firestore.googleapis.com/**',fs); await pg.goto(B+f+'?cand='+C+'#lab-xm2'); await pg.wait_for_timeout(3500); return pg
            fr=lambda pg,s: [x for x in pg.frames if s in x.url][0]
            async def task(pg,wrong=0):
                x=fr(pg,'xm2-practice'); n=0
                while n<60:
                    n+=1
                    if await x.locator('#now').count()==0: break
                    g=x.locator('.glow'); k=await g.count(); assert k<2,('lit',k)
                    if not k: assert 'pera a que' in await x.inner_text('#now') or 'ait for' in await x.inner_text('#now'); await pg.wait_for_timeout(500); continue
                    if await g.evaluate("e=>e.tagName")=='SELECT': await g.select_option('627')
                    elif await g.evaluate("e=>e.tagName=='BUTTON'&&!e.disabled"): await g.click()
                    await pg.wait_for_timeout(500)
                i=await x.evaluate("+document.querySelector('.dots [aria-pressed=true]').dataset.task")
                for _ in range(wrong):
                    if await x.locator('#num').count(): await x.fill('#num','999'); await x.click('[data-num]')
                    else: await x.locator('#coach [data-a]').nth(0 if await x.evaluate("i=>__T[i].a",i) else 1).click()
                    await pg.wait_for_timeout(200)
                if wrong: print('   after',wrong,'wrong:',await x.inner_text('.fb'),'| lit',await x.locator('.glow').count())
                if i==0 and not wrong: await pg.screenshot(path=f'/tmp/lk/e{w}b.png')
                if await x.locator('#num').count(): await x.fill('#num',str(await x.evaluate("i=>__T[i].num(__T[i].c)",i))); await x.click('[data-num]')
                else: await x.click(f'#coach [data-a="{await x.evaluate("i=>__T[i].a",i)}"]')
                await pg.wait_for_timeout(300); ok=await x.locator('.fb.good').count(); print('  task',i+1,'ok' if ok else 'NO','taps',n-1,(await x.inner_text('.cnt'))[:12]); 
                nx=x.locator('.go[data-task]'); await nx.click(); await pg.wait_for_timeout(400)
            pg=await phone(); await pg.locator('#m-lab-xm2 iframe').scroll_into_view_if_needed(); await pg.screenshot(path=f'/tmp/lk/e{w}a.png'); await fr(pg,'xm2-practice').locator('.glow').first.click(); await pg.wait_for_timeout(900); await pg.screenshot(path=f'/tmp/lk/e{w}a2.png')
            print(w,f); [await task(pg,2 if i in (1,2) else 0) for i in range(5)]; await pg.wait_for_timeout(3000); print('  account after five:',db['calls'].get('xm2'),pg.er); await pg.context.close()
            pg=await phone(); print('  second phone opens at:',await fr(pg,'xm2-practice').inner_text('#task h2')); [await task(pg) for i in range(4)]; await pg.wait_for_timeout(1500); print('  3.8 done:','lab-xm2' in db['done'],pg.er)
            async def call(pg,cause=True,shot=None):
                x=fr(pg,'set=ck-3'); n=0
                while n<30:
                    n+=1; bt=x.locator('#nw0 button')
                    if await x.evaluate("__S().done"): break
                    a=await bt.first.evaluate("e=>e.dataset.k!=null?'k':e.dataset.press?'p':'j'")
                    if a=='j':
                        if await x.evaluate("__S().where===null"): await x.click(f'[data-w="{await x.evaluate("__S().sc.f[0].at")}"]')
                        else:
                            t=await x.evaluate("__S().sc.f[0].t"); l=await x.evaluate("[...document.querySelectorAll('[data-c]')].map(e=>e.dataset.c)"); await x.click(f'[data-c="{t if cause else [q for q in l if q!=t][-1]}"]')
                    else: await bt.first.click()
                    if shot and n==3: await pg.wait_for_timeout(500); await pg.screenshot(path=shot)
                    await pg.wait_for_timeout(150)
                print('   call',await x.evaluate("__S().sc.id"),'score',await x.evaluate("__S().total"),'steps',n,'|',(await x.inner_text('#mode'))[:22]); return x
            await pg.evaluate("location.hash='ck-3'"); await pg.wait_for_timeout(2500); await pg.screenshot(path=f'/tmp/lk/e{w}c.png'); await call(pg,True,f'/tmp/lk/e{w}d.png'); await pg.wait_for_timeout(3000); print('  account:',db['calls'].get('ck3')); await pg.context.close()
            pg=await phone(); await pg.evaluate("location.hash='ck-3'"); await pg.wait_for_timeout(2500); print('  second phone:',(await fr(pg,'set=ck-3').inner_text('#mode'))[:22]); await call(pg,False); await pg.wait_for_timeout(3000); print('  3.9 done:','ck-3' in db['done'],'| fields in calls',db['keys'],'(12 at most)',pg.er); await pg.context.close()
        await b.close()
asyncio.run(main())
