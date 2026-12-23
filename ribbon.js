/* The signal ribbon from Homerun, shared by the scorecards and the training course (polished look only).
   Slow lines in blue to orange with one orange dot, behind the page title; faded out before the content starts.
   On the scorecards the dot IS the dot of the crest in the title: it hops off the crest, bounces along the top line, leaves on the
   right, comes back in on the left and jumps back into the crest. Phones, print and reduced motion keep the dot in the crest.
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
 var css='@media screen and (min-width:700px){html.rib-fly .sc-title::before{-webkit-mask-image:radial-gradient(circle at 50% 28.125%,transparent .092em,#000 .1em);mask-image:radial-gradient(circle at 50% 28.125%,transparent .092em,#000 .1em)}html.rib-hit .sc-title::before{animation:ribhit .5s ease-out}}@keyframes ribhit{30%{transform:translateY(3px) scale(.96)}65%{transform:translateY(-1px) scale(1.015)}}.sig-dot{position:absolute;z-index:-1;top:0;left:0;right:0;height:var(--rib-h,380px);overflow:hidden;pointer-events:none}.sig-dot i{position:absolute;left:0;top:0;border-radius:50%;background:#e2702a;will-change:transform}html.rib-dk .sig-dot i{background:#ff9a5c}@media print{.sig-dot{display:none}}';
 var W=0,H=0,t=4,dot=.3,last=0,was=0,dk=null,grad,S=Math.sin,still=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
 function dark(){var m=/\d+/.exec(getComputedStyle(d.body).backgroundColor);return m&&+m[0]<90}
 function paint(){dk=dark();root.classList.toggle('rib-dk',dk);var a=dk?['134,168,255','120,160,190','255,154,92']:['43,87,208','70,104,150','226,112,42'],k=dk?.9:1;
  grad=c.createLinearGradient(0,0,W,0);[[0,a[0],0],[.16,a[0],.08],[.42,a[0],.3],[.66,a[1],.27],[.88,a[2],.4],[1,a[2],.12]].forEach(function(q){grad.addColorStop(q[0],'rgba('+q[1]+','+q[2]*k+')')})}
 function size(){var r=Math.min(2,window.devicePixelRatio||1);W=box.clientWidth;H=box.clientHeight;cv.width=Math.round(W*r);cv.height=Math.round(H*r);c.setTransform(r,0,0,r,0,0);paint()}
 function y(u,v){var x=u*Math.max(.55,Math.min(1.25,W/1200)),A=Math.min(H*.2,W<700?38:76);return H*.4-(u-.5)*H*.16+A*(.75*S(x*5.2+t*.22)+.32*S(x*9.1-t*.17+1.3))+v*A*(.62*S(x*4.1-t*.13+.6)+.34*S(x*7.3+t*.1+2.2+v*.5))}
 /* ---- the crest's dot (scorecards only) ---- */
 var crest=!course&&d.querySelector('.sc-title'),ball=null,seat=null,rip=[],mode='rest',clock=0,wait=1.6,bx=0,hop=0,hp=0,from=null;
 if(crest&&!still){st.textContent+=css;var bw=d.createElement('div');bw.className='sig-dot';bw.setAttribute('aria-hidden','true');ball=d.createElement('i');bw.appendChild(ball);d.body.insertBefore(bw,box.nextSibling)}
 /* where the dot sits in the logo: same numbers as .sc-title::before (1.32em square) and the circle in logo/team-*.svg */
 function findSeat(){if(!crest.isConnected)crest=d.querySelector('.sc-title')||crest;var q=crest.getBoundingClientRect(),b=box.getBoundingClientRect(),z=1.32*parseFloat(getComputedStyle(crest).fontSize);
  seat=W>=700&&q.width?{x:q.left-b.left+z/2,y:q.top-b.top+q.height/2-z*.21875,r:z*.061}:null;
  root.classList.toggle('rib-fly',!!seat);ball.style.display=seat?'':'none';if(seat)ball.style.width=ball.style.height=seat.r*2+'px'}
 function top(x){return y(x/W,-1)-seat.r}
 function touch(x,a){rip.push({x:x,a:a,t:0});if(rip.length>5)rip.shift()}
 function arc(p,x0,y0,x1,y1,up){var h=Math.max(y0,y1)-Math.min(y0,y1)+up;/* peak about `up` above the higher end */return[x0+(x1-x0)*p,y0+(y1-y0)*p-4*(h-Math.abs(y1-y0)/2)*p*(1-p)]}
 function move(e){if(!seat)return;clock+=e;rip.forEach(function(q){q.t+=e});rip=rip.filter(function(q){return q.t<2.2});
  var X=seat.x,Y=seat.y,p,q,land=X+Math.max(230,W*.24),pad=Math.max(-12,X-110);
  if(mode==='rest'){p=clock/.5;if(clock<.5)Y-=clock<.3?5*4*(clock/.3)*(1-clock/.3):2*4*((clock-.3)/.2)*(1-(clock-.3)/.2);
   if(clock>wait-.22)Y+=2*S(Math.min(1,(clock-wait+.22)/.22)*1.57);/* small dip before the jump */
   if(clock>=wait){mode='out';clock=0;root.classList.remove('rib-hit')}}
  else if(mode==='out'){p=Math.min(1,clock/1.25);q=arc(p,X,Y,land,top(land),52);X=q[0];Y=q[1];if(p===1){mode='ride';bx=land;hop=44;hp=0;touch(bx,13)}}
  else if(mode==='ride'||mode==='back'){bx+=e*Math.max(80,W*.085);hp+=e/(.3+Math.sqrt(hop)*.085);
   if(hp>=1){hp=0;touch(bx,3+hop*.2);hop=Math.max(13,hop*.66)}
   X=bx;Y=top(bx)-4*hop*hp*(1-hp);
   if(mode==='ride'&&bx>W+14){mode='back';bx=-14;hop=16;hp=0}
   if(mode==='back'&&bx>=pad){mode='in';clock=0;from=[X,Y];touch(bx,10)}}
  else{p=Math.min(1,clock/1.05);q=arc(p,from[0],from[1],X,Y,46);X=q[0];Y=q[1];if(p===1){mode='rest';clock=0;wait=6;root.classList.add('rib-hit')}}
  Y=Math.max(seat.r+5,Y);/* never off the top edge when the wave runs high */
  ball.style.transform='translate('+(X-seat.r).toFixed(2)+'px,'+(Y-seat.r).toFixed(2)+'px)'}
 function ripple(x){var o=0;rip.forEach(function(q){var g=Math.abs(x-q.x);if(g<300)o+=q.a*Math.min(1,q.t*9)*Math.exp(-g*g/14000-q.t*2.4)*Math.cos(g*.045-q.t*8)});return o}
 function draw(){c.clearRect(0,0,W,H);c.strokeStyle=grad;c.lineWidth=1;var N=W<700?16:24,s=Math.max(8,W/130);
  var R=[],z=0;if(rip.length)for(var k=-s;k<=W+s;k+=s)R.push(ripple(k));
  for(var i=0;i<N;i++){z=0;var v=i/(N-1)*2-1;c.beginPath();for(var x=-s;x<=W+s;x+=s){var q=y(x/W,v);if(R.length)q+=R[z++]*(1-v)/2;x<0?c.moveTo(x,q):c.lineTo(x,q)}c.stroke()}
  if(W<700||crest)return; /* on a phone the dot would sit on the title's letters */
 c.fillStyle='rgba('+(dk?'255,154,92,':'226,112,42,')+Math.max(0,Math.min(1,(dot-.12)*8,(1-dot)*8))+')';c.beginPath();c.arc(dot*W,y(dot,-1),4.5,0,6.3);c.fill()}
 /* the course landing page has its own video, so the ribbon stays off there */
 function off(){var h=course&&d.getElementById('m-start');h=!!(h&&h.offsetParent);box.classList.toggle('off',h);return h}
 function check(){if(ball)findSeat();if(box.clientWidth!==W||box.clientHeight!==H||dark()!==dk){size();if(ball)findSeat();draw()}return off()}
 function loop(n){if(d.hidden||scrollY>H||check()){last=was=0;return setTimeout(function(){requestAnimationFrame(loop)},400)}
  if(ball){var f=was?Math.min(.05,(n-was)/1000):.016;was=n;t+=f*.6;move(f);if(n-last>32){last=n;draw()}}
  else if(n-last>32){var e=last?Math.min(.06,(n-last)/1000):.016;last=n;t+=e*.6;dot+=e/38;if(dot>1)dot=.12;draw()}requestAnimationFrame(loop)}
 size();if(ball){findSeat();move(0)}draw();off();if(still)setInterval(check,700);else requestAnimationFrame(loop)}
d.body?start():d.addEventListener('DOMContentLoaded',start)})();
