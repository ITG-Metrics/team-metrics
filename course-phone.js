/* The phone version of the polished look (December 2026). Loaded by course-v2.js; the word is RF_PHONE in course-version.js. */
(function(){
var D=document,R=D.documentElement,ES=(R.lang||'').slice(0,2)==='es',L=function(a,b){return ES?b:a},$=function(i){return D.getElementById(i)},$$=function(s,r){return[].slice.call((r||D).querySelectorAll(s))};
var mq=matchMedia('(max-width:1099px)');
function h(t,c,x){var e=D.createElement(t);if(c)e.className=c;if(x!=null)e.innerHTML=x;return e}
/* Where each lesson drawing really sits in its frame: center x, center y, zoom. They were drawn to leave room for desktop text on the left. */
var FIT={};(function(o){Object.keys(o).forEach(function(k){k.split(' ').forEach(function(i){FIT[i]=o[k]})})})({"ladder":[0.638,0.495,1.08],"maps":[0.608,0.279,1.22],"stock":[0.641,0.453,0.95],"score":[0.64,0.558,1.22],"xm-setup xm-home xm-docsis xm-drop xm-spectrum xm-ofdm xm-ingress xm-settings xm-speed xm-jobs xm-maint exp-ofdm exp-upstream exp-preeq exp-match exp-amps exp-temp exp-pnm exp-drills":[0.645,0.495,1.22],"basics":[0.557,0.5,1.06],"decibel":[0.552,0.526,1.02],"talk":[0.609,0.595,1.22],"quality":[0.601,0.5,1.06],"drop":[0.596,0.658,1.22],"bond":[0.613,0.495,0.94],"moca":[0.547,0.563,1.22],"windows":[0.606,0.416,1.22],"tap":[0.601,0.547,1.22],"scan":[0.55,0.532,0.96],"split":[0.627,0.532,1.22],"iscan":[0.596,0.563,1.22],"pht":[0.631,0.426,1.22],"impairments":[0.609,0.468,1.12],"localize":[0.615,0.437,1.22],"pixel":[0.638,0.532,1.01],"upstream":[0.608,0.516,1.08],"fdx":[0.609,0.521,1.22],"wifical":[0.585,0.547,1.14],"adv-fec":[0.609,0.5,1.22],"adv-reflect":[0.594,0.495,1.22],"adv-cause":[0.609,0.484,1.11],"adv-intermit":[0.62,0.442,1.17],"adv-leak":[0.606,0.342,1.22],"adv-node":[0.64,0.437,1.12],"adv-ip":[0.592,0.5,1.19],"adv-latency":[0.478,0.521,1.22],"adv-wifi":[0.623,0.521,0.96],"adv-plant":[0.609,0.542,1.22],"adv-fdx":[0.559,0.468,1.14],"adv-air":[0.601,0.479,1.22],"adv-cases":[0.638,0.542,1.22],"exp-math":[0.641,0.6,1.22],"exp-funnel":[0.624,0.468,1.22]});
window.RFPH={frame:function(cx,id,W,H){var f=FIT[id];if(!f||!R.classList.contains('ph'))return;cx.translate(W/2-f[2]*f[0]*W,H/2-f[2]*f[1]*H);cx.scale(f[2],f[2])}};

var home=[];/* what was moved, and where it goes back to on a wide screen */
function move(e,to,before){if(!e)return;var m=D.createComment('');e.parentNode.insertBefore(m,e);home.push([e,m]);to.insertBefore(e,before||null)}

/* one slim header row: name, search, menu */
var menu,btn;
function header(){var br=D.querySelector('.top .brand');if(!br)return;
 btn=h('button','ph-more','<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 8h16M4 16h16"/></svg>');btn.type='button';btn.setAttribute('aria-label',L('Menu','Menú'));btn.setAttribute('aria-expanded','false');
 menu=h('div','ph-menu');menu.hidden=true;move(D.querySelector('.top .v2-find'),br);br.appendChild(btn);br.appendChild(menu);
 function row(label,els){var r=h('div','ph-row');if(label)r.appendChild(h('span','ph-l',label));menu.appendChild(r);els.forEach(function(e){move(e,r)})}
 var ls=$('langsw');row(L('Language','Idioma'),$$('.h2t',br).slice(0,1).concat([ls],$$('.h2t',br).slice(1)));
 row(L('Dark mode','Modo oscuro'),[br.querySelector('.modebtn')]);
 var last=null;function pill(){var tp=$('tm-pill');if(!tp||!menu.isConnected||menu.contains(tp))return;tp.setAttribute('data-l',L('Field tools','Herramientas'));var q=h('div','ph-row');menu.insertBefore(q,last);move(tp,q)}
 row('',[$('backsc')]);last=menu.lastChild;pill();setTimeout(pill,400);setTimeout(pill,1500);
 function set(o){menu.hidden=!o;btn.setAttribute('aria-expanded',o)}
 btn.onclick=function(e){e.stopPropagation();set(menu.hidden)};
 D.addEventListener('click',function(e){if(!menu.hidden&&!menu.contains(e.target))set(false)});addEventListener('keydown',function(e){if(e.key==='Escape')set(false)});addEventListener('hashchange',function(){set(false)})}

/* the course: the same picture cards as the desktop, one open at a time */
var opened=null;
function board(){var b=$('dk-board'),at=$('mgrid');if(!b||!at)return;move(b,at.parentNode,at.nextSibling)}
function groups(){return $$('#dk-board .dk-grp')}
function dress(){var gs=groups();if(!gs.length)return;gs.forEach(function(g){var t=g.querySelector('.dk-gh'),v=g.querySelector('.v3-art');if(v){v.setAttribute('preserveAspectRatio','xMidYMin slice');if(g.classList.contains('v3-n4')&&R.classList.contains('ph')){v.setAttribute('viewBox','0 30 356 148');var q=v.querySelector('defs+rect');if(q){q.setAttribute('width',728);q.setAttribute('height',270)}}}if(!t||t.ph)return;t.ph=1;
  t.addEventListener('click',function(){if(R.classList.contains('ph'))open(g.classList.contains('ph-open')?null:g,true)});
  t.addEventListener('keydown',function(e){if(R.classList.contains('ph')&&(e.key==='Enter'||e.key===' ')){e.preventDefault();t.click()}})});
 if(R.classList.contains('ph')&&!gs.some(function(g){return g.classList.contains('ph-open')})&&opened!==false)open(gs.filter(function(g){return g.querySelector('.dk-tile.next')&&!g.classList.contains('v2-off')})[0]||gs.filter(function(g){return!g.classList.contains('v2-off')})[0])}
function open(g,tap){if(tap)opened=g||false;var y=g&&g.getBoundingClientRect().top;groups().forEach(function(x){var on=x===g,t=x.querySelector('.dk-gh');if(x.classList.contains('ph-open')!==on)x.classList.toggle('ph-open',on);if(t){t.setAttribute('role','button');t.tabIndex=0;t.setAttribute('aria-expanded',on)}});
 /* closing the card above must not move the one that was just tapped */
 if(tap&&g)scrollBy(0,g.getBoundingClientRect().top-y)}
function undress(){groups().forEach(function(g){g.classList.remove('ph-open');var v=g.querySelector('.v3-art');if(v&&g.classList.contains('v3-n4'))v.setAttribute('viewBox','0 0 728 270');var t=g.querySelector('.dk-gh');if(t){t.removeAttribute('role');t.removeAttribute('tabindex');t.removeAttribute('aria-expanded')}})}

var lead,old;
function on(){if(R.classList.contains('ph'))return;R.classList.add('ph');header();board();dress();
 lead=D.querySelector('#m-start>.hero.mhead>p');if(lead){old=lead.innerHTML;lead.textContent=L('Short, hands-on lessons, from the basics to reading a scan in seconds.','Lecciones cortas y prácticas, desde lo básico hasta leer un escaneo en segundos.')}}
function off(){if(!R.classList.contains('ph'))return;R.classList.remove('ph');undress();while(home.length){var x=home.pop();x[1].parentNode.insertBefore(x[0],x[1]);x[1].remove()}if(btn){btn.remove();menu.remove()}if(lead)lead.innerHTML=old}
function sync(){mq.matches?on():off();dispatchEvent(new Event('resize'))}
RFPH.ready=function(){sync();
 var list=D.querySelector('.ms-list');if(list)new MutationObserver(function(){if(R.classList.contains('ph'))$$('.ms-it>span:nth-child(2)',list).forEach(function(e){var s=e.textContent.replace(/\p{Extended_Pictographic}[\uFE0F\u200D]*\s*/gu,'');if(s!==e.textContent)e.textContent=s})}).observe(list,{childList:true});mq.addEventListener?mq.addEventListener('change',sync):mq.addListener(sync);
 var b=$('dk-board');if(b)new MutationObserver(function(){if(R.classList.contains('ph'))dress()}).observe(b,{childList:true});setTimeout(dress,700);
 addEventListener('click',function(e){if(e.target.closest&&e.target.closest('.v2-paths [data-p]')&&R.classList.contains('ph')){opened=null;var v=groups().filter(function(g){return!g.classList.contains('v2-off')});open(v.filter(function(g){return g.querySelector('.dk-tile.next')})[0]||v[0])}})};
})();
