import re
Y='#f5b942';OK='#10a86a';NO='#e0446a'
def build(es):
    t=lambda a,b:b if es else a
    # ---------- close-ups ----------
    def rail2(x,top,bot): return f'<rect x="{x}" y="{top}" width="9" height="{bot-top}" rx="3" fill="{Y}"/>'
    badge=lambda ok,x=22,y=22:(f'<circle cx="{x}" cy="{y}" r="13" fill="{OK}"/><path d="M{x-6} {y} l4.500 5 l8 -9.500" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' if ok else f'<circle cx="{x}" cy="{y}" r="13" fill="{NO}"/><path d="M{x-5} {y-5} l10 10 m0 -10 l-10 10" stroke="#fff" stroke-width="3" stroke-linecap="round"/>')
    svg=lambda vb,lab,body:f'<svg class="lvz" viewBox="0 0 {vb}" role="img" aria-label="{lab}"><rect width="{vb.split()[0]}" height="{vb.split()[1]}" rx="8" fill="#8aa1b8" fill-opacity=".14"/>{body}</svg>'
    def top(ok):
        # looking down: pole, V-rung, two rails
        px=130 if ok else 188; py=62
        v='<path d="M78 112 L106 112 L130 88 L154 112 L182 112" stroke="#8d98a6" stroke-width="9" fill="none" stroke-linejoin="round" stroke-linecap="round" transform="matrix(1 0 0 -1 0 200)"/>'
        # V opens toward the pole (up)
        v='<path d="M74 104 L88 76 M172 76 L186 104" stroke="none"/><path d="M74 92 L100 92 L130 116 L160 92 L186 92" stroke="#8d98a6" stroke-width="9" fill="none" stroke-linejoin="round" stroke-linecap="round"/>'
        cx,cy=(130,78) if ok else (192,58)
        pole=f'<circle cx="{cx}" cy="{cy}" r="27" fill="#8a5a34"/><circle cx="{cx}" cy="{cy}" r="18" fill="none" stroke="#6d4526" stroke-width="2"/><circle cx="{cx}" cy="{cy}" r="9" fill="none" stroke="#6d4526" stroke-width="2"/>'
        rails=f'<rect x="60" y="84" width="16" height="24" rx="3" fill="{Y}"/><rect x="184" y="84" width="16" height="24" rx="3" fill="{Y}"/>'
        extra='' if ok else f'<path d="M150 146 h52 m-9 -7 l10 7 l-10 7" stroke="{NO}" stroke-width="3.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'
        lab='' if not ok else f'<text x="130" y="82" text-anchor="middle" fill="#fff">{t("Pole","Poste")}</text><text x="130" y="140" text-anchor="middle" class="ink">{t("V-notch","Muesca en V")}</text><text x="68" y="126" text-anchor="middle" class="mut">{t("rail","riel")}</text><text x="192" y="126" text-anchor="middle" class="mut">{t("rail","riel")}</text>'
        return svg('260 160',t('Seen from above: the pole sits in the V-notch','Visto desde arriba: el poste queda dentro de la V') if ok else t('Seen from above: the pole is on one rail, not in the V','Visto desde arriba: el poste toca un riel, no la V'),v+pole+rails+extra+lab+badge(ok))
    def side(ok):
        # side view of one rail leaning right; strand end-on. direction of ladder: up and right (75 deg)
        # rail from (70,176) to (112,20): unit (0.26,-0.966)
        rail=f'<path d="M72 176 L112 26" stroke="{Y}" stroke-width="13" stroke-linecap="round"/>'+''.join(f'<circle cx="{72+40*k/5:.1f}" cy="{176-30*k}" r="3.500" fill="#8a5f10"/>' for k in range(0,5))
        if ok:
            sx,sy=112.500,62
            hook='<path d="M107 44 C 122 34, 138 44, 136 66 C 135.500 74, 131 78, 127 78" stroke="#8d98a6" stroke-width="7" fill="none" stroke-linecap="round"/>'
            ex=f'<path d="M150 62 h18" stroke="{OK}" stroke-width="2.500"/><text x="172" y="58" class="ink">{t("Strand rests","El strand toca")}</text><text x="172" y="73" class="ink">{t("on the rail","el riel")}</text><path d="M133 38 l12 -10" stroke="#8d98a6" stroke-width="2"/><text x="149" y="28" class="mut">{t("hook goes over","gancho encima")}</text>'
        else:
            sx,sy=139,42
            hook='<path d="M107 44 C 118 26, 160 14, 160 44 C 160 52, 156 56, 151 58" stroke="#8d98a6" stroke-width="7" fill="none" stroke-linecap="round"/>'
            ex=f'<path d="M113 64 h22 m-22 -4 v8 m22 -8 v8" stroke="{NO}" stroke-width="2.500"/><text x="144" y="78" fill="{NO}" style="fill:{NO}">{t("gap","espacio")}</text>'
        st=f'<circle cx="{sx+8}" cy="{sy}" r="8" fill="#5b6b82" stroke="#e9eef3" stroke-width="2"/>' if ok else f'<circle cx="{sx}" cy="{sy-5}" r="8" fill="#5b6b82" stroke="#e9eef3" stroke-width="2"/>'
        return svg('260 190',t('Side view: the rail rests on the strand and the hook goes over it','De lado: el riel descansa en el strand y el gancho pasa por encima') if ok else t('Side view: the ladder hangs from its hooks and the rail does not touch the strand','De lado: la escalera cuelga de los ganchos y el riel no toca el strand'),rail+hook+st+ex+badge(ok))
    def front(ok):
        rg=''.join(f'<rect x="98" y="{y}" width="62" height="6" rx="2" fill="#d99a1c"/>' for y in(40,68,96,124,152,180))
        hk=lambda x,tip:f'<path d="M{x} 40 v-10 q0 -9 9 -9 q9 0 9 9 V{tip}" stroke="#8d98a6" stroke-width="6" fill="none" stroke-linecap="round"/>'
        hL=lambda tip:f'<path d="M96.500 40 v-10 q0 -9 -9 -9 q-9 0 -9 9 V{tip}" stroke="#8d98a6" stroke-width="6" fill="none" stroke-linecap="round"/>'
        strand=f'<path d="M0 70 Q130 82 260 70" stroke="#7f91a6" stroke-width="7" fill="none"/><path d="M0 80 Q130 92 260 80" stroke="#1c1f26" stroke-width="7" fill="none"/>'
        lad=rail2(92,30,200)+rail2(156,30,200)+rg
        if ok: return svg('260 190',t('Front view: both hooks over the strand, both rails touching it','De frente: los dos ganchos sobre el strand y los dos rieles tocándolo'),strand+lad+hL(96)+hk(161,96)+f'<text x="8" y="62" class="mut">Strand</text>'+badge(1))
        return svg('260 190',t('Front view: only one hook is over the strand and the ladder has twisted','De frente: solo un gancho está sobre el strand y la escalera se torció'),strand+f'<g transform="rotate(-11 126 160)">{lad}{hL(100)}{hk(161,46)}</g><circle cx="158" cy="36" r="25" fill="none" stroke="{NO}" stroke-width="3" stroke-dasharray="5 4"/><text x="190" y="32" style="fill:{NO}">{t("hook off","suelto")}</text>'+badge(0))
    def plan():
        X=190
        T=lambda x,y,a,b,c='class="ink"',an='start':f'<text x="{x}" y="{y}" text-anchor="{an}" {c} style="font-size:15px">{t(a,b)}</text>'
        N=f'fill="{NO}"'
        lad=f'<rect x="{X-20}" y="66" width="9" height="44" rx="2" fill="{Y}"/><rect x="{X+11}" y="66" width="9" height="44" rx="2" fill="{Y}"/>'+''.join(f'<rect x="{X-14}" y="{72+k*11}" width="28" height="4" fill="{Y}"/>' for k in range(4))
        return svg('440 260',t('Seen from above: set the ladder on the side of the strand away from the house, facing the house','Visto desde arriba: pon la escalera del lado del strand opuesto a la casa, mirando hacia la casa'),
        f'<path d="M30 114 L410 114" stroke="#7f91a6" stroke-width="6"/><circle cx="30" cy="114" r="14" fill="#8a5a34"/><circle cx="410" cy="114" r="14" fill="#8a5a34"/>'+T(30,92,"Pole","Poste",'class="mut"','middle')+T(410,92,"Pole","Poste",'class="mut"','middle')+T(98,104,"Strand","Strand",'class="mut"','middle')
        +f'<rect x="262" y="204" width="130" height="56" fill="#c46a4a"/>'+T(327,238,"House","Casa",'fill="#fff"','middle')
        +f'<path d="M222 114 Q258 170 306 206" stroke="#1c1f26" stroke-width="7" fill="none"/><path d="M222 114 Q258 170 306 206" stroke="#a9bacb" stroke-width="3.500" fill="none"/>'+T(284,166,"Drop","Drop")
        +lad+f'<circle cx="{X}" cy="50" r="13" fill="#ff7a1a"/><circle cx="{X}" cy="52" r="8" fill="#f5d000"/>'
        +badge(1,232,46)+T(252,43,"Set up here,","Ponte aquí,")+T(252,62,"facing the house","mirando a la casa")
        +f'<rect x="{X-24}" y="124" width="48" height="50" rx="5" fill="none" stroke="{NO}" stroke-width="2.500" stroke-dasharray="6 4"/><path d="M{X-16} 132 l32 34 m0 -34 l-32 34" stroke="{NO}" stroke-width="4" stroke-linecap="round"/>'
        +T(X-34,146,"Not on the","No del lado",N,'end')+T(X-34,165,"house side","de la casa",N,'end'))
    fig=lambda s,b,p:f'<figure class="lf">{s}<figcaption><b>{b}</b>{p}</figcaption></figure>'
    dd=lambda do,no:f'<div class="ldd"><div class="ok"><b class="lh">{t("Do","Haz esto")}</b><ul>'+''.join(f'<li>{x}</li>' for x in do)+f'</ul></div><div class="bad"><b class="lh">{t("Don&#x27;t","No hagas esto")}</b><ul>'+''.join(f'<li>{x}</li>' for x in no)+'</ul></div></div>'
    ft=t('ft','pies')
    sim=f'''  <div class="card" style="grid-column:1/-1" id="lad-41">
    <h3>{t("2 · Set it at 4 to 1","2 · Ponla a 4 por 1")}</h3>
    <p style="margin:0">{t("For every <b>4 ft</b> of height to where the ladder touches, the feet go <b>1 ft</b> out (about 75°). Same rule on a pole or on the strand.","Por cada <b>4 pies</b> de altura hasta donde toca la escalera, las patas van <b>1 pie</b> hacia afuera (unos 75°). Es la misma regla en un poste o en el strand.")}</p>
    <div class="lsw" role="group" aria-label="{t("Where the ladder goes","Dónde va la escalera")}"><button type="button" data-w="pole" aria-pressed="true">{t("On a pole","En un poste")}</button><button type="button" data-w="strand" aria-pressed="false">{t("On the strand","En el strand")}</button></div>
    <div class="lad-sim">
      <svg id="lad-svg" viewBox="0 0 320 300" role="img" aria-label="{t("Ladder angle","Ángulo de la escalera")}"></svg>
      <div class="lad-out">
        <div class="ctl" style="margin:0"><label for="lad-h">{t("Height where the ladder touches","Altura donde toca la escalera")}</label><input type="range" id="lad-h" min="10" max="24" step="1" value="18"><output id="lad-hv"></output></div>
        <div><small id="lad-bl"></small><b id="lad-b"></b></div>
        <div><small>{t("Ladder extended to about","Escalera extendida a unos")}</small><b id="lad-l"></b></div>
      </div>
    </div>
    <div class="lad-g"><div><b class="lh">{t("Quick check","Prueba rápida")}</b>{t("Toes at the ladder feet, arms straight out: your palms should just reach a rung. (A field trick, not a measurement.)","Puntas de los pies en las patas de la escalera, brazos estirados: las palmas deben tocar justo un peldaño. (Un truco de campo, no una medida.)")}</div><div><b class="lh">{t("Firm and level footing","Base firme y nivelada")}</b>{t("Feet on solid, level ground. Never on boxes, buckets or a truck bed. Soft grass? Check that the feet don't sink when you step on the first rung.","Patas en suelo firme y nivelado. Nunca sobre cajas, cubetas o la cama del camión. ¿Grama blanda? Revisa que las patas no se hundan al pisar el primer peldaño.")}</div><div><b class="lh">{t("Going onto a roof?","¿Vas a subir al techo?")}</b>{t("Extend the ladder at least <b>3 ft above the roof edge</b>. If it can't, tie off the top and use a grab handle.","Extiende la escalera por lo menos <b>3 pies por encima del borde del techo</b>. Si no se puede, amarra la parte de arriba y usa un agarre.")}</div></div>
    <script>(function(){{var s=document.getElementById('lad-svg'),r=document.getElementById('lad-h'),w='pole';if(!s||!r)return;var FT='{ft}',NS='http://www.w3.org/2000/svg',$=function(i){{return document.getElementById(i)}};
      function mk(n,a,tx){{var e=document.createElementNS(NS,n);for(var k in a)e.setAttribute(k,a[k]);if(tx!=null)e.textContent=tx;s.appendChild(e);return e}}
      function fmt(v){{var q=Math.round(v*2)/2;return Math.floor(q)+(q%1?'½':'')}}
      function draw(){{var h=+r.value,b=h/4,L=Math.sqrt(h*h+b*b),sc=7.8,gx=228,gy=262,ty=gy-h*sc,bx=gx-b*sc,P=w==='pole',dx=gx-bx,dy=gy-ty,ux=dx/(L*sc),uy=dy/(L*sc),nx=uy,ny=ux;s.innerHTML='';
        var T=function(x,y,t,c,a){{mk('text',{{x:x,y:y,'text-anchor':a||'start',style:'font-size:12px;font-weight:600;fill:'+(c||'var(--ink)')}},t)}};
        /* pole: the ladder leans on it, or it stands behind when working the strand */
        var px=P?gx:gx+26;
        mk('rect',{{x:px,y:14,width:15,height:gy-14,rx:3,fill:'#8a5a34','fill-opacity':P?1:.38}});
        mk('rect',{{x:px-24,y:25,width:63,height:6,rx:2,fill:'#6d4526','fill-opacity':P?1:.38}});[px-20,px+34].forEach(function(x){{mk('circle',{{cx:x,cy:21,r:4.5,fill:'#e0446a'}})}});
        T(px-32,29,'{t("Power","Electricidad")}','#e0446a','end');
        mk('line',{{x1:10,y1:gy,x2:310,y2:gy,stroke:'var(--mut)','stroke-width':2}});
        /* ladder: rails side on, so one thick line with rung ends */
        var off=P?0:5,ex=P?3:4;
        mk('line',{{x1:bx-nx*4,y1:gy-1,x2:gx-nx*4+ux*ex,y2:ty-uy*ex,stroke:'#f5b942','stroke-width':8,'stroke-linecap':'round'}});
        for(var k=1;k<L;k++)mk('circle',{{cx:bx-nx*4+ux*k*sc,cy:gy-uy*k*sc,r:1.7,fill:'#7a5208'}});
        if(P){{mk('path',{{d:'M'+(gx-9)+' '+(ty+1)+' h11',stroke:'#8d98a6','stroke-width':6,'stroke-linecap':'round'}});mk('circle',{{cx:px+20,cy:ty-14,r:4,fill:'#5b6b82',stroke:'#e9eef3','stroke-width':1.2}});T(px+30,ty-10,'Strand','var(--mut)');T(px+22,ty+12,'{t("V-notch","Muesca V")}')}}
        else{{mk('circle',{{cx:gx+3,cy:ty+3,r:5,fill:'#5b6b82',stroke:'#e9eef3','stroke-width':1.5}});mk('path',{{d:'M'+(gx-5)+' '+(ty-6)+' q10 -9 17 0 q3 6 -1 13',stroke:'#8d98a6','stroke-width':3.5,fill:'none','stroke-linecap':'round'}});T(gx-14,ty-8,'{t("Hooks over the strand","Ganchos sobre el strand")}',null,'end')}}
        mk('line',{{x1:bx,y1:gy+11,x2:gx,y2:gy+11,stroke:'var(--acc)','stroke-width':2.5}});T((bx+gx)/2,gy+27,fmt(b)+' '+FT,'var(--acc)','middle');
        mk('line',{{x1:gx-dx-34,y1:gy-2,x2:gx-dx-34,y2:ty+3,stroke:'var(--mut)','stroke-width':1.5,'stroke-dasharray':'4 3'}});mk('line',{{x1:gx-dx-39,y1:ty+3,x2:gx-dx-29,y2:ty+3,stroke:'var(--mut)','stroke-width':1.5}});T(gx-dx-42,(gy+ty)/2,h+' '+FT,null,'end');
        $('lad-hv').textContent=h+' '+FT;$('lad-bl').textContent=P?'{t("Feet out from the pole","Patas separadas del poste")}':'{t("Feet out from the spot right under the strand","Patas separadas del punto justo debajo del strand")}';$('lad-b').textContent=fmt(b)+' '+FT;$('lad-l').textContent=Math.ceil(L)+' '+FT}}
      r.addEventListener('input',draw);[].forEach.call(document.querySelectorAll('#lad-41 .lsw button'),function(x,i,all){{x.onclick=function(){{w=x.dataset.w;[].forEach.call(document.querySelectorAll('#lad-41 .lsw button'),function(y){{y.setAttribute('aria-pressed',y===x)}});draw()}}}});draw()}})();</script>
  </div>

'''
    pole=f'''  <div class="card" style="grid-column:1/-1" id="lad-pole"><h3>{t("3 · On a utility pole","3 · En un poste")}</h3>
    <p>{t("The pole doesn't move, so it's the steadier of the two. The one thing to get right at the top: <b>the pole sits deep in the V-notch, touching both sides of the V</b>.","El poste no se mueve, así que es el más firme de los dos. Lo que tiene que quedar bien arriba: <b>el poste va metido en la muesca en V, tocando los dos lados</b>.")}</p>
    <div class="lfs two2">{fig(top(1),t("Pole in the V","Poste en la V"),t("Centered, so the ladder can't roll to one side.","Centrado, así la escalera no se rueda hacia un lado."))}{fig(top(0),t("Pole on one rail","Poste en un solo riel"),t("The ladder can roll around the pole when you shift your weight. Come down and reset it.","La escalera puede rodar alrededor del poste cuando mueves tu peso. Baja y vuelve a ponerla."))}</div>
    <h4>{t("Set it up","Cómo ponerla")}</h4>
    <ol class="xsteps"><li><b>{t("Check the pole.","Revisa el poste.")}</b> {t("Use your voltage detector on the pole and any metal on it. Look for cracks, a lean and rot at the ground. Tap it with a hammer: a dull or hollow sound means it may be rotten inside.","Pasa tu detector de voltaje por el poste y cualquier metal que tenga. Busca grietas, inclinación y pudrición a ras del suelo. Dale con un martillo: si suena apagado o hueco, puede estar podrido por dentro.")}</li><li><b>{t("Pick the side away from traffic.","Escoge el lado contrario al tráfico.")}</b> {t("Cones around the feet if people or cars pass close.","Conos alrededor de las patas si pasan personas o carros cerca.")}</li><li><b>{t("Raise it and seat the V.","Levántala y asienta la V.")}</b> {t("Set the feet at 4 to 1, then look up from straight behind the ladder: the pole should be centered between the rails.","Pon las patas a 4 por 1 y mira hacia arriba parado justo detrás de la escalera: el poste debe verse centrado entre los rieles.")}</li><li><b>{t("Strap it to the pole before you work.","Amárrala al poste antes de trabajar.")}</b> {t("Climb until your head is level with the top rung, then put the strap around the pole and both rails.","Sube hasta que tu cabeza quede a la altura del último peldaño y pasa la correa alrededor del poste y de los dos rieles.")}</li></ol>
    {dd([t("Stay in our space, at the cable and phone lines.","Quédate en nuestro espacio, a la altura del cable y el teléfono."),t("Keep the V clear of cables, bolts and the ground wire.","Mantén la V libre de cables, tornillos y el cable de tierra.")],[t("Don't climb toward the power lines above our strand.","No subas hacia las líneas eléctricas que van arriba de nuestro strand."),t("Don't use a pole that's cracked, leaning badly or soft at the ground. Call your supervisor.","No uses un poste rajado, muy inclinado o blando en la base. Llama a tu supervisor.")])}
  </div>

'''
    strand=f'''  <div class="card" style="grid-column:1/-1" id="lad-strand"><h3>{t("4 · On the strand","4 · En el strand")}</h3>
    <p>{t("The first time feels wrong: you're leaning a ladder on a wire. It's a normal way to work when it's set up right. The part nobody tells you: <b>the hooks don't hold you up</b>. Both rails rest on the strand and carry the weight. The hooks only keep the ladder from sliding along it.","La primera vez se siente raro: estás recostando una escalera en un cable. Es una forma normal de trabajar cuando está bien puesta. Lo que nadie te dice: <b>los ganchos no te sostienen</b>. Los dos rieles descansan en el strand y cargan el peso. Los ganchos solo evitan que la escalera se deslice.")}</p>
    <div class="lfs four">{fig(side(1),t("Right, from the side","Bien, de lado"),t("Both rails touch the strand, both hooks are over it.","Los dos rieles tocan el strand y los dos ganchos pasan por encima."))}{fig(front(1),t("Right, from the front","Bien, de frente"),t("What you should see looking up from the ground.","Lo que debes ver mirando desde el suelo."))}{fig(side(0),t("Hanging on the hooks","Colgada de los ganchos"),t("The rails don't touch. Lower the ladder until they do.","Los rieles no tocan. Baja la escalera hasta que toquen."))}{fig(front(0),t("Only one hook on","Un solo gancho"),t("The ladder can twist and slide. Come down and reset it.","La escalera se puede torcer y deslizar. Baja y vuelve a ponerla."))}</div>
    <h4>{t("Set it up","Cómo ponerla")}</h4>
    <ol class="xsteps"><li><b>{t("Look the strand over.","Revisa el strand.")}</b> {t("Follow it to the pole on each side. Heavy rust, broken wires, burn marks or a loose clamp: don't use it.","Síguelo hasta el poste de cada lado. Mucho óxido, hilos rotos, marcas de quemado o una grapa floja: no lo uses.")}</li><li><b>{t("Test it with your weight, from the ground.","Pruébalo con tu peso, desde el suelo.")}</b> {t("Put a rope at least 3/8 inch thick over the strand and hang your full weight on it. Never throw a rope where it could touch power lines, or over a strand that crosses above them.","Pasa una cuerda de por lo menos 3/8 de pulgada por encima del strand y cuélgate con todo tu peso. Nunca lances una cuerda donde pueda tocar líneas eléctricas, ni sobre un strand que cruza por encima de ellas.")}</li><li><b>{t("Raise it until the hooks are just above the strand.","Levántala hasta que los ganchos queden justo arriba del strand.")}</b> {t("Lean it in, bring both hooks over, and lower it until both rails rest on the strand.","Recuéstala, pasa los dos ganchos por encima y bájala hasta que los dos rieles descansen en el strand.")}</li><li><b>{t("Set the feet at 4 to 1, then load it low.","Pon las patas a 4 por 1 y cárgala desde abajo.")}</b> {t("Stand on the first or second rung and let the strand settle. Then look again: feet flat, both hooks on, both rails touching.","Párate en el primer o segundo peldaño y deja que el strand se asiente. Luego mira otra vez: patas planas, los dos ganchos puestos, los dos rieles tocando.")}</li><li><b>{t("Climb, test, tie off.","Sube, prueba, amarra.")}</b> {t("Stop with your head level with the strand and use your voltage detector on it before you touch it. Then strap the ladder to the strand on both sides.","Párate con la cabeza a la altura del strand y pásale el detector de voltaje antes de tocarlo. Luego amarra la escalera al strand por los dos lados.")}</li></ol>
    <p class="lnote">{t("<b>Is it supposed to move?</b> Yes, a little. The strand dips and sways under your weight, more in the middle of the span than near a pole. What isn't normal: the ladder sliding, a foot lifting, or a hook coming off. Climb down.","<b>¿Es normal que se mueva?</b> Sí, un poco. El strand baja y se mece con tu peso, más en el medio del tramo que cerca de un poste. Lo que no es normal: que la escalera se deslice, que una pata se levante o que se suelte un gancho. Baja.")}</p>
    <h4>{t("Working on a drop? Pick the right side","¿Trabajas en un drop? Escoge el lado correcto")}</h4>
    <p>{t("A drop pulls on the strand. If it's cut or lets go, the strand jumps. Set up on the <b>side away from the house, facing the house</b>, and never inside the angle between the drop and the strand. <b>Unhook the old drop at the house first</b>, so nothing is pulling when you're up there.","Un drop jala el strand. Si lo cortas o se suelta, el strand brinca. Ponte del <b>lado contrario a la casa, mirando hacia la casa</b>, y nunca dentro del ángulo entre el drop y el strand. <b>Suelta primero el drop viejo en la casa</b>, para que nada esté jalando cuando estés arriba.")}</p>
    <div class="scene" style="max-width:600px">{plan()}</div>
    <p class="lnote">{t("If that side puts your ladder in the road, stop and call your supervisor.","Si de ese lado la escalera queda en la calle, para y llama a tu supervisor.")}</p>
    {dd([t("Keep your belt buckle between the rails. To reach farther, climb down and move the ladder.","Mantén la hebilla del cinturón entre los rieles. Para llegar más lejos, baja y mueve la escalera."),t("Wear your belt and safety strap the way you were trained, around the strand and through the ladder.","Usa tu cinturón y correa de seguridad como te enseñaron, alrededor del strand y a través de la escalera."),t("Know which wire it is. Our strand sits below the power lines, with coax lashed to it. Not sure? Don't touch it.","Sabe qué cable es. Nuestro strand va debajo de las líneas eléctricas, con el coax amarrado. ¿No estás seguro? No lo toques.")],[t("Don't hook onto a drop or a bare coax. Only the steel strand holds a ladder.","No enganches la escalera en un drop ni en un coax suelto. Solo el strand de acero aguanta una escalera."),t("Don't use a ladder with a missing, bent or cracked hook on the strand.","No uses en el strand una escalera con un gancho roto, doblado o que falte."),t("Don't cut anything that's still pulling tight.","No cortes nada que todavía esté tirante.")])}
    <div class="stop"><i>⚠️</i><div><b>Why this matters</b><p>{t("A cable tech and a phone tech died this way. In New Jersey, an installer set up on the wrong side with no belt on. He cut the cable to the house, the strand sprang back, and he fell 21 ft. In Tennessee, a tech climbed a strand he hadn't tested, in the road, with the old line still tied to the house. It tore loose and he fell 19 ft.","Un técnico de cable y uno de teléfono murieron así. En New Jersey, un instalador se puso del lado equivocado y sin cinturón. Cortó el cable de la casa, el strand brincó y cayó 21 pies. En Tennessee, un técnico subió a un strand sin probarlo, en plena calle, con la línea vieja todavía amarrada a la casa. Se arrancó y cayó 19 pies.")}</p></div></div>
    <p class="lad-src">{t("Sources: OSHA 1910.268(n) strand and pole tests, OSHA 1910.23 (ladders), IHSA Ladder Safety guide (strand and drop setup), New Jersey FACE report 95-NJ-092, Tennessee OSHA inspection 1525984 (2021).","Fuentes: OSHA 1910.268(n) pruebas de strand y postes, OSHA 1910.23 (escaleras), guía de escaleras de IHSA (strand y drop), reporte FACE de New Jersey 95-NJ-092, inspección 1525984 de Tennessee OSHA (2021).")}</p>
  </div>

'''
    if es: strand=strand.replace('<b>Why this matters</b>','<b>Por qué importa</b>')
    return sim+pole+strand
CSS='''    #m-ladder .lsw{display:flex;gap:8px;margin:14px 0 2px} #m-ladder .lsw button{font-size:15px;font-weight:500;min-height:44px;padding:8px 16px;border-radius:8px;border:1px solid var(--line);background:var(--panel2);color:var(--ink);cursor:pointer} #m-ladder .lsw button[aria-pressed=true]{background:var(--ink);border-color:var(--ink);color:var(--bg)}
    #m-ladder .lfs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin:14px 0 4px} #m-ladder .lfs.four{grid-template-columns:repeat(2,minmax(0,1fr));max-width:760px} #m-ladder .lfs.two2{grid-template-columns:repeat(2,minmax(0,1fr));max-width:760px} @media(max-width:640px){#m-ladder .lfs,#m-ladder .lfs.four,#m-ladder .lfs.two2{grid-template-columns:1fr}}
    #m-ladder .lf{margin:0;border:1px solid var(--line);border-radius:8px;background:var(--panel2);overflow:hidden} #m-ladder .lf figcaption{padding:10px 14px 14px;font-size:15px;line-height:1.5;color:var(--mut)} #m-ladder .lf figcaption b{display:block;color:var(--ink)}
    #m-ladder .card h4{margin:20px 0 4px;font-size:17px} #m-ladder .lnote{margin:14px 0 0}
    #m-ladder .ldd{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-top:16px} @media(max-width:640px){#m-ladder .ldd{grid-template-columns:1fr}} #m-ladder .ldd>div{padding:14px 16px;border-radius:8px;border:1px solid color-mix(in srgb,var(--h) 38%,var(--line));background:color-mix(in srgb,var(--h) 10%,var(--panel2))} #m-ladder .ldd .ok{--h:#10a86a} #m-ladder .ldd .bad{--h:#e0446a} #m-ladder .ldd ul{margin:6px 0 0;padding-left:20px} #m-ladder .ldd li{margin:6px 0}
'''
def one(s,a,b):
    assert s.count(a)==1,(s.count(a),a[:80]);return s.replace(a,b)
if __name__=='__main__':
    for f,es in(('training.html',0),('training-es.html',1)):
        t=lambda a,b:b if es else a
        s=open(f).read();a=s.index('<section class="mod" id="m-ladder"');b=s.index('</section>',a);m=s[a:b]
        i=m.rindex('  <div class="card"',0,m.index('id="lad-41"')+1);j=m.rindex('  <div class="card"',0,m.index('<h3>5 · '))
        k=m.index('    #m-ladder .lsw{');e=m.index('  </style>',k);m2=m[:k]+CSS+m[e:i]+build(es)+m[j:]
        m=m2
        s=s[:a]+m+s[b:]
        open(f,'w').write(s)
