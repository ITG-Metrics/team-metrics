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
 say();/* watch only the original buttons: watching these new ones too would loop forever */
 [].forEach.call(box.querySelectorAll('[data-lang-choice],[data-theme-choice]'),function(b){new MutationObserver(say).observe(b,{attributes:true,attributeFilter:['aria-pressed']})});
 box.appendChild(tools);box.appendChild(lang);box.appendChild(mode);
 /* team: Dillon | Jim */
 var nav=D.querySelector('.snap-bar .team-toggle'),a=nav&&nav.querySelector('a');
 if(a){var jim=/jim/i.test(location.pathname)||!/jim\.html/.test(a.getAttribute('href')||''),face=function(f){return'<img src="'+B+'avatars/'+f+'.jpg" alt="" width="22" height="22">'};
  var t=mk('div','sx-seg sx-team'+(jim?' r':''),'<i></i><button type="button">'+face('dillon-switch')+'<span>Dillon</span></button><button type="button">'+face('jim')+'<span>Jim</span></button>');
  t.setAttribute('role','group');t.setAttribute('aria-label','Team');t.setAttribute('data-no-tr','');
  [].forEach.call(t.querySelectorAll('button'),function(b,i){var cur=!!i===jim;b.setAttribute('aria-pressed',cur);b.onclick=function(){if(cur)return;t.classList.toggle('r',!!i);setTimeout(function(){a.click()},still?0:230)}});
  addEventListener('pageshow',function(){t.classList.toggle('r',jim)});nav.parentNode.insertBefore(t,nav)}
}
if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',run);else run();
})();
