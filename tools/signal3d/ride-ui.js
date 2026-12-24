import {mount} from './ride.js';
import {es,a,p,f,player} from './player.js';
const T=es?{sender:'Envío',sees:'Lo que ve el módem',clock:'reloj del módem',hold:'reloj: se queda quieto',sig:'señal que llega',angle:'ángulo = fase',size:'tamaño = amplitud',
 ch:['La onda','Frecuencia','Los bits','El viaje','La llegada','Todos los puntos'],play:'Reproducir',pause:'Pausa',again:'Ver de nuevo',err:'Este navegador no puede mostrar la escena 3D. El laboratorio de abajo enseña la misma idea en 2D.',
 free:'Tu turno. Mueve los controles o arrastra la escena para girarla.',twist:(l,m)=>`A ${m} MHz, una vuelta mide ${/pul/.test(l)?'unas':'unos'} <b>${l}</b> de cable.`,bad:b=>b?`<b class="x">${b} de cada 100 grupos</b> caen en la casilla equivocada.`:'Todos los puntos caen en su casilla.',sync:'El reloj del módem gira a otra velocidad, así que los puntos dan vueltas y nada cae en su casilla.',ft:' pies',inch:' pulgadas'}
:{sender:'Sender',sees:'What the modem sees',clock:"modem's clock",hold:'clock: stays put',sig:'incoming signal',angle:'angle = phase',size:'size = amplitude',
 ch:['The wave','Frequency','The bits','The ride','The landing','Every dot'],play:'Play',pause:'Pause',again:'Watch again',err:"This browser can't show the 3D scene. The lab below teaches the same idea in 2D.",
 free:'Your turn. Move the controls, or drag the scene to turn it.',twist:(l,m)=>`At ${m} MHz, one full twist is about <b>${l}</b> of cable.`,bad:b=>b?`<b class="x">${b} in 100 groups</b> land in the wrong box.`:'Every dot lands in its box.',sync:"The modem's clock is spinning at a different speed, so the dots smear around in circles and nothing stays in its box.",ft:' ft',inch:' inches'};
/* Dillon's recordings (Muse, Dec 24). Everything runs on the voice's clock: captions and chapters are in seconds of the recording,
   and MAP says which moment of the film goes with which second of the voice. New recording: new times here, bump VOV. */
const C=es?[
[0,`Este es tu drop, cortado para ver adentro. La señal viaja por él como una onda.`],
[5.12,`De lado, solo sube y baja.`],
[7.21,`Pero imagínala como un <b>sacacorchos</b>, y también puedes ver su ángulo.`],
[11.42,`La ${f('frecuencia')} es qué tan apretado va ese sacacorchos.`],
[14.95,`Más frecuencia, más vueltas.`],
[17.08,`A 35.6 MHz, una vuelta mide unos 23 pies.`],
[21.21,`Cerca de 1,000 MHz, mide unas 10 pulgadas.`],
[24.22,`Todos los canales comparten el mismo cable, cada uno en su propia ${f('frecuencia')}.`],
[28.6,`Así el módem escoge uno.`],
[30.63,`Ahora los datos. El que envía toma 4 bits a la vez, y esos 4 bits escogen un punto.`],
[36.98,`El punto decide dos cosas: ${a('qué tan grande')} es el giro y ${p('en qué ángulo empieza')}.`],
[42.56,`La ${f('frecuencia')} no cambia.`],
[44.33,`Cada grupo de bits es un tramo de onda, y los tramos viajan uno detrás de otro.`],
[49.42,`En un canal real de bajada, un tramo mide unos 150 pies.`],
[54.07,`Así que un drop común lleva más o menos uno a la vez.`],
[57.64,`Al módem, la onda llega girando. Entonces, ¿cómo lee el ángulo?`],
[62.3,`Hace girar su propia flecha a la misma ${f('frecuencia')}. Eso es estar sincronizado.`],
[67.53,`Las dos flechas giran juntas, así que el ${p('espacio entre ellas')} no cambia.`],
[71.87,`Ese espacio es la ${p('fase')}.`],
[73.76,`Quita el giro, y queda un punto quieto, con los mismos 4 bits.`],
[78.28,`A velocidad real, son unos 5 millones de puntos por segundo en cada canal.`],
[83.4,`El ruido empuja cada punto un poco fuera de lugar, y esa dispersión es lo que mide el <b>MER</b>.`],
[89.46,`Cuando un punto cruza la línea, el módem lee <b class="x">los bits equivocados</b>.`]]:[
[0,`This is your drop, cut open. The signal travels down it as a wave.`],
[4.27,`From the side, it just goes up and down.`],
[6.71,`But picture it as a <b>corkscrew</b>, and you can see its angle too.`],
[10.57,`${f('Frequency')} is how tightly that corkscrew is twisted.`],
[14.05,`Higher frequency, more twists.`],
[16.23,`Down at 35.6 MHz, one twist is about 23 feet long.`],
[21.03,`Up near 1,000 MHz, it's about 10 inches.`],
[24.04,`Every channel shares the same cable, each at its own ${f('frequency')}.`],
[28.07,`That's how the modem picks one out.`],
[30.16,`Now the data. The sender takes 4 bits at a time, and those 4 bits pick one dot.`],
[36.4,`The dot sets two things: ${a('how big')} the twist is, and ${p('what angle it starts at')}.`],
[41.87,`The ${f('frequency')} stays put.`],
[43.86,`Each group of bits is one stretch of wave, and they travel one behind the other.`],
[48.99,`On a real downstream channel, one stretch is about 150 feet long.`],
[54.04,`So a typical drop holds roughly one at a time.`],
[57.62,`At the modem, the wave comes in spinning. So how does it read the angle?`],
[62.46,`It spins its own arrow at the same ${f('frequency')}. That's what being locked means.`],
[67.68,`Both arrows turn together, so the ${p('gap between them')} holds still.`],
[72.1,`That gap is the ${p('phase')}.`],
[74.05,`Take the spin away, and you're left with one steady dot, and the same 4 bits.`],
[79.57,`At real speed, that's about 5 million dots every second, on every channel.`],
[85.26,`Noise pushes each dot a little off target, and that spread is what <b>MER</b> measures.`],
[91.09,`When a dot crosses the line, the modem reads <b class="x">the wrong bits</b>.`]];
const VOV='20261224a',VOICE=es?{src:'voice/es/s3-ride.mp4?v='+VOV,dur:94.1,ch:[0, 11.44, 30.65, 44.35, 57.66, 78.3],map:[[0, 0], [2.73, 1.7], [5.19, 3.2], [7.28, 4.5], [11.49, 11], [15.02, 13.6], [17.15, 15.3], [21.28, 18.9], [24.29, 21.4], [28.67, 23.9], [30.7, 25], [32.05, 26.2], [37.05, 30.5], [42.63, 36.4], [44.4, 39], [49.49, 43.6], [54.14, 46.6], [57.71, 49], [59.97, 51.6], [62.37, 54], [65.59, 56.6], [67.6, 58.3], [71.94, 61.4], [73.83, 62.5], [78.35, 67], [83.47, 73.2], [89.53, 78.3], [94.1, 84]]}
:{src:'voice/s3-ride.mp4?v='+VOV,dur:95.4,ch:[0, 10.59, 30.18, 43.88, 57.64, 79.59],map:[[0, 0], [2.04, 1.7], [4.34, 3.2], [6.78, 4.5], [10.64, 11], [14.12, 13.6], [16.3, 15.3], [21.1, 18.9], [24.11, 21.4], [28.14, 23.9], [30.23, 25], [31.53, 26.2], [36.47, 30.5], [41.94, 36.4], [43.93, 39], [49.06, 43.6], [54.11, 46.6], [57.69, 49], [60.23, 51.6], [62.53, 54], [65.79, 56.6], [67.75, 58.3], [72.17, 61.4], [74.12, 62.5], [79.64, 67], [85.33, 73.2], [91.16, 78.3], [95.4, 84]]};


const TAU=Math.PI*2,VIEW={side:[-.5,2.6,14,-.3,0,0],down:[-12.2,1.5,2.6,3,-.35,-.2],modem:[3.2,2.2,9.2,7.7,.1,0],dots:[6.45,.45,1.2,13,0,0]};
const turnsOf=m=>1.3+Math.log(m/30)/Math.log(1000/30)*6,len=m=>{const i=10030/m;return i>=36?Math.round(i/12)+T.ft:Math.round(i)+T.inch};
export default()=>player(document.getElementById('s3d'),{mount,DUR:VOICE.dur,CH:VOICE.ch,voice:VOICE,T,C,VIEW,poster:43,first:'dots',
 on:{fq:'side',nz:'dots',sy:'dots'},
 start:(q,v)=>({s:43.2,ph:.1,n:turnsOf(+q('.s3-fq').value),c:0,sp:0,dr:0,bx:9.6,by:.8}),
 snap(F,v,q){F.c=400;F.sp=q('.s3-sy').checked?0:TAU;F.n=turnsOf(+q('.s3-fq').value);F.bx=v==='dots'?13:9.6;F.by=v==='dots'?0:.8},
 step(F,dt,run,rate,view,S,q){const m=+q('.s3-fq').value,n=turnsOf(m),sy=q('.s3-sy');F.n+=(n-F.n)*Math.min(1,dt*6);if(run){const d=.3*rate*dt;F.s+=d;F.ph+=F.n*d}F.c=Math.min(400,F.c+dt*130);F.sp+=((sy.checked?0:TAU)-F.sp)*Math.min(1,dt*2.5);
  if(!sy.checked&&run)F.dr=(F.dr+dt*1.6*rate)%TAU;else if(sy.checked)F.dr*=Math.max(0,1-dt*5);
  const k=Math.min(1,dt*3.5),D=view==='dots';F.bx+=((D?13:9.6)-F.bx)*k;F.by+=((D?0:.8)-F.by)*k;
  const r=S.draw({free:1,down:view==='down',bx:F.bx,byaw:F.by,s:F.s,ph:F.ph,turns:F.n,flat:1,noise:q('.s3-nz').value/100*.3,cloud:F.c,clock:1,ghost:0,cam:F.cam,drift:F.dr,spin:F.sp});
  q('.s3-fqv').textContent=m+' MHz';return T.twist(len(m),m)+' '+(sy.checked?T.bad(Math.round(r.bad*100)):T.sync)}});
