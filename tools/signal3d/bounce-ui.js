import {mount,DUR,CH,XF} from './bounce.js';
import {es,x,player} from './player.js';
const T=es?{sees:'Lo que ve el módem',scan:'Escaneo del medidor, 40 MHz',goodf:'Conector bueno',badf:'Conector malo',kink:'Doblez',back:'rebota hacia el tap',late:'copia tardía',tap:'← al tap',port:'el conductor entra en el puerto',short:'conductor muy corto',loose:'tuerca floja',
 ch:['Drop limpio','Dentro del conector','El rebote','El segundo punto','En el módem','La ondulación','El arreglo'],play:'Reproducir',pause:'Pausa',again:'Ver de nuevo',err:'Este navegador no puede mostrar la escena 3D. Usa los botones de arriba para ver las formas en el escaneo.',
 two:(d,m)=>`Dos puntos malos a ${d} pies: los picos quedan a unos <b>${m} MHz</b>.`,bad:b=>b?`${x(b+' de cada 100 puntos')} caen en la casilla equivocada.`:'El eco corre los puntos, pero todavía caen en su casilla.',one:'Solo hay un punto malo, así que el rebote no regresa al módem. Se pierde un poco de nivel, pero no llega una copia tardía.',none:'Drop limpio. Nada rebota.'}
:{sees:'What the modem sees',scan:'Meter scan, 40 MHz wide',goodf:'Good fitting',badf:'Bad fitting',kink:'Kink',back:'bounces back to the tap',late:'late copy',tap:'← to the tap',port:'center conductor seated in the port',short:'center conductor too short',loose:'nut loose',
 ch:['Clean drop','Inside the fitting','The bounce','The second spot','At the modem','The ripple','The fix'],play:'Play',pause:'Pause',again:'Watch again',err:"This browser can't show the 3D scene. Use the buttons above to see the shapes on the scan.",
 two:(d,m)=>`Two bad spots ${d} feet apart: the peaks sit about <b>${m} MHz</b> apart.`,bad:b=>b?`${x(b+' in 100 dots')} land in the wrong box.`:'The echo pushes the dots, but they still land in their boxes.',one:"There's only one bad spot, so nothing sends the bounce back to the modem. You lose a little level, but there's no late copy.",none:'Clean drop. Nothing bounces.'};
const C=es?[
[0,'El mismo drop de la 1.5, ahora con un conector en el camino. El conector está bien hecho, así que la onda pasa derecho.'],
[9,'Mira adentro. El conductor central entra en el puerto, la tuerca está apretada y la malla quedó doblada hacia atrás, lejos del centro.'],
[17,'Ahora uno malo. El conductor central quedó <b>muy corto</b>, la tuerca está <b>floja</b> y hay <b>hilos de malla sueltos</b> cerca del centro.'],
[22,'El coaxial está hecho para 75 ohmios parejos. En este punto eso cambia.'],
[27,`Donde cambia, ${x('parte de la señal rebota')} hacia el tap. El resto sigue, un poco más débil.`],
[34,'Con un solo punto malo, ese rebote se aleja del módem. El módem casi solo pierde un poco de nivel.'],
[39,'Pero los drops malos casi nunca tienen un solo problema. Agrega un segundo punto: un doblez, una grapa muy apretada u otro conector malo.'],
[43.5,`El rebote choca con ese punto y se da vuelta otra vez. Ahora una ${x('copia tardía')} sigue a la señal real hasta el módem.`],
[49,'Esa copia tardía es una <b>micro-reflexión</b>.'],
[53,`El módem recibe las dos a la vez. La copia trae bits más viejos, y ${x('empuja el punto')} fuera de su lugar.`],
[59.8,'Punto tras punto, a cada uno lo empuja lo que vino antes. Los puntos se dispersan y el <b>MER</b> baja.'],
[64,'El módem puede cancelar un eco pequeño. Uno grande se convierte en errores.'],
[68,'Ahora míralo una frecuencia a la vez. Donde la señal y su copia se alinean, el nivel sube. Donde se oponen, baja.'],
[75,'En tu escaneo eso se ve como una ondulación: <b>ondas estacionarias</b>.'],
[79.5,'La separación es una regla. En RG6, 8.4 MHz entre picos quiere decir que los dos puntos malos están a unos 50 pies.'],
[84.5,'Así que rehaz el conector. Pela a la medida, conductor central a ras o hasta ⅛ de pulgada afuera, sin hilos sueltos, y aprieta la tuerca con llave.'],
[91,'Ya nada rebota en el conector, no hay copia tardía y los puntos caen en su lugar.'],
[95.5,'Reemplaza también el tramo doblado y vuelve a escanear. <b>Si la ondulación desapareció, lo encontraste.</b>']]:[
[0,'The same drop from 1.5, now with a fitting in the path. The fitting is made right, so the wave goes straight through.'],
[9,'Look inside. The center conductor reaches into the port, the nut is snug, and the braid is folded back, away from the center.'],
[17,'Now a bad one. The center conductor is <b>too short</b>, the nut is <b>loose</b>, and there are <b>stray braid strands</b> near the center.'],
[22,'Coax is built to a steady 75 ohms. Right at this spot, that changes.'],
[27,`Where it changes, ${x('part of the signal bounces')} back toward the tap. The rest keeps going, a little weaker.`],
[34,'With only one bad spot, that bounce heads away from the modem. Mostly the modem just loses a little level.'],
[39,'But bad drops rarely have just one problem. Add a second spot: a kink, an over-driven staple, or another bad fitting.'],
[43.5,`The bounce hits that spot and turns around again. Now a ${x('late copy')} follows the real signal to the modem.`],
[49,'That late copy is a <b>micro-reflection</b>.'],
[53,`The modem gets both at once. The late copy carries older bits, and it ${x('pushes the dot')} off its spot.`],
[59.8,'Dot after dot, each one gets shoved by whatever came before it. The dots spread out and <b>MER</b> drops.'],
[64,'The modem can cancel a small echo. A big one turns into errors.'],
[68,'Now look one frequency at a time. Where the signal and its copy line up, the level goes up. Where they fight, it drops.'],
[75,'On your scan, that shows up as a ripple: <b>standing waves</b>.'],
[79.5,'The spacing is a ruler. On RG6, peaks 8.4 MHz apart mean the two bad spots are about 50 feet apart.'],
[84.5,'So redo the fitting. Strip it to size, center conductor flush to ⅛ inch past the front, no stray strands, and snug the nut with a wrench.'],
[91,'Nothing bounces off the fitting anymore, so there is no late copy, and the dots land where they should.'],
[95.5,'Replace the kinked section too, then scan again. <b>If the ripple is gone, you found it.</b>']];
const VIEW={drop:[-.6,3.3,13.4,-.3,0,0],fit:[1.8,2.5,7.4,2.6,-.1,0],dots:[6.5,.45,1.2,13,0,0],scan:[3,2.5,12.2,8,.15,0]};
const gap=d=>.8+(d-10)/140*5.4,bxOf=v=>v==='dots'?[13,0]:[9.6,.8];
export default()=>player(document.getElementById('s3b'),{mount,DUR,CH,T,C,VIEW,poster:47.5,first:'dots',
 on:{ds:'scan',fb:(free,v)=>free?undefined:'dots',kk:(free,v)=>free?undefined:'dots'},
 start:(q,v)=>({s:60.4,ph:.1,b:1,k:1,d:+q('.s3-ds').value,c:0,bx:bxOf(v)[0],by:bxOf(v)[1],sc:v==='scan'?1:0}),
 snap(F,v,q){F.c=400;[F.bx,F.by]=bxOf(v);F.sc=v==='scan'?1:0;F.b=q('.s3-fb').value/100;F.k=q('.s3-kk').checked?1:0;F.d=+q('.s3-ds').value},
 step(F,dt,run,rate,view,S,q){const e=(a,b,r)=>a+(b-a)*Math.min(1,dt*r),d=+q('.s3-ds').value,b=q('.s3-fb').value/100,k=q('.s3-kk').checked?1:0;F.b=e(F.b,b,8);F.k=e(F.k,k,6);F.d=e(F.d,d,8);if(run){const v=.3*rate*dt;F.s+=v;F.ph+=3.03*v}F.c=Math.min(400,F.c+dt*200);const[x2,y2]=bxOf(view);F.bx=e(F.bx,x2,3.5);F.by=e(F.by,y2,3.5);F.sc=view==='scan'?e(F.sc,1,5):0;
  const r=S.draw({free:1,s:F.s,ph:F.ph,turns:3.03,bad:F.b,kink:F.k,xk:XF-1.5-gap(F.d),dim:view==='fit'?.3:1,pure:0,cloud:view==='scan'?0:F.c,scan:F.sc,sp:418/F.d,cam:F.cam,bx:F.bx,byaw:F.by,onF:-99,onK:-99,end:true,wide:view==='drop',close:view==='fit'});
  q('.s3-dsv').textContent=d+(es?' pies':' ft');q('.s3-fbv').textContent=b<.05?(es?'bien hecho':'made right'):b>.75?(es?'muy malo':'very bad'):(es?'malo':'bad');
  return b<.05&&!k?T.none:b<.05||!k?T.one:T.two(d,(418/d).toFixed(1))+' '+(r.bad||view!=='scan'?T.bad(Math.round(r.bad*100)):'')}});
