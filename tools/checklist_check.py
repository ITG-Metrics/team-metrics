"""Equipment and materials checklist (Field tools): tabs, counts, old links, print per tab in both languages, clear, day-old checks. Serve the folder on 8931 first."""
import asyncio,sys
from playwright.async_api import async_playwright
B='http://localhost:8931/'; S='/tmp/ck'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        for es in (0,1):
          for w in (1300,390,340):
            cx=await b.new_context(viewport={'width':w,'height':900}); await cx.add_init_script("window.__n=0;window.print=()=>{window.__n++}"); pg=await cx.new_page(); er=[]; pg.on('pageerror',lambda e:er.append(str(e)[:150])); ev=pg.evaluate
            base=B+('training-es.html?tools' if es else 'training.html?tools&lang=en')
            await pg.goto(base+'#t'); await pg.wait_for_timeout(1300); print('es' if es else 'en',w,'cards',await ev("[...document.querySelectorAll('#tm-hub .g a')].map(a=>a.querySelector('b').textContent).filter(t=>/list|check/i.test(t))"))
            for h,name in (('stock','old truck link'),('equip','old equipment link'),('dayone','checklist')):
                await pg.goto('about:blank'); await pg.goto(base+'#t-'+h); await pg.wait_for_timeout(1000); print('  ',name,await ev("[location.hash,document.querySelector('.do-tabs [aria-selected=true]').textContent,document.querySelector('.do-c').textContent]"))
            for t in ('all','tool','box','mat'):
                await pg.click(f'.do-tabs [data-t={t}]'); vis=await ev("[[...document.querySelectorAll('.do-g')].filter(c=>c.offsetParent).map(c=>c.querySelector('h3').textContent+' '+c.querySelector('.do-h span').textContent),document.querySelector('.do-c').textContent,document.querySelector('.do-x').textContent,document.querySelector('.do-les').textContent,document.documentElement.scrollWidth-innerWidth]"); print('  ',t,vis)
                if t in('all','mat','box'): await pg.evaluate('scrollTo(0,0)'); await pg.wait_for_timeout(200); await pg.screenshot(path=f'{S}_{es}_{w}_{t}.png')
                if w==1300:
                    for k in ('p','w'):
                        if await pg.is_visible('.do-'+k): await pg.click('.do-'+k); await pg.wait_for_timeout(1800); await pg.pdf(path=f'{S}_{es}_{t}_{k}.pdf',prefer_css_page_size=True)
            await pg.click('.do-tabs [data-t=mat]'); await pg.click('.do-g[data-in=mat] .do-i'); await pg.click('.do-tabs [data-t=box]'); await pg.click('.do-g[data-in=box] .do-i'); await pg.click('.do-x'); await pg.click('.do-x')
            print('   after clearing the boxes tab:',await ev("Object.keys(JSON.parse(localStorage['rf-dayone']).on)")); await ev("()=>{const s=JSON.parse(localStorage['rf-dayone']);s.d='2026-12-28';localStorage['rf-dayone']=JSON.stringify(s)}"); await pg.reload(); await pg.wait_for_timeout(1000)
            print('   next day:',await ev("[document.querySelector('.do-old').hidden,document.querySelector('.do-old span').textContent]")); await pg.click('.do-old button'); print('   fresh:',await ev("[document.querySelector('.do-old').hidden,document.querySelector('.do-c').textContent]"),'errors',er); await cx.close()
        await b.close()
asyncio.run(main())
