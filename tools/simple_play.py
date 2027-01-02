"""Plays every simple lesson of a section inside the course (one wrong answer on each question) and takes a picture of every screen: python3 tools/simple_play.py 1 [e|s|w]. Serve the repo on 8931 first. Pictures: /tmp/lk/pl/"""
import asyncio,json,sys,glob,os
from playwright.async_api import async_playwright
from PIL import Image
B='http://localhost:8931/'; OUT='/tmp/lk/pl/'; SEC=sys.argv[1]; WHICH=sys.argv[2] if len(sys.argv)>2 else 'esw'
GET="""(async()=>{const t=await(await fetch('simple.js')).text();const a=t.slice(t.indexOf("(function(){")+12,t.indexOf('const CSS_TEXT='));return new Function(a+";return JSON.stringify(LESSONS.map(l=>({id:l.id,calls:l.calls,miss:(function w(x){if(Array.isArray(x)){if(x.length===2&&typeof x[0]==='string'&&typeof x[1]==='string')return !x[0]!==!x[1]?1:0;return x.reduce((a,y)=>a+w(y),0)}return x&&typeof x==='object'?Object.values(x).reduce((a,y)=>a+w(y),0):0})(l),steps:l.steps.map(s=>({k:s.k,a:s.a,r:s.r&&s.r.map(r=>r.a),n:(s.it||[]).length,g:(s.it||[]).map(x=>x[1]),o:(s.o||[]).length,rows:s.rows,go:s.go,w:s.w}))})))")()})()"""
CLIP="""(()=>{const r=document.querySelector('.sp-host').shadowRoot,o=[];r.querySelectorAll('#s svg').forEach(s=>{const b=s.getBoundingClientRect();s.querySelectorAll('text').forEach(t=>{const q=t.getBoundingClientRect();if(q.width&&(q.left<b.left-1||q.right>b.right+1||q.bottom>b.bottom+1||q.top<b.top-1))o.push('cut: '+t.textContent)})});r.querySelectorAll('#s button').forEach(b=>{if(b.clientWidth&&b.scrollWidth>b.clientWidth+1)o.push('button: '+b.textContent)});r.querySelectorAll('#s img').forEach(i=>{if(i.complete&&!i.naturalWidth)o.push('no picture '+i.src)});const sw=document.documentElement.scrollWidth-innerWidth;if(sw>0)o.push('sideways '+sw);return o})()"""
async def main():
    os.makedirs(OUT,exist_ok=True); [os.remove(f) for f in glob.glob(OUT+'*')]
    async with async_playwright() as p:
        b=await p.chromium.launch()
        for tag,f,w,ht,dk in (('e','training.html',390,800,0),('s','training-es.html',390,800,1),('w','training.html',1280,760,0)):
            if tag not in WHICH: continue
            c=await b.new_context(viewport={'width':w,'height':ht},reduced_motion='reduce'); await c.route(lambda u:'localhost' not in u,lambda r:r.abort()); await c.add_init_script("localStorage.setItem('rf-branch','simple');localStorage.setItem('rf-mode','%s')"%('dark' if dk else 'light'))
            pg=await c.new_page(); er=[]; pg.on('pageerror',lambda e:er.append(str(e)[:200])); ev=pg.evaluate; shots=[]; bad=[]
            await pg.goto(B+f+'#start'); await pg.wait_for_timeout(1200); L={l['id']:l for l in json.loads(await ev(GET))}
            ids=[i for i in await ev("n=>RFV2.groups.filter(g=>g.n===n)[0].ids",int(SEC)) if i in L]
            K=lambda s: pg.click('.sp-host '+s,timeout=6000)
            for id in ids:
                l=L[id]; await ev("i=>{document.querySelectorAll('.dn-m').forEach(e=>e.remove());location.hash=i}",id); await pg.wait_for_timeout(500)
                if l['miss']: bad.append((id,'one language missing',l['miss']))
                for i,s in enumerate(l['steps'][:2] if l.get('calls') else l['steps']):
                    k=s['k']; n=[0]
                    async def snap(x=''):
                        g=f'{OUT}{tag}{len(shots):03d}.png'; await pg.wait_for_timeout(60); await pg.screenshot(path=g); shots.append(g); q=await ev(CLIP); q and bad.append((id,i+1,k,x,q))
                    async def q(a,sz,last=True):
                        await K(f'[data-a="{[x for x in range(sz) if x!=a][0]}"]'); await K(f'[data-a="{a}"]')
                        if last: await snap('answered')
                    await snap()
                    if k=='pick': await q(s['a'],s['o'])
                    elif k=='rounds':
                        for j,a in enumerate(s['r']):
                            if j: await snap(j)
                            await q(a,s['o'],j==len(s['r'])-1)
                            if j<len(s['r'])-1: await K('[data-next]')
                    elif k=='slide':
                        await ev("()=>{const h=document.querySelector('.sp-host').shadowRoot,e=h.getElementById('sl');for(let v=+e.min;v<=+e.max+1e-9;v+=+e.step){e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}))}e.dispatchEvent(new Event('change',{bubbles:true}))}"); await snap('end')
                    elif k in('exp','check'):
                        for j in range(s['n']):
                            await K(f'[data-i="{j}"]')
                            if k=='exp': await snap(j)
                    elif k=='order':
                        await K(f'[data-or="{s["n"]-1}"]')
                        for j in range(s['n']):
                            await K(f'[data-or="{j}"]')
                            if j==1: await snap('mid')
                        await snap('end')
                    elif k=='multi':
                        for j,g in enumerate(s['g']):
                            if not g: await K(f'[data-mu="{j}"]')
                        await snap('wrong')
                        for j,g in enumerate(s['g']):
                            if g: await K(f'[data-mu="{j}"]')
                        await snap('end')
                    elif k=='run': await K('[data-run]'); await pg.wait_for_timeout(5200); await K('[data-up]')
                    elif k=='seq':
                        for j in range(s['n']): await K(f'[data-seq="{j}"]')
                        await q(s['a'],s['o'])
                    elif k=='set':
                        for j,r in enumerate(s['rows']): await K(f'[data-set="{j},{r[3]}"]')
                        await snap('end')
                    elif k=='tree':
                        for j,r in enumerate(s['rows']):
                            if r[2]: await K(f'[data-tr="{j}"]')
                        await snap('end')
                    elif k=='shots':
                        for j in range(s['n']-1): await K(':is([data-shot],[data-next])'); await snap(j)
                    elif k=='meter':
                        for j,g in enumerate(s['go']):
                            await K(f'[data-loc="{g[0]}"]'); await K(f'[data-tile="{g[1]}"]')
                            if j<len(s['go'])-1: await K('[data-more]')
                        await q(s['a'],s['o'])
                    elif k=='call':
                        for x in('tap','drop','gb','out'): await K(f'[data-sc="{x}"]')
                        await q(s['w'],3); await q(s['w'],3)
                    await K('[data-next]')
                n=[0]; g=f'{OUT}{tag}{len(shots):03d}.png'; await pg.screenshot(path=g); shots.append(g)
                if not await ev("i=>!!JSON.parse(localStorage.getItem('rf-progress')).done[i]",id): bad.append((id,'NOT DONE'))
            print(tag,'lessons',ids,'screens',len(shots),'errors',er); [print('   ',x) for x in bad]; await c.close()
            sc=.62 if w<600 else .42; cols=8 if w<600 else 5; n=32 if w<600 else 30
            for p0 in range(0,len(shots),n):
                ims=[Image.open(x).convert('RGB') for x in shots[p0:p0+n]]; ims=[m.resize((int(m.width*sc),int(m.height*sc))) for m in ims]; W,H=ims[0].width+6,ims[0].height+6; o=Image.new('RGB',(cols*W,(len(ims)+cols-1)//cols*H),'#777')
                for j,m in enumerate(ims): o.paste(m,(j%cols*W,j//cols*H))
                o.save(f'{OUT}sheet_{tag}{p0//n}.png')
        await b.close()
asyncio.run(main())
