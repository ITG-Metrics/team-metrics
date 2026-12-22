/* December 2026 update of the RF course. Loaded by training.html and training-es.html in <head>.
   It only does something when course-version.js says 'new', so the classic course is always one word away. */
(function(){
var v=window.RF_VERSION||'classic';
try{var q=/[?&]version=(polished|new|classic|auto)\b/.exec(location.search);if(q)q[1]==='auto'?localStorage.removeItem('rf-version'):localStorage.setItem('rf-version',q[1]);v=localStorage.getItem('rf-version')||v}catch(e){}
if(v!=='new'&&v!=='polished')return;
document.documentElement.classList.add('v2');
/* 'polished' = everything in 'new' plus one more layer of styling */
if(v==='polished'){document.documentElement.classList.add('v3');document.write('<link rel="stylesheet" href="course-v3.css?v=6"><script src="course-v3.js?v=8"><\/script><script defer src="ribbon.js?v=1"><\/script>');
/* the new phone version: RF_PHONE in course-version.js, or ?phone=new / old / auto on one device */
var ph=window.RF_PHONE||'old';try{var q2=/[?&]phone=(new|old|auto)\b/.exec(location.search);if(q2)q2[1]==='auto'?localStorage.removeItem('rf-phone'):localStorage.setItem('rf-phone',q2[1]);ph=localStorage.getItem('rf-phone')||ph}catch(e){}
if(ph==='new')document.write('<link rel="stylesheet" href="course-phone.css?v=2"><script src="course-phone.js?v=2"><\/script>')}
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
var ADD={0:['xm-setup','xm-home'],1:['xm-docsis','ck-1'],2:['xm-drop','ck-2'],3:['xm-spectrum','xm-ofdm','xm-ingress','xm-settings','lab-xm2','ck-3'],4:['xm-speed','lab-call'],7:['xm-maint']};
var LAST=['leave','xm-jobs','skills','quiz'];
var COUNT=['xm-setup','xm-home','xm-docsis','xm-drop','xm-spectrum','xm-ofdm','xm-ingress','xm-settings','xm-speed','xm-jobs'];
/* Dec 22 (Dillon): section 4's checkpoint and the break-the-drop sandbox are out to cut repetition; the virtual trouble call now has the checkpoint's goal.
   drop-sandbox.html is still in the folder, so it can come back later under Field tools. */
var CK=['ck-1','ck-2','ck-3'];
var NEW={
 'ck-1':['🚐',L('Checkpoint: how cable works','Prueba práctica: cómo funciona el cable'),L('Two trouble calls using only what you’ve learned so far: levels, loss, and which way the signal goes. Score 80 or better on two calls.','Dos llamadas usando solo lo que ya aprendiste: niveles, pérdida y hacia dónde va la señal. Saca 80 o más en dos llamadas.')],
 'ck-2':['🚐',L('Checkpoint: build it right','Prueba práctica: hazlo bien'),L('Drops, fittings, ground blocks and lockboxes. Score 80 or better on two calls.','Drops, conectores, ground blocks y lockboxes. Saca 80 o más en dos llamadas.')],
 'ck-3':['🚐',L('Checkpoint: read the meter','Prueba práctica: lee el medidor'),L('Let the scan tell you where to look. Score 80 or better on two calls.','Deja que el escaneo te diga dónde buscar. Saca 80 o más en dos llamadas.')],
 skills:['🏅',L('Skills test','Examen práctico'),L('Five trouble calls from anywhere in the course. You need an average of 80. Then take the final quiz.','Cinco llamadas de cualquier parte del curso. Necesitas un promedio de 80. Después haz el examen final.')],
 'lab-call':['🚐',L('Virtual trouble call','Llamada virtual'),L('Put the whole section to work. Score 80 or better on three different calls to finish it, then practice as much as you want: 32 cases, 18 houses and 14 apartments.','Pon en práctica toda la sección. Saca 80 o más en tres llamadas distintas para completarla y luego practica todo lo que quieras: 32 casos, 18 casas y 14 apartamentos.')],
 'lab-xm2':['📱',L('XM2 practice meter','Medidor XM2 de práctica'),L('Nine tasks on a simulated meter, then free practice on random houses.','Nueve tareas en un medidor simulado y práctica libre con casas al azar. Esta herramienta está en inglés por ahora.')]};
var SRC=function(id){return id==='lab-xm2'?'xm2-practice.html?in=1&v=7':(ES?'trouble-call-es.html':'trouble-call.html')+'?in=1&v=7'+(id==='lab-call'?'':'&set='+id)};

/* ---------- the customer problem that opens each module ---------- */
var HOOK={
 uniform:['“Who is that at my door?”','“¿Quién está en mi puerta?”'],
 ladder:['The drop is 18 feet up and it rained an hour ago. How do you get there safely?','El drop está a 18 pies y llovió hace una hora. ¿Cómo subes sin peligro?'],
 maps:['You need to know which amp feeds this house. Where do you look?','Necesitas saber qué amplificador alimenta esta casa. ¿Dónde lo buscas?'],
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
var METER={maps:'xm-home',talk:'xm-docsis',quality:'xm-docsis',windows:'xm-docsis',pixel:'xm-docsis',upstream:'xm-docsis',drop:'xm-drop',scan:'xm-spectrum',impairments:'xm-spectrum',split:'xm-settings',iscan:'xm-ingress',pht:'xm-ofdm',fdx:'xm-ofdm',localize:'xm-drop',wifi:'xm-speed',leave:'xm-jobs'};

/* long pages in parts: number of cards in each part, and its name */
var PARTS={
 pht:[[2,L('How to read it','Cómo leerlo')],[3,L('Cases 1–3','Casos 1–3')],[9,L('Flux, WAN Score, overrides','Flux, WAN Score, excepciones')]],
 windows:[[3,L('RX, TX and MER','RX, TX y MER')],[9,L('OFDM and too hot','OFDM y nivel alto')]],
 wifi:[[3,L('Test it','Pruébalo')],[9,L('Fix it','Arréglalo')]],
 equip:[[2,L('Plans and gateways','Planes y gateways')],[9,L('Lights, TV and pods','Luces, TV y pods')]],
 moca:[[4,L('How it works','Cómo funciona')],[9,L('Fix it','Arréglalo')]],
 ladder:[[3,L('The ladder','La escalera')],[9,L('Truck and street','Camioneta y calle')]]};

var V=window.RFV2={es:ES,phone:PHONE,blurbs:{},icons:{}};
Object.keys(NEW).forEach(function(id){V.blurbs[id]=NEW[id][2];V.icons[id]=NEW[id][0]+' '});

V.setup=function(G,NOPROG){
 var by={};G.forEach(function(g){by[g.n]=g});
 Object.keys(ADD).forEach(function(n){if(by[n])by[n].ids=by[n].ids.concat(ADD[n])});by[5].ids=LAST.slice();
 for(var i=G.length-1;i>=0;i--)if(G[i].n>8)G.splice(i,1);
 COUNT.concat(CK,['skills','lab-call']).forEach(function(id){delete NOPROG[id]});['lab-drop','lab-xm2'].forEach(function(id){NOPROG[id]=1});
 // someone who was already partway through keeps the exam rules they started with
 var p=get('rf-progress',{});if(!localStorage.getItem('rf-v2')){put('rf-v2',{legacy:Object.keys(p.done||{}).length>0?1:0})}
 V.legacy=!!get('rf-v2',{}).legacy;V.isNew=function(id){return COUNT.concat(CK,['skills','lab-call']).indexOf(id)>=0};
 ['lab-drop','ck-4'].forEach(function(id){var s=$('m-'+id);if(s)s.remove()});
 // create what's missing, then put the sections in course order
 var pn=$('pnav');
 Object.keys(NEW).forEach(function(id){var s=$('m-'+id),n=NEW[id];if(!s){s=h('section','mod adv xmt');s.id='m-'+id;pn.parentNode.insertBefore(s,pn)}
  s.setAttribute('data-title',n[1]);s.innerHTML='<div class="mhead"><span class="tag"></span><h2>'+n[0]+' '+n[1]+'</h2><p>'+n[2]+'</p></div><p class="labl"><a href="'+SRC(id).replace('in=1&','')+'">'+L('Open it full screen','Abrir en pantalla completa')+'</a></p><iframe class="v2f" title="'+n[1]+'"></iframe><div class="card qc" hidden></div>'});
 G.forEach(function(g){g.ids.forEach(function(id){var s=$('m-'+id);if(s)pn.parentNode.insertBefore(s,pn)})});
 // customer problem and meter link in each lesson
 Object.keys(HOOK).forEach(function(id){var m=document.querySelector('#m-'+id+' .mhead h2');if(m)m.insertAdjacentHTML('beforebegin','<p class="v2-hook">'+HOOK[id][ES?1:0]+'</p>')});
 V.code={};G.forEach(function(g){g.ids.forEach(function(id,i){V.code[id]=g.n+'.'+(i+1)})});V.groups=G;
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
V.pass=function(id){if(window.__rfDone)window.__rfDone(id)};
V.skill=function(avg){if(avg>(CALLS.skill||0)){CALLS.skill=avg;put('rf-calls',CALLS);sync()}};
V.call=function(c){CALLS.n++;CALLS.sum+=c.score;['spot','cause','proof','rescan','second'].forEach(function(k){if(c[k])CALLS[k]=(CALLS[k]||0)+1});put('rf-calls',CALLS);sync()};
/* what they miss, next to their progress. Separate request on purpose: until the new Index rules are published the
   database refuses these two fields, and the normal progress save must not be affected. */
var st=0,off=false;
function sync(){if(!V.sy||!V.sy.url||off)return;clearTimeout(st);st=setTimeout(function(){
 var m={},c={};Object.keys(MISS).slice(0,80).forEach(function(k){m[k]={integerValue:String(MISS[k])}});
 ['n','spot','cause','proof','rescan','second','skill'].forEach(function(k){c[k]={integerValue:String(CALLS[k]||0)}});c.avg={integerValue:String(CALLS.n?Math.round(CALLS.sum/CALLS.n):0)};
 fetch(V.sy.url+'&updateMask.fieldPaths=miss&updateMask.fieldPaths=calls',{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify({fields:{miss:{mapValue:{fields:m}},calls:{mapValue:{fields:c}}}})}).then(function(r){if(r.status===403)off=true}).catch(function(){})},2500)}

/* ---------- page parts ---------- */
var PT={};
function part(id,k,go){var p=PT[id];if(!p)return;p.at=k;p.kids.forEach(function(x){x[0].classList.toggle('v2-off',x[1]!==k)});$$('button',p.bar).forEach(function(b,i){b.setAttribute('aria-selected',i===k);b.classList.toggle('on',i===k)});steps();if(go)to(p.bar);dispatchEvent(new Event('resize'))}
function parts(){Object.keys(PARTS).forEach(function(id){var s=$('m-'+id);if(!s)return;var kids=$$(':scope > *',s).filter(function(e){return!/^(STYLE|SCRIPT)$/.test(e.tagName)&&!e.matches('.mhead,.vo,[class*=voice],[class*=vbar],.scriptbtn,.script,.rf-end')}),cfg=PARTS[id],n=0,k=0,out=[];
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
function steps(){var P=$('prev'),N=$('next'),p=PT[here()];if(!LBL||!P||!N)return;
 var put1=function(b,s){b.textContent=s.replace(/\p{Extended_Pictographic}[\uFE0F\u200D]*\s*/gu,'')};
 put1(N,p&&p.at<p.n-1?L('Next part: ','Parte siguiente: ')+p.names[p.at+1]+' →':LBL[1]);
 put1(P,p&&p.at>0?'← '+L('Part ','Parte ')+p.at+': '+p.names[p.at-1]:LBL[0]);
 [['.fnav.pv',P],['.fnav.nx',N]].forEach(function(x){var b=document.querySelector(x[0]),f=b&&b.querySelector('.fl'),s=x[1].textContent.replace(/[←→]/g,'').trim();if(f){f.textContent=s;b.title=s}});
 var m=document.querySelector('.mbar .mb-mid small');if(m){m.textContent=(p?L('Part ','Parte ')+(p.at+1)+L(' of ',' de ')+p.n+' · ':'')+m.textContent.replace(/^Parte? \d+ (of|de) \d+ · /,'')}}
function stepping(){var P=$('prev'),N=$('next');if(!P||!N)return;
 document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('#next,#prev,.mb-nx,.mb-pv');if(!b)return;var d=b.matches('#next,.mb-nx')?1:-1,id=here(),p=PT[id];
  if(p&&p.at+d>=0&&p.at+d<p.n){e.preventDefault();e.stopImmediatePropagation();part(id,p.at+d,true);return}
  WAY=d;setTimeout(function(){WAY=0},400)},true);
 function arrive(){LBL=[P.textContent,N.textContent];var id=here(),p=PT[id];if(p&&WAY)part(id,WAY>0?0:p.n-1);else steps();WAY=0}
 addEventListener('hashchange',arrive);arrive();
 var u=window.__mbarUpd;if(u)window.__mbarUpd=function(){u();steps()}}

/* ---------- search ---------- */
var IX=null;
function index(){IX=[];V.groups.forEach(function(g){g.ids.forEach(function(id){var s=$('m-'+id);if(!s)return;var t=s.getAttribute('data-title'),lead=s.querySelector('.mhead p:not(.v2-hook)');IX.push({id:id,t:t,h:'',x:(lead?lead.textContent:''),el:null});
 $$('.card:not(.qc)',s).forEach(function(c){var hd=c.querySelector('h3,h4');if(!hd&&!c.textContent.trim())return;var y=c.cloneNode(true);$$('style,script,svg,button',y).forEach(function(z){z.remove()});IX.push({id:id,t:t,h:hd?hd.textContent.replace(/^\d+\s*·\s*/,''):'',x:y.textContent.replace(/\s+/g,' ').trim(),el:c})})})})}
var norm=function(s){return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')};
function find(q){if(!IX)index();var w=norm(q).split(/\s+/).filter(Boolean);if(!w.length)return[];
 return IX.map(function(r){var t=norm(r.t),a=norm(r.h),x=norm(r.x),sc=0;for(var i=0;i<w.length;i++){var re=new RegExp('(^|[^a-z0-9])'+w[i].replace(/[^a-z0-9]/g,'\\$&'));var p=re.test(t)?6:0,b=re.test(a)?8:0,c=re.test(x)?2:0;if(!p&&!b&&!c)return null;sc+=p+b+c+Math.min(3,(x.split(w[i]).length-1)*.4)}if(!r.el&&norm(r.t).indexOf(norm(q))>=0)sc+=6;if(r.id==='glossary')sc-=3;return{r:r,s:sc}}).filter(Boolean).sort(function(a,b){return b.s-a.s}).slice(0,14).map(function(z){return z.r})}
function snip(x,q){var w=norm(q).split(/\s+/)[0],n=norm(x),i=Math.max(0,n.indexOf(w)),a=Math.max(0,i-40);var s=(a?'…':'')+x.slice(a,a+130)+(x.length>a+130?'…':'');return esc(s)}
function searchUI(){
 var o=h('div','v2-s','<div class="v2-sb" role="dialog" aria-modal="true" aria-label="'+L('Search the course','Buscar en el curso')+'"><div class="v2-row"><input id="v2-q" type="search" autocomplete="off" spellcheck="false" placeholder="'+L('Search: ingress, 54, POE filter…','Busca: ingress, 54, filtro POE…')+'" aria-label="'+L('Search the course','Buscar en el curso')+'"><button type="button" data-x>'+L('Close','Cerrar')+'</button></div><div id="v2-r"></div></div>');o.hidden=true;document.body.appendChild(o);
 var inp=o.querySelector('input'),res=o.querySelector('#v2-r'),back=null;
 function draw(){var q=inp.value.trim();if(!q){res.innerHTML='<p>'+L('Search every lesson, meter guide and the glossary.','Busca en todas las lecciones, la guía del medidor y el glosario.')+'</p>';return}var r=find(q);res.innerHTML=r.length?'':'<p>'+L('Nothing found. Try one word, like MER or tap.','No se encontró nada. Prueba una sola palabra, como MER o tap.')+'</p>';
  r.forEach(function(x){var b=h('button','v2-hit','<small>'+(V.code[x.id]||'')+' '+esc(x.t)+'</small><b>'+esc(x.h||x.t)+'</b><span>'+snip(x.x,q)+'</span>');b.type='button';b.onclick=function(){close();go(x)};res.appendChild(b)})}
 function go(x){location.hash=x.id;setTimeout(function(){if(!x.el)return;var p=PT[x.id];if(p)p.kids.forEach(function(k){if(k[0]===x.el||k[0].contains(x.el))part(x.id,k[1])});to(x.el);x.el.classList.add('v2-flash');setTimeout(function(){x.el.classList.remove('v2-flash')},2200)},250)}
 function open(){back=document.activeElement;o.hidden=false;draw();inp.focus();inp.select()}function close(){o.hidden=true;if(back&&back.focus)setTimeout(function(){back.focus({preventScroll:true})},60)}
 V.search=open;V.find=find;inp.addEventListener('input',draw);inp.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();var f=res.querySelector('.v2-hit');if(f)f.click()}});
 o.addEventListener('click',function(e){if(e.target===o||e.target.closest('[data-x]'))close()});
 addEventListener('keydown',function(e){if(e.key==='Escape'&&!o.hidden)close();else if(e.key==='/'&&o.hidden&&!/INPUT|TEXTAREA|SELECT/.test((document.activeElement||{}).tagName||'')){e.preventDefault();open()}});
 var b=h('button','v2-find','<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M16.5 16.5L21 21"/></svg><span>'+L('Search','Buscar')+'</span>');b.type='button';b.onclick=open;var br=document.querySelector('.top .brand');if(br)br.after(b)}

/* ---------- three paths on the start page ---------- */
var JOB=['calls','localize','windows','iscan','pixel','pht','cheat','glossary','lab-xm2'],LAB=['lab-call','lab-xm2'];
var PATHS=[['new',L('New tech','Técnico nuevo'),L('Start here. Everything up to the final exam, in order.','Empieza aquí. Todo hasta el examen final, en orden.')],['job',L('On the job','En el trabajo'),L('Limits, calls and tools, one tap away.','Límites, llamadas y herramientas a un toque.')],['up',L('Level up','Sube de nivel'),L('Advanced, Expert and practice.','Avanzado, Experto y práctica.')]];
function paths(){
 var cur='new';try{cur=localStorage.getItem('rf-path')||'new'}catch(e){}
 function tile(id){var s=$('m-'+id);if(!s)return'';var c=document.querySelector('.mcard[data-id="'+id+'"] .e'),ic=c?c.innerHTML:'';return'<a class="v2-tile" href="#'+id+'"><span aria-hidden="true">'+ic+'</span><span><small>'+(V.code[id]||'')+'</small>'+esc(s.getAttribute('data-title'))+'</span></a>'}
 var boards=[$('dk-board'),$('mgrid')].filter(Boolean),bars=[];
 boards.forEach(function(bd,i){
  var bar=h('div','v2-paths'+(i?' m':' d'),PATHS.map(function(p){return'<button type="button" data-p="'+p[0]+'"><b>'+p[1]+'</b><span>'+p[2]+'</span></button>'}).join('')),ex=h('div','v2-x'+(i?' m':' d'));
  var at=i?(document.querySelector('.layswipe')||bd):bd;at.parentNode.insertBefore(bar,at);at.parentNode.insertBefore(ex,at);bars.push([bar,ex]);
  bar.onclick=function(e){var b=e.target.closest('[data-p]');if(b)set(b.getAttribute('data-p'))}});
 function set(p){cur=p;try{localStorage.setItem('rf-path',p)}catch(e){}document.documentElement.setAttribute('data-path',p);
  bars.forEach(function(b){$$('[data-p]',b[0]).forEach(function(x){x.setAttribute('aria-pressed',x.getAttribute('data-p')===p)});var ids=p==='job'?JOB:p==='up'?LAB:[];
   b[1].innerHTML=ids.length?'<h3>'+(p==='job'?L('Grab it and go','Para usar ya'):L('Practice','Práctica'))+'</h3><div>'+ids.map(tile).join('')+(p==='job'?'<a class="v2-tile" href="'+(ES?'tools-es.html':'tools.html')+'"><span aria-hidden="true">🧰</span><span><small>'+L('Tools','Herramientas')+'</small>'+L('Calculators and checklists','Calculadoras y listas')+'</span></a>':'')+'</div>':''});
  $$('#dk-board .dk-grp').forEach(function(g){var t=g.querySelector('.dk-gh text'),n=t?+t.textContent:-1;g.classList.toggle('v2-off',!show(n,p))});
  $$('#mgrid .mlane').forEach(function(l){var n=+(l.querySelector('.mgrp')||l).getAttribute('data-g');l.classList.toggle('v2-off',!show(n,p))});
  var vis=$$('#mgrid .mlane').map(function(l){return!l.classList.contains('v2-off')});$$('.laydots button').forEach(function(b,i){b.classList.toggle('v2-off',!vis[i])});
  var g=$('mgrid');if(g){g.scrollLeft=0;g.classList.toggle('v2-off',p==='job');g.style.height=''}$$('.laydots,.layswipe').forEach(function(x){x.classList.toggle('v2-off',p==='job')});dispatchEvent(new Event('resize'))}
 function show(n,p){return p==='new'?n>=0&&n<=5:p==='up'?n>=7:n<0}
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

V.ready=function(){
 // whoever passed the old section 4 checkpoint keeps the credit, now on the virtual trouble call (checked again after the saved progress loads). Calls done full screen count too
 [600,4000,12000].forEach(function(t){setTimeout(function(){var d=get('rf-progress',{}).done||{};if((d['ck-4']||Object.keys(get('rf-lab-80',{})).length>=3)&&!d['lab-call'])V.pass('lab-call')},t)});
 parts();stepping();searchUI();
 if(PHONE)$$('#m-stock .tl-tx>p,#m-tools .tl-tx>p').forEach(function(p){p.classList.add('v2-more');p.addEventListener('click',function(){p.classList.toggle('open')})});
 setTimeout(function(){paths();if(!location.hash||location.hash==='#start')scrollTo(0,0)},450);
 function frame(){var s=document.querySelector('section.mod.on'),f=s&&s.querySelector('.v2f');if(!f||f.getAttribute('src'))return;f.addEventListener('load',function(){try{var b=f.contentDocument.body,g=function(){f.style.height=Math.ceil(b.getBoundingClientRect().height)+2+'px'};new ResizeObserver(g).observe(b);g()}catch(e){f.style.height='2200px'}});f.src=SRC(s.id.slice(2))}
 addEventListener('hashchange',function(){setTimeout(function(){frame();fitAll()},30)});frame();if(window.RFV3)RFV3.ready();if(window.RFPH)RFPH.ready();
 if(PHONE){var busy=false;new MutationObserver(function(ms){if(busy)return;busy=true;var d=[];ms.forEach(function(m){var s=m.target.closest&&m.target.closest('svg[viewBox]');if(s&&d.indexOf(s)<0&&s.closest('section.mod.on'))d.push(s)});d.forEach(fit);busy=false}).observe(document.body,{subtree:true,childList:true});setTimeout(fitAll,300);setTimeout(fitAll,1500)}
};
})();
