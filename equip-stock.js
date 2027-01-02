/* Equipment checklist for Field tools (Dillon, Dec 24, 2026). Built from the cards of the "Know the equipment" lesson, so names and photos live in one place:
   add a box to the lesson and it shows up here. JOB = boxes you may find or need, but that aren't everyday stock; they don't count. Only in tools mode. */
(function(){
if(!/[?&]tools\b/.test(location.search))return;
var D=document,sec=D.getElementById('m-equip');if(!sec)return;var ES=D.documentElement.lang==='es',L=function(e,s){return ES?s:e};
var JOB=['eq-xb3','eq-dta'],GONE=['eq-legacy'];/* the warehouse no longer carries the legacy box (Dillon, Dec 27) */
var list=[].map.call(sec.querySelectorAll('.eq-card,.pwx-wrap'),function(c){var i=c.querySelector('.eq-ph img'),src=i.getAttribute('src'),n=c.querySelector('.eq-n'),t=c.querySelector('.eq-keep')||c.querySelector('.eq-tag');/* eq-keep: how many to keep on the truck (Dillon, Jan 2) */
 return{k:src.replace(/^.*\/|\.\w+(\?.*)?$/g,''),src:src,n:n?n.textContent:i.alt.replace('Xfinity ',''),t:t?t.textContent:L('Wi-Fi coverage','Cobertura de Wi-Fi')}});
list=list.filter(function(x){return GONE.indexOf(x.k)<0});var day=list.filter(function(x){return JOB.indexOf(x.k)<0}),job=list.filter(function(x){return JOB.indexOf(x.k)>=0});
window.RF_EQ=day;window.RF_EQJ=job;/* the checklist (dayone.js) shows them; the separate Equipment checklist is gone (Dillon, Dec 30: one checklist with tabs) */
})();
