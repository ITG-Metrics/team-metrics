/* Spanish names for the faults and the meter's readings (trouble-call-es.html). Loaded after rf-sim.js. The calls themselves are in skills-cases.js, both languages together. */
(function(){
var F={
loose:['Conector flojo o malo','El extremo bajo es el que más cae, por eso sube el TX. El hueco en el blindaje deja entrar señales de celular, que bajan el MER cerca de 627 y 738 MHz aunque el nivel se vea bien.'],
water:['Agua en el cable','El agua afecta más a las frecuencias altas. Los canales bajos casi no se mueven, y luego la parte alta se desploma y se lleva OFDM 2.'],
kink:['Cable doblado o aplastado','El punto aplastado ya no es de 75 ohmios, así que la señal rebota entre ese punto y el conector siguiente. Ese eco dibuja ondas en el escaneo y pone Flux (ICFR) en rojo.'],
oldsplit:['Splitter viejo de 900 MHz','Deja pasar todo por debajo de 900 MHz y corta lo que está arriba. Casi todo el escaneo se ve bien, pero OFDM 2 falla.'],
deadleg:['Pata de splitter dañada','Una pata dañada le quita lo mismo a todos los canales. El escaneo mantiene su forma, pero queda demasiado bajo, y el TX sube para compensar.'],
open:['Puerto de splitter abierto','Un puerto sin terminador es una antena y un punto de eco. Agrega ondas pequeñas y deja entrar ruido al upstream. Termínalo.'],
rg59:['Demasiada pérdida: tramo largo de RG59','La pérdida crece poco a poco con la frecuencia, así que el escaneo se inclina sin caer de golpe. Cámbialo por RG6 o acorta el tramo.'],
suck:['Suck-out en la planta','Un hueco profundo que ya está ahí en el puerto del tap. Nada en la casa puede recuperar esos canales.'],
low:['Tap con nivel bajo','Todos los canales salen del tap demasiado bajos. La casa solo puede bajarlos más.'],
noise:['Ruido de upstream en el nodo','El MER del puerto está mal igual que el del módem, y está igual de mal en el tap. Todo el nodo comparte ese ruido.'],
chew:['Cable mordido o roto','El blindaje está abierto, así que las señales de celular y el ruido entran directo. El MER baja cerca de 627 y 738 MHz y el ingress falla, mientras los niveles bajan solo un poco.'],
cascade:['Demasiados splitters en línea','Cada splitter quita su parte, y todo se suma. El escaneo completo baja parejo y el TX sube lo mismo, porque el upstream también paga cada división.'],
wrongline:['Conectada la línea de otra unidad','El puerto del tap está bien y la línea que alimenta también. Solo que va al apartamento de otra persona, así que en la placa de esta unidad no hay nada.'],
barrel:['Placa o barrel dañado','Un barrel con corrosión o pintura mantiene los canales bajos y pierde cada vez más hacia arriba, así que OFDM cae primero. El cable de los dos lados puede estar perfecto.'],
filter:['Filtro viejo en la línea','Un filtro olvidado deja pasar la bajada y bloquea la subida. Todas las lecturas de bajada se ven muy bien mientras el TX sube al límite.'],
ampoff:['Amplificador sin corriente','Sin corriente, los puertos normales de un amplificador casi no dejan pasar nada. El puerto pasivo sigue funcionando, así que lo que está ahí no se cae.'],
addsplit:['Splitter de más en esta línea','Otro splitter le quita su parte a todo: el escaneo completo baja parejo solo en esta línea, y el TX sube lo mismo.'],
unhooked:['Sin conectar en el splitter','El puerto está bien y el cable está bien. Solo que no están conectados entre sí, así que la salida no tiene nada.'],
cut:['Línea rota o cortada','La señal no pasa del corte. El extremo abierto también funciona como antena, por eso se ve algo de ruido desde el lado del lockbox.']};
Object.keys(F).forEach(function(k){if(RF.F[k]){RF.F[k].n=F[k][0];RF.F[k].why=F[k][1]}});
var N={rx:'Nivel SC-QAM',snr:'MER SC-QAM',ofl:'Nivel OFDM',ofm:'MER promedio OFDM',tx:'TX de upstream',icfr:'Flux ICFR',up:'MER de upstream'},chk=RF.chk;
RF.chk=function(m){return chk(m).map(function(x){x.n=N[x.id]||x.n;x.s=x.s.replace('farthest from 0, at','el más lejos de 0, en').replace('lowest, at','el más bajo, en').replace(', the lower block',', el bloque más bajo').replace('lowest carrier','portadora más baja').replace('highest carrier','portadora más alta').replace('red over 3 dB','rojo si pasa de 3 dB').replace('modem / port, both clean','módem / puerto, los dos limpios').replace('modem / port, both low','módem / puerto, los dos bajos').replace('modem / port, only the modem low','módem / puerto, solo el módem bajo');return x})};
})();
