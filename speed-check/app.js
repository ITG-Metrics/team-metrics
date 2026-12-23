{
const $=i=>document.getElementById(i),root=document.documentElement,esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const PLANS=[300,500,1000,1200,2000],GWS=Object.keys(GW),WIRED={e100:94,e1:940,emg:0};
const TX={en:{
 back:'Back to Field tools',device:'Device',plan:'Plan',gateway:'Gateway',change:'Change',show:'Show the customer',testh:'Speed test',run:'Test this phone',stop:'Stop',testn:'Tests the device you’re holding, so pick that device first. Use the customer’s Wi-Fi: a fast line can use up to 700 MB.',qr:'Test their phone',qrt:'Have the customer scan this with their camera. It opens Speed Check on their phone with this plan, gateway and device, ready to test.',ph:'Or type a download result',testing:'Testing…',tl:'Measuring the download',tfail:'The test couldn’t finish. Check the connection and try again, or use Speedtest.net.',off:'No connection. Get on Wi-Fi and try again.',tested:'Tested',exp:'Expected about',clr:'Clear test',crun:'Test my speed',cagain:'Test again',cnote:'Stay on Wi-Fi, close to your gateway. Takes about 10 seconds.',copy:'Copy for job notes',copied:'Copied',nocopy:'Couldn’t copy',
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
 back:'Volver a Herramientas de campo',device:'Equipo',plan:'Plan',gateway:'Gateway',change:'Cambiar',show:'Mostrar al cliente',testh:'Prueba de velocidad',run:'Probar este equipo',stop:'Parar',testn:'Prueba el equipo que tienes en la mano, así que escógelo primero. Usa el Wi-Fi del cliente: en una línea rápida puede gastar hasta 700 MB.',qr:'Probar el suyo',qrt:'Pídele al cliente que lo escanee con la cámara. Abre Speed Check en su teléfono con este plan, gateway y equipo, listo para probar.',ph:'O escribe el resultado de descarga',testing:'Probando…',tl:'Midiendo la descarga',tfail:'La prueba no pudo terminar. Revisa la conexión e inténtalo otra vez, o usa Speedtest.net.',off:'No hay conexión. Conéctate al Wi-Fi e inténtalo otra vez.',tested:'Probado',exp:'Se esperan unos',clr:'Borrar prueba',crun:'Probar mi velocidad',cagain:'Probar otra vez',cnote:'Quédate en el Wi-Fi, cerca de tu gateway. Toma unos 10 segundos.',copy:'Copiar para las notas',copied:'Copiado',nocopy:'No se pudo copiar',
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
let guest=false,run=null,live=0,err='';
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

function paint(){const X=T(),d=dev(s.dev),c=calc(s.plan,s.gw,d),[h,w]=why(c,d);root.lang=s.lang;$('back').href=s.lang==='es'?'../training-es.html?tools':'../training.html?tools&lang=en';$('back').setAttribute('aria-label',X.back);$('back').title=X.back;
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
 if($('cust').open)customer();if(!$('qr').hidden)qr();save()}

function stop(){if(run)run();run=null;live=0}
function test(){if(run){stop();paint();return}err='';s.meas='';$('meas').value='';live=0;if(!navigator.onLine){err='off';paint();return}
 const fin=f=>{run=null;live=0;f();paint()};run=SCtest({live:v=>{live=v;paint()},done:v=>fin(()=>{s.meas=String(v<10?Math.round(v*10)/10:Math.round(v));$('meas').value=s.meas}),fail:()=>fin(()=>{err=navigator.onLine?'tfail':'off'})});
 if(!$('cust').open)scrollTo({top:0,behavior:'smooth'});paint()}
const HOME='https://itg-metrics.github.io/team-metrics/speed-check/';
function qr(){const q=SCqr(HOME+'?'+new URLSearchParams({p:s.plan,g:s.gw,d:s.dev,l:s.lang}));$('qrs').setAttribute('viewBox',`-4 -4 ${q.n+8} ${q.n+8}`);$('qrs').innerHTML=`<rect x="-4" y="-4" width="${q.n+8}" height="${q.n+8}" fill="#fff"/><path d="${q.d}" fill="#000"/>`}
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
document.querySelectorAll('[data-cl]').forEach(b=>b.onclick=()=>{cl=b.dataset.cl;customer()});
document.querySelectorAll('.show').forEach(b=>b.onclick=()=>{cl=s.lang;customer();$('cust').showModal()});
document.querySelectorAll('dialog').forEach(g=>{g.addEventListener('click',e=>{if(e.target===g||e.target.closest('[data-close]'))g.close()})});
$('dev').onclick=()=>{$('q').value='';kind='all';open.clear();rows();$('dlg').showModal();$('list').scrollTop=0;if(matchMedia('(pointer:fine)').matches)$('q').focus();else $('dlg').querySelector('[data-close]').focus()};
$('cust').addEventListener('close',()=>{if(run){stop();paint()}});
$('q').oninput=()=>{if(kind!=='all')kind='all';rows();$('list').scrollTop=0};
$('list').onclick=e=>{const g=e.target.closest('.gh');if(g){const n=g.dataset.g,L=$('list'),top=g.getBoundingClientRect().top;open.has(n)?open.delete(n):open.add(n);rows();const b=[...L.querySelectorAll('.gh')].find(x=>x.dataset.g===n);L.scrollTop+=b.parentNode.getBoundingClientRect().top-Math.max(top,L.getBoundingClientRect().top);b.focus({preventScroll:true});return}const r=e.target.closest('.r');if(!r)return;s.dev=r.dataset.id;s.rec=[s.dev,...s.rec.filter(i=>i!==s.dev)].slice(0,4);s.meas='';$('meas').value='';err='';stop();$('dlg').close();paint()};
document.querySelectorAll('.test-b').forEach(b=>b.onclick=test);
$('meas').oninput=()=>{err='';s.meas=$('meas').value.trim();paint()};
$('qrb').onclick=()=>{const o=$('qr').hidden;$('qr').hidden=!o;$('qrb').setAttribute('aria-expanded',o);if(o)qr()};
$('copy').onclick=async()=>{const X=T(),d=dev(s.dev),c=calc(s.plan,s.gw,d),m=meas(),l=$('copy').querySelector('span');let ok=true;try{await navigator.clipboard.writeText(X.note(fmt(s.plan),s.gw,d.n+(d.g&&d.k!=='other'?' ('+GN[d.g]+')':''),fmt(c.res),X.nl[c.lim],m?fmt(m):''))}catch(e){ok=false}l.textContent=ok?X.copied:X.nocopy;setTimeout(()=>{l.textContent=T().copy},1600)};
window.__sc={calc,dev,IDS,PLANS,GWS};
const hot=window.claude?.hot;hot?.snapshot(()=>({plan:s.plan,gw:s.gw,dev:s.dev,meas:s.meas,lang:s.lang}));
const boot=d=>{if(d&&d.dev&&dev(d.dev))Object.assign(s,d);$('meas').value=s.meas||'';paint()};
paint();if(guest){cl=s.lang;customer();$('cust').showModal();$('ct').focus({focusVisible:false});history.replaceState(null,'',location.pathname)}else if(hot?.ready)hot.ready(boot);
}
