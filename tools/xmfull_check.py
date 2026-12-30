"""Full XM simulator: opens every tool with every problem at every spot (no errors, no NaN, nothing wider than the phone), then walks the main jobs. Screens in /tmp/xf. Serve the repo on 8931 first."""
import asyncio
from playwright.async_api import async_playwright
from PIL import Image
B='http://localhost:8931/xm-full.html'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        for lang in ('en','es'):
            pg=await b.new_page(viewport={'width':1200,'height':860}); er=[]; pg.on('pageerror',lambda e:er.append(str(e)[:160])); await pg.goto(B+'?lang='+lang)
            bad=await pg.evaluate("""()=>{const X=window.XMF,o=[],T=X.T.map(t=>t[0]).concat('qot'),n=document.querySelectorAll('#fx option').length;const chk=w=>{const v=document.getElementById('vw'),t=v.innerHTML+document.getElementById('gd').innerHTML;if(/NaN|undefined|Infinity|\\[object/.test(t))o.push(w+' text '+(t.match(/.{30}(NaN|undefined|Infinity|\\[object).{20}/)||[''])[0]);if(v.scrollWidth>v.clientWidth+1)o.push(w+' wide '+v.scrollWidth+'>'+v.clientWidth)};
              for(let f=0;f<n;f++){X.house(f);for(const c of ['tap','drop','gb','gbh','out']){X.A.con(c);for(const t of T){X.A.home();X.A.go(t);chk(f+' '+c+' '+t);if(t==='flux')for(const k of ['EQTaps','eTDR','All','ICFR Stitched','ICFR']){X.A.set('ft',k);chk(f+c+k)}if(t==='ofdma'){X.S.more=1;for(let i=0;i<7;i++){X.A.oa(1);chk(f+c+'oa'+i)}}if(t==='ofdm')for(const k of ['OFDM 2','OFDM 1']){X.A.set('bl',k);X.A.set('of','Channels');chk(f+c+k);X.A.set('of','Spectrum')}if(t==='set')for(const k of ['conf','own','chm','ord','sys','fw']){X.A.sp(k);chk(k)}}}}X.A.home();X.house(0);X.A.con('tap');return [...new Set(o)].slice(0,25)}""")
            print(lang,'problems:',bad,'errors:',er[:5]); await pg.close()
        pg=await b.new_page(viewport={'width':1200,'height':860},device_scale_factor=1); er=[]; pg.on('pageerror',lambda e:er.append(str(e)[:160])); await pg.goto(B); S=[]
        c=lambda a: pg.evaluate("a=>{const e=[...document.querySelectorAll('[data-a]')].find(x=>x.getAttribute('data-a')===a);if(!e)throw new Error('no button '+a);if(e.disabled)throw new Error('disabled '+a);e.dispatchEvent(new MouseEvent('click',{bubbles:true}))}",a)
        say=lambda: pg.evaluate("document.getElementById('say').textContent")
        async def shot(n): await pg.locator('#ph').screenshot(path=f'/tmp/xf/{n}.png'); S.append(n)
        await shot('home'); await pg.screenshot(path='/tmp/xf/page.png')
        await c('go:job'); await c('job:0'); await c('home'); await c('go:spec'); await pg.wait_for_timeout(500); await shot('spectrum'); await c('set:sv:Channel'); await shot('scaninfo'); await c('loc:Ground Block'); await c('locok:scan'); await pg.wait_for_timeout(2600); await shot('scan'); print('wrong label:',await say())
        await c('home'); await c('go:ing'); await pg.wait_for_timeout(3000); await shot('ing_live'); print('live ingress:',await say()); await c('con:drop'); await pg.wait_for_timeout(1200); await c('cloud'); print('too early:',await say()); await pg.wait_for_timeout(5600); await c('cloud'); await shot('ing')
        await c('con:tap'); await pg.evaluate("XMF.house(4)"); await c('con:gb')
        for t in ('docsis','flux','ofdma','ofdm','qam'):
            await c('home'); await c('go:'+t); await pg.wait_for_timeout(500); await shot(t)
        await c('go:qot'); await pg.wait_for_timeout(1500); await shot('qot'); await c('go:qam'); await c('home'); await c('go:flux'); await c('set:ft:All'); await shot('flux_all')
        await c('home'); await c('go:ofdma'); await c('oa:1'); await shot('oa_icfr'); await c('oa:1'); await shot('oa_imp'); await c('more'); [await c('oa:1') for _ in range(5)]; await shot('oa_wp')
        await c('home'); await c('go:dv'); await pg.fill('[data-c="dv.ft"]','120'); await c('con:tap'); await c('dvs:a'); await pg.wait_for_timeout(1100); await c('con:gb'); await c('dvs:b'); await pg.wait_for_timeout(1100); await shot('dv')
        await c('home'); await c('con:out'); await c('go:out'); await c('refresh'); await pg.wait_for_timeout(3300); await shot('outlet')
        await c('home'); await c('go:spd'); await c('spgo'); await pg.wait_for_timeout(1500); await shot('sp_reg'); await pg.wait_for_timeout(4200); await c('loc:Living Room'); await c('locok:spd'); await shot('sp_res'); print('after speed:',await say()); await c('home'); await shot('speedmode'); print('off tiles:',await pg.evaluate("[...document.querySelectorAll('.app button[disabled]')].map(e=>e.textContent)")); await c('speed'); await pg.wait_for_timeout(1700)
        await c('go:ping'); await c('dns'); await c('pgo'); await pg.wait_for_timeout(3000); await c('pgo'); await shot('ping'); await c('cloud'); await c('home'); await c('go:trace'); await c('pgo'); await pg.wait_for_timeout(3700); await shot('trace')
        await c('home'); await c('go:noise'); await pg.wait_for_timeout(1500); await shot('noise_sat'); await c('tg:lpf'); await pg.wait_for_timeout(3000); await shot('noise')
        for t in ('dsa','usa','sig','calc','photo','maps','set','pend','help'):
            await c('home'); await c('go:'+t); await pg.wait_for_timeout(150); await shot(t)
        await c('home'); await c('go:dmap'); await c('vpn'); await c('ruler'); await pg.locator('#mp').click(position={'x':60,'y':110}); await pg.locator('#mp').click(position={'x':200,'y':110}); await shot('dmap'); await c('home'); await c('go:team'); await c('tv:me'); await shot('team'); await c('tv:0'); await shot('team1')
        await c('fresh'); await shot('fresh'); await c('wifi'); await c('join'); await c('do:login'); await c('go:set'); await c('sp:own'); await shot('own'); await c('con:drop'); await c('own:1'); print('own with no data:',await say()); await c('sp:conf') if False else None
        await pg.evaluate("XMF.A.home();XMF.S.cfg.data='Auto';XMF.A.go('set');XMF.A.sp('own')"); await c('own:1'); print('owned:',await pg.evaluate("XMF.S.own")); await c('home'); await pg.evaluate("XMF.A.theme()"); await shot('light')
        print('errors',er)
        im=[Image.open(f'/tmp/xf/{n}.png') for n in S]; w,h=im[0].size; w2,h2=int(w*.62),int(h*.62)
        for part in range(0,len(S),12):
            sh=Image.new('RGB',(6*w2,2*h2),'#888'); [sh.paste(i.resize((w2,h2)),((k%6)*w2,(k//6)*h2)) for k,i in enumerate(im[part:part+12])]; sh.save(f'/tmp/xf/sheet{part//12}.png')
        print(S)
        for w in (390,360):
            pg=await b.new_page(viewport={'width':w,'height':780}); await pg.goto(B); print(w,'sideways',await pg.evaluate("document.documentElement.scrollWidth-innerWidth")); await pg.screenshot(path=f'/tmp/xf/m{w}.png',full_page=True); await pg.close()
        await b.close()
asyncio.run(main())
