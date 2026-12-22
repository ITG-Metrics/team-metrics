/* Course 3.5: how noise gets in through a hole in the shield, rides upstream, and lands on everyone at the node. */
import {Color,Vector3,Mesh,MeshStandardMaterial,MeshBasicMaterial,CylinderGeometry,SphereGeometry,BoxGeometry,PlaneGeometry,TubeGeometry,CatmullRomCurve3,InstancedMesh,Matrix4,Group,GridHelper,TorusGeometry} from 'three';
import {X0,XR,L,K,LV,TAU,H,BAD,GOOD,rnd,gau,sm,key,kit} from './kit.js';
const UP=new Color('#ffa033'),DN=new Color('#4f9bff'),RED=new Color('#ff3535'),OK=new Color('#2fd08a'),HX=.8,NODE=[-9.6,3.6,0],TAPS=[-5,0,5],FLOOR=-50;
export const DUR=101,CH=[0,10,27,38,55,68,89.5];
const HOLE=[[0,0],[11,0],[13,1],[89.8,1],[90.6,0]],FADE=[[0,1],[37.3,1],[37.9,0],[38.2,0],[38.9,1]],OUT=[[0,0],[21,0],[22,1],[26.3,1],[27,0]];
const SIG=[[0,.05],[55,.05],[58.5,.23],[70,.23],[72.5,.05]],SCN=[[0,0],[71,0],[72.5,1],[93.5,1],[94.5,0]],MET=[[0,0],[68.8,0],[70.6,1],[92.6,1],[94,0]],UNH=[[0,0],[80,0],[81,1],[92.6,1],[94,0]];
const CAM=[[0,[-.6,4.6,15.6,-.3,1.3,-.9]],[9.5,[-.2,4.6,14.8,0,1.3,-.9]],[14,[-1.8,3.9,7.6,HX,.35,-1]],[26,[2.2,3.9,7.4,HX,.35,-1]],[30,[-2.4,4.4,13,-1.4,.7,-.6]],[38,[-3.6,4.2,12.4,-2,.6,-.6]],
 [38.1,[4,10.5,18,-1.6,1.4,0]],[47,[1,9.6,17,-1.6,1.6,0]],[50.5,[4.6,6.4,12,-.6,2,.6]],[54.5,[-1.5,7.2,14,-4,2.4,0]],[58,[-5.6,6.6,13.4,-7.4,5.3,0]],[62,[-5.6,6.6,13.4,-7.4,5.3,0]],[66,[-1,9,18.5,-3.2,3,0]],[71,[2.2,5.4,17.6,3.1,3,1.5]],[91.5,[2.8,5.2,16.8,3.1,3,1.5]],[96,[1,9,20,-2.4,3.5,0]],[101,[-1.4,9,20.5,-2.6,3.7,0]]];
const VUP=3.4,JOIN=48.6;
export function mount(stage,opt){
 const {S,bt,A1,A2,sector,tube,ball,lab,put,board,off,shoot,size}=kit(stage,opt),T=opt.t,cv=stage.querySelector('canvas');
 const std=(c,m,r,o)=>new MeshStandardMaterial({color:c,metalness:m||0,roughness:r||.6,...o}),flat=c=>new MeshBasicMaterial({color:c});
 const C=new Group(),W=new Group();S.add(C,W);const inC=m=>(C.add(m),m);
 /* ---- one drop, cut open, with a hole that opens in the back wall ---- */
 const jk=std('#1b2a33'),sh=std('#8b99a1',.55,.42,{map:bt}),h1=-.16*Math.PI,h2=.12*Math.PI,W2=.95;
 for(const[r1,r2,m,e]of[[2.16,2.4,jk,.15],[2.05,2.15,sh,0]]){inC(sector(r1,r2,A1,A2,X0+.35+e,HX-W2,m));inC(sector(r1,r2,A1,A2,HX+W2,XR-.2-e,m));inC(sector(r1,r2,A1,h1,HX-W2,HX+W2,m));inC(sector(r1,r2,h2,A2,HX-W2,HX+W2,m))}
 const flap=[-1,1].map(d=>{const G=new Group();C.add(G);const a=d<0?HX-W2:HX,b=d<0?HX:HX+W2;G.add(sector(2.17,2.39,h1,h2,a,b,jk),sector(2.06,2.165,h1,h2,a,b,sh));return G});
 const cu=inC(new Mesh(new CylinderGeometry(.13,.13,XR-X0+.1,24),std('#d98246',.75,.28)));cu.rotation.z=Math.PI/2;cu.position.x=(X0+XR)/2;
 const up=tube(1900,.08,{}),nz=tube(1700,.06,{transparent:true});nz.m.material.emissive.copy(RED);nz.m.material.emissiveIntensity=.35;up.m.material.emissive.copy(UP);up.m.material.emissiveIntensity=.28;inC(up.m);inC(nz.m);
 /* outside signals: each beam is a wave on its own axis, from a source behind the cable to the shield */
 const beam=(x,c,sx,sy)=>{const G=new Group(),t=tube(420,.045,{});G.add(t.m);C.add(G);t.m.material.emissive.copy(c);t.m.material.emissiveIntensity=.4;const a=new Vector3(x+sx,sy,-6),b=new Vector3(x,.25,-2.4),d=b.clone().sub(a),len=d.length();G.position.copy(a);G.quaternion.setFromUnitVectors(new Vector3(1,0,0),d.normalize());return{t,len,a,c}};
 const BM=[beam(-4.2,RED,-.7,4.3),beam(HX,RED,.5,4.6),beam(4.6,RED,.9,4.2)],leak=beam(HX,UP,-2.7,4.4),src=BM.map(b=>{const m=ball(.22,'#ff3535');m.position.copy(b.a);return inC(m)});
 /* ---- the street ---- */
 const g=new GridHelper(44,44,'#1d3a49','#142b37');g.position.y=-.01;W.add(g);const add=(geo,m,x,y,z)=>{const o=new Mesh(geo,m);o.position.set(x,y,z);W.add(o);return o};
 const wall=std('#3a5262'),roof=std('#22343f'),wood=std('#5b4636'),metal=std('#9aa8af',.5,.4),black=std('#0d1519');
 const curve=(p,q,s)=>new CatmullRomCurve3([p,p.clone().lerp(q,.5).add(new Vector3(0,-s,0)),q]);
 const wire=(c,r,m)=>{const o=new Mesh(new TubeGeometry(c,24,r,7),m);W.add(o);return o};
 [NODE[0],...TAPS].forEach(x=>add(new CylinderGeometry(.08,.11,3.9,10),wood,x,1.95,-.12));
 wire(new CatmullRomCurve3([new Vector3(...NODE),...TAPS.map(x=>new Vector3(x,3.6,0))]),.06,metal);
 add(new BoxGeometry(1,.6,.5),metal,NODE[0],3.6,0);TAPS.forEach(x=>add(new BoxGeometry(.42,.3,.3),metal,x,3.52,0));
 const HS=[];TAPS.forEach((tx,ti)=>[[-1.45,1],[1.45,1],[-1.45,-1],[1.45,-1]].forEach(([dx,sz])=>{const x=tx+dx,z=sz*3.8,b=add(new BoxGeometry(1.7,1.15,1.5),wall,x,.575,z);const rf=add(new CylinderGeometry(.01,1.28,.75,4),roof,x,1.52,z);rf.rotation.y=Math.PI/4;rf.scale.set(1,1,.92);
  const win=[-.45,.45].map(d=>add(new PlaneGeometry(.34,.4),flat('#2fd08a'),x+d,.62,z+.76));const st=add(new SphereGeometry(.11,16,12),flat('#2fd08a'),x,2.15,z),p=new Vector3(tx,3.45,sz*.15),q=new Vector3(x-dx*.4,1.1,z-sz*.78),cu=curve(p,q,.3);
  const h={x,z,ti,win,st,p,q,cu,w:null};h.w=wire(cu,.028,black);const pts=cu.getPoints(16).reverse();pts.push(new Vector3(tx,3.6,0));for(let k=ti-1;k>=0;k--)pts.push(new Vector3(TAPS[k],3.6,0));pts.push(new Vector3(...NODE));const ac=[0];for(let i=1;i<pts.length;i++)ac.push(ac[i-1]+pts[i].distanceTo(pts[i-1]));h.path=d=>{if(d>=ac[ac.length-1])return null;let i=1;while(ac[i]<d)i++;return pts[i-1].clone().lerp(pts[i],(d-ac[i-1])/(ac[i]-ac[i-1]))};h.len=ac[ac.length-1];HS.push(h)}));
 const MINE=5,me=HS[MINE],ORDER=[MINE,2,8,11,0,7];
 const hood=me.w;hood.material=std('#d8e2e6',.1,.6);const mtr=new Group();W.add(mtr);mtr.add(new Mesh(new BoxGeometry(.62,.9,.16),std('#f0b429')));const sc0=new Mesh(new PlaneGeometry(.44,.42),flat('#7fb4ff'));sc0.position.set(0,.14,.09);mtr.add(sc0);
 const gb=add(new BoxGeometry(.24,.2,.2),std('#d7b25a',.4,.5),me.q.x,me.q.y,me.q.z),term=add(new CylinderGeometry(.07,.07,.2,12),flat('#ffc94d'),me.q.x+.1,me.q.y,me.q.z+.14),lead=wire(new CatmullRomCurve3([me.q.clone(),me.q.clone().add(new Vector3(.4,-.12,.02)),new Vector3(me.q.x+.62,.72,me.q.z+.03)]),.03,black);term.rotation.x=Math.PI/2;
 const crack=ball(.13,'#ff3535');W.add(crack);
 const N=420,pt=new InstancedMesh(new SphereGeometry(.075,10,8),new MeshBasicMaterial(),N),M=new Matrix4();pt.frustumCulled=false;pt.setColorAt(0,OK);W.add(pt);
 const br=board(0);W.add(br);br.position.set(NODE[0],6.35,0);br.rotation.y=Math.PI/2-.12;br.scale.setScalar(1.12);
 const cl=new InstancedMesh(new SphereGeometry(.036,10,8),new MeshBasicMaterial(),400);cl.frustumCulled=false;cl.setColorAt(0,GOOD);br.add(cl);const SM=[...Array(400)].map((_,i)=>[LV[Math.floor(rnd(i+900)*4)]*K,LV[Math.floor(rnd(i+1900)*4)]*K,gau(i+2900),gau(i+3900)]);
 /* ingress graph, 5 to 85 MHz */
 const G=new Group();W.add(G);G.position.set(5.5,3.75,1.2);G.rotation.y=-.1;const NB=130,bars=new InstancedMesh(new BoxGeometry(1,1,.02),new MeshBasicMaterial({color:'#7fb4ff'}),NB),GW=5.4,Y=d=>(d+60)/40*3;bars.frustumCulled=false;G.add(bars);
 const plate=new Mesh(new PlaneGeometry(GW+.3,3.3),new MeshBasicMaterial({color:'#0e2733'}));plate.position.set(0,1.5,-.06);G.add(plate);[[-40,'#ffc94d'],[-30,'#ff5a5a']].forEach(([d,c])=>{const m=new Mesh(new BoxGeometry(GW+.1,.03,.02),flat(c));m.position.set(0,Y(d),.05);G.add(m)});
 const SP=[[7.1,.86,.7],[14.2,.8,.55],[21.2,.7,.5],[27.2,1,.6],[28.5,.6,.5],[51,.45,1.1]];
 const lv=(f,z,t,j)=>{let v=0;SP.forEach(([c,a,w])=>{v=Math.max(v,a*Math.exp(-(((f-c)/w)**2)))});v=Math.max(v,.5*Math.exp(-f/16));return FLOOR+1.6*(rnd(j+Math.floor(t*7)*131)-.5)+28*z*v};
 const lb={t:lab(),n:lab('r'),l:lab('u'),s:[lab('r'),lab('r'),lab('r')],nd:lab(),y:lab('y'),h:lab(),m:lab('y'),a:lab(),b:lab('y'),c:lab('r'),d:lab(),g:lab('y')};let wk='';
 function draw(o){const{t,s,ph}=o,z=o.hole,town=o.town;cv.style.opacity=o.fade<1?o.fade:'';lb.t.parentNode.style.opacity=o.fade;C.visible=!town;W.visible=town;
  const wp=[],P=(e,v,x,on)=>wp.push([e,v,x,on]);
  if(!town){
   flap[0].position.x=-.62*z;flap[1].position.x=.62*z;flap.forEach(f=>{f.scale.setScalar(1)});
   const amp=n=>LV[Math.floor(rnd(n+7)*4)]*K,env=u=>{const n=Math.floor(u),f=u-n,w=.05,a=[amp(n),amp(n+.5)];const mix=(m,k)=>{a[0]+=(amp(m)-a[0])*k;a[1]+=(amp(m+.5)-a[1])*k};if(f>1-w)mix(n+1,sm((f-1+w)/(2*w)));else if(f<w)mix(n-1,.5-(sm((f+w)/(2*w))-.5));return a};
   up.set((x,p,c)=>{const e=env(s-(XR-x)/L),a=TAU*(ph-2.4*(XR-x)/L),q=Math.cos(a),r=Math.sin(a);p[0]=e[0]*q-e[1]*r;p[1]=e[0]*r+e[1]*q;c.copy(UP)});
   const jag=(v,k)=>Math.sin(v*5.1+k)*.5+Math.sin(v*11.7+k*2.3)*.42+Math.sin(v*23.3+k*4.1)*.34+Math.sin(v*37+k)*.2,go=(t-12)*2.3;
   nz.m.visible=z>.03;if(nz.m.visible){nz.m.material.opacity=1;nz.set((x,p,c)=>{const d=Math.abs(x-HX),f=o.free?1:sm((go-d)/.5),v=t*2.6-d,k=.62*z*f*(x>HX?.55:1);p[0]=jag(v,1)*k;p[1]=jag(v,2.7)*k;c.copy(RED)})}
   BM.forEach((b,i)=>{const inn=i===1?z*2.2:0,e=b.len+inn;b.t.m.visible=true;b.t.set((x,p,c)=>{const q=(x/e);const v=x-t*2.6;p[0]=0;p[1]=Math.sin(v*(i===2?9:5)+(i===2?Math.sin(v*3)*2:0))*.3*sm(q*6)*sm((e-x)/.35);c.copy(RED)},0,e);P(lb.s[i],b.a.clone().add(new Vector3(0,.6,0)),T.src[i],true)});
   leak.t.m.visible=o.out>.02;if(leak.t.m.visible)leak.t.set((x,p,c)=>{const v=x+t*2.6;p[0]=0;p[1]=Math.sin(v*4)*.26*sm(x/1)*o.out;c.copy(UP)},leak.len*(1-.92*o.out),leak.len);P(lb.l,leak.a.clone().lerp(new Vector3(HX,.25,-2.4),.42).add(new Vector3(-.9,0,0)),T.leak,o.out>.6);
   P(lb.t,new Vector3(X0+1.4,-2.8,1),T.tap,!o.near);P(lb.d,new Vector3(XR-2,-2.8,1),T.home,!o.near);P(lb.h,new Vector3(-.6,-2.8,1),T.up,!o.near&&z<.1);P(lb.n,new Vector3(-.9,-2.8,1),T.noise,!o.near&&z>.5&&(o.free||go>4));
  }else{
   const L0=o.leak,down=o.dir==='down',dirt=o.dirty;let c=0;const dot=(v,col,k=1)=>{if(v&&c<N){pt.setMatrixAt(c,M.makeScale(k,k,k).setPosition(v.x,v.y,v.z));pt.setColorAt(c++,col)}};
   HS.forEach((h,i)=>{if(i===MINE&&o.met>.05)return;for(let k=0;k<4;k++){const gap=h.len/4*1,d=((t*VUP+k*h.len/4+rnd(i+3)*3)%h.len);dot(h.path(down?h.len-d-.001:d),down?DN:UP)}});
   ORDER.slice(0,L0).forEach((hi,q)=>{const h=HS[hi];if(hi===MINE&&o.met>.05)return;const st=h.len*(q||o.inside?0:0)+.9,fr=o.free?99:(t-JOIN)*VUP;for(let k=0;k<22;k++){const d=((t*VUP+k*(h.len/22))%h.len);if(d<st||d-st>fr)continue;const v=h.path(d);if(v){v.x+=(rnd(k+Math.floor(t*14))-.5)*.16;v.y+=(rnd(k*3+Math.floor(t*14))-.5)*.2+.06;v.z+=(rnd(k*5+Math.floor(t*14))-.5)*.16;dot(v,RED,.5+.75*z)}}});
   pt.count=c;pt.instanceMatrix.needsUpdate=true;pt.instanceColor.needsUpdate=true;
   const bad=sm((o.sig-.08)/.1),col=new Color().copy(OK).lerp(new Color('#ff8a3d'),bad);HS.forEach(h=>{h.st.material.color.copy(col);h.win.forEach(w=>w.material.color.copy(col).multiplyScalar(.75))});
   /* the drop: on the tap, or moved to the meter */
   const a=me.p.clone().lerp(new Vector3(me.p.x+1.35,3.05,1.15),o.met),kk=o.met.toFixed(3);mtr.position.set(a.x,a.y+.45,a.z+.02);mtr.scale.setScalar(Math.max(.001,o.met));if(kk!==wk){wk=kk;hood.geometry.dispose();hood.geometry=new TubeGeometry(curve(a,me.q,.3),24,.034,7)}
   gb.visible=term.visible=o.scan>.01||o.met>.01;term.visible=o.unh>.5;lead.visible=o.unh<.5;
   const mid=o.inside?new Vector3(me.x,.75,me.z+.85):curve(a,me.q,.3).getPoint(.55);crack.visible=z>.05&&L0>0;crack.position.copy(mid);crack.scale.setScalar((1+.25*Math.sin(t*7))*(.6+.5*z));
   /* node board */
   const showN=o.node;br.visible=showN;if(showN){let m=0;for(let i=0;i<400;i++){const w=SM[i],I=w[0]+w[2]*o.sig,Q=w[1]+w[3]*o.sig,h=v=>Math.max(-3,Math.min(3,2*Math.floor(v/K/2)+1)),x=Math.abs(h(I)*K-w[0])>.01||Math.abs(h(Q)*K-w[1])>.01;if(x)m++;cl.setMatrixAt(i,M.makeTranslation(-.05,Q,I));cl.setColorAt(i,x?BAD:GOOD)}cl.count=400;cl.instanceMatrix.needsUpdate=cl.instanceColor.needsUpdate=true;o.miss=m/400}
   /* graph */
   G.visible=o.scan>.01;let mx=-99;if(G.visible){const zz=dirt?z:0;G.scale.set(1,Math.max(.01,o.scan),1);for(let i=0;i<NB;i++){const f=5+80*(i+.5)/NB,v=lv(f,zz,t,i);mx=Math.max(mx,v);const y=Y(v);bars.setMatrixAt(i,M.makeScale(GW/NB*.8,y,1).setPosition((i+.5)/NB*GW-GW/2,y/2,0))}bars.count=NB;bars.instanceMatrix.needsUpdate=true}
   const pk=dirt?Math.round(FLOOR+28*z):FLOOR;G.updateMatrixWorld();br.updateMatrixWorld();const gl=(x,y)=>G.localToWorld(new Vector3(x,y,.1)),on=o.scan>.9;
   P(lb.a,gl(GW/2-1.35,3.42),T.graph,on&&stage.clientWidth>=600);P(lb.b,gl(GW/2-.5,Y(-40)+.2),'−40',on);P(lb.c,gl(GW/2-.5,Y(-30)+.2),'−30',on);P(lb.m,gl(-GW/2+.8,3.42),'Max: '+String(pk).replace('-','−'),on);
   P(lb.nd,new Vector3(NODE[0],4.35,0),T.node,!on);P(lb.d,br.localToWorld(new Vector3(0,H+.3,0)),T.hears,showN&&!on);P(lb.h,new Vector3(me.x+.3,2.55,me.z),T.mine,!on&&z>.05&&(o.free||t>49)&&L0>0);P(lb.y,new Vector3(a.x-.9,a.y+1.2,a.z),T.meter,on);P(lb.g,new Vector3(me.q.x-.2,me.q.y-.38,me.q.z+.6),o.unh>.5?T.off:T.gb,on);P(lb.n,new Vector3(mid.x-.8,mid.y+.1,mid.z+.4),T.hole,on&&crack.visible&&!o.inside)}
  shoot(o.cam,o.town&&stage.clientWidth<700?o.scan:0);const used=new Set(wp.map(q=>q[0]));Object.values(lb).flat().forEach(e=>{if(!used.has(e))put(e,0,0,0,'',false)});wp.forEach(([e,v,x,on])=>put(e,v.x,v.y,v.z,x,!!on));
  return{miss:o.miss||0}}
 return{size,off,draw,film(t){return draw({t,s:t*.3+20,ph:t*.3*2.4,hole:key(HOLE,t),fade:key(FADE,t),out:key(OUT,t),town:t>38.05,near:t>11&&t<28.5,leak:t>JOIN&&t<90.4?1:0,dir:t<43?'down':'up',met:key(MET,t),unh:key(UNH,t),scan:key(SCN,t),sig:key(SIG,t),dirty:t<90.2,inside:0,node:t>53.5&&t<69.5||t>94,cam:key(CAM,t)})}}
}
