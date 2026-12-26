/* Shared signal model for the trial tools: trouble-call.html, drop-sandbox.html, xm2-practice.html.
   Simplified teaching math. Limits match the course cheat sheet. */
var RF=(function(){
  // places a fault can sit, in signal order; test point k sees everything at place <= k
  var LOC=['plant','drop','in1','split','in2'];
  var LOCN=['The plant (tap port or before)','The drop and its fittings','Cable from ground block to splitter','The splitter','The outlet run'];
  var PT=['Tap port','Ground block','Splitter input','Splitter output','Outlet'];
  var PTM=['Tap port','Your drop in the lockbox','Central wall plate','Start of the jump','Outlet in the room'];
  var UP=[16.4,22.8,29.2,35.6];
  var g=function(f,c,w){return Math.exp(-Math.pow((f-c)/w,2))}, p10=function(x){return Math.pow(10,x/10)}, l10=function(x){return 10*Math.log10(x)};
  function cliff(f,s){return f<=s?0:Math.min(45,Math.pow((f-s)/160,1.6)*47)}
  function rg6(f,ft){return .2435*Math.sqrt(f)*ft/100}
  var CH=[],f; for(f=111;f<=627;f+=6)CH.push({f:f,b:0});
  for(f=636;f<=804;f+=6)if(f<744||f>762)CH.push({f:f,b:1});
  for(f=816;f<=996;f+=6)CH.push({f:f,b:2});
  function rng(s){return function(){s=(s+0x6D2B79F5)|0;var t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
  function jit(c,k,i){return rng(c.seed*977+k*131+i*7919)()-.5}

  // each fault: n name, loss(f) dB, rip [dB, feet between the two bad spots], ing noise added to the downstream (dBmV), src upstream noise at the leak itself
  var F={
    loose:{n:'Loose or bad fitting',loss:function(f){return 1+8.5*Math.exp(-f/110)},rip:[.7,18],ing:-21,src:-19,
      why:'The low end drops most, so TX climbs. The gap in the shield lets cell signals in, which knocks MER down around 627 and 738 MHz even though the level looks fine.'},
    water:{n:'Water in the cable',loss:function(f){return 2+cliff(f,800)},rip:[.4,40],ing:-42,
      why:'Water hits the highest frequencies hardest. The low channels barely move, then the top falls off a cliff and takes OFDM 2 with it.'},
    kink:{n:'Kinked or crushed cable',loss:function(){return 4},rip:[4.5,14],ing:-43,
      why:'The crushed spot is no longer 75 ohms, so signal bounces between it and the next fitting. That echo draws waves across the scan and puts Flux (ICFR) in the red.'},
    oldsplit:{n:'Old 900 MHz splitter',loss:function(f){return 1+cliff(f,860)},rip:[.3,20],ing:-50,only:3,
      why:'It passes everything below 900 MHz and cuts off above it. Most of the scan looks fine, but OFDM 2 fails.'},
    deadleg:{n:'Failed splitter leg',loss:function(){return 19},rip:[.3,20],ing:-50,only:3,
      why:'A failed leg takes the same big bite out of every channel. The scan keeps its shape but sits far too low, and TX climbs to make up for it.'},
    open:{n:'Open splitter port',loss:function(){return 0},rip:[1.3,12],ing:-29,src:-22,only:3,
      why:'A port with no terminator is an antenna and an echo point. It adds small waves and lets noise into the upstream. Cap it.'},
    rg59:{n:'Too much loss: long RG59 run',loss:function(f){return .33*Math.sqrt(f)*1.6},rip:[.2,40],ing:-46,
      why:'Loss grows smoothly with frequency, so the scan tilts downhill with no cliff. Swap it for RG6 or shorten the run.'},
    extra:{n:'Extra 100 ft of RG6',loss:function(f){return rg6(f,100)},rip:[0,40],ing:-50,
      why:'Nothing is broken. 100 ft of RG6 takes about 6 dB at 600 MHz and much less on the upstream, so the scan tilts a little more.'},
    chew:{n:'Chewed or torn cable',loss:function(f){return 3+3*Math.exp(-f/110)},rip:[1.1,24],ing:-24,src:-17,
      why:'The shield is open, so cell signals and noise get straight in. MER drops around 627 and 738 MHz and ingress fails, while the levels only sag a little.'},
    cascade:{n:'Too many splitters in line',loss:function(f){return 11+2.5*f/1000},rip:[.3,20],ing:-50,only:3,
      why:'Every splitter takes its share, and it adds up. The whole scan drops evenly, and TX climbs by the same amount because the upstream pays for every split too.'},
    branch:{n:'Noise from another device’s line',loss:function(){return 0},rip:[0,40],ing:-50,src:-17,upn:1,only:3,
      why:'Noise getting in on one leg goes back up through the splitter and lands on everyone’s upstream. The modem’s own run scans clean, its downstream looks great, and its upstream MER is still bad.'},
    boxsplit:{n:'Fed from a splitter at the tap',loss:function(f){return 11+2*f/1000},rip:[.3,12],ing:-50,only:1,
      why:'An 8-way splitter takes about 12 dB before the signal even leaves the lockbox. It still passes there, but nothing is left for the drop, the plate and the jump. TX runs too high for the same reason.'},
    wrongline:{n:'Wrong unit’s line hooked up',loss:function(){return 60},rip:[0,40],ing:-50,only:1,
      why:'The tap port is good and the line it feeds is good. It just goes to somebody else’s apartment, so there is nothing at this unit’s plate.'},
    inter:{n:'Intermittent connection',loss:function(){return 0},rip:[0,40],ing:-50,
      why:'The connection opens up for a moment and then comes back. Any single scan can look perfect, so you have to watch it over time.'},
    cut:{n:'Broken or cut line',loss:function(){return 60},rip:[0,40],ing:-50,src:-27,
      why:'No signal gets past the break. The open end also works like an antenna, so there is some noise on it from the lockbox side.'},
    barrel:{n:'Bad wall plate or barrel',loss:function(f){return 1.5+15*Math.pow(Math.max(0,f-430)/570,1.5)},rip:[.9,10],ing:-46,
      why:'A corroded or painted barrel holds the low channels and loses more and more toward the top, so OFDM falls first. The cable on both sides of it can be perfect.'},
    filter:{n:'Old filter on the line',loss:function(f){return 38/(1+Math.exp((f-47)/3))},rip:[.2,20],ing:-50,
      why:'A leftover filter lets the downstream through and blocks the upstream. Every downstream reading looks great while TX climbs to the limit.'},
    ampoff:{n:'House amp with no power',loss:function(){return 34},rip:[.3,20],ing:-50,only:3,
      why:'With no power, an amp’s regular ports pass almost nothing. The passive port still works, so whatever is on that one stays up.'},
    addsplit:{n:'Extra splitter on this line',loss:function(f){return 9+3*f/1000},rip:[.3,12],ing:-50,
      why:'Another splitter takes its share of everything: the whole scan drops evenly on this line only, and TX climbs by the same amount.'},
    unhooked:{n:'Not connected at the splitter',loss:function(){return 60},rip:[0,40],ing:-50,
      why:'The port is good and the cable is good. They just aren’t connected to each other, so the outlet has nothing on it.'},
    hiss:{n:'Noise from another line',loss:function(){return 0},rip:[0,40],ing:-50,why:''},
    suck:{n:'Plant suck-out',loss:function(f){return 24*g(f,447,26)},rip:[0,40],ing:-50,only:0,
      why:'A deep notch that is already there at the tap port. Nothing in the house can put those channels back.'},
    low:{n:'Low tap',loss:function(f){return f<100?0:24},rip:[0,40],ing:-50,only:0,
      why:'Every channel leaves the tap far too low. The house can only make it lower.'},
    noise:{n:'Upstream noise on the node',loss:function(){return 0},rip:[0,40],ing:-50,only:0,
      why:'Port MER is bad as well as modem MER, and it is just as bad at the tap. The noise is shared by the whole node.'}
  };
  function base(seed,kind){var r=rng(seed||1);if(kind==='m')return{kind:'m',seed:seed||1,tap:[8+1.2*r(),12+1*r()],t0:40.5+1.5*r(),drop:3,in1:60+Math.round(6*r())*10,ways:2,in2:25+Math.round(3*r())*5,faults:[]};return{seed:seed||1,tap:[7.5+1.5*r(),11.5+1.5*r()],t0:40.5+2*r(),drop:90+Math.round(6*r())*10,in1:20+Math.round(3*r())*5,ways:2,in2:25+Math.round(4*r())*5,faults:[]}}
  var SPL={1:[0,0],2:[3.5,.9],3:[5.5,1.2],4:[7,1.5]};
  function seen(c,k){return c.faults.filter(function(x){return x.at<=k})}
  function loss(c,k,f){var l=0;
    if(k>=1)l+=rg6(f,c.drop); if(k>=2)l+=rg6(f,c.in1); if(k>=3)l+=SPL[c.ways][0]+SPL[c.ways][1]*f/1000; if(k>=4)l+=rg6(f,c.in2);
    seen(c,k).forEach(function(x){var d=F[x.t];l+=d.loss(f)+(x.db||d.rip[0])*Math.sin(2*Math.PI*f*(x.ft||d.rip[1])/418+x.at)}); return l}
  // noise from a leak at x loses everything between x and the meter, so loss can hide ingress
  function behind(c,k,x,f){return Math.max(0,loss({drop:c.drop,in1:c.in1,ways:c.ways,in2:c.in2,faults:c.faults.filter(function(y){return y!==x&&y.at<=x.at})},x.at,f)-loss(c,k,f))}
  function src(x){return x.src||F[x.t].src||F[x.t].ing}
  function meas(c,k){
    var ch=CH.map(function(q,i){var f=q.f,lv=c.tap[0]+(c.tap[1]-c.tap[0])*(f-108)/891-loss(c,k,f)+.6*jit(c,k,i), n=p10(-(41+1.2*jit(c,k,i+500)))+p10(-(lv+49));
      seen(c,k).forEach(function(x){var a=F[x.t].ing;if(a>-30)n+=p10(a-lv)*(g(f,630,15)+.8*g(f,738,9))});
      return{f:f,b:q.b,lvl:Math.max(-42,lv),mer:Math.max(8,-l10(n))}});
    var tx=UP.map(function(f){return Math.min(61,c.t0+loss(c,k,f))}), icfr=UP.map(function(f){var a=99,b=-99,i,v;for(i=-2.8;i<=2.8;i+=.2){v=loss(c,k,f+i);a=Math.min(a,v);b=Math.max(b,v)}return b-a+.2+.2*Math.abs(jit(c,k,f))});
    var noise=c.faults.some(function(x){return x.t==='noise'}), leak=c.faults.some(function(x){return F[x.t].ing>-30&&x.at>0&&x.at<=k});
    var port=(noise?21:37)+jit(c,k,71), leak=leak||c.faults.some(function(x){return F[x.t].upn&&x.at<=k}),up=Math.min(port-.8,leak?26+jit(c,k,72):99);
    // toward the house: only faults past this point
    var ing=-50; c.faults.forEach(function(x){if(x.at>k)ing=Math.max(ing,src(x)-behind(c,k,x,98))});
    var avg=function(b){var a=ch.filter(function(q){return q.b===b});return a.reduce(function(s,q){return s+q.mer},0)/a.length};
    var echo=0,big=0;seen(c,k).forEach(function(x){if(F[x.t].rip[0]>big){big=F[x.t].rip[0];echo=x.ft||F[x.t].rip[1]}});
    return{ch:ch,tx:tx,ofdma:c.t0+1.5+loss(c,k,62),icfr:icfr,port:port,up:up,ing:ing,m1:avg(1),m2:avg(2),echo:big>1?echo:0,k:k}}
  // ingress trace across 5-125 MHz, looking toward the house from point k
  function ingAt(c,k,f,r){var v=-50+2*(r-.5)+9*Math.exp(-(f-5)/5);
    c.faults.forEach(function(x){if(x.at<=k)return;var a=src(x)-behind(c,k,x,f);if(a<=-50)return;var h=a+50;v=Math.max(v,-50+h*(.55*g(f,17,9)+(f>=88&&f<=108?.82+.18*Math.sin(f*2.7):0)+.4*g(f,54,8))+3*(r-.5))});return Math.min(v,-8)}
  function chk(m){var sc=m.ch.filter(function(q){return!q.b}),of=m.ch.filter(function(q){return q.b}),ext=function(a,h){return a.reduce(function(x,q){return Math.abs(q[h])>Math.abs(x[h])?q:x})},min=function(a){return a.reduce(function(x,q){return q.mer<x.mer?q:x})};
    var r=ext(sc,'lvl'),o=ext(of,'lvl'),s=min(sc),mx=m.tx.reduce(function(a,b){return b>a?b:a}),mn=Math.min.apply(0,m.tx),t=mn<25?mn:mx,ic=Math.max.apply(0,m.icfr),mm=Math.min(m.m1,m.m2),R=function(v){return Math.round(v*10)/10},S=function(v){v=R(v);return(v>0?'+':'')+v.toFixed(1)};
    return[
     {id:'rx',n:'SC-QAM level',v:S(r.lvl)+' dBmV',s:'farthest from 0, at '+r.f+' MHz',ok:Math.abs(R(r.lvl))<=12},
     {id:'snr',n:'SC-QAM MER',v:R(s.mer).toFixed(1)+' dB',s:'lowest, at '+s.f+' MHz',ok:R(s.mer)>=33},
     {id:'ofl',n:'OFDM level',v:S(o.lvl)+' dBmV',s:'farthest from 0, at '+o.f+' MHz',ok:Math.abs(R(o.lvl))<=15},
     {id:'ofm',n:'OFDM mean MER',v:R(mm).toFixed(1)+' dB',s:'OFDM '+(m.m1<m.m2?1:2)+', the lower block',ok:R(mm)>=33},
     {id:'tx',n:'Upstream TX',v:R(t).toFixed(1)+' dBmV',s:t===mn?'lowest carrier':'highest carrier',ok:R(t)>=25&&R(t)<=54},
     {id:'icfr',n:'Flux ICFR',v:R(ic).toFixed(1)+' dB',s:'red over 3 dB',ok:R(ic)<=3},
     {id:'up',n:'Upstream MER',v:Math.round(m.up)+' / '+Math.round(m.port),s:'modem / port, '+(m.up>=30?'both clean':m.port<30?'both low':'only the modem low'),ok:m.up>=30}]}
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  // read a graph: point, slide a finger or use the arrow keys, and it snaps to the nearest point. p: xs (sorted), W, H, top, bot, row(i) -> {t: first line, a: [[text,color]..], y: dots [[y,color]..], bar}
  function probe(el,p){var N='http://www.w3.org/2000/svg',G=document.createElementNS(N,'g'),at=-1,mk=/^touch/;G.setAttribute('pointer-events','none');G.setAttribute('class','probe');G.setAttribute('font-family','Inter,system-ui,sans-serif');el.appendChild(G);
    function hide(){at=-1;G.innerHTML=''}
    function show(i){if(i===at)return;at=i;var x=p.xs[i],r=p.row(i),h='';
      if(r.bar)h+='<rect x="'+(x-r.bar[1]/2-.6)+'" y="'+r.bar[0]+'" width="'+(r.bar[1]+1.2)+'" height="'+Math.max(0,p.bot-r.bar[0])+'" fill="#fff"/>';
      h+='<path d="M'+x+' '+p.top+'V'+(r.bar?r.bar[0]:p.bot)+'" stroke="#fff" stroke-opacity=".45"/>';r.y.forEach(function(q){h+='<circle cx="'+x+'" cy="'+q[0]+'" r="4" fill="'+q[1]+'" stroke="#fff" stroke-width="1.5"/>'});
      h+='<g><rect class="bx" rx="7" fill="#061118" fill-opacity=".94" stroke="#5b6b7d"/><text class="t1" font-size="12.5" fill="#c3ccd8">'+r.t+'</text><text class="t2" font-size="14" font-weight="600">'+r.a.map(function(q,j){return'<tspan'+(j?' dx="9"':'')+' fill="'+q[1]+'">'+q[0]+'</tspan>'}).join('')+'</text></g>';
      G.innerHTML=h;var a=G.querySelector('.t1'),b=G.querySelector('.t2'),w=Math.max(a.getComputedTextLength(),b.getComputedTextLength()+(r.a.length-1)*9)+20,l=x+12+w<=p.W-2?x+12:x-12-w;l=Math.max(2,Math.min(p.W-2-w,l));
      var bx=G.querySelector('.bx');bx.setAttribute('x',l);bx.setAttribute('y',2);bx.setAttribute('width',w);bx.setAttribute('height',42);a.setAttribute('x',l+10);a.setAttribute('y',18);b.setAttribute('x',l+10);b.setAttribute('y',36)}
    function near(e){var b=el.getBoundingClientRect(),x=(e.clientX-b.left)*p.W/b.width,i=0,d=1e9;p.xs.forEach(function(v,j){var q=Math.abs(v-x);if(q<d){d=q;i=j}});show(i)}
    el.style.touchAction='pan-y';el.style.cursor='crosshair';el.setAttribute('tabindex','0');el.onpointermove=el.onpointerdown=near;el.onpointerleave=function(e){if(e.pointerType!=='touch')hide()};el.onblur=hide;
    el.onkeydown=function(e){var d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(e.key==='Escape'&&at>=0){hide();e.stopPropagation()}if(d){e.preventDefault();show(at<0?(d>0?0:p.xs.length-1):Math.max(0,Math.min(p.xs.length-1,at+d*(e.shiftKey?10:1))))}}}
  function sg(v){v=Math.round(v*10)/10;return(v>0?'+':v<0?'\u2212':'')+Math.abs(v).toFixed(1)}
  // full-band scan: bars = level, dots = MER, red lines = fail lines, ghost = healthy level
  function scan(el,m,o){o=o||{};var W=Math.max(280,el.clientWidth||600),H=o.h||(W<460?220:270),L=30,Rr=28,T=18,B=24,x=function(f){return L+(f-105)/900*(W-L-Rr)},y=function(v){return T+(25-Math.max(-42,Math.min(25,v)))/67*(H-T-B)},yM=function(v){return T+(50-Math.max(10,Math.min(50,v)))/40*(H-T-B)},w=Math.max(1,6/900*(W-L-Rr)-.6),h='';
    [20,0,-20,-40].forEach(function(v){h+='<path d="M'+L+' '+y(v)+'H'+(W-Rr)+'" stroke="#2b3547"/><text x="'+(L-5)+'" y="'+(y(v)+4)+'" text-anchor="end">'+v+'</text>'});
    [45,33,20].forEach(function(v){h+='<text x="'+(W-Rr+5)+'" y="'+(yM(v)+4)+'" fill="#c58cff">'+v+'</text>'});
    if(o.only==null)(W<460?[200,500,800]:[200,400,600,800,1000]).forEach(function(v){h+='<text x="'+x(v)+'" y="'+(H-7)+'" text-anchor="middle">'+v+(v===(W<460?800:1000)?'':'')+'</text>'});
    m.ch.forEach(function(q,i){var bad=Math.abs(q.lvl)>(q.b?15.05:12.05);h+='<rect data-i="'+i+'" x="'+(x(q.f)-w/2)+'" y="'+y(q.lvl)+'" width="'+w+'" height="'+(H-B-y(q.lvl))+'" fill="'+(o.sel===i?'#fff':bad?'#ff5f66':q.b?'#2fbf7a':'#249a62')+'"/>'});
    if(o.ghost)h+='<path d="M'+o.ghost.ch.map(function(q){return x(q.f).toFixed(1)+' '+y(q.lvl).toFixed(1)}).join('L')+'" fill="none" stroke="#e6edf3" stroke-width="1.6" stroke-dasharray="5 4"/>';
    [[108,630,12],[633,999,15]].forEach(function(z){[1,-1].forEach(function(s){h+='<path d="M'+x(z[0])+' '+y(z[2]*s)+'H'+x(z[1])+'" stroke="#ff5f66" stroke-width="1.4"/>'})});
    m.ch.forEach(function(q){h+='<circle cx="'+x(q.f).toFixed(1)+'" cy="'+yM(q.mer).toFixed(1)+'" r="'+(W<460?1.5:2)+'" fill="'+(q.mer<32.95?'#ffb020':'#c58cff')+'"/>'});
    h+='<path d="M'+L+' '+yM(33)+'H'+(W-Rr)+'" stroke="#c58cff" stroke-dasharray="2 4" opacity=".8"/>';
    el.setAttribute('viewBox','0 0 '+W+' '+H);el.style.height=H+'px';el.innerHTML='<g font-size="12" fill="#9fb0c3" font-family="Inter,system-ui,sans-serif">'+h+'</g>';
    probe(el,{xs:m.ch.map(function(q){return x(q.f)}),W:W,H:H,top:T,bot:H-B,row:function(i){var q=m.ch[i],bad=Math.abs(q.lvl)>(q.b?15.05:12.05);return{t:q.f+' MHz · '+(q.b?'OFDM '+q.b:'SC-QAM'),a:[[sg(q.lvl)+' dBmV',bad?'#ff8a8e':'#5fe0a0'],['MER '+q.mer.toFixed(1),q.mer<32.95?'#ffb020':'#d3a8ff']],y:[[yM(q.mer),q.mer<32.95?'#ffb020':'#c58cff']],bar:[y(q.lvl),w]}}})}
  function ingress(el,c,k,n,o){var W=Math.max(260,el.clientWidth||400),H=(o&&o.h)||170,L=30,y=function(v){return 10+(0-v)/60*(H-34)},x=function(f){return L+(f-5)/120*(W-L-8)},r=rng(c.seed+k*17+(n||0)),d=[],P=[],mx=-99,f,v;
    for(f=5;f<=125;f+=.5){v=ingAt(c,k,f,r());if(f>9)mx=Math.max(mx,v);P.push([x(f),v,f]);d.push(x(f).toFixed(1)+' '+y(v).toFixed(1))}
    var bad=mx>=-30,h='';[0,-20,-40,-60].forEach(function(q){h+='<path d="M'+L+' '+y(q)+'H'+(W-8)+'" stroke="#2b3547"/><text x="'+(L-5)+'" y="'+(y(q)+4)+'" text-anchor="end">'+q+'</text>'});
    h+='<path d="M'+L+' '+y(-30)+'H'+(W-8)+'" stroke="#ff5f66" stroke-width="1.4"/><path d="M'+d.join('L')+'L'+x(125)+' '+y(-60)+'L'+x(5)+' '+y(-60)+'Z" fill="'+(bad?'#ff5f66':'#2fbf7a')+'" fill-opacity=".35" stroke="'+(bad?'#ff8a8e':'#5fe0a0')+'" stroke-width="1.3"/>';
    [25,65,98].forEach(function(q){h+='<text x="'+x(q)+'" y="'+(H-6)+'" text-anchor="middle">'+(q===98?'FM':q+' MHz')+'</text>'});
    el.setAttribute('viewBox','0 0 '+W+' '+H);el.style.height=H+'px';el.innerHTML='<g font-size="12" fill="#9fb0c3" font-family="Inter,system-ui,sans-serif">'+h+'</g>';
    probe(el,{xs:P.map(function(q){return q[0]}),W:W,H:H,top:10,bot:y(-60),row:function(i){var q=P[i];return{t:q[2]+' MHz',a:[[sg(q[1])+' dBmV',q[1]>=-30?'#ff8a8e':'#5fe0a0']],y:[[y(q[1]),q[1]>=-30?'#ff5f66':'#2fbf7a']]}}});return mx}
  // the house picture: numbered test points 1-5, optional fault markers
  var PX=[[118,96],[318,182],[430,120],[492,120],[640,226]], SEG=[[60,70],[205,122],[372,150],[461,120],[572,172]];
  // apartment: lockbox, drop to the central plate, jump to the bedroom
  var PXM=[[92,122],[92,214],[318,190],[392,190],[640,226]], SEGM=[[44,60],[92,168],[225,70],[355,190],[578,70]];
  function mduArt(){return '<rect width="760" height="310" rx="14" fill="var(--wall2)"/><path d="M0 268H760V296a14 14 0 0 1-14 14H14a14 14 0 0 1-14-14Z" fill="#8a7a66"/>'+
    '<rect x="258" y="30" width="482" height="238" fill="var(--wall)"/><path d="M258 30V268M740 30V268M258 30H740" stroke="#6d5f4d" stroke-width="7" fill="none"/><path d="M505 30V120M505 215V268" stroke="#6d5f4d" stroke-width="6"/>'+
    '<rect x="172" y="118" width="58" height="150" fill="#7c5a3e"/><circle cx="220" cy="196" r="3.5" fill="#e6c65c"/><rect x="186" y="134" width="30" height="17" rx="2" fill="#f4f6f9"/><text x="201" y="147" text-anchor="middle" font-size="12" font-weight="700" fill="#172033">204</text>'+
    '<path d="M0 60H60V92" stroke="#3a4252" stroke-width="5" fill="none"/><rect x="34" y="84" width="112" height="152" rx="5" fill="#8c97a8" stroke="#5c6676" stroke-width="3"/><rect x="44" y="94" width="92" height="132" fill="#3d4656"/><rect x="54" y="100" width="72" height="26" rx="3" fill="#aeb6c2"/>'+
    '<path d="M62 126V220M122 126V220M108 126V220" stroke="#1c212b" stroke-width="3"/><path d="M92 122V214" stroke="#20242e" stroke-width="4"/><path d="M92 214V250H158V70H290V190H318M392 190H470V70H600V226H640" fill="none" stroke="#20242e" stroke-width="4"/><path d="M355 200V244H398" fill="none" stroke="#20242e" stroke-width="3"/>'+
    '<rect x="334" y="172" width="42" height="36" rx="4" fill="#c9a34a" stroke="#8a6c27"/><rect x="398" y="218" width="58" height="36" rx="3" fill="#1c212b"/><path d="M418 254H436V264H418Z" fill="#1c212b"/><rect x="584" y="248" width="128" height="8" rx="2" fill="#94684a"/><path d="M594 256V268M702 256V268" stroke="#94684a" stroke-width="7"/><rect x="668" y="202" width="22" height="46" rx="6" fill="#f4f6f9" stroke="#b8c0cc"/><circle cx="679" cy="212" r="2.5" fill="#6aa7ff"/>'+
    '<g font-size="15" font-weight="700" fill="var(--ink)" class="hl"><text x="72" y="78">Lockbox</text><text x="175" y="60">Drop</text><text x="308" y="160">Central plate</text><text x="520" y="60">Jump</text><text x="616" y="196">Modem</text><text x="640" y="56">Bedroom</text><text x="462" y="240">TV</text></g>'}
  function house(o){o=o||{};var mdu=o.kind==='m',SG=mdu?SEGM:SEG,PP=mdu?PXM:PX;var cur=o.at, done=o.done||{},h='<svg class="house" viewBox="0 0 760 310" role="img" aria-label="'+(mdu?'Signal path from the tap in the lockbox, along the drop, to the central wall plate, then the jump to the bedroom outlet':'Signal path from the tap on the pole, along the drop, to the ground block, splitter and outlet')+'">';
    if(mdu)h+=mduArt();else{
    h+='<rect width="760" height="310" rx="14" fill="var(--sky)"/><path d="M0 268H760V296a14 14 0 0 1-14 14H14a14 14 0 0 1-14-14Z" fill="var(--grass)"/>';
    h+='<rect x="66" y="36" width="12" height="234" fill="#7d5b40"/><rect x="74" y="36" width="4" height="234" fill="#5f432e"/><rect x="36" y="52" width="72" height="8" fill="#6d4e36"/><path d="M0 74H60M106 74C300 66 520 40 760 30" stroke="#3a4252" stroke-width="5" fill="none"/>';
    h+='<rect x="54" y="64" width="54" height="22" rx="4" fill="#aeb6c2"/><rect x="54" y="78" width="54" height="8" rx="3" fill="#8791a1"/>';
    h+='<path d="M276 84L500 14L724 84Z" fill="#a8553c"/><path d="M500 14L724 84H640Z" fill="#8d432d"/><rect x="300" y="84" width="400" height="186" fill="var(--wall)"/><path d="M300 150H700M540 150V270" stroke="var(--wall2)" stroke-width="6"/><rect x="556" y="246" width="128" height="8" rx="2" fill="#94684a"/><path d="M566 254V270M674 254V270" stroke="#94684a" stroke-width="7"/>';
    h+='<rect x="652" y="198" width="22" height="48" rx="6" fill="#f4f6f9" stroke="#b8c0cc"/><circle cx="663" cy="208" r="2.5" fill="#6aa7ff"/>';
    h+='<path d="M104 84C150 130 250 128 300 122V168" fill="none" stroke="#20242e" stroke-width="4"/><path d="M318 182H372V120H444M480 120H572V226H650" fill="none" stroke="#20242e" stroke-width="4"/><path d="M480 112H520M480 128H520" stroke="#20242e" stroke-width="3"/><rect x="286" y="162" width="34" height="42" rx="4" fill="#aeb6c2" stroke="#7d8797"/><rect x="444" y="104" width="36" height="32" rx="4" fill="#c9a34a" stroke="#8a6c27"/>';
    h+='<g font-size="15" font-weight="700" fill="var(--ink)" class="hl"><text x="150" y="156">Drop</text><text x="308" y="232">Ground block</text><text x="430" y="96">Splitter</text><text x="600" y="190">Modem</text><text x="16" y="34">Tap</text></g>';
    h+='<path d="M520 112H590" stroke="#20242e" stroke-width="3"/><rect x="590" y="96" width="54" height="32" rx="3" fill="#1c212b"/><path d="M608 128H626V136H608Z" fill="#1c212b"/>';}
    if(o.hot)SG.forEach(function(p,i){h+='<circle class="hot" data-seg="'+i+'" cx="'+p[0]+'" cy="'+p[1]+'" r="24"/>'});
    (o.faults||[]).forEach(function(x){var p=x.t==='branch'?(mdu?[398,244]:[590,112]):SG[x.ans==null?x.at:x.ans],n=o.faults.filter(function(y){return y.at===x.at}).indexOf(x);h+='<g transform="translate('+(p[0]+n*12)+' '+(p[1]-n*8)+')"><path d="M0 -20L18 12H-18Z" fill="#ffcf33" stroke="#20242e" stroke-width="2.5" stroke-linejoin="round"/><path d="M0 -9V2" stroke="#20242e" stroke-width="4"/><circle cy="7.5" r="2.2" fill="#20242e"/></g>'});
    PP.forEach(function(p,i){if(mdu&&i===1)return;h+='<g class="tp'+(cur===i?' on':'')+(done[i]?' done':'')+'" data-tp="'+i+'"><circle cx="'+p[0]+'" cy="'+p[1]+'" r="17"/><text x="'+p[0]+'" y="'+(p[1]+6.5)+'" text-anchor="middle">'+(mdu&&i?i:i+1)+'</text></g>'});
    return h+'</svg>'}
  function boot(){ // follow the course's light/dark switch, and drop the page header inside the course
    var d=document.documentElement;function m(){try{d.dataset.mode=localStorage.getItem('rf-mode')==='dark'?'dark':'light'}catch(e){d.dataset.mode='light'}}m();addEventListener('storage',m);
    if(/[?&]in=1/.test(location.search)){d.classList.add('in')}}
  boot();
  return{PTM:PTM,LOC:LOC,LOCN:LOCN,PT:PT,UP:UP,F:F,CH:CH,rng:rng,base:base,meas:meas,ingAt:ingAt,chk:chk,scan:scan,ingress:ingress,house:house,esc:esc,loss:loss}
})();
if(typeof module!=='undefined')module.exports=RF;
