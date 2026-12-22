/* Course 1.5: 3D ride of the signal down the coax. Source: tools/signal3d/src.js. Build: see tools/signal3d/README.md */
import {WebGLRenderer,Scene,PerspectiveCamera,Color,Fog,Vector3,Mesh,MeshStandardMaterial,MeshBasicMaterial,BufferGeometry,BufferAttribute,CylinderGeometry,ExtrudeGeometry,Shape,SphereGeometry,TorusGeometry,PlaneGeometry,InstancedMesh,Matrix4,Group,DirectionalLight,HemisphereLight,PMREMGenerator,DoubleSide,LineSegments,LineBasicMaterial,DynamicDrawUsage,SRGBColorSpace,CanvasTexture,RepeatWrapping} from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';

const X0=-7,XR=6,L=3.25,XB=8.6,M0=7,K=1.15/3,LV=[-3,-1,1,3],GB=['00','01','11','10'],TAU=Math.PI*2;
const COL=['#18c97c','#ffb41f','#ff4f93','#4f82ff'].map(c=>new Color(c)),PLAIN=new Color('#c9d6dc'),BAD=new Color('#ff4d5e'),GOOD=new Color('#3ddc97');
const PHASE='#56c8d6',FREQ='#a78bfa';
const SEQ=[[3,2],[0,2],[2,1],[0,0],[3,3],[1,2],[3,0],[2,3],[0,3],[1,0],[2,2],[3,1]];
const rnd=i=>{let x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const gau=i=>Math.sqrt(-2*Math.log(rnd(i)+1e-9))*Math.cos(TAU*rnd(i+.37));
const sym=n=>{const q=n<M0?null:(n-M0<SEQ.length?SEQ[n-M0]:[Math.floor(rnd(n)*4),Math.floor(rnd(n+.5)*4)]);return q?{i:LV[q[0]]*K,q:LV[q[1]]*K,b:GB[q[0]]+GB[q[1]],c:COL[(n-M0)%4]}:{i:1.15,q:0,b:'',c:PLAIN}};
const sm=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
const key=(k,t)=>{if(t<=k[0][0])return k[0][1];for(let i=1;i<k.length;i++)if(t<k[i][0]){const a=k[i-1],b=k[i],u=sm((t-a[0])/(b[0]-a[0]));return Array.isArray(a[1])?a[1].map((v,j)=>v+(b[1][j]-v)*u):a[1]+(b[1]-a[1])*u}return k[k.length-1][1]};

/* ---- the film: [time, value] keys ---- */
export const DUR=84,CH=[0,11,25,39,49,67];
const RATE=[[0,.3],[24,.3],[25.2,.13],[38,.13],[39.5,.36],[52,.36],[53,.1],[65.5,.1],[68,.6],[84,.6]];
const TURNS=[[0,1.5],[13,1.5],[16,3],[17,3],[20,7],[21.6,7],[24,3]];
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
 const cv=stage.querySelector('canvas'),lay=stage.querySelector('.s3-lab');
 const R=new WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});
 R.outputColorSpace=SRGBColorSpace;
 const S=new Scene();S.background=new Color('#081721');S.fog=new Fog('#081721',19,40);
 const pm=new PMREMGenerator(R);S.environment=pm.fromScene(new RoomEnvironment(),.04).texture;S.environmentIntensity=.3;
 const cam=new PerspectiveCamera(32,1.7,.1,80);
 S.add(new HemisphereLight('#cfe6f2','#0a1922',.9));const sun=new DirectionalLight('#fff',1.9);sun.position.set(-4,9,8);S.add(sun);

 /* cut-open coax: each layer is a real solid with a cut face */
 const sector=(r1,r2,a,b,x1,x2,m)=>{const h=new Shape();h.absarc(0,0,r2,a,b,false);h.absarc(0,0,r1,b,a,true);const g=new ExtrudeGeometry(h,{depth:x2-x1,bevelEnabled:false,curveSegments:48});g.rotateY(Math.PI/2);const o=new Mesh(g,m);o.position.x=x1;S.add(o);return o};
 /* after rotateY(+90) shape x becomes -z, so 0..PI/2 is back-top; keep the back and the bottom */
 const A1=-.62*Math.PI,A2=.2*Math.PI;
 const tx=document.createElement('canvas');tx.width=tx.height=64;const g2=tx.getContext('2d');g2.fillStyle='#76858d';g2.fillRect(0,0,64,64);g2.lineWidth=7;for(let k=-64;k<128;k+=16){g2.strokeStyle='#84939b';g2.beginPath();g2.moveTo(k,0);g2.lineTo(k+64,64);g2.stroke();g2.strokeStyle='#6a7982';g2.beginPath();g2.moveTo(k+64,0);g2.lineTo(k,64);g2.stroke()}
 const bt=new CanvasTexture(tx);bt.wrapS=bt.wrapT=RepeatWrapping;bt.repeat.set(2.2,2.2);bt.colorSpace=SRGBColorSpace;
 sector(2.16,2.4,A1,A2,X0+.5,XR-.35,new MeshStandardMaterial({color:'#1b2a33',roughness:.6}));
 sector(2.05,2.15,A1,A2,X0+.35,XR-.2,new MeshStandardMaterial({color:'#8b99a1',map:bt,metalness:.55,roughness:.42}));
 const cop=new Mesh(new CylinderGeometry(.13,.13,XR-X0+.1,24),new MeshStandardMaterial({color:'#d98246',metalness:.75,roughness:.28}));cop.rotation.z=Math.PI/2;cop.position.x=(X0+XR)/2;S.add(cop);

 /* corkscrew tubes, rebuilt every frame */
 const tube=(N,r,o)=>{const Q=7,g=new BufferGeometry(),P=new Float32Array(N*Q*3),NO=new Float32Array(N*Q*3),C=new Float32Array(N*Q*3),ix=[];
  for(let i=0;i<N-1;i++)for(let j=0;j<Q;j++){const a=i*Q+j,b=i*Q+(j+1)%Q;ix.push(a,a+Q,b,b,a+Q,b+Q)}
  [['position',P],['normal',NO],['color',C]].forEach(([k,a])=>g.setAttribute(k,new BufferAttribute(a,3).setUsage(DynamicDrawUsage)));g.setIndex(ix);
  const m=new Mesh(g,new MeshStandardMaterial({vertexColors:true,side:DoubleSide,roughness:.35,metalness:.05,emissive:'#fff',emissiveIntensity:0,...o}));m.frustumCulled=false;S.add(m);
  const px=new Float32Array(N),py=new Float32Array(N),pz=new Float32Array(N);
  return{m,set(f){const c=new Color(),o3=[0,0,0];for(let i=0;i<N;i++){const x=X0+(XR-X0)*i/(N-1);f(x,o3,c);px[i]=x;py[i]=o3[1];pz[i]=o3[0];for(let j=0;j<Q;j++){const k=(i*Q+j)*3;C[k]=c.r;C[k+1]=c.g;C[k+2]=c.b}}
   for(let i=0;i<N;i++){const a=Math.max(0,i-1),b=Math.min(N-1,i+1);let tx=px[b]-px[a],ty=py[b]-py[a],tz=pz[b]-pz[a],l=Math.hypot(tx,ty,tz)||1;tx/=l;ty/=l;tz/=l;
    /* n = X x T, b = T x n */let nx=0,ny=-tz,nz=ty,ln=Math.hypot(ny,nz);if(ln<.02){ny=1;nz=0;ln=1}ny/=ln;nz/=ln;const bx=ty*nz-tz*ny,by=tz*nx-tx*nz,bz=tx*ny-ty*nx;
    for(let j=0;j<Q;j++){const w=TAU*j/Q,cw=Math.cos(w),sw=Math.sin(w),k=(i*Q+j)*3,ax=nx*cw+bx*sw,ay=ny*cw+by*sw,az=nz*cw+bz*sw;NO[k]=ax;NO[k+1]=ay;NO[k+2]=az;P[k]=px[i]+ax*r;P[k+1]=py[i]+ay*r;P[k+2]=pz[i]+az*r}}
   ['position','normal','color'].forEach(k=>g.attributes[k].needsUpdate=true)}}};
 const main=tube(1900,.085,{}),gh=[tube(500,.045,{transparent:true,opacity:.6,depthWrite:false}),tube(1300,.045,{transparent:true,opacity:.6,depthWrite:false})];

 /* boards: the 16 spots */
 const H=4*K;
 const board=x=>{const G=new Group();G.position.x=x;S.add(G);
  const p=new Mesh(new PlaneGeometry(H*2,H*2),new MeshBasicMaterial({color:'#12303d',transparent:true,opacity:.62,side:DoubleSide,depthWrite:false}));p.rotation.y=-Math.PI/2;p.position.x=.04;G.add(p);
  const seg=[],ln=(a,b,c,d)=>seg.push(0,b,a,0,d,c);for(let i=-2;i<=2;i++){const v=i*2*K;ln(-H,v,H,v);ln(v,-H,v,H)}
  const g=new BufferGeometry();g.setAttribute('position',new BufferAttribute(new Float32Array(seg),3));G.add(new LineSegments(g,new LineBasicMaterial({color:'#5c8294',transparent:true,opacity:.8})));
  const d=new InstancedMesh(new SphereGeometry(.05,14,10),new MeshBasicMaterial({color:'#9db6c1'}),16),m=new Matrix4();LV.forEach((a,i)=>LV.forEach((b,j)=>d.setMatrixAt(i*4+j,m.makeTranslation(-.01,b*K,a*K))));G.add(d);return G};
 const bs=board(X0-.7),br=board(XB);
 const ball=(r,c)=>{const m=new Mesh(new SphereGeometry(r,24,16),new MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:.3,roughness:.4}));S.add(m);return m};
 const arrow=(c,r=.035)=>{const G=new Group(),mt=new MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:.35,roughness:.5}),a=new Mesh(new CylinderGeometry(r,r,1,12),mt),h=new Mesh(new CylinderGeometry(0,r*2.9,1,16),mt);G.add(a,h);S.add(G);
  return{G,mt,set(x,z,y){const l=Math.hypot(z,y)||.001,q=Math.min(.24,l*.5);G.position.set(x,0,0);G.rotation.x=Math.atan2(z,y);a.scale.y=l-q;a.position.y=(l-q)/2;h.scale.y=q;h.position.y=l-q/2}}};
 const arc=c=>{const N=48,g=new BufferGeometry(),P=new Float32Array((N+1)*6),ix=[];for(let i=0;i<N;i++){const a=i*2;ix.push(a,a+1,a+2,a+1,a+3,a+2)}g.setAttribute('position',new BufferAttribute(P,3));g.setIndex(ix);const m=new Mesh(g,new MeshBasicMaterial({color:c,side:DoubleSide,transparent:true,opacity:.75,depthWrite:false}));m.frustumCulled=false;S.add(m);
  return{m,set(x,a0,d,r){for(let i=0;i<=N;i++){const a=a0+d*i/N;[[r*.72,0],[r,3]].forEach(([q,o])=>{P[i*6+o]=x;P[i*6+o+1]=Math.sin(a)*q;P[i*6+o+2]=Math.cos(a)*q})}g.attributes.position.needsUpdate=true}}};
 const ring=new Mesh(new TorusGeometry(1.86,.045,14,90),new MeshStandardMaterial({color:'#b9c8cf',metalness:.5,roughness:.35}));ring.rotation.y=Math.PI/2;ring.position.x=XR;S.add(ring);
 const tip=ball(.15,'#fff'),live=ball(.13,'#fff'),sd=ball(.15,'#fff'),aS=arrow('#fff'),aR=arrow(FREQ),bS=arrow('#fff'),bR=arrow(FREQ,.026),aA=arc(PHASE),bA=arc(PHASE),sS=arrow('#fff'),sA=arc(PHASE);
 const NC=400,cl=new InstancedMesh(new SphereGeometry(.036,10,8),new MeshBasicMaterial(),NC),st=new InstancedMesh(new SphereGeometry(.075,14,10),new MeshBasicMaterial(),24),M=new Matrix4();cl.frustumCulled=st.frustumCulled=false;cl.setColorAt(0,GOOD);st.setColorAt(0,GOOD);br.add(cl,st);
 const SM=[...Array(NC)].map((_,i)=>{const a=Math.floor(rnd(i+900)*4),b=Math.floor(rnd(i+1900)*4);return[LV[a]*K,LV[b]*K,gau(i+2900),gau(i+3900),rnd(i+4900)]});

 br.add(live,bS.G,bR.G,bA.m);
 /* text labels that follow the scene */
 const lab=(c)=>{const e=document.createElement('span');e.className='s3-t '+(c||'');lay.appendChild(e);return e};
 const LB=[0,1,2,3,4].map(()=>lab('bits')),lS=lab(),lM=lab(),lC=lab('f'),lG=lab('p'),lB=lab('bits big'),lZ=lab('a'),lQ=lab('bits');
 const v3=new Vector3();let W=1,HH=1;
 const bp=(z,y)=>br.localToWorld(new Vector3(-.05,y,z));
 const put=(e,x,y,z,txt,on,col)=>{if(!on){e.style.opacity=0;return}v3.set(x,y,z).project(cam);if(v3.z>1||Math.abs(v3.x)>.97||Math.abs(v3.y)>.95){e.style.opacity=0;return}if(e._t!==txt)e.textContent=e._t=txt;e.style.opacity=on===true?1:on;e.style.transform=`translate(-50%,-50%) translate(${((v3.x+1)/2*W).toFixed(1)}px,${((1-v3.y)/2*HH).toFixed(1)}px)`;if(col)e.style.setProperty('--k',col)};

 const env=u=>{ /* complex size/angle at symbol position u, with a quick change between symbols */
  const n=Math.floor(u),f=u-n,a=sym(n);let i=a.i,q=a.q,w=.05;if(f>1-w){const b=sym(n+1),k=sm((f-1+w)/(2*w));i+=(b.i-i)*k;q+=(b.q-q)*k}else if(f<w){const b=sym(n-1),k=sm((f+w)/(2*w));i=b.i+(i-b.i)*k;q=b.q+(q-b.q)*k}return[i,q,a]};
 const off={y:0,p:0};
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
  /* camera, with the person's own turn added */
  const k=o.cam,asp=W/HH;const tg=new Vector3(k[3],k[4],k[5]),d=new Vector3(k[0],k[1],k[2]).sub(tg),rad=d.length();let yaw=Math.atan2(d.x,d.z)+off.y,pit=Math.asin(d.y/rad)+off.p;pit=Math.max(-.35,Math.min(1.45,pit));
  cam.position.set(tg.x+rad*Math.cos(pit)*Math.sin(yaw),tg.y+rad*Math.sin(pit),tg.z+rad*Math.cos(pit)*Math.cos(yaw));cam.lookAt(tg);
  cam.fov=Math.min(62,2*Math.atan(Math.tan(27*Math.PI/180)/Math.min(asp,1.78))*180/Math.PI*(asp<1?.86:1));{const k=sm((o.bx-10.5)/2.5);cam.fov+=((asp<1.3?35:32)-cam.fov)*k}cam.aspect=asp;cam.updateProjectionMatrix();cam.updateMatrixWorld();S.fog.far=rad+26;S.fog.near=rad+4;
  R.render(S,cam);
  for(let i=0;i<5;i++){const m=Math.floor(s)-i,mid=X0+(s-m-.5)*L,w=sym(m);put(LB[i],mid,2.25,0,w.b,m>=M0&&mid>X0+.5&&mid<XR-.3&&(!o.t||o.t<66)&&!o.hideBits&&!o.down,'#'+w.c.getHexString())}
  const zI=!o.free&&o.t>27&&o.t<38&&data;put(lS,X0-.7,H+.3,0,T.sender,bs.visible&&(o.free||o.t>25));{const b=bp(0,H+.32);put(lM,b.x,b.y,b.z,T.sees,end&&!o.down&&(o.free||o.t>50))}
  put(lC,XR,Math.sin(a-dr)*2.15,Math.cos(a-dr)*2.15,T.clock,ck&&!o.free&&o.clock>.6);
  {put(lG,X0-.72,-.98,0,T.angle,zI&&o.t>30.5);put(lZ,X0-.72,-.6,0,T.size,zI&&o.t>30.5);put(lQ,X0-.72,e0[1]+.42,e0[0],e0[2].b,data&&!o.free&&o.t<39.5,'#'+c0.getHexString())}
  {const b=bp(li,lq+.4);put(lB,b.x,b.y,b.z,sym(nR).b,ck&&o.cloud<30&&!o.free&&o.t>60,'#'+c.getHexString())}
  return{bad:n?bad/n:0}}
 function size(){const r=stage.getBoundingClientRect();W=r.width||1;HH=r.height||1;R.setPixelRatio(Math.min(opt.dpr||2,window.devicePixelRatio||1));R.setSize(W,HH,false)}
 return{size,off,draw,film(t){return draw({t,s:at(TS,t),ph:at(TP,t),turns:key(TURNS,t),flat:key(FLAT,t),noise:key(NOISE,t),cloud:key(CLOUD,t),clock:key(CLOCK,t),ghost:key(GHOST,t),cam:key(CAM,t),bx:key(BX,t),byaw:key(BYAW,t),calm:t>68.5,hideBits:t>50&&t<67})}}
}
