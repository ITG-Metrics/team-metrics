/* Everything the RF course page adds on top of its lessons. Loaded in <head> by training.html and training-es.html, after course.css.
   One look since Dec 22, 2026: the older looks, their switches and the phone trial are gone (they are in git before commit "One look"). */
(function(){
var ES=(document.documentElement.lang||'').slice(0,2)==='es',PHONE=innerWidth<620,L=function(en,es){return ES?es:en};
if(PHONE)window.RFW=430;
var $=function(i){return document.getElementById(i)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
function h(tag,cls,html){var e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function get(k,d){try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}}
function put(k,o){try{localStorage.setItem(k,JSON.stringify(o))}catch(e){}}
var calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
function to(e){if(e)window.scrollTo({top:e.getBoundingClientRect().top+scrollY-(PHONE||innerWidth<1000?110:90),behavior:calm?'auto':'smooth'})}

/* ---------- structure: meter lessons join the group they belong to; existing numbers don't change ---------- */
var ADD={1:['xm-jobs','xm-docsis'],2:['xm-drop'],3:['xm-spectrum','lab-xm2','ck-3'],6:['xm-maint','adv-ofdma']};
/* Section 0 in Dillon's order (Dec 24): the phone, then the meter; ladder and safety closes it */
var FIRST=['start','uniform','maps','xm-setup','tools','stock','equip','score','xm-home','ladder'];
var LAST=['skills','quiz','lab-call','lab-xmfull'];
var COUNT=['xm-setup','xm-home','xm-docsis','xm-drop','xm-spectrum','xm-jobs'];
/* Dec 22 (Dillon): section 4's checkpoint and the break-the-drop sandbox are out to cut repetition (sandbox deleted for good Dec 30).
   Skills practice (was the virtual trouble call) sits after the final quiz: the whole library of calls, optional, nothing graded. The skills test uses the same library and asks for five.
   The checkpoints in sections 1 and 2 are out too (Dillon, Dec 22 evening): too early, techs haven't learned enough by then. */
/* 'Jobs, uploads & the dashboard' sits right before the first lesson that uses the meter: you pick the job before you scan (Dillon, Dec 22) */
var CK=['ck-3'];
var NEW={
 'ck-3':['🚐',L('Checkpoint: read the meter','Prueba práctica: lee el medidor'),L('Let the scan tell you where to look. Solve two calls. Each step tells you what to do next.','Deja que el escaneo te diga dónde buscar. Resuelve dos llamadas. Cada paso te dice qué hacer después.')],
 skills:['🏅',L('Skills test','Examen práctico'),L('Five trouble calls picked from a library of 53. You need an average of 80. Then take the final quiz.','Cinco llamadas escogidas de una biblioteca de 53. Necesitas un promedio de 80. Después haz el examen final.')],
 'lab-call':['🚐',L('Skills practice','Práctica de llamadas'),L('The full library behind the skills test: 53 calls in houses and apartments, each with its own layout and equipment. It’s optional and your scores don’t count. Calls you haven’t solved yet come up first.','La biblioteca completa del examen práctico: 53 llamadas en casas y apartamentos, cada una con su propio cableado y equipo. Es opcional y tus notas no cuentan. Primero salen las que no has resuelto.')],
 'lab-xm2':['📱',L('XM2 practice meter','Medidor XM2 de práctica'),L('Nine short tasks on a simulated meter. It shows you what to tap next. Finish all nine to complete this lesson and open the final exam.','Nueve tareas cortas en un medidor simulado. Te va mostrando qué tocar. Termina las nueve para completar esta lección y abrir el examen final.')],
 /* every tool of the XM app, optional, never counts (Dillon, Dec 29). Page: xm-full.html + xm-full.js */
 'lab-xmfull':['📱',L('Full XM simulator','Simulador XM completo'),L('Every tool in the XM app on a made-up house. Pick a problem and see how it looks on each screen, or let it surprise you. It’s optional and nothing is graded.','Todas las herramientas de la app XM en una casa inventada. Escoge un problema y mira cómo se ve en cada pantalla, o deja que te sorprenda. Es opcional y nada se califica.')]};
/* lessons built here that have a voiceover: length and script card (recordings are voice/<id>.mp4 and voice/es/<id>.mp4, listed in VOA in the page) */
var TALK={skills:[L('~1:45','~1:55'),L('<p>This is your skills test. You get five trouble calls, picked at random. Some are houses and some are apartments. Your job on each one is to find what’s wrong, fix it, and prove it’s fixed.</p><p>Start with what the customer says at the top. It’s a hint, not the answer. Then look at the picture. The numbered spots, from the tap to the outlet, are the places you can hook up your meter. Tap one, and you’ll see the signal arriving there, the ingress coming from the house side, and what passes or fails.</p><p>Work it like a real job. Find the last spot where it’s good and the first spot where it’s bad. The problem is between those two. If it’s already bad at the tap port, it’s plant. If everything passes all the way to the outlet, it’s not RF.</p><p>At the splitter, you can unhook and cap the other legs. If the ingress goes away, it was coming from one of those legs.</p><p>When you know, go to <b>Make the call</b>. Pick where the problem is, then pick what it is. If you fixed something, don’t close the job yet. Hook up again and prove the line is clean. Some calls have a second problem hiding behind the first one.</p><p>Finding the right spot is worth the most points. You also earn points for the right cause, for testing both sides of the problem, for the rescan. If you guess and replace something that wasn’t bad, it costs you.</p><p>After each call you’ll see your score and what you missed. You need an average of eighty over all five. Do all five in one sitting, because if you leave the page, the test starts over. If you don’t pass, read the notes and take it again as many times as you need. Once you pass, you’re ready for the final quiz.</p>','<p>Este es tu examen práctico. Te tocan cinco llamadas, escogidas al azar. Unas son casas y otras son apartamentos. En cada una, tu trabajo es encontrar qué está mal, arreglarlo y demostrar que quedó arreglado.</p><p>Empieza por lo que dice el cliente, arriba. Es una pista, no la respuesta. Después mira el dibujo. Los puntos con número, desde el tap hasta la salida, son los lugares donde puedes conectar el medidor. Toca uno y vas a ver la señal que llega ahí, el ingress que viene del lado de la casa, y qué pasa o qué falla.</p><p>Hazlo como en un trabajo de verdad. Encuentra el último punto donde está bien y el primero donde está mal. El problema está entre esos dos. Si ya está mal en el puerto del tap, es planta. Si todo pasa hasta la salida, no es RF.</p><p>En el splitter puedes desconectar y terminar las otras patas. Si el ingress se va, venía de una de esas patas.</p><p>Cuando ya sepas, ve a <b>Toma la decisión</b>. Escoge dónde está el problema, y después escoge qué es. Si arreglaste algo, no cierres el trabajo todavía. Conéctate otra vez y demuestra que la línea quedó limpia. Algunas llamadas tienen un segundo problema escondido detrás del primero.</p><p>Encontrar el lugar correcto es lo que más puntos vale. También ganas puntos por la causa correcta, por probar los dos lados del problema, por escanear después del arreglo. Si adivinas y cambias algo que no estaba malo, te cuesta puntos.</p><p>Después de cada llamada vas a ver tu puntaje y lo que se te pasó. Necesitas un promedio de ochenta entre las cinco. Haz las cinco de una vez, porque si sales de la página, el examen empieza de nuevo. Si no pasas, lee las notas y hazlo otra vez, las veces que necesites. Cuando pases, ya estás listo para el examen final.</p>')]};
var SRC=function(id){return id==='lab-xmfull'?'xm-full.html?in=1&v=4'+(ES?'&lang=es':''):id==='lab-xm2'?'xm2-practice.html?in=1&v=13'+(ES?'&lang=es':''):(ES?'trouble-call-es.html':'trouble-call.html')+'?in=1&v=28'+(id==='lab-call'?'':'&set='+id)};

/* ---------- the customer problem that opens each module ---------- */
var HOOK={
 uniform:['“Who is that at my door?”','“¿Quién está en mi puerta?”'],
 ladder:['The tap is 18 feet up, out on the strand. How do you get there safely?','El tap está a 18 pies, en el strand. ¿Cómo subes sin peligro?'],
 maps:['It’s your first morning. Is everything you need on your phone?','Es tu primera mañana. ¿Tienes todo lo que necesitas en el teléfono?'],
 tools:['The fitting keeps pulling off, and your compression tool is at home.','El conector se sale y dejaste la herramienta de compresión en casa.'],
 stock:['It’s 4 p.m., the drop is bad, and you’re out of ground blocks.','Son las 4 p. m., el drop está malo y no te quedan ground blocks.'],
 score:['The customer was happy, but the job still counted against you. Why?','El cliente quedó contento, pero el trabajo igual contó en tu contra. ¿Por qué?'],
 basics:['“My whole street is out.” Where would you start looking?','“Toda mi calle está sin servicio.” ¿Por dónde empezarías?'],
 decibel:['The tap reads +12, the modem reads −9. Where did 21 dB go?','El tap marca +12 y el módem −9. ¿A dónde se fueron 21 dB?'],
 'rx-tx':['“I can watch movies fine, but nobody can hear me on calls.”','“Veo películas sin problema, pero nadie me oye en las llamadas.”'],
 talk:['“The modem light just keeps blinking.” What is it trying to do?','“La luz del módem no deja de parpadear.” ¿Qué está tratando de hacer?'],
 quality:['The level is perfect and the picture still breaks up. How?','El nivel está perfecto y la imagen igual se corta. ¿Cómo?'],
 equip:['“I pay for the fast plan.” Can the gateway on the shelf even do it?','“Pago el plan rápido.” ¿Y el gateway que tiene puede con eso?'],
 drop:['The last three repeats on this street were all bad fittings.','Las últimas tres repeticiones en esta calle fueron conectores malos.'],
 bond:['QC failed the job over one wire. Which one?','QC reprobó el trabajo por un solo cable. ¿Cuál?'],
 qcx:['Same job, two photos. One passes QC and one doesn’t.','El mismo trabajo, dos fotos. Una pasa QC y la otra no.'],
 ug:['The buried drop is dead and the customer needs service today.','El drop enterrado está muerto y el cliente necesita servicio hoy.'],
 mdu:['Forty lines in the lockbox, and none of them say 204.','Cuarenta líneas en el lockbox y ninguna dice 204.'],
 moca:['“The bedroom TV says it can’t connect, but the internet is fine.”','“La TV del cuarto dice que no puede conectar, pero el internet está bien.”'],
 windows:['The modem is online and the PHT still fails. Which number is out?','El módem está en línea y el PHT igual falla. ¿Qué número está fuera?'],
 tap:['TX is 52. Is that a problem? It depends on the tap.','El TX está en 52. ¿Es un problema? Depende del tap.'],
 scan:['The scan slopes downhill. Is that normal loss, or a bad drop?','El escaneo baja hacia la derecha. ¿Es pérdida normal o un drop malo?'],
 split:['Your ingress scan stops at 42 MHz. What did it miss?','Tu escaneo de ingress llega solo a 42 MHz. ¿Qué se perdió?'],
 iscan:['Every level passes, and the job still comes back in a week.','Todos los niveles pasan y el trabajo igual regresa en una semana.'],
 pht:['The PHT is a wall of numbers and one red line. Start where?','El PHT es una pared de números y una línea roja. ¿Por dónde empiezas?'],
 impairments:['Six scans, and only one is healthy. Can you name the other five?','Seis escaneos y solo uno está bien. ¿Sabes qué tienen los otros cinco?'],
 localize:['It’s bad at the modem. Is it yours, or is it an RTM?','Está mal en el módem. ¿Es tuyo o es un RTM?'],
 pixel:['“Channel 7 keeps freezing. The rest are fine.”','“El canal 7 se congela. Los demás están bien.”'],
 upstream:['“My calls cut out, but the speed test is great.”','“Mis llamadas se cortan, pero la prueba de velocidad sale muy bien.”'],
 fdx:['The scan looks wrong below 684 MHz. Or is it an FDX node?','El escaneo se ve mal por debajo de 684 MHz. ¿O es un nodo FDX?'],
 wifi:['“The internet is slow in the back bedroom.”','“El internet está lento en el cuarto de atrás.”'],
 wifical:['“I pay for a gig and my phone gets 400.”','“Pago un giga y mi teléfono recibe 400.”'],
 calls:['Eight calls make up most of your week. Know them cold.','Ocho llamadas son casi toda tu semana. Domínalas.'],
 realscans:['Real jobs from our own area. What would you have done?','Trabajos reales de nuestra área. ¿Qué habrías hecho tú?'],
 leave:['You fixed it. What keeps it from coming back in 30 days?','Ya lo arreglaste. ¿Qué evita que regrese en 30 días?']};

/* topic lesson -> the meter screen that goes with it */
var METER={maps:'xm-home',talk:'xm-docsis',quality:'xm-docsis',windows:'xm-docsis',pixel:'xm-docsis',upstream:'xm-docsis',drop:'xm-drop',scan:'xm-spectrum',impairments:'xm-spectrum',pht:'xm-spectrum',fdx:'xm-spectrum',localize:'xm-drop',leave:'xm-jobs'};

/* long pages in parts: number of cards in each part, and its name */
var PARTS={
 maps:[[2,L('VPN','VPN')],[4,L('XM and the plant map','XM y el mapa de planta')],[9,'Tech 360']],
 pht:[[2,L('How to read it','Cómo leerlo')],[3,L('Cases 1–3','Casos 1–3')],[9,L('Flux, WAN Score, overrides','Flux, WAN Score, excepciones')]],
 windows:[[3,L('RX, TX and MER','RX, TX y MER')],[9,L('OFDM and too hot','OFDM y nivel alto')]],
 wifi:[[5,L('Test it','Pruébalo')],[9,L('Fix it','Arréglalo')]],
 'xm-spectrum':[[6,L('Spectrum and channel scan','Espectro y channel scan')],[9,L('OFDM and OFDMA','OFDM y OFDMA')]],
 equip:[[2,L('Plans and gateways','Planes y gateways')],[9,L('Lights, TV, pods and TSC','Luces, TV, pods y TSC')]],
 moca:[[4,L('How it works','Cómo funciona')],[9,L('Fix it','Arréglalo')]],
 ladder:[[2,L('Look up, 4 to 1','Mira arriba, 4 por 1')],[3,L('Pole and strand','Poste y strand')],[9,L('Truck and street','Camioneta y calle')]]};

var V=window.RFV2={es:ES,phone:PHONE,blurbs:{},icons:{}};
Object.keys(NEW).forEach(function(id){V.blurbs[id]=NEW[id][2];V.icons[id]=NEW[id][0]+' '});

/* Only in Field tools since Dec 24 (Dillon): the common calls and the close-out list. The sections stay in the page because the tools are built from them. */
var TOOLONLY={calls:'calls',leave:'close',wifical:'adapter','xm-settings':'settings'}/* merged into another lesson the same day; old links still land somewhere useful */,MOVED={'xm-ingress':'iscan','xm-ofdm':'xm-spectrum','xm-speed':'wifi'},TM=/[?&]tools\b/.test(location.search);
function toTool(){var mv=MOVED[(location.hash||'').slice(1)];if(mv){location.replace('#'+mv);return}var k=TOOLONLY[(location.hash||'').slice(1)];if(k&&!TM)location.replace((ES?'training-es.html?tools':'training.html?tools&lang=en')+'#t-'+k)}
/* More room (Dillon, Dec 25: 5.1 and 5.3 are small inside Homerun). Expand: the practice pages fill the screen in the same tab (html.big; real full screen where the browser
   allows it, the whole course window on iPhones). Hide modules: the list on the left, remembered on this device (html.nonav). Look: the end of course.css. */
function room(){var H=document.documentElement,labs=$$('section.mod').filter(function(s){return s.querySelector('.v2f,iframe[src],iframe[data-src]')&&s.querySelector('.labl')}),nudge=function(){dispatchEvent(new Event('resize'))},
  IC={big:'<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',nav:'<rect x="3" y="4" width="18" height="16" rx="2.500"/><path d="M9 4v16"/>'},svg=function(k){return '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+IC[k]+'</svg>'};
 var on=false,where=0,real=false;
 function paint(){labs.forEach(function(s){var b=s.querySelector('.xp');b.innerHTML=on?svg('x')+'<span>'+L('Close','Cerrar')+'</span>':svg('big')+'<span>'+L('Expand','Ampliar')+'</span>';b.title=on?L('Back to the lesson (Esc)','Volver a la lección (Esc)'):L('Fill the whole screen','Usar toda la pantalla')})}
 function set(v){if(v===on)return;on=v;if(v)where=scrollY;H.classList.toggle('big',v);paint();scrollTo(0,v?0:where);nudge();setTimeout(nudge,250)}
 function open(){set(true);var f=H.requestFullscreen||H.webkitRequestFullscreen;if(f)try{var p=f.call(H,{navigationUI:'hide'});if(p&&p.then)p.then(function(){real=true},function(){})}catch(e){}}
 function close(){var e=document.fullscreenElement||document.webkitFullscreenElement;real=false;if(e){var x=document.exitFullscreen||document.webkitExitFullscreen;try{var p=x.call(document);if(p&&p.catch)p.catch(function(){})}catch(q){}}set(false)}
 function esc(e){if(e.key==='Escape'&&on)close()}
 ['fullscreenchange','webkitfullscreenchange'].forEach(function(n){document.addEventListener(n,function(){if(document.fullscreenElement||document.webkitFullscreenElement)real=true;else if(on)close()})});
 addEventListener('keydown',esc);addEventListener('hashchange',function(){if(on)close()});
 labs.forEach(function(s){s.classList.add('lab');var l=s.querySelector('.labl'),f=s.querySelector('iframe'),h2=s.querySelector('.mhead h2');l.innerHTML='<b class="xt"></b><button type="button" class="xp"></button>';l.firstChild.textContent=h2?h2.textContent.replace(/^[^A-Za-zÀ-ÿ]+/,''):'';l.lastChild.addEventListener('click',function(){on?close():open()});
  f.addEventListener('load',function(){try{f.contentWindow.addEventListener('keydown',esc)}catch(e){}})});
 paint();
 var nb=h('button','navhide');nb.type='button';document.body.appendChild(nb);
 function nav(v,save){H.classList.toggle('nonav',v);nb.innerHTML=svg('nav');nb.setAttribute('aria-expanded',String(!v));nb.title=v?L('Show the modules','Mostrar los módulos'):L('Hide the modules','Ocultar los módulos');nb.setAttribute('aria-label',nb.title);if(save)try{localStorage.setItem('rf-nonav',v?'1':'')}catch(e){}nudge()}
 nb.addEventListener('click',function(){nav(!H.classList.contains('nonav'),true)});var was='';try{was=localStorage.getItem('rf-nonav')}catch(e){}nav(was==='1')}
V.setup=function(G,NOPROG){
 if(!TM){Object.keys(TOOLONLY).forEach(function(id){var s=$('m-'+id);if(s){s.className='tool-only';s.hidden=true;s.style.display='none'}});toTool();addEventListener('hashchange',toTool)}
 var by={};G.forEach(function(g){by[g.n]=g});
 Object.keys(ADD).forEach(function(n){if(by[n])by[n].ids=by[n].ids.concat(ADD[n])});by[0].ids=FIRST.slice();by[5].ids=LAST.slice();
 for(var i=G.length-1;i>=0;i--)if(G[i].n>8)G.splice(i,1);
 COUNT.concat(CK,['skills']).forEach(function(id){delete NOPROG[id]});['lab-call','lab-xmfull'].forEach(function(id){NOPROG[id]=1});delete NOPROG['lab-xm2'];/* counts and is required since Dec 25 (Dillon) */
 // someone who was already partway through keeps the exam rules they started with
 var p=get('rf-progress',{});if(!localStorage.getItem('rf-v2')){put('rf-v2',{legacy:Object.keys(p.done||{}).length>0?1:0})}
 V.legacy=!!get('rf-v2',{}).legacy;V.isNew=function(id){return COUNT.concat(CK,['skills']).indexOf(id)>=0};
 ['ck-4'].forEach(function(id){var s=$('m-'+id);if(s)s.remove()});
 // create what's missing, then put the sections in course order
 var pn=$('pnav');
 Object.keys(NEW).forEach(function(id){var s=$('m-'+id),n=NEW[id];if(!s){s=h('section','mod adv xmt');s.id='m-'+id;pn.parentNode.insertBefore(s,pn)}
  s.setAttribute('data-title',n[1]);s.innerHTML='<div class="mhead"><span class="tag"></span><h2>'+n[0]+' '+n[1]+'</h2><p>'+n[2]+'</p></div><p class="labl"><a href="'+SRC(id).replace('in=1&','')+'">'+L('Open it full screen','Abrir en pantalla completa')+'</a></p><iframe class="v2f" title="'+n[1]+'"></iframe><div class="card qc" hidden></div>'+(TALK[id]?'<button class="scriptbtn" data-script="s-'+id+'" style="margin-top:14px">'+L('🎙 Voiceover script','🎙 Guion de la narración')+'</button><div class="script" id="s-'+id+'"><span class="lbl">'+L('Module 0.0','Módulo 0.0')+' · '+TALK[id][0]+'</span>'+TALK[id][1]+'</div>':'')});
 G.forEach(function(g){g.ids.forEach(function(id){var s=$('m-'+id);if(s)pn.parentNode.insertBefore(s,pn)})});
 // customer problem and meter link in each lesson
 Object.keys(HOOK).forEach(function(id){var m=document.querySelector('#m-'+id+' .mhead h2');if(m)m.insertAdjacentHTML('beforebegin','<p class="v2-hook">'+HOOK[id][ES?1:0]+'</p>')});
 V.code={};G.forEach(function(g){g.ids.forEach(function(id,i){V.code[id]=g.n+'.'+(i+1)})});V.groups=G;V.np=NOPROG;
 Object.keys(V.code).forEach(function(id){var l=document.querySelector('#s-'+id+' .lbl');if(l)l.textContent=l.textContent.replace(/\d+\.\d+/,V.code[id])});
 Object.keys(METER).forEach(function(id){var s=$('m-'+id),x=METER[id],t=$('m-'+x);if(!s||!t)return;var a=h('a','v2-meter','<span aria-hidden="true">📱</span><span>'+L('See it on the meter','Míralo en el medidor')+'<b>'+V.code[x]+' '+esc(t.getAttribute('data-title'))+'</b></span>');a.href='#'+x;
  var sb=s.querySelector(':scope > .take:last-of-type')||s.querySelector(':scope > .scriptbtn');var tk=$$(':scope > .take',s).pop();if(tk)tk.after(a);else if(sb)s.insertBefore(a,sb);else s.appendChild(a)})};

/* ---------- quick checks: a wrong answer sends you back; done means all right ---------- */
var MISS=get('rf-miss',{});
V.answered=function(id,card,w,wrong){
 if(wrong){w.classList.add('missed');MISS[id]=(MISS[id]||0)+1;put('rf-miss',MISS);sync()}else w.classList.remove('missed');
 var qs=$$('.qc-q',card);if(qs.some(function(x){return!x.classList.contains('ans')}))return;
 var bad=qs.filter(function(x){return x.classList.contains('missed')}),bar=card.querySelector('.v2-again');if(bar)bar.remove();
 if(!bad.length){if(window.__rfDone)window.__rfDone(id);card.appendChild(h('p','v2-again ok',L('✓ All right. This lesson is done.','✓ Todo bien. Esta lección está completa.')));return}
 bar=h('div','v2-again',L('<b>'+(bad.length===1?'You missed one.':'You missed '+bad.length+'.')+'</b> Look it over, then try again to finish this lesson.','<b>'+(bad.length===1?'Fallaste una.':'Fallaste '+bad.length+'.')+'</b> Repásalo e inténtalo otra vez para completar la lección.'));
 var r=h('button','',L('↑ Back to the lesson','↑ Volver a la lección')),t=h('button','',L('Try again','Intentar otra vez'));r.type=t.type='button';
 r.onclick=function(){part(id,0);to($('m-'+id).querySelector('.v2-parts')||$('m-'+id).querySelector('.card'))};
 t.onclick=function(){bad.forEach(function(x){x.classList.remove('ans','missed');$$('button',x).forEach(function(b){b.classList.remove('right','wrong')});var y=x.querySelector('.qc-w');y.style.display='none';y.innerHTML='';var o=x.querySelector('.qc-o');$$('button',o).sort(function(){return Math.random()-.5}).forEach(function(b){o.appendChild(b)})});bar.remove();to(bad[0])};
 var d=h('div','v2-row');d.appendChild(r);d.appendChild(t);bar.appendChild(d);card.appendChild(bar)};

/* ---------- trouble calls report here ---------- */
var CALLS=get('rf-calls',{n:0,sum:0,spot:0,cause:0,proof:0,rescan:0,second:0,skill:0});
V.pass=function(id){if(window.__rfDone)window.__rfDone(id);try{dispatchEvent(new Event('rf-synced'))}catch(e){}};/* the event lets a locked exam page look again */
V.skill=function(avg){if(avg>(CALLS.skill||0)){CALLS.skill=avg;put('rf-calls',CALLS);sync()}};
V.call=function(c){CALLS.n++;CALLS.sum+=c.score;['spot','cause','proof','rescan','second'].forEach(function(k){if(c[k])CALLS[k]=(CALLS[k]||0)+1});put('rf-calls',CALLS);sync()};
/* results from a checkpoint or the skills test opened full screen (rf-lab-box, written by trouble-call.html), for the same person only */
function inbox(){var b=get('rf-lab-box',[]);if(!b.length||!window.__rfDone)return;var id='',rest=[];try{id=localStorage.getItem('rf-cand')||localStorage.getItem('rf-tech')||''}catch(e){}
 b.forEach(function(x){if(x[2]!==id)rest.push(x)});put('rf-lab-box',rest);b.forEach(function(x){if(x[2]===id&&/^(pass|skill|call)$/.test(x[0]))V[x[0]](x[1])})}
['load','pageshow','storage'].forEach(function(n){addEventListener(n,inbox)});
/* what they miss, next to their progress. Separate request on purpose: until the new Index rules are published the
   database refuses these two fields, and the normal progress save must not be affected. */
/* The place in 3.8 (nine tasks) and 3.9 (calls solved) follows the person, not the phone (Dillon, Jan 1). Kept inside `calls`, which the rules already allow:
   xm2 = one bit per task, ck3 = calls solved. Homerun's copy is joined with what's here before anything is sent, so an empty phone can't blank it. */
var ME=function(){try{return localStorage.getItem('rf-cand')||localStorage.getItem('rf-tech')||''}catch(e){return''}},XK=function(){return'rf-lab-xm2'+(ME()?'-'+ME():'')},CK3=function(){return'rf-ck3'+(ME()?'-'+ME():'')};
function bits(){var o=get(XK(),{})||{},b=0;for(var i=0;i<9;i++)if(o[i])b|=1<<i;return b}
V.keep=function(){sync()};
V.remote=function(f){var mp=function(k){return(((f[k]||{}).mapValue||{}).fields)||{}},c=mp('calls'),m=mp('miss'),num=function(k){var q=c[k]||{};return+(q.integerValue||q.doubleValue||0)},more=false;
 /* an admin cleared these scores in Homerun (rz = when): what this browser still has is older, so Homerun's copy replaces it instead of being joined */
 if(num('rz')>(CALLS.rz||0)){['n','spot','cause','proof','rescan','second','skill','rz'].forEach(function(k){CALLS[k]=num(k)});CALLS.sum=num('avg')*CALLS.n;put('rf-calls',CALLS)}else if((CALLS.rz||0)>num('rz'))more=true;
 if((CALLS.rz||0)===num('rz')&&num('n')>CALLS.n){var sk=Math.max(CALLS.skill||0,num('skill'));['n','spot','cause','proof','rescan','second'].forEach(function(k){CALLS[k]=num(k)});CALLS.sum=num('avg')*CALLS.n;CALLS.skill=sk;put('rf-calls',CALLS)}else if((CALLS.rz||0)===num('rz')&&num('skill')>(CALLS.skill||0)){CALLS.skill=num('skill');put('rf-calls',CALLS)}else if(CALLS.n>num('n')||(CALLS.skill||0)>num('skill'))more=true;
 Object.keys(m).forEach(function(k){var v=+(m[k].integerValue||0);if(v>(MISS[k]||0))MISS[k]=v});put('rf-miss',MISS);
 var b=bits(),r=num('xm2');if(r&~b){var o=get(XK(),{})||{};for(var i=0;i<9;i++)if(r&(1<<i))o[i]=1;put(XK(),o)}if(b&~r)more=true;
 var k3=get(CK3(),{})||{},r3=num('ck3');if(r3>(k3.ok||0)){k3.ok=r3;put(CK3(),k3)}else if((k3.ok||0)>r3)more=true;
 try{dispatchEvent(new Event('rf-kept'))}catch(e){}if(more)sync()};
var st=0,off=false;
function sync(){if(!V.sy||!V.sy.url||!V.sy.got||off)return;clearTimeout(st);st=setTimeout(function(){
 var m={},c={};Object.keys(MISS).slice(0,80).forEach(function(k){m[k]={integerValue:String(MISS[k])}});
 ['n','spot','cause','proof','rescan','second','skill'].forEach(function(k){c[k]={integerValue:String(CALLS[k]||0)}});c.rz={integerValue:String(CALLS.rz||0)};c.xm2={integerValue:String(bits())};c.ck3={integerValue:String((get(CK3(),{})||{}).ok||0)};c.avg={integerValue:String(CALLS.n?Math.round(CALLS.sum/CALLS.n):0)};
 fetch(V.sy.url+'&updateMask.fieldPaths=miss&updateMask.fieldPaths=calls',{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify({fields:{miss:{mapValue:{fields:m}},calls:{mapValue:{fields:c}}}})}).then(function(r){if(r.status===403)off=true}).catch(function(){})},2500)}

/* ---------- page parts ---------- */
var PT={};
function part(id,k,go){var p=PT[id];if(!p)return;p.at=k;p.kids.forEach(function(x){x[0].classList.toggle('v2-off',x[1]!==k)});$$('button',p.bar).forEach(function(b,i){b.setAttribute('aria-selected',i===k);b.classList.toggle('on',i===k)});steps();if(go)to(p.bar);dispatchEvent(new Event('resize'))}
function parts(){Object.keys(PARTS).forEach(function(id){var s=$('m-'+id);if(!s)return;var kids=$$(':scope > *',s).filter(function(e){return!/^(STYLE|SCRIPT)$/.test(e.tagName)&&!e.matches('.mhead,.vo,[class*=voice],[class*=vbar],.scriptbtn,.script,.rf-end,#eq-stock')}),cfg=PARTS[id],n=0,k=0,out=[];
 var first=kids.filter(function(e){return e.classList.contains('card')})[0];if(!first)return;
 kids.forEach(function(e){if(!(e.compareDocumentPosition(first)&2)&&e!==first&&!e.contains(first)){}});
 var seen=false;kids.forEach(function(e){if(e===first||e.querySelector('.card'))seen=true;if(!seen)return;var isC=e.classList.contains('card')&&!e.classList.contains('qc')||e.querySelector(':scope > .card');
  if(isC){if(n>=cfg[k][0]&&k<cfg.length-1){k++;n=0}n++}out.push([e,e.matches('.qc,.take,.v2-meter')&&k===cfg.length-1?cfg.length-1:k])});
 if(k<cfg.length-1)return;
 var bar=h('div','v2-parts');bar.setAttribute('role','tablist');cfg.forEach(function(c,i){var b=h('button','',(i+1)+'. '+esc(c[1]));b.type='button';b.setAttribute('role','tab');b.onclick=function(){part(id,i)};bar.appendChild(b)});
 s.insertBefore(bar,out[0][0]);
 PT[id]={bar:bar,kids:out,n:cfg.length,names:cfg.map(function(c){return c[1]}),at:0};part(id,0)})}

/* Next and Previous go through the parts of a lesson before they leave it: the buttons at the end of the page, the side
   arrows (they press those buttons) and the phone's bottom bar. A lesson's quick check is in its last part. */
var LBL=null,WAY=0;
function here(){return(location.hash||'').slice(1)}
/* in the Simple branch a lesson has no parts to step through (simple.js) */
function pt(id){return V.simple&&V.simple(id)?null:PT[id]}
V.steps=function(){if(LBL)steps()};
function steps(){var P=$('prev'),N=$('next'),p=pt(here());if(!LBL||!P||!N)return;
 var put1=function(b,s){b.textContent=s.replace(/\p{Extended_Pictographic}[\uFE0F\u200D]*\s*/gu,'')};
 put1(N,p&&p.at<p.n-1?L('Next part: ','Parte siguiente: ')+p.names[p.at+1]+' →':LBL[1]);
 put1(P,p&&p.at>0?'← '+L('Part ','Parte ')+p.at+': '+p.names[p.at-1]:LBL[0]);
 [['.fnav.pv',P],['.fnav.nx',N]].forEach(function(x){var b=document.querySelector(x[0]),f=b&&b.querySelector('.fl'),s=x[1].textContent.replace(/[←→]/g,'').trim();if(f){f.textContent=s;b.title=s}});
 var m=document.querySelector('.mbar .mb-mid small');if(m){m.textContent=(p?L('Part ','Parte ')+(p.at+1)+L(' of ',' de ')+p.n+' · ':'')+m.textContent.replace(/^Parte? \d+ (of|de) \d+ · /,'')}}
function stepping(){var P=$('prev'),N=$('next');if(!P||!N)return;
 document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('#next,#prev,.mb-nx,.mb-pv');if(!b)return;var d=b.matches('#next,.mb-nx')?1:-1,id=here(),p=pt(id);
  if(p&&p.at+d>=0&&p.at+d<p.n){e.preventDefault();e.stopImmediatePropagation();part(id,p.at+d,true);return}
  WAY=d;setTimeout(function(){WAY=0},400);},true);
 function arrive(){var id=here(),p=pt(id);LBL=[P.textContent,N.textContent];if(p&&WAY)part(id,WAY>0?0:p.n-1);else steps();WAY=0}
 addEventListener('hashchange',arrive);arrive();
 var u=window.__mbarUpd;if(u)window.__mbarUpd=function(){u();steps()}}

/* ---------- search ---------- */
var IX=null;
function index(){IX=[];V.groups.forEach(function(g){g.ids.forEach(function(id){var s=$('m-'+id);if(!s)return;var t=s.getAttribute('data-title'),lead=s.querySelector('.mhead p:not(.v2-hook)');IX.push({id:id,t:t,h:'',x:(lead?lead.textContent:''),el:null});
 $$('.card:not(.qc),.ch-hero,.ch-c',s).forEach(function(c){var hd=c.querySelector('h3,h4');if(!hd&&!c.textContent.trim())return;var y=c.cloneNode(true);$$('style,script,svg,button',y).forEach(function(z){z.remove()});$$('.ch-ed',y).forEach(function(z){z.remove()});$$('dt,dd,small,b,strong,p',y).forEach(function(z){z.append(' ')});IX.push({id:id,t:t,h:hd?hd.textContent.replace(/^\d+\s*·\s*/,''):'',x:y.textContent.replace(/\s+/g,' ').trim(),el:c})})})})}
var norm=function(s){return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')};
function find(q){if(!IX)index();var w=norm(q).split(/\s+/).filter(Boolean);if(!w.length)return[];
 return IX.map(function(r){var t=norm(r.t),a=norm(r.h),x=norm(r.x),sc=0;for(var i=0;i<w.length;i++){var re=new RegExp('(^|[^a-z0-9])'+w[i].replace(/[^a-z0-9]/g,'\\$&'));var p=re.test(t)?6:0,b=re.test(a)?8:0,c=re.test(x)?2:0;if(!p&&!b&&!c)return null;sc+=p+b+c+Math.min(3,(x.split(w[i]).length-1)*.4)}if(!r.el&&norm(r.t).indexOf(norm(q))>=0)sc+=6;if(r.id==='glossary')sc-=3;return{r:r,s:sc}}).filter(Boolean).sort(function(a,b){return b.s-a.s}).slice(0,14).map(function(z){return z.r})}
/* Straight answers at the top of the search. Same numbers as the cheat sheet (8.1): change both together.
   [words that find it, title, answer, detail, lesson]. A word matches whole; 3 letters or more also match the start. */
var ANS=[
 ['tx transmit transmision transmitir 54 25 subida upstream act actual power level nivel',L('TX (upstream transmit)','TX (transmisión de subida)'),'25 – 54 dBmV',L('Fails under 25 or over 54. Act TX has the same window. High is normal on a 23 tap and a warning on an 8.','Falla por debajo de 25 o por encima de 54. Act TX usa la misma ventana. Alto es normal en un tap de 23 y una alerta en uno de 8.'),'windows'],
 ['rx receive recibir 12 dsrx level nivel downstream bajada power scqam sc-qam',L('RX, regular channels (SC-QAM)','RX, canales normales (SC-QAM)'),'+12 '+L('to','a')+' −12 dBmV',L('12.0 passes, 12.1 fails. The PHT calls it DSRX.','12.0 pasa, 12.1 falla. El PHT lo llama DSRX.'),'windows'],
 ['ofdm rx 15 slice rebanada level nivel 3.1 d31',L('OFDM level','Nivel de OFDM'),'+15 '+L('to','a')+' −15 dBmV',L('Every 6 MHz slice has to be inside. OFDM 1 is 633–807 MHz, OFDM 2 is 813–999 MHz.','Cada rebanada de 6 MHz tiene que estar adentro. OFDM 1 es 633–807 MHz, OFDM 2 es 813–999 MHz.'),'windows'],
 ['mer snr 33 dssnr quality calidad ofdm noise ruido',L('MER / SNR (downstream)','MER / SNR (bajada)'),L('33 dB or higher','33 dB o más'),L('Regular channels and the OFDM average. Under 33 fails. The PHT calls it DSSNR.','Canales normales y el promedio de OFDM. Por debajo de 33 falla. El PHT lo llama DSSNR.'),'windows'],
 ['port puerto snr ussnr 27 pwo override overrides upstream subida',L('Port SNR (upstream)','Port SNR (subida)'),L('27 dB or higher','27 dB o más'),L('Shared by the whole node. If it’s the only thing failing it usually passes with override (PWO). No override? Report it before you close.','Lo comparte todo el nodo. Si es lo único que falla, casi siempre pasa con override (PWO). ¿Sin override? Repórtalo antes de cerrar.'),'pht'],
 ['icfr flux ripple ondulacion reflection reflejo',L('ICFR / flux','ICFR / flux'),L('3 dB or less','3 dB o menos'),L('Over 3 points to a reflection on that device’s leg: a fitting, a kink or an open port.','Más de 3 apunta a un reflejo en la pierna de ese equipo: un conector, un doblez o un puerto abierto.'),'pht'],
 ['ingress ingreso noise ruido scan escaneo 30 40 50 leak fuga',L('Ingress scan','Escaneo de ingress'),L('Under −40 dBmV','Por debajo de −40 dBmV'),L('Around −50 is good. Past −40, look closer. −30 or higher fails. Port 1, meter on the drop, not the tap.','Cerca de −50 está bien. Pasando de −40, revisa. −30 o más alto falla. Puerto 1, el medidor en el drop, no en el tap.'),'iscan'],
 ['splitter split divisor loss perdida 2-way 3-way 4-way way vias 2way 3way 4way',L('Splitter loss','Pérdida de los splitters'),'2: −3.5 · 3: −5.5 · 4: −7 dB',L('Per port, about. An unbalanced 3-way is −3.5 on one port and −7 on the other two.','Por puerto, más o menos. Uno de 3 desbalanceado quita −3.5 en un puerto y −7 en los otros dos.'),'cheat'],
 ['rg6 rg11 cable coax coaxial loss perdida 100 feet pies foot ft',L('Cable loss, 100 ft','Pérdida del cable, 100 pies'),'RG6 −6 dB · RG11 −3.8 dB',L('About, at 600 MHz. Much less on the upstream.','Más o menos, a 600 MHz. Mucho menos en la subida.'),'cheat'],
 ['fitting conector connector stinger conductor center centro',L('Fitting: center conductor','Conector: conductor central'),L('Flush to ⅛ inch past the front','A ras o hasta ⅛ de pulgada afuera'),L('Straight and clean, braid folded back, compressed all the way.','Derecho y limpio, la malla doblada hacia atrás y bien comprimido.'),'drop'],
 ['bond bonding ground grounding tierra awg gauge wire alambre calibre 14 20 tag',L('Bonding wire','Alambre de tierra'),L('14 AWG or bigger, 20 ft or less','14 AWG o más grueso, 20 pies o menos'),L('Copper, short and straight, green tag on both ends. The 20 ft limit is for houses.','De cobre, corto y derecho, etiqueta verde en las dos puntas. El límite de 20 pies es para casas.'),'bond'],
 ['frequency frequencies frecuencia frecuencias band bands banda mhz channels canales plan mid-split midsplit carrier',L('Band plan (mid-split)','Plan de bandas (mid-split)'),'5 – 85 '+L('up','subida')+' · 108 – 999 '+L('down','bajada'),L('Regular channels 108–627, OFDM 1 633–807, OFDM 2 813–999. Upstream 16.4, 22.8, 29.2, 35.6, then OFDMA to about 85.','Canales normales 108–627, OFDM 1 633–807, OFDM 2 813–999. Subida 16.4, 22.8, 29.2, 35.6 y OFDMA hasta unos 85.'),'cheat'],
 ['t3 t4 timeout timeouts resets reinicios ranging',L('T3 / T4 timeouts','T3 / T4'),L('Should be 0','Debe ser 0'),L('T3: no answer when the modem calls. T4: missed check-ins, so it resets. Look at the upstream first.','T3: el módem llama y nadie contesta. T4: chequeos perdidos, y se reinicia. Revisa primero la subida.'),'upstream'],
 ['usreg partial parcial reg state',L('USREG','USREG'),L('Partial upstream','Subida parcial'),L('The modem isn’t using all its upstream channels: Reg State isn’t 4.','El módem no usa todos sus canales de subida: Reg State no es 4.'),'pht'],
 ['errors errores codewords pre post pre-errors post-errors pixel pixelation pixelacion fec',L('Errors on the QAM tool','Errores en la herramienta QAM'),L('Post-errors: 0','Post-errores: 0'),L('Any post-error is a red flag. A few pre-errors are fine, but climbing means trouble is building.','Cualquier post-error es una alerta roja. Unos pocos pre-errores están bien, pero si suben se está formando un problema.'),'pixel'],
 ['profile profiles perfil perfiles qam 4096 2048 1024 256 modulation modulacion ofdm',L('OFDM profile by MER','Perfil de OFDM según el MER'),'41+ → 4096-QAM',L('A rough guide: about 38 holds 2048, 35 holds 1024 and 31 holds 256. The CMTS picks it for each modem.','Una guía: unos 38 aguantan 2048, 35 aguantan 1024 y 31 aguantan 256. El CMTS lo escoge para cada módem.'),'exp-ofdm'],
 ['tsc call llamar support soporte technician center account cuenta activation activations activacion activaciones activate activar job status estado',L('Technician Support Center (TSC)','Technician Support Center (TSC)'),L('Tech 360 → ••• → Call TSC','Tech 360 → ••• → Call TSC'),L('For trouble with account changes, activations or job status. Have the customer’s account number and address ready.','Para problemas con cambios en la cuenta, activaciones o el estado del trabajo. Ten listos el número de cuenta y la dirección del cliente.'),'equip'],
 ['scorecard score metas target targets goal goals tnps ftr tool usage tu',L('Scorecard targets','Metas del scorecard'),'TU 99.5 · tNPS 95 · FTR 93',L('Tool usage needs an ingress scan after you go on the job and a passing PHT at close.','Tool usage necesita un escaneo de ingress después de ponerte en el trabajo y un PHT que pase al cerrar.'),'score']];
var STOP=/^(the|a|an|is|what|whats|que|cual|el|la|los|las|un|una|de|del|for|of|on|in|my|high|low|bad|good|alto|alta|bajo|baja|limit|limits|limite|limites|max|min|spec|window|ventana|fail|falla|pass|to|should|be|debe|ser|es|por|en|mi)$/;
function answers(q){var w=norm(q).replace(/[?¿!.,]+(\s|$)/g,' ').split(/\s+/).filter(function(x){return x&&!STOP.test(x)});if(!w.length||w.length>5)return[];
 return ANS.map(function(a,i){var ks=norm(a[0]).split(' '),sc=0;for(var j=0;j<w.length;j++){var k=ks.indexOf(w[j]);if(k<0&&w[j].length>2){for(var m=0;m<ks.length;m++)if(ks[m].indexOf(w[j])===0){k=m+.5;break}}if(k<0)return null;sc+=20-Math.min(19,k)}return{a:a,s:sc,i:i}}).filter(Boolean).sort(function(x,y){return y.s-x.s||x.i-y.i}).slice(0,2).map(function(x){return x.a})}
function snip(x,q){var w=norm(q).split(/\s+/)[0],n=norm(x),i=Math.max(0,n.indexOf(w)),a=Math.max(0,i-40);var s=(a?'…':'')+x.slice(a,a+130)+(x.length>a+130?'…':'');return esc(s)}
function searchUI(){
 var o=h('div','v2-s','<div class="v2-sb" role="dialog" aria-modal="true" aria-label="'+L('Search the course','Buscar en el curso')+'"><div class="v2-row"><input id="v2-q" type="search" autocomplete="off" spellcheck="false" placeholder="'+L('Search: ingress, 54, POE filter…','Busca: ingress, 54, filtro POE…')+'" aria-label="'+L('Search the course','Buscar en el curso')+'"><button type="button" data-x>'+L('Close','Cerrar')+'</button></div><div id="v2-r"></div></div>');o.hidden=true;document.body.appendChild(o);
 var inp=o.querySelector('input'),res=o.querySelector('#v2-r'),back=null;
 function draw(){var q=inp.value.trim();if(!q){res.innerHTML='<p>'+L('Type a number or a word: tx, mer, ingress, splitter. You get the limit first, then every lesson that covers it.','Escribe un número o una palabra: tx, mer, ingress, splitter. Primero sale el límite y luego las lecciones que lo explican.')+'</p>';return}var r=find(q),an=answers(q);res.innerHTML=r.length||an.length?'':'<p>'+L('Nothing found. Try one word, like MER or tap.','No se encontró nada. Prueba una sola palabra, como MER o tap.')+'</p>';
  an.forEach(function(x){var b=h('button','v2-ans','<small>'+esc(x[1])+'</small><b>'+esc(x[2])+'</b><span>'+esc(x[3])+'</span><i>'+(V.code[x[4]]||'')+' '+esc((($('m-'+x[4])||{getAttribute:function(){return''}}).getAttribute('data-title')||''))+' →</i>');b.type='button';b.onclick=function(){close();location.hash=x[4]};res.appendChild(b)});
  r.forEach(function(x){var b=h('button','v2-hit','<small>'+(V.code[x.id]||'')+' '+esc(x.t)+'</small><b>'+esc(x.h||x.t)+'</b><span>'+snip(x.x,q)+'</span>');b.type='button';b.onclick=function(){close();go(x)};res.appendChild(b)})}
 function go(x){location.hash=x.id;setTimeout(function(){if(!x.el)return;var p=PT[x.id];if(p)p.kids.forEach(function(k){if(k[0]===x.el||k[0].contains(x.el))part(x.id,k[1])});to(x.el);x.el.classList.add('v2-flash');setTimeout(function(){x.el.classList.remove('v2-flash')},2200)},250)}
 function open(){back=document.activeElement;o.hidden=false;draw();inp.focus();inp.select()}function close(){o.hidden=true;if(back&&back.focus)setTimeout(function(){back.focus({preventScroll:true})},60)}
 V.search=open;V.find=find;V.answers=answers;inp.addEventListener('input',draw);inp.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();var f=res.querySelector('.v2-ans,.v2-hit');if(f)f.click()}});
 o.addEventListener('click',function(e){if(e.target===o||e.target.closest('[data-x]'))close()});
 addEventListener('keydown',function(e){if(e.key==='Escape'&&!o.hidden)close();else if(e.key==='/'&&o.hidden&&!/INPUT|TEXTAREA|SELECT/.test((document.activeElement||{}).tagName||'')){e.preventDefault();open()}});
 var b=h('button','v2-find','<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M16.5 16.5L21 21"/></svg><span>'+L('Search','Buscar')+'</span>');b.type='button';b.onclick=open;var br=document.querySelector('.top .brand');if(br)br.after(b)}

/* ---------- three paths on the start page ---------- */
var LAB=['lab-call','lab-xmfull'];
/* Two paths (Dillon, Dec 24): new techs do the whole main course, so there is no short path to stop at. Essentials and On the job are gone;
   quick look-ups live in Field tools and Search. */
var PATHS=[['new',L('Main course','Curso principal'),L('Everything up to the final exam, in order.','Todo hasta el examen final, en orden.')],['up',L('Level up','Sube de nivel'),L('Advanced, Expert and practice.','Avanzado, Experto y práctica.')]];
function line(d){return'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+d+'</svg>'}
var VAN='<path d="M3 17V7a1 1 0 011-1h9v11M13 9h4l4 4v4h-2M9 17h6"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/>',LI={'xm-setup':'<rect x="7" y="2.500" width="10" height="19" rx="2"/><path d="M11 18.500h2"/>','xm-jobs':'<path d="M12 15V4M8 8l4-4 4 4M4 14v5a1 1 0 001 1h14a1 1 0 001-1v-5"/>',uniform:'<path d="M9 4L4 6.500l1.500 4.500L8 10v10h8V10l2.500 1L20 6.500 15 4a3 3 0 01-6 0z"/>',score:'<circle cx="12" cy="12" r="8.500"/><circle cx="12" cy="12" r="4.500"/><path d="M12 12h.01"/>',basics:'<circle cx="12" cy="12" r="9"/><path d="M15.500 8.500l-2 5-5 2 2-5z"/>',localize:'<path d="M12 21s7-6.200 7-11.500a7 7 0 10-14 0C5 14.800 12 21 12 21z"/><circle cx="12" cy="9.500" r="2.500"/>',calls:'<path d="M6 3.500h3l1.500 4.500-2 1.500a11 11 0 006 6l1.500-2 4.500 1.500v3a2 2 0 01-2 2C11 20 4 13 4 5.500a2 2 0 012-2z"/>',glossary:'<path d="M5 4h11a3 3 0 013 3v13H8a3 3 0 01-3-3zM5 17a3 3 0 013-3h11"/>','lab-xm2':'<rect x="6" y="3" width="12" height="18" rx="2"/><path d="M9 6.5h6V11H9zM9 14.5h.01M12 14.5h.01M15 14.5h.01M9 17.5h.01M12 17.5h.01M15 17.5h.01"/>','ck-3':VAN,'lab-call':VAN,'lab-xmfull':'<rect x="7" y="2.500" width="10" height="19" rx="2"/><path d="M9.500 6.500h1M13.500 6.500h1M9.500 10h1M13.500 10h1M9.500 13.500h1M13.500 13.500h1M11 18.500h2"/>','ladder':'<path d="M8 3L6 21M16 3l2 18M7.700 7h8.600M7.300 11h9.400M6.900 15h10.200"/>','maps':'<path d="M9 4L3 6.500V20l6-2.500 6 2.500 6-2.500V4l-6 2.500zM9 4v13.500M15 6.500V20"/>','xm-home':'<rect x="6" y="2.500" width="12" height="19" rx="2"/><path d="M9 7h2v2H9zM13 7h2v2h-2zM9 11.500h2v2H9zM13 11.500h2v2h-2zM9 18h6"/>','quality':'<path d="M4 20v-5M8.500 20v-8M13 20V9"/><path d="M16 6l2 2 3.500-4"/><path d="M17.500 20V12"/>','qcx':'<path d="M4 8h3l1.500-2.500h7L17 8h3a1 1 0 011 1v9a1 1 0 01-1 1H4a1 1 0 01-1-1V9a1 1 0 011-1z"/><path d="M9 13.500l2 2 4-4"/>','ug':'<path d="M3 9h18M7 9v6a3 3 0 003 3h11"/><path d="M12 13h.01M16 13h.01M5 5.500h4V9H5z"/>','moca':'<path d="M3.500 11.500L12 4l8.500 7.500M5.500 10v10h13V10"/><path d="M9 16h6M9 16l1.500-1.500M9 16l1.500 1.500M15 16l-1.500-1.500M15 16l-1.500 1.500"/>','xm-drop':'<path d="M3 5h5a4 4 0 014 4v2"/><rect x="9" y="11" width="6" height="5" rx="1"/><path d="M12 16v2M8 21l4-3 4 3"/>','scan':'<path d="M4 4v16h16"/><path d="M8 9v7M11.500 10.500V16M15 12v4M18.500 13.500V16M7 6.500l12.500 4"/>','xm-spectrum':'<path d="M3 20h18M5 20v-7h3v7M10.500 20V7h3v13M16 20v-9h3v9"/>','xm-ofdm':'<path d="M3 19h18M4.500 19V9.500A1.500 1.500 0 016 8h12a1.500 1.500 0 011.500 1.500V19M8 8v11M12 8v11M16 8v11"/>','fdx':'<path d="M3 8h15l-3.500-3.500M21 16H6l3.500 3.500"/><path d="M12 11v2"/>','wifical':'<path d="M3 9a13 13 0 0118 0M6 12.500a8.500 8.500 0 016-2.500"/><rect x="13" y="12" width="7" height="9.500" rx="1.500"/><path d="M16.500 18.500h.01M9 16h.01"/>','realscans':'<path d="M4 8V5a1 1 0 011-1h3M16 4h3a1 1 0 011 1v3M20 16v3a1 1 0 01-1 1h-3M8 20H5a1 1 0 01-1-1v-3"/><path d="M7 13l2.500-3 2.500 5 2.500-6 2.500 4"/>','xm-speed':'<path d="M4 17.500a9 9 0 1116 0"/><path d="M12 14l4-5"/><circle cx="12" cy="14.500" r="1.200"/>','quiz':'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M8.500 10l1.200 1.200L12 9M14 10h2M8.500 15.500l1.200 1.200L12 14.500M14 15.500h2"/>','adv-fec':'<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M4 9.300h16M4 14.700h16M9.300 4v16M14.700 4v16M10.800 10.800l2.400 2.400M13.200 10.800l-2.400 2.400"/>','adv-reflect':'<path d="M3 7h14a4 4 0 010 8H9M12 12l-3 3 3 3"/><path d="M21 4v15"/>','adv-cause':'<path d="M6 11a6 6 0 0112 0v3M9 11a3 3 0 016 0v4a7 7 0 01-.7 3M12 11v4a8 8 0 01-1.500 5M9 14.500a7 7 0 01-1.500 4M6 14.500v1"/>','adv-leak':'<path d="M3 12h7M14 12h7"/><path d="M10 9v6M14 9v6M12 7V3M10 5l2-2 2 2M12 17v4M10 19l2 2 2-2"/>','adv-latency':'<circle cx="12" cy="13.500" r="7.500"/><path d="M12 9.500v4l2.500 2M9.500 3h5M12 3v3"/>','adv-plant':'<rect x="3" y="4" width="6" height="5" rx="1"/><rect x="15" y="4" width="6" height="5" rx="1"/><rect x="9" y="15" width="6" height="5" rx="1"/><path d="M9 6.500h6M12 6.500V15"/>','adv-ofdma':'<path d="M3 17c2 0 2-9 4.500-9s2.500 9 4.500 9 2-9 4.500-9S19 17 21 17"/>','adv-air':'<path d="M21 4L3 11l6 3 3 6 9-16zM9 14l4-4"/>','adv-cases':'<path d="M3 7a1 1 0 011-1h5l2 2h9a1 1 0 011 1v9a1 1 0 01-1 1H4a1 1 0 01-1-1z"/><circle cx="11.500" cy="13" r="2.300"/><path d="M13.300 14.800L15 16.500"/>','exp-math':'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8.500 7h7M8.500 11.500h.01M12 11.500h.01M15.500 11.500h.01M8.500 16h.01M12 16h.01M15.500 14.500v2"/>','exp-ofdm':'<path d="M3 18c2.500 0 2.500-11 5-11s2.500 11 5 11 2.500-11 5-11 1.500 3 3 5"/><path d="M3 18h18"/>','exp-upstream':'<path d="M12 20V5M7 10l5-5 5 5"/><path d="M4 20h16M4 16h3M17 16h3"/>','exp-preeq':'<path d="M4 20V4M4 20h17"/><path d="M8 20v-4M11 20v-6M14 20V6M17 20v-5M20 20v-2"/>','exp-funnel':'<path d="M4 4h16l-6 8v7l-4 2v-9z"/>','exp-temp':'<path d="M10 14V5a2 2 0 114 0v9a4 4 0 11-4 0z"/><path d="M12 9v8M17 6h3M17 10h2"/>','exp-drills':'<path d="M6 8v8M3.500 10v4M18 8v8M20.500 10v4M6 12h12"/>',skills:'<circle cx="12" cy="9" r="5.5"/><path d="M8.5 13.5L7 21l5-2.8 5 2.8-1.5-7.5"/>'},BOX='<rect x="3" y="8" width="18" height="12" rx="2"/><path d="M9 8V6a1 1 0 011-1h4a1 1 0 011 1v2M3 13h18M10 13v2h4v-2"/>';
V.path=function(){try{return localStorage.getItem('rf-path')==='up'?'up':'new'}catch(e){return'new'}};
function paths(){
 for(var k in LI)$$('.mcard[data-id="'+k+'"] .e').forEach(function(e){if(k==='ladder'||!e.querySelector('svg:not(.ei-dot)'))e.innerHTML=line(LI[k])});
 var cur=V.path();
 function tile(id){var s=$('m-'+id);if(!s)return'';var c=document.querySelector('.mcard[data-id="'+id+'"] .e'),ic=c?c.innerHTML:'';return'<a class="v2-tile" data-g3v="'+(s.getAttribute('data-g3v')||'')+'" href="#'+id+'"><span aria-hidden="true">'+ic+'</span><span><small>'+(V.code[id]||'')+'</small>'+esc(s.getAttribute('data-title'))+'</span></a>'}
 var boards=[$('dk-board'),$('mgrid')].filter(Boolean),bars=[];
 boards.forEach(function(bd,i){
  var bar=h('div','v2-paths'+(i?' m':' d'),PATHS.map(function(p){return'<button type="button" data-p="'+p[0]+'"><b>'+p[1]+'</b><span>'+p[2]+'</span></button>'}).join('')),ex=h('div','v2-x'+(i?' m':' d'));
  var at=i?(document.querySelector('.layswipe')||bd):bd;at.parentNode.insertBefore(bar,at);at.parentNode.insertBefore(ex,at);bars.push([bar,ex]);
  bar.onclick=function(e){var b=e.target.closest('[data-p]');if(b)set(b.getAttribute('data-p'))}});
 function set(p){cur=p;try{localStorage.setItem('rf-path',p)}catch(e){}document.documentElement.setAttribute('data-path',p);
  bars.forEach(function(b){$$('[data-p]',b[0]).forEach(function(x){x.setAttribute('aria-pressed',x.getAttribute('data-p')===p)});b[1].innerHTML=p==='up'?'<h3>'+L('Practice','Práctica')+'</h3><div>'+LAB.map(tile).join('')+'</div>':''});
  if(window.__rfPaint)window.__rfPaint();
  $$('#dk-board .dk-grp').forEach(function(g){var t=g.querySelector('.dk-gh text'),n=t?+t.textContent:-1;g.classList.toggle('v2-off',!show(n,p))});
  $$('#mgrid .mlane').forEach(function(l){var n=+(l.querySelector('.mgrp')||l).getAttribute('data-g');l.classList.toggle('v2-off',!show(n,p))});
  var vis=$$('#mgrid .mlane').map(function(l){return!l.classList.contains('v2-off')});$$('.laydots button').forEach(function(b,i){b.classList.toggle('v2-off',!vis[i])});
  var g=$('mgrid');if(g){g.scrollLeft=0;g.style.height=''}dispatchEvent(new Event('resize'))}
 function show(n,p){return p==="up"?n>=6:n>=0&&n<=5}
 set(cur)}

/* ---------- phone charts: text people can read ---------- */
var TICK=/^[−+\-–]?\d[\d.,]*[k%°]?$/;
function fit(svg){if(!PHONE||svg.closest('.mhead,.modebtn,button,a'))return;var m=svg.getScreenCTM&&svg.getScreenCTM();if(!m||!m.a||svg.clientWidth<180)return;var T=$$('text',svg).filter(function(t){return t.textContent.trim()&&!t.closest('[transform*="rotate"]')});if(!T.length||T.length>170)return;
 var want=11.2/m.a,box=svg.getBoundingClientRect(),kept=[];
 T.forEach(function(t){if(t._o==null){t._o=parseFloat(getComputedStyle(t).fontSize)||12}t.style.visibility=''});
 T.sort(function(a,b){var x=TICK.test(a.textContent.trim()),y=TICK.test(b.textContent.trim());return x-y||b._o-a._o});
 // a label drawn inside a box or pill can only grow as far as its box
 var R=$$('rect',svg).map(function(x){return x.getBoundingClientRect()}).filter(function(x){return x.width>14&&x.width<box.width*.6});
 T.forEach(function(t){t.style.fontSize=t._o+'px';var r=t.getBoundingClientRect(),cx=(r.left+r.right)/2,cy=(r.top+r.bottom)/2,b=null;R.forEach(function(x){if(cx>x.left&&cx<x.right&&cy>x.top-1&&cy<x.bottom+1&&x.height<r.height*4.5&&(!b||x.width<b.width))b=x});t._max=b&&r.width?Math.max(t._o,t._o*Math.min((b.width-3)/r.width,(b.height+2)/r.height)):1e9});
 T.forEach(function(t){var tick=TICK.test(t.textContent.trim());if(t._o>=want){kept.push(t.getBoundingClientRect());return}
  var top=Math.min(want,t._max),sizes=tick?[top]:[top,(top+t._o)/2,t._o],r;for(var i=0;i<sizes.length;i++){t.style.fontSize=sizes[i]+'px';r=t.getBoundingClientRect();var out=r.left<box.left-1||r.right>box.right+1;var hit=kept.some(function(k){return r.left<k.right+1&&r.right>k.left-1&&r.top<k.bottom-2&&r.bottom>k.top+2});if(!out&&!hit)break;if(tick&&hit){t.style.visibility='hidden';return}}
  kept.push(r)})}
function fitAll(){var s=document.querySelector('section.mod.on');if(s)$$('svg[viewBox]',s).forEach(fit)}

/* ---------- finished! a small note after each lesson, a window when a whole section is done (Dillon, Dec 29) ----------
   Only when the person finishes it here: progress that arrives from their account never sets it off. Look: block DONE in course.css. See one: ?done=preview (section 1), ?done=0 to 5, ?done=all, ?done=pass */
var CAN={0:['Your phone, your meter, your tools and your truck are ready for the field.','Tu teléfono, tu medidor, tus herramientas y tu camión están listos para el campo.'],
 1:['You know how the signal gets to the house and back, and what the numbers mean.','Sabes cómo llega la señal a la casa y cómo regresa, y qué significan los números.'],
 2:['You can build a clean drop, bond it, and wire a house or an apartment that passes QC.','Puedes hacer un drop limpio, ponerle el bonding y cablear una casa o un apartamento que pase QC.'],
 3:['You can run the scans and tell a good line from a bad one.','Puedes hacer los escaneos y distinguir una línea buena de una mala.'],
 4:['You can track a problem to its spot and tell whether it’s yours or the plant’s.','Puedes seguir un problema hasta su punto y saber si es tuyo o de la planta.'],
 5:['You found, fixed and proved five trouble calls.','Encontraste, arreglaste y comprobaste cinco llamadas.'],
 6:['You can handle the calls that send most techs looking for help.','Puedes con las llamadas en las que la mayoría pide ayuda.'],
 7:['You know why the numbers do what they do, down to the math.','Sabes por qué los números hacen lo que hacen, hasta las matemáticas.']};
function notices(){var f0=window.__rfDone;if(!f0||TM)return;var num=function(g){return g.n===6||g.n===7?g.ids:g.ids.filter(function(i){return!V.np[i]})}/* Advanced and Expert get their notes too, but never count */,done=function(){return(get('rf-progress',{}).done)||{}},ti=function(id){var s=$('m-'+id);return(V.code[id]||'')+' '+(s?s.getAttribute('data-title'):'')},box,tt;
 function left(id){var d=done(),a=[],c;V.groups.forEach(function(g){if(g.n<6||V.np[id])a=a.concat(num(g))});c=a.indexOf(id);return a.slice(c+1).concat(a.slice(0,c+1)).filter(function(i){return!d[i]})[0]||''}/* the next one after this, then back to any that were skipped */
 function note(id,g){var d=done(),a=num(g),k=a.filter(function(i){return d[i]}).length,n=left(id),e=$('dn-t');if(e)e.remove();e=h('div','dn-t','<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M7.5 12.500l3 3 6-6.500"/></svg><div><b>'+esc(ti(id))+'</b><span>'+L('Done. '+k+' of '+a.length+' in this section.','Hecha. '+k+' de '+a.length+' en esta sección.')+'</span></div>'+(n?'<a href="#'+n+'">'+L('Next','Siguiente')+'</a>':''));e.id='dn-t';e.setAttribute('role','status');document.body.appendChild(e);clearTimeout(tt);tt=setTimeout(function(){e.remove()},7000);if(n)e.querySelector('a').addEventListener('click',function(){e.remove()})}
 /* st: which piece of the cap goes on. Jan 1 (Dillon): one piece per finished section, drawn by cap.js; Advanced and Expert keep the finished cap */
 function big(g,all,id,st){if(box)box.remove();var t=$('dn-t');if(t)t.remove();var d=done(),tot=0,k=0;V.groups.forEach(function(x){if(x.n<6)num(x).forEach(function(i){tot++;if(d[i]||all)k++})});if(all)k=tot;var n=all?'quiz':left(id||g.ids[g.ids.length-1]);if(st==null&&g.n<6)st=all?5:Math.max(0,Math.min(5,V.groups.filter(function(x){return x.n<6&&num(x).every(function(i){return d[i]})}).length-1));
  win('<div class="dn-c" role="dialog" aria-modal="true" aria-labelledby="dn-h">'+(st>=0&&window.RFCap?'<svg class="cap-f" aria-hidden="true"></svg>':'<svg class="v3-cap swing" viewBox="0 0 64 64" aria-hidden="true"><path class="bd" d="M32 11.5 60 25 32 38.5 4 25Z"/><path class="bs" d="M16 35.6 32 43.3 48 35.6V45.5C48 52.5 16 52.5 16 45.5Z"/><g class="ts"><path d="M57.5 26.5V43"/><circle cx="57.5" cy="46.5" r="3.9"/></g></svg>')+'<h2 id="dn-h">'+(all?L('Every lesson is done','Terminaste todas las lecciones'):L('Section '+g.n+' is done','Terminaste la sección '+g.n))+'</h2><p class="dn-n">'+(all?'Cable Academy':esc(g.name))+'</p><p>'+(all?L('One thing left: the final exam. Pass it and your certificate opens.','Falta una cosa: el examen final. Pásalo y se abre tu certificado.'):CAN[g.n]?CAN[g.n][ES?1:0]:'')+'</p><div class="dn-b" role="img" aria-label="'+k+' / '+tot+'"><i style="width:'+k/tot*100+'%"></i></div><p class="dn-k">'+L(k+' of '+tot+' lessons in the course',k+' de '+tot+' lecciones del curso')+'</p><div class="dn-r">'+(n?'<a class="go" href="#'+n+'">'+(n==='quiz'?L('Take the final exam','Hacer el examen final'):L('Next: ','Sigue: ')+esc(ti(n)))+'</a>':'')+'<button type="button">'+L('Stay here','Quedarme aquí')+'</button></div></div>',st)}
 function win(html,st,name){if(box)box.remove();var back=document.activeElement,me=box=h('div','dn-m',html);
  document.body.appendChild(box);var cap=box.querySelector('.cap-f');if(cap)RFCap.play(cap,st,name);var f=box.querySelectorAll('a,button'),shut=function(){me.remove();if(box===me)box=null;removeEventListener('keydown',key,true);if(back&&back.focus&&document.contains(back)&&!document.querySelector('.ct-m'))back.focus({preventScroll:true})};
  function key(e){if(e.key==='Escape'){e.stopPropagation();shut()}if(e.key==='Tab'){e.preventDefault();var i=[].indexOf.call(f,document.activeElement);f[(i+(e.shiftKey?f.length-1:1))%f.length].focus()}}
  addEventListener('keydown',key,true);box.addEventListener('click',function(e){if(e.target===box||e.target.closest('a,button'))setTimeout(shut,0)});f[0].focus({preventScroll:true});return me}
 /* the final exam is passed: the tassel moves over, the cap is tossed and lands on the certificate. cert.js calls it and hands over how to open the real one */
 function passed(name,score,total,open){var w=win('<div class="dn-c" role="dialog" aria-modal="true" aria-labelledby="dn-h"><svg class="cap-f" aria-hidden="true"></svg><h2 id="dn-h">'+L('You passed!','¡Aprobaste!')+'</h2><p class="dn-n">'+L('Final exam: '+score+' of '+total,'Examen final: '+score+' de '+total)+'</p><p>'+L('You finished Cable Academy. Your certificate is ready.','Terminaste Cable Academy. Tu certificado está listo.')+'</p><div class="dn-r"><a class="go" href="#" role="button">'+L('Open my certificate','Abrir mi certificado')+'</a><button type="button">'+L('Stay here','Quedarme aquí')+'</button></div></div>',6,name);
  w.querySelector('a').addEventListener('click',function(e){e.preventDefault();open()})}
 if(window.RFCap)window.__rfPassed=passed;
 window.__rfDone=function(id){var had=!!done()[id];f0(id);if(had||!done()[id])return;var g=V.groups.filter(function(x){return x.ids.indexOf(id)>=0})[0];if(!g||(V.np[id]&&num(g).indexOf(id)<0))return;var d=done(),fin=num(g).every(function(i){return d[i]});
  setTimeout(function(){fin?big(g,!V.np[id]&&!left(id),id):note(id,g)},fin?900:250)};/* a moment to see the last answer turn green */
 var q=/[?&]done=(preview|pass|all|[0-7])\b/.exec(location.search);if(q)setTimeout(function(){if(q[1]==='pass'&&window.__rfPassed)return passed('Alex Sample',38,40,function(){if(window.RFCert)RFCert.open()});big(V.groups.filter(function(x){return x.n===(+q[1]>=0?+q[1]:q[1]==='all'?5:1)})[0],q[1]==='all',null,+q[1]>=0&&+q[1]<6?+q[1]:null)},600)}

V.ready=function(){
 var hc=0,hl=0;document.addEventListener('click',function(e){var x=e.target.closest&&e.target.closest('.homelink');if(!x||e.ctrlKey||e.metaKey||e.shiftKey)return;if(/[?&]tools?\b/.test(location.search)||document.body.classList.contains('toolmode')){e.preventDefault();var P=location.pathname.split('/').pop()||'training.html',me='';try{me=localStorage.getItem('rf-tech')||localStorage.getItem('rf-cand')||''}catch(q){}hc=e.timeStamp-hl<700?hc+1:1;hl=e.timeStamp;/* not signed in (they came from the scorecard): the title stays in Field tools, three quick clicks open the course (Dillon, Dec 25) */if(me||window.top!==window.self||hc===3)location.href=P;else if(!/[?&]tools$/.test(location.search))setTimeout(function(){if(hc<3)location.href=P+'?tools'},720)}else if(location.hash==='#start'||!location.hash){e.preventDefault();scrollTo({top:0,behavior:calm?'auto':'smooth'})}});
 parts();stepping();searchUI();
 if(PHONE)$$('#m-stock .tl-tx>p,#m-tools .tl-tx>p').forEach(function(p){p.classList.add('v2-more');p.addEventListener('click',function(){p.classList.toggle('open')})});
 setTimeout(function(){paths();if(!location.hash||location.hash==='#start')scrollTo(0,0)},450);
 room();
 function frame(){var s=document.querySelector('section.mod.on'),f=s&&s.querySelector('.v2f');if(!f||f.getAttribute('src'))return;f.addEventListener('load',function(){try{var b=f.contentDocument.body,g=function(){f.style.height=Math.ceil(b.getBoundingClientRect().height)+2+'px'};new ResizeObserver(g).observe(b);g()}catch(e){f.style.height='2200px'}});f.src=SRC(s.id.slice(2))}
 addEventListener('hashchange',function(){setTimeout(function(){frame();fitAll()},30)});frame();notices();if(window.RFV3)RFV3.ready();if(window.RFPH)RFPH.ready();
 if(PHONE){var busy=false;new MutationObserver(function(ms){if(busy)return;busy=true;var d=[];ms.forEach(function(m){var s=m.target.closest&&m.target.closest('svg[viewBox]');if(s&&d.indexOf(s)<0&&s.closest('section.mod.on'))d.push(s)});d.forEach(fit);busy=false}).observe(document.body,{subtree:true,childList:true});setTimeout(fitAll,300);setTimeout(fitAll,1500)}
};
})();

/* ---------- the look: the parts CSS can't do alone ---------- */
(function(){
if(/[?&]scripts\b/.test(location.search))document.documentElement.classList.add('scripts');
var D=document,ES=(D.documentElement.lang||'').slice(0,2)==='es',L=function(e,s){return ES?s:e},$$=function(s,r){return[].slice.call((r||D).querySelectorAll(s))};
/* 2. Emoji in front of titles */
var EM=/^\s*(?:(?![✓✔✗✘⚠❌✅▶])\p{Extended_Pictographic}[\uFE0F\u200D\u{1F3FB}-\u{1F3FF}]*(?:\p{Extended_Pictographic}[\uFE0F\u200D]*)*\s*)+/u;
function plain(e){var w=D.createTreeWalker(e,4),n;while(n=w.nextNode()){if(!n.nodeValue.trim())continue;if(EM.test(n.nodeValue)&&n.nodeValue.replace(EM,'').trim())n.nodeValue=n.nodeValue.replace(EM,'');if(!/^[\d.\s←]+$/.test(n.nodeValue))break}}
/* 3. Group color */
var OF={};
function groups(){((window.RFV2||{}).groups||[]).forEach(function(g){g.ids.forEach(function(id){OF[id]=g.n;var s=D.getElementById('m-'+id);if(s)s.setAttribute('data-g3v',Math.min(9,g.n));$$('.mcard[data-id="'+id+'"]').forEach(function(c){c.setAttribute('data-g3v',Math.min(9,g.n))})})})}
/* 4. Pictures for the course groups */
var card=function(x,y,w,h,t){return'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="8" fill="#fff" style="filter:drop-shadow(0 12px 14px rgba(12,34,48,.24))"/>'+t};
var T=function(x,y,s,a){return'<text x="'+x+'" y="'+y+'" font-size="14" fill="#0c2230" '+(a||'')+'>'+s+'</text>'},M='fill="#566874"',E='text-anchor="end"';
function field(id,a,b,c,ang){return'<defs><linearGradient id="v3f'+id+'" gradientTransform="rotate('+(ang||78)+')"><stop offset="0" stop-color="'+a+'"/><stop offset=".5" stop-color="'+b+'"/><stop offset="1" stop-color="'+c+'"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#v3f'+id+')"/>'}
function list(x,y,w,rows){return card(x,y,w,rows.length*38+8,rows.map(function(r,i){var q=y+29+i*38;return(i?'<path d="M'+(x+16)+' '+(q-25)+'H'+(x+w-16)+'" stroke="#e1e8eb"/>':'')+T(x+16,q,r[0],r[2]?'font-weight="600"':'')+T(x+w-16,q,r[1],E+' font-variant-numeric="tabular-nums" '+(r[2]?'font-weight="600" style="fill:#c2390a"':'style="fill:#0b7a4e"'))}).join(''))}
function dots(){var o='',q=11,r=function(){return(q=q*16807%2147483647)/2147483647},g=function(){return Math.sqrt(-2*Math.log(r()))*Math.cos(6.28318*r())};
 for(var y=0;y<3;y++)for(var x=0;x<4;x++)for(var i=0;i<11;i++)o+='<circle cx="'+(58+x*80+g()*5.5).toFixed(1)+'" cy="'+(110+y*62+g()*5.5).toFixed(1)+'" r="2.5" fill="'+(x===2&&!y?'#0c2230':y>1?'#fff':'#0b7f51')+'"/>';return o}
var ART={
0:function(){return['0 0 356 270',field(0,'#eef3f5','#cfdde2','#8fa9b4')+list(38,104,280,[[L('Uniform and badge','Uniforme y credencial'),L('Ready','Listo')],[L('Ladder and safety','Escalera y seguridad'),L('Ready','Listo')],[L('Tool kit','Herramientas'),L('Ready','Listo')]])]},
1:function(){return['0 0 356 270',field(1,'#e9f8f0','#b9ecd2','#22b678')+dots()+'<g fill="none" stroke="#0c2230" stroke-width="1.5"><circle cx="218" cy="110" r="20"/><path d="M218 130V160"/></g>'+card(134,160,168,82,T(150,184,L('This dot sends','Este punto manda'),M)+'<text x="150" y="215" font-size="23" font-weight="500" letter-spacing="1" fill="#0c2230">1 1 1 0</text>'+T(150,233,L('4 bits at once','4 bits a la vez'),M))]},
2:function(){return['0 0 356 270',field(2,'#fff3ea','#ffd2b0','#ff8a4a')+'<defs>'+[['jk','#1d3542','#5a7482','#05121a'],['br','#8d989e','#f4f7f8','#5f6b72'],['fo','#c4ced3','#ffffff','#8b989f'],['di','#eceff0','#ffffff','#c9cfd2'],['cu','#c56a2d','#ffc995','#8a3f12']].map(function(g){return'<linearGradient id="v3'+g[0]+'" x2="0" y2="1"><stop offset="0" stop-color="'+g[1]+'"/><stop offset=".32" stop-color="'+g[2]+'"/><stop offset="1" stop-color="'+g[3]+'"/></linearGradient>'}).join('')+'<pattern id="v3wv" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(32)"><path d="M0 0H9M0 0V9" stroke="#3f4d55" stroke-opacity=".55" stroke-width="1.6"/></pattern></defs><g style="filter:drop-shadow(0 14px 12px rgba(90,40,10,.28))"><rect x="250" y="163" width="84" height="12" rx="3" fill="url(#v3cu)"/><rect x="196" y="137" width="84" height="64" rx="3" fill="url(#v3di)"/><rect x="150" y="133" width="72" height="72" rx="3" fill="url(#v3fo)"/><rect x="88" y="128" width="82" height="82" rx="4" fill="url(#v3br)"/><rect x="88" y="128" width="82" height="82" rx="4" fill="url(#v3wv)"/><rect x="-12" y="121" width="122" height="96" rx="7" fill="url(#v3jk)"/></g><path d="M54 121V104M140 214V234M196 133V104M250 205V234M306 163V104" stroke="#0c2230" stroke-width="1.25"/><g text-anchor="middle" font-weight="500">'+T(54,97,L('Jacket','Cubierta'))+T(140,251,L('Braid','Malla'))+T(196,97,L('Foil','Lámina'))+T(250,251,L('Dielectric','Dieléctrico'))+T(306,97,L('Center','Centro'))+'</g>']},
3:function(){return['0 0 356 270',field(3,'#e6f6f8','#a9dde4','#1396ad')+list(28,92,300,[['Tap','+10.9 dBmV'],['Ground block','+4.6 dBmV'],[L('Splitter in','Entrada del splitter'),'+3.4 dBmV'],[L('Splitter out','Salida del splitter'),'−19.6 dBmV',1]])]},
4:function(){var n=function(x,y,a,b,bad){return card(x,y,112,58,T(x+15,y+24,a,M)+'<text x="'+(x+15)+'" y="'+(y+46)+'" font-size="17" font-weight="500" fill="'+(bad?'#c2390a':'#0c2230')+'">'+b+'</text>')};
 return['0 0 728 270',field(4,'#eaf0fd','#7f9ff2','#1d47b8',8)+'<g fill="none" stroke="#fff" stroke-width="2"><path d="M140 165H400"/><path d="M500 165C550 165 540 70 592 70M500 165H592"/><path d="M500 165C550 165 540 224 592 224" stroke="#ffb184" stroke-width="3" stroke-dasharray="6 6"/></g>'+n(28,136,'Tap','+10.9')+n(210,136,'Ground block','+4.6')+n(396,136,'Splitter','+3.4')+n(592,34,L('Modem','Módem'),'−2.1')+n(592,110,L('TV box','TV box'),'−1.8')+n(592,186,'Extender','−21.1',1)]},
5:function(){return['0 0 356 270',field(5,'#e8f7f4','#a6dcd6','#138f93')+list(38,104,280,[[L('Level','Nivel'),L('Pass','Pasa')],['MER',L('Pass','Pasa')],[L('Upstream TX','TX de subida'),L('Pass','Pasa')]])]}};
function board(){var b=D.getElementById('dk-board');if(!b)return;$$('.dk-grp',b).forEach(function(g){var t=g.querySelector('.dk-gh text'),n=t?+t.textContent:-1;
 if(ART[n]&&t&&!g.querySelector('.v3-art')){var a=ART[n]();g.classList.add('v3-a','v3-n'+n);g.insertAdjacentHTML('afterbegin','<svg class="v3-art" viewBox="'+a[0]+'" aria-hidden="true">'+a[1]+'</svg>')}
 $$('.dk-n',g).forEach(function(e){var v=e.textContent.replace(/^\s*M[OÓ]DULO?E?\s*/i,'');if(v!==e.textContent)e.textContent=v})})}
/* 4b. Desktop: a course picture opens the earliest lesson in that course that isn't done yet. All done: the first one, to review.
   The start page itself can't be finished, so it is left out. */
function store(k){try{return JSON.parse(localStorage.getItem(k))||{}}catch(e){return{}}}
function resume(g){var done=store('rf-progress').done||{},ids=g.ids.filter(function(i){return i!=='start'&&!/^lab-(?!call|xm2$)/.test(i)&&D.getElementById('m-'+i)}),open=ids.filter(function(i){return!done[i]});
 return{id:open[0]||ids[0],began:open.length<ids.length,all:!open.length}}
var RO=window.ResizeObserver&&new ResizeObserver(function(es){es.forEach(function(e){fitGo(e.target)})});
function fitGo(v){var a=v.parentNode&&v.parentNode.querySelector(':scope>.v3-go');if(!a)return;var r=v.getBoundingClientRect(),q=v.parentNode.getBoundingClientRect();if(!r.width)return;a.style.left=r.left-q.left-v.parentNode.clientLeft+'px';a.style.top=r.top-q.top-v.parentNode.clientTop+'px';a.style.width=r.width+'px';a.style.height=r.height+'px'}
function pics(){((window.RFV2||{}).groups||[]).forEach(function(g){var c=D.querySelector('#dk-board .dk-grp.v3-n'+g.n),v=c&&c.querySelector('.v3-art');if(!v)return;var a=c.querySelector(':scope>.v3-go');
  if(!a){a=D.createElement('a');a.className='v3-go';a.innerHTML='<span></span>';c.appendChild(a);if(RO)RO.observe(v);fitGo(v)}
  var x=resume(g);if(!x.id)return;var code=(RFV2.code||{})[x.id]||'',s=(x.all?L('Review','Repasar'):x.began?L('Continue','Continuar'):L('Start','Empezar'))+': '+code+' '+D.getElementById('m-'+x.id).getAttribute('data-title');
  if(a.getAttribute('href')!=='#'+x.id)a.setAttribute('href','#'+x.id);if(a.firstChild.textContent!==s+' →')a.firstChild.textContent=s+' →';a.setAttribute('aria-label',c.querySelector('h3').textContent+'. '+s)})}
/* 4c. Language, dark mode and field tools: flat shapes that move a little. They press the original controls (hidden by course.css),
   so saving the choice, keeping your place and the tools page all work as before. */
function ctl(){var br=D.querySelector('.top .brand'),ls=D.getElementById('langsw'),mb=br&&br.querySelector('.modebtn'),tp=D.getElementById('tm-pill');if(!br||!ls||!mb||br.querySelector('.v3-lang'))return;
 var mk=function(tag,cls,html){var e=D.createElement(tag);e.className=cls;e.innerHTML=html;if(tag==='button')e.type='button';return e};
 var lang=mk('div','v3-lang'+(ES?' es':''),'<i></i><button type="button" lang="en" aria-label="English">EN</button><button type="button" lang="es" aria-label="Español">ES</button>');lang.setAttribute('role','group');lang.setAttribute('aria-label',L('Language','Idioma'));
 $$('button',lang).forEach(function(b,i){var cur=!!i===ES;b.setAttribute('aria-pressed',cur);b.onclick=function(){if(cur||lang.busy)return;lang.busy=1;lang.classList.toggle('es',!!i);setTimeout(function(){ls.click()},matchMedia('(prefers-reduced-motion:reduce)').matches?0:230)}});
 addEventListener('pageshow',function(){lang.busy=0;lang.classList.toggle('es',ES)});
 var mode=mk('button','v3-mode','<svg viewBox="0 0 24 24" aria-hidden="true"><defs><mask id="v3moon"><rect width="24" height="24" fill="#fff"/><circle class="bite" cx="17" cy="7.5" r="7" fill="#000"/></mask></defs><g class="rays">'+[0,45,90,135,180,225,270,315].map(function(a){return'<path d="M12 2.2V4.4" transform="rotate('+a+' 12 12)"/>'}).join('')+'</g><g class="orb" mask="url(#v3moon)"><circle cx="12" cy="12" r="8.2"/></g></svg>');
 function say(){var dark=D.documentElement.getAttribute('data-mode')==='dark',s=dark?L('Light mode','Modo claro'):L('Dark mode','Modo oscuro');mode.setAttribute('aria-label',s);mode.title=s}
 mode.onclick=function(){mb.click();say()};say();new MutationObserver(say).observe(D.documentElement,{attributes:true,attributeFilter:['data-mode']});
 var tools=mk('a','v3-tools','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 12.2h17V19a1 1 0 0 1-1 1h-15a1 1 0 0 1-1-1z"/><path d="M10.2 12.2v2.4h3.6v-2.4"/><g class="lid"><path d="M3.5 12.2V9.4a1.4 1.4 0 0 1 1.4-1.4h14.2a1.4 1.4 0 0 1 1.4 1.4v2.8"/><path d="M8.6 8V6a1.4 1.4 0 0 1 1.4-1.4h4A1.4 1.4 0 0 1 15.4 6v2"/></g></svg><span>'+L('Field tools','Herramientas')+'</span>');
 tools.href=tp&&tp.getAttribute('href')||(ES?'training-es.html':'training.html')+'?tools';tools.setAttribute('aria-label',L('Field tools','Herramientas'));
 br.appendChild(mode);br.appendChild(tools);br.appendChild(lang)
 /* the cap in front of the name, drawn here so its tassel can swing on the way home (Dillon, Dec 29). Same drawing as cap() in tools/mkicons.py */
 var hm=br.querySelector('.homelink');if(hm){var cs=mk('span','','<svg class="v3-cap" viewBox="0 0 64 64" aria-hidden="true"><path class="bd" d="M32 11.5 60 25 32 38.5 4 25Z"/><path class="bs" d="M16 35.6 32 43.3 48 35.6V45.5C48 52.5 16 52.5 16 45.5Z"/><g class="ts"><path d="M57.5 26.5V43"/><circle cx="57.5" cy="46.5" r="3.9"/></g></svg>').firstChild,ts=cs.querySelector('.ts');
  hm.parentNode.insertBefore(cs,hm);hm.parentNode.classList.add('hascap');
  hm.addEventListener('click',function(){cs.classList.remove('swing');ts.getBoundingClientRect();cs.classList.add('swing')});ts.addEventListener('animationend',function(){cs.classList.remove('swing')})}
 /* inside Homerun (html.infr): follow its dark mode and language, and keep the person's account when the language changes */
 if(!D.documentElement.classList.contains('infr'))return;
 var dk=function(){return D.documentElement.getAttribute('data-mode')==='dark'};
 ls.addEventListener('click',function(){var t=new URLSearchParams(location.search).get('t');ls.setAttribute('href',ls.getAttribute('href').split(/[?#]/)[0]+'?'+(TM?'tools&':'')+'m='+(dk()?'dark':'light')+(ES?'&lang=en':'')+(t?'&t='+encodeURIComponent(t):''))},true);
 /* leaving the Cable Academy page only hides this frame (Dillon, Dec 25): stop anything with sound, and don't let auto-play start while hidden. Playing again is up to the tech. */
 (function(){var all=[],away=false,p0=HTMLMediaElement.prototype.play;
 HTMLMediaElement.prototype.play=function(){if(all.indexOf(this)<0)all.push(this);if(away&&!this.muted)return Promise.reject(new DOMException('hidden','AbortError'));return p0.apply(this,arguments)};
 function set(v){if(v===away)return;away=window.__rfAway=v;document.dispatchEvent(new Event('visibilitychange'));if(v)all.forEach(function(m){if(!m.paused&&!m.muted)m.pause()})}
 if(window.IntersectionObserver)new IntersectionObserver(function(l){set(!l[l.length-1].isIntersecting)}).observe(document.documentElement)})();
 addEventListener('message',function(e){if(e.source!==window.parent||!e.data)return;var m=e.data.rfMode,l=e.data.rfLang;if((m==='dark'||m==='light')&&(m==='dark')!==dk())mb.click();if((l==='en'||l==='es')&&(l==='es')!==ES)ls.click()})}
/* 5. The scan on the home page: color by frequency */
function scan(){var S=[[0,255,122,60],[.1,250,150,60],[.101,38,196,120],[.45,20,190,140],[.72,16,160,190],[1,74,128,245]];
 $$('.dk-svg rect').forEach(function(r){var f=+r.getAttribute('fill-opacity');if(!r.getAttribute('height')||r.hasAttribute('data-bad'))return;var t=((+r.getAttribute('x')+ +r.getAttribute('width')/2)-40)/1360,i=1;if(+r.getAttribute('width')>120)return;while(i<S.length-1&&t>S[i][0])i++;var a=S[i-1],b=S[i],k=(t-a[0])/(b[0]-a[0]);r.style.fill='rgb('+[1,2,3].map(function(j){return Math.round(a[j]+(b[j]-a[j])*k)}).join(',')+')'})}
function titles(){$$('.nav a,.nav .ngrp,.mhead h2,section.mod .card>h3,section.mod .card h4,.pnav button,.mbar .mb-mid b,.vo .vot b,.dk-fly,.dk-go,.pclay').forEach(plain)}
/* Sidebar in two parts: the main course (0 to 5), then a divider and Advanced 6, Expert 7, Reference 8 (Dillon, Dec 22; Reference moved to the end Dec 26) */
function split(){var nav=D.getElementById('nav');if(!nav||nav.querySelector('.npart'))return;var tool=nav.querySelector('.navtool'),g=$$('.ngrp',nav).filter(function(e){return/^\D*6\b/.test(e.textContent)})[0];if(!tool||!g)return;
 var mk=function(t){var e=D.createElement('div');e.className='npart';e.textContent=t;return e},two=mk(L('Advanced and reference','Avanzado y referencia'));two.classList.add('two');
 tool.insertBefore(mk(L('Main course','Curso principal')),tool.firstChild);nav.insertBefore(two,g)}
function ready(){try{localStorage.removeItem('rf-left')}catch(e){}groups();titles();split();ctl();scan();board();pics();var b=D.getElementById('dk-board');if(b)new MutationObserver(function(){board();pics()}).observe(b,{childList:true,subtree:true});addEventListener('hashchange',pics);addEventListener('rf-synced',pics);
 addEventListener('hashchange',function(){setTimeout(titles,40)});setTimeout(titles,700);window.RFV3.video()}
window.RFV3={ready:ready,groupOf:OF};
})();

/* Landing video: plays once, muted, on arrival and rests on its last frame (the whole band plan). A still picture for reduced motion or data saver. */
window.RFV3.video=function(){var D=document,R=D.documentElement;R.classList.add('hv');
var HV={poster:'training-vid/landing.jpg',wide:'training-vid/landing.mp4',phone:'training-vid/landing-phone.mp4'};
var still=matchMedia('(prefers-reduced-motion: reduce)').matches||!!(navigator.connection&&navigator.connection.saveData);
[].forEach.call(D.querySelectorAll('.dk-hero,#m-start>.hero.mhead'),function(h){
 var phone=h.classList.contains('mhead'),s=D.createElement('div'),v=D.createElement('video'),seen=false,done=false;v.addEventListener('ended',function(){done=true});s.className='hv-stage';s.setAttribute('aria-hidden','true');
 v.muted=v.playsInline=true;v.setAttribute('muted','');v.setAttribute('playsinline','');v.preload='none';v.poster=HV.poster;s.appendChild(v);h.insertBefore(s,h.firstChild);
 function quiet(){[].forEach.call(h.querySelectorAll('.dk-bgvid,.rf-bgvid'),function(o){if(o.getAttribute('src')!=='data:,')o.src='data:,'})}quiet();setTimeout(quiet,0);D.addEventListener('DOMContentLoaded',quiet); /* the earlier hidden loop: don't download it as well */
 function size(){if(!h.offsetParent)return;var m=h.closest('main')||D.body,r=h.getBoundingClientRect(),q=m.getBoundingClientRect(),l=0,W=R.clientWidth;
  if(!phone){var n=D.elementFromPoint(4,innerHeight/2);while(n&&n!==D.body){var b=n.getBoundingClientRect();if(b.left<=0&&b.width>150&&b.width<420&&b.height>innerHeight*.6){l=b.right;break}n=n.parentElement}}
  var c=h.querySelector('.dk-scan');if(c)s.style.setProperty('--hb',(c.offsetHeight-1)+'px');
  s.style.setProperty('--hl',(l-r.left)+'px');s.style.setProperty('--hw',(W-l)+'px');s.style.setProperty('--ht',(q.top-r.top)+'px')}
 function sync(){if(done)return;var on=seen&&!still&&!D.hidden&&!window.__tourOn&&h.offsetParent;if(!on){v.pause();return}if(!v.src)v.src=phone?HV.phone:HV.wide;var p=v.play();if(p&&p.catch)p.catch(function(){})}
 new IntersectionObserver(function(e){seen=e[e.length-1].isIntersecting;size();sync()}).observe(h);D.addEventListener('visibilitychange',sync);
 new ResizeObserver(size).observe(h);new ResizeObserver(size).observe(D.body);addEventListener('resize',size);setInterval(sync,1000);size()})};

/* Line icons instead of emoji inside the lessons (Dillon, Dec 23). An emoji standing alone becomes an icon; in front of words it goes,
   except the ones that carry the meaning (pass, fail, warning, not allowed). Text that scripts write later is handled too. */
(function(){
var D=document,P={
ok:'<circle cx="12" cy="12" r="9"/><path d="M8 12.5l3 2.5 5-5.5"/>',no:'<circle cx="12" cy="12" r="9"/><path d="M9 9l6 6M15 9l-6 6"/>',warn:'<path d="M12 4l9 15.5H3z"/><path d="M12 10v4M12 16.800h.01"/>',ban:'<circle cx="12" cy="12" r="9"/><path d="M5.700 5.700l12.600 12.600"/>',
house:'<path d="M4 11l8-6.5L20 11M6 9.5V20h12V9.5M10 20v-5.5h4V20"/>',bldg:'<rect x="5" y="3" width="14" height="18" rx="1.5"/><path d="M9 7.5h1M14 7.5h1M9 11.5h1M14 11.5h1M11 21v-4.5h2V21"/>',light:'<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.600 5.600l2.200 2.200M16.200 16.200l2.200 2.200M5.600 18.400l2.200-2.200M16.200 7.800l2.200-2.200"/>',
box:'<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9"/>',sig:'<path d="M5 20v-4M10 20v-8M15 20V8M20 20V4"/>',plug:'<path d="M9 3v4M15 3v4M7 7h10v4a5 5 0 01-10 0zM12 16v5"/>',split:'<path d="M4 12h6M10 12c4 0 4-6 10-6M10 12c4 0 4 6 10 6"/><circle cx="10" cy="12" r="1.5"/>',ant:'<path d="M12 12v9M8.5 8.5a5 5 0 017 0M5.5 5.5a9 9 0 0113 0"/><circle cx="12" cy="11" r="1.200"/>',
phone:'<rect x="7" y="2.5" width="10" height="19" rx="2"/><path d="M11 18.5h2"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',truck:'<path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="1.800"/><circle cx="17" cy="17.5" r="1.800"/>',
tool:'<path d="M14.700 6.300a4 4 0 00-5.400 5.400L3 18l3 3 6.300-6.300a4 4 0 005.400-5.400l-2.5 2.5-2.400-.6-.6-2.400z"/>',list:'<rect x="6" y="4" width="12" height="17" rx="2"/><path d="M9 4V3h6v1M9 11h6M9 15h4"/>',test:'<rect x="6" y="4" width="12" height="17" rx="2"/><path d="M9 4V3h6v1M9 13l2 2 4-4.5"/>',cone:'<path d="M10.5 4h3L18 19H6zM4 19.5h16M8.700 10h6.600M7.5 14.5h9"/>',again:'<path d="M4 12a8 8 0 0114-5.300M18 3v4h-4M20 12a8 8 0 01-14 5.300M6 21v-4h4"/>',
tv:'<rect x="3" y="5" width="18" height="12" rx="2"/><path d="M8 21h8M12 17v4"/>',grid:'<rect x="4" y="4" width="7" height="7" rx="1"/><rect x="13" y="4" width="7" height="7" rx="1"/><rect x="4" y="13" width="7" height="7" rx="1"/><path d="M14 14l5 5M19 14l-5 5"/>',gauge:'<path d="M4 16a8 8 0 1116 0M12 16l4-5"/><circle cx="12" cy="16" r="1.200"/>',video:'<rect x="3" y="7" width="12" height="10" rx="2"/><path d="M15 11l6-3v8l-6-3"/>',
person:'<circle cx="12" cy="8" r="3.5"/><path d="M5 20c.7-4 3.5-6 7-6s6.300 2 7 6"/>',bolt:'<path d="M13 3L5 13.5h6.5L10.5 21 19 10h-6.5z"/>',door:'<path d="M6 21V3h11v18M3.5 21h17M13.5 12h.01"/>',wall:'<rect x="3" y="5" width="18" height="14" rx="1"/><path d="M3 9.700h18M3 14.300h18M9 5v4.700M15 5v4.700M12 9.700v4.600M9 14.300V19M15 14.300V19"/>',drop:'<path d="M12 3.5s6 6.700 6 11a6 6 0 01-12 0c0-4.300 6-11 6-11z"/>',
node:'<circle cx="12" cy="12" r="3"/><path d="M12 9V4M12 15v5M9 12H4M15 12h5"/>',amp:'<path d="M6 5l13 7-13 7z"/>',tap:'<rect x="6" y="4" width="12" height="9" rx="2"/><path d="M9 13v7M12 13v7M15 13v7"/>',spk:'<path d="M4 9.5h3.5L12 5.5v13L7.5 14.5H4zM15.5 9a4 4 0 010 6M18 6.5a8 8 0 010 11"/>',mute:'<path d="M4 9.5h3.5L12 5.5v13L7.5 14.5H4zM16 9.5l5 5M21 9.5l-5 5"/>',chat:'<path d="M4 5h16v11H11l-4.5 4v-4H4z"/><path d="M9.5 9.300a2.5 2.5 0 114 2c-.9.600-1.5 1-1.5 1.700M12 14h.01"/>',
up:'<path d="M12 20V6M6 11l6-6 6 6M5 3h14"/>',rain:'<path d="M7 14a4 4 0 01.5-8 5.5 5.5 0 0110.300 1.700A3.200 3.200 0 0117 14zM8 17l-1 3M12.5 17l-1 3M17 17l-1 3"/>',mid:'<path d="M3 12h18M7 8l-4 4 4 4M17 8l4 4-4 4M12 5v14"/>',drill:'<path d="M3 6h11v5H8v6H5v-6H3zM14 7.5h4M18 8.5h4"/>',paw:'<circle cx="7" cy="10" r="1.700"/><circle cx="12" cy="7.5" r="1.700"/><circle cx="17" cy="10" r="1.700"/><path d="M8 17.5c0-2.5 1.800-4.5 4-4.5s4 2 4 4.5c0 2-2.5 1-4 1s-4 1-4-1z"/>',lift:'<path d="M3 12h18M6 8v8M18 8v8M3.5 10v4M20.5 10v4"/>',note:'<path d="M5 4h10l4 4v12H5zM14 4v5h5M8.5 13h7M8.5 16.5h4"/>',
gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.300 5.300l2.100 2.100M16.600 16.600l2.100 2.100M5.300 18.700l2.100-2.100M16.600 7.400l2.100-2.100"/>',cloud:'<path d="M7 18a4 4 0 01.5-8 5.5 5.5 0 0110.300 1.700A3.200 3.200 0 0117 18z"/>',rule:'<path d="M3 15L15 3l6 6L9 21zM7 11l2 2M10 8l2 2M13 5l2 2"/>',road:'<path d="M8 4L4 20M16 4l4 16M12 5v2M12 11v2M12 17v2"/>',dot:'<circle cx="12" cy="12" r="4"/>',cam:'<path d="M4 8h3.5L9 6h6l1.5 2H20v11H4z"/><circle cx="12" cy="13" r="3.5"/>'},
M={'✅':'ok','❌':'no','⚠':'warn','🚫':'ban','⛔':'ban','🛑':'ban','📵':'ban','🏠':'house','🏡':'house','🏚':'house','🏢':'bldg','💡':'light','🔆':'light','📦':'box','📶':'sig','🔌':'plug','🔀':'split','📡':'ant','📱':'phone','🌐':'globe','⏳':'clock','⏱':'clock','🚚':'truck','🚗':'truck','🔧':'tool','🧰':'tool','🛠':'tool','🔩':'drill','🪛':'drill','🧪':'test','📋':'list','🚧':'cone','♻':'again','🔁':'again','📺':'tv','🧩':'grid','🐢':'gauge','🎥':'video','🎬':'video','🧑':'person','👷':'person','⚡':'bolt','🚪':'door','🧱':'wall','💧':'drop','🔴':'node','🔺':'amp','🟪':'tap','🔊':'spk','🔈':'spk','🔉':'spk','🔇':'mute','💭':'chat','🔝':'up','🌧':'rain','⛈':'rain','↔':'mid','🐕':'paw','🐶':'paw','🐾':'paw','🏋':'lift','🦵':'lift','📝':'note','⚙':'gear','☁':'cloud','📷':'cam','🪜':'tool','🏘':'house','📏':'rule','🛣':'road'},
KEEP={ok:1,no:1,warn:1,ban:1},ASIS={gear:1,cloud:1},
/* pictographs that are ordinary symbols here: leave them */
SKIP='©®™‼⁉ℹ↔↕↖↗↘↙↩↪▪▫▶◀◻◼◽◾✓✔✕✖✗✘★☆☎♀♂⤴⤵〰',
RX=/(?:\p{Extended_Pictographic}|[\u{1F1E6}-\u{1F1FF}])[\uFE0F\u{1F3FB}-\u{1F3FF}]*(?:\u200D\p{Extended_Pictographic}[\uFE0F\u{1F3FB}-\u{1F3FF}]*)*/gu,NS='http://www.w3.org/2000/svg';
function has(s){RX.lastIndex=0;var m;while(m=RX.exec(s))if(SKIP.indexOf(m[0][0])<0||/\uFE0F/.test(m[0])&&'↔'.indexOf(m[0][0])>=0)return true;return false}
function key(e){return M[e.replace(/[\uFE0F\u{1F3FB}-\u{1F3FF}]/gu,'')]||M[String.fromCodePoint(e.codePointAt(0))]}
function icon(k){return'<svg class="ei ei-'+k+'" viewBox="0 0 24 24" aria-hidden="true">'+P[k]+'</svg>'}
function bare(e){return SKIP.indexOf(e[0])>=0&&!(e[0]==='↔'&&/\uFE0F/.test(e))}
function text(n){var s=n.nodeValue,p=n.parentNode;if(!p||!has(s))return;
 if(p.closest('svg')){svgText(n,p);return}
 if(p.closest('script,style,select,textarea,.ei'))return;
 var rest=s.replace(RX,function(e){return bare(e)?e:''}).trim(),f=D.createDocumentFragment(),i=0,m,out='';
 var quiet=p.closest('h2,h3,.sc-links,.tu-sc');
 function push(t){if(t)f.appendChild(D.createTextNode(t))}
 RX.lastIndex=0;while(m=RX.exec(s)){var e=m[0];if(bare(e))continue;var k=key(e),lead=s.slice(i,m.index);i=m.index+e.length;
  if(e[0]==='⬇'||e[0]==='⬆'){push(lead+(e[0]==='⬇'?'↓':'↑'));continue}
  push(lead);
  if(!rest&&!quiet&&!(p.childNodes.length>1&&/^(B|H3|H4|P)$/.test(p.nodeName)&&!KEEP[k]))k=k||'dot';else if(quiet||!(KEEP[k]||ASIS[k])){while(s[i]===' ')i++;continue}
  var w=D.createElement('span');w.innerHTML=icon(k);f.appendChild(w.firstChild)}
 push(s.slice(i));p.replaceChild(f,n)}
function svgText(n,t){var s=n.nodeValue,rest=s.replace(RX,function(e){return bare(e)?e:''}).trim(),e;RX.lastIndex=0;e=RX.exec(s);if(!e)return;var k=key(e[0]);
 if(rest||!k){n.nodeValue=s.replace(RX,function(q){return bare(q)?q:q[0]==='⬇'?'↓':q[0]==='⬆'?'↑':KEEP[key(q)]&&q[0]==='⚠'?'':''}).replace(/^\s+/,'');return}
 if(t.nodeName!=='text'){n.nodeValue='';return}
 var z=(parseFloat(getComputedStyle(t).fontSize)||16)*1.150,x=+t.getAttribute('x')||0,y=+t.getAttribute('y')||0,a=getComputedStyle(t).textAnchor,g=D.createElementNS(NS,'svg');
 g.setAttribute('viewBox','0 0 24 24');g.setAttribute('class','ei-s '+(t.getAttribute('class')||''));g.setAttribute('x',a==='middle'?x-z/2:a==='end'?x-z:x);g.setAttribute('y',y-z*.86);g.setAttribute('width',z);g.setAttribute('height',z);if(t.getAttribute('transform'))g.setAttribute('transform',t.getAttribute('transform'));
 g.innerHTML=P[k];n.nodeValue='';t.parentNode.insertBefore(g,t.nextSibling)}
function walk(r){if(r.nodeType===3){text(r);return}if(r.nodeType!==1||r.closest('script,style'))return;
 var w=D.createTreeWalker(r,4),a=[],n;while(n=w.nextNode())if(has(n.nodeValue))a.push(n);a.forEach(text);
 [].forEach.call(r.querySelectorAll('.tu-line>div[data-i]'),function(e){var k=key(e.getAttribute('data-i'));e.removeAttribute('data-i');e.insertAdjacentHTML('afterbegin','<span class="ei-p">'+icon(k||'dot')+'</span>')})}
function go(){[].forEach.call(D.querySelectorAll('section.mod'),function(s){walk(s);
 new MutationObserver(function(l){l.forEach(function(m){if(m.type==='characterData')text(m.target);else[].forEach.call(m.addedNodes,walk)})}).observe(s,{childList:true,subtree:true,characterData:true})})}
if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',go);else go();
})();
