/* Shared player: play/pause, chapters, captions, scrub bar, drag to turn, and the "try it" mode. */
export const es=(document.documentElement.lang||'en').slice(0,2)==='es';
export const a=x=>`<b class="a">${x}</b>`,p=x=>`<b class="p">${x}</b>`,f=x=>`<b class="f">${x}</b>`,x=v=>`<b class="x">${v}</b>`;
export function player(root,o){
 const $=q=>root.querySelector(q),{T,C,CH,DUR,VIEW}=o;let S;
 try{S=o.mount($('.s3-stage'),{t:T})}catch(e){console.error(e);root.classList.add('s3-no');$('.s3-cap').textContent=T.err;return}
 const cap=$('.s3-cap'),pb=$('.s3-play'),big=$('.s3-big'),rg=$('.s3-seek'),chs=$('.s3-chs'),stage=$('.s3-stage'),vs=[...root.querySelectorAll('.s3-v button')];
 let t=0,play=false,free=false,rate=1,last=0,raf=0,seen=true,F=null,view=null;
 T.ch.forEach((n,i)=>{const b=document.createElement('button');b.type='button';b.textContent=n;b.onclick=()=>{free=false;S.off.y=S.off.p=0;t=CH[i];go(true)};chs.appendChild(b)});
 const say=h=>{if(cap._h!==h)cap.innerHTML=cap._h=h};
 function ui(){const done=!free&&t>=DUR;root.classList.toggle('on',play);root.classList.toggle('free',free);pb.innerHTML=(play?'<svg viewBox="0 0 16 16"><path d="M4 3h3v10H4zM9 3h3v10H9z"/></svg>':'<svg viewBox="0 0 16 16"><path d="M4 2.5v11l9-5.5z"/></svg>')+'<span>'+(play?T.pause:done?T.again:T.play)+'</span>';big.hidden=play||free||t>0}
 function paint(dt){
  if(free){F.cam=F.cam.map((v,i)=>v+(VIEW[view][i]-v)*Math.min(1,dt*3.5));say(o.step(F,dt,play,rate,view,S,$))}
  else{S.film(t===0&&!play?o.poster:t);let i=0;while(i+1<C.length&&t>=C[i+1][0])i++;say(C[i][1]);rg.value=t}
  vs.forEach(b=>b.setAttribute('aria-pressed',free&&b.dataset.v===view));
  let c=0;while(c+1<CH.length&&t>=CH[c+1])c++;[...chs.children].forEach((b,i)=>b.setAttribute('aria-pressed',!free&&i===c&&(t>0||play)))}
 function tick(n){raf=0;const dt=Math.min(.05,(n-last)/1000||.016);last=n;if(play&&!free){t+=dt*rate;if(t>=DUR){t=DUR;play=false;ui()}}paint(dt);if(play&&seen)req()}
 function req(){if(!raf)raf=requestAnimationFrame(tick)}
 function go(v){play=v;last=performance.now();ui();req()}
 function toFree(v){if(!free){free=true;view=v||o.first;F=o.start($,view);F.cam=VIEW[view].slice();S.off.y=S.off.p=0}if(v&&v!==view){view=v;S.off.y=S.off.p=0}go(true)}
 pb.onclick=()=>{if(!free&&t>=DUR)t=0;go(!play)};big.onclick=()=>go(true);
 rg.max=DUR;rg.oninput=()=>{free=false;t=+rg.value;play=false;ui();req()};
 Object.keys(o.on).forEach(k=>{const e=$('.s3-'+k),v=o.on[k];e.addEventListener(e.type==='range'?'input':'change',()=>toFree(typeof v==='function'?v(free,view):(free&&e.type==='range'&&k==='fq'?undefined:v)))});
 vs.forEach(b=>b.onclick=()=>toFree(b.dataset.v));
 $('.s3-slow').onclick=e=>{rate=rate===1?.5:1;e.currentTarget.setAttribute('aria-pressed',rate!==1)};
 let d=null;const cv=$('canvas');cv.onpointerdown=e=>{d=[e.clientX,e.clientY,S.off.y,S.off.p];cv.setPointerCapture(e.pointerId)};cv.onpointermove=e=>{if(!d)return;S.off.y=d[2]-(e.clientX-d[0])*.008;S.off.p=d[3]+(e.clientY-d[1])*.006;req()};cv.onpointerup=cv.onpointercancel=()=>d=null;
 cv.onkeydown=e=>{const k={ArrowLeft:[-.15,0],ArrowRight:[.15,0],ArrowUp:[0,.12],ArrowDown:[0,-.12]}[e.key];if(k){e.preventDefault();S.off.y+=k[0];S.off.p+=k[1];req()}else if(e.key===' '){e.preventDefault();pb.click()}};
 new ResizeObserver(()=>{if(stage.clientWidth){S.size();req()}}).observe(stage);
 new IntersectionObserver(e=>{seen=e[e.length-1].isIntersecting;if(seen&&play){last=performance.now();req()}},{threshold:.05}).observe(stage);
 S.size();ui();paint(0);root.classList.add('rdy');
 const stop=()=>{play=false;cancelAnimationFrame(raf);raf=0};
 root.s3={at(v){stop();free=false;t=v;ui();S.size();paint(0)},free(v,set){for(const k in set){const e=$('.s3-'+k);if(e.type==='range')e.value=set[k];else e.checked=set[k]}toFree(v);stop();F.cam=VIEW[v].slice();o.snap(F,v,$);paint(0);ui()}};
}
