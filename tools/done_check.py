"""Notes and section windows in the course (notices() in course.js): one lesson, a section, the whole course, already-done, progress arriving from the account, the optional simulator, phone, Spanish. Serve the repo on 8931 first."""
import asyncio,json
from playwright.async_api import async_playwright
B='http://localhost:8931/'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        for f,w,dk in (('training.html?lang=en',1300,0),('training-es.html',390,1)):
            cx=await b.new_context(viewport={'width':w,'height':820}); await cx.route('https://firestore.googleapis.com/**',lambda r:r.fulfill(status=200,content_type='application/json',headers={'access-control-allow-origin':'*'},body='{}'))
            if dk: await cx.add_init_script("localStorage.setItem('rf-mode','dark')")
            pg=await cx.new_page(); er=[]; pg.on('pageerror',lambda e:er.append(str(e)[:140])); ev=pg.evaluate
            see="()=>[(document.querySelector('.dn-t')||{}).innerText||'',(document.querySelector('.dn-c')||{}).innerText||''].map(t=>t.replace(/\\s+/g,' '))"
            await pg.goto(B+f+'#basics'); await pg.wait_for_timeout(1500)
            ids=await ev("RFV2.groups.map(g=>[g.n,g.ids.filter(i=>!RFV2.np[i])])"); print(w,'counted:',{g:len(i) for g,i in ids},'total',sum(len(i) for g,i in ids)); one=dict(ids)[1]
            await ev("i=>__rfDone(i)",one[0]); await pg.wait_for_timeout(700); print('  one lesson:',await ev(see)); await pg.screenshot(path=f'/tmp/xf/dn_t{w}.png')
            await ev("i=>__rfDone(i)",one[0]); await ev("()=>{const e=document.querySelector('.dn-t');if(e)e.remove()}"); await pg.wait_for_timeout(500); print('  same again:',await ev(see))
            for i in one[1:]: await ev("i=>__rfDone(i)",i)
            await pg.wait_for_timeout(1500); print('  section:',await ev(see),'focus',await ev("document.activeElement.textContent")); await pg.screenshot(path=f'/tmp/xf/dn_m{w}.png')
            await pg.keyboard.press('Escape'); print('  esc closes:',await ev("!document.querySelector('.dn-m')"))
            for g,i in ids:
                if g!=1: [await ev("i=>__rfDone(i)",x) for x in i]
            await pg.wait_for_timeout(1500); print('  all:',await ev(see),'windows',await ev("document.querySelectorAll('.dn-m').length")); await pg.keyboard.press('Escape')
            adv=await ev("RFV2.groups.filter(g=>g.n===6)[0].ids"); [await ev("i=>__rfDone(i)",x) for x in adv]; await pg.wait_for_timeout(1300); print('  advanced:',await ev(see)); await pg.keyboard.press('Escape')
            await ev("location.hash='lab-xmfull'"); await pg.wait_for_timeout(2500); fr=pg.frame_locator('#m-lab-xmfull iframe'); await fr.locator('[data-a="go:docsis"]').click(); await pg.wait_for_timeout(600); print('  simulator:',await fr.locator('.hd b').inner_text(),'| code',await ev("RFV2.code['lab-xmfull']"),'counts',await ev("!RFV2.np['lab-xmfull']"),'note',await ev(see),'side',await ev("[...document.querySelectorAll('#nav .ngrp')].map(e=>e.innerText.replace(/\\s+/g,' ')).join(' | ')")); await pg.screenshot(path=f'/tmp/xf/course{w}.png')
            print('  sideways',await ev("document.documentElement.scrollWidth-innerWidth"),'errors',er); await cx.close()
        await b.close()
asyncio.run(main())
