/* "Polished" look: the parts CSS can't do alone. Loaded by course-v2.js only when course-version.js says 'polished'. */
(function(){
var D=document,ES=(D.documentElement.lang||'').slice(0,2)==='es',L=function(e,s){return ES?s:e},$$=function(s,r){return[].slice.call((r||D).querySelectorAll(s))};
/* 1. The page grew one block at a time, so it carries a dozen corner sizes and very heavy type. Bring every rule onto one small scale. */
function rules(list){for(var i=0;i<list.length;i++){var r=list[i];if(r.cssRules&&r.cssRules.length&&!r.style)rules(r.cssRules);if(!r.style)continue;var s=r.style,sel=r.selectorText||'';
 if(/data-theme="(manual|meter)"/.test(sel))continue;
 if(s.borderRadius&&/px/.test(s.borderRadius)){var n=s.borderRadius.replace(/([\d.]+)px/g,function(m,x){return x>=9&&x<=30?'8px':m});if(n!==s.borderRadius)s.setProperty('border-radius',n,s.getPropertyPriority('border-radius'))}
 if(/svg|text|tspan/.test(sel))continue;
 if(+s.fontWeight>=650)s.setProperty('font-weight','600',s.getPropertyPriority('font-weight'));
 var f=/^([\d.]+)px$/.exec(s.fontSize);if(f){var z=+f[1],to=z>=11&&z<14?13:z>=14&&z<16?15:0;if(to&&to!==z)s.setProperty('font-size',to+'px',s.getPropertyPriority('font-size'))}
 if(s.textTransform==='uppercase'){s.textTransform='none';s.letterSpacing='normal'}}}
function even(){$$('style').forEach(function(e){if(e.closest('svg')||e.v3)return;e.v3=1;try{rules(e.sheet.cssRules)}catch(x){}})}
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
   The start page itself and the practice meter (lab-xm2) can't be finished, so they are left out. */
function store(k){try{return JSON.parse(localStorage.getItem(k))||{}}catch(e){return{}}}
function resume(g){var done=store('rf-progress').done||{},ids=g.ids.filter(function(i){return i!=='start'&&!/^lab-(?!call)/.test(i)&&D.getElementById('m-'+i)}),open=ids.filter(function(i){return!done[i]});
 return{id:open[0]||ids[0],began:open.length<ids.length,all:!open.length}}
var RO=window.ResizeObserver&&new ResizeObserver(function(es){es.forEach(function(e){fitGo(e.target)})});
function fitGo(v){var a=v.parentNode&&v.parentNode.querySelector(':scope>.v3-go');if(!a)return;var r=v.getBoundingClientRect(),q=v.parentNode.getBoundingClientRect();if(!r.width)return;a.style.left=r.left-q.left-v.parentNode.clientLeft+'px';a.style.top=r.top-q.top-v.parentNode.clientTop+'px';a.style.width=r.width+'px';a.style.height=r.height+'px'}
function pics(){((window.RFV2||{}).groups||[]).forEach(function(g){var c=D.querySelector('#dk-board .dk-grp.v3-n'+g.n),v=c&&c.querySelector('.v3-art');if(!v)return;var a=c.querySelector(':scope>.v3-go');
  if(!a){a=D.createElement('a');a.className='v3-go';a.innerHTML='<span></span>';c.appendChild(a);if(RO)RO.observe(v);fitGo(v)}
  var x=resume(g);if(!x.id)return;var code=(RFV2.code||{})[x.id]||'',s=(x.all?L('Review','Repasar'):x.began?L('Continue','Continuar'):L('Start','Empezar'))+': '+code+' '+D.getElementById('m-'+x.id).getAttribute('data-title');
  if(a.getAttribute('href')!=='#'+x.id)a.setAttribute('href','#'+x.id);if(a.firstChild.textContent!==s+' →')a.firstChild.textContent=s+' →';a.setAttribute('aria-label',c.querySelector('h3').textContent+'. '+s)})}
/* 4c. Language, dark mode and field tools: flat shapes that move a little. They press the original controls (hidden by course-v3.css),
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
 br.appendChild(mode);br.appendChild(tools);br.appendChild(lang)}
/* 5. The scan on the home page: color by frequency */
function scan(){var S=[[0,255,122,60],[.1,250,150,60],[.101,38,196,120],[.45,20,190,140],[.72,16,160,190],[1,74,128,245]];
 $$('.dk-svg rect').forEach(function(r){var f=+r.getAttribute('fill-opacity');if(!r.getAttribute('height')||r.hasAttribute('data-bad'))return;var t=((+r.getAttribute('x')+ +r.getAttribute('width')/2)-40)/1360,i=1;if(+r.getAttribute('width')>120)return;while(i<S.length-1&&t>S[i][0])i++;var a=S[i-1],b=S[i],k=(t-a[0])/(b[0]-a[0]);r.style.fill='rgb('+[1,2,3].map(function(j){return Math.round(a[j]+(b[j]-a[j])*k)}).join(',')+')'})}
function titles(){$$('.nav a,.nav .ngrp,.mhead h2,section.mod .card>h3,section.mod .card h4,.pnav button,.mbar .mb-mid b,.vo .vot b,.dk-fly,.dk-go,.pclay').forEach(plain)}
/* Sidebar in two parts: the main course (0 to 5), then a divider and the reference and advanced sections (6 on) (Dillon, Dec 22) */
function split(){var nav=D.getElementById('nav');if(!nav||nav.querySelector('.npart'))return;var tool=nav.querySelector('.navtool'),g=$$('.ngrp',nav).filter(function(e){return/^\D*6\b/.test(e.textContent)})[0];if(!tool||!g)return;
 var mk=function(t){var e=D.createElement('div');e.className='npart';e.textContent=t;return e},two=mk(L('Reference and advanced','Referencia y avanzado'));two.classList.add('two');
 tool.insertBefore(mk(L('Main course','Curso principal')),tool.firstChild);nav.insertBefore(two,g)}
function ready(){try{localStorage.removeItem('rf-left')}catch(e){}even();groups();titles();split();ctl();scan();board();pics();var b=D.getElementById('dk-board');if(b)new MutationObserver(function(){board();pics()}).observe(b,{childList:true,subtree:true});addEventListener('hashchange',pics);addEventListener('rf-synced',pics);
 addEventListener('hashchange',function(){setTimeout(function(){even();titles()},40)});setTimeout(function(){even();titles()},700);window.RFV3.video()}
window.RFV3={ready:ready,groupOf:OF};
})();

/* Landing video: plays once, muted, on arrival and rests on its last frame (the whole band plan). A still picture for reduced motion or data saver.
   Off switch: RF_LANDING_VIDEO in course-version.js. */
window.RFV3.video=function(){var D=document,R=D.documentElement;if(window.RF_LANDING_VIDEO===false||!R.classList.contains('v3'))return;R.classList.add('hv');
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
