{
const $=i=>document.getElementById(i),root=document.documentElement,esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const PLANS=[300,500,1000,1200,2000],GWS=Object.keys(GW),WIRED={e100:94,e1:940,emg:0};
const TX={en:{
 back:'Back to Field tools',device:'Device',plan:'Plan',gateway:'Gateway',change:'Change',show:'Show the customer',testh:'Speed test',run:'Test this phone',stop:'Stop',testn:'Tests the device you’re holding, so pick that device first. Use the customer’s Wi-Fi: a fast line can use up to 700 MB.',qr:'Test their device',qrt:'Have the customer scan this with their camera. It opens with this plan, gateway and device, ready to test.',qph:'Phone or tablet',qpc:'Computer',qpt:'Type this in the browser, press Start, then type the result below.',shr:'Share the link',shd:'Link copied',ph:'Or type a download result',testing:'Testing…',tl:'Measuring the download',tfail:'The test couldn’t finish. Check the connection and try again, or use Speedtest.net.',off:'No connection. Get on Wi-Fi and try again.',tested:'Tested',exp:'Expected about',clr:'Clear test',crun:'Test my speed',cagain:'Test again',cnote:'Stay on Wi-Fi, close to your gateway. Takes about 10 seconds.',copy:'Copy for job notes',copied:'Copied',nocopy:'Couldn’t copy',
 fine:'Speeds are what to expect standing near the gateway, not the number on the box. Walls and distance take them lower.',
 pickh:'Pick the device',find:'Search: iPhone 15, S24, AX211…',kinds:{all:'All',phone:'Phones',lap:'Laptops',mac:'MacBooks',other:'Other'},recent:'Recent',none:'Nothing matches. Try the Wi-Fi type under Other.',mac:'MacBook',lapg:'laptop cards',usb:'USB adapters',wifi:'Not listed: pick the Wi-Fi type',wired:'Wired',port:'wired port',how:'Not sure what’s in the laptop?',howh:'Find the Wi-Fi card',
 wn:{4:'Older phone or laptop',e100:'100 Mbps port',e1:'1 Gbps port',emg:'Multi-gig port'},cable:'Ethernet cable',
 of:p=>'of the '+p+' plan',full:'Gets the full plan',hd:'The device is the limit',hg:'The gateway is the limit',hp:'The port is the limit',
 xPlan:'The plan, gateway and device can all keep up.',xGw:'It can’t carry this plan. Swap it for one that can.',xGwW:d=>'Its Wi-Fi is older than the device’s. A newer gateway would let this device reach about '+d+'.',
 xWifi:g=>g+' tops out here, even next to the gateway.',xDown:'The gateway’s Wi-Fi is older, so the device steps down to it.',x1:'This card has one antenna instead of two, so it gets about half the speed.',usb2:'The USB 2.0 port holds it back. Move it to a USB 3.0 (blue) port.',w160:'The box says 1.73 Gbps, but at 5 GHz it really gets about 550.',e100:'A 100 Mbps port. Common on older TVs, and plenty for 4K.',e1:'A 1 Gbps port tops out around 940. That isn’t a fault.',
 sw:'If the speed-to-gateway test fails in the Xfinity app, the app offers the customer a free swap for this XB7.',
 vg:'Getting what it can',vf:'A little low',vb:'Well below',vt:(m,e)=>m+' of an expected '+e+'.',vfx:' Move closer to the gateway and run it again.',vbx:' Check it’s on 5 or 6 GHz, get closer, and run it again. If it’s still slow, test wired at the gateway.',bad:'Type the download number, like 640.',
 note:(p,g,d,r,l,m)=>'Speed check: '+p+' plan, '+g+', '+d+'. Expected ~'+r+' ('+l+').'+(m?' Tested: '+m+' down.':''),nl:['plan speed','gateway is the limit','device is the limit'],
 cq:d=>'Your '+d+' can get about',cqw:'This wired connection can get about',cp:'Your plan',cg:'Your gateway’s Wi-Fi',cgw:'Your gateway',cd:'Your device',
 cm:['It can use the full speed you pay for.','Your gateway is what’s holding the speed back right now.','That’s as fast as this device can go. The rest of your internet can go faster.'],
 cqt:d=>'Your '+d+' just got',cqtw:'This wired connection just got',cok:e=>'We’d expect about '+e+' here, so it’s getting what it should.',clow:e=>'We’d expect about '+e+' here, so we’re checking why.',
 cn:['Want more speed?','What would help','Want more speed?'],ct:['A faster plan would be the next step.','A newer gateway would let this device go faster.','A newer device'],ctw:' with Wi-Fi 6E or 7, or plugging in with a cable where you can.',ctb:'A newer device and a newer gateway together, or plugging in with a cable where you can.',ctd:'A newer device, or plugging in with a cable where you can.',ctp:'Both ends need a faster network port.',c4:'For reference, a 4K movie needs about 25 Mbps.',
 os:{w11:'Windows 11',w10:'Windows 10',cmd:'Command'},
 st:{w11:[['win11-1','Click <b>Start</b>.'],['win11-2','Open <b>Settings</b>.'],['win11-3','Click <b>Network &amp; internet</b>.'],['win11-4','Click <b>Wi-Fi</b>.'],['win11-5','Click <b>[network name] properties</b>.'],['win11-6','Scroll down to <b>Description</b>. That’s the card: search for it here.']],
  w10:[['dm-1','Click <b>Search</b> and type <b>device manager</b>.'],['dm-2','Open <b>Device Manager</b>.'],['dm-3','Click the arrow next to <b>Network adapters</b>.'],['dm-4','Find the line with <b>Wi-Fi</b> or <b>Wireless</b>. That’s the card: search for it here, like <b>AX211</b>.']],
  cmd:[['cmd-1','Click <b>Search</b> and type <b>cmd</b>.'],['cmd-2','Open <b>Command Prompt</b>.'],['cmd-3','Type <code>netsh wlan show interfaces</code> and press Enter.'],['cmd-4','Read <b>Description</b>. That’s the card: search for it here.']]}
},es:{
 back:'Volver a Herramientas de campo',device:'Equipo',plan:'Plan',gateway:'Gateway',change:'Cambiar',show:'Mostrar al cliente',testh:'Prueba de velocidad',run:'Probar este equipo',stop:'Parar',testn:'Prueba el equipo que tienes en la mano, así que escógelo primero. Usa el Wi-Fi del cliente: en una línea rápida puede gastar hasta 700 MB.',qr:'Probar el suyo',qrt:'Pídele al cliente que lo escanee con la cámara. Abre con este plan, gateway y equipo, listo para probar.',qph:'Teléfono o tablet',qpc:'Computadora',qpt:'Escribe esto en el navegador, presiona Empezar y luego escribe el resultado abajo.',shr:'Compartir el enlace',shd:'Enlace copiado',ph:'O escribe el resultado de descarga',testing:'Probando…',tl:'Midiendo la descarga',tfail:'La prueba no pudo terminar. Revisa la conexión e inténtalo otra vez, o usa Speedtest.net.',off:'No hay conexión. Conéctate al Wi-Fi e inténtalo otra vez.',tested:'Probado',exp:'Se esperan unos',clr:'Borrar prueba',crun:'Probar mi velocidad',cagain:'Probar otra vez',cnote:'Quédate en el Wi-Fi, cerca de tu gateway. Toma unos 10 segundos.',copy:'Copiar para las notas',copied:'Copiado',nocopy:'No se pudo copiar',
 fine:'Es la velocidad que se espera cerca del gateway, no el número de la caja. Las paredes y la distancia la bajan.',
 pickh:'Escoge el equipo',find:'Busca: iPhone 15, S24, AX211…',kinds:{all:'Todos',phone:'Teléfonos',lap:'Laptops',mac:'MacBooks',other:'Otros'},recent:'Recientes',none:'No hay resultados. Prueba con el tipo de Wi-Fi en Otros.',mac:'MacBook',lapg:'tarjetas de laptop',usb:'Adaptadores USB',wifi:'No está en la lista: escoge el tipo de Wi-Fi',wired:'Por cable',port:'puerto de red',how:'¿No sabes qué tiene la laptop?',howh:'Encuentra la tarjeta Wi-Fi',
 wn:{4:'Teléfono o laptop vieja',e100:'Puerto de 100 Mbps',e1:'Puerto de 1 Gbps',emg:'Puerto multi-gig'},cable:'Cable Ethernet',
 of:p=>'del plan de '+p,full:'Llega al plan completo',hd:'El equipo es el límite',hg:'El gateway es el límite',hp:'El puerto es el límite',
 xPlan:'El plan, el gateway y el equipo dan para esto.',xGw:'No da para este plan. Cámbialo por uno que sí.',xGwW:d=>'Su Wi-Fi es más viejo que el del equipo. Con un gateway más nuevo, este equipo llegaría a unos '+d+'.',
 xWifi:g=>g+' llega hasta aquí, aun junto al gateway.',xDown:'El Wi-Fi del gateway es más viejo, y el equipo baja a ese nivel.',x1:'Esta tarjeta tiene una antena en vez de dos, así que saca más o menos la mitad.',usb2:'El puerto USB 2.0 lo limita. Pásalo a un puerto USB 3.0 (azul).',w160:'La caja dice 1.73 Gbps, pero en 5 GHz saca unos 550.',e100:'Un puerto de 100 Mbps. Común en TVs viejas, y basta para 4K.',e1:'Un puerto de 1 Gbps llega a unos 940. No es una falla.',
 sw:'Si la prueba de velocidad al gateway falla en la app de Xfinity, la app le ofrece al cliente cambiar este XB7 sin costo.',
 vg:'Está sacando lo que puede',vf:'Un poco bajo',vb:'Muy por debajo',vt:(m,e)=>m+' de unos '+e+' esperados.',vfx:' Acércate al gateway y repite la prueba.',vbx:' Revisa que esté en 5 o 6 GHz, acércate y repite la prueba. Si sigue lento, prueba por cable en el gateway.',bad:'Escribe el número de descarga, como 640.',
 note:(p,g,d,r,l,m)=>'Prueba de velocidad: plan de '+p+', '+g+', '+d+'. Esperado ~'+r+' ('+l+').'+(m?' Probado: '+m+' de descarga.':''),nl:['velocidad del plan','el gateway es el límite','el equipo es el límite'],
 cq:d=>'Tu '+d+' puede sacar unos',cqw:'Esta conexión por cable puede sacar unos',cp:'Tu plan',cg:'El Wi-Fi de tu gateway',cgw:'Tu gateway',cd:'Tu equipo',
 cm:['Puede usar toda la velocidad que pagas.','Tu gateway es lo que limita la velocidad ahora.','Es lo más rápido que da este equipo. El resto de tu internet puede ir más rápido.'],
 cqt:d=>'Tu '+d+' acaba de sacar',cqtw:'Esta conexión por cable acaba de sacar',cok:e=>'Esperamos unos '+e+' aquí, así que está sacando lo que debe.',clow:e=>'Esperamos unos '+e+' aquí, así que estamos revisando por qué.',
 cn:['¿Quieres más velocidad?','Qué ayudaría','¿Quieres más velocidad?'],ct:['El siguiente paso sería un plan más rápido.','Con un gateway más nuevo, este equipo iría más rápido.','Un equipo más nuevo'],ctw:' con Wi-Fi 6E o 7, o conectarlo por cable donde se pueda.',ctb:'Un equipo y un gateway más nuevos, los dos, o conectarlo por cable donde se pueda.',ctd:'Un equipo más nuevo, o conectarlo por cable donde se pueda.',ctp:'Los dos lados necesitan un puerto de red más rápido.',c4:'Como referencia, una película en 4K usa unos 25 Mbps.',
 os:{w11:'Windows 11',w10:'Windows 10',cmd:'Comando'},
 st:{w11:[['win11-1','Haz clic en <b>Inicio</b>.'],['win11-2','Abre <b>Configuración</b> (Settings).'],['win11-3','Haz clic en <b>Red e Internet</b> (Network &amp; internet).'],['win11-4','Haz clic en <b>Wi-Fi</b>.'],['win11-5','Haz clic en <b>Propiedades de [nombre de la red]</b>.'],['win11-6','Baja hasta <b>Descripción</b> (Description). Esa es la tarjeta: búscala aquí.']],
  w10:[['dm-1','Haz clic en <b>Buscar</b> y escribe <b>administrador de dispositivos</b> (device manager).'],['dm-2','Abre el <b>Administrador de dispositivos</b> (Device Manager).'],['dm-3','Haz clic en la flecha junto a <b>Adaptadores de red</b> (Network adapters).'],['dm-4','Busca la línea que dice <b>Wi-Fi</b> o <b>Wireless</b>. Esa es la tarjeta: búscala aquí, como <b>AX211</b>.']],
  cmd:[['cmd-1','Haz clic en <b>Buscar</b> y escribe <b>cmd</b>.'],['cmd-2','Abre <b>Símbolo del sistema</b> (Command Prompt).'],['cmd-3','Escribe <code>netsh wlan show interfaces</code> y presiona Enter.'],['cmd-4','Lee <b>Descripción</b> (Description). Esa es la tarjeta: búscala aquí.']]}
}};
const open=new Set();let s={lang:/^es/.test(navigator.language||'')?'es':'en',plan:1000,gw:'XB7',dev:'p:11',meas:'',rec:[]},kind='all',os='w11',cl='';
try{Object.assign(s,JSON.parse(localStorage.getItem('speed-check')||'{}'),{meas:''})}catch(e){}
if(!Array.isArray(s.rec))s.rec=[];
let ready=0,guest=false,run=null,live=0,err='';
{const u=new URLSearchParams(location.search);if(u.get('d')){guest=true;s.plan=+u.get('p');s.gw=u.get('g');s.dev=u.get('d');if(TX[u.get('l')])s.lang=u.get('l')}
 // opened from Field tools: same language, same light or dark (unless picked here before), and a way back
 else if(u.get('from')==='tools'){if(TX[u.get('l')])s.lang=u.get('l');if(!s.mode&&/^(dark|light)$/.test(u.get('m')))s.mode=u.get('m');$('back').hidden=false}}
if(!PLANS.includes(s.plan))s.plan=1000;if(!GW[s.gw])s.gw='XB7';
const T=()=>TX[s.lang],save=()=>{if(guest)return;try{localStorage.setItem('speed-check',JSON.stringify({lang:s.lang,plan:s.plan,gw:s.gw,dev:s.dev,rec:s.rec,mode:s.mode}))}catch(e){}};
const fmt=v=>v>=1000?Math.round(v/100)/10+' Gbps':Math.round(v)+' Mbps';

// a device id is p:# phone, l:# laptop card, m:# MacBook, g:# Wi-Fi type, e:# wired port (positions in devices.js, as the lesson stores them)
function dev(id,l=s.lang){const t=id[0],i=id.slice(2),X=TX[l];
 if(t==='p'&&PH[i])return{id,k:'phone',n:PH[i][1],grp:PH[i][0],g:PH[i][2],cap:0,note:''};
 if(t==='l'&&LP[i])return{id,k:'lap',n:LP[i][l==='es'?1:0],g:LP[i][2],cap:LP[i][3],note:LP[i][4]};
 if(t==='m'&&MAC[i])return{id,k:'mac',n:MAC[i][0],grp:'MacBook',g:MAC[i][1],cap:MAC[i][2],note:''};
 if(t==='g'&&GEN[i])return{id,k:'other',n:GN[i],sub:X.wn[i]||'',g:+i,cap:0,note:''};
 if(t==='e'&&i in WIRED)return{id,k:'other',n:X.wn[i],sub:X.cable,w:i,note:''};return null}
if(!dev(s.dev))s.dev='p:11';

// fastest any device on the lists gets on each gateway's Wi-Fi
const WMAX=Object.fromEntries(GWS.map(g=>{const e=GW[g][1],own=[...LP.map(x=>[x[2],x[3]]),...MAC.map(x=>[x[1],x[2]]),...PH.map(x=>[x[2],0])].filter(x=>x[0]===e).map(x=>x[1]||GEN[e]);return[g,Math.max(GEN[e],...own)]}));
// same math as lesson 4.7: the slowest of the plan, the gateway and the device's own connection
function calc(plan,gw,d){const G=GW[gw],half=v=>d.note==='x1'?v*.5:d.note==='usb2'?Math.min(v,325):v;let v,own,down=false;
 if(d.w)v=own=d.w==='emg'?Math.min(G[0],9400):WIRED[d.w];
 else{const eff=Math.min(d.g,G[1]);down=d.g>G[1];own=half(d.cap||GEN[d.g]);v=half(d.cap?(down?(eff>=6.5?1300:GEN[eff]):d.cap):GEN[eff])}
 const gwWifi=down&&own>v,parts=[plan,gwWifi?Math.min(G[0],v):G[0],gwWifi?own:v];let lim=0;parts.forEach((p,i)=>{if(p<parts[lim])lim=i});
 // on Wi-Fi, show what the gateway's Wi-Fi really gives one device, not its total capacity (10 Gbps on an XB10). Display only, the answer doesn't change
 const res=Math.min(plan,G[0],v);if(!d.w&&!gwWifi&&lim!==1)parts[1]=Math.max(v,Math.min(G[0],WMAX[gw]));
 return{res,parts,lim,down,gwWifi,own}}
function why(c,d,l=s.lang){const X=TX[l];if(c.lim===0)return[X.full,X.xPlan];
 if(c.lim===1)return[X.hg,c.gwWifi?X.xGwW(fmt(Math.min(c.own,s.plan))):X.xGw];
 return d.w?[X.hp,X[d.w]||'']:[X.hd,d.note==='x1'?X.x1:d.note==='usb2'?X.usb2:c.down?X.xDown:d.note==='w160'?X.w160:X.xWifi(GN[d.g])]}

const ICON={phone:'<rect x="7" y="2.5" width="10" height="19" rx="2.2"/><path d="M11 18.5h2"/>',lap:'<rect x="4.5" y="5" width="15" height="10.5" rx="1.6"/><path d="M2.5 19h19"/>',other:'<path d="M2.5 9.5a14 14 0 0 1 19 0M5.8 13a9 9 0 0 1 12.4 0M9 16.4a4.4 4.4 0 0 1 6 0M12 19.8h.01"/>',wire:'<rect x="4" y="4" width="16" height="16" rx="2.5"/><path d="M8 16v-5h2V8.500h4V11h2v5"/>'};ICON.mac=ICON.lap;
const R=96,CX=120,CY=120,LEN=2*Math.PI*R*240/360,pt=a=>[CX+R*Math.cos(a*Math.PI/180),CY+R*Math.sin(a*Math.PI/180)].map(n=>n.toFixed(2)).join(' ');
for(const p of['trk','fill'])$(p).setAttribute('d',`M${pt(150)}A${R} ${R} 0 1 1 ${pt(30)}`);$('fill').setAttribute('stroke-dasharray',LEN+' 999');
{let h='<defs><linearGradient id="rg"><stop stop-color="#8fb0ff" stop-opacity="0"/><stop offset=".35" stop-color="#8fb0ff" stop-opacity=".5"/><stop offset=".85" stop-color="#ff9a5c" stop-opacity=".7"/><stop offset="1" stop-color="#ff9a5c" stop-opacity=".2"/></linearGradient></defs><g fill="none" stroke="url(#rg)" vector-effect="non-scaling-stroke">';
 for(let i=0;i<20;i++){const v=i/19*2-1;let d='';for(let x=0;x<=600;x+=20){const u=x/600;d+=(x?'L':'M')+x+' '+(330-u*60+44*Math.sin(u*5.2+.9)+18*Math.sin(u*9+.6)+v*46*Math.sin(u*4.1+.1)).toFixed(1)}h+='<path d="'+d+'"/>'}$('rib').innerHTML=h+'</g>'}

let shown=0,raf=0;
function roll(to,of=T().of(fmt(s.plan))){cancelAnimationFrame(raf);const from=shown,t0=performance.now(),put=v=>{shown=v;const g=to>=1000;$('big').textContent=g?(Math.round(v/100)/10).toFixed(to%1000?1:0):Math.round(v);$('unit').innerHTML='<b>'+(g?'Gbps':'Mbps')+'</b>'+of};
 if(!from||matchMedia('(prefers-reduced-motion:reduce)').matches||document.hidden)return put(to);
 const f=t=>{const k=Math.min(1,(t-t0)/420);put(from+(to-from)*(1-(1-k)**3));if(k<1)raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)}
const meas=()=>{const n=parseFloat(String(s.meas).replace(',','.'));return isFinite(n)&&n>0?n:0};
const chips=(el,a,cur,on)=>{if(el.children.length!==a.length)el.innerHTML=a.map(()=>'<button type="button"></button>').join('');a.forEach(([k,n],i)=>{const b=el.children[i];b.textContent=n;b.setAttribute('aria-pressed',k===cur);b.onclick=()=>on(k)})};

function paint(){if(ready)paint3();const X=T(),d=dev(s.dev),c=calc(s.plan,s.gw,d),[h,w]=why(c,d);root.lang=s.lang;$('back').href=s.lang==='es'?'../training-es.html?tools':'../training.html?tools&lang=en';$('back').setAttribute('aria-label',X.back);$('back').title=X.back;
 document.querySelectorAll('[data-t]').forEach(e=>{e.textContent=X[e.dataset.t]});document.querySelectorAll('[data-l]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===s.lang));
 document.querySelectorAll('.test-b').forEach(b=>{b.textContent=run?X.stop:X.run});$('fill').closest('.hero').classList.toggle('run',!!run);
 const m=run?0:meas(),k=m?(m/c.res>=.8?0:m/c.res>=.5?1:2):-1,big=run?live:m||c.res;if(run&&!live){cancelAnimationFrame(raf);shown=0;$('big').textContent='…';$('unit').textContent=X.testing}else roll(big,run?X.testing:undefined);const f=Math.min(1,big/s.plan);$('fill').setAttribute('stroke-dashoffset',LEN*(1-f));$('fill').setAttribute('stroke',m?['#3ddc97','#f3b34c','#ff8a5c'][k]:!run&&c.lim?'#ff8a45':run?'#fff':'#8fb0ff');$('dial').setAttribute('aria-label',(m?X.tested+' '+fmt(m):'~'+fmt(c.res))+' '+X.of(fmt(s.plan)));
 $('head').textContent=run?X.testing:m?[X.vg,X.vf,X.vb][k]:h;$('why').textContent=run?X.tl:m&&k?['',X.vfx,X.vbx][k].trim():m?h+'.':w;$('meas').disabled=!!run;
 const names=[X.plan,s.gw+(d.w?' · '+X.port:' · '+GN[GW[s.gw][1]]),d.n],mx=Math.max(s.plan,Math.min(2500,Math.max(...c.parts)));
 $('bars').innerHTML=names.map((n,i)=>`<div class="bar${i===c.lim&&i?' lim':''}"><span>${esc(n)}</span><b>${fmt(c.parts[i])}</b><i style="--w:${Math.min(100,c.parts[i]/mx*100)}%"></i></div>`).join('');
 $('dev').innerHTML=`<svg class="i" viewBox="0 0 24 24">${d.w?ICON.wire:ICON[d.k]}</svg><span><b>${esc(d.n)}</b><small>${esc(d.w?X.cable:d.k==='other'?d.sub||'Wi-Fi':GN[d.g])}</small></span><em>${X.change}</em>`;
 chips($('plan'),PLANS.map(p=>[p,p>=1000?p/1000+'G':String(p)]),s.plan,k=>{s.plan=k;paint()});chips($('gw'),GWS.map(g=>[g,g]),s.gw,k=>{s.gw=k;paint()});
 $('swap').hidden=!(s.gw==='XB7'&&s.plan>=2000);$('swap').textContent=X.sw;$('meas').placeholder=X.ph;$('meas').setAttribute('aria-label',X.ph);
 const v=$('ver');v.hidden=run||!s.meas&&!err;$('mk').toggleAttribute('hidden',!m);$('tst').hidden=!m&&!err||!!run;
 if(m){v.className='ver '+['ok','mid','lo'][k];$('tst').innerHTML='<span><b>'+X.exp+' '+fmt(c.res)+'</b></span><button type="button" id="clr">'+X.clr+'</button>';$('clr').onclick=()=>{s.meas='';$('meas').value='';paint()};v.innerHTML='<b>'+[X.vg,X.vf,X.vb][k]+'</b>'+X.vt(fmt(m),fmt(c.res))+['',X.vfx,X.vbx][k];$('mk').style.transformOrigin=CX+'px '+CY+'px';$('mk').style.transform=`rotate(${150+240*Math.min(1,c.res/s.plan)}deg)`}else{v.className='ver';v.textContent=err?X[err]:X.bad;$('tst').textContent=err?X[err]:''}
 if($('cust').open)tab==='find'?customer3():customer();if(!$('qr').hidden)qr();save()}

function stop(){if(run)run();run=null;live=0}
function test(){if(run){stop();paint();return}err='';s.meas='';$('meas').value='';live=0;if(!navigator.onLine){err='off';paint();return}
 const fin=f=>{run=null;live=0;f();paint()};run=SCtest({live:v=>{live=v;paint()},done:v=>fin(()=>{s.meas=String(v<10?Math.round(v*10)/10:Math.round(v));$('meas').value=s.meas}),fail:()=>fin(()=>{err=navigator.onLine?'tfail':'off'})});
 if(!$('cust').open)scrollTo({top:0,behavior:'smooth'});paint()}
const HOME='https://itg-metrics.github.io/team-metrics/speed-check/';
const link=()=>HOME+'?'+new URLSearchParams({p:s.plan,g:s.gw,d:s.dev,l:s.lang});
function qr(){const q=SCqr(link());$('qrs').setAttribute('viewBox',`-4 -4 ${q.n+8} ${q.n+8}`);$('qrs').innerHTML=`<rect x="-4" y="-4" width="${q.n+8}" height="${q.n+8}" fill="#fff"/><path d="${q.d}" fill="#000"/>`}
const IDS={phone:PHO.map(i=>'p:'+i),mac:MAC.map((_,i)=>'m:'+i),lap:LPG.flatMap(g=>g[1]).map(i=>'l:'+i),other:['g:7','g:6.5','g:6','g:5','g:4','e:emg','e:e1','e:e100']};
function rows(){const X=T(),q=$('q').value.trim().toLowerCase().split(/\s+/).filter(Boolean);$('q').placeholder=X.find;$('q').setAttribute('aria-label',X.find);
 chips($('kinds'),Object.entries(X.kinds),kind,k=>{kind=k;rows();$('list').scrollTop=0});
 const row=id=>{const d=dev(id),c=calc(1e5,s.gw,d);return`<button type="button" class="r" data-id="${id}"${id===s.dev?' aria-current="true"':''}><b>${esc(d.n)}</b><small>${esc(d.w?X.cable:d.k==='other'?d.sub:GN[d.g])}</small><em>~${fmt(c.res)}</em></button>`};
 const hit=id=>{const d=dev(id),t=((d.grp||'')+' '+d.n+' '+(d.sub||'')+' '+(d.g?GN[d.g]:'')).toLowerCase(),z=t.replace(/[\s-]/g,'');return q.every(w=>t.includes(w)||z.includes(w.replace(/-/g,'')))};
 let h='',sec=(n,ids,fix)=>{ids=ids.filter(hit);if(!ids.length)return;const o=fix||q.length||open.has(n);h+=fix||q.length?'<h3>'+esc(n)+'</h3>'+ids.map(row).join(''):`<div class="g"><button type="button" class="gh" data-g="${esc(n)}" aria-expanded="${!!o}"><b>${esc(n)}</b><small>${ids.length}</small><svg class="i" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg></button>${o?ids.map(row).join(''):''}</div>`};
 const on=k=>kind==='all'||kind===k,rec=s.rec.filter(i=>dev(i));if(kind==='all'&&!q.length&&rec.length)sec(X.recent,rec,1);
 if(kind==='lap'||kind==='all'&&q.length)h+=kind==='lap'&&!q.length?`<button type="button" class="btn howb" id="howb">${X.how}</button>`:'';
 if(on('phone'))[...new Set(PH.map(p=>p[0]))].forEach(g=>sec(g,IDS.phone.filter(i=>dev(i).grp===g)));if(on('mac'))sec(X.mac,IDS.mac,kind==='mac');
 if(on('lap'))LPG.forEach(([g,a])=>sec(g==='USB'?X.usb:s.lang==='es'?X.lapg[0].toUpperCase()+X.lapg.slice(1)+' '+g:g+' '+X.lapg,a.map(i=>'l:'+i)));
 if(on('other')){sec(X.wifi,IDS.other.slice(0,5));sec(X.wired,IDS.other.slice(5))}
 $('list').innerHTML=h||`<p class="none">${X.none}</p>`;const b=$('howb');if(b)b.onclick=()=>{steps();$('how').showModal()}}
function steps(){const X=T();chips($('os'),Object.entries(X.os),os,k=>{os=k;steps();$('steps').scrollTop=0});$('steps').innerHTML=X.st[os].map(([im,t],i)=>`<figure><figcaption><b>${i+1}</b><span>${t}</span></figcaption>${im?`<img src="img/${im}.webp" alt="" loading="lazy">`:''}</figure>`).join('')}
function customer(){const X=TX[cl],d=dev(s.dev,cl),c=calc(s.plan,s.gw,d),m=run?0:meas(),[v,u]=fmt(m||c.res).split(' '),mx=Math.max(s.plan,Math.min(2500,Math.max(...c.parts))),nm=d.k==='other'&&!d.w?(cl==='es'?'equipo con ':'device with ')+d.n:d.k==='lap'?'laptop':d.n.replace(/ \((?!foldable).*\)$/,'');
 document.querySelectorAll('[data-cl]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.cl===cl));
 const low=m&&m/c.res<.8,help=c.lim===2?(d.w?X.ctp:c.parts[1]<=c.res*1.02&&GW[s.gw][1]<7?X.ctb:d.g>=6.5?X.ctd:X.ct[2]+X.ctw):X.ct[c.lim];
 $('cb').lang=cl;$('cb').innerHTML=`<div><p class="q">${run?X.testing:esc(m?(d.w?X.cqtw:X.cqt(nm)):d.w?X.cqw:X.cq(nm))}</p><p class="a">${run?(live?fmt(live).split(' ')[0]+'<small>'+fmt(live).split(' ')[1]+'</small>':'…'):v+'<small>'+u+'</small>'}</p></div><p class="m">${run?X.tl+'.':(m?(low?X.clow:X.cok)(fmt(c.res))+' ':'')+(low?'':X.cm[c.lim])}</p>${run?`<div class="pr"></div>`:`${err?`<p class="m">${X[err]}</p>`:''}<button type="button" class="btn${m?'':' go'}" id="ct">${m?X.cagain:X.crun}</button>${m?'':`<p class="n">${X.cnote}</p>`}`}<div class="cv">${[X.cp,d.w?X.cgw:X.cg,X.cd].map((n,i)=>`<div${i===c.lim&&i?' class="lim"':''}><span>${n}</span><b>${fmt(c.parts[i])}</b><i style="--w:${Math.min(100,c.parts[i]/mx*100)}%"></i></div>`).join('')}</div>${low||run?'':`<p class="nx"><b>${X.cn[c.lim]}</b>${help} ${X.c4}</p>`}`;const b=$('ct');if(b)b.onclick=test}

const isDark=()=>root.dataset.theme?root.dataset.theme==='dark':matchMedia('(prefers-color-scheme:dark)').matches,mark=()=>root.toggleAttribute('data-dk',isDark());
if(s.mode)root.dataset.theme=s.mode;mark();const mo=new MutationObserver(mark);mo.observe(root,{attributes:true,attributeFilter:['data-theme']});matchMedia('(prefers-color-scheme:dark)').addEventListener('change',mark);
$('mode').onclick=()=>{s.mode=isDark()?'light':'dark';root.dataset.theme=s.mode;save()};
document.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{s.lang=b.dataset.l;paint()});
document.querySelectorAll('[data-cl]').forEach(b=>b.onclick=()=>{cl=b.dataset.cl;tab==='find'?customer3():customer()});
document.querySelectorAll('.show').forEach(b=>b.onclick=()=>{cl=s.lang;customer();$('cust').showModal()});
document.querySelectorAll('dialog').forEach(g=>{g.addEventListener('click',e=>{if(e.target===g||e.target.closest('[data-close]'))g.close()})});
$('dev').onclick=()=>{$('q').value='';kind='all';open.clear();rows();$('dlg').showModal();$('list').scrollTop=0;if(matchMedia('(pointer:fine)').matches)$('q').focus();else $('dlg').querySelector('[data-close]').focus()};
$('cust').addEventListener('close',()=>{if(run){stop();paint()}});
$('q').oninput=()=>{if(kind!=='all')kind='all';rows();$('list').scrollTop=0};
$('list').onclick=e=>{const g=e.target.closest('.gh');if(g){const n=g.dataset.g,L=$('list'),top=g.getBoundingClientRect().top;open.has(n)?open.delete(n):open.add(n);rows();const b=[...L.querySelectorAll('.gh')].find(x=>x.dataset.g===n);L.scrollTop+=b.parentNode.getBoundingClientRect().top-Math.max(top,L.getBoundingClientRect().top);b.focus({preventScroll:true});return}const r=e.target.closest('.r');if(!r)return;s.dev=r.dataset.id;s.rec=[s.dev,...s.rec.filter(i=>i!==s.dev)].slice(0,4);s.meas='';$('meas').value='';err='';stop();$('dlg').close();if(t3.n!==null||t3.r!==null){t3.n=t3.r=null;save3()}paint()};
document.querySelectorAll('.test-b').forEach(b=>b.onclick=test);
$('meas').oninput=()=>{err='';s.meas=$('meas').value.trim();paint()};
$('qrb').onclick=()=>{const o=$('qr').hidden;$('qr').hidden=!o;$('qrb').setAttribute('aria-expanded',o);if(o)qr()};
$('shr').onclick=async()=>{const u=link(),b=$('shr');if(navigator.share){try{await navigator.share({title:'Speed Check',url:u})}catch(e){}return}try{await navigator.clipboard.writeText(u);b.textContent=T().shd}catch(e){b.textContent=T().nocopy}setTimeout(()=>{b.textContent=T().shr},1600)};
$('copy').onclick=async()=>{const X=T(),d=dev(s.dev),c=calc(s.plan,s.gw,d),m=meas(),l=$('copy').querySelector('span');let ok=true;try{await navigator.clipboard.writeText(X.note(fmt(s.plan),s.gw,d.n+(d.g&&d.k!=='other'?' ('+GN[d.g]+')':''),fmt(c.res),X.nl[c.lim],m?fmt(m):''))}catch(e){ok=false}l.textContent=ok?X.copied:X.nocopy;setTimeout(()=>{l.textContent=T().copy},1600)};
window.__sc={calc,dev,IDS,PLANS,GWS};
const hot=window.claude?.hot;hot?.snapshot(()=>({plan:s.plan,gw:s.gw,dev:s.dev,meas:s.meas,lang:s.lang}));
const boot=d=>{if(d&&d.dev&&dev(d.dev))Object.assign(s,d);$('meas').value=s.meas||'';paint()};
/* ---- Find the problem (Dec 23): the three speed tests of lesson 4.6, one step at a time. Same pass marks as the lesson: wired 80%, next to the gateway 70%, room half of that. ---- */
Object.assign(TX.en,{tabD:'Device',tabF:'Find the problem',sEdit:'Change',sDone:'Done',st3:['Wired','By the gateway','In the room'],
 h3:['Start at the gateway, wired','Now Wi-Fi, next to the gateway','Now the room with the problem'],p3:['This shows whether the line and the plan are good.','Stand a few feet away, nothing in between. This shows what the gateway’s Wi-Fi can do.','Same phone or laptop, where they use it. This shows the coverage.'],
 port:'Testing with',ports:{xm:['XM2-M','Orange port, 2.5G'],x1:['XM2','Yellow port, 1G'],'1g':['Laptop','1G port'],mg:['Laptop','2.5G port or faster']},want:'Good is at least',sameD:d=>'Tests the phone or laptop you’re holding. Set to '+d+'.',notIt:'Not this one?',needD:'Pick the Wi-Fi device you’re testing with.',pickD:'Pick the device',t3:['Test this laptop','Test here','Test in this room'],typ:'Or type a result',typW:'Download result',use:'Save',skip:'Can’t test wired',room:'Which room? (optional)',good:'Good',low:'Low',skd:'Skipped',redo:'Redo',any:['Test the Wi-Fi anyway','Test the room anyway'],over:'Start over',dow:'Do the wired test',res:'Results',
 v:{w:['The problem is before the Wi-Fi','Wired is slow too. Check the PHT, the plan speed and the gateway, then the port and cable you tested with. If the PHT fails, it’s RF: test at the tap and work in.'],
  n:['The gateway’s Wi-Fi is the problem','The line is good, but it’s slow right next to the gateway. Check the phone is on 5 or 6 GHz, restart the gateway, move it out in the open, and test again. If it stays low, look at the gateway.'],
  ns:['Slow right next to the gateway','It could be the line or the gateway’s Wi-Fi. The wired test tells you which one.'],
  r:['The problem is coverage','It’s good next to the gateway and drops in the room. Move the gateway higher and more central, or add a pod about halfway.'],
  ok:['Everything checks out','The line, the gateway and the room are all good. If they still say it’s slow, check the device itself.'],
  oks:['The Wi-Fi is good in both spots','The wired test was skipped, so the line wasn’t checked on its own.']},
 vr:n=>'The problem is coverage in the '+n,
 cq3:'Here’s what we found',cl3:['The line into your home','Wi-Fi next to the gateway','Wi-Fi in the room'],clr3:n=>'Wi-Fi in the '+n,cs:['Good','Slower than it should be','Not tested'],
 cv3:{w:'The slowdown is before the Wi-Fi, so that’s where we’re working next.',n:'Your internet line is good. The slowdown is the Wi-Fi coming from the gateway.',ns:'The Wi-Fi is slow next to the gateway, so we’re checking the line next.',r:'Your internet and gateway are working well. The Wi-Fi just gets weak by the time it reaches this room.',ok:'Your internet and Wi-Fi are working the way they should.',oks:'The Wi-Fi is working the way it should in both spots.'},
 ch3:{r:['What would help','Moving the gateway higher and closer to the middle of the home, or adding a Wi-Fi pod about halfway to this room.'],n:['What would help','Keeping the gateway out in the open, away from cabinets, TVs and metal.']},
 n3:(p,g,a)=>'Speed tests: '+p+' plan, '+g+'. '+a,ns3:['Wired','Wi-Fi next to gateway','Wi-Fi in room'],nw:w=>' (want '+w+'+)',nf:'Finding: ',nv:{w:'slow before the Wi-Fi',n:'gateway Wi-Fi',ns:'slow next to the gateway, wired not tested',r:'coverage',ok:'all good',oks:'Wi-Fi good, wired not tested'}});
Object.assign(TX.es,{tabD:'Equipo',tabF:'Encontrar la falla',sEdit:'Cambiar',sDone:'Listo',st3:['Por cable','Junto al gateway','En el cuarto'],
 h3:['Empieza en el gateway, por cable','Ahora Wi-Fi, junto al gateway','Ahora el cuarto con el problema'],p3:['Esto muestra si la línea y el plan están bien.','Párate a unos pies, sin nada en medio. Esto muestra lo que da el Wi-Fi del gateway.','El mismo teléfono o laptop, donde lo usan. Esto muestra la cobertura.'],
 port:'Probando con',ports:{xm:['XM2-M','Puerto naranja, 2.5G'],x1:['XM2','Puerto amarillo, 1G'],'1g':['Laptop','Puerto de 1G'],mg:['Laptop','Puerto de 2.5G o más']},want:'Está bien si saca al menos',sameD:d=>'Prueba el teléfono o laptop que tienes en la mano. Escogido: '+d+'.',notIt:'¿No es este?',needD:'Escoge el equipo Wi-Fi con el que pruebas.',pickD:'Escoger el equipo',t3:['Probar esta laptop','Probar aquí','Probar en este cuarto'],typ:'O escríbelo',typW:'Descarga',use:'Guardar',skip:'No puedo probar por cable',room:'¿Qué cuarto? (opcional)',good:'Bien',low:'Bajo',skd:'Sin probar',redo:'Repetir',any:['Probar el Wi-Fi de todos modos','Probar el cuarto de todos modos'],over:'Empezar de nuevo',dow:'Hacer la prueba por cable',res:'Resultados',
 v:{w:['La falla está antes del Wi-Fi','Por cable también sale lento. Revisa el PHT, la velocidad del plan y el gateway, y luego el puerto y el cable de la prueba. Si el PHT falla, es RF: prueba en el tap y trabaja hacia adentro.'],
  n:['La falla es el Wi-Fi del gateway','La línea está bien, pero sale lento junto al gateway. Revisa que el teléfono esté en 5 o 6 GHz, reinicia el gateway, ponlo en un lugar abierto y prueba otra vez. Si sigue bajo, revisa el gateway.'],
  ns:['Lento junto al gateway','Puede ser la línea o el Wi-Fi del gateway. La prueba por cable te dice cuál.'],
  r:['La falla es la cobertura','Sale bien junto al gateway y baja en el cuarto. Pon el gateway más alto y más al centro, o agrega un pod más o menos a la mitad.'],
  ok:['Todo está bien','La línea, el gateway y el cuarto salen bien. Si todavía dicen que está lento, revisa el equipo.'],
  oks:['El Wi-Fi está bien en los dos lugares','Se saltó la prueba por cable, así que la línea no se revisó sola.']},
 vr:n=>'La falla es la cobertura: '+n,
 cq3:'Esto fue lo que encontramos',cl3:['La línea que llega a tu casa','Wi-Fi junto al gateway','Wi-Fi en el cuarto'],clr3:n=>'Wi-Fi: '+n,cs:['Bien','Más lento de lo que debe','Sin probar'],
 cv3:{w:'La lentitud está antes del Wi-Fi, así que ahí seguimos trabajando.',n:'Tu línea de internet está bien. La lentitud es el Wi-Fi que sale del gateway.',ns:'El Wi-Fi sale lento junto al gateway, así que ahora revisamos la línea.',r:'Tu internet y tu gateway funcionan bien. El Wi-Fi llega débil a este cuarto.',ok:'Tu internet y tu Wi-Fi funcionan como deben.',oks:'El Wi-Fi funciona como debe en los dos lugares.'},
 ch3:{r:['Qué ayudaría','Poner el gateway más alto y más al centro de la casa, o agregar un pod de Wi-Fi más o menos a la mitad del camino a este cuarto.'],n:['Qué ayudaría','Dejar el gateway en un lugar abierto, lejos de gabinetes, TVs y metal.']},
 n3:(p,g,a)=>'Pruebas de velocidad: plan de '+p+', '+g+'. '+a,ns3:['Por cable','Wi-Fi junto al gateway','Wi-Fi en el cuarto'],nw:w=>' (se quieren '+w+'+)',nf:'Resultado: ',nv:{w:'lento antes del Wi-Fi',n:'Wi-Fi del gateway',ns:'lento junto al gateway, sin probar por cable',r:'cobertura',ok:'todo bien',oks:'Wi-Fi bien, sin probar por cable'}});
const KEY3='speed-check-tests',NEW3=()=>({w:null,n:null,r:null,port:'xm',room:'',go:0,at:0}),K3=['w','n','r'],mouse=matchMedia('(pointer:fine)').matches;
let t3=NEW3(),tab='dev',edit=null,run3=null,live3=0,err3='';
// kept for 3 hours, so closing the app between rooms loses nothing and tomorrow starts clean
try{const o=JSON.parse(localStorage.getItem(KEY3)||'null');if(o&&Date.now()-o.at<108e5)Object.assign(t3,o)}catch(e){}
ready=1;
const save3=()=>{t3.at=Date.now();try{localStorage.setItem(KEY3,JSON.stringify(t3))}catch(e){}};
function marks(){const d=dev(s.dev),G=GW[s.gw][0],w=Math.min(s.plan,t3.port==='1g'||t3.port==='x1'?940:t3.port==='xm'?Math.min(G,2350):Math.min(G,9400))*.8,n=d.w?Math.min(s.plan*.6,600):calc(s.plan,s.gw,d).res*.7;
 return{w,n,r:Math.max((typeof t3.n==='number'?t3.n:0)*.5,1)}}
const isN=v=>typeof v==='number',state=(k,M=marks())=>isN(t3[k])?(t3[k]>=M[k]?'ok':'lo'):t3[k]==='skip'?'skip':'';
// what the results say so far, and which test is next (null when finished)
function find(){const M=marks(),a=state('w',M),b=state('n',M),c=state('r',M);let v='',next=!a?'w':!b?'n':!c?'r':null;
 if(!a);else if(a==='lo'){v='w';if(t3.go<1)next=null}else if(!b);else if(b==='lo'){v=a==='skip'?'ns':'n';if(t3.go<2)next=null}else if(c==='lo')v='r';else if(c==='ok')v=a==='skip'?'oks':'ok';
 return{v,next,M}}
const room=()=>t3.room.trim();
function put3(k,v){t3[k]=v;err3='';save3();paint()}
function stop3(){if(run3)run3();run3=null;live3=0}
function test3(k){if(run3){stop3();paint();return}err3='';live3=0;if(!navigator.onLine){err3='off';paint();return}
 const fin=f=>{run3=null;live3=0;f();paint()};run3=SCtest({live:v=>{live3=v;const e=$('lv');if(e)e.textContent=fmt(v)},done:v=>fin(()=>{t3[k]=v<10?Math.round(v*10)/10:Math.round(v);save3()}),fail:()=>fin(()=>{err3=navigator.onLine?'tfail':'off'})});paint()}
const NODE=['<rect x="5" y="4" width="14" height="16" rx="2.5"/><path d="M9.500 16v-4.500h1.500V9.500h2v2h1.500V16"/>','<rect x="8" y="9" width="8" height="12" rx="2"/><path d="M8.500 6a5 5 0 0 1 7 0M6 3.300a8.600 8.600 0 0 1 12 0"/>','<path d="M4 11.500 12 4l8 7.500M6.500 10v10h11V10M10.500 20v-5h3v5"/>'],MARK={ok:'<path d="m5 12.500 4.500 4.500L19 7.500"/>',lo:'<path d="M12 6v7.500M12 18h.01"/>',skip:'<path d="M7 12h10"/>'};
function setTab(k,link){if(k===tab)return;if(run){stop()}stop3();tab=k;root.toggleAttribute('data-find',k==='find');if(!link){const u=new URL(location.href);k==='find'?u.searchParams.set('tests',''):u.searchParams.delete('tests');history.replaceState(null,'',u.pathname+u.search.replace('tests=','tests'));scrollTo(0,0)}paint()}
function paint3(){const X=T(),d=dev(s.dev),{v,next,M}=find(),done=v&&!next;
 document.querySelectorAll('[data-tab]').forEach(b=>{b.setAttribute('aria-pressed',b.dataset.tab===tab)});
 $('sum').innerHTML='<span><b>'+fmt(s.plan)+' · '+s.gw+'</b><small>'+esc(d.n)+'</small></span><em>'+(edit?X.sDone:X.sEdit)+'</em>';$('sum').setAttribute('aria-expanded',!!edit);root.toggleAttribute('data-edit',!!edit);
 $('path').innerHTML=K3.map((k,i)=>{const z=state(k,M);return`<li class="${z}${k===next?' on':''}"><i><svg class="i" viewBox="0 0 24 24">${z?MARK[z]:NODE[i]}</svg></i><b>${X.st3[i]}</b><span>${isN(t3[k])?fmt(t3[k]):z==='skip'?X.skd:''}</span></li>`}).join('');
 const i=K3.indexOf(next),V=v?X.v[v]:null;$('h3h').textContent=run3?X.testing:V&&(!next||!t3.go)||done?(v==='r'&&room()?X.vr(room()):V[0]):X.h3[i];$('h3p').textContent=run3?X.tl:done?V[1]:X.p3[i];$('hf').className='hero hf f3 '+(done?(v==='ok'||v==='oks'?'good':'bad'):'');
 const box=$('step'),key=[next,s.lang,s.plan,s.gw,s.dev,t3.port,!!run3,err3,v,t3.go,t3.w,t3.n,t3.r].join();if(box.dataset.key!==key){box.dataset.key=key;let h='';
  if(next){const wired=next==='w',can=!wired&&!d.w||wired&&mouse;h=`<div class="card3"><p class="goal">${X.want} <b>${fmt(M[next])}</b></p>`;
   if(wired&&!run3)h+=`<div><span class="lab">${X.port}</span><div class="ports">${Object.entries(X.ports).map(([k,p])=>`<button type="button" data-port="${k}" aria-pressed="${k===t3.port}"><b>${p[0]}</b><small>${p[1]}</small></button>`).join('')}</div></div>`;
   if(!wired&&d.w)h+=`<p>${X.needD}</p><button type="button" class="btn go" id="pd">${X.pickD}</button>`;
   else{if(!wired&&!run3)h+=`<p class="fine">${esc(X.sameD(d.n))} <button type="button" class="ln" id="pd">${X.notIt}</button></p>`;
    if(next==='r'&&!run3)h+=`<label class="inp"><input id="room" maxlength="30" autocomplete="off" placeholder="${X.room}" aria-label="${X.room}" value="${esc(t3.room)}"></label>`;
    if(run3)h+=`<p class="lv" id="lv">…</p><div class="pr"></div>`;
    if(can)h+=`<button type="button" class="btn${run3?'':' go'}" id="t3b">${run3?X.stop:X.t3[i]}</button>`;
    if(!run3)h+=(err3?`<p class="ver lo"><b>${X[err3]}</b></p>`:'')+`<form class="inp" id="tf"><input id="ty" inputmode="decimal" autocomplete="off" maxlength="7" placeholder="${can?X.typ:X.typW}" aria-label="${X.typW}"><span>Mbps</span><button type="submit">${X.use}</button></form>`+(wired?`<button type="button" class="ln" id="sk">${X.skip}</button>`:'')}
   h+='</div>'}
  else if(v){h+=(v==='w'||v==='n'||v==='ns')&&t3[v==='w'?'n':'r']===null?`<button type="button" class="btn" id="any">${X.any[v==='w'?0:1]}</button>`:'';h=(v==='ns'?`<button type="button" class="btn go" id="dow">${X.dow}</button>`:'')+h}
  box.innerHTML=h;
  const on=(id,f)=>{const e=$(id);if(e)e.onclick=f};box.querySelectorAll('[data-port]').forEach(b=>b.onclick=()=>{t3.port=b.dataset.port;save3();paint()});
  on('pd',()=>$('dev').onclick());on('t3b',()=>test3(next));on('sk',()=>put3('w','skip'));on('any',()=>{t3.go=v==='w'?1:2;save3();paint()});on('dow',()=>{t3.go=0;put3('w',null)});
  if($('room'))$('room').oninput=e=>{t3.room=e.target.value;save3()};
  if($('tf'))$('tf').onsubmit=e=>{e.preventDefault();const n=parseFloat($('ty').value.replace(',','.'));if(isFinite(n)&&n>0)put3(next,n);else{$('ty').value='';$('ty').placeholder=X.bad;$('ty').focus()}}}
 const any=K3.some(k=>t3[k]!==null);$('list3').hidden=!any||!!run3;$('list3').innerHTML=any?`<h3>${X.res}</h3>`+K3.map((k,j)=>{const z=state(k,M);if(!z)return'';return`<div class="r3 ${z}"><span><b>${k==='r'&&room()?esc(room()[0].toUpperCase()+room().slice(1)):X.st3[j]}</b><small>${z==='skip'?X.skd:X.want+' '+fmt(M[k])}</small></span><strong>${z==='skip'?'–':fmt(t3[k])}</strong><em>${z==='ok'?X.good:z==='lo'?X.low:''}</em><button type="button" data-re="${k}" aria-label="${X.redo}: ${X.st3[j]}"><svg class="i" viewBox="0 0 24 24"><path d="M5.500 8.500A8 8 0 1 1 4 13M5 4v5h5"/></svg></button></div>`}).join(''):'';
 $('list3').querySelectorAll('[data-re]').forEach(b=>b.onclick=()=>{const k=b.dataset.re;t3.go=k==='w'?0:k==='n'?Math.min(t3.go,1):t3.go;if(k==='r'&&state('n')==='lo')t3.go=2;put3(k,null);scrollTo({top:0,behavior:'smooth'})});
 $('end3').hidden=!done||!!run3;$('ov3').hidden=!any||!!run3}
function note3(){const X=T(),d=dev(s.dev),{v,M}=find();return X.n3(fmt(s.plan),s.gw,K3.map((k,i)=>{const z=state(k,M);if(!z)return'';const w=i===0?' ('+X.ports[t3.port].join(', ')+')':i===1?' ('+d.n+')':room()?' ('+room()+')':'';return X.ns3[i]+w+': '+(z==='skip'?X.skd.toLowerCase():fmt(t3[k])+', '+(z==='ok'?X.good:X.low+X.nw(fmt(M[k]))).replace(/^./,c=>c.toLowerCase()))+'. '}).join('')+(v?X.nf+X.nv[v]+'.':''))}
function customer3(){const X=TX[cl],{v,M}=find(),help=X.ch3[v];document.querySelectorAll('[data-cl]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.cl===cl));$('cb').lang=cl;
 $('cb').innerHTML=`<div><p class="q">${X.cq3}</p><p class="m" style="font-size:24px;font-weight:600;letter-spacing:-.03em;line-height:1.25;margin-top:8px">${X.cv3[v]||''}</p></div><ul class="c3">${K3.map((k,i)=>{const z=state(k,M);return`<li class="${z||'skip'}"><i><svg class="i" viewBox="0 0 24 24">${MARK[z||'skip']}</svg></i><span><b>${i===2&&room()?esc(X.clr3(room())):X.cl3[i]}</b><small>${X.cs[z==='ok'?0:z==='lo'?1:2]}</small></span><strong>${isN(t3[k])?fmt(t3[k]):''}</strong></li>`}).join('')}</ul>${help?`<p class="nx"><b>${help[0]}</b>${help[1]}</p>`:''}`}
$('hf').insertAdjacentHTML('afterbegin','<svg class="rib" viewBox="0 0 600 500" preserveAspectRatio="none" aria-hidden="true">'+$('rib').innerHTML+'</svg>');
document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>setTab(b.dataset.tab));
$('sum').onclick=()=>{edit=!edit;paint()};
$('sh3').onclick=()=>{cl=s.lang;customer3();$('cust').showModal()};
$('ov3').onclick=()=>{const p=t3.port;t3=NEW3();t3.port=p;err3='';save3();paint();scrollTo({top:0,behavior:'smooth'})};
$('cp3').onclick=async()=>{const l=$('cp3').querySelector('span');let ok=true;try{await navigator.clipboard.writeText(note3())}catch(e){ok=false}l.textContent=ok?T().copied:T().nocopy;setTimeout(()=>{l.textContent=T().copy},1600)};
window.__sc3={find,marks,note3,get t(){return t3}};
if(!guest&&new URLSearchParams(location.search).has('tests')){edit=!s.rec.length&&!t3.w;setTab('find',1)}

paint();if(guest){cl=s.lang;customer();$('cust').showModal();$('ct').focus({focusVisible:false});history.replaceState(null,'',location.pathname)}else if(hot?.ready)hot.ready(boot);
}
