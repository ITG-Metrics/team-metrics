/* The skills test (5.1), the section 3 checkpoint and Skills practice (5.3): trouble-call.html and trouble-call-es.html.
   Every call has its own home (skills-cases.js): where the splitter is, one to four lines, and what's on each one. The picture, the list of spots, the answers
   and the scoring are all built from that. The signal math is in rf-sim.js; view() turns one line of the home into the straight path rf-sim knows. */
{
const ES=(document.documentElement.lang||'').slice(0,2)==='es',L=(a,b)=>ES?b:a,T=p=>Array.isArray(p)?p[ES?1:0]:p,$=i=>document.getElementById(i);
const ROOM={living:['Living room','Sala'],bed:['Bedroom','Cuarto'],bed2:['Guest room','Cuarto de visitas'],office:['Office','Oficina'],kitchen:['Kitchen','Cocina'],den:['Den','Cuarto de TV'],garage:['Garage','Garaje'],closet:['Closet','Clóset']};
const THE={living:['the living room','la sala'],bed:['the bedroom','el cuarto'],bed2:['the guest room','el cuarto de visitas'],office:['the office','la oficina'],kitchen:['the kitchen','la cocina'],den:['the den','el cuarto de TV']};
// g: 1 gateway, 2 TV box on coax, 3 TV box on Wi-Fi, 4 something else on Wi-Fi
const DEV={xb3:['XB3 gateway','Gateway XB3',1],xb6:['XB6 gateway','Gateway XB6',1],xb7:['XB7 gateway','Gateway XB7',1],xb8:['XB8 gateway','Gateway XB8',1],xg1:['XG1 TV box','Caja XG1',2],xg1v4:['XG1 V4 TV box','Caja XG1 V4',2],xg2:['XG2 TV box','Caja XG2',2],xid:['Xid TV box','Caja Xid',2],dta:['DTA','DTA',2],xi6:['Xi6 TV box','Caja Xi6',3],xumo:['Xumo box','Caja Xumo',3],laptop:['Laptop','Laptop',4]};
const STAY=['tap','drop','in','split'];
/* ---------- the home ---------- */
function plan(sc,seed){
 const b=RF.base(seed,sc.k),p=s=>{const x=s.split(':');return{r:x[0],d:x[1],ft:+x[2]||0,g:DEV[x[1]][2]}},legs=sc.legs.map(p),split=!!sc.lay,m=sc.k==='m';
 const H={m,split,lay:sc.lay,ways:split?sc.ways:1,amp:sc.amp,legs,wifi:(sc.wifi||[]).map(p),b,seed,ft:m?(sc.set&&sc.set.in1||b.in1):sc.set&&sc.set.drop||b.drop,run:sc.set&&!m&&sc.set.in1||b.in1};
 H.gw=legs.findIndex(l=>l.g===1);
 H.trunk=m?(split?[0,2]:[0]):(split?[0,1,2]:[0,1]);
 H.spots=H.trunk.concat(...legs.map((l,i)=>split?['p'+i,'o'+i]:['o'+i]));
 return H}
const legOf=s=>typeof s==='string'?+s.slice(1):-1,num=s=>typeof s==='string'?H().trunk.length+1+legOf(s):H().trunk.indexOf(s)+1;
const same=(h,i)=>h.lay==='plate'&&h.legs[i].r==='living'; // the jumper to what sits right at the plate
// one line of the home as the straight path rf-sim measures. Leaks on the other lines come back through the splitter as noise
function view(h,faults,i,iso){
 const at=x=>x.at==='tap'?0:x.at==='drop'?(h.m?2:1):x.at==='in'?2:x.at==='split'?3:4,f=[];
 if(!h.split&&h.m)i=0;
 faults.forEach(x=>{
  if(typeof x.at==='number'){if(x.at===i)f.push({t:x.t,at:4});else if(h.split&&!(iso&&x.at!==h.gw)){const s=RF.F[x.t].src||RF.F[x.t].ing;if(s>-35&&!faults.some(y=>y.at==='split'&&y.ports&&y.ports.includes(x.at)))f.push(s>-25?{t:'branch',at:3}:{t:'hiss',at:3,src:s})}}
  else if(x.t==='open'&&iso)return;
  else if(x.at==='split'){if(!x.ports||x.ports.includes(i))f.push({t:x.t,at:3})}
  else f.push({t:x.t,at:at(x)})});
 const b=h.b,l=h.legs[i];
 return{kind:h.m?'m':undefined,seed:h.seed+(i+1)*7,tap:b.tap,t0:b.t0,drop:h.m?3:h.ft,in1:h.m?h.ft:h.split?h.run:0,ways:h.ways,in2:h.m&&!h.split?0:l.ft,faults:f}}
// where the meter is: [the path, the place on it]
function put(h,faults,s,iso){const i=legOf(s);if(i<0){const v=view(h,faults,Math.max(0,h.gw),iso);v.seed=h.seed;return[v,s]}return[view(h,faults,i,iso),s[0]==='p'?3:4]}
const live=()=>S.c.filter(x=>!S.fixed.includes(x));
function mark(s){const[v,k]=put(H(),live(),s,S.iso),m=RF.meas(v,k),dark=v.faults.some(x=>x.at<=k&&/^(cut|unhooked|wrongline)$/.test(x.t)); // dark: nothing reaches this spot, so there are no numbers to read
 const b=dark?RF.chk(m).map(x=>({id:x.id,n:x.n,v:'–',s:'',ok:false})):RF.chk(m);return{v,k,m,b,dark,bad:dark?[{id:'none',n:L('No signal','Sin señal')}]:b.filter(x=>!x.ok),noise:k<4&&m.ing>-40}}
/* ---------- words ---------- */
const nm=s=>al(nm0(s)),nm0=s=>{const h=H(),i=legOf(s);if(i<0)return s===0?L('Tap port','Puerto del tap'):s===1?'Ground block':h.lay==='plate'?L('Central plate, splitter input','Placa central, entrada del splitter'):h.amp?L('Amp input','Entrada del amplificador'):L('Splitter input','Entrada del splitter');
 const r=T(THE[h.legs[i].r]);if(s[0]==='p')return h.amp?L('Amp port to ','Puerto del amplificador a ')+r:L('Splitter port to ','Puerto del splitter a ')+r;return same(h,i)?L('TV stand in ','Mueble de la TV en ')+r:L('Outlet in ','Salida en ')+r};
const low=s=>/^TV/.test(s)?s:s[0].toLowerCase()+s.slice(1);
const al=s=>s.replace(/\b(a|de) el /g,(m,p)=>p==='a'?'al ':'del ');
function answers(h){const a=[['tap',L('Plant: open an RTM','Planta: abre un RTM')],['drop',L('The drop or its fittings','El drop o sus conectores')]];
 if(!h.m&&h.split)a.push(['in',L('Ground block to the splitter','Del ground block al splitter')]);
 if(h.split)a.push(['split',h.amp?L('The amp itself','El amplificador'):L('The splitter itself','El splitter')]);
 if(h.split||!h.m)h.legs.forEach((l,i)=>a.push([i,h.split?(same(h,i)?L('The jumper in ','El jumper de '):h.m?L('In-wall line to ','Línea en la pared a '):L('Line to ','Línea a '))+T(THE[l.r]):L('Ground block to the outlet','Del ground block a la salida')]));
 return a.concat([['none',L('Not RF: check Wi-Fi or the device','No es RF: revisa el Wi-Fi o el equipo')]]).map(x=>[x[0],al(x[1])])}
const causes=w=>w==='tap'?['suck','low','noise']:w==='drop'?(H().m?['loose','wrongline','water','kink','cut','rg59']:['loose','water','kink','chew']):w==='in'?['loose','water','kink','rg59','filter']:w==='split'?['oldsplit','deadleg','cascade','open'].concat(H().amp?['ampoff']:[]):w==='none'||w==null?[]:['loose','barrel','kink','rg59','cut','unhooked','addsplit'];
// one line under each cause: what it looks like, so two that fail the same way can be told apart (Dillon, Dec 25)
const SIGN={loose:L('Low channels drop, TX climbs and noise gets in','Bajan los canales bajos, sube el TX y entra ruido'),water:L('The top of the scan falls off a cliff','La parte alta del escaneo se desploma'),kink:L('Waves on the scan, Flux in the red','Ondas en el escaneo, Flux en rojo'),chew:L('Noise gets in, and the cable itself is torn','Entra ruido y el cable mismo está roto'),
 oldsplit:L('Fine up to 900 MHz, then gone','Bien hasta 900 MHz y luego nada'),deadleg:L('One port far lower than the others','Un puerto mucho más bajo que los otros'),cascade:L('Every port low by the same amount','Todos los puertos bajos por igual'),open:L('Levels are fine, but noise gets in here','Niveles bien, pero aquí entra ruido'),ampoff:L('TV ports dead, the modem port still works','Puertos de TV muertos, el del módem funciona'),
 rg59:L('The scan tilts downhill, and the cable is thin','El escaneo se inclina y el cable es delgado'),filter:L('Downstream is perfect, TX is at the limit','Bajada perfecta, TX al límite'),barrel:L('Low channels fine, high ones weak, no noise','Canales bajos bien, los altos débiles, sin ruido'),unhooked:L('No signal at the outlet, and its port at the splitter is empty','Sin señal en la salida, y su puerto en el splitter está vacío'),cut:L('No signal past the break, but the line is connected','Sin señal después del corte, pero la línea está conectada'),addsplit:L('Every channel on this line is low by the same amount','Todos los canales de esta línea bajan por igual'),
 wrongline:L('No signal, and the tag is another unit’s','Sin señal, y la etiqueta es de otra unidad'),suck:L('A deep notch in the scan at the tap','Un hueco profundo en el escaneo del tap'),low:L('Every channel is low at the tap','Todos los canales bajos en el tap'),noise:L('Port MER and modem MER are both low','MER del puerto y del módem, los dos bajos')};
const RTM=L('Rule out your own fitting and jumper at the tap, save the scans, then open an RTM.','Descarta tu propio conector y jumper en el tap, guarda los escaneos y abre un RTM.'),
 BLD=L('Try new fittings at both ends first. If the line itself is bad, it has to be replaced. In a building, call your sup before you start that.','Primero prueba con conectores nuevos en los dos extremos. Si la línea está mala, hay que cambiarla. En un edificio, llama a tu supervisor antes de empezar.');
const FIX={loose:L('Cut back and make new fittings at both ends, then tighten them.','Corta y haz conectores nuevos en los dos extremos, y apriétalos.'),water:L('Replace the cable. Water doesn’t dry out, and new ends won’t save it.','Cambia el cable. El agua no se seca y los conectores nuevos no lo salvan.'),kink:L('Replace the damaged cable. A crushed spot can’t be straightened.','Cambia el cable dañado. Un punto aplastado no se puede enderezar.'),chew:L('Replace the drop.','Cambia el drop.'),
 oldsplit:L('Swap in a splitter rated past 1 GHz.','Pon un splitter que pase de 1 GHz.'),deadleg:L('Replace the splitter and terminate any unused port.','Cambia el splitter y termina los puertos sin usar.'),cascade:L('Take out the extra splitters and use one with only the ports the house needs.','Quita los splitters de más y usa uno solo con los puertos que la casa necesita.'),open:L('Terminate the port, or use a smaller splitter if nobody needs it.','Termina el puerto, o usa un splitter más pequeño si nadie lo necesita.'),ampoff:L('Take the old amp out and put in a splitter with the right number of ports. Then check the levels.','Quita el amplificador viejo y pon un splitter con los puertos necesarios. Luego revisa los niveles.'),
 rg59:L('Replace the run with RG6 and take the shortest path.','Cambia el tramo por RG6 y usa la ruta más corta.'),filter:L('Take the old filter out and connect the line with a barrel. Leave the POE filter where it belongs.','Quita el filtro viejo y une la línea con un barrel. Deja el filtro POE en su lugar.'),barrel:L('Put in a new barrel or wall plate, and a new fitting on the cable behind it.','Pon un barrel o una placa nueva, y un conector nuevo en el cable de atrás.'),unhooked:L('Tone the line, put a new fitting on it, connect it at the splitter and label it.','Usa el toner para encontrar la línea, ponle un conector nuevo, conéctala en el splitter y ponle etiqueta.'),addsplit:L('Take the extra splitter out and run the line straight to the device.','Quita el splitter de más y conecta la línea directo al equipo.'),
 wrongline:L('Tone from the plate, find this unit’s line, hook it up and tag it. Put the other unit’s line back the way it was.','Usa el toner desde la placa, encuentra la línea de esta unidad, conéctala y ponle etiqueta. Deja la línea de la otra unidad como estaba.'),cut:L('Find the break and replace that run.','Encuentra el corte y cambia ese tramo.'),suck:RTM,low:RTM,noise:L('Save the port MER from the tap, then open an RTM. It affects the whole node.','Guarda el MER del puerto desde el tap y abre un RTM. Afecta a todo el nodo.')};
const fixOf=x=>H().m&&(x.at==='drop'&&/water|kink|cut|rg59/.test(x.t)||typeof x.at==='number'&&!same(H(),x.at)&&/kink|cut|rg59/.test(x.t))?BLD:FIX[x.t];
// a clue: something at this spot you wouldn't see in a normal home. It stands out on the meter and stays listed above the answers (Dillon, Dec 25: easy to miss)
const clue=s=>S.c.some(x=>x.look&&x.look[s]&&(S.done||!S.fixed.includes(x)));
function look(s){const h=H(),i=legOf(s),hit=S.c.find(x=>x.look&&x.look[s]);if(hit&&(S.done||!S.fixed.includes(hit)))return T(hit.look[s]);
 if(s===0)return h.m?L('The lockbox was locked. The port is tight, the drop on it is tagged 204, and the unused ports are terminated.','El lockbox estaba cerrado con llave. El puerto está apretado, el drop que tiene dice 204 y los puertos sin usar están terminados.'):L('The tap port is tight. Nothing looks wrong.','El puerto del tap está apretado. Nada se ve mal.');
 if(s===1)return L('The ground block is bonded and the connectors are on.','El ground block tiene bonding y los conectores están puestos.');
 if(s===2){const w={attic:L('in the attic, just past the hatch','en el ático, cerca de la entrada'),garage:L('on the garage wall','en la pared del garaje'),closet:L('in the panel in the closet','en el panel del clóset'),plate:L('behind the living room plate','detrás de la placa de la sala')}[h.lay];return h.amp?L('A 4-port house amp ','Un amplificador de 4 puertos ')+w+'.':L(`A ${h.ways}-way splitter ${w}. Every line in the home is connected, and any unused port is capped.`,`Un splitter de ${h.ways} vías ${w}. Todas las líneas están conectadas y los puertos sin usar están terminados.`)}
 const l=h.legs[i],r=T(THE[l.r]);
 if(s[0]==='p')return L(`The line to ${r} was connected here and tight. Your meter is on the port now.`,`La línea ${al('a '+r+' ').trim()} estaba conectada aquí y apretada. Tu medidor está en el puerto ahora.`);
 return L(`One cable at the plate, going to the ${T(DEV[l.d])}.`,`Un cable en la placa, conectado a: ${T(DEV[l.d])}.`)}
/* ---------- the picture, drawn from the home ---------- */
const PW=760;
function geo(h){
 const m=h.m,x0=m?262:300,x1=748,top=m?64:112,panel=h.split&&h.lay!=='attic',plate=h.lay==='plate',home=plate&&h.legs[0].r==='living',cols=[];
 const wf=h.wifi.filter(w=>!h.legs.some(l=>l.r===w.r)),n=h.legs.length+wf.length;
 let c0=panel?(home?0:h.legs.length>3?92:104):0,x=x0+c0,rest=(x1-x);const one=!m&&!h.split,all=h.legs.map((l,i)=>({l,coax:true,wt:home&&!i?1.75:1})),air=wf.map(l=>({l,wt:1})),line=one?air.concat(all):all.concat(air),sum=line.reduce((a,b)=>a+b.wt,0);
 line.forEach(c=>{const w=rest*c.wt/sum;cols.push({x,w,l:c.l,coax:!!c.coax,i:h.legs.indexOf(c.l)});x+=w});
 const G={x0,x1,top,cols,panel,plate,home,c0,out:[],port:[],path:[],mid:[]};
 cols.forEach(c=>{if(c.coax)G.out[c.i]=[c.x+(home&&!c.i?c.w-92:c.w<92?21:26),208]});
 const run=m?i=>38+i*6:i=>86+i*6;
 if(!h.split){const o=G.out[0];G.feed=m?`M92 139V250H158V44H${o[0]}V${o[1]}`:`M300 196H314V92H${o[0]}V${o[1]}`;G.mid[0]=[o[0],150];return G}
 const N=h.legs.length;
 if(h.lay==='attic'){const w=Math.max(48,26*h.ways),cx=x0+(x1-x0)/2;G.box=[cx-w/2,42,w,22];G.in=[cx-w/2-17,53];G.feed=`M300 196H314V53H${G.in[0]}`;
  const off=(h.ways-N)/2;h.legs.forEach((l,j)=>{const px=cx-w/2+13+26*(j+off)*(w/(26*h.ways));G.port[j]=[px,76]});
  const right=G.port.map((p,j)=>G.out[j][0]>p[0]),R=right.filter(Boolean).length;let a=0,b=0;
  h.legs.forEach((l,j)=>{const y=right[j]?run(R-1-(b++)):run(a++);G.path[j]=`M${G.port[j][0]} 80V${y}H${G.out[j][0]}V${G.out[j][1]}`;G.mid[j]=[G.out[j][0],150]});G.sp=[cx,40]}
 else{const bx=home?x0+58:x0+42,H1=Math.max(44,25*h.ways),by=home?208-H1+16:150;G.box=[bx,by,24,H1];G.in=[bx-17,by+H1/2];
  G.feed=m?`M92 139V250H158V44H${x0+14}V${G.in[1]}H${G.in[0]}`:`M300 196H310V${G.in[1]}H${G.in[0]}`;
  const px=bx+36;h.legs.forEach((l,j)=>{const slot=h.ways-1-j-(home?0:(h.ways-N)/2);G.port[j]=[px,by+H1/h.ways*(slot+.5)]});
  h.legs.forEach((l,j)=>{const o=G.out[j];if(home&&!j){G.port[0][1]=o[1];G.path[0]=`M${px} ${o[1]}H${o[0]}`;G.mid[0]=[(px+o[0])/2,o[1]-14];return}
   const vx=px+14+(N-1-j)*0+ (j)*6,y=run(N-1-j);G.path[j]=`M${px} ${G.port[j][1]}H${vx}V${y}H${o[0]}V${o[1]}`;G.mid[j]=[o[0],150]});G.sp=[bx+12,by]}
 return G}
function house(o){
 const h=H(),G=geo(h),m=h.m,q=[],t=(x,y,s,a)=>`<text x="${x}" y="${y}"${a?` text-anchor="${a}"`:''}>${s}</text>`;
 let s=`<svg class="house" viewBox="0 0 ${PW} 310" role="img" aria-label="${L('Signal path from the tap to every outlet in the home','Ruta de la señal desde el tap hasta cada salida')}">`;
 if(m)s+='<rect width="760" height="310" rx="14" fill="var(--wall2)"/><path d="M0 268H760V296a14 14 0 0 1-14 14H14a14 14 0 0 1-14-14Z" fill="#8a7a66"/>'
  +`<rect x="${G.x0}" y="30" width="${G.x1-G.x0}" height="238" fill="var(--wall)"/><rect x="${G.x0}" y="30" width="${G.x1-G.x0}" height="34" fill="var(--attic)"/><path d="M${G.x0} 64H${G.x1}" stroke="var(--wall2)" stroke-width="3"/><path d="M${G.x0} 30V268M${G.x1} 30V268M${G.x0} 30H${G.x1}" stroke="#6d5f4d" stroke-width="6" fill="none"/>`
  +'<rect x="176" y="118" width="56" height="150" fill="#7c5a3e"/><circle cx="222" cy="196" r="3.5" fill="#e6c65c"/><rect x="189" y="134" width="30" height="17" rx="2" fill="#f4f6f9"/><text x="204" y="147" text-anchor="middle" font-size="12" font-weight="700" fill="#172033">204</text>'
  +'<path d="M0 60H60V92" stroke="#3a4252" stroke-width="5" fill="none"/><rect x="34" y="84" width="112" height="152" rx="5" fill="#8c97a8" stroke="#5c6676" stroke-width="3"/><rect x="44" y="94" width="92" height="132" fill="#3d4656"/><rect x="54" y="100" width="72" height="26" rx="3" fill="#aeb6c2"/><path d="M62 126V220M122 126V220M108 126V220" stroke="#1c212b" stroke-width="3"/>';
 else s+='<rect width="760" height="310" rx="14" fill="var(--sky)"/><path d="M0 268H760V296a14 14 0 0 1-14 14H14a14 14 0 0 1-14-14Z" fill="var(--grass)"/>'
  +'<path d="M0 74H60M106 74C180 71 250 62 330 50" stroke="#3a4252" stroke-width="5" fill="none"/><rect x="66" y="36" width="12" height="234" fill="#7d5b40"/><rect x="74" y="36" width="4" height="234" fill="#5f432e"/><rect x="36" y="52" width="72" height="8" fill="#6d4e36"/><rect x="54" y="64" width="54" height="22" rx="4" fill="#aeb6c2"/><rect x="54" y="78" width="54" height="8" rx="3" fill="#8791a1"/>'
  +'<path d="M280 114L352 18H696L758 114Z" fill="#a8553c"/><path d="M306 110L360 28H690L740 110Z" fill="var(--attic)"/><rect x="300" y="112" width="448" height="156" fill="var(--wall)"/><path d="M294 112H754" stroke="#8d432d" stroke-width="5"/>'
  +'<path d="M104 86C150 132 235 128 286 122V178" fill="none" stroke="var(--wire)" stroke-width="4"/>';
 // rooms
 const col=(x,w,name,at)=>{if(x>G.x0+4)s+=`<path d="M${x} ${G.top+(m?0:3)}V268" stroke="var(--wall2)" stroke-width="5"/>`;if(at==null){q.push(t(x+w/2,G.top+20,name,'middle'));return}
  const free=x+w-at-6,long=name.length*7.6>free&&name.includes(' '),j=long?name.lastIndexOf(' '):0;(long?[name.slice(0,j),name.slice(j+1)]:[name]).forEach((v,i)=>q.push(t(at,G.top+20+i*16,v)))};
 if(G.c0)col(G.x0,G.c0,h.lay==='plate'?ROOM.living[ES?1:0]:T(ROOM[h.lay]));
 G.cols.forEach(c=>col(c.x,c.w,T(ROOM[c.l.r]),c.coax&&!(G.home&&!c.i)?G.out[c.i][0]+9:c.x+(c.x<G.x0+4?24:12)));
 if(!m)q.push(t(28,34,'Tap'),t(150,154,'Drop'),t(222,238,'Ground block'));else q.push(t(72,78,'Lockbox'),t(163,80,'Drop'));
 if(h.lay==='attic')q.push(t(G.x1-108,48,L('Attic','Ático')));
 // cable, then the splitter, then what's on each line
 s+=`<path d="${G.feed}" fill="none" stroke="var(--wire)" stroke-width="4" stroke-linejoin="round"/>`;
 const loose=i=>S.c.some(x=>x.t==='unhooked'&&x.at===i&&!S.fixed.includes(x))&&(S.done||S.known.includes(i));
 G.path.forEach((p,i)=>s+=`<path d="${p}" fill="none" stroke="var(--wire)" stroke-width="3.2" stroke-linejoin="round"${loose(i)?' stroke-dasharray="0 '+(h.lay==='attic'?34:62)+' 3000" class="off"':''}/>`);
 if(!m)s+='<rect x="272" y="176" width="30" height="42" rx="4" fill="#aeb6c2" stroke="#7d8797"/>';
 if(h.split){const b=G.box;s+=`<rect x="${b[0]}" y="${b[1]}" width="${b[2]}" height="${b[3]}" rx="4" fill="${h.amp?'#5d6b7a':'#c9a34a'}" stroke="${h.amp?'#36414d':'#8a6c27'}"/>`;const v=h.lay==='attic',name=h.amp?L('Amp','Amplificador'):L(h.ways+'-way',h.ways+' vías');
  if(v)q.push(t(b[0]+b[2]+8,b[1]+16,name));else q.push(t(G.home?b[0]+12:G.x0+(G.c0||104)/2,G.home?b[1]-8:b[1]+b[3]+18,name,'middle'))}
 G.cols.forEach(c=>{const g=c.l.g,ox=c.coax?G.out[c.i][0]:c.x+8,dx=ox+(c.w<92?18:22),w=Math.min(62,c.x+c.w-dx-6);
  if(c.coax)s+=`<path d="M${ox} 208H${dx+6}" stroke="var(--wire)" stroke-width="3"/>`;
  if(g===1)s+=`<rect x="${dx+4}" y="${206}" width="24" height="46" rx="6" fill="#f4f6f9" stroke="#b8c0cc"/><circle cx="${dx+16}" cy="216" r="2.6" fill="#6aa7ff"/>`;
  else if(g===4)s+=`<path d="M${dx+4} 222H${dx+w-6}V244H${dx+4}Z" fill="#1c212b" stroke="var(--edge)"/><path d="M${dx-2} 246H${dx+w}L${dx+w-4} 252H${dx+2}Z" fill="#8c97a8"/>`;
  else s+=`<rect x="${dx}" y="196" width="${w}" height="${Math.round(w*.62)}" rx="3" fill="#1c212b" stroke="var(--edge)"/><rect x="${dx+w/2-13}" y="244" width="26" height="8" rx="2" fill="#4d5866"/><circle cx="${dx+w/2+8}" cy="248" r="1.6" fill="#6aa7ff"/>`;
  if(!c.coax)s+=`<path d="M${dx+w/2-13} 184a18 18 0 0 1 26 0M${dx+w/2-7} 190a10 10 0 0 1 14 0" fill="none" stroke="var(--air)" stroke-width="3" stroke-linecap="round"/>`;
  s+=`<rect x="${dx-4}" y="252" width="${g===1?40:w+8}" height="5" rx="2" fill="#94684a"/>`});
 s+=`<g font-size="14" font-weight="700" fill="var(--ink)" class="hl">${q.join('')}</g>`;
 (o.faults||[]).forEach(x=>{const p=x.t==='unhooked'?(h.lay==='attic'?[G.port[x.at][0]+27,G.port[x.at][1]+4]:[G.port[x.at][0]+34,G.port[x.at][1]]):typeof x.at==='number'?(h.split||!h.m?G.mid[x.at]:[158,150]):x.at==='tap'?[82,40]:x.at==='drop'?(m?[158,160]:[205,128]):x.at==='in'?(h.lay==='attic'?[314,130]:[G.in[0]-6,G.in[1]-30]):G.sp;
  s+=`<g transform="translate(${p[0]} ${p[1]-2})"><path d="M0 -20L18 12H-18Z" fill="#ffcf33" stroke="#20242e" stroke-width="2.5" stroke-linejoin="round"/><path d="M0 -9V2" stroke="#20242e" stroke-width="4"/><circle cy="7.5" r="2.2" fill="#20242e"/></g>`});
 const dot=(k,p,r)=>{s+=`<g class="tp${o.at===k?' on':''}${o.seen.includes(k)?' done':''}${r<13?' sm':''}" data-k="${k}"><circle cx="${p[0]}" cy="${p[1]}" r="${r}"/><text x="${p[0]}" y="${p[1]+(r<13?4.2:5.6)}" text-anchor="middle">${num(k)}</text><title>${nm(k)}</title></g>`};
 dot(0,m?[92,122]:[118,94],15);if(!m)dot(1,[287,197],15);if(h.split)dot(2,G.in,14);
 h.legs.forEach((l,i)=>{if(h.split)dot('p'+i,G.port[i],10.5);dot('o'+i,G.out[i],15)});
 return s+'</svg>'}
/* ---------- which call is next ---------- */
let S={},deck=[],mode='all',rec={n:0,sum:0,best:0},won={};const H=()=>S.h;
try{rec=JSON.parse(localStorage.getItem('rf-lab-call'))||rec;won=JSON.parse(localStorage.getItem('rf-lab-solved'))||{};mode=localStorage.getItem('rf-lab-mode')||mode}catch(e){}
// ?set=ck-3: solve `need` calls at 80 or better. ?set=skills: five calls, average 80 or better. Both report to the course page. No set = Skills practice, reports nothing
// ?game=1&s=ID&seed=N: one call inside First Time Right (game.js). Same readings for the same seed, nothing saved here, the result goes to the page around it
const QS=new URLSearchParams(window.__Q||location.search),DEMO=QS.has('demo'),GAME=QS.has('game'),RND=GAME?RF.rng(+QS.get('seed')||1):Math.random,SET=DEMO||GAME?null:SETS[QS.get('set')]||null,RUN={done:[],ok:0,end:false};
// opened full screen there is no course page around it: leave the results on the device (rf-lab-box) and the course picks them up when it opens
const BOX={add(k,v){try{const id=localStorage.getItem('rf-cand')||localStorage.getItem('rf-tech')||'',o=JSON.parse(localStorage.getItem('rf-lab-box'))||[];o.push([k,v,id]);localStorage.setItem('rf-lab-box',JSON.stringify(o.slice(-80)))}catch(e){}},pass(id){this.add('pass',id)},skill(a){this.add('skill',a)},call(c){this.add('call',c)}};
const host=()=>{if(DEMO||GAME)return null;try{if(window.parent!==window&&window.parent.RFV2)return window.parent.RFV2}catch(e){}return SET?BOX:null};
document.querySelector('.ttl h1').textContent=document.title=DEMO?L('Watch one worked','Mira una llamada resuelta'):!SET?L('Skills practice','Práctica de llamadas'):SET.exam?L('Skills test','Examen práctico'):L('Checkpoint','Prueba práctica');
if(SET){const a=document.querySelector('nav.top a');a.href=a.getAttribute('href').replace('#lab-call','#'+QS.get('set'))}
const mix=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function refill(){
 if(SET&&SET.exam){ // two houses, two apartments and one of either; at most one with no RF problem, and at least one home with three lines or more. Not the call that 'Watch one worked' gives away
  let p,n=0;do{const h=mix(CASES.filter(x=>x.k==='h'&&x.id!=='attic-outlet')),m=mix(CASES.filter(x=>x.k==='m')),r=Math.random()<.5;p=h.slice(0,r?3:2).concat(m.slice(0,r?2:3))}while(++n<60&&(p.filter(x=>!x.f.length).length>1||p.filter(x=>x.f[0]&&x.f[0].at==='tap').length>1||!p.some(x=>x.legs.length>2)));
  deck=mix(p);return}
 const pool=CASES.filter(x=>SET?SET.ids.includes(x.id):mode==='all'||x.k===mode);
 deck=mix(pool.filter(x=>won[x.id]&&!SET)).concat(mix(pool.filter(x=>SET||!won[x.id])))} // practice: the ones not solved yet come first
function runDone(){
 if(!SET||RUN.end)return;RUN.done.push(S.total);if(S.total>=80)RUN.ok++;
 const avg=Math.round(RUN.done.reduce((a,b)=>a+b,0)/RUN.done.length);RUN.avg=avg;
 if(SET.exam?RUN.done.length>=SET.exam:RUN.ok>=SET.need){RUN.end=true;RUN.pass=SET.exam?avg>=80:true;const h=host();if(h&&RUN.pass)h.pass(QS.get('set'),avg);if(h&&SET.exam)h.skill(avg)}}
function next(id){
 if(SET&&RUN.end){RUN.done=[];RUN.ok=0;RUN.end=false;deck=[]}
 let sc=id&&CASES.find(x=>x.id===id||x.no===+id);
 if(!sc){if(!deck.length)refill();sc=deck.pop();if(S.sc===sc&&deck.length){const y=deck.pop();deck.unshift(sc);sc=y}}
 const h=plan(sc,1+Math.floor(RND()*1e6));
 S={sc,h,known:[],noted:[],c:sc.f.slice(),at:sc.f.length?sc.f[0].at:'none',fixed:[],first:null,iso:false,cur:null,seen:[],where:null,cause:null,done:false,say:T(sc.say[Math.floor(RND()*sc.say.length)])};draw()}
function hook(k){if(!S.noted.includes(k))S.noted.push(k);if(!S.seen.includes(k)&&!S.done)S.seen.push(k);S.cur=k;if(k===2||k[0]==='p')S.c.forEach(x=>{if(x.t==='unhooked'&&(k===2||legOf(k)===x.at)&&!S.known.includes(x.at))S.known.push(x.at)});if(k!==2)S.iso=false;draw();
 if(innerWidth<860)S.done||$('meter').scrollIntoView({block:'start'});else if(S.seen.length===1&&!S.done)$('mode').scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}
/* ---------- the page ---------- */
const SHORT=ES?{rx:'SC-QAM',snr:'MER',ofl:'OFDM',ofm:'MER OFDM',tx:'TX',icfr:'Flux',up:'MER subida'}:{rx:'SC-QAM',snr:'MER',ofl:'OFDM',ofm:'OFDM MER',tx:'TX',icfr:'Flux',up:'Upstream MER'},STW=L(['Pass','Fail','Look'],['Pasa','Falla','Ojo']);
// one tile per reading, short enough for two rows of four; the full wording is in the tooltip
function tiles(b,mx){const A=b.map(x=>x.v==='–'?[x.n,'–',L('no signal','sin señal'),1]:[x.n,x.v,/^(rx|snr|ofl)$/.test(x.id)?x.s.split(', ').pop():/^(ofm|up)$/.test(x.id)?x.s.split(', ')[0]:x.s,x.ok?0:1,x.s]);
 if(mx!=null)A.push([L('Ingress peak','Pico de ingress'),mx.toFixed(0)+' dBmV',mx>=-30?L('noise from past here','ruido después de aquí'):mx>-40?L('past −40, look closer','pasa de −40, mira bien'):L('flat at the floor','plano en el piso'),mx>=-30?1:mx>-40?2:0]);
 return A.map(x=>`<div class="tile${['',' no',' look'][x[3]]}" title="${x[0]}: ${x[4]||x[2]}"><span>${x[0]}</span><div class="hd"><b>${x[1].replace(/ (dBmV|dB)$/,' <em>$1</em>')}</b><span class="st">${STW[x[3]]}</span></div><small>${x[2]}</small></div>`).join('')}
// graph and picture heights that let the whole bench fit the window: the course page's window when this is inside a lesson
let GH=200,NH=0;function fit(){let h=innerHeight,o=112;try{if(document.documentElement.classList.contains('in')){h=window.parent.innerHeight;o=window.parent.document.documentElement.classList.contains('big')?112:66}}catch(e){}if(DEMO)o+=76;if(GAME)o=40+Math.max(88,NH); // also room for "What you’ve seen", so the answers stay on screen after the first test
 
 const t=h-o-12-112-8,c=(a,v,b)=>Math.max(a,Math.min(b,v)),R=document.documentElement.style,pic=$('house').offsetHeight,rest=[...$('house').parentNode.children].reduce((a,e)=>a+e.offsetHeight,0)-pic+(GAME?16+($('note').offsetHeight?0:28):44);
 GH=innerWidth<860?135:c(112,t-298,GAME?330:250);R.setProperty('--hh',(innerWidth<860?230:c(120,t-rest,GAME?300:250))+'px')}
const lv=(m,dark)=>{const v=m.ch.find(q=>q.f===603).lvl;return dark||v<=-40?L('None','Nada'):((v>0?'+':'')+v.toFixed(1)).replace(/^[+-]0\.0$/,'0.0')};
const FAIL=L('Fails','Falla'),PASS=L('Passes','Pasa'),NOISE=L('Noise','Ruido'),CLEAN=L('Clean','Limpio');
function gear(h){const a=h.legs.map(l=>`<b>${T(DEV[l.d])}</b> (${T(ROOM[l.r]).toLowerCase()})`),w=h.wifi.map(l=>`<b>${T(DEV[l.d])}</b> (${T(ROOM[l.r]).toLowerCase()}, Wi-Fi)`);return`<span class="lab">${L('Equipment','Equipo')}:</span> `+a.concat(w).join(', ')}
function draw(){
 const h=H(),tot=k=>CASES.filter(x=>x.k===k),got=k=>tot(k).filter(x=>won[x.id]).length;
 if(SET)$('mode').innerHTML=`<b>${SET.exam?L(`Call ${Math.min(SET.exam,RUN.done.length+(S.done?0:1))} of ${SET.exam}`,`Llamada ${Math.min(SET.exam,RUN.done.length+(S.done?0:1))} de ${SET.exam}`):L(`Solved ${Math.min(RUN.ok,SET.need)} of ${SET.need}`,`Resueltas: ${Math.min(RUN.ok,SET.need)} de ${SET.need}`)}</b><span class="sm">${SET.exam?L('Average 80 or better to pass.','Promedio de 80 o más para pasar.'):L('Score 80 or better on a call to solve it.','Saca 80 o más en una llamada para resolverla.')}${RUN.done.length?L(' Scores so far: ',' Puntajes hasta ahora: ')+RUN.done.join(', '):''}</span>`;
 else $('mode').innerHTML=[['all',L('Mixed','Mixto')],['h',L('Houses','Casas')],['m',L('Apartments','Apartamentos')]].map(x=>`<button data-pool="${x[0]}" aria-pressed="${mode===x[0]}">${x[1]}</button>`).join('')+`<span class="sm">${L(`Solved: ${got('h')} of ${tot('h').length} houses, ${got('m')} of ${tot('m').length} apartments`,`Resueltas: ${got('h')} de ${tot('h').length} casas, ${got('m')} de ${tot('m').length} apartamentos`)}</span>`;
 if(S.seen.length&&!S.done&&!S.fixed.length)$('mode').insertAdjacentHTML('beforeend',`<span class="sm">${L('Spots checked: ','Puntos revisados: ')}<b>${S.seen.length}</b> ${L('of','de')} ${h.spots.length}</span>`);
 if(!DEMO&&!S.seen.length&&!S.done&&!S.fixed.length&&!(SET&&RUN.done.length))$('mode').insertAdjacentHTML('beforeend',`<a class="wd" href="${location.pathname}?${(q=>{q.set('demo',1);q.delete('s');return q})(new URLSearchParams(location.search))}">${L('Watch one worked (1 min)','Mira una resuelta (1 min)')}</a>`);
 $('wo').innerHTML=`<span class="sm">${GAME?'':(SET?L('Trouble call','Llamada'):L('Practice call','Llamada de práctica'))+' '+S.sc.no+' · '}${h.m?L(`Apartment 204 · ${h.ft} ft drop from the lockbox`,`Apartamento 204 · drop de ${h.ft} pies desde el lockbox`):L(`House · ${h.ft} ft drop`,`Casa · drop de ${h.ft} pies`)}</span><q>${S.say}</q><p class="gear">${gear(h)}</p>`;
 $('house').innerHTML=house({at:S.cur,seen:S.seen,faults:S.done?S.c:[]});
 const cell=(s,cls)=>{const on=S.seen.includes(s)||S.cur===s,r=on&&mark(s),f=on?r.bad.map(x=>SHORT[x.id]||x.n.toLowerCase()).join(', '):'';return{on,r,f}};
 $('pts').innerHTML=`<div class="sph" aria-hidden="true"><span></span><span>${L('Spot','Punto')}</span><span>603 MHz</span><span>${L('Signal','Señal')}</span><span>Ingress</span></div>`+h.trunk.map(s=>{const c=cell(s);
  return`<button class="sp" data-k="${s}" aria-pressed="${S.cur===s}"><i>${num(s)}</i><b>${s===2&&h.lay==='plate'?L('Central plate','Placa central'):nm(s)}</b>${c.on?`<span class="n">${lv(c.r.m,c.r.dark)}</span><span class="f ${c.f?'err':'good'}" title="${c.r.bad.map(x=>x.n).join(', ')}">${c.f?FAIL+': '+c.f:PASS}</span><span class="${c.r.noise?'err':'good'}">${c.r.noise?NOISE:CLEAN}</span>`:'<span class="u">–</span><span class="u">–</span><span class="u">–</span>'}</button>`}).join('')
  +`<div class="lgh" aria-hidden="true"><span>${L('Each line','Cada línea')}</span>${h.split?`<span>${h.amp?L('At the amp','En el amplificador'):L('At the splitter','En el splitter')}</span>`:''}<span>${L('At the outlet','En la salida')}</span></div>`
  +h.legs.map((l,i)=>`<div class="lg${h.split?'':' one'}"><span class="who"><i>${num('o'+i)}</i><span><b>${T(ROOM[l.r])}</b> <span class="u">${T(DEV[l.d])}</span></span></span>`+(h.split?['p','o']:['o']).map(a=>{const s=a+i,c=cell(s),w=c.on?[c.f?FAIL:'',c.r.noise?NOISE:''].filter(Boolean).join(' + '):'';
   return`<button class="pt2" data-k="${s}" aria-pressed="${S.cur===s}" aria-label="${nm(s)}" title="${c.on&&c.f?FAIL+': '+c.r.bad.map(x=>x.n).join(', '):nm(s)}">${c.on?`<span class="n">${lv(c.r.m,c.r.dark)}</span><span class="${w?'err':'good'}">${w||PASS}</span>`:`<span class="u">${L('Test','Probar')}</span>`}</button>`}).join('')+'</div>').join('');
 $('note').textContent=S.done?L('Job closed. Hook up anywhere to look around.','Trabajo cerrado. Conéctate donde quieras para mirar.'):S.fixed.length?(S.seen.length?'':L('Your old scans don’t count anymore. Scan every outlet to prove the fix.','Tus escaneos de antes ya no cuentan. Escanea cada salida para demostrar el arreglo.')):S.seen.length?'':L('Work your way from the tap to the outlets until you find where it goes bad.','Ve del tap a las salidas hasta encontrar dónde se pone mal.');
 fit();
 const nums=`<div class="nums" role="group" aria-label="${L('Move the meter to','Mueve el medidor a')}">`+h.spots.map(k=>`<button data-k="${k}" aria-pressed="${S.cur===k}" aria-label="${nm(k)}">${num(k)}${k[0]==='p'?`<small>${L('port','puerto')}</small>`:k[0]==='o'?`<small>${L('outlet','salida')}</small>`:''}</button>`).join('')+'</div>';
 if(S.cur==null)$('meter').innerHTML=`<div class="mh"><h2>${L('Your meter','Tu medidor')}</h2></div><div class="scr empty">${L('Not connected. ','Sin conectar. ')}${S.done?L('Hook up again to see what it looked like.','Conéctate otra vez para ver cómo se veía.'):S.fixed.length?L('The repair is done. Is the line clean now?','La reparación está hecha. ¿Ya está limpia la línea?'):L('Hook up at the spot you’d test first.','Conéctate en el punto que probarías primero.')}</div>`;
 else{const k=S.cur,r=mark(k),y=legOf(k),l=y<0?null:h.legs[y];
  $('meter').innerHTML=nums+`<div class="mh"><h2>${nm(k)}</h2>${k===2?`<button data-iso aria-pressed="${S.iso}" title="${L('Leaves only the gateway’s line on the splitter. If the noise goes away, it was coming from another line or an open port. If it stays, it’s on the gateway’s line.','Deja solo la línea del gateway en el splitter. Si el ruido se va, venía de otra línea o de un puerto abierto. Si sigue, está en la línea del gateway.')}">${S.iso?L('Hook every line back up','Volver a conectar todas las líneas'):L('Unhook and cap all but the gateway','Desconectar y tapar todo menos el gateway')}</button>`:''}</div><p class="see${clue(k)?' hot':''}"><b>${L('What you see:','Lo que ves:')}</b> ${look(k)}${S.iso?` <b>${L('Only the gateway’s line is connected now. If the noise went away, it was coming from another line or an open port.','Ahora solo está conectada la línea del gateway. Si el ruido se fue, venía de otra línea o de un puerto abierto.')}</b>`:''}</p>
  <div class="gr"><div><h3>${k===0?L('Signal from the tap port','Señal del puerto del tap'):L('Signal arriving here','Señal que llega aquí')}${r.dark?'':`<small class="tip">${matchMedia('(pointer:coarse)').matches?L('slide to read','desliza para leer'):L('point to read','apunta para leer')}</small>`}</h3><div class="scr"><svg id="sc" role="img" aria-label="${L('Channel scan at: ','Escaneo de canales en: ')+low(nm(k))}"></svg></div><p class="key"${r.dark?' hidden':''}>${L('<span>Bars: level, dBmV (left)</span><span>Dots: MER, dB (right)</span><span>Red lines: PHT fail lines</span>','<span>Barras: nivel, dBmV (izquierda)</span><span>Puntos: MER, dB (derecha)</span><span>Líneas rojas: límites de falla del PHT</span>')}</p></div><div><h3>${k===0?L('Ingress into the drop','Ingress en el drop'):y<0?L('Ingress from the house','Ingress desde la casa'):L('Ingress from this line','Ingress de esta línea')}</h3>${r.k<4?`<div class="scr"><svg id="in" role="img" aria-label="${L('Ingress scan','Ingress scan (escaneo)')}"></svg></div>`:`<div class="scr none" style="min-height:${GH+8}px">${L('Nothing past the outlet but the device, so there’s nothing to scan from here.','Después de la salida solo está el equipo, así que desde aquí no hay nada que escanear.')}</div>`}</div></div><div class="tiles" id="ti"></div>`;
  RF.scan($('sc'),r.m,{h:GH});if(r.dark)$('sc').parentNode.outerHTML=`<div class="scr none" id="dark" style="min-height:${GH+8}px"><b>${L('No signal','Sin señal')}</b>${L('The meter can’t find a single channel here, so there’s nothing to measure.','El medidor no encuentra ni un canal aquí, así que no hay nada que medir.')}</div>`;$('ti').innerHTML=tiles(r.b,r.k<4?RF.ingress($('in'),r.v,r.k,0,{h:GH}):null)}
 S.done?result():ask()}
function ask(){
 const h=H(),w=S.where,again=S.fixed.length,list=causes(w),ready=w!==null&&(w==='none'||S.cause)&&S.seen.length;
 const go=w==='tap'?L('Open the RTM','Abrir el RTM'):w===null||w==='none'?L('Close the job','Cerrar el trabajo'):L('Fix it','Arreglarlo');
 const ok=again&&w===null?'':`${S.seen.length?'':`<span class="sm">${L('Test at least one spot first.','Primero prueba al menos un punto.')}</span>`}<button class="go" id="sub" ${ready?'':'disabled'}>${go}</button>`;
 if(GAME&&innerWidth>859)setTimeout(()=>{const n=document.querySelector('#call>.notes'),v=n?n.offsetHeight:0;if(v>88&&Math.abs(v-NH)>4){NH=v;draw()}},0);
 $('call').innerHTML=notes()+(again?`<div class="ch"><h2>${L('Fixed: ','Arreglado: ')}${RF.F[S.fixed[0].t].n.toLowerCase()}</h2><span>${L('What now?','¿Y ahora?')}</span><button class="go" id="end">${L('Close the job','Cerrar el trabajo')}</button></div>${S.first.kin?`<div class="rs apart close"><h3>${L('Close. ','Cerca. ')}${SAME[KIN[S.first.hit.t]]}</h3>${closeTo(S.first.pick,S.first.hit.t)}</div>`:''}<div class="ch"><h3>${L('Found something else? Where is it?','¿Encontraste algo más? ¿Dónde está?')}</h3>${ok}</div>`:`<div class="ch"><h2>${L('Make the call','Toma la decisión')}</h2><h3>${L('Where is the problem?','¿Dónde está el problema?')}</h3>${ok}</div>`)
 +`<div class="opts" style="--n:${Math.min(6,Math.max(4,Math.ceil(answers(h).length/(answers(h).length>6?2:1))))}">${answers(h).filter(x=>!again||x[0]!=='none').map(x=>`<button data-w="${x[0]}" aria-pressed="${w===x[0]}">${x[1]}</button>`).join('')}</div>${list.length?`<h3>${L('What is it?','¿Qué es?')}</h3>${recap(w)?`<p class="rec">${recap(w)}</p>`:''}${GAME?'':evidence(w)}<div class="opts why" style="--n:${Math.max(4,list.length)}">${list.map(t=>`<button data-c="${t}" aria-pressed="${S.cause===t}"><b>${RF.F[t].n}</b><small>${SIGN[t]}</small></button>`).join('')}</div>`:''}`}
// two causes with the same repair are close: half the cause points, and the job goes on (Dillon, Dec 25)
const KIN={loose:'end',barrel:'end',water:'cable',kink:'cable',chew:'cable',rg59:'cable',cut:'cable',oldsplit:'split',deadleg:'split',ampoff:'split',suck:'rtm',low:'rtm',noise:'rtm'},near=(a,b)=>a!==b&&!!KIN[a]&&KIN[a]===KIN[b];
const SAME={end:L('The repair is the same: new parts at that connection.','El arreglo es el mismo: piezas nuevas en esa conexión.'),cable:L('The repair is the same: that run gets replaced.','El arreglo es el mismo: se cambia ese tramo.'),split:L('The repair is the same: it gets replaced.','El arreglo es el mismo: se cambia.'),rtm:L('The next step is the same: open an RTM.','El siguiente paso es el mismo: abrir un RTM.')};
const closeTo=(p,t)=>`<p><b>${L('You picked: ','Elegiste: ')}${RF.F[p].n}.</b> ${SIGN[p]}.</p><p><b>${L('It was: ','Era: ')}${RF.F[t].n}.</b> ${SIGN[t]}.</p>`;
// what the tech's own scans say about the place they picked: the change from one end to the other, next to what a good one would do
function evidence(w){const h=H(),F=live(),rd=(s,f)=>{const[v,k]=put(h,f,s,false),m=RF.meas(v,k),av=(a,b)=>{const q=m.ch.filter(c=>c.f>=a&&c.f<=b);return q.reduce((t,c)=>t+c.lvl,0)/q.length};return{k,m,lo:av(111,165),hi:av(942,996),tx:Math.max(...m.tx),ic:Math.max(...m.icfr),nz:k<4&&m.ing>-40,dark:v.faults.some(x=>x.at<=k&&/^(cut|unhooked|wrongline)$/.test(x.t))}},seen=k=>S.seen.includes(k);
 const sg=v=>{v=Math.round(v*10)/10;return(v>0?'+':v<0?'−':'')+Math.abs(v).toFixed(1)},T0=(t,b)=>`<div class="ev"><h3>${L('What your scans say','Lo que dicen tus escaneos')}${t?` <small>${t}</small>`:''}</h3>${b}</div>`,need=a=>T0('',`<p class="rec">${L('Test both ends and the comparison shows up here. Still missing: ','Prueba los dos extremos y aquí sale la comparación. Falta: ')}<b>${a.map(k=>low(nm(k))).join(', ')}</b>.</p>`);
 if(w==='none'||w==null)return'';
 if(w==='tap'){if(!seen(0))return need([0]);const a=rd(0,F),q=a.m.ch.reduce((x,c)=>c.lvl<x.lvl?c:x);return T0(L('at the tap port','en el puerto del tap'),`<p class="rec">${L('Low channels','Canales bajos')} <b>${sg(a.lo)}</b>, ${L('high channels','canales altos')} <b>${sg(a.hi)}</b>, ${L('weakest channel','canal más débil')} <b>${sg(q.lvl)} dBmV ${L('at','en')} ${q.f} MHz</b>. ${L('Port MER','MER del puerto')} <b>${Math.round(a.m.port)}</b>, ${L('modem MER','MER del módem')} <b>${Math.round(a.m.up)}</b>. ${L('A good tap here reads','Un buen tap aquí marca')} ${sg(rd(0,[]).lo)} ${L('to','a')} ${sg(rd(0,[]).hi)}, ${L('with both MERs over 30.','con los dos MER por encima de 30.')}</p>`)}
 const a=w==='drop'?h.trunk[0]:w==='in'?1:w==='split'?2:h.split?'p'+w:1,all=w==='drop'?[h.trunk[1]!=null?h.trunk[1]:'o0']:w==='in'?[2]:w==='split'?h.legs.map((l,i)=>'p'+i):['o'+w],bs=all.filter(seen);
 if(!seen(a)||!bs.length)return need([a].concat(w==='split'&&seen(a)?all:all.slice(0,w==='split'?0:1)).filter(k=>!seen(k)));
 const A=rd(a,F),A0=rd(a,[]),R=bs.map(k=>[k,rd(k,F),rd(k,[])]),bn=R.some(x=>x[1].nz),nz=!A.nz?[L('None','No hay'),'']:bn?[L('From farther in','Viene de más adentro'),'lk']:bs.length<all.length?[L('Test every port','Prueba cada puerto'),'lk']:[L('Gets in here','Entra aquí'),'no'];
 const cell=(v,n,up)=>`<td class="${(up?v-n:n-v)>=2.5?'no':''}">${sg(v)}</td>`,N=R[0][2];
 return T0((w==='split'?L('the change from the input to each port','el cambio de la entrada a cada puerto'):w==='drop'?L(`the change from the tap port to the ${h.m?h.split?'central plate':'outlet':'ground block'}`,`el cambio del puerto del tap ${h.m?h.split?'a la placa central':'a la salida':'al ground block'}`):w==='in'?L('the change from the ground block to the splitter','el cambio del ground block al splitter'):h.split?L(`the change from the ${h.amp?'amp':'splitter'} port to the outlet`,`el cambio del puerto del ${h.amp?'amplificador':'splitter'} a la salida`):L('the change from the ground block to the outlet','el cambio del ground block a la salida'))+L(', in dB',', en dB'),`<table><thead><tr><th></th><th>${L('Low channels','Canales bajos')}</th><th>${L('High channels','Canales altos')}</th><th>TX</th><th>Flux</th><th>${L('Noise','Ruido')}</th></tr></thead><tbody>${R.map((x,i)=>`<tr><th>${w==='split'?T(ROOM[h.legs[legOf(x[0])].r]):L('Your scans','Tus escaneos')}</th>${x[1].dark?`<td colspan="4" class="no">${L('No signal at this end','Sin señal en este extremo')}</td>`:cell(x[1].lo-A.lo,x[2].lo-A0.lo)+cell(x[1].hi-A.hi,x[2].hi-A0.hi)+cell(x[1].tx-A.tx,x[2].tx-A0.tx,1)+`<td class="${x[1].ic>3?'no':''}">${x[1].ic.toFixed(1)}</td>`}${i?'':`<td rowspan="${R.length}" class="${nz[1]}">${nz[0]}</td>`}</tr>`).join('')}<tr class="nr"><th>${L('A good one','Uno bueno')}</th><td>${sg(N.lo-A0.lo)}</td><td>${sg(N.hi-A0.hi)}</td><td>${sg(N.tx-A0.tx)}</td><td>${L('under 3','menos de 3')}</td><td>${L('None','No hay')}</td></tr></tbody></table>`)}
// what the tech saw at the spots on both sides of the place they picked, repeated next to the causes: that's often what separates two of them
function recap(w){const h=H(),k=w==='tap'?[0]:w==='drop'?[0,h.trunk[1]!=null?h.trunk[1]:'o0']:w==='in'?[1,2]:w==='split'?[2]:h.split?[2,'p'+w,'o'+w]:[1,'o0'];
 return k.filter(s=>!(S.noted.includes(s)&&clue(s))).map(s=>`<span><b>${nm(s)}:</b> ${S.seen.includes(s)?look(s):L('not tested yet.','sin probar todavía.')}</span>`).join(' ')}
function notes(){const h=H(),hot=h.spots.filter(k=>S.noted.includes(k)&&clue(k)),ok=h.spots.filter(k=>S.seen.includes(k)&&!clue(k));if(!hot.length&&!ok.length&&!GAME)return'';
 return`<div class="notes"><h3>${L('What you’ve seen','Lo que has visto')}</h3>${hot.map(k=>`<p class="hot"><b>${nm(k)}:</b> ${look(k)}</p>`).join('')}${ok.length?`<p class="rec">${L('Nothing unusual to see at: ','Nada raro a la vista en: ')}${ok.map(k=>low(nm(k).replace(', ',' (')+(/, /.test(nm(k))?')':''))).join(', ')}.</p>`:''}${hot.length||ok.length?'':`<p class="rec">${L('Nothing tested yet.','Nada probado todavía.')}</p>`}</div>`}
/* ---------- scoring ---------- */
// the spots that prove it: [what to say, was it done]
function proof(h,x,at){const g=k=>S.seen.includes(k),n=k=>low(nm(k)),both=(a,b)=>[L(`Test both sides: ${n(a)} and ${n(b)}`,`Prueba los dos lados: ${n(a)} y ${n(b)}`),g(a)&&g(b)];
 if(at==='none'){const o='o'+Math.max(0,h.gw);return[L('Prove the RF is good at the gateway’s outlet','Demuestra que el RF está bien en la salida del gateway'),g(o)]}
 if(at==='tap')return[L('Test straight off the tap port','Prueba directo en el puerto del tap'),g(0)];
 if(at==='drop')return both(h.trunk[0],h.trunk[1]!=null?h.trunk[1]:'o0');
 if(at==='in')return both(1,2);
 if(at==='split'){const p=x&&x.ports?x.ports.map(i=>'p'+i):h.legs.map((l,i)=>'p'+i);return[L(`Test the ${h.amp?'amp':'splitter'} going in and coming out${x&&x.ports&&x.ports.length===1?' on the bad port':''}`,`Prueba el ${h.amp?'amplificador':'splitter'} al entrar y al salir${x&&x.ports&&x.ports.length===1?' en el puerto malo':''}`),g(2)&&p.some(g)]}
 if(!h.split)return both(1,'o0');
 const p='p'+at,o='o'+at;return[L(`Test this line at both ends: ${n(p)} and ${n(o)}`,`Prueba esta línea en los dos extremos: ${n(p)} y ${n(o)}`),g(p)&&(g(o)||x&&/loose/.test(x.t)&&g(2))]}
// score lines: [label, points, out of]. No points for checking every spot, and how many scans it takes doesn't matter; what counts at the end is a scan at every outlet after the fix (Dillon, Dec 28)
function firstGrade(){
 const h=H(),w=S.where,hit=S.c.find(x=>x.at===w),at=hit?hit.at:S.at,place=!!hit||S.at==='none'&&w==='none',cause=place&&(S.at==='none'||S.cause===hit.t),kin=place&&!cause&&near(S.cause,hit.t),pr=proof(h,hit||S.c[0],at);
 return{hit,at,place,cause,kin,pick:S.cause,lines:[[L('Right spot','Lugar correcto'),place?45:0,45],[kin?L('Right cause: close, same repair','Causa: cerca, mismo arreglo'):L('Right cause','Causa correcta'),cause?20:kin?10:0,20],[L('Proof. ','Prueba. ')+pr[0],pr[1]?15:0,15]]}}
function submit(){
 if(!S.fixed.length){S.snap={where:S.where,cause:S.cause,seen:S.seen.slice()};S.first=firstGrade();
  if(S.first.place&&(S.first.cause||S.first.kin)&&S.where!=='tap'&&S.where!=='none'){fix(S.first.hit);return}
  return finish()}
 const hit=live().find(x=>x.at===S.where&&(x.t===S.cause||near(S.cause,x.t)));if(hit&&hit.t!==S.cause)S.pick2=S.cause;S.rescan=S.rescan||S.seen.length>0;
 if(hit)fix(hit);else{S.wrong2=true;finish()}}
function fix(x){S.fixed.push(x);S.seen=[];S.cur=null;S.iso=false;S.where=S.cause=null;
 if(S.fixed.length>1)return finish();
 draw();$('call').scrollIntoView({block:'nearest'})}
function finish(){
 // fixing a second problem closes the job by itself, so the scans that led to it count as the final ones
 const outs=H().spots.filter(k=>String(k)[0]==='o'),left=S.fixed.length>1?S.rescan?[]:outs:outs.filter(k=>!S.seen.includes(k)),end=Math.round(20*(outs.length-left.length)/outs.length);
 if(S.fixed.length===1)S.rescan=end>0;S.done=true;
 const A=S.first.lines.slice(),two=S.c.length>1,inside=S.first.at!=='tap'&&S.at!=='none',good=S.first.place&&(S.first.cause||S.first.kin);
 if(inside&&good){A.push([L('Final scan at the outlets','Escaneo final en las salidas')+(left.length?L('. Missed: ','. Te faltó: ')+left.map(k=>low(nm(k))).join(', '):''),end,20]);if(two)A.push([L('Second problem found and fixed','Segundo problema encontrado y arreglado'),S.fixed.length>1?S.pick2?15:20:0,20])}
 if(S.wrong2)A.push([L('Replaced something that wasn’t bad','Cambiaste algo que no estaba malo'),0,15]);
 S.lines=A;S.total=Math.round(A.reduce((a,x)=>a+x[1],0)/A.reduce((a,x)=>a+x[2],0)*100);S.missed=S.c.filter(x=>!S.fixed.includes(x));S.inside=inside;S.was=S.fixed;S.fixed=[];S.cur=null;S.iso=false;
 S.full=good&&(!inside||!S.missed.length)&&!S.wrong2;
 if(S.full&&!DEMO&&!GAME){won[S.sc.id]=1;try{localStorage.setItem('rf-lab-solved',JSON.stringify(won))}catch(e){}}
 if(!DEMO&&!GAME)rec={n:rec.n+1,sum:rec.sum+S.total,best:Math.max(rec.best,S.total)};if(!DEMO&&!GAME)try{localStorage.setItem('rf-lab-call',JSON.stringify(rec))}catch(e){}
 runDone();const hh=host();if(hh)hh.call({id:S.sc.id,score:S.total,spot:!S.first.place,cause:S.first.place&&!S.first.cause,proof:!S.first.lines[2][1],rescan:inside&&good&&!S.rescan,second:two&&S.missed.length>0});
  draw();$('call').scrollIntoView({block:'start'});if(GAME)try{window.parent.FTR.done({id:S.sc.id,score:S.total,full:S.full,lines:S.lines.map(x=>x.slice()),head:$('call').querySelector('.score h2').textContent,what:S.c.length?S.c.map(x=>[RF.F[x.t].n,answers(H()).find(y=>y[0]===x.at)[1]]):[],types:S.c.map(x=>x.t),tip:T(S.sc.tip),name:T(S.sc.n)})}catch(e){}}
function result(){
 const g=S.first,two=S.c.length>1,name=x=>answers(H()).find(y=>y[0]===x.at)[1];
 const head=!g.place?L('Wrong spot. This one comes back.','Lugar equivocado. Esta regresa.'):!g.cause&&!g.kin?L('Right spot, wrong cause.','Lugar correcto, causa equivocada.'):two&&S.missed.length?L('Half fixed. This one comes back.','Arreglado a medias. Esta regresa.'):S.wrong2?L('Good fix, but there was nothing else wrong.','Buen arreglo, pero no había nada más malo.'):two?L('You caught both. That’s a job that stays closed.','Encontraste los dos. Este trabajo se queda cerrado.'):S.inside&&!S.rescan?L('Right call, but you didn’t prove the fix.','Decisión correcta, pero no demostraste el arreglo.'):g.kin?L('Right spot, right repair. The cause was close.','Lugar correcto, arreglo correcto. La causa estuvo cerca.'):L('Right call, first time.','Decisión correcta a la primera.');
 const names=S.c.length?S.c.map(x=>`<b>${RF.F[x.t].n}.</b> ${name(x)}.`).join('<br>'):L('<b>There was no RF problem.</b> Every reading passes all the way to the outlets.','<b>No había problema de RF.</b> Todas las lecturas pasan hasta las salidas.');
 const hid=`<h3>${two?L('Why there were two','Por qué había dos'):L('Remember this one','Recuerda esta')}</h3><p>${T(S.sc.tip)}</p>`;
 $('call').innerHTML=(SET&&RUN.end?`<div class="rs"><b>${RUN.pass?(SET.exam?L('You passed the skills test.','Pasaste el examen práctico.'):L('Checkpoint passed.','Prueba práctica superada.')):L('Not yet.','Todavía no.')}</b> ${SET.exam?L(`Average ${RUN.avg} over ${SET.exam} calls.`,`Promedio de ${RUN.avg} en ${SET.exam} llamadas.`):''} ${RUN.pass?L('You can go on, or keep practicing.','Puedes seguir, o practicar más.'):L('You need an average of 80. Review the notes below and take it again.','Necesitas un promedio de 80. Repasa las notas de abajo y hazlo otra vez.')}</div>`:'')+`<div class="score"><b class="${S.full?'good':'err'}">${S.total}</b><div><h2 style="margin:0 0 4px">${head}</h2><p style="margin:0"><span class="sm">${L('Case: ','Caso: ')}${T(S.sc.n)}</span><br>${names}</p></div></div>
 ${g.place&&!g.cause?`<div class="rs apart"><h3>${g.kin?L('Close. ','Cerca. ')+SAME[KIN[g.hit.t]]+' ':''}${L('How to tell them apart','Cómo distinguirlas')}</h3>${closeTo(g.pick,g.hit.t)}${Object.keys(g.hit.look||{}).map(k=>`<p><b>${L('The clue, ','La pista, ')}${low(nm(val(k)))}:</b> ${T(g.hit.look[k])}</p>`).join('')}</div>`:''}
 <div class="two" style="margin-top:14px"><div>${S.c.length?S.c.map(x=>`<h3>${two?RF.F[x.t].n:L('Why it looked like that','Por qué se veía así')}</h3><p>${RF.F[x.t].why}</p><p><b>${L('The fix:','El arreglo:')}</b> ${fixOf(x)}</p>`).join('')+hid:hid+`<h3>${L('What to do next','Qué hacer ahora')}</h3><p>${L('The signal is clean, so new fittings won’t help. Run a wired speed test at the gateway, then look at Wi-Fi: gateway placement, distance, bands and the device itself.','La señal está limpia, así que unos conectores nuevos no ayudan. Haz una prueba de velocidad por cable en el gateway y luego revisa el Wi-Fi: dónde está el gateway, la distancia, las bandas y el equipo.')}</p>`}<button class="go" id="nx">${SET&&RUN.end?(SET.exam?L('Take it again','Hacerlo otra vez'):L('Another call','Otra llamada')):L('Next call','Siguiente llamada')}</button>${SET&&SET.exam?'':` <button id="again">${L('Same case, new readings','El mismo caso, otras lecturas')}</button>`}</div>
 <div><h3>${L('How you scored','Tu puntaje')}</h3><div class="pt">${S.lines.map(x=>`<span>${x[0]}</span><b>${x[1]} / ${x[2]}</b>`).join('')}</div><p class="sm">${L('Everything is back to how you found it. Keep testing any spot to see what you missed. It won’t change your score.','Todo volvió a como lo encontraste. Sigue probando cualquier punto para ver qué se te pasó. No cambia tu puntaje.')}</p></div></div>`}
const val=v=>/^\d+$/.test(v)?+v:v;
document.addEventListener('click',e=>{const q=s=>e.target.closest(s);let b;
 if(b=q('[data-k]')){const k=val(b.dataset.k),strip=b.closest('.nums');hook(k);const n=document.querySelector((strip?'.nums ':'.spots ')+`[data-k="${k}"]`);if(n){n.focus({preventScroll:true});if(strip)n.scrollIntoView({block:'nearest',inline:'center'})}}
 else if(b=q('[data-w]')){S.where=val(b.dataset.w);S.cause=null;ask();$('call').scrollIntoView({block:'nearest'})}else if(b=q('[data-c]')){S.cause=b.dataset.c;ask()}
 else if(q('#sub'))submit();else if(q('#end'))finish();else if(b=q('[data-pool]')){mode=b.dataset.pool;deck=[];try{localStorage.setItem('rf-lab-mode',mode)}catch(e){}if(S.done||!S.seen.length&&!S.fixed.length)next();else draw()}
 else if(q('[data-iso]')){S.iso=!S.iso;draw()}else if(q('#again')){next(S.sc.id);document.querySelector('main').scrollIntoView({block:'start'})}
 else if(q('#nx')){next();document.querySelector('main').scrollIntoView({block:'start'})}});
let w0=innerWidth;const redo=()=>{const g=GH;fit();if(innerWidth!==w0||GH!==g){w0=innerWidth;draw()}};addEventListener('resize',redo);if(GAME&&document.fonts)document.fonts.ready.then(redo);try{if(window.parent!==window)window.parent.addEventListener('resize',redo)}catch(e){}
window.__S=()=>S;window.__next=next;window.__mark=mark;next(DEMO?'attic-outlet':QS.get('s'));
// the game's language switch: the other language opens the same call and picks up where this one was
if(GAME){window.__keep=()=>S.done?null:{seen:S.seen,noted:S.noted,known:S.known,iso:S.iso,cur:S.cur,where:S.where,cause:S.cause,pick2:S.pick2,rescan:S.rescan,wrong2:S.wrong2,snap:S.snap,fixed:S.fixed.map(x=>S.c.indexOf(x)),y:scrollY};
 window.__take=o=>{const{fixed,snap,y,...k}=JSON.parse(JSON.stringify(o));if(snap){Object.assign(S,snap);S.first=firstGrade();S.snap=snap}Object.assign(S,k);S.fixed=fixed.map(i=>S.c[i]);draw();scrollTo(0,y)}}
if(GAME){const d=document.documentElement,k=()=>{d.dataset.mode='dark'};d.classList.add('game');k();addEventListener('storage',k)} // always dark, also after the page around it saves something
if(DEMO){document.documentElement.classList.add('demo');const j=document.createElement('script');j.src='skills-demo.js?v=2';document.body.append(j)}
}
