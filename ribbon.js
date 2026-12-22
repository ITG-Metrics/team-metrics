/* The signal ribbon from Homerun, shared by the scorecards and the training course (polished look only).
   Slow lines in blue to orange with one orange dot, behind the page title; faded out before the content starts.
   Still picture with reduced motion. Stops when scrolled away, when the tab is hidden, and inside Homerun (which has its own). */
(function(){
var d=document,root=d.documentElement,course=root.classList.contains('v3');
if(window.self!==window.top||!(course||root.classList.contains('pol')))return;
function start(){
 var box=d.createElement('div'),cv=d.createElement('canvas'),c=cv.getContext('2d');if(!c)return;
 box.className='sig-rib';box.setAttribute('aria-hidden','true');box.appendChild(cv);
 var st=d.createElement('style');st.textContent='body{isolation:isolate}.sig-rib{position:absolute;z-index:-1;top:0;left:0;right:0;height:var(--rib-h,380px);overflow:hidden;pointer-events:none;-webkit-mask-image:linear-gradient(#000 45%,transparent);mask-image:linear-gradient(#000 45%,transparent);background:radial-gradient(760px 340px at 4% 0,var(--rib-a),transparent),radial-gradient(760px 340px at 97% 0,var(--rib-b),transparent);transition:opacity .4s}.sig-rib canvas{display:block;width:100%;height:100%}'
  +'html{--rib-a:rgba(43,87,208,.13);--rib-b:rgba(226,112,42,.12)}html.rib-dk{--rib-a:rgba(60,105,235,.22);--rib-b:rgba(226,112,42,.14)}'
  +(course?'@media(min-width:1100px){body.pcok .sig-rib{left:256px}}.sig-rib.off{opacity:0}':'')+'@media(max-width:700px){html{--rib-h:300px}}@media print{.sig-rib{display:none}}';
 d.head.appendChild(st);d.body.insertBefore(box,d.body.firstChild);
 var W=0,H=0,t=4,dot=.3,last=0,dk=null,grad,S=Math.sin,still=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
 function dark(){var m=/\d+/.exec(getComputedStyle(d.body).backgroundColor);return m&&+m[0]<90}
 function paint(){dk=dark();root.classList.toggle('rib-dk',dk);var a=dk?['134,168,255','120,160,190','255,154,92']:['43,87,208','70,104,150','226,112,42'],k=dk?.9:1;
  grad=c.createLinearGradient(0,0,W,0);[[0,a[0],0],[.16,a[0],.08],[.42,a[0],.3],[.66,a[1],.27],[.88,a[2],.4],[1,a[2],.12]].forEach(function(q){grad.addColorStop(q[0],'rgba('+q[1]+','+q[2]*k+')')})}
 function size(){var r=Math.min(2,window.devicePixelRatio||1);W=box.clientWidth;H=box.clientHeight;cv.width=Math.round(W*r);cv.height=Math.round(H*r);c.setTransform(r,0,0,r,0,0);paint()}
 function y(u,v){var x=u*Math.max(.55,Math.min(1.25,W/1200)),A=Math.min(H*.2,W<700?38:76);return H*.4-(u-.5)*H*.16+A*(.75*S(x*5.2+t*.22)+.32*S(x*9.1-t*.17+1.3))+v*A*(.62*S(x*4.1-t*.13+.6)+.34*S(x*7.3+t*.1+2.2+v*.5))}
 function draw(){c.clearRect(0,0,W,H);c.strokeStyle=grad;c.lineWidth=1;var N=W<700?16:24,s=Math.max(8,W/130);
  for(var i=0;i<N;i++){var v=i/(N-1)*2-1;c.beginPath();for(var x=-s;x<=W+s;x+=s){var q=y(x/W,v);x<0?c.moveTo(x,q):c.lineTo(x,q)}c.stroke()}
  if(W<700)return; /* on a phone the dot would sit on the title's letters */
 c.fillStyle='rgba('+(dk?'255,154,92,':'226,112,42,')+Math.max(0,Math.min(1,(dot-.12)*8,(1-dot)*8))+')';c.beginPath();c.arc(dot*W,y(dot,-1),4.5,0,6.3);c.fill()}
 /* the course landing page has its own video, so the ribbon stays off there */
 function off(){var h=course&&d.getElementById('m-start');h=!!(h&&h.offsetParent);box.classList.toggle('off',h);return h}
 function check(){if(box.clientWidth!==W||box.clientHeight!==H||dark()!==dk){size();draw()}return off()}
 function loop(n){if(d.hidden||scrollY>H||check()){last=0;return setTimeout(function(){requestAnimationFrame(loop)},400)}
  if(n-last>32){var e=last?Math.min(.06,(n-last)/1000):.016;last=n;t+=e*.6;dot+=e/38;if(dot>1)dot=.12;draw()}requestAnimationFrame(loop)}
 size();draw();off();if(still)setInterval(check,700);else requestAnimationFrame(loop)}
d.body?start():d.addEventListener('DOMContentLoaded',start)})();
