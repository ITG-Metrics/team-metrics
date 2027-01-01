/* The graduation cap that gets built one piece per finished section (Dillon, Jan 1, 2027). RFCap.play(svg,stage,name)
   Stages: 0 outline, 1 base, 2 board, 3 cable, 4 connector, 5 signal (finished), 6 passed the final exam: the tassel moves right to left, the cap is tossed and lands on the certificate.
   Used by notices() in course.js, which counts finished sections (not the section number), so it always builds in this order. Colors: .cap-f in course.css. */
(function(){
var BD='M32 11.5 60 25 32 38.5 4 25Z',BS='M16 35.6 32 43.3 48 35.6V45.5C48 52.5 16 52.5 16 45.5Z',O='var(--co)';
function cl(x,a,b){a=a||0;b=b==null?1:b;return Math.max(a,Math.min(b,x))}function seg(t,a,b){return cl((t-a)/(b-a))}function out(x){return 1-Math.pow(1-x,3)}function io(x){return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2}function back(x){return 1+2.2*Math.pow(x-1,3)+1.2*Math.pow(x-1,2)}
function settle(t,a,amp){return t<a?0:amp*Math.exp(-(t-a)*2.6)*Math.sin((t-a)*8)}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function draw(svg,p,name){
 var a=Math.PI*p.flip,ex=32+25.5*Math.cos(a),ey=26.2+11*Math.sin(a),len=16.8,sw=p.swing*Math.PI/180,L1=Math.hypot(ex-32,ey-25),tot=L1+len,r=p.run*tot,q1=cl(r/L1),q2=cl((r-L1)/len),
  cx=32+(ex-32)*q1,cy=25+(ey-25)*q1,hx=ex+Math.sin(sw)*len*q2,hy=ey+Math.cos(sw)*len*q2,tx=ex+Math.sin(sw)*(len+3.5),ty=ey+Math.cos(sw)*(len+3.5),u=p.pulse*(tot+4),v=u-L1,px=v<0?32+(ex-32)*u/L1:ex+Math.sin(sw)*v,py=v<0?25+(ey-25)*u/L1:ey+Math.cos(sw)*v;
 var dash='fill="none" stroke="var(--cg)" stroke-width=".9" stroke-dasharray="1.9 1.5"',es=/^es/.test(document.documentElement.lang||'');
 function gh(d,o){return o>0?'<path d="'+d+'" '+dash+' opacity="'+o+'"'+(p.plan<1?' style="clip-path:inset(0 '+(100-p.plan*100)+'% 0 0)"':'')+'/>':''}
 var s='',nm=name||'';
 if(p.cert>0){var fs=Math.min(4.6,98/Math.max(1,nm.length));
  s+='<g opacity="'+cl(p.cert*2)+'" transform="translate(32 '+(40+(1-out(p.cert))*18)+') scale('+(.8+.2*out(p.cert))+')"><rect x="-38" y="-20" width="76" height="42" rx="2.5" fill="#f8f5ec" stroke="#d9cfae" stroke-width=".5"/><rect x="-35.5" y="-17.5" width="71" height="37" rx="1.2" fill="none" stroke="#c9b98f" stroke-width=".5"/><text y="-3" text-anchor="middle" style="font:600 6px Georgia,serif;fill:#0c2230">'+(es?'Certificado':'Certificate')+'</text><text y="5.5" text-anchor="middle" style="font:400 '+fs+'px Georgia,serif;fill:#45565e">'+esc(nm)+'</text><path d="M-22 8.5H22" stroke="#b9ab84" stroke-width=".4"/><circle cx="27" cy="12.5" r="'+Math.max(0,4.6*back(seg(p.cert,.55,1)))*(p.cert>.55?1:0)+'" fill="#e2702a"/><path d="M25 12.5l1.5 1.6 2.7-3.2" fill="none" stroke="#fff" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" opacity="'+seg(p.cert,.85,1)+'"/></g>'}
 s+='<g transform="translate('+p.x+' '+p.y+') translate(32 30) rotate('+p.rot+') scale('+p.sc+') translate(-32 -30)">'+gh(BS,1-p.base)+gh(BD,1-p.board)+gh('M57.5 26.5V43',p.run>0?0:1)
  +(p.conn<1?'<circle cx="57.5" cy="46.5" r="3.9" '+dash+' opacity="'+(1-p.conn)*(p.plan<1?seg(p.plan,.85,1):1)+'"/>':'')
  +(p.base>0?'<path d="'+BS+'" fill="var(--cm)" opacity="'+cl(p.base*2)+'" transform="translate(0 '+(1-p.baseY)*16+')"/>':'')
  +(p.board>0?'<path d="'+BD+'" fill="var(--cb)" stroke="var(--cb)" stroke-width="2" stroke-linejoin="round" opacity="'+cl(p.board*2)+'" transform="translate(0 '+-(1-p.boardY)*18+')"/>':'')
  +(p.run>0?'<path d="M32 25L'+cx+' '+cy+(q2>0?'L'+hx+' '+hy:'')+'" fill="none" stroke="'+O+'" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="32" cy="25" r="2" fill="'+O+'"/>':'')
  +(p.conn>0?'<g transform="translate('+tx+' '+(ty+(1-p.connY)*9)+') rotate('+(-p.swing-(1-p.connY)*200)+') scale('+cl(p.conn*1.5)+')"><circle r="3.9" fill="'+O+'"/><path d="M-1.9 0H1.9M0-1.9V1.9" stroke="#fff" stroke-width=".9" stroke-linecap="round" opacity="'+(1-seg(p.connY,.75,1))+'"/></g>':'')
  +(p.pulse>0&&p.pulse<1?'<circle cx="'+px+'" cy="'+py+'" r="1.9" fill="#fff" stroke="'+O+'" stroke-width=".5"/>':'')+(p.ring>0&&p.ring<1?'<circle cx="'+tx+'" cy="'+ty+'" r="'+(3.9+p.ring*9)+'" fill="none" stroke="'+O+'" stroke-width="1.1" opacity="'+(1-p.ring)+'"/>':'')+'</g>';
 svg.innerHTML=s}
function built(s){function n(k){return s>k?1:0}return{plan:n(0),base:n(1),baseY:n(1),board:n(2),boardY:n(2),run:n(3),conn:n(4),connY:n(4),pulse:0,ring:0,swing:0,flip:0,x:0,y:0,rot:0,sc:1,cert:0}}
var F=[[1.5,function(t,p){p.plan=io(seg(t,.2,1.4))}],
 [1.2,function(t,p){var x=seg(t,.3,1);p.base=x;p.baseY=back(x)}],
 [1.4,function(t,p){var x=seg(t,.3,.95);p.board=x;p.boardY=x*x;p.y=Math.sin(seg(t,.95,1.25)*Math.PI)*1.4}],
 [3,function(t,p){p.run=io(seg(t,.3,1.4));p.swing=settle(t,1.3,13)}],
 [2.8,function(t,p){var x=seg(t,.3,1.1);p.conn=x;p.connY=out(x);p.swing=settle(t,1.1,9)}],
 [3,function(t,p){var q=seg(t,1.6,2.5);p.pulse=q>0?q:seg(t,.3,1.2);p.ring=t>2.4?seg(t,2.45,3):seg(t,1.15,1.8)}],
 [5.4,function(t,p){var f=seg(t,.4,1.5),j=seg(t,2.3,3.9);p.flip=io(f);p.swing=t>3.9?settle(t,3.9,10):f<1?Math.sin(f*Math.PI)*16:settle(t,1.5,-12);p.cert=seg(t,2.7,3.7);
  p.y=-Math.sin(j*Math.PI)*26-io(j)*15+Math.sin(seg(t,2.05,2.3)*Math.PI)*2;p.x=-io(j)*24;p.rot=io(j)*348;p.sc=1-io(j)*.42}]];
window.RFCap={at:function(svg,s,t,name){var p=built(s);F[s][1](t,p);draw(svg,p,name)},
 play:function(svg,s,name){var n=F[s][0],wait=.3,t0=0;svg.setAttribute('viewBox','-14 -4 92 70');
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){this.at(svg,s,n,name);return}
  this.at(svg,s,0,name);function step(now){if(!t0)t0=now;if(!svg.isConnected)return;var t=Math.max(0,(now-t0)/1000-wait);RFCap.at(svg,s,Math.min(n,t),name);if(t<n)requestAnimationFrame(step)}requestAnimationFrame(step)}};
})();
