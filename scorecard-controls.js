/* Team, language, dark mode and field tools for the team scorecards, in the same flat style as the training course (Dec 21, Dillon).
   They press the original switches, which scorecard-polish.css hides, so saved choices work as before. */
(function(){
var D=document,B='https://itg-metrics.github.io/team-metrics/';/* full addresses: Homerun shows a saved copy of this page on its own address */
function mk(tag,cls,html){var e=D.createElement(tag);e.className=cls;e.innerHTML=html;if(tag==='button')e.type='button';return e}
function run(){
 var box=D.querySelector('.snap-bar .toggles'),q=function(s){return box.querySelector(s)};if(!box||q('.sx-lang'))return;
 var still=matchMedia('(prefers-reduced-motion:reduce)').matches,isEs=function(){var b=q('[data-lang-choice=es]');return !!b&&b.getAttribute('aria-pressed')==='true'},isDk=function(){var b=q('[data-theme-choice=dark]');return !!b&&b.getAttribute('aria-pressed')==='true'};
 var tools=mk('a','sx-tools','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 12.2h17V19a1 1 0 0 1-1 1h-15a1 1 0 0 1-1-1z"/><path d="M10.2 12.2v2.4h3.6v-2.4"/><g class="lid"><path d="M3.5 12.2V9.4a1.4 1.4 0 0 1 1.4-1.4h14.2a1.4 1.4 0 0 1 1.4 1.4v2.8"/><path d="M8.6 8V6a1.4 1.4 0 0 1 1.4-1.4h4A1.4 1.4 0 0 1 15.4 6v2"/></g></svg><span></span>');tools.setAttribute('data-no-tr','');
 var lang=mk('div','sx-seg sx-lang','<i></i><button type="button" lang="en" aria-label="English">EN</button><button type="button" lang="es" aria-label="Español">ES</button>');lang.setAttribute('role','group');lang.setAttribute('data-no-tr','');
 var lb=lang.querySelectorAll('button');
 [].forEach.call(lb,function(b,i){b.onclick=function(){if(!!i===isEs())return;lang.classList.toggle('r',!!i);setTimeout(function(){q('[data-lang-choice='+(i?'es':'en')+']').click()},still?0:230)}});
 var mode=mk('button','sx-mode','<svg viewBox="0 0 24 24" aria-hidden="true"><defs><mask id="sxmoon"><rect width="24" height="24" fill="#fff"/><circle class="bite" cx="17" cy="7.5" r="7" fill="#000"/></mask></defs><g class="rays">'+[0,45,90,135,180,225,270,315].map(function(a){return'<path d="M12 2.2V4.4" transform="rotate('+a+' 12 12)"/>'}).join('')+'</g><g class="orb" mask="url(#sxmoon)"><circle cx="12" cy="12" r="8.2"/></g></svg>');mode.setAttribute('data-no-tr','');
 mode.onclick=function(){q('[data-theme-choice='+(isDk()?'light':'dark')+']').click()};
 function say(){var es=isEs(),dk=isDk(),t=dk?(es?'Modo claro':'Light mode'):(es?'Modo oscuro':'Dark mode');
  lang.classList.toggle('r',es);lang.setAttribute('aria-label',es?'Idioma':'Language');lb[0].setAttribute('aria-pressed',!es);lb[1].setAttribute('aria-pressed',es);
  mode.classList.toggle('dk',dk);mode.setAttribute('aria-label',t);mode.title=t;
  var n=es?'Herramientas':'Field tools';tools.lastChild.textContent=n;tools.setAttribute('aria-label',n);tools.href=B+(es?'training-es.html':'training.html')+'?tools'}
 var bar=phoneBar(isEs);var say0=say;say=function(){say0();if(bar)bar()};
 say();/* watch only the original buttons: watching these new ones too would loop forever */
 [].forEach.call(box.querySelectorAll('[data-lang-choice],[data-theme-choice]'),function(b){new MutationObserver(say).observe(b,{attributes:true,attributeFilter:['aria-pressed']})});
 box.appendChild(tools);box.appendChild(lang);box.appendChild(mode);
 var old=D.getElementById('tab-training');if(old)old.remove();/* Homerun's saved copy of the page may still have the tab */
 /* Three quick clicks on the crest (not the words) open the month replay, on Dillon's page only: it shows his team (Dillon, Dec 30). The hidden Cable Academy link that was here is gone: techs open the course from Homerun */
 var ta=D.querySelector('.snap-bar .team-toggle a'),h1=D.querySelector('.sc-title'),n=0,last=0;
 if(h1&&!/jim/i.test(location.pathname)&&!(ta&&!/jim\.html/.test(ta.getAttribute('href')||''))){h1.style.touchAction='manipulation';
  var on=function(e){var r=h1.getBoundingClientRect();return e.clientX-r.left<=(parseFloat(getComputedStyle(h1,'::before').width)||60)+6};
  h1.addEventListener('mousedown',function(e){if(e.detail>1&&on(e))e.preventDefault()});/* no selected title */
  h1.addEventListener('click',function(e){if(!on(e)){n=0;return}e.stopImmediatePropagation();/* the words keep their own three clicks: the signal check (index.html) */n=e.timeStamp-last<700?n+1:1;last=e.timeStamp;if(n===3){n=0;location.href=B+'month-replay.html'}},true)}
 /* team: Dillon | Jim */
 var nav=D.querySelector('.snap-bar .team-toggle'),a=nav&&nav.querySelector('a');
 if(a){var jim=/jim/i.test(location.pathname)||!/jim\.html/.test(a.getAttribute('href')||''),face=function(f){return'<img src="'+B+'avatars/'+f+'.jpg" alt="" width="22" height="22">'};
  var t=mk('div','sx-seg sx-team'+(jim?' r':''),'<i></i><button type="button">'+face('dillon-switch')+'<span>Dillon</span></button><button type="button">'+face('jim')+'<span>Jim</span></button>');
  t.setAttribute('role','group');t.setAttribute('aria-label','Team');t.setAttribute('data-no-tr','');
  [].forEach.call(t.querySelectorAll('button'),function(b,i){var cur=!!i===jim;b.setAttribute('aria-pressed',cur);b.onclick=function(){if(cur)return;t.classList.toggle('r',!!i);/* inside Homerun: ask it for the other team (a full address here opened a new browser tab) */try{if(window.parent!==window&&window.parent.__metricsSwitchTeam){window.parent.__metricsSwitchTeam(i?'jim':'dillon');return}}catch(e){}/* stay on the same tab on the other team's page (Dillon, Dec 27), and check for a newer copy of that page first: browsers keep each page for 10 minutes, so after an update one team's page could still be the old one. Goes on after 2 s at most */var on=D.querySelector('.sc-tab[aria-selected=true]'),to=a.href.split('#')[0],n=2,gone=0,go=function(){if(!gone){gone=1;a.click()}},step=function(){if(!--n)go()};if(on)a.href=to+'#'+on.dataset.page;setTimeout(step,still?0:230);setTimeout(go,2000);try{fetch(to,{cache:'no-cache'}).then(function(r){return r.text()}).then(step,step)}catch(e){step()}}});
  addEventListener('pageshow',function(){t.classList.toggle('r',jim)});nav.parentNode.insertBefore(t,nav)}
}
/* Phones (Dec 24, Dillon: the tabs were too dense): the pages sit in a bar along the bottom, like Homerun. The rest and Field tools are under More.
   It presses the original tabs. Not inside Homerun, which has its own bottom bar. Look: "phone bar" in scorecard-polish.css. */
function phoneBar(isEs){
 if(window.top!==window.self||!D.getElementById('tab-overview'))return null;
 var S=function(p){return'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>'};
 var I={overview:S('<path d="M4 18.5a8.5 8.5 0 1 1 16 0"/><path d="m12 15 3.6-5"/><circle cx="12" cy="15.6" r="1.3"/>'),techs:S('<circle cx="9" cy="8" r="3.4"/><path d="M2.8 19.5a6.2 6.2 0 0 1 12.4 0M16 4.9a3.4 3.4 0 0 1 0 6.2M17.8 14a6.2 6.2 0 0 1 3.4 5.5"/>'),daily:S('<path d="M4 4v16h16"/><path d="m7.5 14.500 3.700-4 3 2.700L19.500 7.500"/>'),
  more:S('<rect x="4" y="4" width="6" height="6" rx="1.5"/><rect x="14" y="4" width="6" height="6" rx="1.5"/><rect x="4" y="14" width="6" height="6" rx="1.5"/><rect x="14" y="14" width="6" height="6" rx="1.5"/>'),
  feedback:S('<path d="M5 5h14a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1h-7l-4.500 3.500V16H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z"/>'),qc:S('<path d="M8 5H6a1 1 0 0 0-1 1v13a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1h-2"/><rect x="8" y="3.500" width="8" height="3.500" rx="1"/><path d="m8.800 13.500 2.300 2.300 4.200-4.600"/>'),
  market:S('<path d="M4 20v-6h5v6M9.500 20V8h5v12M15 20v-8.500h5V20M3 20h18"/>'),supervisors:S('<path d="M12 3.500l2 4.100 4.500.6-3.300 3.100.8 4.500-4-2.200-4 2.200.8-4.500L5.500 8.200 10 7.600z"/><path d="M5 20.500h14"/>'),repeats:S('<path d="M4 11a8 8 0 0 1 14-4.500L20 8.500M20 4v4.500h-4.500M20 13a8 8 0 0 1-14 4.500L4 15.500M4 20v-4.500h4.500"/>'),tools:S('<path d="M3.500 12.200h17V19a1 1 0 0 1-1 1h-15a1 1 0 0 1-1-1zM10.200 12.200v2.400h3.600v-2.400M3.500 12.200V9.400A1.400 1.400 0 0 1 4.900 8h14.200a1.400 1.400 0 0 1 1.400 1.400v2.800M8.600 8V6A1.400 1.400 0 0 1 10 4.600h4A1.400 1.400 0 0 1 15.400 6v2"/>')};
 var N={overview:['Overview','Resumen'],techs:['Techs','Técnicos'],daily:['Daily','Diario'],more:['More','Más'],feedback:['TNPS','TNPS'],qc:['QC','QC'],market:['Market leaders','Líderes del mercado'],supervisors:['Supervisor ranking','Ranking de supervisores'],repeats:['Repeats','Repeticiones'],tools:['Field tools','Herramientas']};
 var MAIN=['overview','techs','daily','feedback','more'],REST=['qc','market','repeats','supervisors','tools'];
 var bar=mk('nav','sx-bar',''),sheet=mk('div','sx-more','');bar.setAttribute('data-no-tr','');sheet.setAttribute('data-no-tr','');sheet.hidden=true;sheet.setAttribute('role','dialog');sheet.setAttribute('aria-modal','true');
 var tab=function(k){return D.getElementById('tab-'+k)},cur=function(){var t=D.querySelector('.sc-tab[aria-selected=true]');return t?t.dataset.page:''},nm=function(k){return N[k][isEs()?1:0]};
 var btn=function(k,on){return'<button type="button" data-k="'+k+'"'+(on?' aria-current="page"':'')+(k==='more'?' aria-haspopup="dialog" aria-expanded="'+!sheet.hidden+'"':'')+'>'+I[k]+'<span>'+nm(k)+'</span></button>'};
 function draw(){var c=cur();bar.setAttribute('aria-label',isEs()?'Páginas':'Pages');bar.innerHTML=MAIN.map(function(k){return btn(k,k===c||k==='more'&&REST.indexOf(c)>=0)}).join('')}
 function shut(back){if(sheet.hidden)return;sheet.hidden=true;D.documentElement.classList.remove('sx-lock');draw();if(back)bar.querySelector('[data-k=more]').focus()}
 function open(){var c=cur();sheet.setAttribute('aria-label',nm('more'));sheet.innerHTML='<div>'+REST.map(function(k){return btn(k,k===c)}).join('')+'<button type="button" class="x">'+(isEs()?'Cerrar':'Close')+'</button></div>';sheet.hidden=false;D.documentElement.classList.add('sx-lock');draw();sheet.querySelector('button').focus()}
 function go(k){shut();if(k==='tools')D.querySelector('.sx-tools').click();else{tab(k).click();scrollTo(0,0)}}
 bar.onclick=function(e){var b=e.target.closest('[data-k]');if(!b)return;if(b.dataset.k==='more')sheet.hidden?open():shut(true);else go(b.dataset.k)};
 sheet.onclick=function(e){var b=e.target.closest('[data-k]');if(b)go(b.dataset.k);else if(e.target===sheet||e.target.closest('.x'))shut(true)};
 addEventListener('keydown',function(e){if(e.key==='Escape')shut(true)});
 [].forEach.call(D.querySelectorAll('.sc-tab'),function(t){new MutationObserver(draw).observe(t,{attributes:true,attributeFilter:['aria-selected']})});
 D.body.appendChild(sheet);D.body.appendChild(bar);D.documentElement.classList.add('sx-phone');draw();return function(){shut();draw()}
}
if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',run);else run();
})();
