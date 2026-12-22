/* Shared parts for the 3D scenes: stage, cable layers, corkscrew tubes, arrows, dots, labels, camera. */
import {WebGLRenderer,Scene,PerspectiveCamera,Color,Fog,Vector3,Mesh,MeshStandardMaterial,MeshBasicMaterial,BufferGeometry,BufferAttribute,CylinderGeometry,ExtrudeGeometry,Shape,SphereGeometry,TorusGeometry,PlaneGeometry,InstancedMesh,Matrix4,Group,DirectionalLight,HemisphereLight,PMREMGenerator,DoubleSide,LineSegments,LineBasicMaterial,DynamicDrawUsage,SRGBColorSpace,CanvasTexture,RepeatWrapping} from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';

export const X0=-7,XR=6,L=3.25,K=1.15/3,LV=[-3,-1,1,3],GB=['00','01','11','10'],TAU=Math.PI*2,H=4*K;
export const COL=['#18c97c','#ffb41f','#ff4f93','#4f82ff'].map(c=>new Color(c)),PLAIN=new Color('#c9d6dc'),BAD=new Color('#ff4d5e'),GOOD=new Color('#3ddc97');
export const PHASE='#56c8d6',FREQ='#a78bfa';
export const rnd=i=>{let x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
export const gau=i=>Math.sqrt(-2*Math.log(rnd(i)+1e-9))*Math.cos(TAU*rnd(i+.37));
export const sm=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
export const key=(k,t)=>{if(t<=k[0][0])return k[0][1];for(let i=1;i<k.length;i++)if(t<k[i][0]){const a=k[i-1],b=k[i],u=sm((t-a[0])/(b[0]-a[0]));return Array.isArray(a[1])?a[1].map((v,j)=>v+(b[1][j]-v)*u):a[1]+(b[1]-a[1])*u}return k[k.length-1][1]};

export function kit(stage,opt){
 const cv=stage.querySelector('canvas'),lay=stage.querySelector('.s3-lab');
 const R=new WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});
 R.outputColorSpace=SRGBColorSpace;
 const S=new Scene();S.background=new Color('#081721');S.fog=new Fog('#081721',19,40);
 const pm=new PMREMGenerator(R);S.environment=pm.fromScene(new RoomEnvironment(),.04).texture;S.environmentIntensity=.3;
 const cam=new PerspectiveCamera(32,1.7,.1,80);
 S.add(new HemisphereLight('#cfe6f2','#0a1922',.9));const sun=new DirectionalLight('#fff',1.9);sun.position.set(-4,9,8);S.add(sun);

 /* cut-open coax: each layer is a real solid with a cut face */
 const sector=(r1,r2,a,b,x1,x2,m,steps=1)=>{const h=new Shape();h.absarc(0,0,r2,a,b,false);h.absarc(0,0,r1,b,a,true);const g=new ExtrudeGeometry(h,{depth:x2-x1,steps,bevelEnabled:false,curveSegments:48});g.rotateY(Math.PI/2);const o=new Mesh(g,m);o.position.x=x1;S.add(o);return o};
 /* after rotateY(+90) shape x becomes -z, so 0..PI/2 is back-top; keep the back and the bottom */
 const A1=-.62*Math.PI,A2=.2*Math.PI;
 const tx=document.createElement('canvas');tx.width=tx.height=64;const g2=tx.getContext('2d');g2.fillStyle='#76858d';g2.fillRect(0,0,64,64);g2.lineWidth=7;for(let k=-64;k<128;k+=16){g2.strokeStyle='#84939b';g2.beginPath();g2.moveTo(k,0);g2.lineTo(k+64,64);g2.stroke();g2.strokeStyle='#6a7982';g2.beginPath();g2.moveTo(k+64,0);g2.lineTo(k,64);g2.stroke()}
 const bt=new CanvasTexture(tx);bt.wrapS=bt.wrapT=RepeatWrapping;bt.repeat.set(2.2,2.2);bt.colorSpace=SRGBColorSpace;
 /* corkscrew tubes, rebuilt every frame */
 const tube=(N,r,o)=>{const Q=7,g=new BufferGeometry(),P=new Float32Array(N*Q*3),NO=new Float32Array(N*Q*3),C=new Float32Array(N*Q*3),ix=[];
  for(let i=0;i<N-1;i++)for(let j=0;j<Q;j++){const a=i*Q+j,b=i*Q+(j+1)%Q;ix.push(a,a+Q,b,b,a+Q,b+Q)}
  [['position',P],['normal',NO],['color',C]].forEach(([k,a])=>g.setAttribute(k,new BufferAttribute(a,3).setUsage(DynamicDrawUsage)));g.setIndex(ix);
  const m=new Mesh(g,new MeshStandardMaterial({vertexColors:true,side:DoubleSide,roughness:.35,metalness:.05,emissive:'#fff',emissiveIntensity:0,...o}));m.frustumCulled=false;S.add(m);
  const px=new Float32Array(N),py=new Float32Array(N),pz=new Float32Array(N);
  return{m,set(f,a0=X0,b0=XR){const c=new Color(),o3=[0,0,0];for(let i=0;i<N;i++){const x=a0+(b0-a0)*i/(N-1);f(x,o3,c);px[i]=x;py[i]=o3[1];pz[i]=o3[0];for(let j=0;j<Q;j++){const k=(i*Q+j)*3;C[k]=c.r;C[k+1]=c.g;C[k+2]=c.b}}
   for(let i=0;i<N;i++){const a=Math.max(0,i-1),b=Math.min(N-1,i+1);let tx=px[b]-px[a],ty=py[b]-py[a],tz=pz[b]-pz[a],l=Math.hypot(tx,ty,tz)||1;tx/=l;ty/=l;tz/=l;
    /* n = X x T, b = T x n */let nx=0,ny=-tz,nz=ty,ln=Math.hypot(ny,nz);if(ln<.02){ny=1;nz=0;ln=1}ny/=ln;nz/=ln;const bx=ty*nz-tz*ny,by=tz*nx-tx*nz,bz=tx*ny-ty*nx;
    for(let j=0;j<Q;j++){const w=TAU*j/Q,cw=Math.cos(w),sw=Math.sin(w),k=(i*Q+j)*3,ax=nx*cw+bx*sw,ay=ny*cw+by*sw,az=nz*cw+bz*sw;NO[k]=ax;NO[k+1]=ay;NO[k+2]=az;P[k]=px[i]+ax*r;P[k+1]=py[i]+ay*r;P[k+2]=pz[i]+az*r}}
   ['position','normal','color'].forEach(k=>g.attributes[k].needsUpdate=true)}}};
 const ball=(r,c)=>{const m=new Mesh(new SphereGeometry(r,24,16),new MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:.3,roughness:.4}));S.add(m);return m};
 const arrow=(c,r=.035)=>{const G=new Group(),mt=new MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:.35,roughness:.5}),a=new Mesh(new CylinderGeometry(r,r,1,12),mt),h=new Mesh(new CylinderGeometry(0,r*2.9,1,16),mt);G.add(a,h);S.add(G);
  return{G,mt,set(x,z,y){const l=Math.hypot(z,y)||.001,q=Math.min(.24,l*.5);G.position.set(x,0,0);G.rotation.x=Math.atan2(z,y);a.scale.y=l-q;a.position.y=(l-q)/2;h.scale.y=q;h.position.y=l-q/2}}};
 const arc=c=>{const N=48,g=new BufferGeometry(),P=new Float32Array((N+1)*6),ix=[];for(let i=0;i<N;i++){const a=i*2;ix.push(a,a+1,a+2,a+1,a+3,a+2)}g.setAttribute('position',new BufferAttribute(P,3));g.setIndex(ix);const m=new Mesh(g,new MeshBasicMaterial({color:c,side:DoubleSide,transparent:true,opacity:.75,depthWrite:false}));m.frustumCulled=false;S.add(m);
  return{m,set(x,a0,d,r){for(let i=0;i<=N;i++){const a=a0+d*i/N;[[r*.72,0],[r,3]].forEach(([q,o])=>{P[i*6+o]=x;P[i*6+o+1]=Math.sin(a)*q;P[i*6+o+2]=Math.cos(a)*q})}g.attributes.position.needsUpdate=true}}};
 /* text labels that follow the scene */
 const lab=(c)=>{const e=document.createElement('span');e.className='s3-t '+(c||'');lay.appendChild(e);return e};
 const v3=new Vector3();let W=1,HH=1;
 const put=(e,x,y,z,txt,on,col)=>{if(!on){e.style.opacity=0;return}v3.set(x,y,z).project(cam);if(v3.z>1||Math.abs(v3.x)>.97||Math.abs(v3.y)>.95){e.style.opacity=0;return}if(e._t!==txt)e.textContent=e._t=txt;e.style.opacity=on===true?1:on;e.style.transform=`translate(-50%,-50%) translate(${((v3.x+1)/2*W).toFixed(1)}px,${((1-v3.y)/2*HH).toFixed(1)}px)`;if(col)e.style.setProperty('--k',col)};
 const board=x=>{const G=new Group();G.position.x=x;S.add(G);
  const p=new Mesh(new PlaneGeometry(H*2,H*2),new MeshBasicMaterial({color:'#12303d',transparent:true,opacity:.62,side:DoubleSide,depthWrite:false}));p.rotation.y=-Math.PI/2;p.position.x=.04;G.add(p);
  const seg=[],ln=(a,b,c,d)=>seg.push(0,b,a,0,d,c);for(let i=-2;i<=2;i++){const v=i*2*K;ln(-H,v,H,v);ln(v,-H,v,H)}
  const g=new BufferGeometry();g.setAttribute('position',new BufferAttribute(new Float32Array(seg),3));G.add(new LineSegments(g,new LineBasicMaterial({color:'#5c8294',transparent:true,opacity:.8})));
  const d=new InstancedMesh(new SphereGeometry(.05,14,10),new MeshBasicMaterial({color:'#9db6c1'}),16),m=new Matrix4();LV.forEach((a,i)=>LV.forEach((b,j)=>d.setMatrixAt(i*4+j,m.makeTranslation(-.01,b*K,a*K))));G.add(d);return G};
 const off={y:0,p:0};
 function shoot(k,near){ /* camera with the person's own turn added; near 0..1 = tight on a square board */
  const asp=W/HH;const tg=new Vector3(k[3],k[4],k[5]),d=new Vector3(k[0],k[1],k[2]).sub(tg),rad=d.length();let yaw=Math.atan2(d.x,d.z)+off.y,pit=Math.asin(d.y/rad)+off.p;pit=Math.max(-.35,Math.min(1.45,pit));
  cam.position.set(tg.x+rad*Math.cos(pit)*Math.sin(yaw),tg.y+rad*Math.sin(pit),tg.z+rad*Math.cos(pit)*Math.cos(yaw));cam.lookAt(tg);
  cam.fov=Math.min(62,2*Math.atan(Math.tan(27*Math.PI/180)/Math.min(asp,1.78))*180/Math.PI*(asp<1?.86:1));cam.fov+=((asp<1.3?35:32)-cam.fov)*near;cam.aspect=asp;cam.updateProjectionMatrix();cam.updateMatrixWorld();S.fog.far=rad+26;S.fog.near=rad+4;
  R.render(S,cam);
 }
 function size(){const r=stage.getBoundingClientRect();W=r.width||1;HH=r.height||1;R.setPixelRatio(Math.min(opt.dpr||2,window.devicePixelRatio||1));R.setSize(W,HH,false)}
 return{S,cam,R,bt,A1,A2,sector,tube,ball,arrow,arc,lab,put,board,off,shoot,size}
}
