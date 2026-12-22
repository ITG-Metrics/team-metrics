/* Course 4.1: what a bad fitting does. One bad spot bounces signal back toward the tap; a second one turns it around again,
   and that late copy is the echo the modem gets (dots pushed off, ripple on the scan). */
import {Color,Vector3,Mesh,MeshStandardMaterial,MeshBasicMaterial,CylinderGeometry,TorusGeometry,SphereGeometry,BoxGeometry,TubeGeometry,CatmullRomCurve3,InstancedMesh,Matrix4,Group} from 'three';
import {X0,XR,L,K,LV,GB,TAU,H,PLAIN,BAD,GOOD,rnd,gau,sm,key,kit} from './kit.js';
const PAL=['#18c97c','#ffb41f','#22b8cf','#4f82ff'].map(c=>new Color(c)),RED=new Color('#ff3d3d'),XF=2.6,XK=XF-2*L,RHO=.25,W=40,SP=8.36,NB=160;
const cache={};/* the pair shown at the modem at 54-60 s: a dot and the older corner that shoves it */const fix=(n,a,b)=>cache[n]={i:LV[a]*K,q:LV[b]*K,b:GB[a]+GB[b],c:PAL[n%4]};fix(32,2,2);fix(28,0,3);const sym=n=>cache[n]||(cache[n]=(()=>{const a=Math.floor(rnd(n+60)*4),b=Math.floor(rnd(n+90.5)*4);return{i:LV[a]*K,q:LV[b]*K,b:GB[a]+GB[b],c:PAL[((n%4)+4)%4]}})());
export const DUR=101,CH=[0,9,27,39,53,68,84.5];
const RATE=[[0,.35],[9,.35],[11,.16],[25,.16],[27,.36],[53,.36],[55,.13],[59,.13],[61,.5],[67,.5],[69,.16],[84,.16],[86,.4],[101,.4]];
const N0=3.03,TURNS=[[0,N0],[69.5,N0],[79.5,3+W/SP/4],[84,3+W/SP/4],[86.5,N0]];
const FBAD=[[0,0],[17,0],[19.5,1],[87,1],[89.5,0]],KNK=[[0,0],[39.5,0],[41.5,1],[96,1],[98,0]];
const DIM=[[0,1],[10,1],[12,.22],[25,.22],[27.5,1],[84.5,1],[86.5,.22],[90,.22],[91.5,1]];
const PURE=[[0,0],[67,0],[68.5,1],[84,1],[86,0]],CLOUD=[[0,0],[59.5,0],[64,400],[67,400],[67.6,0],[91,0],[91.1,400]],SCAN=[[0,0],[67.6,0],[69,1],[84,1],[85,0]];
const BX=[[0,9.6],[58.5,9.6],[60.5,13],[67.2,13],[68.4,9.6],[89,9.6],[91,13],[95.5,13],[97,9.6]],BY=[[0,.8],[58.5,.8],[60.5,0],[67.2,0],[68.4,.8],[89,.8],[91,0],[95.5,0],[97,.8]];
const CAM=[[0,[-1.6,3.2,14.4,-.4,0,0]],[8.5,[-.6,3.2,13.6,-.2,0,0]],[12,[1.3,2.5,7.6,2.5,-.1,0]],[25,[2.6,2.3,7,2.6,-.1,0]],[28.5,[-.8,3.3,12.2,-.4,0,0]],[39,[-1.8,3.2,11.8,-.9,0,0]],[42,[-3.4,3,9.6,-2.2,0,0]],[46.5,[-1,3.2,11.8,-.2,0,0]],[51,[2,3.2,11.5,2.6,0,0]],
 [54,[2.8,2.3,9.6,7.6,.1,0]],[58.5,[3,2.2,9,7.8,.1,0]],[60.5,[6.5,.45,1.2,13,0,0]],[67.2,[6.7,.3,.6,13,0,0]],[69.5,[2.6,2.6,12.6,7.9,.15,0]],[84,[3.2,2.4,12,8.1,.15,0]],[86.5,[2,2.5,7.4,2.5,-.1,0]],[89.4,[2.4,2.4,7,2.6,-.1,0]],[91.3,[6.5,.45,1.2,13,0,0]],[95.3,[6.6,.3,.8,13,0,0]],[97.5,[-1.6,3.4,13.6,-.2,0,0]],[101,[-.4,3.2,13.4,-.2,0,0]]];
const DT=.02,TS=[],TP=[];(()=>{let s=20,p=0;for(let i=0;i<=DUR/DT+1;i++){TS.push(s);TP.push(p);const d=key(RATE,i*DT)*DT;s+=d;p+=key(TURNS,i*DT)*d}})();
const at=(T,t)=>{const f=Math.max(0,Math.min(T.length-1.001,t/DT)),i=Math.floor(f);return T[i]+(T[i+1]-T[i])*(f-i)};
const ONF=at(TS,28.2),ONK=at(TS,42.6);

export function mount(stage,opt){
 const {S,bt,A1,A2,sector,tube,ball,arrow,lab,put,board,off,shoot,size}=kit(stage,opt),T=opt.t;
 const std=(c,m,r,o)=>new MeshStandardMaterial({color:c,metalness:m,roughness:r,...o}),jk=std('#1b2a33',0,.6),sh=std('#8b99a1',.55,.42,{map:bt}),nick=std('#97a5ac',.55,.42),brass=std('#a87a2c',.5,.5),cop=std('#d98246',.75,.28);
 /* two pieces of cable with the fitting between them. The left one can be kinked. */
 const bend=[sector(2.16,2.4,A1,A2,X0+.5,XF-1.3,jk,150),sector(2.05,2.15,A1,A2,X0+.35,XF-1.05,sh,150)];bend.forEach(m=>m.userData.p=m.geometry.attributes.position.array.slice());
 sector(2.16,2.4,A1,A2,XF+2.2,XR-.35,jk);sector(2.05,2.15,A1,A2,XF+2,XR-.2,sh);
 const FG=new Group();S.add(FG);const add=(...m)=>m.forEach(o=>FG.add(o));
 add(sector(2.41,2.62,A1,A2,XF-2,XF-1.05,nick),sector(2.24,2.86,A1,A2,XF-1,XF+.05,nick));
 sector(2.41,2.62,A1,A2,XF+1.95,XF+2.85,nick);sector(2.24,2.86,A1,A2,XF+.95,XF+1.9,nick);sector(1.98,2.14,A1,A2,XF-.6,XF+1.5,brass);
 for(let i=0;i<11;i++)sector(2.14,2.22,A1,A2,XF-.56+i*.19,XF-.47+i*.19,brass);
 sector(.17,.33,A1,A2,XF+.02,XF+1.2,brass);
 const rod=(m)=>{const o=new Mesh(new CylinderGeometry(.13,.13,1,24),m);o.rotation.z=Math.PI/2;S.add(o);return{m:o,set(a,b){o.scale.y=b-a;o.position.x=(a+b)/2}}},st=rod(cop);rod(cop).set(XF+.85,XR+.05);
 const hair=[[.5,.9],[2.2,.8],[3.6,1]].map(([a,l])=>{const c=new CatmullRomCurve3([[-1.1,2.05],[-.75,1.95],[-.45,1.2],[-.55,.55],[-.3,.3]].map(([x,r],i)=>new Vector3(XF+x*l+(1-l)*-1,Math.sin(a+Math.PI+i*.12)*r,Math.cos(a+Math.PI+i*.12)*r)));const m=new Mesh(new TubeGeometry(c,30,.022,6),std('#dfe7ea',.5,.35));FG.add(m);return m});

 const main=tube(1900,.085,{transparent:true}),back=tube(1000,.06,{transparent:true}),echo=tube(1300,.06,{transparent:true});[back,echo].forEach(o=>{o.m.material.emissive.copy(RED);o.m.material.emissiveIntensity=.35});
 const br=board(9.6),ring=new Mesh(new TorusGeometry(1.86,.045,14,90),nick);ring.rotation.y=Math.PI/2;ring.position.x=XR;S.add(ring);
 const live=ball(.13,'#fff'),tip=ball(.15,'#fff'),aM=arrow('#fff'),aE=arrow('#ff3d3d',.03),aT=arrow('#fff');
 const want=new Mesh(new TorusGeometry(.17,.018,10,40),new MeshBasicMaterial({color:'#eef4f6'}));want.rotation.y=Math.PI/2;
 const NC=400,cl=new InstancedMesh(new SphereGeometry(.036,10,8),new MeshBasicMaterial(),NC),M=new Matrix4();cl.frustumCulled=false;cl.setColorAt(0,GOOD);br.add(live,aM.G,aE.G,want,cl);
 const SM=[...Array(NC)].map((_,i)=>{const f=k=>LV[Math.floor(rnd(i+k)*4)]*K;return[f(900),f(1900),f(5900),f(6900),gau(i+2900),gau(i+3900)]});
 /* the scan */
 const sc=new Group();S.add(sc);const bars=new InstancedMesh(new BoxGeometry(.05,1,.026),new MeshBasicMaterial({color:'#7fb4ff'}),NB);bars.frustumCulled=false;sc.add(bars);
 const base=new Mesh(new BoxGeometry(.03,.02,5.3),new MeshBasicMaterial({color:'#5c8294'}));base.position.y=-1.5;sc.add(base);
 const dot=new Mesh(new SphereGeometry(.09,16,12),new MeshBasicMaterial({color:'#fff'}));sc.add(dot);const pk=[0,1,2].map(i=>{const m=new Mesh(new BoxGeometry(.03,i?.75:.025,i?.025:1),new MeshBasicMaterial({color:'#ffc94d'}));sc.add(m);return m});
 const lB=[0,1,2,3,4].map(()=>lab('bits')),lF=lab(),lK=lab('r'),lR=lab('r'),lE=lab('r'),lM=lab(),lS=lab('y'),lN=[lab(),lab('r'),lab('r')],lT=lab(),lA=lab('r');
 let dent='';
 function draw(o){
  const {s,ph,turns,bad,kink,xk}=o,D=2*(XF-xk)/L,g=x=>1-.42*kink*Math.exp(-(((x-xk)/.5)**2)),key2=kink.toFixed(3)+xk.toFixed(3);
  if(key2!==dent){dent=key2;bend.forEach(m=>{const a=m.geometry.attributes.position,p=m.userData.p;for(let i=0;i<p.length;i+=3){const k=g(p[i]+m.position.x);a.array[i+1]=p[i+1]*k;a.array[i+2]=p[i+2]*k}a.needsUpdate=true;m.geometry.computeVertexNormals()})}
  FG.position.x=-.62*bad;st.set(X0-.05,XF+.86-1.42*bad);hair.forEach(h=>{h.visible=bad>.35});
  const env=u=>{const n=Math.floor(u),f=u-n,a=sym(n),w=.05;let i=a.i,q=a.q;if(f>1-w){const b=sym(n+1),k=sm((f-1+w)/(2*w));i+=(b.i-i)*k;q+=(b.q-q)*k}else if(f<w){const b=sym(n-1),k=sm((f+w)/(2*w));i=b.i+(i-b.i)*k;q=b.q+(q-b.q)*k}return[i+(1.15-i)*o.pure,q*(1-o.pure),a]};
  const wave=(e,xe)=>{const a=TAU*(ph-turns*(xe-XR)/L),C=Math.cos(a),Z=Math.sin(a);return[e[0]*C-e[1]*Z,e[0]*Z+e[1]*C]},u=xe=>s-(xe-X0)/L;
  const loss=1-.14*bad,pass=x=>x>XF?loss:1;
  main.m.material.opacity=o.dim;main.m.material.depthWrite=o.dim>.9;const c1=new Color();
  main.set((x,p,c)=>{const e=env(u(x)),w=wave(e,x),k=g(x)*pass(x);p[0]=w[0]*k;p[1]=w[1]*k;c.copy(e[2].c).lerp(PLAIN,o.pure)});
  const gate=(xe,x0,on)=>sm((s-(xe-x0)/L-on)/.12);
  back.m.visible=bad>.02&&s>o.onF;const aB=.5*bad;if(back.m.visible){back.m.material.opacity=.95*Math.max(.15,o.dim);back.set((x,p,c)=>{const xe=2*XF-x,w=wave(env(u(xe)),xe),k=aB*gate(xe,XF,o.onF)*g(x);p[0]=w[0]*k;p[1]=w[1]*k;c.copy(RED)},o.free||s>o.onF+6?X0:Math.max(X0,XF-(s-o.onF)*L),XF-.3)}
  const rE=bad*kink;echo.m.visible=rE>.02&&s>o.onK;const vis=RHO*1.35;if(echo.m.visible){echo.m.material.opacity=.95*Math.max(.15,o.dim);echo.set((x,p,c)=>{const xe=2*(XF-xk)+x,w=wave(env(u(xe)),xe),k=vis*rE*gate(x,xk,o.onK);p[0]=w[0]*k;p[1]=w[1]*k;c.copy(RED)},xk,Math.min(XR,o.free?XR:Math.max(xk+.02,xk+(s-o.onK)*L)))}
  /* the modem's end */
  const e1=env(u(XR)),e2=env(u(XR)-D),nR=Math.floor(u(XR)),th=-TAU*turns*D,on=rE*(o.free?1:gate(XR,xk,o.onK)),ei=RHO*on*(e2[0]*Math.cos(th)-e2[1]*Math.sin(th)),eq=RHO*on*(e2[0]*Math.sin(th)+e2[1]*Math.cos(th)),mi=e1[0],mq=e1[1],li=mi+ei,lq=mq+eq;
  const cc=c1.copy(e1[2].c).lerp(PLAIN,o.pure),end=o.end,scan=o.scan>.02,dots=o.cloud<30;
  br.position.x=sc.position.x=o.bx;br.rotation.y=sc.rotation.y=o.byaw;const k0=1+.35*o.byaw;br.scale.setScalar(k0);sc.scale.set(k0,k0*Math.max(.01,o.scan),k0);br.visible=end&&!scan;sc.visible=scan;br.updateMatrixWorld();sc.updateMatrixWorld();
  ring.visible=end;[live,aM.G,want].forEach(m=>m.visible=dots);aE.G.visible=dots&&on>.05;
  live.position.set(-.05,lq,li);want.position.set(-.05,mq,mi);[live.material,aM.mt,tip.material,aT.mt].forEach(m=>{m.color.copy(cc);m.emissive.copy(cc)});aM.set(-.04,mi*.93,mq*.93);aE.set(-.09,ei,eq);aE.G.position.set(-.09,mq,mi);
  {const a=TAU*ph,z=li*Math.cos(a)-lq*Math.sin(a),y=li*Math.sin(a)+lq*Math.cos(a);tip.visible=aT.G.visible=end&&(scan||o.free);tip.position.set(XR,y,z);aT.set(XR,z,y)}
  const n=Math.round(o.cloud),r=RHO*rE,ct=Math.cos(.76),stt=-Math.sin(.76),h=v=>Math.max(-3,Math.min(3,2*Math.floor(v/K/2)+1));let miss=0;
  for(let i=0;i<n;i++){const w=SM[i],I=w[0]+r*(w[2]*ct-w[3]*stt)+w[4]*.022,Q=w[1]+r*(w[2]*stt+w[3]*ct)+w[5]*.022,x=Math.abs(h(I)*K-w[0])>.01||Math.abs(h(Q)*K-w[1])>.01;if(x)miss++;cl.setMatrixAt(i,M.makeTranslation(-.05,Q,I));cl.setColorAt(i,x?BAD:GOOD)}cl.count=n;cl.instanceMatrix.needsUpdate=true;cl.instanceColor.needsUpdate=true;
  let lab2;if(scan){const sp=o.sp,f=o.free?W:Math.max(.05,Math.min(W,(turns-3)*4*SP)),y=q=>2+.3*20*Math.log10(Math.hypot(1+r*Math.cos(TAU*q/sp),r*Math.sin(TAU*q/sp))),z=q=>(q/W-.5)*5.2;let c=0;for(let i=0;i<NB;i++){const q=(i+.5)/NB*W;if(q>f)break;const v=y(q);bars.setMatrixAt(c++,M.makeScale(1,v,1).setPosition(0,v/2-1.5,z(q)))}bars.count=c;bars.instanceMatrix.needsUpdate=true;
   dot.visible=!o.free;dot.position.set(-.05,y(f)-1.5,z(f));const a=Math.floor(Math.max(0,W/2-sp/2)/sp),p1=a*sp,p2=p1+sp,ok=r>.02&&p2<W&&f>p2+1&&(o.free||o.t>78);pk.forEach((m,i)=>{m.visible=ok;if(i)m.position.set(-.06,y(p1)-1.12,z(i>1?p2:p1));else{m.position.set(-.06,y(p1)-.75,(z(p1)+z(p2))/2);m.scale.z=z(p2)-z(p1)}});
   lab2=()=>{const v=sc.localToWorld(new Vector3(-.06,y(p1)-.5,(z(p1)+z(p2))/2));put(lS,v.x,v.y,v.z,sp.toFixed(1)+' MHz',ok);const b=sc.localToWorld(new Vector3(0,-1.8,0));put(lM,b.x,b.y,b.z,T.scan,true)}}else lab2=()=>{put(lS,0,0,0,'',false);const b=br.localToWorld(new Vector3(0,H+.32,0));put(lM,b.x,b.y,b.z,T.sees,end)}  
  shoot(o.cam,sm((o.bx-10.5)/2.5));lab2();
  const wide=o.wide;for(let i=0;i<5;i++){const m=Math.floor(s)-i,x=X0+(s-m-.5)*L;put(lB[i],x,2.35,-.6,sym(m).b,wide&&o.pure<.1&&x>X0+.5&&x<XF-1.9,'#'+sym(m).c.getHexString())}
  put(lF,XF,3.35,0,bad>.5?T.badf:T.goodf,wide||o.close);put(lK,xk,-2.75,1.2,T.kink,wide&&kink>.5);
  put(lR,(XF+Math.max(xk,X0))/2,-1.55,1.6,T.back,wide&&back.m.visible&&(o.free||s>o.onF+1.1));put(lE,4.6,1.15,.8,T.late,wide&&echo.m.visible&&(o.free||s>o.onK+2.7));
  put(lT,X0+.4,-2.75,1,T.tap,wide&&!(kink>.5&&xk<-5));
  if(dots&&on>.05&&br.visible){const v=br.localToWorld(new Vector3(-.09,lq+.3,li+.1));put(lA,v.x,v.y,v.z,T.late,!o.wide&&!o.close)}else put(lA,0,0,0,'',false);
  const cl2=o.close;put(lN[0],XF+1.2,-.75,.6,T.port,cl2&&bad<.1);put(lN[1],XF-.35,.62,.5,T.short,cl2&&bad>.9);put(lN[2],XF-1.55,-1.3,1.8,T.loose,cl2&&bad>.9);
  return{bad:n?miss/n:0}}
 return{size,off,draw,film(t){const scan=key(SCAN,t);return draw({t,s:at(TS,t),ph:at(TP,t),turns:key(TURNS,t),bad:key(FBAD,t),kink:key(KNK,t),xk:XK,dim:key(DIM,t),pure:key(PURE,t),cloud:key(CLOUD,t),scan,sp:SP,cam:key(CAM,t),bx:key(BX,t),byaw:key(BY,t),onF:ONF,onK:ONK,
  end:t>49&&t<96.5,wide:t<9.5||(t>28&&t<52)||t>97.3,close:(t>11.5&&t<26)||(t>86&&t<89.8)})}}
}
export {XF,XK,L};
