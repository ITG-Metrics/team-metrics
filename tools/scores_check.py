exec(open('/home/claude/warrior-site/tools/check/srv.py').read().split('async def main')[0])
import json
C='CANDsample00000000000000000000000A'; D='CANDsecond00000000000000000000000B'; B='https://itg-metrics.github.io/team-metrics/training.html'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        for nm,owner in (('this browser was already marked as his',1),('first visit',0)):
            c=await b.new_context(viewport={'width':1300,'height':900}); pg=await c.new_page(); await pg.route('**/*',rt); db={C:{},D:{}}; w=[]
            async def fs(r):
                H={'access-control-allow-origin':'*','access-control-allow-headers':'*','access-control-allow-methods':'*'}; u=r.request.url; k=u.split('?')[0].split('/')[-1]
                if '/candidates/' in u: return await r.fulfill(status=200,headers=H,content_type='application/json',body='{"fields":{"fullName":{"stringValue":"Sam"}}}')
                if r.request.method=='PATCH':
                    f=json.loads(r.request.post_data)['fields']
                    if 'calls' in f: db[k]['calls']=f['calls']; w.append((k[:10],f['calls']['mapValue']['fields']['n']['integerValue'],f['calls']['mapValue']['fields']['skill']['integerValue']))
                await r.fulfill(status=200,headers=H,content_type='application/json',body=json.dumps({'fields':db.get(k,{})}))
            await pg.route('**/firestore.googleapis.com/**',fs)
            await pg.goto(B+'?x'); await pg.evaluate("([c,o])=>{localStorage.clear();localStorage.setItem('rf-cand',c);if(o)localStorage.setItem('rf-owner',c);localStorage.setItem('rf-calls',JSON.stringify({n:24,sum:2232,skill:98}));localStorage.setItem('rf-miss','{\"tap\":9}');localStorage.setItem('rf-progress','{\"done\":{\"tap\":1}}')}",[C,owner])
            for q in (C,D,C): await pg.goto('about:blank'); await pg.goto(B+'?cand='+q); await pg.wait_for_timeout(5000)
            print(nm,'-> scores written to candidates:',w or 'none')
            w.clear(); await pg.evaluate("RFV2.call({score:90});RFV2.skill(85)"); await pg.wait_for_timeout(3500); print('   his own first call after that:',w); w.clear()
            await pg.goto('about:blank'); await pg.goto(B+'?cand='+C); await pg.wait_for_timeout(4000); print('   comes back: kept',await pg.evaluate("JSON.parse(localStorage.getItem('rf-calls')).n"),'wrote',w or 'none'); await c.close()
        await b.close()
asyncio.run(main())
