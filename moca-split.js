/* Split network scenario in the MoCA lesson's "Will MoCA reach every room?" tool (Dillon, Dec 24, 2026). Used by training.html and training-es.html. */
(function(){
var D=document,row=D.getElementById('mo-mode'),card=row&&row.closest('.card');if(!card)return;
var ES=D.documentElement.lang==='es',L=function(e,s){return ES?s:e},NS='http://www.w3.org/2000/svg',calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
var C=[
 {n:L('Old house amp','Amplificador viejo'),
  why:L('An old amp feeds the back rooms. It passes the cable signal, so levels look fine, but it blocks MoCA.','Un amplificador viejo alimenta los cuartos de atrás. Deja pasar la señal del cable, así que los niveles se ven bien, pero bloquea MoCA.'),
  fix:L('Take the amp out and join the line with a barrel. Then check levels in those rooms: if they really need an amp, use one that passes MoCA.','Quita el amplificador y une la línea con un barrel. Después revisa los niveles en esos cuartos: si de verdad necesitan amplificador, usa uno que deje pasar MoCA.')},
 {n:L('Old splitter','Splitter viejo'),
  why:L('The main splitter is an old 5–1000 MHz one. Cable signal gets through it, but MoCA can’t cross from one side to the other.','El splitter principal es uno viejo de 5–1000 MHz. La señal del cable pasa, pero MoCA no puede cruzar de un lado al otro.'),
  fix:L('Swap it for a MoCA-rated splitter (5–1675 MHz).','Cámbialo por un splitter para MoCA (5–1675 MHz).')},
 {n:L('Extra filter','Filtro de más'),
  why:L('Someone left a second POE filter on the line to the back rooms. A filter stops MoCA wherever you put it.','Alguien dejó un segundo filtro POE en la línea de los cuartos de atrás. Un filtro detiene MoCA donde lo pongas.'),
  fix:L('Take it out. Keep only the one at the ground block.','Quítalo. Deja solo el del ground block.')},
 {n:L('Second line in','Segunda línea'),
  why:L('Half the house is fed by a second line from outside. The two sides never touch, so MoCA has no path between them.','La mitad de la casa recibe señal por una segunda línea de afuera. Los dos lados nunca se tocan, así que MoCA no tiene por dónde pasar.'),
  fix:L('Bring both sides to one ground block and one splitter. Then disconnect the second line and terminate its tap port.','Lleva los dos lados a un solo ground block y un solo splitter. Después desconecta la segunda línea y pon terminador en su puerto del tap.')}];
var st=D.createElement('style');st.textContent=
'#m-moca .ms-on .mo-opt:not(#mo-mode),#m-moca .ms-on .mo-r,#m-moca .ms-on .mo-d{display:none!important} #m-moca .ms-on .mo-top{display:block}'+
'#mo-split{display:none;margin-top:12px} #m-moca .ms-on #mo-split{display:grid;grid-template-columns:minmax(0,440px) minmax(0,1fr);gap:20px;align-items:start}'+
'#mo-split svg{display:block;width:100%;border:1px solid var(--line);border-radius:8px;background:var(--panel2)}'+
'#mo-split .ms-lead{font-size:16px;color:var(--ink);margin:0 0 12px} #mo-split h4{margin:14px 0 4px;font-size:15px} #mo-split p{margin:0 0 8px;font-size:15px}'+
'#mo-split .tp-faults{margin:0 0 4px} #mo-split ol{margin:4px 0 0;padding-left:20px;font-size:15px} #mo-split li{margin:4px 0}'+
'#mo-split .ms-fix{margin:12px 0 10px;font-weight:600;border:1.5px solid #22a565;background:color-mix(in srgb,#22a565 16%,var(--panel2));color:var(--ink);border-radius:8px;padding:10px 16px;font-size:15px;cursor:pointer}'+
'#mo-split .ms-pht{font:600 13px ui-monospace,Menlo,Consolas,monospace;padding:8px 11px;border-radius:8px;border:1px solid #e0383e;color:var(--ink);background:color-mix(in srgb,#e0383e 10%,var(--panel2))} #mo-split .ms-pht.ok{border-color:#22a565;background:color-mix(in srgb,#22a565 12%,var(--panel2))}'+
'@media(max-width:900px){#m-moca .ms-on #mo-split{display:flex;flex-direction:column;align-items:stretch;gap:0} #mo-split>div{display:contents} #mo-split .ms-fix{align-self:flex-start} #mo-split svg{order:1;margin-top:6px} #mo-split .ms-how{order:2}}';
D.head.appendChild(st);
var box=D.createElement('div');box.id='mo-split';box.innerHTML='<svg viewBox="0 0 420 470" role="img"></svg><div><p class="ms-lead">'+
 L('A <b>split network</b> is two MoCA networks in one house. Think of two group chats: everyone is talking, but half the house is in the other chat.','Una <b>red dividida (split network)</b> son dos redes MoCA en una misma casa. Piensa en dos chats de grupo: todos están hablando, pero la mitad de la casa está en el otro chat.')+
 '</p><h4>'+L('What is splitting it?','¿Qué la divide?')+'</h4><div class="tp-faults">'+C.map(function(c,i){return'<button type="button" data-c="'+i+'">'+c.n+'</button>'}).join('')+'</div><div aria-live="polite"><p class="ms-t" style="margin-top:10px"></p><div class="ms-pht"></div></div><button type="button" class="ms-fix"></button><h4 class="ms-how">'+
 L('How to spot it on a job','Cómo reconocerla en un trabajo')+'</h4><ol class="ms-how"><li>'+
 L('Levels pass and every box turns on, but the same rooms keep failing together.','Los niveles pasan y todas las cajas prenden, pero siempre fallan juntos los mismos cuartos.')+'</li><li>'+
 L('Write down which boxes can see each other. That’s your two groups.','Anota qué cajas se ven entre sí. Esos son tus dos grupos.')+'</li><li>'+
 L('Follow both groups back to where their cables meet. What’s sitting there is what splits them.','Sigue los cables de los dos grupos hasta donde se juntan. Lo que esté ahí es lo que los divide.')+'</li><li>'+
 L('Fix it and run the PHT again. If a box doesn’t join, reboot it.','Arréglalo y corre el PHT otra vez. Si una caja no se conecta, reiníciala.')+'</li></ol></div>';
row.closest('.mo-top').appendChild(box);
var svg=box.querySelector('svg'),cur=0,fixed=false,A='#22a565',B='#f08a24',R='#e0383e',M='var(--mut)';
function E(t,a,p){var e=D.createElementNS(NS,t);for(var k in a)e.setAttribute(k,a[k]);(p||svg).appendChild(e);return e}
function tx(x,y,s,c,z,w){var t=E('text',{x:x,y:y,fill:c||'var(--ink)','font-size':z||14,'text-anchor':'middle'});if(w)t.setAttribute('font-weight',w);t.textContent=s}
function ln(d,c,w,dash){E('path',{d:d,fill:'none',stroke:c||M,'stroke-width':w||3.5,'stroke-linejoin':'round','stroke-dasharray':dash||''})}
function bx(x,y,w,h,c,a,b){E('rect',{x:x-w/2,y:y-h/2,width:w,height:h,rx:8,fill:'var(--panel)',stroke:c,'stroke-width':2.2});if(b){tx(x,y-3,a,'',14,700);tx(x,y+14,b,c===R?R:M,13,600)}else tx(x,y+5,a,'',14,700)}
function draw(){
 var c=cur,two=c===3&&!fixed,b=fixed?A:B;svg.innerHTML='';
 svg.setAttribute('aria-label',fixed?L('House drawing: all four rooms on one MoCA network','Dibujo de la casa: los cuatro cuartos en una sola red MoCA'):L('House drawing: the gateway and bedroom on network 1, the living room and office on network 2','Dibujo de la casa: el gateway y el cuarto en la red 1, la sala y la oficina en la red 2'));
 if(fixed){E('rect',{x:8,y:232,width:404,height:230,rx:12,fill:'color-mix(in srgb,'+A+' 12%,transparent)',stroke:A,'stroke-width':1.5});tx(210,455,L('One MoCA network','Una sola red MoCA'),A,15,700)}
 else[[8,A,L('Network 1','Red 1')],[216,B,L('Network 2','Red 2')]].forEach(function(g){E('rect',{x:g[0],y:232,width:196,height:230,rx:12,fill:'color-mix(in srgb,'+g[1]+' 13%,transparent)',stroke:g[1],'stroke-width':1.5,'stroke-dasharray':'6 4'});tx(g[0]+98,455,g[2],g[1],15,700)});
 // wires
 if(two){ln('M106 0V265');ln('M314 0V265')}else{ln('M210 0V120');ln('M210 125H106V265');ln('M210 125H314V265')}
 [[106,A],[314,b]].forEach(function(g){ln('M'+g[0]+' 265V325',g[1]);ln('M'+(g[0]+40)+' 265H'+(g[0]+86)+'V400H'+g[0],g[1])});
 // parts
 if(two){bx(106,55,112,46,A,'Ground block','POE');bx(314,55,112,46,R,'Ground block 2',L('Second line','Segunda línea'));tx(210,150,L('No cable between','Ningún cable'),R,14,700);tx(210,168,L('the two sides','entre los dos lados'),R,14,700)}
 else{bx(210,45,112,46,A,'Ground block','POE');var o=c===1&&!fixed;bx(210,125,112,46,o?R:A,'Splitter',o?'5–1000 MHz':'5–1675 MHz')}
 if(!fixed&&c===0)bx(314,190,116,44,R,L('Old amp','Amp viejo'),L('Blocks MoCA','Bloquea MoCA'));
 if(!fixed&&c===2)bx(314,190,116,44,R,L('POE filter','Filtro POE'),L('Blocks MoCA','Bloquea MoCA'));
 bx(106,262,104,30,A,'Splitter');bx(314,262,104,30,b,'Splitter');
 bx(96,325,136,40,A,'Gateway');bx(96,400,136,40,A,L('TV · bedroom','TV · cuarto'));bx(304,325,136,40,b,L('TV · living room','TV · sala'));bx(304,400,136,40,b,L('TV · office','TV · oficina'));
 // MoCA trying to get from the gateway to the office
 var path=fixed?'M106 325V262V125H314V262V325':c===1?'M106 325V262V125H152':c===3?'M106 325V262V80':'M106 325V262V125H314V166';
 if(!calm){var d=E('circle',{r:7,fill:A,stroke:'#fff','stroke-width':2});E('animateMotion',{dur:fixed?'3s':'2.4s',repeatCount:'indefinite',path:path,calcMode:'linear',keyPoints:fixed?'0;1':'0;1;1',keyTimes:fixed?'0;1':'0;.75;1'},d)}
 // words
 box.querySelectorAll('[data-c]').forEach(function(x){var on=+x.dataset.c===c;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on)});
 box.querySelector('.ms-t').innerHTML='<b>'+(fixed?L('The fix: ','El arreglo: '):L('The problem: ','El problema: '))+'</b>'+(fixed?C[c].fix:C[c].why);
 var p=box.querySelector('.ms-pht');p.className='ms-pht'+(fixed?' ok':'');p.textContent='PHT · MoCA Result: '+(fixed?'Pass':L('Fail · split network','Fail · red dividida'));
 box.querySelector('.ms-fix').textContent=fixed?L('↺ Show the problem again','↺ Ver el problema otra vez'):L('Fix it','Arréglalo')}
function mode(s){card.classList.toggle('ms-on',s);row.querySelectorAll('button').forEach(function(b){var on=(b.dataset.m==='1')===s;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});if(s)draw()}
row.addEventListener('click',function(e){var b=e.target.closest('button');if(b){fixed=false;mode(b.dataset.m==='1')}});
box.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;if(b.dataset.c){cur=+b.dataset.c;fixed=false}else fixed=!fixed;draw()});
var f=D.getElementById('moca-split');if(f){var b=D.createElement('button');b.type='button';b.style.cssText='margin-top:10px';b.textContent=L('See it in the tool ↑','Míralo en la herramienta ↑');b.onclick=function(){fixed=false;mode(true);card.scrollIntoView({block:'start',behavior:calm?'auto':'smooth'})};f.appendChild(b);card.style.scrollMarginTop='110px'}
mode(false);
})();
