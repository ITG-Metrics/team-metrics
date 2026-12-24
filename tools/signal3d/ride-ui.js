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
[5.17,`De lado, solo sube y baja.`],
[7.24,`Pero imagínala como un <b>sacacorchos</b>, y también puedes ver su ángulo.`],
[12.17,`La ${f('frecuencia')} es qué tan apretado va ese sacacorchos.`],
[15.5,`Más frecuencia, más vueltas.`],
[17.63,`A 35.6 MHz, una vuelta mide unos 23 pies.`],
[22.23,`Cerca de 1,000 MHz, mide unas 10 pulgadas.`],
[25.51,`Todos los canales comparten el mismo cable, cada uno en su propia ${f('frecuencia')}.`],
[29.73,`Así el módem escoge uno.`],
[32.33,`Ahora los datos. El que envía toma 4 bits a la vez, y esos 4 bits escogen un punto.`],
[38.73,`El punto decide dos cosas: ${a('qué tan grande')} es el giro y ${p('en qué ángulo empieza')}.`],
[44.03,`La ${f('frecuencia')} no cambia.`],
[46.74,`Cada grupo de bits es un tramo de onda, y los tramos viajan uno detrás de otro.`],
[51.83,`En un canal real de bajada, un tramo mide unos 150 pies.`],
[56.29,`Así que un drop común lleva más o menos uno a la vez.`],
[60.86,`Al módem, la onda llega girando. Entonces, ¿cómo lee el ángulo?`],
[65.17,`Hace girar su propia flecha a la misma ${f('frecuencia')}. Eso es estar sincronizado.`],
[69.91,`Las dos flechas giran juntas, así que el ${p('espacio entre ellas')} no cambia.`],
[74.03,`Ese espacio es la ${p('fase')}.`],
[75.83,`Quita el giro, y queda un punto quieto, con los mismos 4 bits.`],
[80.75,`A velocidad real, son unos 5 millones de puntos por segundo en cada canal.`],
[85.68,`El ruido empuja cada punto un poco fuera de lugar, y esa dispersión es lo que mide el <b>MER</b>.`],
[91.68,`Cuando un punto cruza la línea, el módem lee <b class="x">los bits equivocados</b>.`]]:[
[0,`This is your drop, cut open. The signal travels down it as a wave.`],
[4.65,`From the side, it just goes up and down.`],
[7.15,`But picture it as a <b>corkscrew</b>, and you can see its angle too.`],
[11.57,`${f('Frequency')} is how tightly that corkscrew is twisted.`],
[15.26,`Higher frequency, more twists.`],
[17.54,`Down at 35.6 MHz, one twist is about 23 feet long.`],
[22.95,`Up near 1,000 MHz, it's about 10 inches.`],
[26.43,`Every channel shares the same cable, each at its own ${f('frequency')}.`],
[30.68,`That's how the modem picks one out.`],
[33.44,`Now the data. The sender takes 4 bits at a time, and those 4 bits pick one dot.`],
[39.64,`The dot sets two things: ${a('how big')} the twist is, and ${p('what angle it starts at')}.`],
[45.52,`The ${f('frequency')} stays put.`],
[48.1,`Each group of bits is one stretch of wave, and they travel one behind the other.`],
[53.56,`On a real downstream channel, one stretch is about 150 feet long.`],
[58.95,`So a typical drop holds roughly one at a time.`],
[62.94,`At the modem, the wave comes in spinning. So how does it read the angle?`],
[67.35,`It spins its own arrow at the same ${f('frequency')}. That's what being locked means.`],
[72.62,`Both arrows turn together, so the ${p('gap between them')} holds still.`],
[76.59,`That gap is the ${p('phase')}.`],
[78.5,`Take the spin away, and you're left with one steady dot, and the same 4 bits.`],
[84.19,`At real speed, that's about 5 million dots every second, on every channel.`],
[89.76,`Noise pushes each dot a little off target, and that spread is what <b>MER</b> measures.`],
[95.85,`When a dot crosses the line, the modem reads <b class="x">the wrong bits</b>.`]];
const VOV='20261224c',VOICE=es?{src:'voice/es/s3-ride.mp4?v='+VOV,dur:95.8,ch:[0.0, 12.18, 32.34, 46.73, 60.87, 80.77],map:[[0.0, 0], [2.76, 1.7], [5.24, 3.2], [7.31, 4.5], [12.24, 11], [15.57, 13.6], [17.7, 15.3], [22.3, 18.9], [25.58, 21.4], [29.8, 23.9], [32.4, 25], [33.76, 26.2], [38.8, 30.5], [44.1, 36.4], [46.81, 39], [51.9, 43.6], [56.36, 46.6], [60.93, 49], [63.02, 51.6], [65.24, 54], [68.16, 56.6], [69.98, 58.3], [74.1, 61.4], [75.9, 62.5], [80.82, 67], [85.75, 73.2], [91.75, 78.3], [95.83, 84]]}
:{src:'voice/s3-ride.mp4?v='+VOV,dur:99.8,ch:[0.0, 11.58, 33.44, 48.11, 62.95, 84.21],map:[[0.0, 0], [2.22, 1.7], [4.72, 3.2], [7.22, 4.5], [11.64, 11], [15.33, 13.6], [17.61, 15.3], [23.02, 18.9], [26.5, 21.4], [30.75, 23.9], [33.51, 25], [34.8, 26.2], [39.71, 30.5], [45.59, 36.4], [48.17, 39], [53.63, 43.6], [59.02, 46.6], [63.01, 49], [65.32, 51.6], [67.42, 54], [70.71, 56.6], [72.69, 58.3], [76.66, 61.4], [78.57, 62.5], [84.26, 67], [89.83, 73.2], [95.92, 78.3], [99.85, 84]]};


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
