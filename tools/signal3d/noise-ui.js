import {mount,DUR,CH} from './noise.js';
import {es,x,player} from './player.js';
const u=v=>`<b style="color:#ffb45c">${v}</b>`;
const T=es?{src:['radioaficionado','radio CB','motor'],leak:'nuestra señal se sale',tap:'← al tap',home:'a la casa →',up:'subida del módem',noise:'el ruido va al tap',node:'Nodo',hears:'Lo que oye el nodo',mine:'esta casa tiene la fuga',meter:'medidor en el drop',gb:'ground block',off:'casa desconectada',hole:'fuga',graph:'Ingress, 5 a 85 MHz',
 ch:['Sellado','El hueco','Hacia el tap','El embudo','En el nodo','Tu escaneo','El arreglo'],play:'Reproducir',pause:'Pausa',again:'Ver de nuevo',err:'Este navegador no puede mostrar la escena 3D. Los pasos de arriba enseñan el mismo escaneo.',
 sz:['sin hueco','pequeño','mediano','grande'],good:'Plana en el piso. Bien.',look:'Pasa de −40. Algo está pasando. Encuéntralo.',fail:'−30 o más alto. No pasa.',
 clean:'La casa está desconectada y salió limpio, así que <b>la fuga está adentro de la casa</b>.',drop:'La casa está desconectada y sigue sucio, así que <b>es el drop</b>.',
 nodeSay:(n,m)=>n?`${n===1?'Una casa':n+' casas'} con fugas. ${m?x(m+' de cada 100 puntos')+' caen mal':'Los puntos se dispersan, pero todavía caen bien'}, para <b>todos los módems del nodo</b>.`:'Ninguna fuga. El nodo oye bien a todas las casas.',cable0:'El blindaje está sellado. El ruido se queda afuera.',cable1:'El ruido entra por el hueco y va hacia el tap.'}
:{src:['ham radio','CB radio','motor'],leak:'our signal leaks out',tap:'← to the tap',home:'to the house →',up:"modem's upstream",noise:'noise heads to the tap',node:'Node',hears:'What the node hears',mine:'this home is leaking',meter:'meter on the drop',gb:'ground block',off:'house unhooked',hole:'leak',graph:'Ingress, 5 to 85 MHz',
 ch:['Sealed','The hole','Toward the tap','The funnel','At the node','Your scan','The fix'],play:'Play',pause:'Pause',again:'Watch again',err:"This browser can't show the 3D scene. The steps above teach the same scan.",
 sz:['no hole','small','medium','big'],good:'Flat at the floor. Good.',look:"Past −40. Something's going on. Find it.",fail:'−30 or higher. Fails.',
 clean:"The house is unhooked and it went clean, so <b>the leak is inside the house</b>.",drop:"The house is unhooked and it's still dirty, so <b>it's the drop</b>.",
 nodeSay:(n,m)=>n?`${n===1?'One leaking home':n+' leaking homes'}. ${m?x(m+' in 100 dots')+' land wrong':'The dots spread, but they still land right'}, for <b>every modem on the node</b>.`:'No leaks. The node hears every home clearly.',cable0:'The shield is sealed. The noise stays outside.',cable1:'Noise gets in through the hole and heads for the tap.'};
const C=es?[
[0,`Un drop sano, cortado para ver adentro. La ${u('subida')} del módem viaja hacia el tap. Afuera hay ruido por todos lados, pero el blindaje no lo deja entrar.`],
[10,'Ahora abre un hueco en el blindaje. Un cable rajado, un conector flojo o un puerto abierto hacen lo mismo.'],
[15.5,`${x('El ruido entra')}: radio CB y de radioaficionados, motores, fuentes de poder dañadas. Todo eso cae justo en nuestra banda de subida.`],
[21,'El hueco funciona en los dos sentidos. Nuestra señal también se sale: eso es <b>leakage</b>.'],
[27,`El ruido corre por el cable. La parte que hace daño va hacia el tap, junto con la ${u('subida')} del módem.`],
[32,'La bajada puede verse perfecta, y quizás el cliente no note nada. Por eso este escaneo es tan fácil de saltar.'],
[38,'Aléjate a la calle. De bajada, el nodo manda una sola señal a todas las casas.'],
[43,`La ${u('subida')} va al revés. La señal de cada casa se junta en la misma línea de vuelta al nodo.`],
[48.6,`${x('El ruido también.')} Un solo drop malo, y su ruido viaja por la misma línea.`],
[55,'El nodo oye todo junto. Los módems se turnan en los mismos canales, así que ese ruido cae encima del turno de todos.'],
[61.5,'Ahora las casas limpias también tienen malos números de subida, por un drop que no es de ellas.'],
[68,'Esto es lo que atrapa tu escaneo. El medidor va en <b>el drop, no en el puerto del tap</b>. Con ese drop fuera del tap, el nodo se limpia.'],
[73.5,'Plana cerca de −50 está bien. Pasando de −40, hay que revisar. De −30 para arriba, falla. Este falla.'],
[79.3,'¿Adentro o el drop? Desconecta la casa en el ground block, termina el puerto y escanea otra vez.'],
[84.3,'Sigue sucio, así que es <b>el drop</b>. Si hubiera salido limpio, la fuga estaría adentro de la casa.'],
[89.5,'Cambia el drop y escanea otra vez. Plana en el piso.'],
[94.5,'Conéctalo otra vez. Un solo drop arreglado, y <b>todas las casas del nodo</b> se quedan con la subida limpia.']]:[
[0,`A healthy drop, cut open. The modem's ${u('upstream')} heads for the tap. There's noise all around it, but the shield keeps it out.`],
[10,'Now open a hole in the shield. A cracked cable, a loose fitting or an open port all do the same thing.'],
[15.5,`${x('Noise gets in')}: CB and ham radio, motors, failing power supplies. All of it lands right in our upstream band.`],
[21,'The hole works both ways. Our signal gets out too, and that is <b>leakage</b>.'],
[27,`The noise runs down the cable. The part that hurts heads for the tap, right along with the modem's ${u('upstream')}.`],
[32,"The downstream can look perfect, and the customer may not notice a thing. That's why this scan is so easy to skip."],
[38,'Pull back to the street. Downstream, the node sends one signal out to every home.'],
[43,`${u('Upstream')} runs the other way. Every home's signal joins the same line back to the node.`],
[48.6,`${x('So does the noise.')} One bad drop, and its noise rides that same line.`],
[55,"The node hears it all at once. Modems take turns on the same channels, so that noise lands on top of everyone's turn."],
[61.5,"Now the clean homes have bad upstream numbers too, from a drop that isn't even theirs."],
[68,'This is what your scan catches. The meter goes on <b>the drop, not the tap port</b>. With that drop off the tap, the node clears up.'],
[73.5,'Flat around −50 is good. Past −40, look closer. −30 or higher fails. This one fails.'],
[79.3,'Inside or the drop? Unhook the house at the ground block, terminate the port and scan again.'],
[84.3,"Still dirty, so it's <b>the drop</b>. If it had gone clean, the leak would be inside the house."],
[89.5,'Replace the drop and scan again. Flat at the floor.'],
[94.5,'Hook it back up. One drop fixed, and <b>every home on the node</b> keeps a clean upstream.']];
const VIEW={cable:[-1.2,4.6,14.4,-.2,1.1,-.9],street:[1,9.6,17.6,-1.8,1.8,0],node:[-5.6,6.6,13.4,-7.4,5.3,0],scan:[2.4,5.3,17.2,3.1,3,1.5]};
export default()=>player(document.getElementById('s3n'),{mount,DUR,CH,T,C,VIEW,poster:52.5,first:'scan',
 on:{hs:(f,v)=>f?undefined:'scan',lk:(f,v)=>v==='node'&&f?undefined:'street',is:'scan',uh:'scan'},
 start:()=>({t:300,z:1,sg:.05,v:''}),snap(F,v,q){F.z=q('.s3-hs').value/100;F.fast=1},
 step(F,dt,run,rate,view,S,q){const z=q('.s3-hs').value/100,n=+q('.s3-lk').value,ins=q('.s3-is').checked,un=q('.s3-uh').checked,e=(a,b,r)=>F.fast?b:a+(b-a)*Math.min(1,dt*r);if(F.v!==view){F.v=view;F.cam=VIEW[view].slice()}if(run)F.t+=dt*rate;F.z=e(F.z,z,8);
  const eff=z<.04?0:n,on=view==='scan'?Math.max(0,eff-1):eff,sg=Math.min(.3,.0145*Math.sqrt(12+on*230*z*z));F.sg=e(F.sg,sg,5);F.fast=0;const dirty=n>0&&!(ins&&un),scan=view==='scan';
  const r=S.draw({free:1,t:F.t,s:F.t*.3,ph:F.t*.72,hole:n?F.z:0,fade:1,out:0,town:view!=='cable',leak:eff,dir:'up',met:scan?1:0,unh:un?1:0,scan:scan?1:0,sig:F.sg,dirty,inside:ins,node:view==='node'||view==='street',cam:F.cam});
  q('.s3-hsv').textContent=T.sz[z<.04?0:z<.36?1:z<.72?2:3];q('.s3-lkv').textContent=n;
  if(view==='cable')return eff?T.cable1:T.cable0;if(!scan)return T.nodeSay(eff,Math.round(r.miss*100));const m=dirty?Math.round(-50+28*z):-50;return `<b>Max ${String(m).replace('-','−')}.</b> `+(m>=-30?T.fail:m>-40?T.look:T.good)+(un&&n&&z>.36?' '+(dirty?T.drop:T.clean):'')}});
