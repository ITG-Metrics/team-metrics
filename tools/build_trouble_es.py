"""Rebuilds trouble-call-es.html from trouble-call.html. Run it after any change to trouble-call.html.
It stops if an English string below is no longer in the page, so nothing goes untranslated by accident."""
import os
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))) + '/'
s = open(R + 'trouble-call.html', encoding='utf-8').read()
P = r'''<html lang="en">|<html lang="es">
<title>Virtual trouble call|<title>Llamada virtual
trouble-cases.js?v=2"></script>|trouble-cases.js?v=2"></script><script src="trouble-es.js?v=1"></script>
training.html#lab-call">← Back to the course|training-es.html#lab-call">← Volver al curso
<h1>Virtual trouble call</h1><p>Find what’s wrong, fix it, and prove it’s fixed. Some calls have more than one problem.|<h1>Llamada virtual</h1><p>Encuentra la falla, arréglala y demuestra que quedó bien. Algunas llamadas tienen más de un problema.
aria-label="Kind of call"|aria-label="Tipo de llamada"
aria-label="Hook up the meter at"|aria-label="Conecta el medidor en"
<h2 id="lh">Your tests</h2>|<h2 id="lh">Tus pruebas</h2>
<h2 id="mt">Your meter</h2>|<h2 id="mt">Tu medidor</h2>
'Plant: open an RTM'|'Planta: abre un RTM'
'Drop or its fittings'|'El drop o sus conectores'
'Ground block to splitter'|'Del ground block al splitter'
'The splitter, or what’s on it'|'El splitter, o lo que tiene conectado'
'Splitter to outlet'|'Del splitter a la salida'
'Not RF: check Wi-Fi or the device'|'No es RF: revisa el Wi-Fi o el equipo'
'The lockbox hook-up'|'La conexión en el lockbox'
'The drop to the unit'|'El drop a la unidad'
'Central plate: the splitter, or what’s on it'|'Placa central: el splitter, o lo que tiene conectado'
'The jump to the room'|'El jump al cuarto'
Rule out your own fitting and jumper at the tap, save the scans, then open an RTM.|Descarta tu propio conector y jumper en el tap, guarda los escaneos y abre un RTM.
Try new fittings at both ends first. If the line itself is bad, it has to be replaced. In a building, call your sup before you start that.|Primero prueba con conectores nuevos en los dos extremos. Si la línea está mala, hay que cambiarla. En un edificio, llama a tu supervisor antes de empezar.
Cut back and make new fittings at both ends, then tighten them.|Corta y haz conectores nuevos en los dos extremos, y apriétalos.
Replace the cable. Water doesn’t dry out, and new ends won’t save it.|Cambia el cable. El agua no se seca y los conectores nuevos no lo salvan.
Replace the damaged cable. A crushed spot can’t be straightened.|Cambia el cable dañado. Un punto aplastado no se puede enderezar.
'Replace the drop.'|'Cambia el drop.'
Swap in a splitter rated past 1 GHz.|Pon un splitter que pase de 1 GHz.
Replace the splitter and terminate any unused port.|Cambia el splitter y termina los puertos sin usar.
Replace the run with RG6 and take the shortest path.|Cambia el tramo por RG6 y usa la ruta más corta.
Take out the extra splitters and give the modem the first split.|Quita los splitters de más y dale al módem la primera división.
Terminate the port, or remove the splitter if nobody needs it.|Termina el puerto, o quita el splitter si nadie lo necesita.
Make new fittings on that device’s line, or replace it. Until then, leave it unhooked with the port capped.|Haz conectores nuevos en la línea de ese equipo, o cámbiala. Mientras tanto, déjala desconectada y con el puerto terminado.
Give the unit its own tap port. If every port is in use, don’t unplug anyone. Call your sup.|Dale a la unidad su propio puerto en el tap. Si todos están en uso, no desconectes a nadie. Llama a tu supervisor.
Tone from the plate, find this unit’s line, hook it up and tag it. Put the other unit’s line back the way it was.|Usa el toner desde la placa, encuentra la línea de esta unidad, conéctala y ponle etiqueta. Deja la línea de la otra unidad como estaba.
Save the port MER from the tap, then open an RTM. It affects the whole node.|Guarda el MER del puerto desde el tap y abre un RTM. Afecta a todo el nodo.
The tap port is tight. Nothing looks wrong.|El puerto del tap está apretado. Nada se ve mal.
The ground block is bonded and the connectors are on.|El ground block tiene bonding y los conectores están puestos.
`A ${c.ways}-way splitter. Every unused port is capped.`|`Un splitter de ${c.ways} vías. Los puertos sin usar están terminados.`
The leg that feeds the modem.|La pata que alimenta el módem.
One cable at the wall plate, one gateway.|Un cable en la placa de pared y un gateway.
The lockbox was locked, and the unused ports are terminated.|El lockbox estaba cerrado con llave y los puertos sin usar están terminados.
This line is tagged 204, the unit you’re in.|Esta línea tiene la etiqueta 204, la unidad donde estás.
`Two cables behind the plate, on a ${c.ways}-way splitter. One is the drop, the other jumps to the bedroom. The TV plugs in here.`|`Dos cables detrás de la placa, en un splitter de ${c.ways} vías. Uno es el drop y el otro es el jump al cuarto. La TV se conecta aquí.`
This is where the jump to the bedroom starts.|Aquí empieza el jump al cuarto.
One cable at the bedroom plate, one gateway.|Un cable en la placa del cuarto y un gateway.
'no signal'|'sin señal'
${x.ok?'Pass':'Fail'}|${x.ok?'Pasa':'Falla'}
`Call ${Math.min(SET.exam,RUN.done.length+(S.done?0:1))} of ${SET.exam}`|`Llamada ${Math.min(SET.exam,RUN.done.length+(S.done?0:1))} de ${SET.exam}`
`Solved ${Math.min(RUN.ok,SET.need)} of ${SET.need}`|`Resueltas: ${Math.min(RUN.ok,SET.need)} de ${SET.need}`
Average 80 or better to pass.|Promedio de 80 o más para pasar.
Score 80 or better on a call to solve it.|Saca 80 o más en una llamada para resolverla.
' Scores so far: '|' Puntajes hasta ahora: '
'Mixed'|'Mixto'
'Houses'|'Casas'
'Apartments'|'Apartamentos'
Solved: ${got('h')} of ${tot('h').length} houses, ${got('m')} of ${tot('m').length} apartments|Resueltas: ${got('h')} de ${tot('h').length} casas, ${got('m')} de ${tot('m').length} apartamentos
Trouble call ${S.num} ·|Llamada ${S.num} ·
'Apartment 204 · '+S.c.in1+' ft drop from the lockbox · modem in the bedroom':'House · '+S.c.drop+' ft drop'|'Apartamento 204 · drop de '+S.c.in1+' pies desde el lockbox · módem en el cuarto':'Casa · drop de '+S.c.drop+' pies'
'Rescans after the fix':'Your tests'|'Escaneos después del arreglo':'Tus pruebas'
>Fails: ${|>Falla: ${
Signal passes|La señal pasa
Ingress from past this point|Ingress más allá de este punto
Job closed. Hook up anywhere to look around.|Trabajo cerrado. Conéctate donde quieras para mirar.
Your old scans don’t count anymore. Hook up again to prove the fix.|Tus escaneos de antes ya no cuentan. Conéctate otra vez para demostrar el arreglo.
No tests yet. Pick a numbered spot on the picture to hook up your meter.|Todavía no hay pruebas. Elige un punto numerado en el dibujo para conectar tu medidor.
Calls closed: ${rec.n}. Average score: ${Math.round(rec.sum/rec.n)}. Best: ${rec.best}.|Llamadas cerradas: ${rec.n}. Puntaje promedio: ${Math.round(rec.sum/rec.n)}. Mejor: ${rec.best}.
3 hook-ups or fewer earns full marks for speed.|Con 3 conexiones o menos te llevas todos los puntos de rapidez.
textContent='Your meter'|textContent='Tu medidor'
Not connected. |Sin conectar. 
Hook up again to see what it looked like.|Conéctate otra vez para ver cómo se veía.
The repair is done. Is the line clean now?|La reparación está hecha. ¿Ya está limpia la línea?
Hook up at the spot you’d test first.|Conéctate en el punto que probarías primero.
'Meter at: '|'Medidor en: '
What you see:|Lo que ves:
Hook the other legs back up|Volver a conectar las otras patas
Unhook and cap the other legs|Desconectar y terminar las otras patas
Only the modem’s leg is connected now.|Ahora solo está conectada la pata del módem.
Doesn’t count as a hook-up. Watch what the ingress does.|No cuenta como conexión. Mira qué hace el ingress.
The other legs are still unhooked and capped.|Las otras patas siguen desconectadas y terminadas.
Signal arriving here|Señal que llega aquí
Channel scan at: |Escaneo de canales en: 
Bars: level, dBmV (left)|Barras: nivel, dBmV (izquierda)
Dots: MER, dB (right)|Puntos: MER, dB (derecha)
Red lines: PHT fail lines|Líneas rojas: límites de falla del PHT
Ingress, looking toward the modem|Ingress, mirando hacia el módem
aria-label="Ingress scan"|aria-label="Ingress scan (escaneo)"
Nothing past the outlet but the modem, so there’s nothing to scan from here.|Después de la salida solo está el módem, así que desde aquí no hay nada que escanear.
`Peak ${mx.toFixed(0)} dBmV. Fails: something past this point is letting noise in.`|`Pico ${mx.toFixed(0)} dBmV. Falla: algo más allá de este punto deja entrar ruido.`
`Peak ${mx.toFixed(0)} dBmV. Past −40, so look closer.`|`Pico ${mx.toFixed(0)} dBmV. Pasa de −40, así que mira con más cuidado.`
Flat at the floor. No ingress is reaching the meter from past this point.|Plano en el piso. No llega ingress al medidor desde más allá de este punto.
'Open the RTM'|'Abrir el RTM'
'Fix it'|'Arreglarlo'
'Close the job'|'Cerrar el trabajo'
<h2>Fixed: ${|<h2>Arreglado: ${
<p>What now?</p>|<p>¿Y ahora?</p>
id="end">Close the job<|id="end">Cerrar el trabajo<
Found something else? Where is it?|¿Encontraste algo más? ¿Dónde está?
<h2>Make the call</h2><h3>Where is the problem?</h3>|<h2>Toma la decisión</h2><h3>¿Dónde está el problema?</h3>
<h3>What is it?</h3>|<h3>¿Qué es?</h3>
Test at least one spot first.|Primero prueba al menos un punto.
'Prove the RF is good at the outlet'|'Demuestra que el RF está bien en la salida'
'Test straight off the tap port'|'Prueba directo en el puerto del tap'
`Test both sides: ${ptn(pa).toLowerCase()} and ${ptn(pb).toLowerCase()}`|`Prueba los dos lados: ${ptn(pa).toLowerCase()} y ${ptn(pb).toLowerCase()}`
'Right spot'|'Lugar correcto'
'Right cause'|'Causa correcta'
'Proof. '|'Prueba. '
`Speed. You used ${n} hook-up${n>1?'s':''}, target 3`|`Rapidez. Usaste ${n} ${n>1?'conexiones':'conexión'}, la meta es 3`
'Rescan after the fix'|'Escaneo después del arreglo'
'Second problem found and fixed'|'Segundo problema encontrado y arreglado'
'Replaced something that wasn’t bad'|'Cambiaste algo que no estaba malo'
Wrong spot. This one comes back.|Lugar equivocado. Esta regresa.
Right spot, wrong cause.|Lugar correcto, causa equivocada.
Half fixed. This one comes back.|Arreglado a medias. Esta regresa.
Good fix, but there was nothing else wrong.|Buen arreglo, pero no había nada más malo.
You caught both. That’s a job that stays closed.|Encontraste los dos. Este trabajo se queda cerrado.
Right call, but you didn’t prove the fix.|Decisión correcta, pero no demostraste el arreglo.
Right call, first time.|Decisión correcta a la primera.
<b>There was no RF problem.</b> Every reading passes all the way to the outlet.|<b>No había problema de RF.</b> Todas las lecturas pasan hasta la salida.
Why there were two|Por qué había dos
Remember this one|Recuerda esta
You passed the skills test.|Pasaste el examen práctico.
Checkpoint passed.|Prueba práctica superada.
'Not yet.'|'Todavía no.'
`Average ${RUN.avg} over ${SET.exam} calls.`|`Promedio de ${RUN.avg} en ${SET.exam} llamadas.`
You can go on, or keep practicing.|Puedes seguir, o practicar más.
You need an average of 80. Review the notes below and take it again.|Necesitas un promedio de 80. Repasa las notas de abajo y hazlo otra vez.
>Case: ${|>Caso: ${
Why it looked like that|Por qué se veía así
<b>The fix:</b>|<b>El arreglo:</b>
<h3>What to do next</h3><p>The signal is clean, so new fittings won’t help. Run a wired speed test at the gateway, then look at Wi-Fi: gateway placement, distance, bands and the device itself.</p>|<h3>Qué hacer ahora</h3><p>La señal está limpia, así que unos conectores nuevos no ayudan. Haz una prueba de velocidad por cable en el gateway y luego revisa el Wi-Fi: dónde está el gateway, la distancia, las bandas y el equipo.</p>
'Take it again'|'Hacerlo otra vez'
'Another call'|'Otra llamada'
'Next call'|'Siguiente llamada'
Same case, new readings|El mismo caso, otras lecturas
How you scored|Tu puntaje
Everything is back to how you found it. Keep testing any spot to see what you missed. It won’t change your score.|Todo volvió a como lo encontraste. Sigue probando cualquier punto para ver qué se te pasó. No cambia tu puntaje.'''
for line in P.split('\n'):
    a, b = line.split('|', 1)
    if a not in s: raise SystemExit('Not found in trouble-call.html: ' + a)
    s = s.replace(a, b)
open(R + 'trouble-call-es.html', 'w', encoding='utf-8').write(s)
print('trouble-call-es.html written')
