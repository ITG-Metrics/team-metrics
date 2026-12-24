/* Shared player: play/pause, chapters, captions, scrub bar, drag to turn, and the "try it" mode. */
export const es=(document.documentElement.lang||'en').slice(0,2)==='es';
export const a=x=>`<b class="a">${x}</b>`,p=x=>`<b class="p">${x}</b>`,f=x=>`<b class="f">${x}</b>`,x=v=>`<b class="x">${v}</b>`;
export function player(root,o){
 const $=q=>root.querySelector(q),{T,C,CH,DUR,VIEW}=o;let S;
 try{S=o.mount($('.s3-stage'),{t:T})}catch(e){console.error(e);root.classList.add('s3-no');$('.s3-cap').textContent=T.err;return}
 const cap=$('.s3-cap'),pb=$('.s3-play'),big=$('.s3-big'),rg=$('.s3-seek'),chs=$('.s3-chs'),stage=$('.s3-stage'),vs=[...root.querySelectorAll('.s3-v button')];
 /* Voice (optional): t is seconds of the recording, film() turns it into film time. With sound on, the picture follows the recording. */
 const V=o.voice,film=v=>{if(!V)return v;const m=V.map;let i=0;while(i+2<m.length&&v>=m[i+1][0])i++;return m[i][1]+(m[i+1][1]-m[i][1])*Math.min(1,(v-m[i][0])/(m[i+1][0]-m[i][0]))};
 let snd=!!V,au=null,bad=false,wait=0,sb=null;try{if(localStorage.getItem('rf-s3-sound')==='0')snd=false}catch(e){}
 function audio(){if(au||!V)return;au=new Audio();au.preload='auto';au.onerror=()=>{bad=true};au.src=V.src}
 /* one place that decides whether the recording should be running */
 function voice(jump){if(!V)return;const on=play&&!free&&snd&&!bad&&seen&&!document.hidden&&t<DUR;if(!on){if(au&&!au.paused)au.pause();return}
  audio();au.playbackRate=rate;if(jump||Math.abs(au.currentTime-t)>.3)au.currentTime=t;
  if(au.paused){wait=0;const m=window.__voAudio;if(m&&!m.paused)m.pause();const q=au.play();if(q&&q.catch)q.catch(e=>{if(e.name!=='AbortError')bad=true})}}
 let t=0,play=false,free=false,rate=1,last=0,raf=0,seen=true,F=null,view=null;
 T.ch.forEach((n,i)=>{const b=document.createElement('button');b.type='button';b.textContent=n;b.onclick=()=>{free=false;S.off.y=S.off.p=0;t=CH[i];go(true,true)};chs.appendChild(b)});
 const say=h=>{if(cap._h!==h)cap.innerHTML=cap._h=h};
 function ui(){const done=!free&&t>=DUR;root.classList.toggle('on',play);root.classList.toggle('free',free);pb.innerHTML=(play?'<svg viewBox="0 0 16 16"><path d="M4 3h3v10H4zM9 3h3v10H9z"/></svg>':'<svg viewBox="0 0 16 16"><path d="M4 2.5v11l9-5.5z"/></svg>')+'<span>'+(play?T.pause:done?T.again:T.play)+'</span>';big.hidden=play||free||t>0}
 function paint(dt){
  if(free){F.cam=F.cam.map((v,i)=>v+(VIEW[view][i]-v)*Math.min(1,dt*3.5));say(o.step(F,dt,play,rate,view,S,$))}
  else{S.film(t===0&&!play?o.poster:film(t));let i=0;while(i+1<C.length&&t>=C[i+1][0])i++;say(C[i][1]);rg.value=t}
  vs.forEach(b=>b.setAttribute('aria-pressed',free&&b.dataset.v===view));
  let c=0;while(c+1<CH.length&&t>=CH[c+1])c++;[...chs.children].forEach((b,i)=>b.setAttribute('aria-pressed',!free&&i===c&&(t>0||play)))}
 function tick(n){raf=0;const dt=Math.min(.05,(n-last)/1000||.016);last=n;if(play&&!free){
   if(au&&snd&&!bad&&!au.paused){const g=au.currentTime-t;if(au.readyState<3||g<-.12){wait+=dt;if(wait>6){bad=true;au.pause()}}else{wait=0;t+=g>.5?g:dt*rate+g*Math.min(1,dt*4)}}else t+=dt*rate;
   if(au&&au.ended)t=DUR;if(t>=DUR){t=DUR;play=false;ui();voice()}}paint(dt);if(play&&seen)req()}
 function req(){if(!raf)raf=requestAnimationFrame(tick)}
 function go(v,jump){play=v;if(v)bad=false;last=performance.now();ui();voice(jump);req()}
 function toFree(v){if(!free){free=true;view=v||o.first;F=o.start($,view);F.cam=VIEW[view].slice();S.off.y=S.off.p=0}if(v&&v!==view){view=v;S.off.y=S.off.p=0}go(true)}
 pb.onclick=()=>{const again=!free&&t>=DUR;if(again)t=0;go(!play,again)};big.onclick=()=>go(true);
 rg.max=DUR;rg.oninput=()=>{free=false;t=+rg.value;play=false;ui();voice();req()};
 Object.keys(o.on).forEach(k=>{const e=$('.s3-'+k),v=o.on[k];e.addEventListener(e.type==='range'?'input':'change',()=>toFree(typeof v==='function'?v(free,view):(free&&e.type==='range'&&k==='fq'?undefined:v)))});
 vs.forEach(b=>b.onclick=()=>toFree(b.dataset.v));
 $('.s3-slow').onclick=e=>{rate=rate===1?.5:1;e.currentTarget.setAttribute('aria-pressed',rate!==1);if(au)au.playbackRate=rate};
 let d=null;const cv=$('canvas');cv.onpointerdown=e=>{d=[e.clientX,e.clientY,S.off.y,S.off.p];cv.setPointerCapture(e.pointerId)};cv.onpointermove=e=>{if(!d)return;S.off.y=d[2]-(e.clientX-d[0])*.008;S.off.p=d[3]+(e.clientY-d[1])*.006;req()};cv.onpointerup=cv.onpointercancel=()=>d=null;
 cv.onkeydown=e=>{const k={ArrowLeft:[-.15,0],ArrowRight:[.15,0],ArrowUp:[0,.12],ArrowDown:[0,-.12]}[e.key];if(k){e.preventDefault();S.off.y+=k[0];S.off.p+=k[1];req()}else if(e.key===' '){e.preventDefault();pb.click()}};
 new ResizeObserver(()=>{if(stage.clientWidth){S.size();req()}}).observe(stage);
 new IntersectionObserver(e=>{seen=e[e.length-1].isIntersecting;voice();if(seen&&play){last=performance.now();req()}},{threshold:.05}).observe(stage);
 if(V){sb=document.createElement('button');sb.type='button';sb.className='s3-snd';const say2=()=>{sb.setAttribute('aria-pressed',snd);sb.setAttribute('aria-label',es?'Sonido':'Sound');sb.innerHTML='<svg viewBox="0 0 24 24"><path d="M4 9.5h3.500L12 5.500v13L7.500 14.500H4z"/>'+(snd?'<path d="M15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/>':'<path d="m16 9.500 5 5M21 9.500l-5 5"/>')+'</svg>'};
  sb.onclick=()=>{snd=!snd;if(snd)bad=false;try{localStorage.setItem('rf-s3-sound',snd?'1':'0')}catch(e){}say2();voice(true)};$('.s3-slow').before(sb);say2();
  document.addEventListener('visibilitychange',()=>{voice();if(!document.hidden&&play){last=performance.now();req()}});
  /* the module's own voiceover and this one never talk over each other */
  if(window.__voAudio)window.__voAudio.addEventListener('play',()=>{if(play&&!free&&snd)go(false)})}
 S.size();ui();paint(0);root.classList.add('rdy');
 const stop=()=>{play=false;voice();cancelAnimationFrame(raf);raf=0};
 root.s3={get now(){return{t,film:film(t),play,snd,bad,at:au?au.currentTime:null,paused:au?au.paused:null}},at(v){stop();free=false;t=v;ui();S.size();paint(0)},free(v,set){for(const k in set){const e=$('.s3-'+k);if(e.type==='range')e.value=set[k];else e.checked=set[k]}toFree(v);stop();F.cam=VIEW[v].slice();o.snap(F,v,$);paint(0);ui()}};
}
