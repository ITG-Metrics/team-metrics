"""Who's progress (who.js): the candidate's name on the landing page (desktop, phone, EN, ES), and nobody's progress lands on somebody else. Made-up people, no network."""
exec(open('/home/claude/warrior-site/tools/check/srv.py').read().split('async def main')[0])
import json
T='TECHsample0000000000AA'; C='CANDsample00000000000000000000000A'; D='CANDsecond00000000000000000000000B'
B='https://itg-metrics.github.io/team-metrics/'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        async def ctx(w=1400,h=900):
            c=await b.new_context(viewport={'width':w,'height':h}); pg=await c.new_page(); await pg.route('**/*',rt)
            pg.db={C:{'uniform':1,'tap':1},D:{}}; pg.w=[]; pg.fail=False; pg.er=[]; pg.on('pageerror',lambda e:pg.er.append(str(e)[:120]))
            async def fs(r):
                H={'access-control-allow-origin':'*','access-control-allow-headers':'*','access-control-allow-methods':'*'}; u=r.request.url; k=u.split('?')[0].split('/')[-1]
                if pg.fail: return await r.fulfill(status=503,headers=H,body='')
                if '/candidates/' in u: return await r.fulfill(status=200 if k in (C,D) else 404,headers=H,content_type='application/json',body=json.dumps({'fields':{'fullName':{'stringValue':'Javier <b>Sample</b> Hernandez' if k==C else 'Ana Second'}}}))
                if '/trainingProgress/' in u:
                    if r.request.method=='PATCH':
                        f=json.loads(r.request.post_data)['fields']
                        if 'done' in f: pg.db[k]={x:1 for x in f['done']['mapValue'].get('fields',{})}; pg.w.append((k[:10],len(pg.db[k])))
                    elif k not in pg.db: return await r.fulfill(status=404,headers=H,body='{}')
                    return await r.fulfill(status=200,headers=H,content_type='application/json',body=json.dumps({'fields':{'done':{'mapValue':{'fields':{x:{'integerValue':'1'} for x in pg.db.get(k,{})}}}}}))
                await r.fulfill(status=404,headers=H,body='{}')
            await pg.route('**/firestore.googleapis.com/**',fs); return pg
        async def op(pg,q,f='training.html'): await pg.goto('about:blank'); await pg.goto(B+f+q); await pg.wait_for_timeout(2600)
        n=lambda pg: pg.evaluate("Object.keys(JSON.parse(localStorage.getItem('rf-progress')||'{\"done\":{}}').done).length")
        who=lambda pg: pg.evaluate("[...document.querySelectorAll('.rf-who')].filter(x=>x.offsetParent).map(x=>x.innerText.replace('\\n',' | '))")
        allm="document.querySelectorAll('section[id^=m-]').forEach(e=>__rfDone(e.id.slice(2)))"
        pg=await ctx(); await op(pg,'?t='+T); print('tech, name shown:',await who(pg)); await pg.evaluate(allm); await pg.wait_for_timeout(1200); full=await n(pg); pg.w.clear()
        await op(pg,'?cand='+C); print('staff opens candidate:',await who(pg),'done',await n(pg),'(2) wrote',pg.w); await pg.screenshot(path='/tmp/lk/who1.png')
        await op(pg,'?cand='+D); print('second candidate:',await who(pg),'done',await n(pg),'(0) wrote',pg.w)
        await pg.evaluate("__rfDone('tap')"); await pg.wait_for_timeout(1200); print('  does one lesson, wrote',pg.w); pg.w.clear()
        await op(pg,'?t='+T); print('back to the tech:',await who(pg),'done',await n(pg),f'({full}) wrote',pg.w)
        await op(pg,''); print('no link, same browser: done',await n(pg))
        await op(pg,'?cand=CANDgone000000000000000000000000X'); print('deleted candidate:',await who(pg)); print('errors',pg.er)
        # a browser that already had the mix before this was added
        pg=await ctx(); await pg.goto(B+'training.html?x'); await pg.evaluate("([c])=>{localStorage.clear();localStorage.setItem('rf-cand',c);localStorage.setItem('rf-progress',JSON.stringify({done:{a:1,b:1,c:1,d:1},last:'tap'}))}",[C]); pg.w.clear()
        await op(pg,'?cand='+C); print('old mix on this browser: done',await n(pg),'(2) wrote',pg.w)
        # someone with no link had progress, then a candidate link; and then a tech link
        for q,want in (('?cand='+C,2),('?t='+T,3)):
            pg=await ctx(); await pg.goto(B+'training.html'); await pg.evaluate("localStorage.clear();localStorage.setItem('rf-progress',JSON.stringify({done:{uniform:1,tap:1,drop:1},last:''}))"); await op(pg,q); print('nobody signed in, then',q[:6],'done',await n(pg),f'({want})')
        # Homerun can't be reached: nothing may be written over its copy
        pg=await ctx(); pg.fail=True; await op(pg,'?cand='+C); await pg.evaluate("__rfDone('drop')"); await pg.wait_for_timeout(1500); print('offline:',await who(pg),'wrote',pg.w); pg.fail=False; await pg.wait_for_timeout(16500); print('  back online wrote',pg.w,'(3)')
        pg=await ctx(390,844); await op(pg,'?cand='+C,'training-es.html'); print('phone ES:',await who(pg),'side',await pg.evaluate("document.documentElement.scrollWidth-innerWidth"),pg.er); await pg.screenshot(path='/tmp/lk/who2.png')
        await b.close()
asyncio.run(main())
