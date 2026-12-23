/* Lesson 4.3: Quality Over Time practice. A copy of the XM screen with its channel wheel; five of the twelve channels have a problem.
   Mounts in <div id="px-xm">. English and Spanish. Made-up readings; channel numbers and frequencies follow the real channel plan. */
(function(){
var host=document.getElementById('px-xm');if(!host)return;
var ES=(document.documentElement.lang||'en').slice(0,2)==='es',L=function(a,b){return ES?b:a},calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
var KIND={clean:L('Clean','Limpio'),pre:L('Pre-errors climbing','Pre-errores subiendo'),post:L('Post-errors','Post-errores'),burst:L('Intermittent hits','Golpes intermitentes'),low:L('Low MER','MER bajo')};
var WHY={
 clean:L('MER holds steady and the post-error line never leaves zero. A pre-error or two is fine as long as it doesn’t keep climbing.','El MER se mantiene estable y la línea de post-errores nunca sale de cero. Uno o dos pre-errores están bien si no siguen subiendo.'),
 pre:L('MER still passes and there are no post-errors yet, but pre-errors climb the whole time. Error correction is working harder and harder.','El MER todavía pasa y aún no hay post-errores, pero los pre-errores suben todo el tiempo. La corrección de errores trabaja cada vez más.'),
 post:L('The red line keeps counting up. Error correction can’t fix those, so the customer sees them as pixelation.','La línea roja sigue subiendo. La corrección de errores no puede arreglar esos, y el cliente los ve como pixelación.'),
 burst:L('It looks perfect, then MER dives under 33 and errors jump, then it’s perfect again. A quick look would have passed it.','Se ve perfecto, luego el MER cae por debajo de 33 y los errores brincan, y después vuelve a verse perfecto. Con una mirada rápida lo habrías pasado.'),
 low:L('MER sits under 33 the whole time. That’s a fail even with no errors yet.','El MER está por debajo de 33 todo el tiempo. Eso ya es falla, aunque todavía no haya errores.')};
var LOOK={
 clean:L('Look again: is anything really climbing or dropping, or is it holding steady?','Mira otra vez: ¿de verdad algo sube o cae, o se mantiene estable?'),
 pre:L('Look at the teal line and at Pre BER.','Mira la línea turquesa y el Pre BER.'),
 post:L('Look at the red line and at Post BER.','Mira la línea roja y el Post BER.'),
 burst:L('Look at what MER does when the errors jump, and what it does in between.','Mira qué hace el MER cuando brincan los errores, y qué hace entre uno y otro.'),
 low:L('Look at the purple line against 33 on the right side.','Compara la línea morada con el 33 del lado derecho.')};
var css='#m-pixel .card:has(>#px-xm),#m-pixel .card:has(>#px-xm)+.card{grid-column:1/-1!important}#px-xm{margin-top:12px}#px-xm .xq{max-width:760px;margin:0 auto;background:#121216;color:#f2f3f5;border-radius:12px;overflow:hidden;border:1px solid #2b2d35;font-variant-numeric:tabular-nums}'+
'#px-xm .xq-h{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;padding:10px 14px;font-size:14px;color:#f2f3f5}#px-xm .xq-h b{font-weight:600}#px-xm .xq-h span:last-child{text-align:right}#px-xm .xq-h span{color:#5aa9ff;white-space:nowrap}'+
'#px-xm canvas{display:block;width:100%;height:270px}'+
'#px-xm .xq-lg{display:flex;gap:14px;padding:2px 14px 8px;font-size:12px;color:#c3c7cf}#px-xm .xq-lg i{display:inline-block;width:9px;height:9px;margin-right:5px}'+
'#px-xm .xq-b{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:16px;padding:6px 14px 16px;align-items:center}'+
'#px-xm .xq-w{position:relative;height:170px}#px-xm .xq-w::before{content:"";position:absolute;left:0;right:0;top:68px;height:34px;border-radius:8px;background:#2c2e36}'+
'#px-xm .xq-l{position:absolute;inset:0;overflow-y:scroll;scroll-snap-type:y mandatory;overscroll-behavior:contain;scrollbar-width:none;padding:68px 0;box-sizing:border-box;cursor:grab;outline:none;touch-action:pan-y}#px-xm .xq-l::-webkit-scrollbar{display:none}#px-xm .xq-l.drag{cursor:grabbing;scroll-snap-type:none;user-select:none}'+
'#px-xm .xq-w:focus-within::before{box-shadow:0 0 0 2px #5aa9ff}'+
'#px-xm .xq-o{height:34px;line-height:34px;text-align:center;scroll-snap-align:center;font-size:16px;white-space:nowrap;color:#f2f3f5;transform-origin:50% 50%}#px-xm .xq-o em{font-style:normal;font-size:12px;margin-left:6px}'+
'#px-xm .xq-r{display:grid;grid-template-columns:1fr 1fr;gap:10px 12px}#px-xm .xq-r small{display:block;font-size:12.5px;color:#f2f3f5}#px-xm .xq-r b{font-weight:500;font-size:17px;color:#43c46a;white-space:nowrap}#px-xm .xq-r b.bad{color:#ff7d74}#px-xm .xq-r b.warn{color:#ffb454}#px-xm .xq-n{grid-column:1/-1;font-size:12.5px;color:#aeb3bd}'+
'#px-xm .xq-q{max-width:760px;margin:14px auto 0}#px-xm .xq-q p{margin:0 0 8px}#px-xm .xq-a{display:flex;flex-wrap:wrap;gap:8px}#px-xm .xq-a button{transition:none}#px-xm .xq-f{margin-top:12px;min-height:3em}#px-xm .xq-f b.ok{color:var(--acc)}#px-xm .xq-f b.no{color:var(--warn,#c27a10)}'+
'#px-xm .xq-c{display:flex;flex-wrap:wrap;gap:6px 18px;align-items:center;margin-top:10px;font-size:14px}#px-xm .xq-c ul{display:contents;list-style:none}#px-xm .xq-c li{list-style:none;margin:0;padding:0}#px-xm .xq-c button{margin-left:auto}'+
'@media(max-width:560px){#px-xm .xq-h{font-size:12.5px;padding:10px 12px}#px-xm canvas{height:220px}#px-xm .xq-b{grid-template-columns:1fr}#px-xm .xq-r{grid-template-columns:repeat(4,auto);gap:6px;order:-1}#px-xm .xq-r b{font-size:13.5px}#px-xm .xq-r small{font-size:12px}#px-xm .xq-a button{flex:1 1 44%}}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
host.innerHTML='<div class="xq"><div class="xq-h"><span>‹ QAM Analysis</span><b>Quality Over Time</b><span>TP: 0</span></div><canvas role="img"></canvas>'+
'<div class="xq-lg"><span><i style="background:#2aa5b5"></i>Pre Errors</span><span><i style="background:#f0483e"></i>Post Errors</span><span><i style="background:#a45bd0"></i>MER</span></div>'+
'<div class="xq-b"><div class="xq-w"><div class="xq-l" tabindex="0" role="listbox" aria-label="'+L('Channel wheel','Rueda de canales')+'"></div></div><div class="xq-r"><div><small>Power</small><b data-r="p"></b></div><div><small>MER</small><b data-r="m"></b></div><div><small>Pre BER</small><b data-r="e"></b></div><div><small>Post BER</small><b data-r="q"></b></div><div class="xq-n"></div></div></div></div>'+
'<div class="xq-q"><p class="xq-t"></p><div class="xq-a px-scen" style="margin:0">'+Object.keys(KIND).map(function(k){return'<button type="button" data-k="'+k+'">'+KIND[k]+'</button>'}).join('')+'</div><div class="xq-f" aria-live="polite"></div><div class="xq-c"><b></b><ul></ul><button type="button">'+L('New set of channels','Otra lista de canales')+'</button></div></div>';
var $=function(s){return host.querySelector(s)},cv=$('canvas'),cx=cv.getContext('2d'),list=$('.xq-l'),H=34;
var R=Math.random,pick=function(a){return a.splice(Math.floor(R()*a.length),1)[0]};
// channel number for each center frequency, the way the meter lists them
function num(f){return f<120?95+(f-93)/6:f<174?14+(f-123)/6:f<216?7+(f-177)/6:23+(f-219)/6}
var CH=[],cur=-1,run=null,over=false,timer=null;
function build(){
 var all=[];for(var f=111;f<=627;f+=6)if(f!==153)all.push(f);
 // twelve channels spread over the whole band, always with 153 MHz (the frequency from the TV box practice)
 var fs=[153],step=all.length/11;for(var i=0;i<11;i++)fs.push(all[Math.floor(i*step+R()*step)]);
 fs.sort(function(a,b){return a-b});
 var bad=['pre','post','burst','low'];bad.push(['pre','post','burst','low'][Math.floor(R()*4)]);
 var other=fs.filter(function(x){return x!==153}),map={153:pick(bad)};while(bad.length)map[pick(other)]=pick(bad);
 var few=other.length?pick(other):0;
 CH=fs.map(function(x){var k=map[x]||'clean';return{f:x,n:num(x),k:k,few:x===few,tag:null,p:5-(x-111)/516*5+(R()-.5)*1.2,base:k==='low'?30.4+R()*1.2:k==='pre'?35.6+R():k==='post'?34.6+R()*.6:38.2+R()*2.6}});
 over=false;list.innerHTML=CH.map(function(c,i){return'<div class="xq-o" role="option" id="xq-o'+i+'" data-i="'+i+'">Ch '+c.n+' ('+c.f+'.00 MHz)</div>'}).join('');
 list.scrollTop=0;cur=-1;$('.xq-f').textContent='';board();look();choose(0)}
function choose(i){if(i===cur)return;cur=i;var c=CH[i];
 run={c:c,n:0,m:[],p:[],q:[],pre:0,post:0,seen:false,hit:c.k==='burst'?35+Math.floor(R()*30):-1,t0:Date.now(),pb:0,qb:0};
 [].forEach.call(list.children,function(o,k){o.setAttribute('aria-selected',k===i)});list.setAttribute('aria-activedescendant','xq-o'+i);
 $('.xq-f').textContent='';ask();for(var k=0;k<2;k++)step();draw()}
function step(){var r=run,c=r.c,m=c.base+(R()-.5)*(c.k==='low'?1.2:.45),p=0,q=0,n=r.n;
 if(c.k==='pre'&&n%6===3)p=8+Math.round(R()*34);
 if(c.k==='post'){if(n%5===2)p=6+Math.round(R()*12);if(n%7===4)q=4+Math.round(R()*8)}
 if(c.few&&(n===24||n===61))p=1;
 if(c.k==='burst'&&n>=r.hit&&n<r.hit+5){m-=8+R()*4;p=10+Math.round(R()*16);q=4+Math.round(R()*9);r.seen=true;if(n===r.hit+4)r.hit=n+32+Math.floor(R()*34)}
 r.pre+=p;r.post+=q;r.pb=p?p*1e-8:r.pb*.55;r.qb=q?q*1e-8:r.qb*.55;r.m.push(m);r.p.push(r.pre);r.q.push(r.post);r.n++}
function ber(v){if(v<1e-10)return'0.00e-11';var e=Math.floor(Math.log10(v));return(v/Math.pow(10,e)).toFixed(2)+'e'+(e<0?'-'+('0'+-e).slice(-2):e)}
function len(n){var s=n*2;return s<60?s+' s':Math.floor(s/60)+' min'+(s%60?' '+s%60+' s':'')}
function draw(){var r=run;if(!r)return;var W=cv.clientWidth,h=cv.clientHeight;if(!W)return;var d=Math.min(2,devicePixelRatio||1);if(cv.width!==Math.round(W*d)||cv.height!==Math.round(h*d)){cv.width=Math.round(W*d);cv.height=Math.round(h*d)}
 cx.setTransform(d,0,0,d,0,0);cx.clearRect(0,0,W,h);var l=40,ri=W-32,t=24,b=h-10,top=10,mx=Math.max(r.pre,r.post);[9,18,45,90,150,300,600,1500,3000,6000,15000,30000,90000].some(function(v){top=v;return v>=mx});
 cx.font='11px Inter,system-ui,sans-serif';cx.lineWidth=1;cx.textBaseline='middle';
 for(var i=0;i<=9;i++){var y=b-(b-t)*i/9;cx.strokeStyle=i?'#2b2d35':'#565a64';cx.beginPath();cx.moveTo(l,y);cx.lineTo(ri,y);cx.stroke();cx.fillStyle='#c3c7cf';cx.textAlign='left';cx.fillText(i*5,ri+6,y);if(i%3===0||i===9){cx.textAlign='right';cx.fillText(Math.round(top*i/9),l-6,y)}}
 var N=Math.max(2,r.n),tk=W<480?3:6;cx.textBaseline='alphabetic';
 for(i=0;i<=tk;i++){var x=l+(ri-l)*i/tk;cx.strokeStyle='#23252c';cx.beginPath();cx.moveTo(x,t);cx.lineTo(x,b);cx.stroke();cx.textAlign=i===0?'left':i===tk?'right':'center';cx.fillStyle='#c3c7cf';cx.fillText(new Date(r.t0+(N-1)*2000*i/tk).toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit',second:'2-digit'}).replace(/ [AP]M/,''),x,t-9)}
 function line(a,s,col,w){cx.strokeStyle=col;cx.lineWidth=w;cx.lineJoin='round';cx.beginPath();a.forEach(function(v,k){var x=l+(ri-l)*k/(N-1),y=b-(b-t)*Math.min(1,v/s);k?cx.lineTo(x,y):cx.moveTo(x,y)});cx.stroke()}
 line(r.p,top,'#2aa5b5',2.2);line(r.q,top,'#f0483e',2.2);line(r.m,45,'#a45bd0',2.4);
 var m=r.m[r.n-1],set=function(k,v,cl){var e=$('[data-r='+k+']');e.textContent=v;e.className=cl||''};
 set('p',r.c.p.toFixed(1)+' dBmV');set('m',m.toFixed(1)+' dB',m<33?'bad':'');set('e',ber(r.pb),r.pb>=1e-10?'warn':'');set('q',ber(r.qb),r.qb>=1e-10?'bad':'');
 $('.xq-n').textContent='Samples: '+r.n+' · '+len(r.n);
 cv.setAttribute('aria-label',L('Channel ','Canal ')+r.c.n+', '+r.c.f+' MHz. MER '+m.toFixed(1)+' dB. Pre '+r.pre+', post '+r.post+'.')}
function look(){var s=list.scrollTop/H;[].forEach.call(list.children,function(o,i){var d=i-s,a=Math.min(2.6,Math.abs(d));o.style.opacity=Math.max(.12,1-a*.36);o.style.transform='perspective(300px) rotateX('+(-Math.max(-2.6,Math.min(2.6,d))*22)+'deg) scale('+(1-a*.05)+')'})}
function ask(){var c=CH[cur];$('.xq-t').innerHTML=c.tag?'<b>Ch '+c.n+' · '+c.f+' MHz:</b> '+KIND[c.tag]+' ✓':L('What do you see on <b>Ch ','¿Qué ves en el <b>Ch ')+c.n+' · '+c.f+' MHz</b>?';
 [].forEach.call(host.querySelectorAll('.xq-a button'),function(b){b.classList.toggle('on',b.getAttribute('data-k')===c.tag);b.setAttribute('aria-pressed',b.getAttribute('data-k')===c.tag)})}
function board(){var bad=CH.filter(function(c){return c.k!=='clean'}),got=bad.filter(function(c){return c.tag});$('.xq-c b').textContent=L('Problem channels found: ','Canales con problema: ')+got.length+L(' of ',' de ')+bad.length;
 $('.xq-c ul').innerHTML=got.map(function(c){return'<li>'+c.f+' MHz · '+KIND[c.k]+'</li>'}).join('');return got.length===bad.length}
function answer(k){var c=CH[cur],f=$('.xq-f'),r=run;if(c.tag)return;
 // a quiet channel can't be called until it has run a while, clean or not
 if((k==='clean'||c.k==='clean')&&(c.k==='clean'||c.k==='burst')&&!r.seen&&(r.n<75)){f.innerHTML='<b class="no">'+L('Let it run.','Déjalo correr.')+'</b> '+(k==='clean'?L('It looks clean so far, but that’s only ','Se ve limpio hasta ahora, pero eso es solo ')+len(r.n)+L('. Some problems only show up once in a while. Give it at least 2 minutes 30 seconds.','. Algunos problemas solo aparecen de vez en cuando. Dale al menos 2 minutos y 30 segundos.'):L('Nothing has happened on this one yet. Keep it running.','Todavía no ha pasado nada en este. Déjalo correr.'));return}
 if(k!==c.k){f.innerHTML='<b class="no">'+L('Not quite.','No es eso.')+'</b> '+(c.k==='burst'&&!r.seen?L('Nothing has happened on this one yet. Keep it running.','Todavía no ha pasado nada en este. Déjalo correr.'):LOOK[c.k]);return}
 c.tag=k;list.children[cur].insertAdjacentHTML('beforeend','<em style="color:'+(k==='clean'?'#43c46a':'#ff7d74')+'">'+(k==='clean'?'✓':'●')+'</em>');
 var all=board();ask();f.innerHTML='<b class="ok">'+L('Right.','Correcto.')+'</b> '+WHY[k]+(c.f===153?' '+L('That’s the customer’s channel: the plan is an RTM, because you’re at the tap.','Ese es el canal del cliente: toca RTM, porque estás en el tap.'):'');
 if(all&&!over){over=true;f.innerHTML+=' <b class="ok">'+L('You found all of them.','Los encontraste todos.')+'</b> '+L('Save the readings and RTM: they’re bad at the tap, before your drop.','Guarda las lecturas y haz el RTM: vienen mal desde el tap, antes de tu drop.')}}
// the wheel: finger, mouse wheel, drag, click, arrow keys
var settle=0,want=-1;function snap(i,quick){i=Math.max(0,Math.min(CH.length-1,i));want=i;list.scrollTo({top:i*H,behavior:calm||quick?'auto':'smooth'})}
list.addEventListener('scroll',function(){look();clearTimeout(settle);settle=setTimeout(function(){if(!drag){want=-1;choose(Math.max(0,Math.min(CH.length-1,Math.round(list.scrollTop/H))))}},140)});
list.addEventListener('keydown',function(e){var d={ArrowDown:1,ArrowUp:-1,PageDown:3,PageUp:-3}[e.key],at=want<0?cur:want;if(d){e.preventDefault();snap(at+d)}else if(e.key==='Home'||e.key==='End'){e.preventDefault();snap(e.key==='Home'?0:99)}});
var acc=0;list.addEventListener('wheel',function(e){if(e.ctrlKey)return;var up=e.deltaY<0,at=want<0?Math.round(list.scrollTop/H):want;if(up?at<=0:at>=CH.length-1){acc=0;return}e.preventDefault();acc+=e.deltaMode?e.deltaY*34:e.deltaY;if(Math.abs(acc)>=40){acc=0;snap(at+(up?-1:1))}},{passive:false});
var drag=null;list.addEventListener('pointerdown',function(e){if(e.pointerType==='mouse'&&e.button===0)drag={y:e.clientY,s:list.scrollTop,mv:0}});
addEventListener('pointermove',function(e){if(!drag)return;var d=e.clientY-drag.y;if(Math.abs(d)>3){drag.mv=1;list.classList.add('drag')}if(drag.mv)list.scrollTop=drag.s-d});
addEventListener('pointerup',function(){if(!drag)return;var mv=drag.mv;drag=null;if(mv){var i=Math.round(list.scrollTop/H);list.scrollTo({top:i*H,behavior:calm?'auto':'smooth'});setTimeout(function(){list.classList.remove('drag');choose(Math.max(0,Math.min(CH.length-1,i)))},calm?0:260);list._mv=Date.now()}});
list.addEventListener('click',function(e){if(Date.now()-(list._mv||0)<80)return;var o=e.target.closest('.xq-o');if(o)snap(+o.getAttribute('data-i'))});
host.querySelector('.xq-a').addEventListener('click',function(e){var b=e.target.closest('button');if(b)answer(b.getAttribute('data-k'))});
$('.xq-c button').addEventListener('click',build);
build();
// runs only while the practice is on screen; five samples a second, two seconds of job time each
var vis=false;new IntersectionObserver(function(en){vis=en[en.length-1].isIntersecting;if(vis){draw();look()}}).observe(cv);addEventListener('resize',function(){if(vis)draw()});
setInterval(function(){if(!vis||document.hidden)return;step();if(run.n>450){run.m.shift();run.p.shift();run.q.shift();run.n=run.m.length;if(run.hit>=0)run.hit--;run.t0+=2000}draw()},200);
window.__qot={ch:function(){return CH},go:function(i){snap(i,1)},run:function(){return run},ff:function(n){while(n--)step();draw()}};
})();
