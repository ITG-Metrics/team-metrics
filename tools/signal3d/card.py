CSS='''<style>
:is(#s3d,#s3b,#s3n){--qa:#ff9a4a;--qp:#56c8d6;--qf:#b39dff}
:is(#s3d,#s3b,#s3n) .s3-box{background:#081721;border-radius:14px;overflow:hidden;color:#eef4f6;margin-top:12px;border:1px solid #17313e}
:is(#s3d,#s3b,#s3n) .s3-stage{position:relative;aspect-ratio:16/8.6;overflow:hidden}
:is(#s3d,#s3b,#s3n) canvas{display:block;width:100%;height:100%;touch-action:pan-y;cursor:grab;opacity:0;transition:opacity .5s;outline-offset:-3px}
:is(#s3d,#s3b,#s3n).rdy canvas{opacity:1} :is(#s3d,#s3b,#s3n) canvas:active{cursor:grabbing}
:is(#s3d,#s3b,#s3n) .s3-lab{position:absolute;inset:0;pointer-events:none;overflow:hidden}
:is(#s3d,#s3b,#s3n) .s3-t{position:absolute;left:0;top:0;white-space:nowrap;font-size:13px;font-weight:600;color:#dbe7ec;opacity:0;text-shadow:0 1px 4px #04101a,0 0 10px #04101a;will-change:transform}
:is(#s3d,#s3b,#s3n) .s3-t.bits{font:700 15px ui-monospace,Menlo,Consolas,monospace;letter-spacing:.06em;color:#081721;background:var(--k,#fff);padding:2px 8px;border-radius:6px;text-shadow:none}
:is(#s3d,#s3b,#s3n) .s3-t.big{font-size:19px} :is(#s3d,#s3b,#s3n) .s3-t.a{color:var(--qa)} :is(#s3d,#s3b,#s3n) .s3-t.p{color:var(--qp)} :is(#s3d,#s3b,#s3n) .s3-t.f{color:var(--qf)} #s3d .s3-t.sg{color:#8fb4ff} :is(#s3d,#s3b,#s3n) .s3-t.r{color:#ff9c9c;font-size:14px;font-weight:700} :is(#s3d,#s3b,#s3n) .s3-t.y{color:#ffc94d;font-size:15px} :is(#s3d,#s3b,#s3n) .s3-t.u{color:#ffb45c}
:is(#s3d,#s3b,#s3n) .s3-cap{min-height:3.1em;margin:0;padding:14px 20px 6px;font-size:17px;line-height:1.5;color:#eef4f6;text-wrap:pretty}
:is(#s3d,#s3b,#s3n) .s3-cap b{color:inherit} :is(#s3d,#s3b,#s3n) .s3-cap .a{color:var(--qa)} :is(#s3d,#s3b,#s3n) .s3-cap .p{color:var(--qp)} :is(#s3d,#s3b,#s3n) .s3-cap .f{color:var(--qf)} :is(#s3d,#s3b,#s3n) .s3-cap .x{color:#ff7a86}
:is(#s3d,#s3b,#s3n) .s3-big{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:76px;height:76px;border-radius:50%;border:0;background:#3ddc97;color:#06231a;cursor:pointer;display:grid;place-items:center;box-shadow:0 8px 30px rgba(0,0,0,.45)}
:is(#s3d,#s3b,#s3n) .s3-big[hidden]{display:none} :is(#s3d,#s3b,#s3n) .s3-big svg{width:32px;height:32px;fill:currentColor;margin-left:4px}
:is(#s3d,#s3b,#s3n) .s3-bar{display:flex;align-items:center;gap:12px;padding:6px 20px 10px}
:is(#s3d,#s3b,#s3n) .s3-box button:not(.s3-big){font-size:13.5px;font-weight:600;color:#dbe7ec;background:#112a37;border:1px solid #24424f;border-radius:8px;padding:8px 12px;cursor:pointer;min-height:38px;box-shadow:none}
:is(#s3d,#s3b,#s3n) .s3-box button:not(.s3-big):hover{background:#183646}
:is(#s3d,#s3b,#s3n) .s3-box button[aria-pressed=true]{background:#3ddc97!important;border-color:#3ddc97!important;color:#06231a!important}
:is(#s3d,#s3b,#s3n) .s3-box button:focus-visible,:is(#s3d,#s3b,#s3n) input:focus-visible{outline:2px solid #3ddc97;outline-offset:2px}
.s3-snd svg{display:block;width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}#s3d .s3-snd{flex:none;padding-left:11px;padding-right:11px}#s3d .s3-snd[aria-pressed=false]{color:var(--mut)}
:is(#s3d,#s3b,#s3n) .s3-play{display:inline-flex;align-items:center;gap:7px;white-space:nowrap} :is(#s3d,#s3b,#s3n) .s3-play svg{width:14px;height:14px;fill:currentColor}
:is(#s3d,#s3b,#s3n) input[type=range]{accent-color:var(--c,#3ddc97);width:100%;margin:0;min-width:0}
:is(#s3d,#s3b,#s3n) .s3-chs{display:flex;flex-wrap:wrap;gap:6px;padding:0 20px 16px}
:is(#s3d,#s3b,#s3n) .s3-try{border-top:1px solid #17313e;padding:14px 20px 18px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px 26px}
:is(#s3d,#s3b,#s3n) .s3-try h4{grid-column:1/-1;margin:0;font-size:15px;color:#eef4f6}
:is(#s3d,#s3b,#s3n) .s3-try label{font-size:13.5px;font-weight:600;color:#dbe7ec;display:block} :is(#s3d,#s3b,#s3n) .s3-try label i{font-style:normal;float:right;color:#a3b5bf;font-weight:500;font-variant-numeric:tabular-nums} :is(#s3d,#s3b,#s3n) .s3-try label input[type=range]{display:block;margin-top:8px}
:is(#s3d,#s3b,#s3n) .s3-v{display:flex;flex-wrap:wrap;gap:6px;align-items:center} :is(#s3d,#s3b,#s3n) .s3-ck{display:flex!important;align-items:center;gap:9px;min-height:38px} :is(#s3d,#s3b,#s3n) .s3-ck input{width:18px;height:18px;accent-color:#3ddc97;margin:0}
:is(#s3d,#s3b,#s3n).s3-no .s3-stage,:is(#s3d,#s3b,#s3n).s3-no .s3-bar,:is(#s3d,#s3b,#s3n).s3-no .s3-chs,:is(#s3d,#s3b,#s3n).s3-no .s3-try{display:none}
@media(max-width:700px){:is(#s3d,#s3b,#s3n) .s3-stage{aspect-ratio:6/5}:is(#s3d,#s3b,#s3n) .s3-cap{font-size:16px;padding:12px 14px 4px;min-height:6.2em}:is(#s3d,#s3b,#s3n) .s3-bar,:is(#s3d,#s3b,#s3n) .s3-chs{padding-left:14px;padding-right:14px}:is(#s3d,#s3b,#s3n) .s3-try{grid-template-columns:minmax(0,1fr);padding:14px}:is(#s3d,#s3b,#s3n) .s3-t{font-size:11.5px}:is(#s3d,#s3b,#s3n) .s3-t.bits{font-size:12px;padding:1px 6px}:is(#s3d,#s3b,#s3n) .s3-t.big{font-size:15px}}
</style>'''

VER=5
def loader(id,fn,es):
    m='La escena 3D no cargó. Actualiza la página para intentar de nuevo.' if es else 'The 3D scene did not load. Refresh the page to try again.'
    return f"""<script>(function(){{var r=document.getElementById('{id}'),d=0;function go(){{if(d)return;d=1;var W=window;W.s3l=W.s3l||new Promise(function(y,n){{var s=document.createElement('script');s.src='signal3d.js?v={VER}';s.onload=y;s.onerror=n;document.body.appendChild(s)}});W.s3l.then(function(){{S3.{fn}()}}).catch(function(){{r.classList.add('s3-no');r.querySelector('.s3-cap').textContent='{m}'}})}}
    if(!window.IntersectionObserver)return go();new IntersectionObserver(function(e,o){{if(e.some(function(x){{return x.isIntersecting}})){{o.disconnect();go()}}}},{{rootMargin:'500px'}}).observe(r)}})()</script>"""
def stage(es,label,dur,extra):
    t=(lambda a,b:b if es else a)
    return f"""<div class="s3-box"><div class="s3-stage"><canvas tabindex="0" role="img" aria-label="{label}"></canvas><div class="s3-lab" aria-hidden="true"></div><button type="button" class="s3-big" aria-label="{t("Play","Reproducir")}"><svg viewBox="0 0 16 16"><path d="M4 2.5v11l9-5.5z"/></svg></button></div>
      <p class="s3-cap">{t("Loading the 3D scene…","Cargando la escena 3D…")}</p>
      <div class="s3-bar"><button type="button" class="s3-play"></button><input type="range" class="s3-seek" min="0" max="{dur}" step="0.05" value="0" aria-label="{t("Position in the video","Posición en el video")}"><button type="button" class="s3-slow" aria-pressed="false" aria-label="{t("Half speed","Media velocidad")}">½×</button></div>
      <div class="s3-chs"></div>
      <div class="s3-try"><h4>{t("Try it yourself","Pruébalo tú")}</h4>{extra}</div>
    </div>"""
def manych(es):
    t=(lambda a,b:b if es else a)
    row=lambda k,h,sub:f'<div class="mc-r" data-r="{k}"><div class="mc-l"><b>{h}</b><span>{sub}</span></div><svg class="mc-g" viewBox="0 0 72 72" aria-hidden="true"></svg><svg class="mc-w" viewBox="0 0 470 70" preserveAspectRatio="none" aria-hidden="true"><path fill="none"/></svg></div>'
    ch=t("Channel","Canal")
    js="""<script>(function(){var R=document.getElementById('mchan'),C=['var(--mc0)','var(--mc1)','var(--mc2)'],F=[3,7,15],L=[-3,-1,1,3],d=[[3,1],[-1,3],[1,-3]],k=1,tm=0,P=6.28318530718,W=470,q=function(s){return R.querySelector(s)};
    function wv(i,u,p){var a=P*F[i]*u;p=p||d[i];return p[0]*Math.cos(a)-p[1]*Math.sin(a)}function sum(u){return wv(0,u)+wv(1,u)+wv(2,u)}
    function line(r,f,s,c){var o='';for(var j=0;j<=W;j++)o+=(j?'L':'M')+j+' '+(35-f(j/W)*s).toFixed(1);var e=q('[data-r="'+r+'"] path');e.setAttribute('d',o);e.style.stroke=c}
    function grid(r,c,p){var o='<rect x="1" y="1" width="70" height="70" rx="6"/>';L.forEach(function(a){L.forEach(function(b){o+='<circle class="s" cx="'+(36+a*9)+'" cy="'+(36-b*9)+'" r="2"/>'})});q('[data-r="'+r+'"] .mc-g').innerHTML=o+'<circle cx="'+(36+p[0]*9)+'" cy="'+(36-p[1]*9)+'" r="6.5" style="fill:'+c+'"/>'}
    function pull(i){var a=0,b=0,N=940;for(var j=0;j<N;j++){var u=j/N,s=sum(u),w=P*F[i]*u;a+=s*Math.cos(w);b-=s*Math.sin(w)}return[Math.round(2*a/N),Math.round(2*b/N)]}
    function draw(){[0,1,2].forEach(function(i){grid(i,C[i],d[i]);line(i,function(u){return wv(i,u)},7,C[i])});line('s',sum,3.4,'var(--ink)');var r=pull(k);grid('m',C[k],r);line('m',function(u){return wv(k,u,r)},7,C[k]);q('.mc-n').textContent='ABC'[k];R.querySelectorAll('[data-k]').forEach(function(b){b.setAttribute('aria-pressed',+b.dataset.k===k)})}
    function next(){d=d.map(function(p){var n;do{n=[L[Math.random()*4|0],L[Math.random()*4|0]]}while(n[0]===p[0]&&n[1]===p[1]);return n});draw()}
    R.querySelectorAll('[data-k]').forEach(function(b){b.onclick=function(){k=+b.dataset.k;draw()}});q('.mc-nx').onclick=next;q('.mc-pl').onclick=function(){if(tm){clearInterval(tm);tm=0}else tm=setInterval(function(){if(R.offsetParent&&!document.hidden)next()},1100);this.textContent=this.dataset[tm?'b':'a']};draw()})()</script>"""
    return f"""<div class="card" id="mchan" style="grid-column:1/-1"><style>
#mchan{{--mc0:#0b7a4e;--mc1:#6a58c9;--mc2:#c2500f}} html[data-mode=dark] #mchan{{--mc0:#3ddc97;--mc1:#b39dff;--mc2:#ff9a5c}}
#mchan .mc-r{{display:grid;grid-template-columns:150px 72px minmax(0,1fr);gap:18px;align-items:center;padding:8px 0}} #mchan .mc-l b{{display:block;font-size:15px}} #mchan .mc-l span{{font-size:13px;color:var(--mut)}}
#mchan .mc-g{{width:72px;height:72px}} #mchan .mc-g rect{{fill:none;stroke:var(--line);stroke-width:1.5}} #mchan .mc-g .s{{fill:var(--mut);opacity:.6}} #mchan .mc-w{{width:100%;height:70px;overflow:visible}} #mchan .mc-w path{{stroke-width:2;vector-effect:non-scaling-stroke}}
#mchan [data-r=s]{{border-top:1px solid var(--line);border-bottom:1px solid var(--line);margin:6px 0}} #mchan [data-r=s] .mc-g{{visibility:hidden}}
#mchan .mc-b{{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:12px 0 16px}} #mchan .mc-b span{{font-size:14px;color:var(--mut)}} #mchan .mc-b button{{font-size:14px;font-weight:500;min-height:40px;padding:8px 14px;border-radius:8px;border:1px solid var(--line);background:var(--panel2);color:var(--ink);cursor:pointer}} #mchan .mc-b button[aria-pressed=true]{{background:var(--ink);border-color:var(--ink);color:var(--bg)}} #mchan .mc-b i{{flex:1}}
@media(max-width:700px){{#mchan .mc-r{{grid-template-columns:72px minmax(0,1fr);gap:4px 12px}} #mchan .mc-l{{grid-column:1/-1}} #mchan .mc-l :is(b,span){{display:inline;margin-right:8px}} #mchan [data-r=s] .mc-g{{display:none}} #mchan [data-r=s] .mc-w{{grid-column:1/-1}} #mchan .mc-b i{{display:none}}}}</style>
    <h3>{t("🎹 Many channels, one wire","🎹 Muchos canales, un solo cable")}</h3>
    <p>{t("The scene above follows one channel. A real cable carries many at the same instant. Each channel lands <b>one dot at a time</b>, and they all land theirs <b>at the same time</b>.","La escena de arriba sigue un solo canal. Un cable real lleva muchos en el mismo instante. En cada canal cae <b>un punto a la vez</b>, y los de todos los canales caen <b>al mismo tiempo</b>.")}</p>
    <p>{t("Think of a piano chord. Your eardrum only feels one combined vibration, but you hear each note, because every note has its own pitch. On the coax, <b>frequency is the pitch</b>: it stays put and says which channel it is. <b>Amplitude and phase</b> change with every dot and carry the bits.","Piensa en un acorde de piano. Tu tímpano solo siente una vibración combinada, pero oyes cada nota, porque cada una tiene su propio tono. En el coaxial, <b>la frecuencia es el tono</b>: no cambia y dice qué canal es. <b>La amplitud y la fase</b> cambian con cada punto y llevan los bits.")}</p>
    {row(0,ch+" A",t("low frequency","frecuencia baja"))}{row(1,ch+" B",t("middle frequency","frecuencia media"))}{row(2,ch+" C",t("high frequency","frecuencia alta"))}
    {row("s",t("On the wire","En el cable"),t("all three added up","los tres sumados"))}
    {row("m",t("Modem on ","Módem en ")+'<span class="mc-n" style="font:inherit;color:inherit;margin:0">B</span>',t("the others cancel out","los otros se cancelan"))}
    <div class="mc-b"><span>{t("Tune the modem to","Sintoniza el módem en")}</span><button type="button" data-k="0">{ch} A</button><button type="button" data-k="1">{ch} B</button><button type="button" data-k="2">{ch} C</button><i></i><button type="button" class="mc-nx">{t("Next dots","Otros puntos")}</button><button type="button" class="mc-pl" data-a="{t("Play","Reproducir")}" data-b="{t("Pause","Pausa")}">{t("Play","Reproducir")}</button></div>
    <p>{t("Switch channels: the wire doesn't change, but a different dot comes out. A bonded modem does this for all its channels at once. On your meter, <b>the spectrum scan</b> shows the channels side by side, and <b>the QAM screen</b> zooms in on one of them.","Cambia de canal: el cable no cambia, pero sale otro punto. Un módem con canales unidos (bonding) hace esto con todos a la vez. En tu medidor, <b>el escaneo de espectro</b> muestra los canales uno al lado del otro, y <b>la pantalla de QAM</b> se acerca a uno solo.")}</p>
    {js}
  </div>
  """
def card2(es):
    t=(lambda a,b:b if es else a)
    x=f"""
        <label style="--c:#ffc94d">{t("Distance between the bad spots","Distancia entre los puntos malos")} <i class="s3-dsv">50 ft</i><input type="range" class="s3-ds" min="10" max="150" step="5" value="50"></label>
        <label style="--c:#ff7a86">{t("How bad is the fitting?","¿Qué tan malo está el conector?")} <i class="s3-fbv">{t("very bad","muy malo")}</i><input type="range" class="s3-fb" min="0" max="100" value="100"></label>
        <div class="s3-v"><button type="button" data-v="drop">{t("The drop","El drop")}</button><button type="button" data-v="fit">{t("The fitting","El conector")}</button><button type="button" data-v="dots">{t("The dots","Los puntos")}</button><button type="button" data-v="scan">{t("The scan","El escaneo")}</button></div>
        <label class="s3-ck"><input type="checkbox" class="s3-kk" checked>{t("Kink in the cable","Doblez en el cable")}</label>"""
    lb=t("3D view of a signal bouncing off a bad fitting inside a cut-open drop. Use the arrow keys to turn it and the space bar to play.","Vista 3D de una señal que rebota en un conector malo dentro de un drop cortado. Usa las flechas para girar y la barra espaciadora para reproducir.")
    return f"""<!-- 3D bounce (Dec 22). Built file: signal3d.js, source in tools/signal3d -->
  <div class="card" id="s3b" style="grid-column:1/-1">
    <h3>{t("🧊 Standing waves in 3D: what a bad fitting does","🧊 Ondas estacionarias en 3D: qué hace un conector malo")}</h3>
    <p>{t('Go inside a bad fitting, watch the signal bounce, and see why redoing it cleans up the ripple and the MER. It picks up where <a href="#quality">1.5 Ride the signal</a> left off and runs about a minute and 40 seconds.','Entra en un conector malo, mira cómo rebota la señal y por qué rehacerlo limpia la ondulación y el MER. Sigue donde quedó <a href="#quality">1.5 Viaja con la señal</a> y dura más o menos un minuto y 40 segundos.')}</p>
    {stage(es,lb,101,x)}
    <p style="font-size:12.5px;color:var(--mut);margin:12px 0 0">{t('Teaching picture, not to scale. Distances use RG6. The second spot can also be a splitter, an open port or the box itself. To turn a ripple on your meter into feet, use the calculator in <a href="#adv-reflect">7.2 Micro-reflections</a>.','Dibujo para enseñar, no está a escala. Las distancias son para RG6. El segundo punto también puede ser un splitter, un puerto abierto o el mismo equipo. Para convertir la ondulación de tu medidor en pies, usa la calculadora de <a href="#adv-reflect">7.2 Micro-reflexiones</a>.')}</p>
    {loader('s3b','bounce',es)}
  </div>
  """
def card3(es):
    t=(lambda a,b:b if es else a)
    x=f"""
        <label style="--c:#ff7a86">{t("How big is the hole?","¿Qué tan grande es el hueco?")} <i class="s3-hsv">{t("big","grande")}</i><input type="range" class="s3-hs" min="0" max="100" value="80"></label>
        <label style="--c:#ffc94d">{t("Leaking homes on the node","Casas con fugas en el nodo")} <i class="s3-lkv">1</i><input type="range" class="s3-lk" min="0" max="6" step="1" value="1"></label>
        <div class="s3-v"><button type="button" data-v="cable">{t("The cable","El cable")}</button><button type="button" data-v="street">{t("The street","La calle")}</button><button type="button" data-v="node">{t("The node","El nodo")}</button><button type="button" data-v="scan">{t("Your scan","Tu escaneo")}</button></div>
        <div><label class="s3-ck"><input type="checkbox" class="s3-is">{t("Leak is inside the house, not the drop","La fuga está adentro de la casa, no en el drop")}</label><label class="s3-ck"><input type="checkbox" class="s3-uh">{t("Unhook the house at the ground block","Desconectar la casa en el ground block")}</label></div>"""
    lb=t("3D view of noise getting into a drop through a hole in the shield and traveling to the node. Use the arrow keys to turn it and the space bar to play.","Vista 3D del ruido que entra a un drop por un hueco en el blindaje y viaja hasta el nodo. Usa las flechas para girar y la barra espaciadora para reproducir.")
    return f"""<!-- 3D noise (Dec 22). Built file: signal3d.js, source in tools/signal3d -->
  <div class="card" id="s3n" style="grid-column:1/-1">
    <h3>{t("🧊 Where the noise goes, in 3D","🧊 A dónde va el ruido, en 3D")}</h3>
    <p>{t("Why you scan for ingress when nobody is complaining. Follow noise in through a cracked drop, out to the street and into the node, then find it with your meter. It runs about a minute and 40 seconds.","Por qué buscas ingress aunque nadie se queje. Sigue el ruido desde un drop rajado hasta la calle y el nodo, y luego encuéntralo con tu medidor. Dura más o menos un minuto y 40 segundos.")}</p>
    {stage(es,lb,101,x)}
    <p style="font-size:12.5px;color:var(--mut);margin:12px 0 0">{t('Teaching picture, not to scale. A real node serves many more homes, and the graph is a drawn example, not a real scan. More on this in <a href="#adv-leak">7.5 Leakage vs ingress</a> and <a href="#exp-funnel">8.5 Noise funneling</a>.','Dibujo para enseñar, no está a escala. Un nodo real sirve a muchas más casas, y la gráfica es un ejemplo dibujado, no un escaneo real. Hay más en <a href="#adv-leak">7.5 Leakage vs ingress</a> y <a href="#exp-funnel">8.5 Embudo de ruido</a>.')}</p>
    {loader('s3n','noise',es)}
  </div>
  """
LINK3=['<p class="s3-link" style="margin:12px 0 0">Want to see it happen? <a href="#iscan">Watch it in 3D in 3.5</a>.</p>','<p class="s3-link" style="margin:12px 0 0">¿Quieres verlo? <a href="#iscan">Míralo en 3D en la 3.5</a>.</p>']
LINK=['<p class="s3-link" style="margin:12px 0 0">Want to see it happen? <a href="#impairments">Watch it in 3D in 4.1</a>.</p>','<p class="s3-link" style="margin:12px 0 0">¿Quieres verlo? <a href="#impairments">Míralo en 3D en la 4.1</a>.</p>']
def X1(es):
    t=(lambda a,b:b if es else a)
    return f'''
        <label style="--c:#b39dff">{t("Frequency","Frecuencia")} <i class="s3-fqv">441 MHz</i><input type="range" class="s3-fq" min="30" max="1000" value="441"></label>
        <label style="--c:#ff7a86">{t("Noise","Ruido")}<input type="range" class="s3-nz" min="0" max="100" value="0"></label>
        <div class="s3-v"><button type="button" data-v="side">{t("From the side","De lado")}</button><button type="button" data-v="down">{t("Down the cable","A lo largo")}</button><button type="button" data-v="modem">{t("At the modem","En el módem")}</button><button type="button" data-v="dots">{t("The dots","Los puntos")}</button></div>
        <label class="s3-ck"><input type="checkbox" class="s3-sy" checked>{t("Modem locked to the frequency","Módem sincronizado con la frecuencia")}</label>'''
def LB1(es):
    t=(lambda a,b:b if es else a)
    return f'''{t("3D view of a signal moving down a cut-open coax cable. Use the arrow keys to turn it and the space bar to play.","Vista 3D de una señal que viaja por un cable coaxial cortado. Usa las flechas para girar y la barra espaciadora para reproducir.")}'''
def card(es):
    t=(lambda a,b:b if es else a)
    return f'''<!-- 3D signal ride (Dec 22). Built file: signal3d.js, source in tools/signal3d -->
  <div class="card" id="s3d" style="grid-column:1/-1">{CSS}
    <h3>{t("🧊 Ride the signal in 3D","🧊 Viaja con la señal en 3D")}</h3>
    <p>{t("What a signal looks like inside the coax, what frequency really is, and how the bits land on their dots. It runs about a minute and a half, with narration. Drag the picture any time to look around.","Cómo se ve la señal dentro del coaxial, qué es en realidad la frecuencia y cómo caen los bits en sus puntos. Dura un minuto y medio, con narración. Arrastra la imagen cuando quieras para mirar alrededor.")}</p>
    {stage(es,LB1(es),84,X1(es))}
    <p style="font-size:12.5px;color:var(--mut);margin:12px 0 0">{t("Teaching picture, not to scale. The voltage on the cable really goes up and down; the corkscrew is the standard way to draw its size and angle together. It shows 16-QAM (4 bits per dot). Most downstream SC-QAM channels run 256-QAM, which is 8 bits per dot.","Dibujo para enseñar, no está a escala. El voltaje en el cable en realidad sube y baja; el sacacorchos es la forma común de dibujar su tamaño y su ángulo juntos. Muestra 16-QAM (4 bits por punto). La mayoría de los canales SC-QAM de bajada usan 256-QAM, que son 8 bits por punto.")}</p>
    {loader('s3d','ride',es)}
  </div>
  '''
import re
R='/home/claude/fresh/team-metrics/'
for fn,es in(('training.html',0),('training-es.html',1)):
    s=open(R+fn).read()
    s=re.sub(r'<!-- 3D signal ride.*?\n  </div>\n  (?=<div class="card qladv")','',s,flags=re.S); s=re.sub(r'<!-- 3D bounce.*?\n  </div>\n  (?=<div class="card")','',s,flags=re.S); s=re.sub(r'<!-- 3D noise.*?\n  </div>\n  (?=<div class="take")','',s,flags=re.S); s=re.sub(r'<p class="s3-link".*?</p>','',s)
    k='<div class="card qladv"'; assert s.count(k)==1; s=s.replace(k,card(es)+manych(es)+k)
    i=s.index('id="m-impairments"'); i=s.index('<div class="card"',s.index('<div class="card">',i)+10); s=s[:i]+card2(es)+s[i:]
    i=s.index('id="m-adv-reflect"'); i=s.index('</p></div>' if '</p></div>' in s[i:i+1400] else '</div>',s.index('<div class="card">',i)); i+=4 if s[i:i+4]=='</p>' else 0; s=s[:i]+LINK[es]+s[i:]
    i=s.index('id="m-iscan"'); i=s.index('<div class="take"',i); s=s[:i]+card3(es)+s[i:]
    i=s.index('id="m-exp-funnel"'); i=s.index('<div class="card"',s.index('<div class="card">',i)+10); i=s.rindex('</div>',0,i); s=s[:i]+LINK3[es]+s[i:]
    open(R+fn,'w').write(s); print(fn,s.count('id="s3d"'),s.count('id="s3b"'),s.count('id="s3n"'),s.count('s3-link'))
