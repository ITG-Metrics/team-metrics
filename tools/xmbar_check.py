"""Full XM simulator, the round buttons on top: reachable with a mouse drag, the wheel, the arrows and a finger; a drag never presses a button. Serve the repo on 8931 first."""
import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':1200,'height':860}); er=[]; pg.on('pageerror',lambda e:er.append(str(e))); U='http://localhost:8931/xm-full.html'; await pg.goto(U); ev=pg.evaluate; pos=lambda: ev("Math.round(document.getElementById('hh').scrollLeft)+'/'+(hh.scrollWidth-hh.clientWidth)"); v=lambda: ev("XMF.S.v")
        bx=await pg.locator('#hh').bounding_box(); y=bx['y']+34
        await pg.screenshot(path='/tmp/xf/bar0.png',clip={'x':bx['x']-10,'y':bx['y']-10,'width':400,'height':130})
        await pg.mouse.move(bx['x']+250,y); await pg.mouse.down(); await pg.mouse.move(bx['x']+30,y,steps=8); await pg.mouse.up(); print('drag',await pos(),'screen still',await v())
        await ev("hh.scrollLeft=0"); await pg.mouse.wheel(0,200); await pg.wait_for_timeout(200); print('wheel',await pos())
        await ev("hh.scrollLeft=0"); await pg.wait_for_timeout(100); print('arrows at start',await ev("[...document.querySelectorAll('.cbn')].map(e=>!e.hidden)")); await pg.click('.cbn.r'); await pg.wait_for_timeout(600); await pg.click('.cbn.r'); await pg.wait_for_timeout(600); print('arrow twice',await pos(),'arrows',await ev("[...document.querySelectorAll('.cbn')].map(e=>!e.hidden)")); await pg.screenshot(path='/tmp/xf/bar1.png',clip={'x':bx['x']-10,'y':bx['y']-10,'width':400,'height':130})
        for n in ('Settings','Theme','Speed','Uploads','Power'):
            await pg.evaluate("XMF.A.shx();XMF.A.home();hh.scrollLeft=9999"); await pg.wait_for_timeout(120); 
            if n=='Speed': await ev("hh.scrollLeft=230"); await pg.wait_for_timeout(120)
            await pg.locator(f'#hh button[aria-label="{n}"]').click(timeout=3000); await pg.wait_for_timeout(200); print(n,'->',await ev("[XMF.S.v,XMF.S.cfg.theme,XMF.S.speed,XMF.S.sheet&&XMF.S.sheet[1],'kept '+Math.round(XMF.S.cbx)]"))
        await ev("XMF.A.shx()"); print('errors',er)
        cx=await b.new_context(viewport={'width':390,'height':780},has_touch=True,is_mobile=True); m=await cx.new_page(); await m.goto(U); c=await cx.new_cdp_session(m); r=await m.locator('#hh').bounding_box(); yy=r['y']+35
        
        for t,x in [('touchStart',330)]+[('touchMove',330-27*i) for i in range(1,11)]+[('touchEnd',None)]: await c.send('Input.dispatchTouchEvent',{'type':t,'touchPoints':[] if x is None else [{'x':x,'y':yy}]}); await m.wait_for_timeout(16)
        await m.wait_for_timeout(500); print('finger',await m.evaluate("Math.round(hh.scrollLeft)"),'arrows hidden',await m.evaluate("getComputedStyle(document.querySelector('.cbn.r')).display")); await b.close()
asyncio.run(main())
