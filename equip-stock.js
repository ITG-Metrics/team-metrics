/* Equipment checklist for Field tools (Dillon, Dec 24, 2026). Built from the cards of the "Know the equipment" lesson, so names and photos live in one place:
   add a box to the lesson and it shows up here. JOB = boxes you may find or need, but that aren't everyday stock; they don't count. Only in tools mode. */
(function(){
if(!/[?&]tools\b/.test(location.search))return;
var D=document,sec=D.getElementById('m-equip');if(!sec)return;var ES=D.documentElement.lang==='es',L=function(e,s){return ES?s:e},K='rf-eqstock';
var JOB=['eq-xb3','eq-dta'],GONE=['eq-legacy'];/* the warehouse no longer carries the legacy box (Dillon, Dec 27) */
var list=[].map.call(sec.querySelectorAll('.eq-card,.pwx-wrap'),function(c){var i=c.querySelector('.eq-ph img'),src=i.getAttribute('src'),n=c.querySelector('.eq-n'),t=c.querySelector('.eq-tag');
 return{k:src.replace(/^.*\/|\.\w+(\?.*)?$/g,''),src:src,n:n?n.textContent:i.alt.replace('Xfinity ',''),t:t?t.textContent:L('Wi-Fi coverage','Cobertura de Wi-Fi')}});
list=list.filter(function(x){return GONE.indexOf(x.k)<0});var day=list.filter(function(x){return JOB.indexOf(x.k)<0}),job=list.filter(function(x){return JOB.indexOf(x.k)>=0});
window.RF_EQ=day;/* the Day one checklist (dayone.js) uses this list */
function esc(s){return s.replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function card(x){return'<div class="tl-card st-row" data-st="'+x.k+'"><div class="tl-ph"><img src="'+x.src+'" alt="'+esc(x.n)+'" loading="lazy"></div><div class="tl-tx"><b class="tl-n">'+esc(x.n)+'</b><span class="tl-sub">'+esc(x.t)+'</span><button type="button" class="st-chk" aria-pressed="false"><span class="st-box"></span><span class="st-lb">'+L('Loaded','Cargado')+'</span></button></div></div>'}
var box=D.createElement('div');box.id='eq-stock';box.style.gridColumn='1/-1';
box.innerHTML='<div class="card st-head"><h3>'+L('Before you leave the warehouse','Antes de salir del almacén')+'</h3><p>'+L('Tap <b>Loaded</b> on each box as it goes on the truck. Your checks reset each morning.','Toca <b>Cargado</b> en cada equipo cuando lo subas al camión. Las marcas se borran cada mañana.')+'</p><div class="st-bar"><div class="st-meter"><i></i></div><span class="st-count"></span><button type="button" class="st-reset">'+L('Clear checks','Borrar marcas')+'</button></div><div class="st-done">'+L('Everything\'s on the truck. Have a good route.','Todo está en el camión. Que tengas buena ruta.')+'</div></div>'+
 '<div class="card"><h3>'+L('Gateways, TV boxes and Wi-Fi','Gateways, cajas de TV y Wi-Fi')+'</h3><div class="tl-grid">'+day.map(card).join('')+'</div></div>'+
 '<div class="card"><h3>'+L('Only if a job calls for it','Solo si un trabajo lo pide')+'</h3><p>'+L('Older equipment. You don\'t need it on the truck every day, so it doesn\'t count above.','Equipo viejo. No hace falta en el camión todos los días, así que no cuenta arriba.')+'</p><div class="tl-grid">'+job.map(card).join('')+'</div></div>';
sec.appendChild(box);
var d=new Date(),T=d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate(),st={};try{var s=JSON.parse(localStorage.getItem(K)||'null');if(s&&s.d===T)st=s.on||{}}catch(e){}
var rows=[].slice.call(box.querySelectorAll('.st-row')),head=box.querySelector('.st-head');
function paint(){rows.forEach(function(r){var on=!!st[r.dataset.st];r.classList.toggle('on',on);r.querySelector('.st-chk').setAttribute('aria-pressed',on)});var n=day.filter(function(x){return st[x.k]}).length;
 head.querySelector('.st-meter i').style.width=100*n/day.length+'%';head.querySelector('.st-count').textContent=n+L(' of ',' de ')+day.length+L(' loaded',' cargados');head.classList.toggle('st-all',n===day.length)}
function save(){try{localStorage.setItem(K,JSON.stringify({d:T,on:st}))}catch(e){}paint()}
rows.forEach(function(r){r.querySelector('.st-chk').onclick=function(){var k=r.dataset.st;if(st[k])delete st[k];else st[k]=1;save()}});
head.querySelector('.st-reset').onclick=function(){st={};save()};paint();
})();
