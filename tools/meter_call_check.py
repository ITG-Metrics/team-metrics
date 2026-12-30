"""Skills practice "With the meter": plays all 53 calls the right way through the simulated meter, in English and Spanish, and expects 100 points and a full meter list on every one.
Also: the notebook has to match what the quick version shows, nothing cut or outside the window at laptop sizes, phones never see it, and the skills test, checkpoint, demo and game don't change. Serve the repo on 8931 first."""
import asyncio,sys
from playwright.async_api import async_playwright
U='http://localhost:8931/'
FAST="(()=>{const i=setInterval,t=setTimeout;window.setInterval=(f,m,...a)=>i(f,m/40,...a);window.setTimeout=(f,m,...a)=>t(f,m/40,...a)})()"
PLAY="""async()=>{const out=[],zz=ms=>new Promise(r=>{const c=new MessageChannel,t0=performance.now(),n=()=>performance.now()-t0>=ms?r():c.port2.postMessage(0);c.port1.onmessage=n;n()});
 const X=()=>document.getElementById('xm').contentWindow.XMF,S=()=>window.__S(),click=s=>{const e=document.querySelector(s);if(!e)throw new Error('no '+s);if(e.disabled)throw new Error('disabled '+s);e.click()};
 const until=async(f,w)=>{for(let i=0;i<900;i++){if(f())return;await zz(4)}throw new Error('waited for '+w)};
 const spotSel=k=>`.bk[data-k="${k}"]:not([data-i])`;
 const scan=async k=>{click(spotSel(k));const n=X().S.log.length;X().A.home();X().A.go('spec');X().A.scan();X().A.loc(window.__locOf(k)[0]);X().A.locok('scan');await until(()=>X().S.log.length>n||X().S.pend.length,'scan '+k);
   const q=S().log[k],m=window.__mark(k);if(!q||!q.s)out.push(S().sc.id+' '+k+' not in the notebook');else if(!m.dark&&Math.abs(q.lo-m.m.ch.find(c=>c.f===603).lvl)>.05)out.push(S().sc.id+' '+k+' level differs')};
 const ing=async k=>{click(spotSel(k));click('[data-side="in"]');const n=X().S.log.length;X().A.home();X().A.go('ing');await until(()=>X().S.ig&&X().S.ig.n>=24,'samples');X().A.cloud();if(X().S.log.length<=n)out.push(S().sc.id+' ingress not saved');
   const m=window.__mark(k),b=RF.chk(m.m).find(x=>x.id==='ing');if(k===0&&b&&b.ok!==(S().log[k].ing<-30))out.push(S().sc.id+' ingress '+S().log[k].ing.toFixed(1)+' but quick says '+(b.ok?'ok':'bad'))};
 for(const sc of window.__CALLS){try{window.__next(sc.id);await zz(5);const s=S();click('.bk[data-k="0"]');X().A.job(X().S.jobs.findIndex(j=>j[1]===window.__addr()));
   await ing(0);for(const k of s.h.spots)await scan(k);
   for(let r=0;r<3&&!S().done;r++){const c=S(),lv=c.c.filter(x=>!c.fixed.includes(x)),f=lv[0];if(r&&!f)break;click(`[data-w="${f?f.at:c.at}"]`);if(f&&document.querySelector(`[data-c="${f.t}"]`))click(`[data-c="${f.t}"]`);click('#sub');if(!S().done)for(const k of S().h.spots)await scan(k)}
   if(!S().done)click('#end');await zz(3);const e=S();if(e.total!==100)out.push(sc.id+' '+e.total+' '+JSON.stringify(e.lines));const l=[...document.querySelectorAll('.mck li')];if(l.length<5||l.some(x=>x.className==='n'))out.push(sc.id+' list: '+l.filter(x=>x.className==='n').map(x=>x.textContent).join(' | ')+l.length);
   if(/NaN|undefined|\\[object/.test(document.body.innerText))out.push(sc.id+' bad text')}catch(x){out.push(sc.id+' '+x.message)}}
 return{n:window.__CALLS.length,out}}"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); bad=0
        async def new(w,h,on=1,fast=0,**k):
            c=await b.new_context(viewport={'width':w,'height':h},**k); await c.add_init_script(f"localStorage.setItem('rf-lab-meter','{on}')"+(';'+FAST if fast else '')); g=await c.new_page(); g.er=[]; g.on('pageerror',lambda e:g.er.append(str(e)[:200])); return g
        for f in('trouble-call.html','trouble-call-es.html'):
            g=await new(1366,768,1,1); await g.goto(U+f); await g.wait_for_function("document.getElementById('xm')&&document.getElementById('xm').contentWindow.XMF"); r=await g.evaluate(PLAY); print(f,r['n'],'calls, problems:',r['out'][:12],len(r['out']),'errors',g.er[:3]); bad+=len(r['out'])+len(g.er)
        for f in('trouble-call.html','trouble-call-es.html'):
            for w,h in((1366,768),(1280,720),(1100,700),(900,700)):
                g=await new(w,h); await g.goto(U+f); await g.wait_for_timeout(900)
                r=await g.evaluate("()=>{const o=[];for(const s of window.__CALLS){window.__next(s.id);if(document.documentElement.scrollWidth>innerWidth)o.push(s.id+' wide');for(const e of document.querySelectorAll('.bk b'))if(e.scrollWidth>e.clientWidth+1)o.push(s.id+' cut '+e.textContent)}return[...new Set(o.map(x=>x.replace(/^\\S+ /,'')))]}"); print(f,w,'cut or wide:',r,g.er[:2]); bad+=len(g.er); await g.close()
        for w,h in((390,844),(812,375)):
            g=await new(w,h,1,has_touch=True,is_mobile=True); await g.goto(U+'trouble-call.html'); await g.wait_for_timeout(500); r=await g.evaluate("[!!document.getElementById('xm'),!!document.querySelector('.mm'),document.documentElement.classList.contains('mt')]"); print('phone',w,r); bad+=sum(r)
        for q in('?set=skills','?set=ck-3','?demo=1','?game=1'):
            g=await new(1366,768); await g.goto(U+'trouble-call.html'+q); await g.wait_for_timeout(900); r=await g.evaluate("[!!document.getElementById('xm'),!!document.querySelector('.mm'),document.documentElement.classList.contains('mt')]"); print(q,r,g.er[:2]); bad+=sum(r)+len(g.er)
        g=await new(1366,768,0); await g.goto(U+'trouble-call.html'); await g.wait_for_timeout(500); await g.click('#pts [data-k]'); print('quick:',await g.evaluate("[S=>0,!!document.getElementById('xm'),document.querySelector('#meter').innerText.length>40,window.__S().seen.length]")); await g.click('[data-met="1"]'); await g.wait_for_timeout(700); print('switch:',await g.evaluate("[!!document.getElementById('xm'),localStorage.getItem('rf-lab-meter')]")); await g.click('[data-met="0"]'); await g.wait_for_timeout(200); print('back:',await g.evaluate("[!!document.getElementById('xm'),window.__S().seen.length]"),g.er)
        print('BAD' if bad else 'ALL GOOD',bad); await b.close()
asyncio.run(main())
