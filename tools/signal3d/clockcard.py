import re
def card(es):
    t=lambda a,b:b if es else a
    dial=lambda k:f'<div class="ck-d" data-r="{k}"><b>{t("Channel","Canal")} {"ABC"[k]}</b><svg viewBox="-60 -60 120 120" aria-hidden="true"><circle class="r" r="54"/><path class="ax" d="M0 0H54"/><path class="ar"/><line class="ln" x1="0" y1="0"/><circle class="tp" r="7"/></svg><div class="ck-m"><i></i></div><span class="ck-s"></span></div>'
    li=lambda a,b:f'<li><b>{a}</b> {b}</li>'
    js="""<script>(function(){var R=document.getElementById('mclk'),q=function(s){return R.querySelector(s)},F=[3,7,15],P=6.28318530718,L=[-3,-1,1,3],G=['00','01','11','10'],K='ABC',X=%s,sl=q('.ck-r'),v=7,ph=[0,0,0],sy=[[3,1],[-1,3],[1,-3]],last=0,hold=0,raf=0,seen=false,calm=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
    var D=[0,1,2].map(function(i){var r=q('[data-r="'+i+'"]');return{r:r,ln:r.querySelector('.ln'),tp:r.querySelector('.tp'),ar:r.querySelector('.ar'),m:r.querySelector('.ck-m i'),s:r.querySelector('.ck-s')}});
    function on(){for(var i=0;i<3;i++)if(Math.abs(F[i]-v)<.01)return i;return -1}
    /* how much of a channel is left after adding it up over one dot: 1 when the clock matches, 0 when it goes all the way around */
    function left(i){var d=F[i]-v;return Math.abs(d)<.01?1:Math.abs(Math.sin(P/2*d)/(P/2*d))}
    function say(){var k=on();D.forEach(function(o,i){var w=left(i);o.r.classList.toggle('on',i===k);o.m.style.width=(w*100).toFixed(0)+'%%';o.s.textContent=i===k?X.still:k<0&&w>.12?X.part:X.gone});
      q('.ck-o').innerHTML=k<0?X.none:X.lock.replace('@',K[k]).replace('#',[0,1,2].filter(function(i){return i!==k}).map(function(i){return K[i]}).join(X.and)).replace('*',G[L.indexOf(sy[k][0])]+G[L.indexOf(sy[k][1])]);
      R.querySelectorAll('[data-k]').forEach(function(b){b.setAttribute('aria-pressed',+b.dataset.k===k)});sl.setAttribute('aria-valuetext',k<0?X.nomatch:X.ch+' '+K[k])}
    function draw(){D.forEach(function(o,i){var p=sy[i],a=Math.atan2(p[1],p[0]),A=a+ph[i],r=Math.sqrt(p[0]*p[0]+p[1]*p[1])*11.5,x=r*Math.cos(A),y=-r*Math.sin(A);o.ln.setAttribute('x2',x.toFixed(1));o.ln.setAttribute('y2',y.toFixed(1));o.tp.setAttribute('cx',x.toFixed(1));o.tp.setAttribute('cy',y.toFixed(1));
      var g=(a+P)%%P;o.ar.setAttribute('d',i===on()?'M20 0A20 20 0 '+(g>P/2?1:0)+' 0 '+(20*Math.cos(g)).toFixed(1)+' '+(-20*Math.sin(g)).toFixed(1):'')})}
    function next(){sy=sy.map(function(p){var n;do{n=[L[Math.random()*4|0],L[Math.random()*4|0]]}while(n[0]===p[0]&&n[1]===p[1]);return n})}
    function tick(n){raf=0;var dt=Math.min(.05,(n-last)/1000);last=n;for(var i=0;i<3;i++){var d=F[i]-v;ph[i]=Math.abs(d)<.01?0:ph[i]+P*dt*(d>0?1:-1)*Math.min(1.5,.12+Math.abs(d)*.14)}
      hold+=dt;if(hold>2.4){hold=0;next();say()}draw();go()}
    function go(){if(!raf&&seen&&!calm&&!document.hidden)raf=requestAnimationFrame(tick)}
    function set(x){v=x;var k=-1;F.forEach(function(f,i){if(Math.abs(f-v)<.3)k=i});if(k>=0)v=F[k];if(calm)F.forEach(function(f,i){ph[i]=(f-v)*.9});hold=0;say();draw()}
    sl.oninput=function(){set(+sl.value)};R.querySelectorAll('[data-k]').forEach(function(b){b.onclick=function(){sl.value=F[+b.dataset.k];set(F[+b.dataset.k])}});
    if(window.IntersectionObserver)new IntersectionObserver(function(e){seen=e[e.length-1].isIntersecting;last=performance.now();go()}).observe(R);else{seen=true}
    document.addEventListener('visibilitychange',function(){last=performance.now();go()});set(7);go()})()</script>""" % t(
     "{still:'Standing still',gone:'Cancels out',part:'Mostly cancels out',ch:'Channel',nomatch:'Between channels',and:' and ',none:'<b>Nothing is standing still.</b> The clock is between channels, so there is nothing to read. Keep turning.',lock:'<b>Locked on channel @.</b> Channels # cancel out, and the modem reads <code>*</code>.'}",
     "{still:'Se queda quieto',gone:'Se cancela',part:'Casi se cancela',ch:'Canal',nomatch:'Entre canales',and:' y ',none:'<b>Nada está quieto.</b> El reloj está entre dos canales, así que no hay nada que leer. Sigue girando.',lock:'<b>Sincronizado con el canal @.</b> Los canales # se cancelan, y el módem lee <code>*</code>.'}")
    return f"""<div class="card" id="mclk" style="grid-column:1/-1"><style>
#mclk{{--mc0:#0b7a4e;--mc1:#6a58c9;--mc2:#c2500f}} html[data-mode=dark] #mclk{{--mc0:#3ddc97;--mc1:#b39dff;--mc2:#ff9a5c}}
#mclk ol{{margin:12px 0 0;padding-left:22px}} #mclk li{{margin:8px 0}}
#mclk .ck-b{{margin:20px 0 18px;padding:18px;border:1px solid var(--line);border-radius:12px;background:var(--panel2)}} #mclk h4{{margin:0 0 4px;font-size:17px}}
#mclk .ck-g{{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;max-width:640px;margin:16px auto 4px}}
#mclk .ck-d{{--c:var(--mc0);display:grid;justify-items:center;gap:8px;padding:12px 8px;border:1px solid transparent;border-radius:10px;text-align:center}} #mclk [data-r="1"]{{--c:var(--mc1)}} #mclk [data-r="2"]{{--c:var(--mc2)}} #mclk .ck-d.on{{border-color:var(--c);background:color-mix(in srgb,var(--c) 9%,transparent)}}
#mclk .ck-d>b{{font-size:15px}} #mclk .ck-d svg{{width:100%;max-width:150px;height:auto}} #mclk .r{{fill:none;stroke:var(--line);stroke-width:1.5}} #mclk .ax{{stroke:var(--mut);stroke-width:2.5;stroke-dasharray:4 4;fill:none}} #mclk .ln{{stroke:var(--c);stroke-width:5;stroke-linecap:round}} #mclk .tp{{fill:var(--c)}} #mclk .ar{{fill:none;stroke:#2aa7b8;stroke-width:6}}
#mclk .ck-m{{width:100%;max-width:150px;height:8px;border-radius:4px;background:color-mix(in srgb,var(--ink) 11%,transparent);overflow:hidden}} #mclk .ck-m i{{display:block;height:100%;border-radius:4px;background:var(--c)}} #mclk .ck-s{{font-size:13px;color:var(--mut);min-height:2.6em}} #mclk .on .ck-s{{color:var(--ink);font-weight:600}}
#mclk .ck-r{{display:block;width:100%;max-width:640px;height:32px;margin:6px auto 10px}} #mclk .ck-k{{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}} #mclk .ck-k button{{font-size:15px;font-weight:500;min-height:44px;padding:8px 16px;border-radius:8px;border:1px solid var(--line);background:var(--panel);color:var(--ink);cursor:pointer}} #mclk .ck-k button[aria-pressed=true]{{background:var(--ink);border-color:var(--ink);color:var(--bg)}}
#mclk .ck-o{{max-width:640px;margin:14px auto 0;text-align:center;min-height:3.2em}} #mclk code{{font-size:15px;font-weight:600;padding:2px 7px;border-radius:5px;background:color-mix(in srgb,var(--ink) 10%,transparent)}} #mclk .ck-n{{font-size:13px;color:var(--mut);max-width:640px;margin:10px auto 0;text-align:center}}
@media(max-width:560px){{#mclk .ck-b{{padding:16px 10px}} #mclk .ck-g{{gap:4px}} #mclk .ck-d{{padding:10px 4px}}}}
#mclk .on .r{{stroke:color-mix(in srgb,var(--c) 45%,transparent)}}</style>
    <h3>{t("🔒 How the modem picks one out","🔒 Cómo el módem escoge uno")}</h3>
    <p>{t("At any point on the cable there is only <b>one voltage</b>: every channel added together. So how does the modem read just one of them? It spins a clock.","En cualquier punto del cable hay <b>un solo voltaje</b>: todos los canales sumados. Entonces, ¿cómo lee el módem solo uno? Hace girar un reloj.")}</p>
    <ol>{li(t("One clock for each channel.","Un reloj para cada canal."),t("The modem makes it itself and runs it at that channel's frequency.","El módem lo crea y lo hace girar a la frecuencia de ese canal."))}
    {li(t("The match stands still.","El que coincide se queda quieto."),t("A channel at the same speed as the clock looks parked, like a car next to you doing the same 70 mph.","Un canal que va a la misma velocidad que el reloj parece estacionado, como el carro de al lado cuando los dos van a 70 millas por hora."))}
    {li(t("The rest cancel out.","Los demás se cancelan."),t("Every other channel keeps spinning. It pushes one way, then the other, and adds up to about zero.","Los otros canales siguen girando. Empujan para un lado, luego para el otro, y la suma da casi cero."))}
    {li(t("Then it reads the dots.","Luego lee los puntos."),t("The channel holds still for one dot, then jumps to the next. Its angle is the phase, its length is the amplitude, and together they are the bits.","El canal se queda quieto durante un punto y luego salta al siguiente. Su ángulo es la fase, su largo es la amplitud, y juntos son los bits."))}</ol>
    <div class="ck-b"><h4>{t("Try it: turn the clock until a channel stands still","Pruébalo: gira el reloj hasta que un canal se quede quieto")}</h4>
    <p style="margin:0">{t("All three channels are on the wire the whole time. Only the clock changes.","Los tres canales están en el cable todo el tiempo. Solo cambia el reloj.")}</p>
    <div class="ck-g">{dial(0)}{dial(1)}{dial(2)}</div>
    <input type="range" class="ck-r" min="1" max="17" step="0.1" value="7" aria-label="{t("Clock speed","Velocidad del reloj")}">
    <div class="ck-k"><button type="button" data-k="0">{t("Channel","Canal")} A</button><button type="button" data-k="1">{t("Channel","Canal")} B</button><button type="button" data-k="2">{t("Channel","Canal")} C</button></div>
    <p class="ck-o" aria-live="off"></p>
    <p class="ck-n">{t("Dashed line: the modem's clock. Bar: how much of that channel is left after it all adds up.","Línea punteada: el reloj del módem. Barra: cuánto queda de ese canal después de sumar todo.")}</p></div>
    <p>{t("A bonded modem runs <b>one clock for every channel at the same time</b>, all on the same wire. It only has to hunt at the start: once the first channel locks, that channel tells it where the others are.","Un módem con canales unidos (bonding) usa <b>un reloj por cada canal al mismo tiempo</b>, todos en el mismo cable. Solo tiene que buscar al principio: cuando se sincroniza con el primer canal, ese canal le dice dónde están los demás.")}</p>
    <p style="margin-bottom:0">{t("What that means on your meter:","Qué significa en tu medidor:")}</p>
    <ul style="margin:6px 0 0"><li><b>{t("No lock","Sin lock")}</b>: {t("the clock can't hold still on that channel, so there is nothing to read.","el reloj no logra dejar quieto ese canal, así que no hay nada que leer.")}</li><li><b>MER</b>: {t("how close each dot lands to where it should.","qué tan cerca cae cada punto de donde debe.")}</li><li><b>{t("Codeword errors","Errores de codewords")}</b>: {t("dots landing in the wrong box.","puntos que caen en la casilla equivocada.")}</li></ul>
    {js}
  </div>
  """
if __name__=='__main__':
    R=__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'../../')
    for f,es in(('training.html',0),('training-es.html',1)):
        s=open(R+f).read();s=re.sub(r'<div class="card" id="mclk".*?</script>\n  </div>\n  ','',s,flags=re.S)
        k='<div class="card qladv"';assert s.count(k)==1;s=s.replace(k,card(es)+k);open(R+f,'w').write(s)
