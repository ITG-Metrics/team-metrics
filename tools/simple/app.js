const host=document.createElement('div');host.className='sp-host';const R=host.attachShadow({mode:'open'});
R.innerHTML='<style>'+CSS_TEXT+'</style><main><div class="nm" id="nm"></div><div class="bar" id="bar" role="img"></div><div id="s"></div></main>';
const $=i=>R.getElementById(i),S=$('s'),M=R.querySelector('main'),KEY='rf-simple',POS={};
let D={c:0},at=-1,i=0,st={},tm=null,deck=[];
try{D=Object.assign(D,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(D))}catch(e){}};
const les=()=>LESSONS[at],steps=()=>les().calls?deck.map(q=>les().steps[q]):les().steps;
const T={next:['Next','Siguiente'],yes:['Right.','Correcto.'],no:['Not quite.','Todavía no.'],why:['Show me why','Ver por qué'],fin:['Finish','Terminar'],more:['Good to know','Bueno saber'],all:['All lessons','Lecciones']};
const LOC={tap:['Tap port','Puerto del tap'],drop:['Drop','Drop'],gb:['Ground block','Ground block'],out:['Outlet','Toma']};
const TILES=['DOCSIS','Flux','DS Spectrum','Ingress','OFDM','QAM Analysis','Outlet Check'];
const LW={tap:['You want the tap port for this one.','Para esto necesitas el puerto del tap.'],drop:['Look into the house: meter on the drop.','Mira hacia la casa: medidor en el drop.'],gb:['Go to the ground block for this one.','Para esto ve al ground block.'],out:['Go where the customer’s box plugs in: the outlet.','Ve donde se conecta el equipo del cliente: la toma.']};
const TW={'DS Spectrum':['Levels come from DS Spectrum.','Los niveles salen de DS Spectrum.'],Ingress:['Noise from the house: open Ingress.','Ruido de la casa: abre Ingress.'],'QAM Analysis':['One channel at a time: that’s QAM Analysis.','Un canal a la vez: eso es QAM Analysis.'],DOCSIS:['TX and upstream MER are in DOCSIS.','El TX y el MER de subida están en DOCSIS.'],Flux:['Echoes show up in Flux.','Los ecos salen en Flux.'],OFDM:['The two big blocks are in OFDM.','Los dos bloques grandes están en OFDM.'],'Outlet Check':['There’s a tool made for this: Outlet Check.','Hay una herramienta para esto: Outlet Check.']};
const fb=(ok,t)=>`<div class="fb ${ok?'y':'n'}" role="status"><strong>${L(ok?T.yes:T.no)}</strong>${L(t)||''}</div>`;
const nx=t=>`<button class="go" type="button" data-next>${t||L(T.next)}</button>`;
const why=q=>q.why?`<details><summary>${L(T.why)}</summary><p>${L(q.why)}</p></details>`:'';
const mix=(n,seed)=>{const a=[...Array(n).keys()],r=rnd(seed*97+13);r();for(let k=n-1;k>0;k--){const j=Math.floor(r()*(k+1));[a[k],a[j]]=[a[j],a[k]]}return a};
const wrong=(no,x)=>Array.isArray(no)&&(Array.isArray(no[1])||Array.isArray(no[0])||no[0]==='')?no[x]:no;
// option buttons, shared by every question
function ops(o,a,c){c=c||{};const ord=c.fix?[...o.keys()]:mix(o.length,at*31+i*7+(st.q||0)+3);return`<div class="ops ${c.three?'three':c.two?'two':''}">${ord.map(x=>`<button type="button" data-a="${x}" class="${(st.bad||[]).includes(x)?'no':''}">${L(o[x])}</button>`).join('')}</div>`}
const qa=(q,c)=>st.ok?fb(1,q.ok)+nx():(st.no!=null?fb(0,wrong(q.no,st.no)):'')+(c&&c.hot?'':ops(q.o,q.a,c||q));
const shotImg=(n,b)=>`<div class="shot"><img src="training-img/simple/${n}.jpg" width="${SH[n][0]}" height="${SH[n][1]}" alt="${L(['Real meter screen','Pantalla real del medidor'])}">${b?`<button type="button" data-shot style="left:${b[0]}%;top:${b[1]}%;width:${b[2]}%;height:${b[3]}%" aria-label="${L(['Tap here','Toca aquí'])}"></button>`:''}</div>`;
const PICS=Object.keys(SH).slice(0,0);
const RULE=()=>`<div class="rule"><span style="background:#0b7a4e"><b>−50</b>${L(['good','bien'])}</span><span style="background:#965300"><b>${L(['Past −40','Más de −40'])}</b>${L(['look closer','revisa más'])}</span><span style="background:#b3261e"><b>−30</b>${L(['or higher fails','o más, falla'])}</span></div>`;
// each kind gives {v: picture, c: controls}
const K={
pick:q=>({v:q.v?q.v(st):'',c:qa(q,q.hot?{hot:1}:q)}),
rounds:q=>{const r=q.r[st.q||0];return{v:r.v?r.v():'',c:`<p class="cnt">${(st.q||0)+1} / ${q.r.length}</p>`+(q.rule?RULE():'')+(r.q?`<p class="ask" style="font-size:21px;font-weight:600">${L(r.q)}</p>`:'')+qa({o:q.o,a:r.a,ok:r.ok,no:r.no},q)+(st.ok&&(st.q||0)===q.r.length-1?why(q):'')}},
slide:q=>{if(st.x==null){st.x=q.val;st.g=[]}const dn=st.g.length===q.goals.length;return{v:`<div id="pv">${q.v(st.x)}</div>`,c:`<div class="val"><b id="sv">${sv(q)}</b><span id="sp">${sp(q)}</span></div><input type="range" id="sl" min="${q.min}" max="${q.max}" step="${q.step}" value="${st.x}" aria-label="${L(q.h)}"><ul class="goals">${q.goals.map((g,n)=>`<li class="${st.g.includes(n)?'d':''}"><i>${st.g.includes(n)?'✓':''}</i>${L(g[0])}</li>`).join('')}</ul>${dn?fb(1,q.ok)+nx():''}`}},
exp:q=>{st.seen=st.seen||[];const dn=st.seen.length===q.it.length;return{v:q.v?q.v(st.sel,st.seen):'',c:`<div class="ex${st.sel==null?' wait':''}" role="status">${st.sel!=null?L(q.d[st.sel]):L(['Tap one to start.','Toca una para empezar.'])}</div>`+(q.vis?'':`<div class="ops ${q.three||q.it.length===3&&q.it.every(x=>L(x).length<13)?'three':q.two||q.it.length===2?'two':''}">${q.it.map((x,n)=>`<button type="button" data-i="${n}" class="${st.sel===n?'on':st.seen.includes(n)?'d':''}" aria-pressed="${st.sel===n}">${L(x)}</button>`).join('')}</div>`)+(dn?nx():`<p class="cnt">${st.seen.length} / ${q.it.length}</p>`)}},
order:q=>{const n=q.it.length,c=st.c||0,ord=mix(n,at*17+i*5+1);return{v:q.v?q.v(c):'',c:(c?`<ol class="dn">${q.it.slice(0,c).map(t=>`<li>${L(t)}</li>`).join('')}</ol>`:'')+(c>=n?fb(1,q.ok)+nx():`<p class="ask">${L(c?['What’s next?','¿Qué sigue?']:['What’s first?','¿Qué va primero?'])}</p>${st.no!=null?fb(0,q.no||['Not that one yet.','Esa todavía no.']):''}<div class="ops">${ord.filter(x=>x>=c).map(x=>`<button type="button" data-or="${x}" class="${st.no===x?'no':''}">${L(q.it[x])}</button>`).join('')}</div>`)}},
multi:q=>{const g=st.g=st.g||[],b=st.bad=st.bad||[],tot=q.it.filter(x=>x[1]).length,dn=g.length===tot,ord=mix(q.it.length,at*19+i*3+2);return{v:q.v?q.v(st):'',c:`<p class="cnt">${g.length} / ${tot}</p>${!dn&&st.no!=null?fb(0,q.it[st.no][2]||q.no):''}<div class="ops ${q.two?'two':''}">${ord.map(x=>`<button type="button" data-mu="${x}" class="${g.includes(x)?'d':b.includes(x)?'no':''}" aria-pressed="${g.includes(x)}" ${dn?'disabled':''}>${g.includes(x)?'✓ ':''}${L(q.it[x][0])}</button>`).join('')}</div>${dn?fb(1,q.ok)+nx():''}`}},
check:q=>{st.seen=st.seen||[];return{v:'',c:`<div class="ops">${q.it.map((x,n)=>`<button type="button" data-i="${n}" class="${st.seen.includes(n)?'d':''}" aria-pressed="${st.seen.includes(n)}">${st.seen.includes(n)?'✓ ':''}${L(x)}</button>`).join('')}</div>${st.seen.length===q.it.length?nx():''}`}},
run:q=>{const n=st.n||0;return{v:`<div class="ph"><header><span>Ingress</span><button type="button" data-up class="${n>=20&&!st.up?'lit':''}" aria-label="${L(['Upload','Subir'])}">☁</button></header><div id="g">${ingr('',n)}</div><div class="rd"><span>Samples</span><b id="n">${n}</b></div></div>`,c:st.up?fb(1,q.ok)+nx():(st.early?fb(0,['Get to 20 first.','Primero llega a 20.']):'')+(n?'':`<button class="go" type="button" data-run>${L(['Start the scan','Empezar el escaneo'])}</button>`)+(n>=20?`<p class="ask">${L(['20 samples. Tap the cloud.','20 muestras. Toca la nube.'])}</p>`:'')}},
seq:q=>{const c=st.c||0,f=c>=q.it.length;return{v:q.v(c),c:f?(st.ok?'':`<p class="ask">${L(q.q)}</p>`)+qa(q,{two:1,fix:1}):`<div class="ops">${q.it.map((t,n)=>`<button type="button" data-seq="${n}" class="${n<c?'d':''}" ${n!==c?'disabled':''}>${n<c?'✓ ':n+1+'. '}${L(t)}</button>`).join('')}</div>`}},
set:q=>{st.v=st.v||q.rows.map(r=>r[2]);const ok=q.rows.every((r,n)=>st.v[n]===r[3]),left=q.rows.filter((r,n)=>st.v[n]!==r[3]).length;return{v:`<div class="set">${q.rows.map((r,n)=>`<div>${r[0]}<span>${r[1].map((t,m)=>`<button type="button" data-set="${n},${m}" class="${st.v[n]===m?'on':''}" aria-pressed="${st.v[n]===m}">${t}</button>`).join('')}</span></div>`).join('')}</div>`,c:ok?fb(1,q.ok)+nx():`<p class="ask" role="status">${left} ${L(['left to fix','por corregir'])}</p>`}},
tree:q=>{const F=q.rows.map((r,n)=>r[2]?n:-1).filter(n=>n>=0),c=st.c||0,lim=c>=F.length?3:c?q.rows[F[c-1]][0]+1:0;return{v:`<div class="tree">${q.rows.map((r,n)=>r[0]<=lim?`<button type="button" data-tr="${n}" class="${r[2]?'f':'p'}" style="margin-left:${r[0]*14}px"><span>${F.indexOf(n)>=0&&F.indexOf(n)<c?'−':'+'} ${r[1]}</span><span>${r[2]?'Fail':'Pass'}</span></button>`:'').join('')}${c>=F.length?`<div style="margin-left:42px">${tb(['Freq','DsSnr','Message'],[['627','!27.5','DSSNR']])}</div>`:''}</div>`,c:c>=F.length?fb(1,q.ok)+nx():st.no?fb(0,['That one passed. Skip it.','Esa pasó. Sáltala.']):''}},
shots:q=>{const c=st.c||0,x=q.it[c];return{v:`<div class="ex" role="status"><span class="cnt">${c+1} / ${q.it.length}</span><br>${L(x[2])}</div>`+shotImg(x[0],x[1]),c:x[1]?'':nx()}},
meter:q=>{const g=q.go[Math.min(st.g||0,q.go.length-1)],dn=(st.g||0)>=q.go.length,say=dn?'':!st.loc||st.loc!==g[0]?L(['Where do you hook up?','¿Dónde te conectas?']):L(['Which tool do you open?','¿Qué herramienta abres?']);
 const last=q.go[q.go.length-1];
 return{v:`<div class="spots">${Object.keys(LOC).map(k=>`<button type="button" data-loc="${k}" class="${st.loc===k?'on':''} ${st.miss>1&&!dn&&st.loc!==g[0]&&k===g[0]?'want':''}" aria-pressed="${st.loc===k}" ${dn?'disabled':''}>${L(LOC[k])}</button>`).join('')}</div><div class="ph">${dn||st.show?`<header><span>${(dn?last:st.show)[1]}</span></header>${(dn?last:st.show)[2]()}<div class="rd">${(dn?last:st.show)[3].map(r=>`<span>${L(r[0])} <b>${L(r[1])}</b></span>`).join('')}</div>`:`<div class="tiles">${TILES.map(t=>`<button type="button" data-tile="${t}" class="${st.miss>1&&st.loc===g[0]&&t===g[1]?'want':''}">${t}</button>`).join('')}</div>`}</div>`,
 c:dn?(st.ok?'':`<p class="ask">${L(q.q)}</p>`)+qa(q,q):st.show?`<p class="ask">${L(['Two drops here. Now compare it with the ground block.','Dos caídas aquí. Ahora compáralo con el ground block.'])}</p><button class="go" type="button" data-more>${L(['Go compare','Ir a comparar'])}</button>`:`<div class="now">${say}</div>`+(st.hint?fb(0,st.hint):'')}},
call:q=>{const ks=Object.keys(LOC),n=st.scan=st.scan||[],cur=st.loc,all=n.length===4,W=[['The plant, before the tap','La planta, antes del tap'],['The drop','El drop'],['Inside the house','Adentro de la casa']];
 const FX=[['Save the tap scan and open an RTM','Guarda el escaneo del tap y abre un RTM'],['Replace the drop and both fittings','Cambia el drop y los dos conectores'],q.w===2?q.f:['Swap the old 900 MHz splitter','Cambia el splitter viejo de 900 MHz']];
 let pic='';if(cur==='drop')pic=`<div class="ph"><header>Ingress</header>${ingr(q.drop,24)}<div class="rd"><span>Max <b>${q.drop?'−10.6':'−45.2'}</b></span><span>Samples <b>24</b></span></div></div>`;else if(cur){const z=q[cur],fn=shape(...z[0]),a=fn(111)[0],b=fn(990)[0];pic=`<div class="ph"><header>Channel Scan</header>${scan(fn)}<div class="rd"><span>111 <b>${sg(a.toFixed(1))}</b></span><span>990 <b>${sg(b.toFixed(1))}</b></span><span>TX <b>${z[1]}</b></span></div></div>`}else pic=`<div class="ph"><div class="rd" style="min-height:150px;align-items:center;justify-content:center;border:0">${L(['Pick a spot to scan.','Elige dónde escanear.'])}</div></div>`;
 return{v:`<div class="spots">${ks.map(k=>`<button type="button" data-sc="${k}" class="${cur===k?'on':''} ${n.includes(k)?'d':''}" aria-pressed="${cur===k}">${L(LOC[k])}</button>`).join('')}</div>${pic}`,
 c:!all?`<div class="now">${L(['Scan all four spots','Escanea los cuatro lugares'])} (${n.length} / 4)</div>`:st.ok?fb(1,q.ok)+nx():st.w==null?`<p class="ask">${L(['Where does it go bad?','¿Dónde se daña?'])}</p>`+(st.no!=null?fb(0,['Go spot by spot from the tap. Where is the first bad reading?','Ve lugar por lugar desde el tap. ¿Dónde está la primera lectura mala?']):'')+ops(W,0,{fix:1}):`<p class="ask">${L(['How do you fix it?','¿Cómo lo arreglas?'])}</p>`+(st.no!=null?fb(0,['That fixes a different spot.','Eso arregla otro lugar.']):'')+ops(FX,0,{})}}
};
const sv=q=>q.min<0?sg(+st.x.toFixed(1)):st.x,sp=q=>L(q.unit)+(!q.np&&(q.goals.length>1||q.v===snr)?` · <span style="color:var(--${q.pass(st.x)?'ok':'bad'})">${L(PF[q.pass(st.x)?0:1])}</span>`:'');
function end(){const x=les(),V=RFV2,all=[].concat(...V.groups.map(g=>g.ids)),nxt=all[all.indexOf(x.id)+1],ti=nxt&&document.getElementById('m-'+nxt);V.pass(x.id);M.classList.remove('two');S.innerHTML=`<h2>${L(['Keep these','Quédate con esto'])}</h2><div class="pk">${x.card.map(c=>`<div><b>${tr1(c[0])}</b><span>${L(c[1])}</span></div>`).join('')}</div>${ti?`<button class="go" type="button" data-go="${nxt}">${V.code[nxt]} ${esc(byId[nxt]!=null?L(LESSONS[byId[nxt]].t):ti.getAttribute('data-title'))}</button>`:''}<div class="ops two" style="margin-top:10px"><button type="button" data-l>${x.calls?L(['Two new calls','Dos llamadas nuevas']):L(['Do it again','Hacerlo otra vez'])}</button><button type="button" data-norm>${L(['See the full lesson','Ver la lección completa'])}</button></div>`}
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const CT={'Big #':'# grande','All low':'Todos bajos','One low':'Uno bajo',Bars:'Barras',Dots:'Puntos',Ramp:'Rampa',Cliff:'Caída',Outlet:'Toma'},tr1=x=>ES&&CT[x]||x;
function draw(){const B=$('bar');$('nm').textContent=RFV2.code[les().id]+' · '+L(les().t);POS[at]=i;const q=steps();B.innerHTML=q.map((_,n)=>`<i class="${n<=i?'on':''}"></i>`).join('');B.setAttribute('aria-label',Math.min(i+1,q.length)+' / '+q.length);if(i>=q.length)return end();
 const s=q[i],a=R.activeElement,key=a&&S.contains(a)?[...a.attributes].filter(x=>/^data-/.test(x.name)).map(x=>`[${x.name}="${x.value}"]`).join(''):'',r=K[s.k](s),p=L(s.p);
 M.classList.toggle('two',!!r.v);S.innerHTML=`<div class="tx"><h2>${L(s.h)}</h2>${p?`<p>${p}</p>`:''}</div>${r.v?`<div class="vz">${r.v}</div>`:''}<div class="ct">${r.c}${s.k!=='rounds'&&/data-next/.test(r.c)?why(s):''}</div>`;
 if(key){const f=S.querySelector(key)||S.querySelector('[data-next]');f&&f.focus({preventScroll:true})}
 const n=S.querySelector('.go')||S.querySelector('.fb');if(n&&(st.ok||st.no!=null||st.sel!=null||st.up||st.g&&st.g.length))n.scrollIntoView({block:'nearest'})}
function step(n){clearInterval(tm);i=n;st={};draw();scrollTo(0,0)}
function open(n,keep){clearInterval(tm);at=n;if(les().calls&&!(keep&&deck.length)){deck=[D.c%4,(D.c+1)%4];D.c=(D.c+2)%4;save()}const p=keep&&POS[n]||0;step(p<steps().length?p:0)}
function ans(x){const q=steps()[i];if(st.ok)return;if(q.k==='call'){if(st.w==null){if(x===q.w){st.w=x;st.no=null;st.bad=[]}else{st.no=x;(st.bad=st.bad||[]).push(x)}}else if(x===q.w){st.ok=1;st.no=null}else{st.no=x;(st.bad=st.bad||[]).push(x)}return draw()}
 const a=q.k==='rounds'?q.r[st.q||0].a:q.a;if(x===a){st.ok=1;st.no=null}else{st.no=x;(st.bad=st.bad||[]).push(x)}draw()}
function see(n){st.sel=n;if(!st.seen.includes(n))st.seen.push(n);draw()}
function act(e){const q=s=>e.target.closest(s);let b;
 if(b=q('[data-go]'))location.hash=b.dataset.go;else if(q('[data-norm]'))setBranch('normal');else if(q('[data-l]'))open(at)
 else if(q('[data-next]')){const s=steps()[i];if(s.k==='rounds'&&(st.q||0)<s.r.length-1){st={q:(st.q||0)+1};draw();scrollTo(0,0)}else step(i+1)}
 else if(b=q('[data-a]'))ans(+b.dataset.a)
 else if(b=q('[data-i]'))see(+b.dataset.i)
 else if(b=q('[data-or]')){const x=+b.dataset.or;if(x===(st.c||0)){st.c=x+1;st.no=null}else st.no=x;draw()}
 else if(b=q('[data-mu]')){const x=+b.dataset.mu,s=steps()[i];if(s.it[x][1]){if(!st.g.includes(x))st.g.push(x);st.no=null}else{st.no=x;if(!st.bad.includes(x))st.bad.push(x)}draw()}
 else if(b=q('[data-seq]')){st.c=(st.c||0)+1;draw()}
 else if(q('[data-shot]')){st.c=(st.c||0)+1;draw()}
 else if(b=q('[data-set]')){const[n,m]=b.dataset.set.split(',').map(Number);st.v[n]=m;draw()}
 else if(b=q('[data-tr]')){const s=steps()[i],n=+b.dataset.tr,F=s.rows.map((r,k)=>r[2]?k:-1).filter(k=>k>=0);if(!s.rows[n][2])st.no=1;else if(F[st.c||0]===n){st.c=(st.c||0)+1;st.no=null}draw()}
 else if(q('[data-run]')){st.n=1;draw();tm=setInterval(()=>{st.n++;if(st.n>=20){clearInterval(tm);st.early=0;draw()}else{$('n').textContent=st.n;$('g').innerHTML=ingr('',st.n)}},230)}
 else if(q('[data-up]')){if((st.n||0)>=20)st.up=1;else st.early=1;draw()}
 else if(b=q('[data-loc]')){const g=steps()[i].go[st.g||0];st.loc=b.dataset.loc;st.show=null;if(st.loc!==g[0]){st.miss=(st.miss||0)+1;st.hint=LW[g[0]]}else{st.hint=null;st.miss=0}draw()}
 else if(b=q('[data-tile]')){const s=steps()[i],g=s.go[st.g||0];if(st.loc!==g[0]){st.hint=['Pick where you hook up first.','Primero elige dónde te conectas.'];if(st.loc){st.hint=LW[g[0]];st.miss=(st.miss||0)+1}}else if(b.dataset.tile!==g[1]){st.miss=(st.miss||0)+1;st.hint=TW[g[1]]}else{st.hint=null;st.miss=0;if((st.g||0)<s.go.length-1)st.show=g;else st.g=s.go.length}draw()}
 else if(q('[data-more]')){st.g=(st.g||0)+1;st.show=null;st.loc=null;draw()}
 else if(b=q('[data-sc]')){st.loc=b.dataset.sc;if(!st.scan.includes(st.loc))st.scan.push(st.loc);draw()}}
R.addEventListener('click',act);
R.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.closest&&e.target.closest('g.hot')){e.preventDefault();act(e)}});
R.addEventListener('input',e=>{if(e.target.id!=='sl')return;const q=steps()[i];st.x=+e.target.value;$('pv').innerHTML=q.v(st.x);$('sv').innerHTML=sv(q);$('sp').innerHTML=sp(q);q.goals.forEach((g,n)=>{if(!st.g.includes(n)&&g[1](st.x)){st.g.push(n);const l=S.querySelectorAll('.goals li')[n];l.classList.add('d');l.firstChild.textContent='✓'}})});
R.addEventListener('change',e=>{if(e.target.id==='sl'&&st.g.length===steps()[i].goals.length)draw()});

/* ---------- two branches of the course: Simple and Normal (Dillon, Jan 1, 2027). Same lessons, same progress; the choice stays on the device ---------- */
const byId={};LESSONS.forEach((x,n)=>{byId[x.id]=n});
const H=document.documentElement,TM=/[?&]tools?\b/.test(location.search),BK='rf-branch';
let br='';try{br=localStorage.getItem(BK)||''}catch(e){}
const cur=()=>(location.hash||'').slice(1)||'start',on=id=>br==='simple'&&byId[id]!=null;
RFV2.simple=on;
const au=window.__voAudio;if(au)au.addEventListener('play',()=>{if(on(cur()))au.pause()});
let shown='';
function show(){const id=cur(),sec=document.getElementById('m-'+id),yes=on(id)&&sec;document.querySelectorAll('section.sp-in').forEach(x=>{if(x!==sec||!yes)x.classList.remove('sp-in')});
 if(yes){sec.classList.add('sp-in');if(host.parentNode!==sec)sec.appendChild(host);if(au)au.pause();if(shown!==id){open(byId[id],1);(JSON.stringify(LESSONS[byId[id]].steps.map(x=>[x.it,x.v&&String(x.v)])).match(/[\w-]+/g)||[]).forEach(k=>{if(SH[k])new Image().src=`training-img/simple/${k}.jpg`})}shown=id}else{clearInterval(tm);shown=''}
 H.classList.toggle('sp-simple',br==='simple');document.querySelectorAll('.sp-sw button').forEach(b=>b.setAttribute('aria-pressed',String((b.dataset.br==='simple')===(br==='simple'))));
 if(RFV2.steps)RFV2.steps();dispatchEvent(new Event('resize'))}
function setBranch(b){br=b;try{localStorage.setItem(BK,b)}catch(e){}show();scrollTo(0,0)}
function theme(){host.setAttribute('data-m',H.getAttribute('data-mode')==='dark'?'dark':'light')}
theme();new MutationObserver(theme).observe(H,{attributes:true,attributeFilter:['data-mode']});
if(!TM){
 const sw=document.createElement('div');sw.className='sp-sw';sw.setAttribute('role','group');sw.setAttribute('aria-label',L(['Course version','Versión del curso']));
 sw.innerHTML=`<button type="button" data-br="simple">Simple</button><button type="button" data-br="normal">Normal</button>`;
 const f=document.querySelector('#top .v2-find');if(f){f.after(sw);f.parentNode.classList.add('sp-row')}
 document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-br]');if(!b)return;const d=b.closest('dialog');setBranch(b.dataset.br);if(d)d.close()});
 /* main course lessons whose simple version isn't written yet say so, only while Simple is on */
 const skip=/^(start|quiz|skills|lab-.*)$/;RFV2.groups.filter(g=>g.n<=5).forEach(g=>g.ids.forEach(id=>{const s=document.getElementById('m-'+id);if(!s||byId[id]!=null||skip.test(id))return;const n=document.createElement('p');n.className='sp-note';n.textContent=L(['There’s no simple version of this lesson yet, so this is the normal one.','Esta lección todavía no tiene versión simple, así que esta es la normal.']);s.insertBefore(n,s.querySelector('.mhead'))}));
 addEventListener('hashchange',show);show();
 const need=g=>g.ids.filter(id=>!skip.test(id)),rdy=RFV2.groups.filter(g=>g.n<5&&need(g).every(id=>byId[id]!=null)).map(g=>g.n),lst=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+L([' and ',' y '])+a[a.length-1];
 const RD=rdy.length>=5?['','']:rdy.length>1?[` Sections ${lst(rdy)} are ready. The rest shows the normal version for now.`,` Las secciones ${lst(rdy)} están listas. Lo demás muestra la versión normal por ahora.`]:[` Section ${lst(rdy)} is ready. Everything else shows the normal version for now.`,` La sección ${lst(rdy)} está lista. Lo demás muestra la versión normal por ahora.`];
 /* asked once per device; the browser checks in tools/ skip it unless the address has ?pick */
 if(!br&&(!navigator.webdriver||/[?&]pick\b/.test(location.search))){const d=document.createElement('dialog');d.className='sp-dl';d.setAttribute('aria-labelledby','sp-h');
  d.innerHTML=`<h2 id="sp-h">${L(['How do you want to learn?','¿Cómo quieres aprender?'])}</h2><button type="button" data-br="simple"><b>Simple</b><span>${L(['Short screens. Read a little, then do something.'+RD[0],'Pantallas cortas. Lees un poco y luego haces algo.'+RD[1]])}</span></button><button type="button" data-br="normal"><b>Normal</b><span>${L(['The full lessons, with every detail and a voiceover.','Las lecciones completas, con todos los detalles y narración.'])}</span></button><p>${L(['You can switch any time at the top of the page. What you finish counts in both.','Puedes cambiar cuando quieras, arriba en la página. Lo que termines cuenta en las dos.'])}</p>`;
  document.body.appendChild(d);d.addEventListener('close',()=>{if(!br)setBranch('normal');d.remove()});d.showModal()}}
