/* Show/hide button (an eye) in every password and passcode box (Dillon, Dec 27). One file for all the sites: the scorecards, signal page and
   Market site load it from here; Homerun has a copy in src/peek.js. Boxes added later get it too. Always starts hidden, and goes back to
   hidden when the form is sent or cleared, so the browser never saves what was typed as plain text. */
(function(){
if(window.__peek)return;window.__peek=1;
var T={en:['Show what you typed','Hide what you typed'],es:['Mostrar lo que escribiste','Ocultar lo que escribiste'],ht:['Montre sa ou ekri a','Kache sa ou ekri a'],uk:['Показати введене','Сховати введене']};
var EYE='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z"/><circle cx="12" cy="12" r="2.800"/><path class="sl" d="M4.500 4.500l15 15"/></svg>';
var css=document.createElement('style');css.textContent='.pk{position:relative;display:inline-block;max-width:100%;vertical-align:middle}.pk.full{display:block;width:100%}.pk>input.pk-in{padding-right:44px!important;margin-block:0;max-width:100%;box-sizing:border-box}.pk.full>input.pk-in{width:100%}'+
'.pk>button.pk-b>svg{width:20px!important;height:20px!important}.pk>input::-ms-reveal{display:none}.pk>button.pk-b{all:unset;box-sizing:border-box!important;position:absolute!important;right:2px;top:0;bottom:0;width:40px!important;height:auto!important;min-height:0!important;margin:0!important;padding:0!important;border:0!important;background:none!important;box-shadow:none!important;display:grid!important;place-items:center;cursor:pointer;color:inherit!important;opacity:.65;border-radius:8px;-webkit-tap-highlight-color:transparent}.pk>button.pk-b:hover{opacity:1}.pk>button.pk-b:focus-visible{opacity:1;outline:2px solid currentColor;outline-offset:-4px}.pk>button.pk-b[aria-pressed=true] .sl{display:none}';
document.head.appendChild(css);
function lang(){var l='';try{l=localStorage.getItem('sc-lang')||''}catch(e){}l=(document.getElementById('tab-overview')&&l)||document.documentElement.lang||'en';return T[l.slice(0,2)]||T.en}
function add(i){
 if(i.__pk||!i.parentNode)return;i.__pk=1;
 var w=document.createElement('span'),b=document.createElement('button'),had=document.activeElement===i,full=!!i.closest('.input-group');
 w.className='pk'+(full?' full':'');b.type='button';b.className='pk-b';b.innerHTML=EYE;b.setAttribute('data-no-tr','');b.setAttribute('data-no-i18n','');
 i.parentNode.insertBefore(w,i);w.appendChild(i);w.appendChild(b);i.classList.add('pk-in');if(had)i.focus();
 function set(on){i.type=on?'text':'password';b.setAttribute('aria-pressed',on);b.setAttribute('aria-label',lang()[on?1:0]);b.title=lang()[on?1:0]}
 set(false);i.setAttribute('autocapitalize','none');i.setAttribute('autocorrect','off');i.setAttribute('spellcheck','false');
 b.addEventListener('mousedown',function(e){e.preventDefault()});
 b.addEventListener('click',function(e){e.stopPropagation();var s=i.selectionStart,n=i.selectionEnd;set(i.type==='password');if(document.activeElement===i)try{i.setSelectionRange(s,n)}catch(x){}});
 if(i.form){i.form.addEventListener('submit',function(){set(false)},true);i.form.addEventListener('reset',function(){set(false)})}
}
function scan(r){if(r.nodeType!==1&&r.nodeType!==9)return;if(r.matches&&r.matches('input[type=password]'))add(r);if(r.querySelectorAll)[].forEach.call(r.querySelectorAll('input[type=password]'),add)}
function go(){scan(document);new MutationObserver(function(m){m.forEach(function(x){[].forEach.call(x.addedNodes,scan)})}).observe(document.body,{childList:true,subtree:true})}
if(document.body&&document.readyState!=='loading')go();else document.addEventListener('DOMContentLoaded',go);
})();
