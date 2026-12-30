/* Billing help (Dillon, Dec 25, 2026): what each billing code covers and how to bill in FUSE. PUBLIC page: never put prices or pay amounts in here.
   Codes and names come from Homerun's Billing Codes page. Each row: code, group, name EN, what EN, name ES, what ES, flags.
   Flags: t = the matching Tech 360 code, f = only in FUSE, a = meaning not confirmed yet (shows "ask first", left out of the builder). */
{
const FUSE='https://fuse.i-t-g.net/index.php',KEY='billing-help',root=document.documentElement,$=i=>document.getElementById(i),qs=new URLSearchParams(location.search),tools=qs.get('from')==='tools';
let S={};try{S=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){}
let lang=qs.get('l')||S.lang||((navigator.language||'').startsWith('es')?'es':'en'),mode=qs.get('m')||S.mode||'';if(lang!=='es')lang='en';
const C=[
['R.F.1','i','3 Play: TV, internet and phone','Installing all three services on one order.','3 Play: TV, internet y teléfono','Instalar los tres servicios en una orden.'],
['R.J.1','i','2 Play: internet and TV','Installing internet and TV on one order.','2 Play: internet y TV','Instalar internet y TV en una orden.'],
['R.K.1','i','2 Play: TV and internet','The same two services as R.J.1, listed the other way around. Use one or the other, never both.','2 Play: TV e internet','Los mismos dos servicios que R.J.1, en otro orden. Usa uno o el otro, nunca los dos.',{a:1}],
['R.L.1','i','2 Play: phone and internet','Installing phone and internet on one order.','2 Play: teléfono e internet','Instalar teléfono e internet en una orden.'],
['R.M.1','i','TV','Installing TV only.','TV','Instalar solo TV.'],
['R.N.1','i','Internet','Installing internet only. Add the modem you install too (E.C.5).','Internet','Instalar solo internet. Agrega también el módem que instales (E.C.5).'],
['R.O.1','i','Phone','Installing phone only.','Teléfono','Instalar solo teléfono.'],
['R.Q.3','i','Self install plus recovery','A self install that needed a tech to go out and finish it.','Recuperación de autoinstalación','Una autoinstalación que necesitó que un técnico fuera a terminarla.',{a:1}],
['R.Q.4','i','Self install RC','A self install visit.','Autoinstalación RC','Una visita por autoinstalación.',{a:1}],
['R.Q.2','i','Tech recovery','A recovery visit by a tech. Its drops use the .NB codes.','Recuperación por técnico','Una visita de recuperación hecha por un técnico. Sus drops usan los códigos .NB.',{a:1}],
['R.T.8','v','Trouble call','You went out on a trouble call and worked the problem. Modems and boxes you swap aren’t billed.','Llamada de servicio','Fuiste a una llamada de servicio y trabajaste el problema. Los módems y cajas que cambies no se facturan.'],
['R.T.8a','v','Trouble call, customer not home','You drove to a trouble call and nobody was home. Follow the not-home steps first.','Llamada de servicio, cliente ausente','Fuiste a una llamada de servicio y no había nadie. Primero sigue los pasos de cliente ausente.'],
['R.T.6','v','Proactive visit','Sent out to fix a problem before the customer called it in.','Visita proactiva','Te mandaron a arreglar un problema antes de que el cliente llamara.'],
['R.T.7','v','Proactive visit','A second code with the same name as R.T.6. Use one, not both.','Visita proactiva','Un segundo código con el mismo nombre que R.T.6. Usa uno, no los dos.',{a:1}],
['R.T.12','v','Survey, home or business','Checking a home or business before the work gets done.','Inspección, casa o negocio','Revisar una casa o negocio antes de hacer el trabajo.'],
['R.T.17','v','Miscellaneous SRO','A special request order that doesn’t have its own code.','SRO misceláneo','Una orden especial (SRO) que no tiene su propio código.'],
['C.T.17','v','Miscellaneous SRO (C code)','Same name as R.T.17, from the C list.','SRO misceláneo (código C)','Mismo nombre que R.T.17, de la lista C.',{a:1}],
['R.A.1','v','Travel time','The base code for an upgrade. Add a code for each box or modem you install or swap, and for each drop you replace. If nothing was installed or replaced, bill it alone.','Tiempo de viaje','El código base de un upgrade. Agrega un código por cada caja o módem que instales o cambies, y por cada drop que reemplaces. Si no instalaste ni cambiaste nada, va solo.',{j:['Upgrade','Upgrade']}],
['C.A.1','v','Travel time and common tasks','The trip and the basic tasks that go with it, from the C list.','Tiempo de viaje y tareas comunes','El viaje y las tareas básicas que lo acompañan, de la lista C.',{a:1}],
['R.R.1','d','Aerial drop','Running a drop overhead, from the pole or strand to the house.','Drop aéreo','Pasar un drop por el aire, del poste o strand a la casa.'],
['R.R.1.NB','d','Aerial drop on a tech recovery','Only on tech recovery jobs, instead of R.R.1. It isn’t in Tech 360, so add it in FUSE yourself.','Drop aéreo en una recuperación','Solo en trabajos de recuperación por técnico (tech recovery), en lugar de R.R.1. No está en Tech 360, así que agrégalo tú en FUSE.',{f:1}],
['R.R.2','d','Aerial drop, all day (SRO)','An aerial drop done as its own special request order.','Drop aéreo, all day (SRO)','Un drop aéreo hecho como su propia orden especial (SRO).',{a:1}],
['R.R.4','d','Underground drop (OneDrop)','An underground drop that went through the OneDrop request.','Drop subterráneo (OneDrop)','Un drop subterráneo que pasó por la solicitud de OneDrop.'],
['R.R.4.NB','d','Underground drop on a tech recovery (OneDrop)','Only on tech recovery jobs, instead of R.R.4. It isn’t in Tech 360, so add it in FUSE yourself.','Drop subterráneo en una recuperación (OneDrop)','Solo en trabajos de recuperación por técnico (tech recovery), en lugar de R.R.4. No está en Tech 360, así que agrégalo tú en FUSE.',{f:1}],
['R.R.7','d','Replace a drop in conduit','Pulling out the old drop and running a new one through the conduit. Add it in FUSE yourself.','Cambiar un drop en conduit','Sacar el drop viejo y pasar uno nuevo por el conduit. Agrégalo tú en FUSE.',{f:1,a:1}],
['R.R.3','d','MDU drop','A drop in an apartment or condo building.','Drop en MDU','Un drop en un edificio de apartamentos o condominios.'],
['R.R.3.NB','d','MDU drop on a tech recovery','Only on tech recovery jobs, instead of R.R.3.','Drop en MDU en una recuperación','Solo en trabajos de recuperación por técnico (tech recovery), en lugar de R.R.3.'],
['R.R.5','d','Wraparound','Running cable around the outside of the home to reach a room.','Wraparound','Pasar cable por fuera de la casa para llegar a un cuarto.',{t:'F09'}],
['R.R.6','d','Amp','Installing an amplifier.','Amplificador','Instalar un amplificador.',{t:'H09'}],
['R.R.8','d','EPON aerial','An aerial fiber drop on an EPON job.','EPON aéreo','Un drop aéreo de fibra en un trabajo de EPON.'],
['R.T.4','d','Remove an aerial drop, all day','Taking down an aerial drop.','Quitar un drop aéreo, all day','Bajar un drop aéreo.',{a:1}],
['R.S.1','w','Outlet','Installing a new cable outlet.','Toma nueva','Instalar una toma de cable nueva.',{t:'F31'}],
['R.S.2','w','Existing outlet','Using or fixing an outlet that was already there.','Toma existente','Usar o arreglar una toma que ya estaba.'],
['C.S.2','w','Existing outlet (C code)','Same name as R.S.2, from the C list.','Toma existente (código C)','Mismo nombre que R.S.2, de la lista C.',{a:1}],
['R.S.3','w','Wall fish','Fishing cable down inside a wall. The outlet is already included, so don’t add R.S.1 for the same one.','Wall fish','Pasar cable por dentro de la pared. La toma ya está incluida, así que no agregues R.S.1 por la misma.'],
['R.T.16','w','MDU rewire','Rewiring a unit in an apartment or condo building.','Recableado en MDU','Recablear una unidad en un edificio de apartamentos o condominios.'],
['R.T.1','w','Wi-Fi ready','Getting the home ready for Wi-Fi.','Wi-Fi ready','Dejar la casa lista para Wi-Fi.',{a:1}],
['R.T.2','w','Make hot, all day','Making a line live.','Make hot, all day','Activar una línea.',{a:1}],
['R.T.5','w','POE filter, all day','Installing the point-of-entry (MoCA) filter.','Filtro POE, all day','Instalar el filtro del punto de entrada (MoCA).',{a:1}],
['E.C.5','e','Modem','Installing the modem or gateway. Not on trouble calls.','Módem','Instalar el módem o gateway. No en llamadas de servicio.'],
['E.B.5','e','Wired box','A TV box connected with coax. One for each box. Not on trouble calls.','Caja con cable','Una caja de TV conectada con coax. Uno por cada caja. No en llamadas de servicio.'],
['E.B.6','e','Wireless box','A TV box that runs on Wi-Fi. One for each box. Not on trouble calls.','Caja inalámbrica','Una caja de TV que usa Wi-Fi. Uno por cada caja. No en llamadas de servicio.'],
['E.A.1','e','Legacy box','An older TV box, like a DTA. One for each box. Not on trouble calls.','Caja legacy','Una caja de TV vieja, como un DTA. Uno por cada caja. No en llamadas de servicio.'],
['E.B.1','e','CDV / HSD equipment','Phone (CDV) or internet (HSD) equipment at the home.','Equipo CDV / HSD','Equipo de teléfono (CDV) o internet (HSD) en la casa.',{a:1}],
['E.B.2','e','eMTA','A modem with phone ports built in.','eMTA','Un módem con puertos de teléfono.',{a:1}],
['E.F.5','e','X1 wire platform devices','X1 equipment on a wired connection.','Equipos X1 con cable','Equipo X1 con conexión por cable.',{a:1}],
['R.T.29','e','EPON, single home, 2 boxes','An EPON job at a single-family home with two boxes.','EPON, casa individual, 2 cajas','Un trabajo de EPON en una casa individual con dos cajas.',{a:1}],
['D.A.1','h','Door or window sensor','One for each sensor.','Sensor de puerta o ventana','Uno por cada sensor.'],
['D.A.2','h','Key fob','One for each key fob.','Control de llavero','Uno por cada control.'],
['D.A.3','h','Light or appliance module','One for each module.','Módulo de luz o aparato','Uno por cada módulo.'],
['D.A.4','h','Motion sensor','One for each sensor.','Sensor de movimiento','Uno por cada sensor.'],
['D.A.6','h','Remote siren','One for each siren.','Sirena remota','Uno por cada sirena.'],
['D.B.2','h','Wireless keypad','One for each keypad.','Teclado inalámbrico','Uno por cada teclado.'],
['D.B.3','h','Smoke detector','One for each detector.','Detector de humo','Uno por cada detector.'],
['D.B.4','h','Zone expander','Lets the system take more sensors.','Expansor de zonas','Permite agregar más sensores al sistema.'],
['D.C.1','h','Indoor camera','One for each camera.','Cámara interior','Uno por cada cámara.'],
['D.C.2','h','Targeted motion detector','One for each detector.','Detector de movimiento dirigido','Uno por cada detector.']];
/* the "Most common" filter, in this order. Claude's pick (Dec 26), not counted from real jobs yet: check it against "Most billed codes" in Homerun, Billing Check */
const TOP=['R.T.8','R.N.1','R.J.1','R.M.1','R.Q.2','E.C.5','E.B.6','E.B.5','R.R.1','R.R.4','R.S.1','R.S.3'];
const by=c=>C.find(x=>x[0]===c),nm=x=>x[lang==='es'?4:2],ds=x=>x[lang==='es'?5:3],jn=x=>x[6]&&x[6].j?x[6].j[lang==='es'?1:0]:nm(x);
const JOB=['R.N.1','R.M.1','R.O.1','R.J.1','R.L.1','R.F.1','R.A.1','R.T.8','R.T.8a','R.Q.2','R.T.6','R.T.12','R.T.17'],EX={d:['R.R.1','R.R.4','R.R.3','R.R.5','R.R.6'],w:['R.S.1','R.S.2','R.S.3','R.T.16'],e:['E.C.5','E.B.5','E.B.6','E.A.1']};
/* heights of fuse/1.webp to 7.webp at 548 wide */
const PH=[562,455,440,475,515,422,231];
const T={en:{t:'Billing help',h:'If you did it, bill it',s:'Close the job with the right codes in Tech 360. Then go into FUSE and bill the same work. If it isn’t billed, you don’t get paid for it.',open:'Open FUSE',build:'Which codes do I need?',backT:'All tools',
 J:[['two','Tech 360 and FUSE'],['fuse','Steps in FUSE'],['build','Find your codes'],['codes','Every code'],['miss','Common mistakes']],
 two:'One job, two places',twoS:'Doing one doesn’t do the other. A job is finished when both are right.',
 a:['While you’re still at the job','Tech 360','Close the job with the codes that match what you did. This tells Comcast what happened at the home.','Close it wrong and the job can come back to you, or not match your billing.'],
 b:['After the job, or at the end of the day','FUSE','Go into each job and make sure every code for the work is there. This tells ITG what you did, and your pay comes from it.','A code you leave out is work you did for free.'],
 why:'<b>Do it the same day.</b> You still remember the second outlet and the third box. A week later, you won’t.',
 fuse:'What to do in FUSE',fuseS:'After each job is best. If the day gets away from you, do every job before you call it a night.',
 /* the real screens (Dillon's pictures and video, Dec 30): title, text, picture number, what the picture shows */
 st:[['Sign in to FUSE','Use your FUSE username and password. Forgot it? Tap Forgot Password. Still stuck? Tap Need Support at the top of the page.','<b>See a screen like this one?</b> That’s the desktop version. Tap the cell phone at the top.','FUSE desktop page with a box around the cell phone icon at the top'],
 ['Tap Work Orders','Your jobs are in there.','','FUSE mobile menu with a box around Work Orders'],
 ['Tap the job','Most of the ones you finished say Complete. Match the job number to your route in Tech 360. If yours doesn’t say Complete yet, open it anyway and fix it in the next step.','','List of work orders with a box around the word Complete'],
 ['Check the Order Status','Scroll down to Completion Data. Order Status has to say <b>Complete</b>. Most already do. If yours doesn’t, change it here.','','Order Status set to Complete'],
 ['Go down to Billing and add your first code','Tap Select under Line Item and pick the code, or type it in Search. Then type the quantity. Start with the main code: the install type or the trouble call. It should match what the job turned into, not only what was scheduled.','','Billing section with the list of codes open'],
 ['Tap ADD Row for each code after that','Drops, outlets, wall fishes, boxes, the modem. Each one has its own code and quantity: three wireless boxes means three, not one. Wrong row? Tap DELETE.','','Three billing codes with a box around ADD Row'],
 ['Tap Complete Work Order','It’s the button at the very bottom. Then go back to Work Orders and do the next job.','','Bottom of the page with a box around Complete Work Order']],
 vid:'Watch it: adding three codes',vidS:'No sound. About 20 seconds.',big:'Make it bigger',shut:'Close',
 day:'End of the day',dayL:['Every job is closed in Tech 360','Every job on my route is in FUSE','Each job has its main code','Drops, outlets and wall fishes are added','Boxes and modems have the right count','Tech recovery drops use the .NB code'],dayD:'That’s everything. You’re billed for today.',
 build:'Which codes do I need?',buildS:'Tap what you did. You get the codes to look for in FUSE.',q1:'What was the job?',q:{d:'Drop work',w:'Outlets and wiring',e:'Equipment you installed'},out:'Your codes',empty:'Pick the job on the left and your codes show up here.',copy:'Copy',copied:'Copied',clear:'Start over',dup:'If FUSE already has a code on the job, don’t add it twice.',fish:'A wall fish already includes its outlet. Only add outlets you installed besides that one.',neq:'Modems and boxes aren’t billed on trouble calls.',nb:'On a tech recovery, the drop uses its .NB code instead of the regular one. Add it in FUSE yourself.',fo:'FUSE only',less:'One less',more:'One more',
 codes:'Every code and what it covers',codesS:'Billing codes are also called SKUs. This list has no prices.',ph:'Search: outlet, drop, R.S.1…',all:'All',top:'Most common',G:{i:'Installs',v:'Trouble calls and visits',d:'Drops',w:'Outlets and wiring',e:'Boxes and modems',h:'Home security'},tg:c=>'Tech 360 code '+c,ask:'Ask your supervisor before using it',none:'No code matches that. Try another word, or ask your supervisor.',print:'Print the list',
 miss:'Mistakes that cost you',ms:[['Only closing it in Tech 360','It feels finished, but FUSE still needs to be checked. Do both.'],['Billing the install and nothing else','The drop, the outlet and each box have their own codes.'],['Wrong quantity','Two outlets billed as one is one you didn’t get paid for.'],['Regular drop code on a tech recovery','Those jobs use the .NB code instead. It isn’t in Tech 360, so if you don’t add it, nobody will.'],['Waiting until the end of the week','You forget details, and fixing it gets harder.'],['Billing work you didn’t do','Never. Your photos and notes have to back up every code.']],
 fine:'Not sure about a code? Ask your supervisor before you bill it. Codes can change, so FUSE has the final word.'},
es:{t:'Ayuda de billing',h:'Si lo hiciste, cóbralo',s:'Cierra el trabajo con los códigos correctos en Tech 360. Después entra a FUSE y factura ese mismo trabajo. Si no está facturado, no te lo pagan.',open:'Abrir FUSE',build:'¿Qué códigos necesito?',backT:'Todas las herramientas',
 J:[['two','Tech 360 y FUSE'],['fuse','Pasos en FUSE'],['build','Busca tus códigos'],['codes','Todos los códigos'],['miss','Errores comunes']],
 two:'Un trabajo, dos lugares',twoS:'Hacer uno no hace el otro. El trabajo está terminado cuando los dos están bien.',
 a:['Mientras sigues en el trabajo','Tech 360','Cierra el trabajo con los códigos de lo que hiciste. Esto le dice a Comcast qué pasó en la casa.','Si lo cierras mal, el trabajo te puede regresar o no coincidir con tu facturación.'],
 b:['Después del trabajo, o al final del día','FUSE','Entra a cada trabajo y revisa que esté cada código de lo que hiciste. Esto le dice a ITG qué hiciste, y de ahí sale tu pago.','Un código que dejas fuera es trabajo que hiciste gratis.'],
 why:'<b>Hazlo el mismo día.</b> Todavía te acuerdas de la segunda toma y de la tercera caja. En una semana, ya no.',
 fuse:'Qué hacer en FUSE',fuseS:'Lo mejor es después de cada trabajo. Si se te complica el día, haz todos antes de terminar la noche.',
 st:[['Entra a FUSE','Usa tu usuario y contraseña de FUSE. ¿La olvidaste? Toca Forgot Password. ¿Sigues sin poder? Toca Need Support arriba en la página.','<b>¿Te sale una pantalla como esta?</b> Es la versión de computadora. Toca el celular que está arriba.','Página de FUSE para computadora con un cuadro en el icono del celular'],
 ['Toca Work Orders','Ahí están tus trabajos.','','Menú móvil de FUSE con un cuadro en Work Orders'],
 ['Toca el trabajo','Casi todos los que terminaste dicen Complete. Compara el número de trabajo con tu ruta en Tech 360. Si el tuyo todavía no dice Complete, ábrelo igual y arréglalo en el próximo paso.','','Lista de trabajos con un cuadro en la palabra Complete'],
 ['Revisa el Order Status','Baja hasta Completion Data. Order Status tiene que decir <b>Complete</b>. Casi todos ya lo dicen. Si el tuyo no, cámbialo ahí.','','Order Status en Complete'],
 ['Baja a Billing y agrega tu primer código','Toca Select debajo de Line Item y escoge el código, o escríbelo en Search. Después escribe la cantidad (Quantity). Empieza con el código principal: el tipo de instalación o la llamada de servicio. Debe ser lo que el trabajo terminó siendo, no solo lo que estaba programado.','','Sección Billing con la lista de códigos abierta'],
 ['Toca ADD Row para cada código que sigue','Drops, tomas, wall fish, cajas, el módem. Cada uno tiene su propio código y cantidad: tres cajas inalámbricas son tres, no una. ¿Fila equivocada? Toca DELETE.','','Tres códigos con un cuadro en ADD Row'],
 ['Toca Complete Work Order','Es el botón al final de la página. Después vuelve a Work Orders y haz el próximo trabajo.','','Final de la página con un cuadro en Complete Work Order']],
 vid:'Míralo: agregando tres códigos',vidS:'Sin sonido. Unos 20 segundos.',big:'Ver más grande',shut:'Cerrar',
 day:'Final del día',dayL:['Todos los trabajos están cerrados en Tech 360','Todos los trabajos de mi ruta están en FUSE','Cada trabajo tiene su código principal','Agregué drops, tomas y wall fish','Las cajas y módems tienen la cantidad correcta','Los drops de recuperación usan el código .NB'],dayD:'Eso es todo. Ya facturaste el día de hoy.',
 build:'¿Qué códigos necesito?',buildS:'Toca lo que hiciste. Te salen los códigos que debes buscar en FUSE.',q1:'¿Qué trabajo era?',q:{d:'Trabajo de drop',w:'Tomas y cableado',e:'Equipo que instalaste'},out:'Tus códigos',empty:'Escoge el trabajo y tus códigos salen aquí.',copy:'Copiar',copied:'Copiado',clear:'Empezar de nuevo',dup:'Si FUSE ya tiene un código en el trabajo, no lo agregues dos veces.',fish:'El wall fish ya incluye su toma. Agrega solo las tomas que instalaste aparte de esa.',neq:'Los módems y cajas no se facturan en llamadas de servicio.',nb:'En una recuperación, el drop usa su código .NB en lugar del normal. Agrégalo tú en FUSE.',fo:'Solo FUSE',less:'Uno menos',more:'Uno más',
 codes:'Todos los códigos y qué cubren',codesS:'A los códigos también les dicen SKUs. Esta lista no tiene precios.',ph:'Busca: toma, drop, R.S.1…',all:'Todos',top:'Más comunes',G:{i:'Instalaciones',v:'Llamadas de servicio y visitas',d:'Drops',w:'Tomas y cableado',e:'Cajas y módems',h:'Seguridad del hogar'},tg:c=>'Código de Tech 360: '+c,ask:'Pregúntale a tu supervisor antes de usarlo',none:'Ningún código coincide. Prueba otra palabra o pregúntale a tu supervisor.',print:'Imprimir la lista',
 miss:'Errores que te cuestan',ms:[['Cerrarlo solo en Tech 360','Parece terminado, pero todavía falta revisar FUSE. Haz los dos.'],['Facturar la instalación y nada más','El drop, la toma y cada caja tienen su propio código.'],['Cantidad incorrecta','Dos tomas facturadas como una es una que no te pagaron.'],['Código de drop normal en una recuperación','Esos trabajos usan el código .NB. No está en Tech 360, así que si no lo agregas tú, nadie lo hará.'],['Esperar al final de la semana','Se te olvidan los detalles y es más difícil arreglarlo.'],['Facturar trabajo que no hiciste','Nunca. Tus fotos y notas tienen que respaldar cada código.']],
 fine:'¿No estás seguro de un código? Pregúntale a tu supervisor antes de facturarlo. Los códigos pueden cambiar, así que FUSE tiene la última palabra.'}};
let job='',n={},grp='',q='';
const day=new Date().toDateString();if(S.day!==day)S={...S,day,dc:[]};
const keep=()=>{try{localStorage.setItem(KEY,JSON.stringify({lang,mode,day:S.day,dc:S.dc}))}catch(e){}},ic=p=>'<svg class="i" viewBox="0 0 24 24" aria-hidden="true">'+p+'</svg>',OUT=ic('<path d="M8 16L17 7M9 7h8v8"/>'),flat=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
/* a tech recovery takes the .NB drop code in place of the regular one (Dillon, Dec 25) */
const NB={'R.R.1':'R.R.1.NB','R.R.4':'R.R.4.NB','R.R.3':'R.R.3.NB'},swap=c=>job==='R.Q.2'&&NB[c]||c;
/* modems and boxes aren't billed on trouble calls (Dillon, Dec 25) */
const noEq=()=>job==='R.T.8'||job==='R.T.8a';
const picks=()=>[...(job?[[job,1]]:[]),...Object.values(EX).flat().filter(c=>n[c]&&!(noEq()&&EX.e.includes(c))).map(c=>[swap(c),n[c]])];
const li=([c,k])=>`<li><b>${c}</b><span>${nm(by(c))}</span><em>${k>1?'×'+k:''}</em></li>`;
function drawOut(){const X=T[lang],p=picks(),o=$('obar');$('ex-e').hidden=noEq();$('neq').hidden=!noEq();o.hidden=!p.length;o.innerHTML=`<span>${p.map(([c,k])=>c+(k>1?' ×'+k:'')).join(', ')}</span>${ic('<path d="M12 5v14M6 13l6 6 6-6"/>')}`;$('out').innerHTML=`<h4>${X.out}</h4>${p.length?`<ul>${p.map(li).join('')}</ul>${n['R.S.3']&&n['R.S.1']?`<p class="nt">${X.fish}</p>`:''}${p.some(x=>/NB$/.test(x[0]))?`<p class="nt">${X.nb}</p>`:''}<div class="ob"><button type="button" class="p" data-cp>${X.copy}</button><button type="button" data-cl>${X.clear}</button></div><p>${X.dup}</p>`:`<p>${X.empty}</p>`}`}
function drawList(){const X=T[lang],w=flat(q).split(/\s+/).filter(Boolean),hit=x=>(!grp||x[1]===grp)&&w.every(k=>flat([x[0],x[2],x[3],x[4],x[5],(x[6]||{}).t||''].join(' ')).includes(k)||x[0].replace(/\./g,'').toLowerCase().includes(k.replace(/\./g,'')));const row=x=>{const f=x[6]||{};return`<div class="row"><b>${x[0]}</b><div><strong>${nm(x)}</strong><p>${ds(x)}</p>${f.t?`<span class="tg">${X.tg(f.t)}</span>`:''}${f.f?`<span class="tg f">${X.fo}</span>`:''}${f.a?`<span class="tg a">${X.ask}</span>`:''}</div></div>`},group=(t,l)=>l.length?`<div class="g"><h4>${t}</h4>${l.map(row).join('')}</div>`:'';
 const h=grp==='top'?group(X.top,TOP.map(by)):Object.keys(X.G).map(g=>group(X.G[g],C.filter(x=>x[1]===g&&hit(x)))).join('');
 $('lst').innerHTML=h||`<p class="none">${X.none}</p>`}
/* a search always looks through every code */
const setG=g=>{grp=g;document.querySelectorAll('[data-g]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.g===grp));drawList()};
const drawDay=()=>{$('dd').hidden=S.dc.length<T[lang].dayL.length};
function paint(){const X=T[lang];root.lang=lang;$('ttl').textContent=document.title=X.t;document.querySelectorAll('[data-l]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===lang));
 const bk=$('back');bk.hidden=!tools;bk.href=lang==='es'?'../training-es.html?tools':'../training.html?tools&lang=en';bk.title=X.backT;bk.setAttribute('aria-label',X.backT);
 const sec=(id,h,s,b)=>`<section class="s" id="${id}"><h3>${h}</h3>${s?`<p>${s}</p>`:''}${b}</section>`,box=a=>`<div class="bx"><small>${a[0]}</small><h4>${a[1]}</h4><p>${a[2]}</p><p><b>${a[3]}</b></p></div>`,
 step=c=>`<div><span>${nm(by(c))}</span><span class="st" style="margin:0"><button type="button" data-n="${c}" data-d="-1" aria-label="${X.less}: ${nm(by(c))}">−</button><b id="n-${c}" class="${n[c]?'':'z'}">${n[c]||0}</b><button type="button" data-n="${c}" data-d="1" aria-label="${X.more}: ${nm(by(c))}">+</button></span></div>`;
 $('app').innerHTML=`<div class="hero"><h2>${X.h}</h2><p>${X.s}</p><div class="cta"><a class="p" href="${FUSE}" target="_blank" rel="noopener">${X.open} ${OUT}</a><a href="#build">${X.build}</a></div></div><nav class="jump">${X.J.map(j=>`<a href="#${j[0]}">${j[1]}</a>`).join('')}</nav>`
 +sec('two',X.two,X.twoS,`<div class="two">${box(X.a)}<i>${ic('<path d="M4 12h16M14 6l6 6-6 6"/>')}</i>${box(X.b)}</div><p class="why">${X.why}</p>`)
 +sec('fuse',X.fuse,X.fuseS,`<ol class="fs">${X.st.map((s,i)=>`<li><span><b>${s[0]}</b><span>${s[1]}${i?'':` <a class="ofuse" href="${FUSE}" target="_blank" rel="noopener">${X.open} ${OUT}</a>`}</span></span><div class="ph">${s[2]?`<p>${s[2]}</p>`:''}<button type="button" data-z="${i+1}" aria-label="${X.big}: ${s[3]}"><img src="fuse/${i+1}.webp" alt="${s[3]}" width="548" height="${PH[i]}" loading="lazy"></button></div></li>`).join('')}</ol><div class="cols"><figure class="clip"><figcaption><b>${X.vid}</b> ${X.vidS}</figcaption><video src="fuse/billing.mp4" poster="fuse/cover.webp" width="548" height="750" controls muted playsinline preload="none"></video></figure><div class="day"><h4>${X.day}</h4>${X.dayL.map((d,i)=>`<label><input type="checkbox" data-c="${i}"${S.dc.includes(i)?' checked':''}><span>${d}</span></label>`).join('')}<p class="dn" id="dd" role="status" hidden>${X.dayD}</p></div></div>`)
 +sec('build',X.build,X.buildS,`<div class="bl"><div><h4 class="q">${X.q1}</h4><div class="ch" role="group">${JOB.map(c=>`<button type="button" data-j="${c}" aria-pressed="${job===c}">${jn(by(c))}</button>`).join('')}</div>${Object.keys(EX).map(g=>`<h4 class="q">${X.q[g]}</h4><div class="ex" id="ex-${g}">${EX[g].map(step).join('')}</div>`).join('')}<p id="neq" class="neq" hidden>${X.neq}</p><a id="obar" href="#out" hidden></a></div><div class="out" id="out" aria-live="polite"></div></div>`)
 +sec('codes',X.codes,X.codesS,`<div class="fl"><input class="inp" id="q" type="search" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${X.ph}" aria-label="${X.ph}"><div class="ch" role="group">${[['',X.all],['top',X.top],...Object.entries(X.G)].map(g=>`<button type="button" data-g="${g[0]}" aria-pressed="${grp===g[0]}">${g[1]}</button>`).join('')}</div></div><button type="button" class="pb" id="pb">${X.print}</button><div class="lst" id="lst"></div>`)
 +sec('miss',X.miss,'',`<div class="ms">${X.ms.map(m=>`<div><b>${m[0]}</b><p>${m[1]}</p></div>`).join('')}</div>`)
 +`<p class="fine">${X.fine}</p>`;$('q').value=q;drawOut();drawList();drawDay()}
$('app').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.j){job=job===d.j?'':d.j;document.querySelectorAll('[data-j]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.j===job));drawOut()}
 else if(d.n){n[d.n]=Math.max(0,Math.min(20,(n[d.n]||0)+ +d.d));const x=$('n-'+d.n);x.textContent=n[d.n];x.className=n[d.n]?'':'z';drawOut()}
 else if('g' in d){if(d.g==='top'){q='';$('q').value=''}setG(d.g)}
 else if('cl' in d){job='';n={};const y=scrollY;paint();scrollTo({top:y,behavior:'instant'})}
 else if('cp' in d){navigator.clipboard.writeText(picks().map(p=>p[0]+(p[1]>1?' x'+p[1]:'')+'  '+nm(by(p[0]))).join('\n')).then(()=>{b.textContent=T[lang].copied;setTimeout(()=>{b.textContent=T[lang].copy},1600)},()=>{})}
 else if(b.id==='pb')print();
 else if(d.z){const g=document.createElement('dialog'),m=b.querySelector('img');g.className='zm';g.innerHTML=`<button type="button">${T[lang].shut}</button><img src="${m.getAttribute('src')}" alt="${m.alt}">`;g.onclick=()=>g.close();g.onclose=()=>g.remove();document.body.appendChild(g);g.showModal()}});
$('app').addEventListener('input',e=>{if(e.target.id==='q'){q=e.target.value;if(q&&grp==='top')setG('');else drawList()}});
$('app').addEventListener('change',e=>{const c=e.target.dataset.c;if(c===undefined)return;S.dc=S.dc.filter(x=>x!==+c);if(e.target.checked)S.dc.push(+c);keep();drawDay()});
const isDark=()=>root.dataset.theme?root.dataset.theme==='dark':matchMedia('(prefers-color-scheme:dark)').matches,mark=()=>root.toggleAttribute('data-dk',isDark());if(mode)root.dataset.theme=mode;mark();matchMedia('(prefers-color-scheme:dark)').addEventListener('change',mark);
$('mode').onclick=()=>{mode=isDark()?'light':'dark';root.dataset.theme=mode;mark();keep()};document.querySelectorAll('.lang [data-l]').forEach(b=>b.onclick=()=>{lang=b.dataset.l;keep();paint()});paint();
if(location.hash&&$(location.hash.slice(1)))$(location.hash.slice(1)).scrollIntoView();
}
