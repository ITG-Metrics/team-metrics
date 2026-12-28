/* Watch one worked (Dillon, Dec 25): trouble-call.html?demo=1 plays call 15 from start to finish on the real page. Every step is a real click on it.
   skills.js keeps it out of the scores and the saved progress, and leaves this call out of the skills test. Inside a lesson the frame is as tall as its page, so the course page does the scrolling. */
(()=>{
const ES=(document.documentElement.lang||'').slice(0,2)==='es',L=(a,b)=>ES?b:a,ID='attic-outlet',rnd=Math.random,calm=matchMedia('(prefers-reduced-motion:reduce)').matches,$=i=>document.getElementById(i);
const sp=k=>`.spots [data-k="${k}"]`;
// [step, [[what to click or point at, what the tech is thinking, how long, 1 = click it]]]
const ST=[
 [L('Read the call','Lee la llamada'),[['.wo',L('Only one TV breaks up. The other TVs and the internet are fine, so whatever is wrong is probably on that one line. Don’t guess yet, though. Test it.','Solo una TV se pixela. Las otras TV y el internet están bien, así que el problema probablemente está en esa línea. Pero no adivines todavía. Pruébalo.'),6500]]],
 [L('Start at the tap','Empieza en el tap'),[[sp(0),L('The tap is good and there’s no noise coming back. The plant is fine, so this is ours to find.','El tap está bien y no regresa ruido. La planta está bien, así que nos toca a nosotros encontrarlo.'),5000,1],[sp(1),L('The ground block is good too. That clears the drop.','El ground block también está bien. Eso descarta el drop.'),4000,1]]],
 [L('Check the splitter','Revisa el splitter'),[[sp(2),L('Good going into the 4-way. Everything up to here is clean.','Bien al entrar al splitter de 4 vías. Todo hasta aquí está limpio.'),4500,1],[sp('p0'),L('The port that feeds the living room is good as well. The splitter is doing its job.','El puerto que alimenta la sala también está bien. El splitter hace su trabajo.'),5000,1]]],
 [L('Find the bad line','Encuentra la línea mala'),[[sp('o0'),L('There it is. Good at the port, bad at the outlet. The low channels hold up and the high ones fall off.','Ahí está. Bien en el puerto, mal en la salida. Los canales bajos aguantan y los altos se caen.'),6500,1],[sp('o1'),L('Check the rest of the lines anyway. The kitchen is good.','De todos modos revisa las otras líneas. La cocina está bien.'),2800,1],[sp('o2'),L('The office is good.','La oficina está bien.'),2000,1],[sp('o3'),L('The bedroom is good. It’s one line, not the house.','El cuarto está bien. Es una sola línea, no la casa.'),3400,1]]],
 [L('Make the call','Toma la decisión'),[['[data-w="0"]',L('Good at one end and bad at the other, so the problem is on the line to the living room.','Bien en un extremo y mal en el otro: el problema está en la línea a la sala.'),4500,1],['[data-c="barrel"]',L('High channels weak, low ones fine, and the barrel behind the plate is corroded. That’s your cause.','Los canales altos débiles, los bajos bien, y el barrel detrás de la placa tiene corrosión. Esa es la causa.'),5500,1],['#sub',L('Put in a new barrel and a new fitting on the cable behind it.','Pon un barrel nuevo y un conector nuevo en el cable de atrás.'),2800,1]]],
 [L('Prove the fix','Demuestra el arreglo'),[[sp('o0'),L('You’re not done until you scan again. The living room passes now, top to bottom.','No has terminado hasta que escanees otra vez. La sala ya pasa, de arriba a abajo.'),4500,1],[sp('o1'),L('Finish with a scan at every outlet. The kitchen passes.','Termina con un escaneo en cada salida. La cocina pasa.'),2600,1],[sp('o2'),L('The office passes.','La oficina pasa.'),1600,1],[sp('o3'),L('The bedroom passes. This one won’t come back.','El cuarto pasa. Esta no regresa.'),2600,1],['#end',L('Close it out.','Cierra el trabajo.'),1200,1]]]];
const Q=new URLSearchParams(location.search),set=Q.get('set');Q.delete('demo');const BACK=location.pathname+(String(Q)?'?'+Q:'');
const bar=document.createElement('section');bar.id='demo';bar.setAttribute('aria-label',L('Worked call','Llamada resuelta'));
bar.innerHTML=`<ol>${ST.map((s,i)=>`<li><button data-s="${i}"><i></i><b>${i+1}</b><span>${s[0]}</span></button></li>`).join('')}</ol><div class="dl"><button id="dp"></button><p id="ds" aria-live="polite"></p><a id="dt" href="${BACK}">${set==='skills'?L('Start the skills test','Empezar el examen'):set?L('Start the checkpoint','Empezar la prueba'):L('Try one yourself','Haz una tú')}</a></div>`;
document.querySelector('main').insertBefore(bar,$('mode'));
const ring=document.createElement('div');ring.id='ring';document.body.append(ring);
/* who scrolls: this window, or the course page around the frame */
let OUT=window,FR=null;try{if(document.documentElement.classList.contains('in')&&window.parent!==window&&window.frameElement){OUT=window.parent;FR=window.frameElement}}catch(e){}
const small=()=>innerWidth<860,off=()=>FR?FR.getBoundingClientRect().top:0,pad=()=>{if(!FR)return 0;let y=8;try{for(let e=OUT.document.elementFromPoint(20,4);e&&e.nodeType===1;e=e.parentElement){const r=e.getBoundingClientRect();if(/fixed|sticky/.test(OUT.getComputedStyle(e).position)&&r.width>OUT.innerWidth*.6&&r.bottom<260)y=Math.max(y,r.bottom)}}catch(e){}return y}; // below the course's own header on a phone
let sh=0,wait=0;const nat=()=>bar.getBoundingClientRect().top-sh; // where the bar sits when it isn't held at the top
function stick(){if(!FR)return;const max=document.body.getBoundingClientRect().height-bar.offsetHeight-40;sh=0;bar.style.transform='';sh=Math.max(0,Math.min(max,pad()-(bar.getBoundingClientRect().top+off())));bar.style.transform=sh?`translateY(${sh}px)`:'';bar.classList.toggle('up',sh>0)}
if(FR){OUT.addEventListener('scroll',stick,{passive:true});addEventListener('pagehide',()=>OUT.removeEventListener('scroll',stick))}
const by=y=>{if(Math.abs(y)>2)OUT.scrollBy({top:y,behavior:calm?'auto':'smooth'})};
let s=0,a=0,t0=0,left=0,on=true,own=false,held=null,first=true;
function seat(){let n=4242;Math.random=()=>{n=(n*16807)%2147483647;return n/2147483647};__next(ID);Math.random=rnd}
const tap=q=>{const e=document.querySelector(q);if(e){own=true;e.click();own=false;if(document.activeElement&&document.activeElement!==document.body&&!bar.contains(document.activeElement))document.activeElement.blur()}};
function place(e){held=e;if(!e){ring.style.opacity=0;return}const r=e.getBoundingClientRect();ring.style.cssText=`opacity:1;left:${r.left+scrollX-4}px;top:${r.top+scrollY-4}px;width:${r.width+8}px;height:${r.height+8}px`}
function see(e){const o=off(),r=e.getBoundingClientRect(),H=OUT.innerHeight,c=e.closest('#call')&&!small()?$('call').getBoundingClientRect():null;
 if(c){if(c.bottom+o>H||c.top+o<pad()+bar.offsetHeight)by(Math.min(c.bottom+o-H+12,c.top+o-pad()-bar.offsetHeight-12))}
 else if(small())by(r.top+o-pad()-bar.offsetHeight-10)
 else{const y=nat()+o-pad();if(y<-2||r.bottom+o>H)by(y<-2?y:Math.min(y,r.bottom+o-H+16))}}
function show(){const[q,say]=ST[s][1][a];$('ds').textContent=say;let e=document.querySelector(q)||$('call');if(q==='#sub'||q==='#end')e=$('call');if(small()&&q.startsWith('.spots'))e=document.querySelector(q.replace('.spots','.nums'))||e; // on a phone, follow the meter
 place(e);clearTimeout(wait);if(!first)wait=setTimeout(()=>{if(e.isConnected){place(e);see(small()&&e.closest('#meter')||e)}},120);[...bar.querySelectorAll('li button')].forEach((b,i)=>{b.setAttribute('aria-current',i===s?'step':'false');b.classList.toggle('did',i<s)})}
function fill(){const T=ST[s][1],total=T.reduce((x,y)=>x+y[2],0),before=T.slice(0,a).reduce((x,y)=>x+y[2],0);bar.querySelectorAll('li i').forEach((e,i)=>e.style.transform=`scaleX(${i<s?1:i>s?0:Math.min(1,(before+T[a][2]-left)/total)})`)}
function run(){if(ST[s][1][a][3])tap(ST[s][1][a][0]);show();left=ST[s][1][a][2]}
function done(){on=false;left=0;face();place(null);$('ds').textContent=L('That’s a 100. Right spot, right cause, both ends tested, and every outlet clean at the end.','Eso es un 100. Lugar correcto, causa correcta, los dos extremos probados y cada salida limpia al final.');fill();const c=$('call').getBoundingClientRect(),o=off();by(Math.min(c.bottom+o-OUT.innerHeight+12,c.top+o-pad()-bar.offsetHeight-12))}
function loop(now){const d=Math.min(100,now-t0);t0=now;if(on&&!document.hidden&&(!FR||FR.offsetHeight)){left-=d;fill();if(left<=0){first=false;if(a<ST[s][1].length-1){a++;run()}else if(s<ST.length-1){s++;a=0;run()}else done()}}requestAnimationFrame(loop)}
function jump(n){seat();for(let i=0;i<n;i++)for(const x of ST[i][1])if(x[3])tap(x[0]);s=n;a=0;on=true;run();face();fill()}
const over=()=>!on&&s===ST.length-1&&left<=0;
function face(){$('dp').textContent=over()?L('Watch again','Ver otra vez'):on?L('Pause','Pausa'):L('Play','Seguir')}
$('dp').onclick=()=>{first=false;if(over())return jump(0);on=!on;face()};
bar.querySelector('ol').onclick=e=>{const b=e.target.closest('[data-s]');if(b){first=false;jump(+b.dataset.s)}};
// touching the page yourself pauses it
document.addEventListener('click',e=>{if(!own&&e.isTrusted&&on&&e.target.closest('#bench,#call')){on=false;face();place(null)}},true);
addEventListener('resize',()=>{stick();if(held&&held.isConnected&&on)place(held)});
try{if(FR)OUT.document.querySelectorAll('audio,video').forEach(x=>x.pause())}catch(e){}
jump(0);stick();requestAnimationFrame(n=>{t0=n;loop(n)});window.__demo={jump};
})();
