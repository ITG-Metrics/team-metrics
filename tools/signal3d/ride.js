/* Course 1.5: 3D ride of the signal down the coax. */
import {Color,Vector3,Mesh,MeshStandardMaterial,MeshBasicMaterial,CylinderGeometry,TorusGeometry,SphereGeometry,InstancedMesh,Matrix4} from 'three';
import {X0,XR,L,K,LV,GB,TAU,H,COL,PLAIN,BAD,GOOD,PHASE,FREQ,rnd,gau,sm,key,kit} from './kit.js';
const M0=7;
const SEQ=[[3,2],[0,2],[2,1],[0,0],[3,3],[1,2],[3,0],[2,3],[0,3],[1,0],[2,2],[3,1]];
const sym=n=>{const q=n<M0?null:(n-M0<SEQ.length?SEQ[n-M0]:[Math.floor(rnd(n)*4),Math.floor(rnd(n+.5)*4)]);return q?{i:LV[q[0]]*K,q:LV[q[1]]*K,b:GB[q[0]]+GB[q[1]],c:COL[(n-M0)%4]}:{i:1.15,q:0,b:'',c:PLAIN}};
/* ---- the film: [time, value] keys ---- */
export const DUR=84,CH=[0,11,25,39,49,67];
const RATE=[[0,.3],[24,.3],[25.2,.13],[38,.13],[39.5,.36],[52,.36],[53,.1],[65.5,.1],[68,.6],[84,.6]];
const TURNS=[[0,1.5],[13.6,1.5],[14.6,4.5],[15.3,4.5],[16.3,1.5],[18.9,1.5],[20,7],[22.4,7],[24.6,3]]; /* follows the voice: more twists, down at 35 MHz, up near 1,000 */
const FLAT=[[0,0],[4.5,0],[7.5,1]];
const NOISE=[[0,0],[73.5,0],[79,.21]];
const CLOUD=[[0,0],[67.5,0],[73,400]];
const CLOCK=[[0,0],[54,0],[55,1],[67,1],[68.5,0]];
const GHOST=[[0,0],[21.4,0],[22.4,1],[24,1],[25,0]];
const BX=[[0,9.6],[67,9.6],[70,13]],BYAW=[[0,.8],[66.5,.8],[70,0]];
const CAM=[ /* x,y,z, look x,y,z */
 [0,[-.5,.6,15.5,-.5,0,0]],[4.5,[-.5,.6,15.5,-.5,0,0]],[9,[-10,5,11.5,-1,-.3,0]],[12,[-4,3.6,12.5,-.5,-.2,0]],[21,[2.5,3.6,12.5,0,-.2,0]],[25,[-6.5,3.8,10.5,-3,0,0]],
 [27.5,[-13.2,2.7,6.2,-5.4,.05,0]],[37,[-12,3,7.8,-4.6,0,0]],[41,[-5.5,3.4,11,-1.2,0,0]],[48,[3,3.4,11,1.8,0,0]],[51,[2.2,3,10.4,6.6,.1,0]],[58,[2.8,2.3,9.4,7.6,.1,0]],[66,[3.4,2,8.6,8,.1,0]],[70.5,[6.45,.5,1.3,13,0,0]],[84,[6.7,.25,.5,13,0,0]]];
const DT=.02,TS=[],TP=[];(()=>{let s=0,p=0;for(let i=0;i<=DUR/DT+1;i++){TS.push(s);TP.push(p);const d=key(RATE,i*DT)*DT;s+=d;p+=key(TURNS,i*DT)*d}
 /* shift so data symbol M0 leaves the sender exactly on its dot */
 let k=TS.findIndex(v=>v>=M0),e=TP[k]+4*key(TURNS,k*DT);e-=Math.floor(e);for(let i=0;i<TP.length;i++)TP[i]-=e})();
const at=(T,t)=>{const f=Math.max(0,Math.min(T.length-1.001,t/DT)),i=Math.floor(f);return T[i]+(T[i+1]-T[i])*(f-i)};
export const debug={TS,at};

export function mount(stage,opt){
 const {S,bt,A1,A2,sector,tube,ball,arrow,arc,lab,put,board,off,shoot,size}=kit(stage,opt);
 sector(2.16,2.4,A1,A2,X0+.5,XR-.35,new MeshStandardMaterial({color:'#1b2a33',roughness:.6}));
 sector(2.05,2.15,A1,A2,X0+.35,XR-.2,new MeshStandardMaterial({color:'#8b99a1',map:bt,metalness:.55,roughness:.42}));
 const cop=new Mesh(new CylinderGeometry(.13,.13,XR-X0+.1,24),new MeshStandardMaterial({color:'#d98246',metalness:.75,roughness:.28}));cop.rotation.z=Math.PI/2;cop.position.x=(X0+XR)/2;S.add(cop);

 const main=tube(1900,.085,{}),gh=[tube(500,.045,{transparent:true,opacity:.6,depthWrite:false}),tube(1300,.045,{transparent:true,opacity:.6,depthWrite:false})];

 const bs=board(X0-.7),br=board(9.6);
 const ring=new Mesh(new TorusGeometry(1.86,.045,14,90),new MeshStandardMaterial({color:'#b9c8cf',metalness:.5,roughness:.35}));ring.rotation.y=Math.PI/2;ring.position.x=XR;S.add(ring);
 const tip=ball(.15,'#fff'),live=ball(.13,'#fff'),sd=ball(.15,'#fff'),aS=arrow('#fff'),aR=arrow(FREQ),bS=arrow('#fff'),bR=arrow(FREQ,.026),aA=arc(PHASE),bA=arc(PHASE),sS=arrow('#fff'),sA=arc(PHASE);
 const NC=400,cl=new InstancedMesh(new SphereGeometry(.036,10,8),new MeshBasicMaterial(),NC),st=new InstancedMesh(new SphereGeometry(.075,14,10),new MeshBasicMaterial(),24),M=new Matrix4();cl.frustumCulled=st.frustumCulled=false;cl.setColorAt(0,GOOD);st.setColorAt(0,GOOD);br.add(cl,st);
 const SM=[...Array(NC)].map((_,i)=>{const a=Math.floor(rnd(i+900)*4),b=Math.floor(rnd(i+1900)*4);return[LV[a]*K,LV[b]*K,gau(i+2900),gau(i+3900),rnd(i+4900)]});

 br.add(live,bS.G,bR.G,bA.m);
 br.add(live,bS.G,bR.G,bA.m);
 const LB=[0,1,2,3,4].map(()=>lab('bits')),lS=lab(),lM=lab(),lC=lab('f'),lG=lab('p'),lB=lab('bits big'),lZ=lab('a'),lQ=lab('bits'),lH=lab('f'),lI=lab('sg'),lJ=lab('sg');
 const bp=(z,y)=>br.localToWorld(new Vector3(-.05,y,z));

 const env=u=>{ /* complex size/angle at symbol position u, with a quick change between symbols */
  const n=Math.floor(u),f=u-n,a=sym(n);let i=a.i,q=a.q,w=.05;if(f>1-w){const b=sym(n+1),k=sm((f-1+w)/(2*w));i+=(b.i-i)*k;q+=(b.q-q)*k}else if(f<w){const b=sym(n-1),k=sm((f+w)/(2*w));i=b.i+(i-b.i)*k;q=b.q+(q-b.q)*k}return[i,q,a]};
 const T=opt.t;
 function draw(o){ /* o: s, ph, turns, flat, noise, cloud, clock, ghost, cam, drift, free */
  const {s,ph,turns,flat,noise}=o;
  const wob=(x,k)=>noise*.8*(Math.sin((s*L-x)*9.1+k*2)+Math.sin((s*L-x)*14.3+k*5)*.7+Math.sin((s*L-x)*23.7+k)*.5);
  main.set((x,p,c)=>{const e=env(s-(x-X0)/L),a=TAU*(ph-turns*(x-XR)/L),C=Math.cos(a),D=Math.sin(a);p[0]=(e[0]*C-e[1]*D+wob(x,1))*flat;p[1]=e[0]*D+e[1]*C+wob(x,2);c.copy(e[2].c)});
  gh.forEach((g,k)=>{g.m.visible=o.ghost>.01;if(!g.m.visible)return;const tn=k?8.5:1.3,A=k?.75:1.75,c0=k?COL[3]:COL[1];g.m.material.opacity=.6*o.ghost;g.set((x,p,c)=>{const a=TAU*(tn*(s-(x-XR)/L)+k*.3);p[0]=Math.cos(a)*A;p[1]=Math.sin(a)*A;c.copy(c0)})});
  const data=s>=M0,uR=s-(XR-X0)/L,e=env(uR),nR=Math.floor(uR),dR=uR>=M0;
  /* sender */
  const e0=env(s),c0=e0[2].c;bs.visible=o.free?!o.down:o.t>23.6;[sd,sS.G,sA.m].forEach(m=>m.visible=data&&bs.visible);
  if(data){sd.position.set(X0-.72,e0[1],e0[0]);[sd.material,sS.mt].forEach(m=>{m.color.copy(c0);m.emissive.copy(c0)});sS.set(X0-.72,e0[0],e0[1]);let d=Math.atan2(e0[1],e0[0]);if(d<0)d+=TAU;sA.set(X0-.74,0,d,.44)}
  /* the end of the cable */
  const a=TAU*ph,z=(e[0]*Math.cos(a)-e[1]*Math.sin(a)+wob(XR,1))*flat,y=e[0]*Math.sin(a)+e[1]*Math.cos(a)+wob(XR,2),c=e[2].c;
  const end=o.free||o.t>40;[tip.material,aS.mt,live.material,bS.mt].forEach(m=>{m.color.copy(c);m.emissive.copy(c)});
  ring.visible=br.visible=end;br.position.x=o.bx;br.rotation.y=o.byaw;br.scale.setScalar(1+.35*o.byaw);br.updateMatrixWorld();tip.visible=aS.G.visible=end&&dR&&!o.calm;tip.position.set(XR,y,z);aS.set(XR,z,y);
  const dr=o.drift||0,ca=Math.cos(dr),sa=Math.sin(dr),nI=gau(nR*3.1+7)*noise*.55,nQ=gau(nR*5.3+11)*noise*.55,li=e[0]*ca-e[1]*sa+nI,lq=e[0]*sa+e[1]*ca+nQ;
  const ck=o.clock>.02&&dR;aR.G.visible=aA.m.visible=ck&&!o.calm;bR.G.visible=bA.m.visible=bS.G.visible=ck&&o.cloud<30;live.visible=ck||(o.cloud>0&&o.cloud<30);
  let gap=Math.atan2(lq,li);if(gap<0)gap+=TAU;
  if(ck){aR.set(XR,Math.cos(a-dr)*1.78*o.clock,Math.sin(a-dr)*1.78*o.clock);aA.set(XR-.02,a-dr,gap*o.clock,.62);bR.set(-.05,1.5*o.clock,0);bA.set(-.06,0,gap*o.clock,.5);bS.set(-.05,li*o.clock,lq*o.clock)}
  live.position.set(-.05,lq,li);
  /* dots already landed */
  let q=0;if(!o.free&&o.cloud<1&&o.clock>.5)for(let n=Math.max(M0,nR-20);n<nR;n++){const w=sym(n);if(n<9)continue;st.setMatrixAt(q,M.makeTranslation(-.03,w.q,w.i));st.setColorAt(q++,w.c)}st.count=q;st.instanceMatrix.needsUpdate=true;st.instanceColor.needsUpdate=true;
  const n=Math.round(o.cloud);let bad=0;for(let i=0;i<n;i++){const w=SM[i],r=(o.spin||0)*(w[4]),cr=Math.cos(r),sr=Math.sin(r),I=w[0]*cr-w[1]*sr+w[2]*noise,Q=w[0]*sr+w[1]*cr+w[3]*noise,h=v=>Math.max(-3,Math.min(3,2*Math.floor(v/K/2)+1)),x=Math.abs(h(I)*K-w[0])>.01||Math.abs(h(Q)*K-w[1])>.01;if(x)bad++;cl.setMatrixAt(i,M.makeTranslation(-.05,Q,I));cl.setColorAt(i,x?BAD:GOOD)}
  cl.count=n;cl.instanceMatrix.needsUpdate=true;if(cl.instanceColor)cl.instanceColor.needsUpdate=true;
  shoot(o.cam,sm((o.bx-10.5)/2.5));
  for(let i=0;i<5;i++){const m=Math.floor(s)-i,mid=X0+(s-m-.5)*L,w=sym(m);put(LB[i],mid,2.25,0,w.b,m>=M0&&mid>X0+.5&&mid<XR-.3&&(!o.t||o.t<66)&&!o.hideBits&&!o.down,'#'+w.c.getHexString())}
  const zI=!o.free&&o.t>27&&o.t<38&&data;put(lS,X0-.7,H+.3,0,T.sender,bs.visible&&(o.free||o.t>25));{const b=bp(0,H+.32);put(lM,b.x,b.y,b.z,T.sees,end&&!o.down&&(o.free||o.t>50))}
  put(lC,XR,Math.sin(a-dr)*2.15,Math.cos(a-dr)*2.15,T.clock,ck&&!o.free&&o.clock>.6);
  /* both arrows named, on the cable and on the grid, while they are being explained (Dec 24) */
  {const n=ck&&!o.free&&o.cloud<30&&o.clock>.6,b=bp(1.05,-.26),d=bp(li+(li<0?.62:0),lq-.46),w=Math.hypot(y,z)||1;put(lH,b.x,b.y,b.z,T.hold,n);put(lI,d.x,d.y,d.z,T.sig,n);put(lJ,XR,y+.42*y/w,z+.42*z/w,T.sig,n&&innerWidth>700)}
  {put(lG,X0-.72,-.98,0,T.angle,zI&&o.t>30.5);put(lZ,X0-.72,-.6,0,T.size,zI&&o.t>30.5);put(lQ,X0-.72,e0[1]+.42,e0[0],e0[2].b,data&&!o.free&&o.t<39.5,'#'+c0.getHexString())}
  {const b=bp(li,lq+.4);put(lB,b.x,b.y,b.z,sym(nR).b,ck&&o.cloud<30&&!o.free&&o.t>60,'#'+c.getHexString())}
  return{bad:n?bad/n:0}}
 return{size,off,draw,film(t){return draw({t,s:at(TS,t),ph:at(TP,t),turns:key(TURNS,t),flat:key(FLAT,t),noise:key(NOISE,t),cloud:key(CLOUD,t),clock:key(CLOCK,t),ghost:key(GHOST,t),cam:key(CAM,t),bx:key(BX,t),byaw:key(BYAW,t),calm:t>68.5,hideBits:t>50&&t<67})}}
}
