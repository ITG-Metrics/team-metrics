"""The cap built one piece per finished section (cap.js): sections finished out of order, every stage, the exam, sizes, dark and light, Spanish, reduced motion. Serve the repo on 8931 first; pictures in /tmp/xf."""
import asyncio
from playwright.async_api import async_playwright
B='http://localhost:8931/'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        async def ctx(w,h,dk=0,**k):
            cx=await b.new_context(viewport={'width':w,'height':h},**k); await cx.route('https://firestore.googleapis.com/**',lambda r:r.fulfill(status=200,content_type='application/json',headers={'access-control-allow-origin':'*'},body='{}'))
            await cx.add_init_script("localStorage.setItem('rf-mode','%s')"%('dark' if dk else 'light')); pg=await cx.new_page(); pg.er=[]; pg.on('pageerror',lambda e:pg.er.append(str(e)[:140])); return cx,pg
        parts="""()=>{const c=document.querySelector('.cap-f');if(!c)return 'no cap';const q=s=>c.querySelectorAll(s).length;return [document.querySelector('#dn-h').textContent,'dotted '+q('[stroke-dasharray]'),'base '+q('[fill="var(--cm)"]'),'board '+q('[fill="var(--cb)"]'),'cable '+q('path[stroke="var(--co)"]'),'connector '+q('circle[r="3.9"][fill="var(--co)"]')].join(' | ')}"""
        cx,pg=await ctx(1300,820,1); await pg.goto(B+'training.html?lang=en#basics'); await pg.wait_for_timeout(1500)
        for g in (3,0,5,1,2,4):
            ids=await pg.evaluate("g=>RFV2.groups.filter(x=>x.n===g)[0].ids.filter(i=>!RFV2.np[i])",g)
            for i in ids: await pg.evaluate("i=>__rfDone(i)",i)
            await pg.wait_for_timeout(4800); print('finished',g,'->',await pg.evaluate(parts)); await pg.keyboard.press('Escape')
        for i in await pg.evaluate("RFV2.groups.filter(x=>x.n===6)[0].ids"): await pg.evaluate("i=>__rfDone(i)",i)
        await pg.wait_for_timeout(1500); print('advanced: old finished cap',await pg.evaluate("!!document.querySelector('.dn-c .v3-cap')"),pg.er); await cx.close()
        for n,w,h,dk,u,k in (('pc',1300,820,1,'training.html?lang=en&done=',{}),('phone',390,844,0,'training-es.html?done=',{}),('short',900,500,1,'training.html?lang=en&done=',{}),('still',1300,820,0,'training.html?lang=en&done=',{'reduced_motion':'reduce'})):
            for d in ('2','pass'):
                cx,pg=await ctx(w,h,dk,**k); await pg.goto(B+u+d); await pg.wait_for_timeout(1600 if n=='still' else 8200); r=await pg.evaluate("(()=>{const r=document.querySelector('.dn-c').getBoundingClientRect();return [Math.round(r.top),Math.round(r.height),innerHeight,document.documentElement.scrollWidth-innerWidth]})()")
                await pg.screenshot(path=f'/tmp/xf/cap_{n}_{d}.png'); print(n,d,'top, height, screen, sideways',r,pg.er); await cx.close()
        await b.close()
asyncio.run(main())
