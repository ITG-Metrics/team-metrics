import {mount,DUR,CH} from './src.js';
const es=(document.documentElement.lang||'en').slice(0,2)==='es',$=(e,q)=>e.querySelector(q);
const a=x=>`<b class="a">${x}</b>`,p=x=>`<b class="p">${x}</b>`,f=x=>`<b class="f">${x}</b>`;
const T=es?{sender:'Envío',sees:'Lo que ve el módem',clock:'reloj del módem',angle:'ángulo = fase',size:'tamaño = amplitud',
 ch:['La onda','Frecuencia','Los bits','El viaje','La llegada','Todos los puntos'],play:'Reproducir',pause:'Pausa',again:'Ver de nuevo',err:'Este navegador no puede mostrar la escena 3D. El laboratorio de abajo enseña la misma idea en 2D.',
 free:'Tu turno. Mueve los controles o arrastra la escena para girarla.',twist:(l,m)=>`A ${m} MHz, una vuelta mide ${/pul/.test(l)?'unas':'unos'} <b>${l}</b> de cable.`,bad:b=>b?`<b class="x">${b} de cada 100 grupos</b> caen en la casilla equivocada.`:'Todos los puntos caen en su casilla.',sync:'El reloj del módem gira a otra velocidad, así que los puntos dan vueltas y nada cae en su casilla.',ft:' pies',inch:' pulgadas'}
:{sender:'Sender',sees:'What the modem sees',clock:"modem's clock",angle:'angle = phase',size:'size = amplitude',
 ch:['The wave','Frequency','The bits','The ride','The landing','Every dot'],play:'Play',pause:'Pause',again:'Watch again',err:"This browser can't show the 3D scene. The lab below teaches the same idea in 2D.",
 free:'Your turn. Move the controls, or drag the scene to turn it.',twist:(l,m)=>`At ${m} MHz, one full twist is about <b>${l}</b> of cable.`,bad:b=>b?`<b class="x">${b} in 100 groups</b> land in the wrong box.`:'Every dot lands in its box.',sync:"The modem's clock is spinning at a different speed, so the dots smear around in circles and nothing stays in its box.",ft:' ft',inch:' inches'};
const C=es?[
[0,'Este es tu cable, cortado para ver adentro. La señal viaja por él como una onda.'],
[4.5,'De lado, solo sube y baja. En 3D, imagínala como un <b>sacacorchos</b>: así puedes ver también el ángulo.'],
[11,`La ${f('frecuencia')} es qué tan apretado va el sacacorchos.`],
[15.5,`Más frecuencia, más vueltas. A 35.6 MHz una vuelta mide unos 23 pies. A 999 MHz, unas 10 pulgadas.`],
[21.4,`Todos los canales van juntos por el mismo cable. Cada uno tiene su propia ${f('frecuencia')}, y así el módem escoge uno.`],
[25,'Ahora los datos. El que envía toma 4 bits a la vez, y esos 4 bits escogen un punto.'],
[30.5,`El punto decide dos cosas: ${a('qué tan grande')} es el giro y ${p('en qué ángulo empieza')}. La ${f('frecuencia')} no cambia.`],
[39,'Cada grupo de bits es un tramo de onda. Los tramos viajan uno detrás de otro, cada uno con su tamaño y su ángulo.'],
[44,'En un canal real de bajada SC-QAM, un tramo mide unos 150 pies. Un drop común lleva más o menos uno a la vez.'],
[49,'Al final del cable, la onda llega girando. Con tanto giro, ¿cómo se lee el ángulo?'],
[54,`El módem hace girar su propia flecha a la misma ${f('frecuencia')}. Eso es estar sincronizado.`],
[59,`Las dos giran juntas, así que el ${p('espacio entre ellas')} no cambia. Ese espacio es la fase.`],
[62.5,`Quita el giro y queda un punto quieto: ${a('tamaño')} más ${p('ángulo')}. El módem lee los mismos 4 bits.`],
[67,'Ahora a velocidad real: unos 5 millones de puntos por segundo en cada canal SC-QAM de bajada.'],
[73.5,'El ruido empuja la onda, y cada punto cae un poco fuera de lugar. Esa dispersión es lo que mide el <b>MER</b>.'],
[78.5,'Si un punto cruza la línea, el módem lee <b class="x">bits equivocados</b>.']]:[
[0,'This is your drop, cut open. The signal travels down it as a wave.'],
[4.5,'From the side it just goes up and down. In 3D, picture it as a <b>corkscrew</b>, so you can see the angle too.'],
[11,`${f('Frequency')} is how tightly the corkscrew is twisted.`],
[15.5,`Higher frequency, more twists. At 35.6 MHz one twist is about 23 feet long. At 999 MHz it's about 10 inches.`],
[21.4,`Every channel rides the same cable at the same time. Each has its own ${f('frequency')}, and that's how the modem picks one out.`],
[25,'Now the data. The sender takes 4 bits at a time, and those 4 bits pick one dot.'],
[30.5,`The dot sets two things: ${a('how big')} the twist is and ${p('what angle it starts at')}. The ${f('frequency')} stays put.`],
[39,'Each group of bits is one stretch of wave. They travel one behind the other, each with its own size and angle.'],
[44,'On a real downstream SC-QAM channel, one stretch is about 150 feet long. A typical drop holds roughly one at a time.'],
[49,'At the end of the cable, the wave comes in spinning. With all that spin, how do you read the angle?'],
[54,`The modem spins its own arrow at the same ${f('frequency')}. That's what being locked means.`],
[59,`Both arrows turn together, so the ${p('gap between them')} holds still. That gap is the phase.`],
[62.5,`Take the spin away and one steady dot is left: ${a('size')} plus ${p('angle')}. The modem reads the same 4 bits back.`],
[67,'Now at real speed: about 5 million dots every second on each downstream SC-QAM channel.'],
[73.5,'Noise shoves the wave around, so each dot lands a little off. That spread is what <b>MER</b> measures.'],
[78.5,'When a dot crosses the line, the modem reads <b class="x">the wrong bits</b>.']];

const root=document.getElementById('s3d');
if(root){let S;try{S=mount($(root,'.s3-stage'),{t:T})}catch(e){root.classList.add('s3-no');$(root,'.s3-cap').textContent=T.err}
 if(S){
 const cap=$(root,'.s3-cap'),pb=$(root,'.s3-play'),big=$(root,'.s3-big'),rg=$(root,'.s3-seek'),chs=$(root,'.s3-chs'),fq=$(root,'.s3-fq'),nz=$(root,'.s3-nz'),sy=$(root,'.s3-sy'),stage=$(root,'.s3-stage');
 let t=0,play=false,free=false,rate=1,last=0,raf=0,seen=true,ci=-1,fr=null,view=null;
 const VIEW={side:[-.5,2.6,14,-.3,0,0],down:[-12.2,1.5,2.6,3,-.35,-.2],modem:[3.2,2.2,9.2,7.7,.1,0],dots:[6.45,.45,1.2,13,0,0]};
 T.ch.forEach((n,i)=>{const b=document.createElement('button');b.type='button';b.textContent=n;b.onclick=()=>{free=false;S.off.y=S.off.p=0;t=CH[i];go(true)};chs.appendChild(b)});
 const say=h=>{if(cap._h!==h)cap.innerHTML=cap._h=h};
 const turnsOf=m=>1.3+Math.log(m/30)/Math.log(1000/30)*6;
 const len=m=>{const i=10030/m;return i>=36?Math.round(i/12)+T.ft:Math.round(i)+T.inch};
 function ui(){const done=!free&&t>=DUR;root.classList.toggle('on',play);root.classList.toggle('free',free);pb.innerHTML=(play?'<svg viewBox="0 0 16 16"><path d="M4 3h3v10H4zM9 3h3v10H9z"/></svg>':'<svg viewBox="0 0 16 16"><path d="M4 2.5v11l9-5.5z"/></svg>')+'<span>'+(play?T.pause:done?T.again:T.play)+'</span>';big.hidden=play||free||t>0}
 function paint(dt){
  if(free){const m=+fq.value,n=turnsOf(m),F=fr;F.n+=(n-F.n)*Math.min(1,dt*6);if(play){const d=.3*rate*dt;F.s+=d;F.ph+=F.n*d}F.c=Math.min(400,F.c+dt*130);F.sp+=((sy.checked?0:TAU)-F.sp)*Math.min(1,dt*2.5);if(!sy.checked&&play)F.dr=(F.dr+dt*1.6*rate)%TAU;else if(sy.checked)F.dr*=Math.max(0,1-dt*5);
   F.cam=F.cam.map((v,i)=>v+(VIEW[view][i]-v)*Math.min(1,dt*3.5));
   {const k=Math.min(1,dt*3.5),D=view==='dots';F.bx+=((D?13:9.6)-F.bx)*k;F.by+=((D?0:.8)-F.by)*k}
   const r=S.draw({free:1,down:view==='down',bx:F.bx,byaw:F.by,s:F.s,ph:F.ph,turns:F.n,flat:1,noise:nz.value/100*.3,cloud:F.c,clock:1,ghost:0,cam:F.cam,drift:F.dr,spin:F.sp});
   $(root,'.s3-fqv').textContent=m+' MHz';say(T.twist(len(m),m)+' '+(sy.checked?T.bad(Math.round(r.bad*100)):T.sync));
   root.querySelectorAll('.s3-v button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===view));}
  else{S.film(t===0&&!play?43:t);let i=0;while(i+1<C.length&&t>=C[i+1][0])i++;if(i!==ci){ci=i;say(C[i][1])}else say(C[i][1]);rg.value=t;root.querySelectorAll('.s3-v button').forEach(b=>b.setAttribute('aria-pressed',false));rg.style.setProperty('--v',t/DUR*100+'%');}
  let c=0;while(c+1<CH.length&&t>=CH[c+1])c++;[...chs.children].forEach((b,i)=>b.setAttribute('aria-pressed',!free&&i===c&&(t>0||play)));}
 const TAU=Math.PI*2;
 function tick(n){raf=0;const dt=Math.min(.05,(n-last)/1000||.016);last=n;if(play&&!free){t+=dt*rate;if(t>=DUR){t=DUR;play=false;ui()}}paint(dt);if(play&&seen)req()}
 function req(){if(!raf)raf=requestAnimationFrame(tick)}
 function go(p){play=p;last=performance.now();ui();req()}
 function toFree(v){if(!free){free=true;fr={s:43.2,ph:.1,n:turnsOf(+fq.value),c:0,sp:0,dr:0,bx:9.6,by:.8,cam:VIEW[v||'dots'].slice()};S.off.y=S.off.p=0;view=v||'dots'}if(v){view=v;S.off.y=S.off.p=0}go(true)}
 pb.onclick=()=>{if(!free&&t>=DUR)t=0;go(!play)};big.onclick=()=>go(true);
 rg.max=DUR;rg.oninput=()=>{free=false;t=+rg.value;play=false;ui();req()};
 fq.oninput=()=>toFree(free?undefined:'side');nz.oninput=()=>toFree(view==='dots'&&free?undefined:'dots');sy.onchange=()=>toFree('dots');root.querySelectorAll('.s3-v button').forEach(b=>b.onclick=()=>toFree(b.dataset.v));
 $(root,'.s3-slow').onclick=e=>{rate=rate===1?.5:1;e.currentTarget.setAttribute('aria-pressed',rate!==1)};
 let d=null;const cv=$(root,'canvas');cv.onpointerdown=e=>{d=[e.clientX,e.clientY,S.off.y,S.off.p];cv.setPointerCapture(e.pointerId)};cv.onpointermove=e=>{if(!d)return;S.off.y=d[2]-(e.clientX-d[0])*.008;S.off.p=d[3]+(e.clientY-d[1])*.006;req()};cv.onpointerup=cv.onpointercancel=()=>d=null;
 cv.onkeydown=e=>{const k={ArrowLeft:[-.15,0],ArrowRight:[.15,0],ArrowUp:[0,.12],ArrowDown:[0,-.12]}[e.key];if(k){e.preventDefault();S.off.y+=k[0];S.off.p+=k[1];req()}else if(e.key===' '){e.preventDefault();pb.click()}};
 new ResizeObserver(()=>{if(stage.clientWidth){S.size();req()}}).observe(stage);
 new IntersectionObserver(x=>{seen=x[x.length-1].isIntersecting;if(seen&&play){last=performance.now();req()}},{threshold:.05}).observe(stage);
 S.size();ui();paint(0);root.classList.add('rdy');
 window.__s3={at(x){cancelAnimationFrame(raf);raf=0;play=false;free=false;t=x;ui();S.size();paint(0)},free(v,m,n,ok,k=1){fq.value=m;nz.value=n;sy.checked=ok;toFree(v);play=false;cancelAnimationFrame(raf);raf=0;fr.cam=VIEW[v].slice();fr.bx=v==='dots'?13:9.6;fr.by=v==='dots'?0:.8;fr.c=400;fr.sp=ok?0:TAU;fr.n=turnsOf(m);paint(0);ui()}};
 }}
