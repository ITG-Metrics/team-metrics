CSS='''<style>
#s3d{--qa:#ff9a4a;--qp:#56c8d6;--qf:#b39dff}
#s3d .s3-box{background:#081721;border-radius:14px;overflow:hidden;color:#eef4f6;margin-top:12px;border:1px solid #17313e}
#s3d .s3-stage{position:relative;aspect-ratio:16/8.6;overflow:hidden}
#s3d canvas{display:block;width:100%;height:100%;touch-action:pan-y;cursor:grab;opacity:0;transition:opacity .5s;outline-offset:-3px}
#s3d.rdy canvas{opacity:1} #s3d canvas:active{cursor:grabbing}
#s3d .s3-lab{position:absolute;inset:0;pointer-events:none;overflow:hidden}
#s3d .s3-t{position:absolute;left:0;top:0;white-space:nowrap;font-size:13px;font-weight:600;color:#dbe7ec;opacity:0;text-shadow:0 1px 4px #04101a,0 0 10px #04101a;will-change:transform}
#s3d .s3-t.bits{font:700 15px ui-monospace,Menlo,Consolas,monospace;letter-spacing:.06em;color:#081721;background:var(--k,#fff);padding:2px 8px;border-radius:6px;text-shadow:none}
#s3d .s3-t.big{font-size:19px} #s3d .s3-t.a{color:var(--qa)} #s3d .s3-t.p{color:var(--qp)} #s3d .s3-t.f{color:var(--qf)}
#s3d .s3-cap{min-height:3.1em;margin:0;padding:14px 20px 6px;font-size:17px;line-height:1.5;color:#eef4f6;text-wrap:pretty}
#s3d .s3-cap b{color:inherit} #s3d .s3-cap .a{color:var(--qa)} #s3d .s3-cap .p{color:var(--qp)} #s3d .s3-cap .f{color:var(--qf)} #s3d .s3-cap .x{color:#ff7a86}
#s3d .s3-big{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:76px;height:76px;border-radius:50%;border:0;background:#3ddc97;color:#06231a;cursor:pointer;display:grid;place-items:center;box-shadow:0 8px 30px rgba(0,0,0,.45)}
#s3d .s3-big[hidden]{display:none} #s3d .s3-big svg{width:32px;height:32px;fill:currentColor;margin-left:4px}
#s3d .s3-bar{display:flex;align-items:center;gap:12px;padding:6px 20px 10px}
#s3d .s3-box button:not(.s3-big){font-size:13.5px;font-weight:600;color:#dbe7ec;background:#112a37;border:1px solid #24424f;border-radius:8px;padding:8px 12px;cursor:pointer;min-height:38px;box-shadow:none}
#s3d .s3-box button:not(.s3-big):hover{background:#183646}
#s3d .s3-box button[aria-pressed=true]{background:#3ddc97!important;border-color:#3ddc97!important;color:#06231a!important}
#s3d .s3-box button:focus-visible,#s3d input:focus-visible{outline:2px solid #3ddc97;outline-offset:2px}
#s3d .s3-play{display:inline-flex;align-items:center;gap:7px;white-space:nowrap} #s3d .s3-play svg{width:14px;height:14px;fill:currentColor}
#s3d input[type=range]{accent-color:var(--c,#3ddc97);width:100%;margin:0;min-width:0}
#s3d .s3-chs{display:flex;flex-wrap:wrap;gap:6px;padding:0 20px 16px}
#s3d .s3-try{border-top:1px solid #17313e;padding:14px 20px 18px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px 26px}
#s3d .s3-try h4{grid-column:1/-1;margin:0;font-size:15px;color:#eef4f6}
#s3d .s3-try label{font-size:13.5px;font-weight:600;color:#dbe7ec;display:block} #s3d .s3-try label i{font-style:normal;float:right;color:#a3b5bf;font-weight:500;font-variant-numeric:tabular-nums} #s3d .s3-try label input[type=range]{display:block;margin-top:8px}
#s3d .s3-v{display:flex;flex-wrap:wrap;gap:6px;align-items:center} #s3d .s3-ck{display:flex!important;align-items:center;gap:9px;min-height:38px} #s3d .s3-ck input{width:18px;height:18px;accent-color:#3ddc97;margin:0}
#s3d.s3-no .s3-stage,#s3d.s3-no .s3-bar,#s3d.s3-no .s3-chs,#s3d.s3-no .s3-try{display:none}
@media(max-width:700px){#s3d .s3-stage{aspect-ratio:6/5}#s3d .s3-cap{font-size:16px;padding:12px 14px 4px;min-height:6.2em}#s3d .s3-bar,#s3d .s3-chs{padding-left:14px;padding-right:14px}#s3d .s3-try{grid-template-columns:minmax(0,1fr);padding:14px}#s3d .s3-t{font-size:11.5px}#s3d .s3-t.bits{font-size:12px;padding:1px 6px}#s3d .s3-t.big{font-size:15px}}
</style>'''
def card(es):
    t=(lambda a,b:b if es else a)
    return f'''<!-- 3D signal ride (Dec 22). Built file: signal3d.js, source in tools/signal3d -->
  <div class="card" id="s3d" style="grid-column:1/-1">{CSS}
    <h3>{t("🧊 Ride the signal in 3D","🧊 Viaja con la señal en 3D")}</h3>
    <p>{t("What a signal looks like inside the coax, what frequency really is, and how the bits land on their dots. It runs about a minute and a half. Drag the picture any time to look around.","Cómo se ve la señal dentro del coaxial, qué es en realidad la frecuencia y cómo caen los bits en sus puntos. Dura un minuto y medio. Arrastra la imagen cuando quieras para mirar alrededor.")}</p>
    <div class="s3-box"><div class="s3-stage"><canvas tabindex="0" role="img" aria-label="{t("3D view of a signal moving down a cut-open coax cable. Use the arrow keys to turn it and the space bar to play.","Vista 3D de una señal que viaja por un cable coaxial cortado. Usa las flechas para girar y la barra espaciadora para reproducir.")}"></canvas><div class="s3-lab" aria-hidden="true"></div><button type="button" class="s3-big" aria-label="{t("Play","Reproducir")}"><svg viewBox="0 0 16 16"><path d="M4 2.5v11l9-5.5z"/></svg></button></div>
      <p class="s3-cap">{t("Loading the 3D scene…","Cargando la escena 3D…")}</p>
      <div class="s3-bar"><button type="button" class="s3-play"></button><input type="range" class="s3-seek" min="0" max="84" step="0.05" value="0" aria-label="{t("Position in the video","Posición en el video")}"><button type="button" class="s3-slow" aria-pressed="false" aria-label="{t("Half speed","Media velocidad")}">½×</button></div>
      <div class="s3-chs"></div>
      <div class="s3-try"><h4>{t("Try it yourself","Pruébalo tú")}</h4>
        <label style="--c:#b39dff">{t("Frequency","Frecuencia")} <i class="s3-fqv">441 MHz</i><input type="range" class="s3-fq" min="30" max="1000" value="441"></label>
        <label style="--c:#ff7a86">{t("Noise","Ruido")}<input type="range" class="s3-nz" min="0" max="100" value="0"></label>
        <div class="s3-v"><button type="button" data-v="side">{t("From the side","De lado")}</button><button type="button" data-v="down">{t("Down the cable","A lo largo")}</button><button type="button" data-v="modem">{t("At the modem","En el módem")}</button><button type="button" data-v="dots">{t("The dots","Los puntos")}</button></div>
        <label class="s3-ck"><input type="checkbox" class="s3-sy" checked>{t("Modem locked to the frequency","Módem sincronizado con la frecuencia")}</label></div>
    </div>
    <p style="font-size:12.5px;color:var(--mut);margin:12px 0 0">{t("Teaching picture, not to scale. The voltage on the cable really goes up and down; the corkscrew is the standard way to draw its size and angle together. It shows 16-QAM (4 bits per dot). Most downstream SC-QAM channels run 256-QAM, which is 8 bits per dot.","Dibujo para enseñar, no está a escala. El voltaje en el cable en realidad sube y baja; el sacacorchos es la forma común de dibujar su tamaño y su ángulo juntos. Muestra 16-QAM (4 bits por punto). La mayoría de los canales SC-QAM de bajada usan 256-QAM, que son 8 bits por punto.")}</p>
    <script>(function(){{var r=document.getElementById('s3d'),d=0;function go(){{if(d)return;d=1;var s=document.createElement('script');s.src='signal3d.js?v=1';s.onerror=function(){{r.classList.add('s3-no');r.querySelector('.s3-cap').textContent={t("'The 3D scene did not load. Refresh the page to try again.'","'La escena 3D no cargó. Actualiza la página para intentar de nuevo.'")}}};document.body.appendChild(s)}}
    if(!window.IntersectionObserver)return go();new IntersectionObserver(function(e,o){{if(e.some(function(x){{return x.isIntersecting}})){{o.disconnect();go()}}}},{{rootMargin:'500px'}}).observe(r)}})()</script>
  </div>
  '''
import re,sys
R='/home/claude/fresh/team-metrics/'
for fn,es in(('training.html',0),('training-es.html',1)):
    s=open(R+fn).read(); s=re.sub(r'<!-- 3D signal ride.*?\n  </div>\n  (?=<div class="card qladv")','',s,flags=re.S)
    k='<div class="card qladv"'; assert s.count(k)==1; s=s.replace(k,card(es)+k); open(R+fn,'w').write(s); print(fn,s.count('id="s3d"'))
