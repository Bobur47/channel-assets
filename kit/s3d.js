// 3D scenes for Shorts (three.js r160). SH.three uses window.T3render(p,lt,d,t) -> canvas
(function(){
const T=THREE;let R=null;const S={};
const PR=0.72;
function init(){R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true,powerPreference:'high-performance'});R.setPixelRatio(PR);R.setSize(1080,1920,false);
 R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.55;R.outputColorSpace=T.SRGBColorSpace}
const M=(c,o={})=>new T.MeshStandardMaterial(Object.assign({color:c,roughness:0.85,metalness:0.05,flatShading:true},o));
const E=(c,i=1)=>new T.MeshBasicMaterial({color:c});
const rnd=i=>{const s=Math.sin(i*127.1+311.7)*43758.5453;return s-Math.floor(s)};
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),eio=t=>{t=cl(t);return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2};
const lerp=(a,b,k)=>a+(b-a)*k,V=(a,b,c)=>new T.Vector3(a,b,c),lv=(a,b,k)=>V(lerp(a[0],b[0],k),lerp(a[1],b[1],k),lerp(a[2],b[2],k));
function cam(fov=50){return new T.PerspectiveCamera(fov,1080/1920,0.1,1200)}
// ---------- character ----------
function person(o={}){const g=new T.Group();const skin=M(o.skin||0xd9a27e),shirt=M(o.shirt||0x5d6b7a),pants=M(o.pants||0x2f3640),hair=M(o.hair||0x2a1d14),shoe=M(0x161616);
 const cap=(r,l,m)=>new T.Mesh(new T.CapsuleGeometry(r,l,4,8),m);
 const hip=new T.Group();hip.position.y=0.95;g.add(hip);
 const leg=(sx)=>{const p=new T.Group();p.position.set(sx*0.12,0,0);const m=cap(0.095,0.62,pants);m.position.y=-0.42;p.add(m);const f=new T.Mesh(new T.BoxGeometry(0.15,0.09,0.27),shoe);f.position.set(0,-0.88,0.06);p.add(f);hip.add(p);return p};
 const lL=leg(-1),lR=leg(1);
 const body=new T.Group();hip.add(body);
 const tor=cap(0.21,0.42,shirt);tor.position.y=0.42;tor.scale.set(1,1,0.72);body.add(tor);
 const arm=(sx)=>{const p=new T.Group();p.position.set(sx*0.29,0.66,0);const m=cap(0.07,0.5,shirt);m.position.y=-0.3;p.add(m);const h=new T.Mesh(new T.SphereGeometry(0.075,8,6),skin);h.position.y=-0.62;p.add(h);body.add(p);return p};
 const aL=arm(-1),aR=arm(1);
 const head=new T.Group();head.position.y=0.98;body.add(head);
 const hd=new T.Mesh(new T.SphereGeometry(0.17,14,10),skin);hd.scale.set(0.92,1.05,1);head.add(hd);
 const hr=new T.Mesh(new T.SphereGeometry(0.178,14,10,0,Math.PI*2,0,Math.PI*0.52),hair);hr.position.set(0,0.025,-0.012);hr.rotation.x=-0.25;head.add(hr);
 const eyeM=E(0x111111);[-1,1].forEach(s=>{const e=new T.Mesh(new T.SphereGeometry(0.022,6,4),eyeM);e.position.set(s*0.06,0.02,0.155);head.add(e)});
 const nose=new T.Mesh(new T.ConeGeometry(0.03,0.07,5),skin);nose.rotation.x=Math.PI/2;nose.position.set(0,-0.02,0.18);head.add(nose);
 const nk=cap(0.07,0.06,skin);nk.position.y=0.86;body.add(nk);
 g.userData={hip,body,lL,lR,aL,aR,head};return g}
function walk(p,ph,amp=0.7){const u=p.userData;u.lL.rotation.x=Math.sin(ph)*amp;u.lR.rotation.x=-Math.sin(ph)*amp;u.aL.rotation.x=-Math.sin(ph)*amp*0.8;u.aR.rotation.x=Math.sin(ph)*amp*0.8;u.hip.position.y=0.95+Math.abs(Math.cos(ph))*0.04}
function climb(p,ph){const u=p.userData;u.aL.rotation.x=-2.7+Math.sin(ph)*0.35;u.aR.rotation.x=-2.7-Math.sin(ph)*0.35;u.lL.rotation.x=-0.6-Math.max(0,Math.sin(ph))*0.9;u.lR.rotation.x=-0.6-Math.max(0,-Math.sin(ph))*0.9}
function sit(p,ph){const u=p.userData;u.hip.position.y=0.25;u.lL.rotation.x=u.lR.rotation.x=-1.45;u.aL.rotation.x=-1.0+Math.sin(ph)*0.5;u.aR.rotation.x=-1.0+Math.sin(ph)*0.5;u.body.rotation.x=0.15+Math.sin(ph)*0.12}
function kneel(p,ph){const u=p.userData;u.hip.position.y=0.5;u.lL.rotation.x=-1.6;u.lR.rotation.x=-0.2;u.body.rotation.x=0.35;u.aL.rotation.x=-1.3+Math.sin(ph)*0.25;u.aR.rotation.x=-1.4+Math.sin(ph*1.3)*0.3;u.head.rotation.x=0.2}
// ---------- shared environment pieces ----------
function water(size=420,seg=110,col=0x1a3a5c){const geo=new T.PlaneGeometry(size,size,seg,seg);geo.rotateX(-Math.PI/2);const m=new T.Mesh(geo,M(col,{roughness:0.28,metalness:0.45}));m.userData.base=geo.attributes.position.array.slice();return m}
function waves(m,t,amp=0.45){const a=m.geometry.attributes.position.array,b=m.userData.base;for(let i=0;i<a.length;i+=3){const X=b[i],Z=b[i+2];a[i+1]=amp*(Math.sin(X*0.18+t*1.3)+0.6*Math.sin(Z*0.23-t*1.7)+0.3*Math.sin((X+Z)*0.5+t*2.4))}m.geometry.attributes.position.needsUpdate=true;m.geometry.computeVertexNormals()}
function island(){const g=new T.Group();const rock=new T.CylinderGeometry(20,27,9,11,2);const pa=rock.attributes.position;for(let i=0;i<pa.count;i++){const y=pa.getY(i);if(y<4.4){pa.setX(i,pa.getX(i)*(0.9+0.25*rnd(i)));pa.setZ(i,pa.getZ(i)*(0.9+0.25*rnd(i+50)))}}rock.computeVertexNormals();
 const r=new T.Mesh(rock,M(0x5a5246));r.scale.set(1.35,1,0.75);r.position.y=1.5;g.add(r);
 const top=new T.Mesh(new T.CylinderGeometry(19,20,1.2,11),M(0x4b5a3b));top.scale.set(1.35,1,0.72);top.position.y=6.4;g.add(top);
 const ch=new T.Mesh(new T.BoxGeometry(24,6,8),M(0xb9b3a3));ch.position.set(0,10,0);g.add(ch);
 const roof=new T.Mesh(new T.BoxGeometry(24.4,0.6,8.4),M(0x6e6a62));roof.position.set(0,13.2,0);g.add(roof);
 const winM=E(0xffd27a);for(let i=0;i<11;i++)for(let j=0;j<2;j++){const w=new T.Mesh(new T.PlaneGeometry(1.1,1.6),winM);w.position.set(-10+i*2,8.6+j*2.4,4.02);if(rnd(i*3+j)>0.35)g.add(w)}
 const lh=new T.Mesh(new T.CylinderGeometry(0.9,1.3,11,8),M(0xe8e4da));lh.position.set(14,12.5,1);g.add(lh);
 const lamp=new T.Mesh(new T.SphereGeometry(1.0,12,8),E(0xfff4cc));lamp.position.set(14,18.6,1);g.add(lamp);
 const beam=new T.Mesh(new T.ConeGeometry(6,70,20,1,true),new T.MeshBasicMaterial({color:0xfff2c0,transparent:true,opacity:0.13,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide}));beam.geometry.translate(0,-35,0);beam.rotation.z=Math.PI/2;
 const piv=new T.Group();piv.position.copy(lamp.position);piv.add(beam);g.add(piv);
 const wt=new T.Mesh(new T.CylinderGeometry(2,2,3,10),M(0x8f8a80));wt.position.set(-15,13,-2);g.add(wt);
 [[-16.5,-3.2],[-13.5,-3.2],[-16.5,-0.8],[-13.5,-0.8]].forEach(([x,z])=>{const l=new T.Mesh(new T.CylinderGeometry(0.15,0.15,5,5),M(0x555555));l.position.set(x,9.5,z);g.add(l)});
 g.userData={piv};return g}
function cityLights(sc,z=-260,n=400){const geo=new T.BufferGeometry();const p=[];for(let i=0;i<n;i++)p.push((rnd(i)-0.5)*520,0.5+rnd(i+7)*(rnd(i+9)>0.8?14:4),z-rnd(i+3)*40);geo.setAttribute('position',new T.Float32BufferAttribute(p,3));sc.add(new T.Points(geo,new T.PointsMaterial({color:0xffc870,size:1.6,sizeAttenuation:true})))}
function stars(sc,n=500){const geo=new T.BufferGeometry();const p=[];for(let i=0;i<n;i++){const a=rnd(i)*6.28,e=0.08+rnd(i+1)*1.3;p.push(Math.cos(a)*600*Math.cos(e),600*Math.sin(e),Math.sin(a)*600*Math.cos(e))}geo.setAttribute('position',new T.Float32BufferAttribute(p,3));sc.add(new T.Points(geo,new T.PointsMaterial({color:0xffffff,size:1.4,sizeAttenuation:false})))}
function night(sc,fog=0.006){sc.background=new T.Color(0x0b1830);sc.fog=new T.FogExp2(0x10203a,fog);sc.add(new T.HemisphereLight(0x7090d0,0x101020,2.0));const moon=new T.DirectionalLight(0xc0d0ff,3.0);moon.position.set(-60,80,-40);sc.add(moon);
 const mm=new T.Mesh(new T.SphereGeometry(9,20,14),E(0xf2f0e0));mm.position.set(-140,120,-380);sc.add(mm)}
// ---------- scenes ----------
S.island={build(){const sc=new T.Scene();night(sc);stars(sc);const w=water();sc.add(w);const is=island();is.position.set(0,-1,-10);sc.add(is);cityLights(sc);
  const men=[0,1,2].map(i=>{const p=person({shirt:0x3c4450});p.scale.setScalar(1.6);p.position.set(-6+i*1.6,6.0,7.5);sc.add(p);return p});
  return {sc,c:cam(48),w,is,men}},
 upd(o,lt,d,t,p){waves(o.w,t);o.is.userData.piv.rotation.y=t*0.9;const k=eio(lt/d);
  o.men.forEach((m,i)=>{m.visible=p.cam=='shore';walk(m,t*7+i,0.6);m.position.x=-6+i*1.8+lt*1.8;m.rotation.y=Math.PI/2});
  const C={wide:[[48,22,70],[30,14,40],[0,8,-10]],shore:[[4,10,24],[1,8.5,17],[-1,7,6]],far:[[-40,6,140],[-30,5,120],[0,6,-10]]}[p.cam||'wide'];
  o.c.position.copy(lv(C[0],C[1],k));o.c.lookAt(V(...C[2]))}};
S.cell={build(){const sc=new T.Scene();sc.background=new T.Color(0x0b0b0c);sc.fog=new T.Fog(0x0b0b0c,6,22);
  const wall=M(0x8c877c),floor=M(0x4a4a48);const W=1.8,D=3.0,Hh=2.6;
  const box=(w,h,dd,m,x,y,z)=>{const b=new T.Mesh(new T.BoxGeometry(w,h,dd),m);b.position.set(x,y,z);sc.add(b);return b};
  box(W+0.4,0.1,D+0.4,floor,0,-0.05,0);box(0.2,Hh,D,wall,-W/2-0.1,Hh/2,0);box(0.2,Hh,D,wall,W/2+0.1,Hh/2,0);box(W,Hh,0.2,wall,0,Hh/2,-D/2-0.1);box(W+0.4,0.1,D+0.4,wall,0,Hh,0);
  // outside corridor floor
  box(8,0.1,6,floor,0,-0.05,D/2+3);box(8,Hh*2,0.2,M(0x6e6a62),0,Hh,D/2+5.5);
  // bars
  const barM=M(0x2b2d30,{metalness:0.7,roughness:0.4});for(let i=0;i<14;i++){const b=new T.Mesh(new T.CylinderGeometry(0.018,0.018,Hh,6),barM);b.position.set(-W/2+0.07+i*0.13,Hh/2,D/2);sc.add(b)}
  [0.1,1.3,2.5].forEach(y=>box(W,0.05,0.06,barM,0,y,D/2));
  // bed
  box(0.75,0.08,2.0,M(0x3d3f42,{metalness:0.6}),-W/2+0.42,0.45,-0.35);const mat=box(0.72,0.12,1.95,M(0xcfc8b6),-W/2+0.42,0.55,-0.35);
  const blanket=box(0.74,0.2,1.35,M(0x5b6470),-W/2+0.42,0.68,0.0);blanket.scale.y=1.0;
  box(0.55,0.1,0.35,M(0xf0ece2),-W/2+0.42,0.66,-1.12);
  const dh=new T.Group();const dk=new T.Mesh(new T.SphereGeometry(0.15,14,10),M(0xd9a27e,{roughness:0.95}));dk.scale.set(0.9,1,1.05);dh.add(dk);const dhh=new T.Mesh(new T.SphereGeometry(0.158,14,10,0,Math.PI*2,0,Math.PI*0.55),M(0x2a1d14));dhh.rotation.x=-0.5;dh.add(dhh);
  dh.position.set(-W/2+0.42,0.82,-1.02);dh.rotation.x=-1.25;sc.add(dh);
  // sink + vent
  box(0.45,0.2,0.32,M(0xe8e6e0),0.45,0.85,-D/2+0.16);
  const vent=new T.Group();const vb=new T.Mesh(new T.BoxGeometry(0.34,0.26,0.03),M(0x6b6760,{metalness:0.5}));vent.add(vb);for(let i=0;i<6;i++){const s=new T.Mesh(new T.BoxGeometry(0.3,0.015,0.035),M(0x2b2b2b));s.position.y=-0.1+i*0.04;vent.add(s)}
  vent.position.set(0.45,0.32,-D/2+0.02);sc.add(vent);const hole=new T.Mesh(new T.PlaneGeometry(0.34,0.26),E(0x050505));hole.position.set(0.45,0.32,-D/2+0.005);sc.add(hole);
  const bulb=new T.PointLight(0xffc27a,3.2,8,1.6);bulb.position.set(0,2.35,-0.2);sc.add(bulb);sc.add(new T.Mesh(new T.SphereGeometry(0.05,8,6),E(0xffe0a0)).translateY(2.45));
  sc.add(new T.AmbientLight(0x505868,1.0));
  const fl=new T.SpotLight(0xf5f2ff,0,14,0.22,0.5,1.2);fl.position.set(-2,1.7,D/2+2.2);sc.add(fl);sc.add(fl.target);
  const red=new T.PointLight(0xff2020,0,12,1.5);red.position.set(1.5,2.3,D/2+1.5);sc.add(red);
  const man=person({shirt:0x48525e});man.position.set(0.12,0,-D/2+0.62);man.rotation.y=Math.PI-0.55;sc.add(man);
  const guard=person({shirt:0x4a6078,pants:0x2a3644,hair:0x111111});const gl=new T.PointLight(0xffe6b0,8,6,1.5);gl.position.set(0,2.2,0.6);guard.add(gl);guard.position.set(-3,0,D/2+1.2);guard.rotation.y=Math.PI/2;sc.add(guard);
  const drill=new T.Mesh(new T.BoxGeometry(0.08,0.08,0.2),M(0x8a2a1a,{metalness:0.4}));sc.add(drill);
  const sp=new T.BufferGeometry();sp.setAttribute('position',new T.Float32BufferAttribute(new Float32Array(60*3),3));const sparks=new T.Points(sp,new T.PointsMaterial({color:0xffc060,size:0.03}));sc.add(sparks);
  return {sc,c:cam(55),man,guard,vent,dh,blanket,fl,red,bulb,drill,sparks,D}},
 upd(o,lt,d,t,p){const k=eio(lt/d);const m=p.mode||'dig';const D=o.D;
  o.man.visible=(m=='dig'||m=='stuck');o.guard.visible=(m=='guard');o.drill.visible=m=='dig';o.sparks.visible=m=='dig';o.dh.visible=(m!='dig'&&m!='stuck');
  o.vent.position.set(m=='empty'?0.2:0.45,m=='empty'?0.02:0.32,m=='empty'?-D/2+0.4:-D/2+0.02);o.vent.rotation.x=m=='empty'?-Math.PI/2:0;
  o.fl.intensity=0;o.red.intensity=0;o.bulb.intensity=3.2;
  if(m=='dig'||m=='stuck'){kneel(o.man,t*(m=='dig'?14:5));const u=o.man.userData;o.drill.position.set(0.4,0.34,-D/2+0.13+Math.sin(t*30)*0.006);
   const a=o.sparks.geometry.attributes.position.array;for(let i=0;i<60;i++){const q=((t*3+rnd(i))%1);a[i*3]=0.45+(rnd(i+1)-0.5)*0.6*q;a[i*3+1]=0.34+q*0.25*(rnd(i+2)-0.3)-q*q*0.4;a[i*3+2]=-D/2+0.1+q*0.5*rnd(i+3)}o.sparks.geometry.attributes.position.needsUpdate=true;
   if(m=='stuck'){o.red.intensity=1.5+Math.sin(t*6);o.bulb.intensity=1.2}
   o.c.position.copy(lv([0.75,2.2,1.35],[0.65,1.75,0.7],k));o.c.lookAt(0.25,0.45,-D/2+0.2)}
  if(m=='dummy'||m=='guard'){const sw=Math.sin(lt*1.6);o.fl.intensity=m=='guard'?60:40;o.fl.target.position.set(-0.5+sw*0.25,0.8,-1.0);o.bulb.intensity=0.35;
   if(m=='guard'){walk(o.guard,t*6,0.55);o.guard.position.x=-2.4+lt*1.1;o.fl.position.set(o.guard.position.x+0.3,1.5,D/2+1.0)}
   const C=m=='guard'?[[1.6,1.3,D/2+3.4],[1.0,1.2,D/2+2.6],[-0.4,0.8,-0.8]]:[[0.6,1.5,D/2+1.6],[-0.1,1.05,D/2+0.35],[-0.5,0.75,-1.0]];
   o.c.position.copy(lv(C[0],C[1],k));o.c.lookAt(V(...C[2]))}
  if(m=='empty'){o.red.intensity=4+3*Math.sin(t*9);o.bulb.intensity=1.0;o.c.position.copy(lv([0.2,1.6,D/2+1.2],[0.3,0.9,0.3],k));o.c.lookAt(0.4,0.3,-D/2)}
  o.blanket.scale.y=1}};
S.lineup={build(){const sc=new T.Scene();sc.background=new T.Color(0x101216);
  const cv=document.createElement('canvas');cv.width=1024;cv.height=512;const g=cv.getContext('2d');g.fillStyle='#d8d4c8';g.fillRect(0,0,1024,512);g.strokeStyle='#333';g.fillStyle='#333';g.font='bold 22px monospace';
  for(let i=0;i<=16;i++){const y=512-i*30;g.lineWidth=i%4==0?4:1.5;g.beginPath();g.moveTo(0,y);g.lineTo(1024,y);g.stroke();if(i%4==0&&i)g.fillText((i/2)+"'",10,y-6)}
  const tex=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace;const wl=new T.Mesh(new T.PlaneGeometry(9,4.5),new T.MeshStandardMaterial({map:tex,roughness:0.9}));wl.position.set(0,2.25,-0.6);sc.add(wl);
  const fl=new T.Mesh(new T.PlaneGeometry(14,8),M(0x2b2b2e));fl.rotation.x=-Math.PI/2;sc.add(fl);
  sc.add(new T.AmbientLight(0x8890a0,0.7));const s1=new T.SpotLight(0xfff1d8,90,20,0.7,0.6,1.3);s1.position.set(0,6,4);s1.target.position.set(0,1.2,0);sc.add(s1,s1.target);
  const hc=[0x3a2a1c,0xc9a860,0x7a5a36];const men=hc.map((h,i)=>{const p=person({hair:h,shirt:0x5c6670});p.position.set(-1.15+i*1.15,0,0);sc.add(p);return p});
  return {sc,c:cam(42),men}},
 upd(o,lt,d,t,p){const k=eio(lt/d);o.men.forEach((m,i)=>{const u=m.userData;u.head.rotation.y=Math.sin(t*0.8+i)*0.15;u.aL.rotation.z=-0.08;u.aR.rotation.z=0.08;u.body.rotation.y=Math.sin(t*0.5+i*2)*0.05;const q=cl((lt-0.15*i)/0.35);m.position.y=-(1-eio(q))*3});
  o.c.position.copy(lv([-0.8,1.5,9.5],[0.6,1.4,8.0],k));o.c.lookAt(lerp(-0.3,0.25,k),1.2,0);o.c.updateMatrixWorld();
  o.labels=o.men.map(m=>{const v=m.position.clone();v.y+=2.25;v.project(o.c);return [(v.x+1)/2*1080,(1-v.y)/2*1920]})}};
S.climb={build(){const sc=new T.Scene();sc.background=new T.Color(0x07080a);sc.fog=new T.Fog(0x07080a,4,34);
  const wm=M(0x55524b);[[-2,0],[2,0],[0,-2]].forEach(([x,z])=>{const b=new T.Mesh(new T.BoxGeometry(z?4.2:0.2,32,x?4.2:0.2),wm);b.position.set(x,15,z);sc.add(b)});
  const pm=M(0x7b7d80,{metalness:0.8,roughness:0.35});[-1.2,-0.7,0.6,1.1].forEach((x,i)=>{const c=new T.Mesh(new T.CylinderGeometry(0.07,0.07,32,8),pm);c.position.set(x,15,-1.75);sc.add(c);for(let j=0;j<10;j++){const r=new T.Mesh(new T.TorusGeometry(0.09,0.02,4,10),pm);r.position.set(x,j*3.2+1,-1.75);r.rotation.x=Math.PI/2;sc.add(r)}});
  const sky=new T.Mesh(new T.PlaneGeometry(2.6,2.6),E(0x9fb8ff));sky.rotation.x=Math.PI/2;sky.position.set(0,30.5,-0.5);sc.add(sky);
  const top=new T.SpotLight(0xb8c8ff,140,40,0.5,0.6,1.1);top.position.set(0,30,-0.5);top.target.position.set(0,0,-0.8);sc.add(top,top.target);sc.add(new T.AmbientLight(0x506080,1.8));
  const men=[0,1,2].map(i=>{const p=person({shirt:0x6a7888});p.position.set(-0.95+i*0.9,4+i*2.5,-1.45);sc.add(p);return p});return {sc,c:cam(62),men}},
 upd(o,lt,d,t,p){const k=eio(lt/d);o.men.forEach((m,i)=>{climb(m,t*5+i*2);m.position.y=3+i*2.6+lt*2.2});o.c.position.copy(lv([0.4,3.0,1.7],[0.3,8.5,1.6],k));o.c.lookAt(0,9+k*5,-1.5)}};
S.raft={build(){const sc=new T.Scene();night(sc,0.008);stars(sc);const w=water(300,100);sc.add(w);const is=island();is.position.set(-25,-1,-120);is.scale.setScalar(0.9);sc.add(is);cityLights(sc,-300,300);
  const raft=new T.Group();const rb=new T.Mesh(new T.CapsuleGeometry(0.6,2.6,4,10),M(0x3e4338,{roughness:0.6}));rb.rotation.z=Math.PI/2;rb.scale.set(1,1,0.45);raft.add(rb);
  const men=[-0.9,0,0.9].map((x,i)=>{const p=person({shirt:0x6a7888});p.position.set(x,0.1,0);p.rotation.y=Math.PI;raft.add(p);return p});
  const pads=men.map((m,i)=>{const pd=new T.Mesh(new T.BoxGeometry(0.06,0.06,1.4),M(0x7a5a36));raft.add(pd);return pd});
  sc.add(raft);const glow=new T.PointLight(0xaabbff,30,18,1.2);glow.position.set(0,4,4);sc.add(glow);
  const vest=new T.Mesh(new T.TorusGeometry(0.4,0.15,6,12),M(0x8a7a40));vest.rotation.x=Math.PI/2;sc.add(vest);const pad=new T.Mesh(new T.BoxGeometry(0.16,0.07,1.8),M(0x9a6a36));sc.add(pad);
  return {sc,c:cam(52),w,is,raft,men,pads,vest,pad}},
 upd(o,lt,d,t,p){waves(o.w,t,0.35);o.is.userData.piv.rotation.y=t*0.9;const k=eio(lt/d);const m=p.mode||'go';
  const search=m=='search';o.raft.visible=!search;o.vest.visible=o.pad.visible=search;
  if(search){o.sc.background.set(0x5c6670);o.sc.fog.color.set(0x5c6670);o.sc.fog.density=0.012;
   const y=0.35*Math.sin(t*1.3);o.vest.position.set(-1.2,y,0);o.vest.rotation.z=t*0.2;o.pad.position.set(1.6,y*0.8,1.2);o.pad.rotation.y=0.6+t*0.1;
   o.c.position.copy(lv([3.2,2.6,4.2],[1.7,1.5,2.6],k));o.c.lookAt(0.1,0,0.5);return}
  o.sc.background.set(0x060d1c);o.sc.fog.color.set(0x0a1528);o.sc.fog.density=m=='far'?0.016:0.008;
  const z=m=='far'?-lt*3.5:-lt*1.2;o.raft.position.set(0,0.15+0.22*Math.sin(t*1.6),z);o.raft.rotation.z=0.08*Math.sin(t*1.3);o.raft.rotation.x=0.05*Math.sin(t*1.1);
  o.men.forEach((mm,i)=>{sit(mm,t*3.2+i*0.4);const pd=o.pads[i];pd.position.set(mm.position.x+(i-1)*0.5,0.55,-0.1);pd.rotation.x=-0.9+Math.sin(t*3.2+i*0.4)*0.6;pd.rotation.y=(i-1)*0.6});
  const C=m=='far'?[[3,2.0,6.5],[2,2.3,9],[0,0.6,-3]]:[[4.5,1.4,5],[2.2,1.7,3.6],[0,0.8,-1]];o.c.position.copy(lv(C[0],C[1],k));o.c.position.z+=z*0.6;o.c.lookAt(V(C[2][0],C[2][1],C[2][2]+z))}};
// ---- Gardner museum scene (01.12) ----
function cop(){const p=person({shirt:0x1d2b4d,pants:0x151c30,hair:0x2a1d14});const h=p.userData.head;
 const cap=new T.Mesh(new T.CylinderGeometry(0.19,0.17,0.12,14),M(0x111a30));cap.position.y=0.15;h.add(cap);
 const top=new T.Mesh(new T.CylinderGeometry(0.22,0.19,0.05,14),M(0x111a30));top.position.y=0.22;h.add(top);
 const vis=new T.Mesh(new T.BoxGeometry(0.24,0.02,0.12),M(0x050505,{metalness:0.4,roughness:0.3}));vis.position.set(0,0.1,0.17);h.add(vis);
 const badge=new T.Mesh(new T.CircleGeometry(0.035,6),new T.MeshStandardMaterial({color:0xe8c050,metalness:0.9,roughness:0.3}));badge.position.set(-0.1,1.55,0.16);p.userData.body.add(badge);badge.position.set(-0.1,0.55,0.155);
 const belt=new T.Mesh(new T.TorusGeometry(0.2,0.03,4,14),M(0x0a0a0a));belt.rotation.x=Math.PI/2;belt.scale.set(1,0.72,1);belt.position.y=0.18;p.userData.body.add(belt);
 return p}
function gframe(w,h,empty,col){const g=new T.Group();const gold=new T.MeshStandardMaterial({color:0xc89b3c,metalness:0.85,roughness:0.32,flatShading:true});const b=0.16;
 [[0,h/2+b/2,w+2*b,b],[0,-h/2-b/2,w+2*b,b],[-w/2-b/2,0,b,h],[w/2+b/2,0,b,h]].forEach(([x,y,ww,hh])=>{const m=new T.Mesh(new T.BoxGeometry(ww,hh,0.12),gold);m.position.set(x,y,0.06);g.add(m)});
 if(!empty){const cv=document.createElement('canvas');cv.width=128;cv.height=128;const c=cv.getContext('2d');const gr=c.createLinearGradient(0,0,0,128);gr.addColorStop(0,col[0]);gr.addColorStop(1,col[1]);c.fillStyle=gr;c.fillRect(0,0,128,128);
  for(let i=0;i<40;i++){c.fillStyle=`rgba(255,240,200,${0.05+rnd(i)*0.12})`;c.beginPath();c.arc(rnd(i+5)*128,rnd(i+9)*128,3+rnd(i+2)*14,0,6.3);c.fill()}
  const tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;const pl=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map:tx,roughness:0.8}));pl.position.z=0.02;g.add(pl)}
 return g}
S.museum={build(){const sc=new T.Scene();sc.background=new T.Color(0x07080b);sc.fog=new T.Fog(0x07080b,10,40);
  // interior
  const IN=new T.Group();sc.add(IN);
  const fl=new T.Mesh(new T.PlaneGeometry(20,14),M(0x3a2618,{roughness:0.55}));fl.rotation.x=-Math.PI/2;IN.add(fl);
  const wallM=M(0x4a2a24,{roughness:0.95});const bw=new T.Mesh(new T.PlaneGeometry(20,6),wallM);bw.position.set(0,3,-4);IN.add(bw);
  const sw=new T.Mesh(new T.PlaneGeometry(14,6),wallM);sw.rotation.y=Math.PI/2;sw.position.set(-7,3,3);IN.add(sw);
  const mold=new T.Mesh(new T.BoxGeometry(20,0.15,0.1),new T.MeshStandardMaterial({color:0xa8823a,metalness:0.7,roughness:0.4}));mold.position.set(0,5.2,-3.95);IN.add(mold);
  const big=gframe(2.2,2.7,true);big.position.set(0,2.6,-3.97);IN.add(big);
  const fr=[gframe(1.4,1.6,false,['#3a3020','#7a6040']),gframe(1.3,1.1,false,['#203040','#506070']),gframe(1.1,1.4,true),gframe(1.5,1.2,false,['#402818','#806040'])];
  [[-3.4,2.7,-3.97],[3.3,2.9,-3.97],[-5.6,2.6,-3.97],[5.6,2.5,-3.97]].forEach((q,i)=>{fr[i].position.set(...q);IN.add(fr[i])});
  const side=[gframe(1.6,1.3,false,['#283828','#6a7a50']),gframe(1.2,1.5,true)];side.forEach((f,i)=>{f.rotation.y=Math.PI/2;f.position.set(-6.97,2.6,-0.5+i*3.2);IN.add(f)});
  const amb=new T.HemisphereLight(0x8090b0,0x201008,1.1);IN.add(amb);const warm=new T.PointLight(0xffb070,25,18,1.2);warm.position.set(-1,5,1.5);IN.add(warm);
  const spot=new T.SpotLight(0xfff0d0,0,14,0.38,0.5,1.2);spot.position.set(0,5.8,0);spot.target=big;IN.add(spot);
  const cops=[cop(),cop()];cops.forEach(c=>IN.add(c));
  const fls=cops.map(c=>{const s=new T.SpotLight(0xfff6dd,60,16,0.28,0.45,1.3);const tg=new T.Object3D();IN.add(s,tg);s.target=tg;
   const cone=new T.Mesh(new T.ConeGeometry(0.9,6,20,1,true),new T.MeshBasicMaterial({color:0xfff2c0,transparent:true,opacity:0.07,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide}));cone.geometry.translate(0,-3,0);IN.add(cone);return {s,tg,cone}});
  // exterior
  const EX=new T.Group();sc.add(EX);
  const st=new T.Mesh(new T.PlaneGeometry(60,40),M(0x2a2c30,{roughness:0.6,metalness:0.2}));st.rotation.x=-Math.PI/2;EX.add(st);
  const fa=new T.Mesh(new T.BoxGeometry(22,11,4),M(0xb59a86));fa.position.set(0,5.5,-6);EX.add(fa);
  const wm=E(0x2b2216),wl=E(0xffd889);for(let i=0;i<7;i++)for(let j=0;j<3;j++){const w=new T.Mesh(new T.PlaneGeometry(1.0,1.6),(i==5&&j==0)?wl:wm);w.position.set(-9+i*3,2.4+j*3.2,-3.98);EX.add(w)}
  const door=new T.Mesh(new T.PlaneGeometry(1.4,2.4),M(0x2a1a10));door.position.set(4,1.2,-3.97);EX.add(door);
  const lamp=new T.PointLight(0xffc070,14,9,1.4);lamp.position.set(4,3.2,-3.2);EX.add(lamp);const lb=new T.Mesh(new T.SphereGeometry(0.15,8,6),E(0xffe0a0));lb.position.copy(lamp.position);EX.add(lb);
  const ehemi=new T.HemisphereLight(0x5070b0,0x101018,1.4);EX.add(ehemi);const moon=new T.DirectionalLight(0xb0c0ff,1.6);moon.position.set(-10,20,10);EX.add(moon);
  const cops2=[cop(),cop()];cops2.forEach(c=>EX.add(c));
  return {sc,c:cam(48),IN,EX,big,spot,cops,fls,cops2,amb}},
 upd(o,lt,d,t,p){const k=eio(lt/d);const m=p.mode||'hall';const ex=m=='door'||m=='leave';o.IN.visible=!ex;o.EX.visible=ex;
  if(ex){o.sc.background.set(0x0a1428);o.sc.fog.color.set(0x0a1428);const lv2=m=='leave';
   o.cops2.forEach((c,i)=>{walk(c,t*6+i*1.5,0.6);const xx=lv2?lerp(3.6,-2.5,k):lerp(-5.5,2.6,k);c.position.set(xx-(lv2?-1:1)*i*0.5,0,-2.2+i*0.9);c.rotation.y=lv2?-Math.PI/2-0.2:Math.PI/2-0.25});
   const cx=lv2?lerp(2.5,-1.5,k):lerp(-3.5,1.5,k);o.c.position.set(cx-1.2,1.5,4.6);o.c.lookAt(cx+0.6,1.3,-2.4);return}
  o.sc.background.set(0x07080b);o.sc.fog.color.set(0x07080b);
  const empty=m=='empty';o.cops.forEach(c=>c.visible=!empty);o.fls.forEach(f=>{f.s.visible=f.cone.visible=!empty});
  o.spot.intensity=empty?70*cl(lt/0.6):(m=='lit'?80:0);o.amb.intensity=empty?0.55:1.6;
  if(!empty){o.cops.forEach((c,i)=>{walk(c,t*5.5+i*1.7,0.55);const x=-4.5+lt*1.6+i*1.6,z=1.6-i*0.9;c.position.set(x,0,z);c.rotation.y=Math.PI/2+0.35;
    const F=o.fls[i];F.s.position.set(x+0.35,1.45,z+0.1);const sw=Math.sin(t*1.3+i*2);F.tg.position.set(x+1.2+sw*2.2,2.6+0.4*Math.cos(t*1.7+i),-3.9);F.cone.position.copy(F.s.position);F.cone.lookAt(F.tg.position);F.cone.rotateX(-Math.PI/2)});
   o.c.position.copy(lv([-4.5,2.3,9.0],[-1.0,2.1,8.4],k));o.c.lookAt(lerp(-2.4,0.6,k),1.7,-2.5)}
  else{o.c.position.copy(lv([0.3,2.6,7.5],[0,2.6,2.6],k));o.c.lookAt(0,2.6,-4)}}};

S.cipher={build(){const sc=new T.Scene();sc.background=new T.Color(0x060708);sc.fog=new T.Fog(0x060708,8,30);
  const C=17,Rw=20,TS=64;const GL='ABCDEFGHJKLMNOPRSTUVWXYZ+/<>^#%&@123456789qbdpkzylj';
  const PT='IHOPEYOUAREHAVINGLOTSOFFUNINTRYINGTOCATCHMETHATWASNTMEONTHETVSHOWWHICHBRINGSUPAPOINTABOUTME';
  const atlas=(f)=>{const cv=document.createElement('canvas');cv.width=C*TS;cv.height=Rw*TS;const g=cv.getContext('2d');g.fillStyle='#e9e1cc';g.fillRect(0,0,cv.width,cv.height);g.textAlign='center';g.textBaseline='middle';
   for(let r=0;r<Rw;r++)for(let c=0;c<C;c++){f(g,r,c)}const tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=4;return tx};
  const tA=atlas((g,r,c)=>{const i=r*C+c;const ch=GL[Math.floor(rnd(i+3)*GL.length)];g.fillStyle='#1a1a22';g.strokeStyle='#1a1a22';g.lineWidth=5;g.font='bold 44px serif';g.save();g.translate(c*TS+32,r*TS+34);const sh=rnd(i+17);if(sh<0.1){g.beginPath();g.moveTo(0,-18);g.lineTo(17,14);g.lineTo(-17,14);g.closePath();(sh<0.05?g.fill():g.stroke());g.restore();return}if(sh<0.2){g.beginPath();g.arc(0,0,16,0,7);(sh<0.15?g.stroke():g.fill());if(sh<0.13){g.beginPath();g.moveTo(-16,0);g.lineTo(16,0);g.moveTo(0,-16);g.lineTo(0,16);g.stroke()}g.restore();return}if(rnd(i+9)<0.25)g.scale(-1,1);if(rnd(i+11)<0.15)g.scale(1,-1);g.fillText(ch,0,0);g.restore()});
  const tB=atlas((g,r,c)=>{const i=r*C+c;g.fillStyle='#e9d27a';g.fillRect(c*TS+2,r*TS+2,TS-4,TS-4);g.fillStyle='#111';g.font='bold 46px sans-serif';g.fillText(PT[i%PT.length],c*TS+32,r*TS+35)});
  const mA=new T.MeshStandardMaterial({map:tA,roughness:0.8,emissive:0x000000}),mB=new T.MeshStandardMaterial({map:tB,roughness:0.7,emissive:0x302400}),mS=M(0x9c927c);
  const G=new T.Group();sc.add(G);const tiles=[];const sp=0.5;
  for(let r=0;r<Rw;r++)for(let c=0;c<C;c++){const geo=new T.BoxGeometry(0.44,0.44,0.06);const uv=geo.attributes.uv;
   for(let v=16;v<24;v++){const u0=uv.getX(v),v0=uv.getY(v);uv.setXY(v,(c+u0)/C,1-(r+1-v0)/Rw)}
   const mf=mA.clone();const m=new T.Mesh(geo,[mS,mS,mS,mS,mf,mB]);const x=(c-(C-1)/2)*sp,y=((Rw-1)/2-r)*sp;m.position.set(x,y+5,0);m.userData={r,c,x,y,sec:r<9?0:(r<18?1:2),mf};G.add(m);tiles.push(m)}
  sc.add(new T.HemisphereLight(0x9aa6c0,0x100a06,1.2));const key=new T.PointLight(0xffe2b0,60,30,1.1);key.position.set(-3,9,7);sc.add(key);const rim=new T.PointLight(0xff3030,25,20,1.2);rim.position.set(5,2,4);sc.add(rim);
  // desk room
  const D=new T.Group();sc.add(D);const fl=new T.Mesh(new T.PlaneGeometry(30,14),M(0x1c1d22));fl.rotation.x=-Math.PI/2;D.add(fl);
  const dl=new T.PointLight(0xfff0d8,40,20,1.2);dl.position.set(0,5,4);D.add(dl);const mon=[];const hc=[0x3a2a1c,0x6a4a2a,0x1e1610],sh=[0x34506e,0x5a3a3a,0x3a5a3a];const men=[];
  for(let i=0;i<3;i++){const X=(i-1)*2.1;const dk=new T.Mesh(new T.BoxGeometry(1.6,0.08,0.8),M(0x4a3424));dk.position.set(X,0.78,0);D.add(dk);
   const lg=new T.Mesh(new T.BoxGeometry(1.5,0.74,0.7),M(0x2e2018));lg.position.set(X,0.38,0);D.add(lg);
   const sm=new T.Mesh(new T.PlaneGeometry(0.9,0.6),new T.MeshBasicMaterial({map:tA}));sm.position.set(X,1.25,-0.22);D.add(sm);const bx=new T.Mesh(new T.BoxGeometry(0.98,0.68,0.06),M(0x111111));bx.position.set(X,1.25,-0.26);D.add(bx);
   const gl=new T.PointLight(0x9fd0ff,8,4,1.5);gl.position.set(X,1.3,0.4);D.add(gl);mon.push(sm);
   const p=person({hair:hc[i],shirt:sh[i]});p.position.set(X,0.22,0.85);p.rotation.y=Math.PI;D.add(p);men.push(p)}
  return {sc,c:cam(46),G,tiles,D,men}},
 upd(o,lt,d,t,p){const k=eio(lt/d);const m=p.mode||'wall';const desk=m=='team';o.D.visible=desk;o.G.visible=!desk;
  if(desk){o.sc.background.set(0x07090d);o.men.forEach((q,i)=>{sit(q,t*7+i*2);q.userData.body.rotation.x=0.25+Math.sin(t*3+i)*0.04;q.userData.aL.rotation.x=-1.25+Math.sin(t*14+i)*0.12;q.userData.aR.rotation.x=-1.25-Math.sin(t*14+i)*0.12});
   o.c.position.copy(lv([-0.8,3.2,14.5],[0.6,2.8,13.0],k));o.c.lookAt(0,1.3,0);o.c.updateMatrixWorld();
   o.labels=o.men.map(q=>{const v=q.position.clone();v.y+=1.95;v.project(o.c);return [(v.x+1)/2*1080,(1-v.y)/2*1920]});return}
  o.labels=null;const n=o.tiles.length;
  o.tiles.forEach((q,i)=>{const u=q.userData;let x=u.x,y=u.y+5,z=0,ry=0;let em=0;
   const fl=rnd(i*7+Math.floor(t*6));
   if(m=='wall'){em=fl<0.03?0.6:0}
   if(m=='diag'){const L=Math.floor(4+k*34);let idx=-1;for(let j=0;j<Math.min(L,153);j++){if((j%9)==u.r&&((2*j)%17)==u.c&&u.r<9){idx=j;break}}if(idx>=0)em=1}
   if(m=='split'){const s=u.sec;const g=eio(cl(lt/(d*0.7)));y+=(s==0?1.2:s==2?-1.4:0)*g;z=(s==1?0.8:-0.4*s)*g;x+=(s-1)*0.6*g}
   if(m=='solved'){const w=cl((lt*1.3-(u.r*0.06+u.c*0.025))/0.5);ry=Math.PI*eio(w);em=0}
   q.position.set(x,y,z);q.rotation.y=ry;q.userData.mf.emissive.setRGB(em*0.75,em*0.45,0)});
  if(m=='wall'){o.c.position.copy(lv([-2.5,8.5,8.5],[1.8,4.2,11.5],k));o.c.lookAt(lerp(-1,0.3,k),lerp(7.5,5.2,k),0)}
  else if(m=='diag'){o.c.position.copy(lv([-1.0,8.2,8.0],[0,7.4,9.0],k));o.c.lookAt(0,lerp(7.8,7.0,k),0)}
  else if(m=='split'){o.c.position.copy(lv([5,5.5,14],[3.2,5,15.5],k));o.c.lookAt(0,5,0)}
  else {o.c.position.copy(lv([0,8.6,7.5],[0,7.6,9.5],k));o.c.lookAt(0,lerp(8.4,7.2,k),0)}}};
// ---------- vault (Antwerp 2003): modes door | sensor | boxes | gems | dump | sandwich ----------
function thief(){const p=person({shirt:0x1b1c20,pants:0x121316,hair:0x111111,skin:0xc99a78});const h=p.userData.head;
 const b=new T.Mesh(new T.SphereGeometry(0.185,14,10,0,Math.PI*2,0,Math.PI*0.55),M(0x0d0d0f));b.position.y=0.03;h.add(b);
 const g=new T.Mesh(new T.BoxGeometry(0.14,0.03,0.1),M(0x222222));return p}
function gem(s,col){const m=new T.Mesh(new T.OctahedronGeometry(s,0),new T.MeshStandardMaterial({color:col||0x9fdcff,metalness:0.9,roughness:0.05,emissive:0x203850,flatShading:true}));m.scale.y=0.8;return m}
function biteShape(L,W){const s=new T.Shape();s.moveTo(-L/2,-W/2);s.lineTo(L/2-0.05,-W/2);s.absarc(L/2-0.02,-W/4,0.16,-Math.PI/2,Math.PI/2,true);s.lineTo(L/2+0.02,0.02);s.absarc(L/2-0.06,W/4,0.17,-Math.PI/2,Math.PI/2,true);s.lineTo(L/2-0.1,W/2);s.lineTo(-L/2,W/2);s.closePath();return s}
function tex(fn,w=256,h=256){const cv=document.createElement('canvas');cv.width=w;cv.height=h;fn(cv.getContext('2d'),w,h);const t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;return t}
S.vault={build(){const sc=new T.Scene();sc.background=new T.Color(0x07080a);sc.fog=new T.Fog(0x07080a,9,34);
  const steel=new T.MeshStandardMaterial({color:0x9aa3ad,metalness:0.85,roughness:0.35,flatShading:true});
  const steelD=new T.MeshStandardMaterial({color:0x5c636b,metalness:0.8,roughness:0.45,flatShading:true});
  // ===== vault room with boxes =====
  const VA=new T.Group();sc.add(VA);
  const fl=new T.Mesh(new T.PlaneGeometry(20,16),M(0x3b3d42,{roughness:0.5,metalness:0.2}));fl.rotation.x=-Math.PI/2;VA.add(fl);
  const back=new T.Mesh(new T.PlaneGeometry(20,7),M(0x0c0d0f));back.position.set(0,3.5,-4.06);VA.add(back);
  const doors=[],gemsIn=[];const C=12,R=8,bw=0.62,bh=0.42;
  for(let r=0;r<R;r++)for(let c=0;c<C;c++){const x=(c-(C-1)/2)*(bw+0.04),y=0.5+r*(bh+0.04);
   const fr=new T.Mesh(new T.BoxGeometry(bw+0.04,bh+0.04,0.06),steelD);fr.position.set(x,y,-4.0);VA.add(fr);
   const cav=new T.Mesh(new T.PlaneGeometry(bw,bh),E(0x050505));cav.position.set(x,y,-3.965);VA.add(cav);
   const pv=new T.Group();pv.position.set(x-bw/2,y,-3.94);VA.add(pv);
   const dr=new T.Mesh(new T.BoxGeometry(bw,bh,0.035),steel);dr.position.x=bw/2;pv.add(dr);
   const kh=new T.Mesh(new T.CircleGeometry(0.035,10),E(0x111111));kh.position.set(bw*0.78,0,0.02);pv.add(kh);
   const nb=new T.Mesh(new T.PlaneGeometry(0.16,0.06),E(0xd8c890));nb.position.set(bw*0.4,0.1,0.02);pv.add(nb);
   pv.userData={r,c,o:rnd(r*31+c*7)};doors.push(pv);
   if(rnd(r*13+c*3)<0.5){const g=gem(0.06,rnd(r+c)<0.2?0xfff2c0:0xe8f8ff);g.position.set(x,y-0.12,-3.9);g.visible=false;VA.add(g);gemsIn.push(g)}}
  // side wall + sensor
  const sw=new T.Mesh(new T.PlaneGeometry(16,7),M(0x2a2c30));sw.rotation.y=Math.PI/2;sw.position.set(-4.2,3.5,0);VA.add(sw);
  const sen=new T.Group();sen.position.set(-4.15,3.4,-1.6);sen.rotation.y=Math.PI/2;VA.add(sen);
  const sb=new T.Mesh(new T.BoxGeometry(0.5,0.34,0.22),M(0xe6e6e0));sb.position.z=0.11;sen.add(sb);
  const lens=new T.Mesh(new T.SphereGeometry(0.11,14,10,0,Math.PI*2,0,Math.PI/2),new T.MeshStandardMaterial({color:0x222,metalness:0.2,roughness:0.1}));lens.rotation.x=Math.PI/2;lens.position.z=0.22;sen.add(lens);
  const led=new T.Mesh(new T.SphereGeometry(0.035,8,6),new T.MeshBasicMaterial({color:0xff2020}));led.position.set(0.17,0.1,0.23);sen.add(led);
  const scan=new T.Mesh(new T.ConeGeometry(2.4,6,24,1,true),new T.MeshBasicMaterial({color:0xff2a2a,transparent:true,opacity:0.08,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide}));scan.geometry.translate(0,-3,0);scan.rotation.x=-Math.PI/2;scan.position.z=0.25;sen.add(scan);
  const shield=new T.Mesh(new T.BoxGeometry(0.66,0.5,0.04),M(0xf4f4ee,{roughness:1}));sen.add(shield);
  const red=new T.PointLight(0xff2020,6,5,1.5);red.position.set(-3.6,3.4,-1.6);VA.add(red);
  const vh=new T.HemisphereLight(0x8a96b0,0x141414,0.9);VA.add(vh);const top=new T.PointLight(0xd8e4ff,30,16,1.2);top.position.set(0,6.2,1);VA.add(top);
  const th=[thief(),thief()];th.forEach(q=>VA.add(q));
  const fls=th.map(()=>{const s=new T.SpotLight(0xfff6dd,70,16,0.3,0.45,1.3);const tg=new T.Object3D();VA.add(s,tg);s.target=tg;
   const cone=new T.Mesh(new T.ConeGeometry(0.8,5,20,1,true),new T.MeshBasicMaterial({color:0xfff2c0,transparent:true,opacity:0.07,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide}));cone.geometry.translate(0,-2.5,0);VA.add(cone);return {s,tg,cone}});
  // ===== round vault door =====
  const DR=new T.Group();sc.add(DR);
  const wall=new T.Mesh(new T.BoxGeometry(14,8,0.8),M(0x6d7177,{roughness:0.8}));wall.position.set(0,4,-1);DR.add(wall);
  const hole=new T.Mesh(new T.CircleGeometry(1.62,40),new T.MeshBasicMaterial({color:0x8a7448}));hole.position.set(0,2.1,-0.58);DR.add(hole);
  const ring=new T.Mesh(new T.TorusGeometry(1.72,0.16,10,40),steel);ring.position.set(0,2.1,-0.55);DR.add(ring);
  const hinge=new T.Group();hinge.position.set(1.72,2.1,-0.35);DR.add(hinge);
  const vd=new T.Group();vd.position.x=-1.72;hinge.add(vd);
  const disc=new T.Mesh(new T.CylinderGeometry(1.6,1.6,0.55,40),steel);disc.rotation.x=Math.PI/2;vd.add(disc);
  for(let i=0;i<18;i++){const a=i/18*Math.PI*2;const bo=new T.Mesh(new T.CylinderGeometry(0.06,0.06,0.08,8),steelD);bo.rotation.x=Math.PI/2;bo.position.set(Math.cos(a)*1.4,Math.sin(a)*1.4,0.3);vd.add(bo)}
  const wheel=new T.Group();wheel.position.z=0.42;vd.add(wheel);const wt=new T.Mesh(new T.TorusGeometry(0.55,0.05,8,24),steelD);wheel.add(wt);
  for(let i=0;i<3;i++){const sp=new T.Mesh(new T.CylinderGeometry(0.035,0.035,1.1,8),steelD);sp.rotation.z=i*Math.PI/3;wheel.add(sp)}
  const dial=new T.Mesh(new T.CylinderGeometry(0.22,0.22,0.08,24),new T.MeshStandardMaterial({color:0x2a2a2a,metalness:0.6,roughness:0.3}));dial.rotation.x=Math.PI/2;dial.position.set(0,0.95,0.32);vd.add(dial);
  const dfl=new T.Mesh(new T.PlaneGeometry(20,12),M(0x2f3135,{roughness:0.5,metalness:0.2}));dfl.rotation.x=-Math.PI/2;dfl.position.z=4;DR.add(dfl);
  const glow=new T.PointLight(0xffe0a0,0,12,1.3);glow.position.set(0,2.1,-0.2);DR.add(glow);
  DR.add(new T.HemisphereLight(0x7080a0,0x101010,0.9));const dk=new T.PointLight(0xb8c8ff,22,14,1.2);dk.position.set(-3,5,4);DR.add(dk);
  const th2=[thief(),thief()];th2.forEach(q=>DR.add(q));
  // ===== gems on velvet =====
  const GM=new T.Group();sc.add(GM);
  const vel=new T.Mesh(new T.PlaneGeometry(12,12),M(0x060a18,{roughness:1}));vel.rotation.x=-Math.PI/2;GM.add(vel);
  const gl=[];for(let i=0;i<90;i++){const a=rnd(i)*6.28,rr=Math.pow(rnd(i+40),0.6)*1.6;const g=gem(0.06+rnd(i+3)*0.07,rnd(i+9)<0.15?0xffe9a8:0xeef9ff);g.position.set(Math.cos(a)*rr,0.08+rnd(i+5)*0.25*(1.6-rr),Math.sin(a)*rr);g.rotation.set(rnd(i+1)*3,rnd(i+2)*3,rnd(i+4)*3);GM.add(g);gl.push(g)}
  GM.add(new T.HemisphereLight(0x9ab0ff,0x050505,0.6));const gs=new T.SpotLight(0xffffff,90,14,0.4,0.6,1.1);gs.position.set(0,6,2);gs.target.position.set(0,0,0);GM.add(gs,gs.target);
  const gp=[new T.PointLight(0x80c8ff,30,6,1.5),new T.PointLight(0xffd080,24,6,1.5)];gp.forEach(q=>GM.add(q));
  // ===== forest =====
  const FO=new T.Group();sc.add(FO);
  const gr=new T.Mesh(new T.PlaneGeometry(80,80),M(0x2c2a1c,{roughness:1}));gr.rotation.x=-Math.PI/2;FO.add(gr);
  const trunkM=M(0x3a2a1c),leafM=M(0x1d3324),leafM2=M(0x26402c);
  for(let i=0;i<70;i++){const x=(rnd(i)-0.5)*44,z=-3-rnd(i+20)*30;if(Math.abs(x)<3&&z>-7)continue;const s=0.8+rnd(i+7)*0.9;const tr=new T.Group();
   const tk=new T.Mesh(new T.CylinderGeometry(0.12*s,0.16*s,1.6*s,6),trunkM);tk.position.y=0.8*s;tr.add(tk);
   for(let j=0;j<3;j++){const cn=new T.Mesh(new T.ConeGeometry((1.3-j*0.3)*s,1.7*s,7),j%2?leafM:leafM2);cn.position.y=(2+j*0.9)*s;tr.add(cn)}tr.position.set(x,0,z);FO.add(tr)}
  const leaves=new T.InstancedMesh(new T.PlaneGeometry(0.12,0.08),M(0x5a4020,{side:T.DoubleSide}),400);const dm=new T.Object3D();
  for(let i=0;i<400;i++){dm.position.set((rnd(i+500)-0.5)*14,0.01,(rnd(i+900)-0.5)*10+1);dm.rotation.set(-Math.PI/2,0,rnd(i)*6);dm.updateMatrix();leaves.setMatrixAt(i,dm.matrix)}FO.add(leaves);
  const hw=[];for(let i=0;i<14;i++){const c=new T.Mesh(new T.SphereGeometry(0.12,6,4),E(i%2?0xffe8b0:0xff3030));c.position.set(-30+i*4,0.6,-34);FO.add(c);hw.push(c)}
  const fh=new T.HemisphereLight(0x6078b0,0x181410,1.3);FO.add(fh);const fm=new T.DirectionalLight(0xb0c4ff,1.4);fm.position.set(-8,14,6);FO.add(fm);
  const bags=[];const bagM=M(0x1e2820,{roughness:0.3,metalness:0.15});
  [[-0.6,0.1,0.9],[0.5,-0.3,1.0],[1.4,0.4,0.8],[-1.5,0.8,0.75]].forEach(([x,z,s],i)=>{const b=new T.Group();const body=new T.Mesh(new T.SphereGeometry(0.45*s,12,10),bagM);body.scale.set(1,0.85,0.9);body.position.y=0.36*s;b.add(body);
   const nk=new T.Mesh(new T.CylinderGeometry(0.05*s,0.1*s,0.14*s,6),bagM);nk.position.y=0.74*s;b.add(nk);[-1,1].forEach(q=>{const ear=new T.Mesh(new T.SphereGeometry(0.09*s,6,4),bagM);ear.scale.set(1.4,0.5,0.7);ear.position.set(q*0.09*s,0.83*s,0);ear.rotation.z=q*0.6;b.add(ear)});body.scale.set(1.15,0.8,0.95);b.position.set(x,0,z);b.rotation.y=rnd(i)*3;FO.add(b);bags.push(b)});
  const papers=[];for(let i=0;i<10;i++){const pp=new T.Mesh(new T.PlaneGeometry(0.3,0.4),M(i%3?0xe8e4d8:0xb8c8d8,{side:T.DoubleSide}));pp.rotation.set(-Math.PI/2,0,rnd(i)*6);pp.position.set((rnd(i+3)-0.5)*4,0.02,(rnd(i+6)-0.5)*2.4+0.3);FO.add(pp);papers.push(pp)}
  const dumper=thief();FO.add(dumper);
  // sandwich
  const SW=new T.Group();FO.add(SW);
  const shp=biteShape(1.3,0.62);const ex=(d)=>new T.ExtrudeGeometry(shp,{depth:d,bevelEnabled:true,bevelSize:0.03,bevelThickness:0.03,bevelSegments:2});
  const crumb=M(0xd8b070,{roughness:0.95}),crust=M(0xa8702e,{roughness:0.9});
  const b1=new T.Mesh(ex(0.14),[crust,crumb]);const b2=new T.Mesh(ex(0.14),[crust,crumb]);
  const sal=new T.Mesh(new T.ExtrudeGeometry(shp,{depth:0.06,bevelEnabled:false}),M(0x9c2a2a,{roughness:0.6}));
  [b1,sal,b2].forEach((m,i)=>{m.rotation.x=-Math.PI/2;m.position.y=[0.03,0.2,0.29][i];SW.add(m)});
  for(let i=0;i<6;i++){const sd=new T.Mesh(new T.CylinderGeometry(0.17,0.17,0.07,16),M(0xa83232,{roughness:0.55}));sd.position.set(-0.45+i*0.17,0.235,(i%2?0.27:-0.27));SW.add(sd)}
  const wrap=new T.Mesh(new T.PlaneGeometry(1.9,1.3),M(0x9a968a,{side:T.DoubleSide,roughness:0.7}));wrap.rotation.x=-Math.PI/2;wrap.rotation.z=0.25;wrap.position.y=0.015;SW.add(wrap);
  SW.position.set(0,0,1.4);SW.rotation.y=-0.4;
  const tent=new T.Group();const tt=tex((c,w,h)=>{c.fillStyle='#f2c400';c.fillRect(0,0,w,h);c.fillStyle='#111';c.font='bold 190px Arial';c.textAlign='center';c.textBaseline='middle';c.fillText('1',w/2,h/2+10)});
  [-1,1].forEach(s=>{const pl=new T.Mesh(new T.PlaneGeometry(0.36,0.42),new T.MeshStandardMaterial({map:tt,side:T.DoubleSide,roughness:0.6}));pl.position.set(0,0.19,s*0.08);pl.rotation.x=s*0.38;tent.add(pl)});
  tent.position.set(1.05,0,1.0);tent.rotation.y=-0.5;FO.add(tent);
  const torch=new T.SpotLight(0xf4f8ff,0,10,0.32,0.5,1.2);const ttg=new T.Object3D();FO.add(torch,ttg);torch.target=ttg;
  return {sc,c:cam(46),VA,DR,GM,FO,SW,tent,doors,gemsIn,th,fls,shield,led,scan,red,hinge,wheel,dial,glow,hole,th2,gl,gs,gp,hw,bags,papers,dumper,torch,ttg,fh,fm}},
 upd(o,lt,d,t,p){const k=eio(lt/d);const m=p.mode||'boxes';
  const G={door:'DR',sensor:'VA',boxes:'VA',gems:'GM',dump:'FO',sandwich:'FO',found:'FO'}[m];['VA','DR','GM','FO'].forEach(n=>o[n].visible=n==G);
  if(G=='FO'){const day=m!='dump';o.sc.background.set(day?0x6a7480:0x0a1428);o.sc.fog=new T.Fog(day?0x6a7480:0x0a1428,8,day?40:30);o.fh.intensity=day?2.2:2.6;o.fm.intensity=day?2.4:2.4;
   o.hw.forEach((c,i)=>{c.position.x=-30+((i*4+t*14)%56);c.visible=!day});
   const sw=m!='dump';o.SW.visible=sw;o.tent.visible=m=='sandwich';
   if(m=='dump'){const u=o.dumper;u.visible=true;walk(u,t*6,0.55);u.position.set(lerp(-4,1.2,k),0,-1.0);u.rotation.y=Math.PI/2-0.2;u.userData.aR.rotation.x=-0.3;
    o.bags.forEach((b,i)=>{const show=lt>0.25+i*0.22;b.visible=show});o.papers.forEach((q,i)=>q.visible=lt>0.6+i*0.08);
    o.torch.intensity=0;o.c.position.copy(lv([-3.2,1.8,6.2],[0.2,1.6,5.4],k));o.c.lookAt(lerp(-1.5,0.4,k),0.7,0)}
   else{o.dumper.visible=false;o.bags.forEach(b=>b.visible=true);o.papers.forEach(q=>q.visible=true);
    if(m=='found'){o.SW.visible=false;o.torch.intensity=0;o.c.position.copy(lv([2.8,2.6,6.5],[1.2,1.6,4.4],k));o.c.lookAt(0,0.4,0.6)}
    else{o.torch.intensity=35;o.torch.position.set(1.8,2.6,3.2);o.ttg.position.set(Math.sin(t*1.2)*0.4,0,1.4+Math.cos(t*0.9)*0.2);
     o.c.position.copy(lv([1.2,3.0,4.6],[0.7,2.3,3.6],k));o.c.lookAt(0.1,0.15,1.3)}}
   return}
  o.sc.fog=new T.Fog(0x07080a,9,34);o.sc.background.set(0x07080a);
  if(m=='door'){const a=-eio(cl((lt-0.15)/(d*0.8)))*1.25;o.hinge.rotation.y=a;o.wheel.rotation.z=-lt*2.2;o.dial.rotation.y=lt*3;o.glow.intensity=25*cl(-a);
   o.th2.forEach((q,i)=>{q.position.set(-2.3+i*0.9,0,1.2+i*0.6);q.rotation.y=Math.PI*0.75;const u=q.userData;u.aR.rotation.x=-1.1;u.aL.rotation.x=-0.2;walk(q,t*0.5+i,0.05)});
   o.c.position.copy(lv([-3.8,2.5,8.4],[-3.0,2.3,7.2],k));o.c.lookAt(0.2,2.0,-0.6);return}
  if(m=='gems'){o.gl.forEach((g,i)=>{g.rotation.y=rnd(i)*6+t*0.6*(i%2?1:-1);const sp=rnd(i*3+Math.floor(t*8));g.material.emissive.setRGB(sp>0.9?0.9:0.1,sp>0.9?0.95:0.2,sp>0.9?1:0.35)});
   o.gp[0].position.set(Math.cos(t*1.5)*2,1.2,Math.sin(t*1.5)*2);o.gp[1].position.set(Math.cos(t*1.5+3)*2,1.0,Math.sin(t*1.5+3)*2);
   const a=lt*0.25;o.c.position.set(Math.sin(a)*lerp(3.6,2.7,k),lerp(2.4,1.8,k),Math.cos(a)*lerp(3.6,2.7,k));o.c.lookAt(0,0.25,0);return}
  // vault interior
  const sens=m=='sensor';
  const cov=sens?(p.cover?eio(cl((lt-0.4)/0.8)):0):1;o.shield.position.set(lerp(-1.4,0,cov),lerp(-0.7,0,cov),0.45);o.shield.visible=cov>0.02;
  const on=sens?(cov<0.95):false;o.led.visible=on&&Math.sin(t*14)>-0.3;o.scan.visible=on;o.red.intensity=on?6:0;
  const open=m=='boxes'?k:0;
  o.doors.forEach(q=>{const u=q.userData;const s=cl((open*1.6-u.o)/0.35);q.rotation.y=-eio(s)*1.9});
  o.gemsIn.forEach((g,i)=>{g.visible=open>0.25;g.rotation.y=t*2+i});
  o.th.forEach((q,i)=>{q.visible=!sens;walk(q,t*0.6+i,0.06);q.position.set(-1.3+i*2.1,0,-2.4+i*0.25);q.rotation.y=Math.PI;const u=q.userData;u.aR.rotation.x=-1.3+Math.sin(t*3+i)*0.2;
   const F=o.fls[i];F.s.visible=F.cone.visible=!sens;F.s.position.set(q.position.x+0.25,1.5,q.position.z+0.1);F.tg.position.set(q.position.x+Math.sin(t*1.1+i*2)*1.4,2.0+0.6*Math.cos(t*1.4+i),-4);F.cone.position.copy(F.s.position);F.cone.lookAt(F.tg.position);F.cone.rotateX(-Math.PI/2)});
  if(sens){o.c.position.copy(lv([-1.2,3.0,0.9],[-1.8,3.25,0.3],k));o.c.lookAt(-4.15,3.4,-1.6)}
  else{o.c.position.copy(lv([2.6,3.8,5.8],[-0.8,2.6,3.6],k));o.c.lookAt(lerp(0.8,-0.4,k),2.2,-4)}}};
function lemonGeo(s){const g=new T.SphereGeometry(s,22,16);const pa=g.attributes.position;for(let i=0;i<pa.count;i++){const x=pa.getX(i),y=pa.getY(i),z=pa.getZ(i);const ay=Math.abs(y)/s;const tip=Math.pow(ay,6)*0.35*s;const n=1+0.025*Math.sin(x*60)*Math.sin(z*60);pa.setXYZ(i,x*0.82*n,(y+Math.sign(y)*tip)*1.18,z*0.82*n)}g.computeVertexNormals();return g}
const lemM=()=>new T.MeshStandardMaterial({color:0xe6b800,roughness:0.45,metalness:0.05,emissive:0x1a1200});
function lemonHalf(s){const g=new T.Group();const sh=new T.Mesh(new T.SphereGeometry(s,22,14,0,Math.PI*2,0,Math.PI/2),Object.assign(lemM(),{side:T.DoubleSide}));sh.scale.set(1,0.9,1);g.add(sh);
 const ft=tex((c,w,h)=>{c.fillStyle='#f3e48a';c.fillRect(0,0,w,h);c.fillStyle='#fff7d0';c.beginPath();c.arc(w/2,h/2,w*0.47,0,7);c.fill();for(let i=0;i<10;i++){const a=i/10*6.283;c.fillStyle='#f6d23a';c.beginPath();c.moveTo(w/2,h/2);c.arc(w/2,h/2,w*0.43,a+0.05,a+0.57);c.closePath();c.fill()}c.fillStyle='#fffbe6';c.beginPath();c.arc(w/2,h/2,w*0.05,0,7);c.fill()});
 const face=new T.Mesh(new T.CircleGeometry(s*0.99,32),new T.MeshStandardMaterial({map:ft,roughness:0.3,emissive:0x2a2200}));face.rotation.x=-Math.PI/2;face.position.y=0.001;g.add(face);g.rotation.x=Math.PI;return g}
function drops(n,col){const a=[];for(let i=0;i<n;i++){const d=new T.Mesh(new T.SphereGeometry(0.03,8,6),new T.MeshStandardMaterial({color:col||0xfff27a,roughness:0.05,metalness:0.1,transparent:true,opacity:0.85,emissive:0x403000}));d.scale.y=1.5;a.push(d)}return a}
function crt(){const g=new T.Group();const st=tex((c,w,h)=>{c.fillStyle='#0d1a24';c.fillRect(0,0,w,h);c.fillStyle='#b01818';c.fillRect(0,0,w,h*0.16);c.fillStyle='#fff';c.font='bold 38px Arial';c.textAlign='center';c.fillText('CRIME STOPPERS',w/2,h*0.11);
  c.fillStyle='#6b7a86';c.beginPath();c.ellipse(w/2,h*0.48,w*0.13,h*0.17,0,0,7);c.fill();c.beginPath();c.ellipse(w/2,h*0.86,w*0.27,h*0.2,0,0,7);c.fill();
  c.fillStyle='#ffd400';c.font='bold 34px Arial';c.fillText('HAVE YOU SEEN THIS MAN?',w/2,h*0.95);c.fillStyle='#fff';c.font='bold 30px monospace';c.textAlign='left';c.fillText('11:00 PM',14,h*0.24);
  c.globalAlpha=0.18;for(let y=0;y<h;y+=4){c.fillStyle='#000';c.fillRect(0,y,w,2)}},512,384);
 const box=new T.Mesh(new T.BoxGeometry(1.5,1.15,1.1),M(0x3a2a1e,{roughness:0.6}));g.add(box);
 const scr=new T.Mesh(new T.PlaneGeometry(1.12,0.84),new T.MeshBasicMaterial({map:st}));scr.position.set(-0.08,0.02,0.56);g.add(scr);
 [0.28,0.08].forEach(y=>{const k=new T.Mesh(new T.CylinderGeometry(0.05,0.05,0.04,12),M(0x999999,{metalness:0.6}));k.rotation.x=Math.PI/2;k.position.set(0.62,y,0.56);g.add(k)});
 [-0.5,0.5].forEach(x=>{const l=new T.Mesh(new T.CylinderGeometry(0.03,0.02,0.7,6),M(0x222222));l.position.set(x,-0.9,0.2);l.rotation.z=x*0.25;g.add(l)});return {g,scr}}
S.lemon={build(){const sc=new T.Scene();sc.background=new T.Color(0x08070a);sc.fog=new T.Fog(0x08070a,8,30);
  // ===== HERO lemon =====
  const HE=new T.Group();sc.add(HE);
  const lem=new T.Mesh(lemonGeo(0.55),lemM());lem.rotation.z=1.2;lem.position.set(-0.45,0.65,0);HE.add(lem);
  const half=lemonHalf(0.5);half.rotation.x=Math.PI*0.5+0.3;half.position.set(0.55,0.55,0.35);HE.add(half);
  const ped=new T.Mesh(new T.CylinderGeometry(1.6,1.6,0.1,40),M(0x15151a,{roughness:0.3,metalness:0.5}));ped.position.y=0.05;HE.add(ped);
  const hd=drops(14);hd.forEach(d=>HE.add(d));
  HE.add(new T.HemisphereLight(0xfff0c0,0x101018,1.0));const hs=new T.SpotLight(0xfff4d8,45,12,0.5,0.5,1.2);hs.position.set(1.5,4,3);hs.target.position.set(0,0.5,0);HE.add(hs,hs.target);
  const rim=new T.PointLight(0xff5020,25,6,1.5);rim.position.set(-2,1.4,-1.5);HE.add(rim);
  // ===== ROOM (face rub / polaroid) =====
  const RM=new T.Group();sc.add(RM);
  const fl=new T.Mesh(new T.PlaneGeometry(14,14),M(0x3c3630));fl.rotation.x=-Math.PI/2;RM.add(fl);
  const wl=new T.Mesh(new T.PlaneGeometry(14,6),M(0x6e6a5c));wl.position.set(0,3,-2.5);RM.add(wl);
  const mir=new T.Mesh(new T.PlaneGeometry(1.4,1.8),new T.MeshStandardMaterial({color:0x8fa3b0,metalness:0.9,roughness:0.15}));mir.position.set(0,1.7,-2.46);RM.add(mir);
  const mfr=new T.Mesh(new T.BoxGeometry(1.55,1.95,0.04),M(0x2a1e14));mfr.position.set(0,1.7,-2.49);RM.add(mfr);
  const rob=person({shirt:0x7a2f2a,pants:0x2a2f3a,hair:0x151010,skin:0x8a5a3c});rob.position.set(0,0,-0.6);RM.add(rob);
  const shine=new T.Mesh(new T.SphereGeometry(0.176,14,10,-Math.PI*0.35,Math.PI*0.7,0.35,1.6),new T.MeshStandardMaterial({color:0xffee55,transparent:true,opacity:0,roughness:0.05,metalness:0.2,emissive:0x504000}));shine.scale.set(0.92,1.05,1);rob.userData.head.add(shine);
  const hl=lemonHalf(0.09);RM.add(hl);const fd=drops(8);fd.forEach(d=>RM.add(d));
  const tab=new T.Mesh(new T.BoxGeometry(2.2,0.08,1.1),M(0x5a3a22,{roughness:0.6}));tab.position.set(0,0.9,0.9);RM.add(tab);
  [[-1,0.4],[1,0.4],[-1,1.4],[1,1.4]].forEach(([x,z])=>{const l=new T.Mesh(new T.BoxGeometry(0.07,0.9,0.07),M(0x3a2516));l.position.set(x,0.45,z);RM.add(l)});
  const pc=new T.Group();pc.position.set(-0.2,0.94,0.9);RM.add(pc);
  const pb=new T.Mesh(new T.BoxGeometry(0.62,0.32,0.46),M(0xe8e4dc,{roughness:0.5}));pb.position.y=0.16;pc.add(pb);
  const pt=new T.Mesh(new T.BoxGeometry(0.62,0.12,0.3),M(0x1a1a1a));pt.position.set(0,0.38,-0.08);pc.add(pt);
  const lens=new T.Mesh(new T.CylinderGeometry(0.1,0.11,0.08,20),M(0x111111,{metalness:0.5,roughness:0.2}));lens.rotation.x=Math.PI/2;lens.position.set(0.1,0.2,0.25);pc.add(lens);
  const gls=new T.Mesh(new T.CircleGeometry(0.075,20),new T.MeshStandardMaterial({color:0x223344,metalness:0.9,roughness:0.05}));gls.position.set(0.1,0.2,0.295);pc.add(gls);
  [0xe03030,0xf09020,0xf0d020,0x40b040,0x3070d0].forEach((c,i)=>{const s=new T.Mesh(new T.BoxGeometry(0.03,0.2,0.005),E(c));s.position.set(-0.2+i*0.03,0.16,0.232);pc.add(s)});
  const flash=new T.PointLight(0xffffff,0,6,1.2);flash.position.set(0.1,1.4,1.4);RM.add(flash);
  const prT=tex((c,w,h)=>{c.fillStyle='#f4f2ec';c.fillRect(0,0,w,h);const g=c.createLinearGradient(0,0,0,h*0.78);g.addColorStop(0,'#4a463e');g.addColorStop(1,'#2c2a26');c.fillStyle=g;c.fillRect(w*0.07,h*0.07,w*0.86,h*0.7)},256,300);
  const prn=new T.Mesh(new T.PlaneGeometry(0.42,0.5),new T.MeshStandardMaterial({map:prT,roughness:0.6,side:T.DoubleSide}));pc.add(prn);
  RM.add(new T.HemisphereLight(0xfff0d8,0x201810,1.6));const bulb=new T.PointLight(0xffd8a0,30,10,1.3);bulb.position.set(0.6,2.8,1.2);RM.add(bulb);
  // ===== BANK =====
  const BK=new T.Group();sc.add(BK);
  const bf=new T.Mesh(new T.PlaneGeometry(20,20),M(0x8a8478,{roughness:0.35,metalness:0.1}));bf.rotation.x=-Math.PI/2;BK.add(bf);
  const bw=new T.Mesh(new T.PlaneGeometry(20,7),M(0xb8ae98));bw.position.set(0,3.5,-4);BK.add(bw);
  const cnt=new T.Mesh(new T.BoxGeometry(7,1.15,0.8),M(0x5a3a22,{roughness:0.5}));cnt.position.set(0,0.575,-2.6);BK.add(cnt);
  const top=new T.Mesh(new T.BoxGeometry(7.1,0.06,0.9),M(0x2a2a2a,{metalness:0.4,roughness:0.3}));top.position.set(0,1.18,-2.6);BK.add(top);
  const glass=new T.Mesh(new T.PlaneGeometry(7,1.3),new T.MeshStandardMaterial({color:0xaad0e0,transparent:true,opacity:0.18,metalness:0.8,roughness:0.05}));glass.position.set(0,1.86,-2.6);BK.add(glass);
  for(let i=0;i<4;i++){const b=new T.Mesh(new T.BoxGeometry(0.06,1.3,0.06),M(0x888888,{metalness:0.7}));b.position.set(-3.45+i*2.3,1.86,-2.6);BK.add(b)}
  const sign=new T.Mesh(new T.PlaneGeometry(2.6,0.55),new T.MeshBasicMaterial({map:tex((c,w,h)=>{c.fillStyle='#183048';c.fillRect(0,0,w,h);c.fillStyle='#e8d8a0';c.font='bold 70px Georgia';c.textAlign='center';c.textBaseline='middle';c.fillText('TELLER',w/2,h/2)},512,108)}));sign.position.set(0,3.2,-3.95);BK.add(sign);
  const teller=person({shirt:0xdcdcdc,pants:0x333333,hair:0x6a4a2a,skin:0xe0b090});teller.position.set(0.3,0,-3.3);BK.add(teller);
  const cc=new T.Group();cc.position.set(-3.6,3.6,-1.2);BK.add(cc);
  const cb=new T.Mesh(new T.BoxGeometry(0.22,0.2,0.55),M(0xe8e8e8,{roughness:0.4}));cc.add(cb);
  const cl2=new T.Mesh(new T.CylinderGeometry(0.07,0.07,0.05,14),M(0x111111));cl2.rotation.x=Math.PI/2;cl2.position.z=0.29;cc.add(cl2);
  const cled=new T.Mesh(new T.SphereGeometry(0.025,8,6),E(0xff2020));cled.position.set(0.07,0.07,0.28);cc.add(cled);
  const arm=new T.Mesh(new T.CylinderGeometry(0.03,0.03,0.5,6),M(0x999999));arm.position.set(0,0.3,-0.15);cc.add(arm);cc.rotation.y=0.9;cc.rotation.x=0.35;
  const rob2=person({shirt:0x7a2f2a,pants:0x2a2f3a,hair:0x151010,skin:0x8a5a3c});BK.add(rob2);
  const sh2=new T.Mesh(new T.SphereGeometry(0.176,14,10,-Math.PI*0.35,Math.PI*0.7,0.35,1.6),new T.MeshStandardMaterial({color:0xffee55,transparent:true,opacity:0.5,roughness:0.05,emissive:0x504000}));sh2.scale.set(0.92,1.05,1);rob2.userData.head.add(sh2);
  BK.add(new T.HemisphereLight(0xfff4e0,0x403830,2.0));const bl=new T.PointLight(0xfff0d0,40,18,1.1);bl.position.set(0,5.5,0);BK.add(bl);
  // ===== TV living room =====
  const TV=new T.Group();sc.add(TV);
  const tf=new T.Mesh(new T.PlaneGeometry(14,14),M(0x2a2420));tf.rotation.x=-Math.PI/2;TV.add(tf);
  const tw=new T.Mesh(new T.PlaneGeometry(14,6),M(0x3a3a44));tw.position.set(0,3,-2);TV.add(tw);
  const C=crt();C.g.position.set(0,1.25,-1.2);TV.add(C.g);
  const sofa=new T.Group();const sm=M(0x4a2a3a);const s1=new T.Mesh(new T.BoxGeometry(2.6,0.5,0.9),sm);s1.position.y=0.25;sofa.add(s1);const s2=new T.Mesh(new T.BoxGeometry(2.6,0.8,0.25),sm);s2.position.set(0,0.65,0.45);sofa.add(s2);sofa.position.set(0,0,2.6);TV.add(sofa);
  const tvg=new T.PointLight(0x9ab8ff,14,7,1.3);tvg.position.set(0,1.3,-0.3);TV.add(tvg);TV.add(new T.HemisphereLight(0x405070,0x100808,0.7));
  const clk=new T.Mesh(new T.PlaneGeometry(0.8,0.3),new T.MeshBasicMaterial({map:tex((c,w,h)=>{c.fillStyle='#050505';c.fillRect(0,0,w,h);c.fillStyle='#ff2a2a';c.font='bold 64px monospace';c.textAlign='center';c.textBaseline='middle';c.fillText('11:00',w/2,h/2+4)},256,96)}));clk.position.set(1.6,1.0,-1.6);TV.add(clk);
  const ctab=new T.Mesh(new T.BoxGeometry(0.9,0.06,0.5),M(0x3a2516));ctab.position.set(1.6,0.8,-1.5);TV.add(ctab);
  // ===== ARREST (night street, cops at door) =====
  const AR=new T.Group();sc.add(AR);
  const st=new T.Mesh(new T.PlaneGeometry(40,40),M(0x22252a,{roughness:0.6}));st.rotation.x=-Math.PI/2;AR.add(st);
  const hs2=new T.Mesh(new T.BoxGeometry(8,5,5),M(0x6a5a4a));hs2.position.set(0,2.5,-5);AR.add(hs2);
  const dr=new T.Mesh(new T.PlaneGeometry(1.1,2.1),M(0x3a2010));dr.position.set(0,1.05,-2.49);AR.add(dr);
  const pl=new T.PointLight(0xffd8a0,6,4,1.5);pl.position.set(0.9,2.4,-2.2);AR.add(pl);
  [-2.5,2.5].forEach(x=>{const w=new T.Mesh(new T.PlaneGeometry(1.2,1),E(0xffcc77));w.position.set(x,2.6,-2.49);AR.add(w)});
  const car=new T.Group();const cbd=new T.Mesh(new T.BoxGeometry(4.2,0.8,1.9),M(0xe8e8e8,{roughness:0.3,metalness:0.4}));cbd.position.y=0.6;car.add(cbd);const ctp=new T.Mesh(new T.BoxGeometry(2.2,0.6,1.7),M(0x111a2a,{roughness:0.2,metalness:0.6}));ctp.position.set(-0.2,1.3,0);car.add(ctp);
  const lbR=new T.Mesh(new T.BoxGeometry(0.5,0.14,0.3),E(0xff2020));lbR.position.set(-0.45,1.68,0);const lbB=new T.Mesh(new T.BoxGeometry(0.5,0.14,0.3),E(0x2050ff));lbB.position.set(0.05,1.68,0);car.add(lbR,lbB);
  [[-1.4,0.95],[1.4,0.95],[-1.4,-0.95],[1.4,-0.95]].forEach(([x,z])=>{const wh=new T.Mesh(new T.CylinderGeometry(0.35,0.35,0.25,14),M(0x111111));wh.rotation.x=Math.PI/2;wh.position.set(x,0.35,z);car.add(wh)});
  car.position.set(3.4,0,1.5);car.rotation.y=0.25;AR.add(car);
  const pr=new T.PointLight(0xff2020,0,14,1.2),pbL=new T.PointLight(0x2050ff,0,14,1.2);pr.position.set(2.8,2,1.5);pbL.position.set(3.4,2,1.5);AR.add(pr,pbL);
  AR.add(new T.HemisphereLight(0x405080,0x0a0a10,1.1));
  const cops=[cop(),cop()];cops.forEach(q=>AR.add(q));
  return {sc,c:cam(46),HE,RM,BK,TV,AR,lem,half,hd,hs,rob,shine,hl,fd,pc,prn,flash,rob2,cc,cled,C,tvg,cops,pr,pbL,lbR,lbB}},
 upd(o,lt,d,t,p){const k=eio(lt/d);const m=p.mode||'hero';
  const G={hero:'HE',face:'RM',polaroid:'RM',bank:'BK',cctv:'BK',tv:'TV',arrest:'AR'}[m];['HE','RM','BK','TV','AR'].forEach(n=>o[n].visible=n==G);
  o.sc.background.set(G=='AR'?0x070b16:0x08070a);o.sc.fog=new T.Fog(o.sc.background.getHex(),8,G=='BK'?40:30);
  if(G=='HE'){o.lem.rotation.y=t*0.8;o.half.rotation.z=Math.sin(t*0.7)*0.2;
   o.hd.forEach((q,i)=>{const ph=((t*0.9+rnd(i)*3)%1.6)/1.6;q.position.set(0.55+(rnd(i+3)-0.5)*0.5,0.45-ph*0.45,0.35+(rnd(i+5)-0.5)*0.4);q.visible=ph<0.98});
   const a=0.4+lt*0.18;const r=lerp(5.2,4.0,k);o.c.position.set(Math.sin(a)*r,lerp(2.0,1.6,k),Math.cos(a)*r);o.c.lookAt(0,0.55,0);return}
  if(G=='RM'){const u=o.rob.userData;
   if(m=='face'){o.rob.visible=true;o.pc.visible=false;o.rob.rotation.y=0;o.rob.position.set(0,0,-0.6);
    const rub=Math.sin(t*5);u.aR.rotation.x=-2.3;u.aR.rotation.z=-0.42+rub*0.08;u.aL.rotation.x=-0.1;u.head.rotation.y=Math.sin(t*1.3)*0.15;
    o.shine.material.opacity=0.15+0.5*k;
    o.rob.updateMatrixWorld(true);const hp=new T.Vector3();u.aR.children[1].getWorldPosition(hp);o.hl.visible=true;o.hl.position.copy(hp);o.hl.position.z+=0.05;o.hl.rotation.set(Math.PI*0.5,0.9,0);
    o.fd.forEach((q,i)=>{const ph=((t*1.1+rnd(i)*2)%1.2)/1.2;q.visible=true;q.scale.setScalar(0.6);q.scale.y=0.9;q.position.set(hp.x-0.08+(rnd(i)-0.5)*0.15,hp.y-0.08-ph*0.35,hp.z+0.08)});
    o.c.position.copy(lv([-1.1,2.0,1.9],[-0.45,1.95,0.8],k));o.c.lookAt(0.05,1.85,-0.6);o.flash.intensity=0;return}
   o.rob.visible=false;o.hl.visible=false;o.fd.forEach(q=>q.visible=false);o.pc.visible=true;
   const ej=eio(cl((lt-0.35)/0.9));o.prn.position.set(0,0.3+ej*0.04,0.24+ej*0.33);o.prn.rotation.set(-Math.PI/2+0.25*(1-ej),0,0);o.prn.position.y=0.06+0.12*(1-ej);
   o.flash.intensity=lt<0.25?Math.max(0,80*(1-lt/0.25)):0;
   o.c.position.copy(lv([1.1,1.9,2.4],[0.35,1.6,1.75],k));o.c.lookAt(-0.15,1.0,1.25);return}
  if(G=='BK'){const u=o.rob2.userData;o.cled.visible=Math.sin(t*8)>0;
   const wk=m=='bank'?k:1;o.rob2.position.set(lerp(1.8,0.4,wk),0,lerp(1.5,-1.75,wk));o.rob2.rotation.y=m=='cctv'?-1.3:Math.PI+0.35;if(m=='bank'&&k<0.95)walk(o.rob2,t*6,0.5);else{walk(o.rob2,0,0);u.head.rotation.y=m=='cctv'?-0.2:0}
   if(m=='cctv'){o.c.position.set(-3.45,3.45,-0.95);o.c.fov=lerp(40,22,k);o.c.updateProjectionMatrix();o.c.lookAt(0.4,1.55,-1.75)}
   else{o.c.fov=46;o.c.updateProjectionMatrix();o.c.position.copy(lv([3.2,2.4,4.6],[2.2,2.0,3.2],k));o.c.lookAt(-0.3,1.6,-2)}return}
  if(G=='TV'){o.tvg.intensity=12+6*Math.sin(t*23)*Math.sin(t*7);o.C.scr.material.color.setScalar(0.85+0.15*Math.sin(t*31));
   o.c.position.copy(lv([0.8,1.7,4.8],[0.1,1.35,3.3],k));o.c.lookAt(0,1.2,-1.2);return}
  if(G=='AR'){const bl=Math.sin(t*10)>0;o.pr.intensity=bl?14:2;o.pbL.intensity=bl?2:14;o.lbR.material.color.set(bl?0xff3030:0x400000);o.lbB.material.color.set(bl?0x001040:0x3060ff);
   o.cops.forEach((q,i)=>{q.position.set(lerp(1.2,0.6,k)+i*0.9-0.45,0,lerp(1.4,-1.4,k)+i*0.3);q.rotation.y=Math.PI+0.6;walk(q,t*6+i,k<0.97?0.5:0)});
   o.c.position.copy(lv([-3.6,2.2,5.2],[-2.3,1.9,3.4],k));o.c.lookAt(lerp(1.0,0.6,k),1.1,lerp(1.2,-1.2,k));o.c.fov=46;o.c.updateProjectionMatrix()}}};
// ---------- scene: cat (Bulger / Santa Monica) ----------
function catModel(){const g=new T.Group();
 const ft=tex((c,w,h)=>{c.fillStyle='#d9822b';c.fillRect(0,0,w,h);c.fillStyle='#9a4f14';for(let i=0;i<9;i++){c.fillRect(i*w/9+4,0,w/22,h)}},256,64);ft.wrapS=ft.wrapT=T.RepeatWrapping;
 const fur=new T.MeshStandardMaterial({map:ft,roughness:0.9,flatShading:true});const furP=M(0xd9822b),white=M(0xf2ead8);
 const body=new T.Mesh(new T.SphereGeometry(0.22,14,10),fur);body.scale.set(0.75,0.72,1.35);body.position.set(0,0.3,0);g.add(body);
 const chest=new T.Mesh(new T.SphereGeometry(0.13,10,8),white);chest.position.set(0,0.3,0.22);chest.scale.set(0.9,1,0.7);g.add(chest);
 const head=new T.Group();head.position.set(0,0.5,0.3);g.add(head);
 const hd=new T.Mesh(new T.SphereGeometry(0.13,14,10),fur);hd.scale.set(1.1,0.95,1);head.add(hd);
 const muz=new T.Mesh(new T.SphereGeometry(0.06,10,8),white);muz.position.set(0,-0.04,0.1);muz.scale.set(1.2,0.8,0.8);head.add(muz);
 const nose=new T.Mesh(new T.SphereGeometry(0.015,6,4),M(0xd06070));nose.position.set(0,-0.01,0.155);head.add(nose);
 [-1,1].forEach(s=>{const e=new T.Mesh(new T.ConeGeometry(0.05,0.1,4),furP);e.position.set(s*0.075,0.12,-0.01);e.rotation.z=-s*0.25;head.add(e);
  const ey=new T.Mesh(new T.SphereGeometry(0.025,8,6),new T.MeshStandardMaterial({color:0x9acd32,emissive:0x2a3a00,roughness:0.2}));ey.position.set(s*0.05,0.02,0.11);head.add(ey);
  const pu=new T.Mesh(new T.SphereGeometry(0.011,6,4),E(0x050505));pu.scale.set(0.5,1.3,0.6);pu.position.set(s*0.05,0.02,0.133);head.add(pu)});
 const legs=[];[[-0.08,0.2],[0.08,0.2],[-0.08,-0.2],[0.08,-0.2]].forEach(([x,z])=>{const p=new T.Group();p.position.set(x,0.25,z);const l=new T.Mesh(new T.CylinderGeometry(0.035,0.03,0.25,6),furP);l.position.y=-0.125;p.add(l);const pw=new T.Mesh(new T.SphereGeometry(0.04,6,4),white);pw.position.y=-0.25;pw.scale.y=0.6;p.add(pw);g.add(p);legs.push(p)});
 const tail=[];let par=g;for(let i=0;i<8;i++){const s=new T.Group();s.position.set(0,i?0.07:0.36,i?0:-0.27);par.add(s);const m=new T.Mesh(new T.CylinderGeometry(0.028-i*0.002,0.03-i*0.002,0.075,6),i%2?M(0x9a4f14):furP);m.position.y=0.035;s.add(m);tail.push(s);par=s}
 g.userData={head,legs,tail,body};return g}
function catAnim(c,t,walkSp){const u=c.userData;u.tail.forEach((s,i)=>{s.rotation.x=i==0?-0.6:-0.12;s.rotation.z=Math.sin(t*2.2-i*0.5)*0.22});
 if(walkSp){u.legs.forEach((l,i)=>l.rotation.x=Math.sin(t*walkSp+(i==0||i==3?0:Math.PI))*0.5)}else u.legs.forEach(l=>l.rotation.x=0);
 u.head.rotation.y=Math.sin(t*0.9)*0.25}
function sitCat(c){const u=c.userData;u.body.rotation.x=-0.55;u.body.position.set(0,0.3,-0.05);u.legs[2].position.y=u.legs[3].position.y=0.14;u.legs[2].rotation.x=u.legs[3].rotation.x=-1.4;u.head.position.set(0,0.6,0.2)}
function oldMan(){const p=person({shirt:0xd8d4c8,pants:0x6a6458,hair:0xeeeeee,skin:0xe6b89a});const h=p.userData.head;
 const cap=new T.Mesh(new T.SphereGeometry(0.185,14,8,0,Math.PI*2,0,Math.PI*0.45),M(0xf0f0f0));cap.position.y=0.03;h.add(cap);
 const bill=new T.Mesh(new T.BoxGeometry(0.22,0.02,0.14),M(0xf0f0f0));bill.position.set(0,0.06,0.2);h.add(bill);
 const brd=new T.Mesh(new T.SphereGeometry(0.13,10,8,0,Math.PI*2,Math.PI*0.5,Math.PI*0.5),M(0xf4f4f4));brd.position.set(0,-0.03,0.05);brd.scale.set(1,1,0.9);h.add(brd);return p}
function oldWoman(){const p=person({shirt:0x9a7fb0,pants:0x3a3a4a,hair:0xf4f0e6,skin:0xeac0a0});const h=p.userData.head;
 const bun=new T.Mesh(new T.SphereGeometry(0.1,12,10),M(0xf4f0e6));bun.position.set(0,0.1,-0.17);h.add(bun);return p}
function agent(){const p=person({shirt:0x1a2234,pants:0x1c1c22,hair:0x2a1d14,skin:0xc99a78});
 const lab=new T.Mesh(new T.PlaneGeometry(0.34,0.14),new T.MeshBasicMaterial({map:tex((c,w,h)=>{c.clearRect(0,0,w,h);c.fillStyle='#ffd21f';c.font='bold 88px Arial';c.textAlign='center';c.textBaseline='middle';c.fillText('FBI',w/2,h/2+4)},256,104),transparent:true}));
 lab.position.set(0,0.5,-0.155);lab.rotation.y=Math.PI;p.userData.body.add(lab);return p}
function palm(h){const g=new T.Group();const tr=M(0x6a5236);for(let i=0;i<8;i++){const s=new T.Mesh(new T.CylinderGeometry(0.16-i*0.008,0.18-i*0.008,h/8,7),tr);s.position.set(Math.sin(i*0.3)*0.15*i/8,(i+0.5)*h/8,0);g.add(s)}
 const lf=M(0x2f6a32,{side:T.DoubleSide});for(let i=0;i<9;i++){const l=new T.Mesh(new T.PlaneGeometry(0.5,2.6,1,4),lf);const a=i/9*6.283;l.geometry.translate(0,1.3,0);l.position.set(0.15,h,0);l.rotation.set(1.1+0.3*rnd(i),a,0,'YXZ');g.add(l)}return g}
S.cat={build(){const sc=new T.Scene();sc.background=new T.Color(0x1a1830);sc.fog=new T.Fog(0x1a1830,14,60);
  // ===== STREET (hero / feed / building) =====
  const ST=new T.Group();sc.add(ST);
  const sky=new T.Mesh(new T.PlaneGeometry(200,90),new T.MeshBasicMaterial({map:tex((c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#1c2350');g.addColorStop(0.55,'#b0507a');g.addColorStop(0.8,'#ff9a4a');g.addColorStop(1,'#ffd27a');c.fillStyle=g;c.fillRect(0,0,w,h)},64,256),fog:false}));sky.position.set(0,30,-50);ST.add(sky);
  const gr=new T.Mesh(new T.PlaneGeometry(80,80),M(0x55575c,{roughness:0.7}));gr.rotation.x=-Math.PI/2;ST.add(gr);
  const sw=new T.Mesh(new T.BoxGeometry(40,0.12,4),M(0x9a958a,{roughness:0.9}));sw.position.set(0,0.06,0);ST.add(sw);
  const bld=new T.Group();bld.position.set(0,0,-6);ST.add(bld);
  const wall=new T.Mesh(new T.BoxGeometry(16,10,6),M(0xe8dcc0));wall.position.set(0,5,-1);bld.add(wall);
  const roof=new T.Mesh(new T.BoxGeometry(16.4,0.3,6.4),M(0x7a6a58));roof.position.set(0,10.1,-1);bld.add(roof);
  const wins=[];for(let f=0;f<3;f++)for(let i=0;i<6;i++){const lit=rnd(f*7+i)>0.5||(f==2&&i==3);const w=new T.Mesh(new T.PlaneGeometry(1.3,1.2),new T.MeshBasicMaterial({color:lit?0xffc878:0x2a3040}));w.position.set(-6.25+i*2.5,2+f*3.1,2.01);bld.add(w);wins.push(w);
   const bal=new T.Mesh(new T.BoxGeometry(1.8,0.08,0.7),M(0xbcae90));bal.position.set(-6.25+i*2.5,1.3+f*3.1,2.35);bld.add(bal);
   const rail=new T.Mesh(new T.BoxGeometry(1.8,0.5,0.04),M(0x3a3a3a,{metalness:0.5}));rail.position.set(-6.25+i*2.5,1.6+f*3.1,2.7);bld.add(rail)}
  const w303=wins[2*6+3];
  const door=new T.Mesh(new T.PlaneGeometry(1.4,2.3),M(0x5a3a22));door.position.set(1.25,1.15,2.02);bld.add(door);
  const sign=new T.Mesh(new T.PlaneGeometry(3.4,0.5),new T.MeshBasicMaterial({map:tex((c,w,h)=>{c.fillStyle='#2a2a2a';c.fillRect(0,0,w,h);c.fillStyle='#e8d8a0';c.font='bold 52px Georgia';c.textAlign='center';c.textBaseline='middle';c.fillText('THIRD STREET',w/2,h/2+2)},512,76)}));sign.position.set(1.25,2.7,2.03);bld.add(sign);
  [-9,9,-14].forEach((x,i)=>{const p=palm(8+i);p.position.set(x,0,-2.5-i*2);ST.add(p)});
  const lamp=new T.Group();const lp=new T.Mesh(new T.CylinderGeometry(0.06,0.08,4.5,8),M(0x222222,{metalness:0.6}));lp.position.y=2.25;lamp.add(lp);const lh=new T.Mesh(new T.SphereGeometry(0.22,10,8),E(0xffe2a8));lh.position.y=4.55;lamp.add(lh);lamp.position.set(-2.4,0,1.2);ST.add(lamp);
  const ll=new T.PointLight(0xffc88a,30,12,1.4);ll.position.set(-2.4,4.3,1.2);ST.add(ll);
  ST.add(new T.HemisphereLight(0xffb48a,0x202040,1.4));const sun=new T.DirectionalLight(0xff9a5a,2.2);sun.position.set(-20,8,-30);ST.add(sun);
  const kitty=catModel();ST.add(kitty);
  const bowl=new T.Group();const bw=new T.Mesh(new T.CylinderGeometry(0.16,0.11,0.08,16),M(0xc03030,{roughness:0.4}));bw.position.y=0.04;bowl.add(bw);const fd=new T.Mesh(new T.CylinderGeometry(0.13,0.13,0.02,14),M(0x7a4a20));fd.position.y=0.075;bowl.add(fd);bowl.position.set(0,0.12,0.6);ST.add(bowl);
  const wom=oldWoman();ST.add(wom);const man=oldMan();ST.add(man);
  // ===== ICELAND room with TV =====
  const IC=new T.Group();sc.add(IC);
  const ifl=new T.Mesh(new T.PlaneGeometry(14,14),M(0x5a4a3a));ifl.rotation.x=-Math.PI/2;IC.add(ifl);
  const iw=new T.Mesh(new T.PlaneGeometry(14,6),M(0xd8d4ca));iw.position.set(0,3,-2.4);IC.add(iw);
  const view=new T.Mesh(new T.PlaneGeometry(2.4,1.6),new T.MeshBasicMaterial({map:tex((c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#9fc4e8');g.addColorStop(1,'#e4eef6');c.fillStyle=g;c.fillRect(0,0,w,h);
    const mt=(x,y,s,col)=>{c.fillStyle=col;c.beginPath();c.moveTo(x-s,h*0.8);c.lineTo(x,y);c.lineTo(x+s,h*0.8);c.fill()};mt(w*0.3,h*0.25,w*0.35,'#5a6a7a');mt(w*0.75,h*0.35,w*0.3,'#4a5a6a');
    c.fillStyle='#fff';[[w*0.3,h*0.25,w*0.35],[w*0.75,h*0.35,w*0.3]].forEach(([x,y,s])=>{c.beginPath();c.moveTo(x-s*0.3,y+h*0.13);c.lineTo(x,y);c.lineTo(x+s*0.3,y+h*0.13);c.fill()});c.fillStyle='#6a8a5a';c.fillRect(0,h*0.8,w,h*0.2)},256,170)}));view.position.set(-2.2,2.4,-2.38);IC.add(view);
  const wf=new T.Mesh(new T.BoxGeometry(2.6,1.8,0.06),M(0xffffff));wf.position.set(-2.2,2.4,-2.42);IC.add(wf);
  const st2=tex((c,w,h)=>{c.fillStyle='#0d1a24';c.fillRect(0,0,w,h);c.fillStyle='#1a3a8a';c.fillRect(0,0,w,h*0.16);c.fillStyle='#fff';c.font='bold 40px Arial';c.textAlign='center';c.fillText('FBI WANTED',w/2,h*0.11);
   c.fillStyle='#8a8f96';c.beginPath();c.ellipse(w/2,h*0.42,w*0.15,h*0.15,0,0,7);c.fill();c.fillStyle='#d8d0c0';c.beginPath();c.ellipse(w/2,h*0.37,w*0.17,h*0.12,0,Math.PI,0);c.fill();c.fillStyle='#8a8f96';c.beginPath();c.ellipse(w/2,h*0.8,w*0.27,h*0.2,0,0,7);c.fill();
   c.fillStyle='#ffd400';c.font='bold 32px Arial';c.fillText('HAVE YOU SEEN THIS WOMAN?',w/2,h*0.95);c.globalAlpha=0.18;for(let y=0;y<h;y+=4){c.fillStyle='#000';c.fillRect(0,y,w,2)}},512,384);
  const tvb=new T.Mesh(new T.BoxGeometry(1.9,1.15,0.25),M(0x1a1a1a,{roughness:0.4,metalness:0.4}));tvb.position.set(1.0,1.8,-2.2);IC.add(tvb);
  const tvs=new T.Mesh(new T.PlaneGeometry(1.75,1.0),new T.MeshBasicMaterial({map:st2}));tvs.position.set(1.0,1.8,-2.07);IC.add(tvs);
  const cab=new T.Mesh(new T.BoxGeometry(2.4,0.7,0.6),M(0x6a4a2a));cab.position.set(1.0,0.35,-2.05);IC.add(cab);
  const ivw=person({shirt:0x2a4a6a,pants:0x2a2a3a,hair:0xe8d080,skin:0xf0c8a8});ivw.position.set(-0.5,0,0.5);ivw.rotation.y=Math.PI*0.82;IC.add(ivw);
  IC.add(new T.HemisphereLight(0xe8f0ff,0x302820,1.6));const tvl=new T.PointLight(0x9ab8ff,10,6,1.3);tvl.position.set(1,1.8,-1.4);IC.add(tvl);const dl=new T.DirectionalLight(0xdfe8ff,1.5);dl.position.set(-3,4,2);IC.add(dl);
  // ===== GARAGE =====
  const GA=new T.Group();sc.add(GA);
  const gf=new T.Mesh(new T.PlaneGeometry(30,30),M(0x5c5c5a,{roughness:0.8}));gf.rotation.x=-Math.PI/2;GA.add(gf);
  const gc=new T.Mesh(new T.PlaneGeometry(30,30),M(0x4a4a48));gc.rotation.x=Math.PI/2;gc.position.y=3;GA.add(gc);
  const gw=new T.Mesh(new T.PlaneGeometry(30,3),M(0x7a7a76));gw.position.set(0,1.5,-3.2);GA.add(gw);
  for(let i=0;i<5;i++){const lx=-6+i*3;const lk=new T.Group();lk.position.set(lx,0,-2.6);GA.add(lk);
   const fr=new T.Mesh(new T.BoxGeometry(2.6,2.4,1.1),new T.MeshStandardMaterial({color:0x9a9a9a,metalness:0.7,roughness:0.4,wireframe:true}));fr.position.y=1.2;lk.add(fr);
   const bx=new T.Mesh(new T.BoxGeometry(0.8,0.6,0.6),M(0x8a6a40));bx.position.set(-0.5,0.3,0);lk.add(bx);const bx2=new T.Mesh(new T.BoxGeometry(0.6,0.5,0.5),M(0x7a5a34));bx2.position.set(0.4,0.25,0.05);lk.add(bx2);
   const num=new T.Mesh(new T.PlaneGeometry(0.5,0.25),new T.MeshBasicMaterial({map:tex((c,w,h)=>{c.fillStyle='#f0f0f0';c.fillRect(0,0,w,h);c.fillStyle='#111';c.font='bold 70px Arial';c.textAlign='center';c.textBaseline='middle';c.fillText(String(300+i+1),w/2,h/2+3)},192,96)}));num.position.set(0,2.15,0.57);lk.add(num)}
  const ldoor=new T.Mesh(new T.PlaneGeometry(1.2,2.2),new T.MeshStandardMaterial({color:0xaaaaaa,metalness:0.7,roughness:0.4,wireframe:true,side:T.DoubleSide}));ldoor.geometry.translate(0.6,0,0);ldoor.position.set(-0.6,1.1,-2.03);GA.add(ldoor);
  const lock=new T.Mesh(new T.TorusGeometry(0.06,0.015,6,12),M(0xd0a030,{metalness:0.8}));lock.position.set(0.15,1.0,-1.9);lock.rotation.set(0.3,0,1.2);GA.add(lock);
  [-4,0,4].forEach(x=>{const tb=new T.Mesh(new T.BoxGeometry(1.6,0.05,0.15),E(0xeaf4ff));tb.position.set(x,2.97,0);GA.add(tb);const pl=new T.PointLight(0xe0ecff,8,8,1.4);pl.position.set(x,2.7,0);GA.add(pl)});
  GA.add(new T.HemisphereLight(0xc8d4e0,0x303030,1.2));
  const gman=oldMan();GA.add(gman);const ags=[agent(),agent()];ags.forEach(a=>GA.add(a));
  // ===== CASH in wall =====
  const CA=new T.Group();sc.add(CA);
  const wm=M(0xe8e0d0);[[0,4.2,10,3.6],[0,0.4,10,0.8],[-3.1,1.6,3.8,1.6],[3.1,1.6,3.8,1.6]].forEach(([x,y,w,h])=>{const q=new T.Mesh(new T.BoxGeometry(w,h,0.1),wm);q.position.set(x,y,-0.15);CA.add(q)});
  const back=new T.Mesh(new T.PlaneGeometry(2.6,1.8),M(0x2a2018));back.position.set(0,1.6,-0.6);CA.add(back);
  const billT=tex((c,w,h)=>{c.fillStyle='#a8c89a';c.fillRect(0,0,w,h);c.strokeStyle='#4a6a40';c.lineWidth=6;c.strokeRect(8,8,w-16,h-16);c.fillStyle='#3a5a30';c.font='bold 46px Georgia';c.textAlign='center';c.textBaseline='middle';c.fillText('100',w*0.18,h/2);c.fillText('100',w*0.82,h/2);c.beginPath();c.ellipse(w/2,h/2,w*0.13,h*0.36,0,0,7);c.fill();c.fillStyle='#e8d8a0';c.fillRect(w*0.4,0,w*0.2,h)},256,110);
  const sideT=tex((c,w,h)=>{for(let y=0;y<h;y+=3){c.fillStyle=y%6?'#e8f0e0':'#a8c098';c.fillRect(0,y,w,3)}},64,64);
  const bills=[];const bm=[new T.MeshStandardMaterial({map:sideT,roughness:0.9}),new T.MeshStandardMaterial({map:sideT,roughness:0.9}),new T.MeshStandardMaterial({map:billT,roughness:0.8}),new T.MeshStandardMaterial({map:billT,roughness:0.8}),new T.MeshStandardMaterial({map:sideT}),new T.MeshStandardMaterial({map:sideT})];
  for(let r=0;r<4;r++)for(let i=0;i<5;i++)for(let l=0;l<2;l++){const b=new T.Mesh(new T.BoxGeometry(0.42,0.12,0.2),bm);b.position.set(-0.95+i*0.47,1.0+r*0.32+l*0.13,-0.35+l*0.0);b.rotation.y=(rnd(r*13+i*3+l)-0.5)*0.12;b.userData.y=b.position.y;CA.add(b);bills.push(b)}
  const studs=[-1.25,1.25].map(x=>{const s=new T.Mesh(new T.BoxGeometry(0.1,1.7,0.3),M(0xb08a58));s.position.set(x,1.6,-0.3);CA.add(s);return s});
  CA.add(new T.HemisphereLight(0xfff0d8,0x201810,1.2));const fl=new T.SpotLight(0xfff4e0,22,12,0.45,0.6,1.2);fl.position.set(1.5,2.5,3.5);fl.target.position.set(0,1.5,-0.3);CA.add(fl,fl.target);
  return {sc,c:cam(46),ST,IC,GA,CA,kitty,bowl,wom,man,w303,ivw,tvs,tvl,gman,ags,ldoor,bills}},
 upd(o,lt,d,t,p){const k=eio(lt/d);const m=p.mode||'hero';
  const G={hero:'ST',feed:'ST',building:'ST',tv:'IC',garage:'GA',cash:'CA'}[m];['ST','IC','GA','CA'].forEach(n=>o[n].visible=n==G);
  o.sc.background.set(G=='ST'?0x1a1830:G=='IC'?0xd8d4ca:0x101010);o.sc.fog=new T.Fog(o.sc.background.getHex(),14,G=='ST'?70:40);o.c.fov=46;
  if(G=='ST'){const kc=o.kitty;o.w303.material.color.set(m=='building'?(Math.sin(t*3)>-0.6?0xffd890:0xffa850):0xffc878);
   if(m=='hero'){o.wom.visible=o.man.visible=false;kc.position.set(0,0.12,0);kc.rotation.y=0.35;sitCat(kc);catAnim(kc,t,0);o.bowl.position.set(0.55,0.12,0.45);
    const a=0.9+lt*0.15;const r=lerp(3.4,3.0,k);o.c.position.set(Math.sin(a)*r*0.6,lerp(1.3,1.1,k),Math.cos(a)*r);o.c.lookAt(0.1,0.95,0.1)}
   else if(m=='feed'){o.wom.visible=o.man.visible=true;const kc2=kc;kc2.userData.body.rotation.x=0;kc2.userData.body.position.set(0,0.3,0);kc2.userData.legs.forEach((l,i)=>{l.position.y=0.25});kc2.userData.head.position.set(0,0.5,0.3);
    o.wom.position.set(0.85,0.12,0.6);o.wom.rotation.y=-Math.PI/2-0.2;walk(o.wom,0,0);{const u=o.wom.userData;u.body.rotation.x=0.55;u.aR.rotation.x=-0.9+0.1*Math.sin(t*2);u.aL.rotation.x=-0.5;u.head.rotation.x=-0.2}
    o.bowl.position.set(0.25,0.12,0.75);const wk=cl(k*1.4);kc2.position.set(lerp(-2.2,-0.2,wk),0.12,lerp(0.2,0.7,wk));kc2.rotation.y=Math.PI/2-0.15;catAnim(kc2,t,wk<0.98?9:0);if(wk>=0.98){kc2.userData.head.rotation.x=0.5}else kc2.userData.head.rotation.x=0;
    o.man.position.set(1.8,0.12,-0.4);o.man.rotation.y=-0.7;walk(o.man,0,0);
    o.c.position.copy(lv([-2.6,1.7,5.6],[-1.4,1.3,4.4],k));o.c.lookAt(0.3,0.7,0.4)}
   else{o.wom.visible=o.man.visible=false;kc.position.set(-0.4,0.12,0.8);kc.rotation.y=-2.6;sitCat(kc);catAnim(kc,t,0);
    o.c.position.copy(lv([-3.5,1.0,9.5],[-1.2,7.0,6.5],k));o.c.lookAt(lerp(0,1.0,k),lerp(4,7.0,k),-4)}
   return}
  if(G=='IC'){o.tvl.intensity=9+4*Math.sin(t*19)*Math.sin(t*5);o.tvs.material.color.setScalar(0.85+0.15*Math.sin(t*29));
   const u=o.ivw.userData;u.head.rotation.x=-0.1;if(k>0.6){u.aR.rotation.x=-1.6*cl((k-0.6)/0.25);u.aR.rotation.z=0.3}else{u.aR.rotation.x=0;u.aR.rotation.z=0}
   o.c.position.copy(lv([-1.2,2.1,5.4],[-0.4,1.9,3.6],k));o.c.lookAt(lerp(-0.4,0.6,k),1.75,-2.1);return}
  if(G=='GA'){const wk=cl(k*1.25);o.gman.position.set(lerp(-5,-0.3,wk),0,lerp(1.4,-0.6,wk));o.gman.rotation.y=Math.PI/2-0.4;walk(o.gman,t*5,wk<0.98?0.45:0);
   o.ldoor.rotation.y=-1.1;
   o.ags.forEach((a,i)=>{const ap=cl((k-0.55)/0.4);a.position.set(lerp(3.5+i*0.8,0.9+i*0.7,eio(ap)),0,lerp(1.8-i*1.6,0.4-i*1.6,eio(ap))+0.6);a.rotation.y=-Math.PI/2-0.2+i*0.3;walk(a,t*6+i,ap>0&&ap<1?0.5:0)});
   o.c.position.copy(lv([-4.5,1.9,5.0],[-1.8,1.7,3.6],k));o.c.lookAt(lerp(-2,0.3,k),1.2,-0.6);return}
  if(G=='CA'){o.bills.forEach((b,i)=>{b.position.y=b.userData.y+Math.max(0,(1-cl(k*2-rnd(i)*0.6))*0.0)});
   o.c.position.copy(lv([1.6,2.2,3.6],[0.2,1.55,1.5],k));o.c.lookAt(0,1.45,-0.35)}}};

// ===== hotel (Dillinger, Tucson 1934) =====
function fireman(){const p=person({shirt:0x26262a,pants:0x1e1e22,hair:0x2a1d14,skin:0xd2a07a});const h=p.userData.head;
 const hm=M(0xb01a14,{roughness:0.45,metalness:0.2});const dome=new T.Mesh(new T.SphereGeometry(0.2,14,8,0,Math.PI*2,0,Math.PI*0.5),hm);dome.position.y=0.05;h.add(dome);
 const brim=new T.Mesh(new T.CylinderGeometry(0.3,0.3,0.025,16),hm);brim.scale.set(0.85,1,1.15);brim.position.set(0,0.05,-0.04);h.add(brim);
 const sh=new T.Mesh(new T.BoxGeometry(0.12,0.1,0.02),M(0xd8b040,{metalness:0.6}));sh.position.set(0,0.13,0.19);h.add(sh);
 [0.25,0.05].forEach(y=>{const st=new T.Mesh(new T.BoxGeometry(0.44,0.035,0.32),M(0xd8d050,{emissive:0x4a4410}));st.position.y=y+0.25;p.userData.body.add(st)});return p}
function gangster(col=0x34343a){const p=person({shirt:col,pants:0x24242a,hair:0x2a1d14,skin:0xdcae88});const h=p.userData.head;
 const hm=M(0x2a2622);const cr=new T.Mesh(new T.CylinderGeometry(0.15,0.17,0.15,14),hm);cr.position.y=0.15;h.add(cr);
 const br=new T.Mesh(new T.CylinderGeometry(0.29,0.29,0.02,16),hm);br.position.y=0.08;h.add(br);
 const bd=new T.Mesh(new T.CylinderGeometry(0.172,0.172,0.04,14),M(0x111111));bd.position.y=0.1;h.add(bd);
 const tie=new T.Mesh(new T.BoxGeometry(0.05,0.28,0.02),M(0x8a1a1a));tie.position.set(0,0.52,0.155);p.userData.body.add(tie);return p}
function suitcase(){const g=new T.Group();const b=new T.Mesh(new T.BoxGeometry(0.62,0.42,0.18),M(0x6a4024,{roughness:0.6}));g.add(b);
 [-0.2,0.2].forEach(x=>{const s=new T.Mesh(new T.BoxGeometry(0.04,0.43,0.19),M(0x3a2414));s.position.x=x;g.add(s)});
 const hd=new T.Mesh(new T.TorusGeometry(0.06,0.015,6,10,Math.PI),M(0x222222));hd.position.y=0.21;g.add(hd);return g}
function oldCar(col=0x15161a){const g=new T.Group();const m=M(col,{roughness:0.35,metalness:0.5});
 const bd=new T.Mesh(new T.BoxGeometry(1.7,0.5,3.6),m);bd.position.y=0.65;g.add(bd);const cb=new T.Mesh(new T.BoxGeometry(1.5,0.6,1.7),m);cb.position.set(0,1.2,-0.3);g.add(cb);
 const gl=M(0x8aa0b8,{roughness:0.1,metalness:0.8});[0.76,-0.76].forEach(x=>{const w=new T.Mesh(new T.PlaneGeometry(1.3,0.4),gl);w.position.set(x,1.25,-0.3);w.rotation.y=x>0?Math.PI/2:-Math.PI/2;g.add(w)});
 [[0.8,1.2],[-0.8,1.2],[0.8,-1.25],[-0.8,-1.25]].forEach(([x,z])=>{const f=new T.Mesh(new T.CylinderGeometry(0.42,0.42,0.3,14,1,false,0,Math.PI),m);f.rotation.z=Math.PI/2;f.rotation.y=Math.PI/2;f.position.set(x,0.5,z);g.add(f);
  const w=new T.Mesh(new T.CylinderGeometry(0.34,0.34,0.22,16),M(0x0a0a0a));w.rotation.z=Math.PI/2;w.position.set(x,0.34,z);g.add(w)});
 [0.5,-0.5].forEach(x=>{const l=new T.Mesh(new T.SphereGeometry(0.12,10,8),E(0xfff0c0));l.position.set(x,0.8,1.82);g.add(l)});
 const gr=new T.Mesh(new T.BoxGeometry(0.7,0.45,0.05),M(0xb8b8b8,{metalness:0.9,roughness:0.2}));gr.position.set(0,0.75,1.81);g.add(gr);return g}
S.hotel={build(){const sc=new T.Scene();sc.background=new T.Color(0x8fb4d8);sc.fog=new T.Fog(0x8fb4d8,20,70);
  // ===== HOTEL exterior (morning fire) =====
  const HT=new T.Group();sc.add(HT);
  const sky=new T.Mesh(new T.PlaneGeometry(220,100),new T.MeshBasicMaterial({map:tex((c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#5a86c0');g.addColorStop(0.6,'#c8b8a8');g.addColorStop(1,'#f0c890');c.fillStyle=g;c.fillRect(0,0,w,h)},64,256),fog:false}));sky.position.set(0,30,-40);HT.add(sky);
  const gr=new T.Mesh(new T.PlaneGeometry(90,90),M(0x6a625a,{roughness:0.9}));gr.rotation.x=-Math.PI/2;HT.add(gr);
  const sw=new T.Mesh(new T.BoxGeometry(40,0.14,3),M(0xb0a898));sw.position.set(0,0.07,-2.4);HT.add(sw);
  const H=new T.Group();H.position.set(0,0,-4.5);HT.add(H);
  const brick=tex((c,w,h)=>{c.fillStyle='#b8865a';c.fillRect(0,0,w,h);for(let y=0;y<h;y+=8){for(let x=(y/8)%2*8;x<w;x+=16){c.fillStyle=`rgb(${170+((x*7+y*3)%30)},${118+((x+y)%20)},${80})`;c.fillRect(x+1,y+1,14,6)}}},256,256);brick.wrapS=brick.wrapT=T.RepeatWrapping;brick.repeat.set(4,3);
  const wall=new T.Mesh(new T.BoxGeometry(16,11,5),new T.MeshStandardMaterial({map:brick,roughness:0.9}));wall.position.set(0,5.5,-2.5);H.add(wall);
  const cor=new T.Mesh(new T.BoxGeometry(16.6,0.5,5.4),M(0xd8c8a8));cor.position.set(0,11.1,-2.5);H.add(cor);
  const band=new T.Mesh(new T.BoxGeometry(16.2,0.3,5.2),M(0xd8c8a8));band.position.set(0,3.5,-2.5);H.add(band);
  const sign=new T.Mesh(new T.PlaneGeometry(7,1.1),new T.MeshBasicMaterial({map:tex((c,w,h)=>{c.fillStyle='#1c1c1c';c.fillRect(0,0,w,h);c.strokeStyle='#e8c060';c.lineWidth=6;c.strokeRect(6,6,w-12,h-12);c.fillStyle='#ffd878';c.font='bold 84px Georgia';c.textAlign='center';c.textBaseline='middle';c.fillText('HOTEL CONGRESS',w/2,h/2+4)},768,120)}));sign.position.set(0,12.1,0.05);H.add(sign);
  const sgp=new T.Mesh(new T.BoxGeometry(7.2,1.3,0.15),M(0x222222));sgp.position.set(0,12.1,-0.05);H.add(sgp);
  const winD=M(0x2a2e38,{roughness:0.2,metalness:0.5});const wins=[];
  for(let f=0;f<2;f++)for(let i=0;i<6;i++){const w=new T.Mesh(new T.PlaneGeometry(1.2,1.7),winD.clone());w.position.set(-6.25+i*2.5,5.3+f*3.3,0.01);H.add(w);wins.push(w);const sl=new T.Mesh(new T.BoxGeometry(1.4,0.12,0.2),M(0xd8c8a8));sl.position.set(-6.25+i*2.5,4.4+f*3.3,0.08);H.add(sl)}
  const flames=[];const shop=[];for(let i=0;i<4;i++){const x=[-6,-3.2,3.2,6][i];const w=new T.Mesh(new T.PlaneGeometry(2.2,2.2),new T.MeshBasicMaterial({color:0xff7a20}));w.position.set(x,1.6,0.01);H.add(w);shop.push(w);
   for(let j=0;j<3;j++){const fl=new T.Mesh(new T.ConeGeometry(0.32,1.1,7),new T.MeshBasicMaterial({color:j%2?0xffd040:0xff5a10,transparent:true,opacity:0.9}));fl.position.set(x-0.6+j*0.6,1.0,0.15);H.add(fl);flames.push(fl)}}
  const door=new T.Mesh(new T.PlaneGeometry(1.6,2.6),M(0x3a2414));door.position.set(0,1.3,0.02);H.add(door);
  const smoke=[];const smM=new T.MeshStandardMaterial({color:0x4a4644,transparent:true,opacity:0.3,depthWrite:false,roughness:1});
  for(let i=0;i<40;i++){const s=new T.Mesh(new T.SphereGeometry(1,10,8),smM);s.userData={x:-7+rnd(i)*14,o:rnd(i+40),z:-4+rnd(i+80)*1.5};HT.add(s);smoke.push(s)}
  // fire truck
  const TR=new T.Group();TR.position.set(-4.4,0,0.6);TR.rotation.y=Math.PI/2;HT.add(TR);const red=M(0xc01810,{roughness:0.35,metalness:0.4});
  const ch=new T.Mesh(new T.BoxGeometry(1.9,0.9,6),red);ch.position.y=0.95;TR.add(ch);const cab=new T.Mesh(new T.BoxGeometry(1.9,1.0,1.4),red);cab.position.set(0,1.85,2.0);TR.add(cab);
  const ws=new T.Mesh(new T.PlaneGeometry(1.6,0.6),M(0x9ab0c8,{metalness:0.8,roughness:0.1}));ws.position.set(0,2.0,2.71);TR.add(ws);
  [[0.95,2],[-0.95,2],[0.95,-1.8],[-0.95,-1.8]].forEach(([x,z])=>{const w=new T.Mesh(new T.CylinderGeometry(0.45,0.45,0.3,16),M(0x0a0a0a));w.rotation.z=Math.PI/2;w.position.set(x,0.45,z);TR.add(w)});
  const bell=new T.Mesh(new T.SphereGeometry(0.18,10,8,0,6.3,0,1.6),M(0xd8b040,{metalness:0.9,roughness:0.2}));bell.position.set(0,2.45,2.0);TR.add(bell);
  const lad=new T.Group();[-0.35,0.35].forEach(x=>{const r=new T.Mesh(new T.BoxGeometry(0.08,0.08,9.5),M(0xc8c8c8,{metalness:0.7}));r.position.set(x,0,4.75);lad.add(r)});for(let i=0;i<19;i++){const r=new T.Mesh(new T.CylinderGeometry(0.03,0.03,0.7,5),M(0xc8c8c8));r.rotation.z=Math.PI/2;r.position.set(0,0,0.3+i*0.5);lad.add(r)}
  lad.position.set(-0.2,1.5,-2.5);lad.rotation.x=-0.85;TR.add(lad);
  const fl1=new T.PointLight(0xff7020,35,14,1.4);fl1.position.set(0,2,-2.5);HT.add(fl1);
  HT.add(new T.HemisphereLight(0xc8dcff,0x504030,1.1));const sun=new T.DirectionalLight(0xffe8d0,1.5);sun.position.set(12,14,10);HT.add(sun);
  const fmA=fireman(),fmB=fireman();HT.add(fmA,fmB);const gA=gangster(0x3a3a44),gB=gangster(0x4a3a2e);HT.add(gA,gB);
  const bags=[suitcase(),suitcase(),suitcase()];bags.forEach(b=>HT.add(b));
  const bills=[];const billT=tex((c,w,h)=>{c.fillStyle='#b8d0a8';c.fillRect(0,0,w,h);c.strokeStyle='#4a6a40';c.lineWidth=5;c.strokeRect(6,6,w-12,h-12);c.fillStyle='#3a5a30';c.font='bold 44px Georgia';c.textAlign='center';c.textBaseline='middle';c.fillText('$',w*0.18,h/2);c.fillText('$',w*0.82,h/2);c.beginPath();c.ellipse(w/2,h/2,w*0.12,h*0.34,0,0,7);c.fill()},256,110);
  for(let i=0;i<3;i++){const b=new T.Mesh(new T.PlaneGeometry(0.3,0.13),new T.MeshStandardMaterial({map:billT,side:T.DoubleSide,roughness:0.8}));HT.add(b);bills.push(b)}
  // ===== STATION interior (magazine) =====
  const SN=new T.Group();sc.add(SN);
  const sf=new T.Mesh(new T.PlaneGeometry(20,20),M(0x5a5048));sf.rotation.x=-Math.PI/2;SN.add(sf);
  const bw=new T.Mesh(new T.PlaneGeometry(20,8),new T.MeshStandardMaterial({map:(()=>{const t=brick.clone();t.needsUpdate=true;t.repeat.set(5,2);return t})(),roughness:0.9}));bw.position.set(0,4,-2.5);SN.add(bw);
  const bench=new T.Mesh(new T.BoxGeometry(2.6,0.12,0.6),M(0x6a4a2a));bench.position.set(0,0.48,-0.2);SN.add(bench);[-1.1,1.1].forEach(x=>{const l=new T.Mesh(new T.BoxGeometry(0.1,0.48,0.5),M(0x4a3420));l.position.set(x,0.24,-0.2);SN.add(l)});
  const helmetHook=new T.Mesh(new T.BoxGeometry(3,0.1,0.1),M(0x3a3a3a));helmetHook.position.set(2.8,2.2,-2.4);SN.add(helmetHook);
  [2,2.8,3.6].forEach(x=>{const c=new T.Mesh(new T.BoxGeometry(0.5,1.2,0.25),M(0x2a2a2e));c.position.set(x,1.55,-2.3);SN.add(c);const hh=new T.Mesh(new T.SphereGeometry(0.2,10,6,0,6.3,0,1.6),M(0xb01a14,{roughness:0.4}));hh.position.set(x,2.35,-2.25);SN.add(hh)});
  const tnose=new T.Mesh(new T.BoxGeometry(2,1.8,2),red);tnose.position.set(-3.6,1.2,-1.2);SN.add(tnose);
  const reader=fireman();reader.position.set(0,0.3,-0.2);SN.add(reader);reader.userData.head.children.forEach(ch=>{});
  const magT=tex((c,w,h)=>{c.fillStyle='#e8e0c8';c.fillRect(0,0,w,h);c.fillStyle='#b01818';c.fillRect(0,0,w,h*0.2);c.fillStyle='#fff6d8';c.font='bold 60px Georgia';c.textAlign='center';c.textBaseline='middle';c.fillText('TRUE',w/2,h*0.07);c.fillText('DETECTIVE',w/2,h*0.15);
   c.fillStyle='#1a1a1a';c.font='bold 27px Georgia';c.fillText('WANTED: DILLINGER GANG',w/2,h*0.26);
   for(let i=0;i<4;i++){const x=w*(0.08+(i%2)*0.46),y=h*(0.31+Math.floor(i/2)*0.33),bw2=w*0.38,bh=h*0.29;c.fillStyle='#6a6a6a';c.fillRect(x,y,bw2,bh);c.fillStyle='#9a9a9a';c.beginPath();c.ellipse(x+bw2/2,y+bh*0.42,bw2*0.22,bh*0.24,0,0,7);c.fill();c.beginPath();c.ellipse(x+bw2/2,y+bh*1.02,bw2*0.42,bh*0.32,0,Math.PI,0);c.fill();c.fillStyle='#3a3a3a';c.beginPath();c.ellipse(x+bw2/2,y+bh*0.26,bw2*0.24,bh*0.1,0,Math.PI,0);c.fill();c.strokeStyle='#222';c.lineWidth=4;c.strokeRect(x,y,bw2,bh)}},384,512);
  const mag=new T.Mesh(new T.BoxGeometry(0.44,0.58,0.015),[M(0xe8e0c8),M(0xe8e0c8),M(0xe8e0c8),M(0xe8e0c8),new T.MeshStandardMaterial({map:magT,roughness:0.7}),M(0xe8e0c8)]);reader.userData.body.add(mag);mag.position.set(0,0.47,0.66);
  SN.add(new T.HemisphereLight(0xfff0d8,0x302820,1.5));const bulb=new T.PointLight(0xffd8a0,25,9,1.3);bulb.position.set(0.5,3,1.5);SN.add(bulb);const sl2=new T.SpotLight(0xfff0d0,18,10,0.5,0.6,1.2);sl2.position.set(1.5,2.6,3);sl2.target.position.set(0,1.2,0);SN.add(sl2,sl2.target);
  // ===== ARREST (dusk, house) =====
  const AR=new T.Group();sc.add(AR);
  const asky=new T.Mesh(new T.PlaneGeometry(200,90),new T.MeshBasicMaterial({map:tex((c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#1a2050');g.addColorStop(0.6,'#a04a6a');g.addColorStop(1,'#ff9a50');c.fillStyle=g;c.fillRect(0,0,w,h)},64,256),fog:false}));asky.position.set(0,25,-40);AR.add(asky);
  const ag=new T.Mesh(new T.PlaneGeometry(80,80),M(0x8a7458,{roughness:1}));ag.rotation.x=-Math.PI/2;AR.add(ag);
  const hs=new T.Mesh(new T.BoxGeometry(8,3.4,5),M(0xd8c0a0));hs.position.set(0,1.7,-5);AR.add(hs);const hr=new T.Mesh(new T.BoxGeometry(8.4,0.3,5.4),M(0x8a6a4a));hr.position.set(0,3.5,-5);AR.add(hr);
  const hd=new T.Mesh(new T.PlaneGeometry(1.1,2.1),M(0x4a2a18));hd.position.set(-1.2,1.05,-2.49);AR.add(hd);[1.5,3].forEach(x=>{const w=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({color:0xffc878}));w.position.set(x,1.8,-2.49);AR.add(w)});
  const num=new T.Mesh(new T.PlaneGeometry(0.8,0.3),new T.MeshBasicMaterial({map:tex((c,w,h)=>{c.fillStyle='#f0e8d8';c.fillRect(0,0,w,h);c.fillStyle='#111';c.font='bold 80px Georgia';c.textAlign='center';c.textBaseline='middle';c.fillText('927',w/2,h/2+4)},256,96)}));num.position.set(-1.2,2.4,-2.48);AR.add(num);
  [-6,7].forEach((x,i)=>{const p=palm(7+i);p.position.set(x,0,-7);AR.add(p)});
  const car=oldCar();car.position.set(2.6,0,-0.5);car.rotation.y=-0.25;AR.add(car);
  const crook=gangster(0x3a3a44);AR.add(crook);const cps=[cop(),cop()];cps.forEach(c=>AR.add(c));
  AR.add(new T.HemisphereLight(0xffb080,0x202040,1.5));const as=new T.DirectionalLight(0xff9a5a,2);as.position.set(-10,6,8);AR.add(as);const pl=new T.PointLight(0xffc878,20,10,1.4);pl.position.set(-1.2,2.8,-1.5);AR.add(pl);
  return {sc,c:cam(46),HT,SN,AR,smoke,flames,shop,fl1,fmA,fmB,gA,gB,bags,bills,reader,mag,crook,cps}},
 upd(o,lt,d,t,p){const k=eio(lt/d);const m=p.mode||'fire';
  const G={fire:'HT',bags:'HT',tip:'HT',magazine:'SN',faces:'SN',arrest:'AR'}[m];['HT','SN','AR'].forEach(n=>o[n].visible=n==G);
  const bg=G=='HT'?0x8fb4d8:G=='SN'?0x3a3028:0x50304a;o.sc.background.set(bg);o.sc.fog=new T.Fog(bg,G=='SN'?10:20,G=='SN'?30:70);o.c.fov=46;
  if(G=='HT'){const sm=m=='fire'?1:0.55;o.smoke.forEach((s,i)=>{const u=s.userData;const ph=(t*0.12+u.o)%1;s.position.set(u.x+Math.sin(t*0.5+i)*0.6+ph*2,4+ph*14,-3.6+u.z*0.3+ph*2.5);s.scale.set((0.8+ph*2.6)*sm,(0.5+ph*1.6)*sm,(0.8+ph*2.6)*sm);s.visible=true});
   o.flames.forEach((f,i)=>{f.scale.set(1,0.7+0.5*Math.abs(Math.sin(t*9+i*1.7)),1);f.visible=m!='tip'});o.shop.forEach((w,i)=>w.material.color.setHSL(0.06,1,0.45+0.12*Math.sin(t*13+i)));o.fl1.intensity=30+15*Math.sin(t*17)*Math.sin(t*7);
   const hide=(arr,v)=>arr.forEach(x=>x.visible=v);
   if(m=='fire'){hide([o.fmA,o.fmB,o.gA,o.gB,...o.bags,...o.bills],false);o.fmA.visible=true;o.fmA.position.set(-2.2,0,0.6);o.fmA.rotation.y=Math.PI*0.9;walk(o.fmA,t*6,0.5);
    o.c.position.copy(lv([4.5,2.0,19],[2.6,2.3,15.5],k));o.c.lookAt(-0.5,6.6,-4)}
   else if(m=='bags'){hide([o.fmA,o.fmB,o.gA,o.gB],true);hide(o.bills,false);const wk=cl(k*1.1);
    [o.fmA,o.fmB].forEach((f,i)=>{const s=cl(wk-i*0.18);f.position.set(lerp(-0.3+i*0.6,0.6+i*1.3,s),0,lerp(-4.2,0.6-i*0.9,s));f.rotation.y=0.15;walk(f,t*4.5+i,0.35);const u=f.userData;u.aL.rotation.x=u.aR.rotation.x=0;u.aL.rotation.z=-0.25;u.aR.rotation.z=0.25;u.body.rotation.x=-0.12;u.hip.position.y=0.9+Math.abs(Math.sin(t*4.5+i))*0.03});
    o.bags.forEach((b,i)=>{const f=i<2?o.fmA:o.fmB;const a=i==1?f.userData.aR:f.userData.aL;const v=new T.Vector3(0,-0.78,0);a.localToWorld(v);b.position.copy(v);b.rotation.set(0,f.rotation.y+Math.PI/2,0);b.visible=true});
    o.gA.position.set(3.4,0,1.6);o.gA.rotation.y=-Math.PI*0.6;o.gB.position.set(4.2,0,0.8);o.gB.rotation.y=-Math.PI*0.55;walk(o.gA,0,0);walk(o.gB,0,0);
    o.c.position.copy(lv([-2.4,1.8,8.5],[-1.6,1.6,7.2],k));o.c.lookAt(1.2,2.9,-0.5)}
   else{hide([o.fmA,o.gA],true);hide([o.fmB,o.gB],false);o.fmA.position.set(-0.5,0,1.5);o.fmA.rotation.y=Math.PI/2;o.gA.position.set(0.55,0,1.5);o.gA.rotation.y=-Math.PI/2;walk(o.fmA,0,0);walk(o.gA,0,0);
    const ua=o.gA.userData,uf=o.fmA.userData;ua.aR.rotation.x=0;ua.aL.rotation.x=-1.25;ua.aL.rotation.z=0;uf.aL.rotation.x=0;uf.aR.rotation.x=lerp(-0.3,-1.15,cl(k*1.6));uf.aR.rotation.z=0;
    o.bags.forEach((b,i)=>{b.visible=i<2;b.rotation.set(0,0.3*i,0);b.position.set(-0.2+i*0.75,0.21,2.4)});
    const hp=new T.Vector3(0,-0.68,0.02);ua.aL.localToWorld(hp);o.bills.forEach((b,i)=>{b.visible=true;b.position.set(hp.x-0.06+i*0.03,hp.y+0.03+i*0.012,hp.z+0.02+i*0.01);b.rotation.set(-0.9,0.1*(i-1)+Math.sin(t*3+i)*0.08,0.25*(i-1))});
    o.c.position.copy(lv([1.1,1.45,4.8],[0.6,1.4,3.9],k));o.c.lookAt(0,1.95,1.5)}
   return}
  if(G=='SN'){const u=o.reader.userData;sit(o.reader,0);u.body.rotation.x=0.05;u.aL.rotation.x=u.aR.rotation.x=-1.25;u.aL.rotation.z=0.32;u.aR.rotation.z=-0.32;u.head.rotation.x=0.35+(m=='faces'?0.05*Math.sin(t*2):0);
   o.mag.rotation.x=-0.15+Math.sin(t*1.3)*0.03;
   if(m=='magazine'){o.c.position.copy(lv([2.2,1.6,4.6],[0.9,1.35,3.0],k));o.c.lookAt(0,1.75,-0.2)}
   else{const mp=new T.Vector3();o.mag.getWorldPosition(mp);o.c.position.copy(lv([mp.x+0.5,mp.y+0.05,mp.z+1.7],[mp.x+0.1,mp.y,mp.z+1.35],k));o.c.lookAt(mp.x,mp.y+0.36,mp.z)}
   return}
  if(G=='AR'){o.crook.position.set(1.4,0,0.6);o.crook.rotation.y=-0.6+k*0.9;walk(o.crook,0,0);const cu=o.crook.userData;const up=cl((k-0.7)/0.2);cu.aL.rotation.x=cu.aR.rotation.x=-2.8*up;
   o.cps.forEach((c,i)=>{const ap=cl(k*1.25);c.position.set(lerp(-5-i*0.9,-0.2-i*0.7,eio(ap)),0,lerp(3.2+i*0.8,1.4+i*0.9,eio(ap)));c.rotation.y=Math.PI/2-0.35;walk(c,t*6+i,ap<1?0.5:0)});
   o.c.position.copy(lv([-3.5,1.9,9.5],[-1.8,1.7,7.2],k));o.c.lookAt(0.6,2.9,0)}}};

// ===== TRAIN (Great Train Robbery 1963) =====
function sack(col=0xb8a888){const g=new T.Group();const m=M(col,{roughness:1});const b=new T.Mesh(new T.SphereGeometry(0.3,10,8),m);b.scale.set(1,1.25,0.85);b.position.y=0.36;g.add(b);
 const nk=new T.Mesh(new T.CylinderGeometry(0.05,0.14,0.2,8),m);nk.position.y=0.78;g.add(nk);const tie=new T.Mesh(new T.TorusGeometry(0.06,0.018,5,10),M(0x5a4a30));tie.rotation.x=Math.PI/2;tie.position.y=0.74;g.add(tie);
 const lb=new T.Mesh(new T.PlaneGeometry(0.2,0.12),E(0xe8e0c8));lb.position.set(0,0.42,0.26);g.add(lb);return g}
function lorry(){const g=new T.Group();const ol=M(0x4a5236,{roughness:0.8});
 const ch=new T.Mesh(new T.BoxGeometry(2.3,0.5,7),M(0x1a1a1a));ch.position.y=0.8;g.add(ch);
 const cab=new T.Mesh(new T.BoxGeometry(2.3,1.6,1.8),ol);cab.position.set(0,1.85,2.5);g.add(cab);
 const ws=new T.Mesh(new T.PlaneGeometry(1.9,0.6),M(0x8aa0b8,{metalness:0.8,roughness:0.15}));ws.position.set(0,2.25,3.41);g.add(ws);
 const bed=new T.Mesh(new T.BoxGeometry(2.4,0.5,4.6),ol);bed.position.set(0,1.3,-1.1);g.add(bed);
 const cv=new T.Mesh(new T.CylinderGeometry(1.2,1.2,4.6,12,1,false,0,Math.PI),M(0x5a6040,{roughness:1}));cv.rotation.x=Math.PI/2;cv.rotation.z=Math.PI/2;cv.position.set(0,1.95,-1.1);cv.scale.set(1,1,0.85);g.add(cv);
 [[1.2,2.3],[-1.2,2.3],[1.2,-2.2],[-1.2,-2.2],[1.2,-0.9],[-1.2,-0.9]].forEach(([x,z])=>{const w=new T.Mesh(new T.CylinderGeometry(0.5,0.5,0.35,14),M(0x0a0a0a));w.rotation.z=Math.PI/2;w.position.set(x,0.5,z);g.add(w)});
 [0.75,-0.75].forEach(x=>{const l=new T.Mesh(new T.CircleGeometry(0.16,12),E(0xfff0c0));l.position.set(x,1.3,3.41);g.add(l)});return g}
function track(g,L=400){const bal=new T.Mesh(new T.BoxGeometry(L,0.3,4.2),M(0x4a4640,{roughness:1}));bal.position.y=0.15;g.add(bal);
 [-0.72,0.72].forEach(z=>{const r=new T.Mesh(new T.BoxGeometry(L,0.14,0.08),M(0x9a9aa0,{metalness:0.8,roughness:0.3}));r.position.set(0,0.42,z);g.add(r)});
 const sg=new T.BoxGeometry(0.25,0.12,2.5),sm=M(0x3a2c22);const n=Math.floor(L/0.75);const im=new T.InstancedMesh(sg,sm,n);const mt=new T.Matrix4();for(let i=0;i<n;i++){mt.makeTranslation(-L/2+i*0.75,0.32,0);im.setMatrixAt(i,mt)}g.add(im)}
function coach(col,len=19,lit=true){const g=new T.Group();const m=M(col,{roughness:0.5,metalness:0.2});const b=new T.Mesh(new T.BoxGeometry(len,3.0,2.8),m);b.position.y=2.35;g.add(b);
 const rf=new T.Mesh(new T.CylinderGeometry(1.5,1.5,len,12,1,false,0,Math.PI),M(0x2a2a2a));rf.rotation.z=Math.PI/2;rf.rotation.y=Math.PI/2;rf.scale.set(1,0.25,1);rf.position.y=3.85;rf.rotation.x=0;g.add(rf);
 const wm=lit?E(0xffcf7a):M(0x22262c);for(let i=0;i<Math.floor(len/1.6);i++){[1,-1].forEach(s=>{const w=new T.Mesh(new T.PlaneGeometry(0.9,0.7),wm);w.position.set(-len/2+1+i*1.6,2.75,s*1.41);if(s<0)w.rotation.y=Math.PI;g.add(w)})}
 [-len/2+2.5,len/2-2.5].forEach(x=>{const bg=new T.Mesh(new T.BoxGeometry(2.6,0.6,2.2),M(0x141414));bg.position.set(x,0.75,0);g.add(bg)});return g}
function loco(){const g=new T.Group();const gr=M(0x1f4a32,{roughness:0.45,metalness:0.3});const b=new T.Mesh(new T.BoxGeometry(20,3.2,2.8),gr);b.position.y=2.45;g.add(b);
 const nose=new T.Mesh(new T.BoxGeometry(1.6,2.2,2.6),gr);nose.position.set(10.6,1.95,0);g.add(nose);
 const yl=new T.Mesh(new T.PlaneGeometry(2.0,1.1),M(0xe8c020,{roughness:0.5}));yl.position.set(11.41,1.75,0);yl.rotation.y=Math.PI/2;g.add(yl);
 const cabw=M(0x8aa0b8,{metalness:0.8,roughness:0.1});[-0.6,0.6].forEach(z=>{const w=new T.Mesh(new T.PlaneGeometry(0.9,0.7),cabw);w.position.set(10.02,3.4,z);w.rotation.y=Math.PI/2;g.add(w)});
 const hl=[];[[11.42,0.9,0],[11.42,0.9,-0.8],[11.42,0.9,0.8]].forEach(([x,y,z])=>{const l=new T.Mesh(new T.CircleGeometry(0.16,12),E(0xfff4d0));l.position.set(x,y,z);l.rotation.y=Math.PI/2;g.add(l);hl.push(l)});
 const stripe=new T.Mesh(new T.BoxGeometry(20.05,0.12,2.85),M(0xd8d0b0));stripe.position.y=1.3;g.add(stripe);
 [-7,7].forEach(x=>{const bg=new T.Mesh(new T.BoxGeometry(4,0.7,2.4),M(0x141414));bg.position.set(x,0.8,0);g.add(bg)});
 const beam=new T.Mesh(new T.ConeGeometry(3.5,40,20,1,true),new T.MeshBasicMaterial({color:0xfff2c0,transparent:true,opacity:0.1,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide}));beam.geometry.translate(0,-20,0);beam.rotation.z=Math.PI/2;beam.position.set(11.5,1.2,0);g.add(beam);
 const sp=new T.SpotLight(0xfff0d0,120,60,0.45,0.5,1.2);sp.position.set(11.5,1.2,0);sp.target.position.set(40,0,0);g.add(sp,sp.target);return g}
function glove(){const g=new T.Group();const m=M(0x6a4428,{roughness:0.7});const palm=new T.Mesh(new T.BoxGeometry(0.34,0.36,0.1),m);g.add(palm);
 for(let i=0;i<4;i++){const f=new T.Mesh(new T.CapsuleGeometry(0.04,0.18,3,6),m);f.position.set(-0.12+i*0.08,0.3,0);g.add(f)}const th=new T.Mesh(new T.CapsuleGeometry(0.045,0.14,3,6),m);th.position.set(0.2,0.05,0);th.rotation.z=-0.9;g.add(th);
 const cf=new T.Mesh(new T.BoxGeometry(0.38,0.14,0.12),M(0x4a2c18));cf.position.y=-0.24;g.add(cf);return g}
function fprintTex(seed){return tex((c,w,h)=>{c.clearRect(0,0,w,h);c.strokeStyle='rgba(200,235,255,0.95)';c.lineWidth=3.2;const cx=w/2,cy=h*0.55;
 for(let i=1;i<15;i++){c.beginPath();const a=0.3*Math.sin(seed+i);c.ellipse(cx+Math.sin(i*0.7+seed)*3,cy-i*0.6,i*7.5,i*10,a*0.2,Math.PI*(0.05+0.03*Math.sin(seed*3+i)),Math.PI*(2.0-0.08*Math.cos(i+seed)));c.stroke()}},256,256)}
function boardTex(){return tex((c,w,h)=>{c.fillStyle='#d9e8d0';c.fillRect(0,0,w,h);const n=11,cs=w/n;const cols=['#8a4a2a','#7ac8e8','#c8409a','#e8902a','#d82a2a','#e8d82a','#2a9a4a','#2a4ac8'];
 c.strokeStyle='#222';c.lineWidth=2;for(let i=0;i<n;i++)for(let j=0;j<n;j++){if(i>0&&i<n-1&&j>0&&j<n-1)continue;c.fillStyle='#eef4e8';c.fillRect(i*cs,j*cs,cs,cs);c.strokeRect(i*cs,j*cs,cs,cs);
  const corner=(i==0||i==n-1)&&(j==0||j==n-1);if(corner)continue;const side=j==n-1?0:i==0?1:j==0?2:3;const idx=side*2+((i+j)%5<2?1:0);if((i*3+j*5)%4==0)continue;c.fillStyle=cols[idx%8];
  if(side==0)c.fillRect(i*cs,j*cs,cs,cs*0.25);if(side==2)c.fillRect(i*cs,j*cs+cs*0.75,cs,cs*0.25);if(side==1)c.fillRect(i*cs+cs*0.75,j*cs,cs*0.25,cs);if(side==3)c.fillRect(i*cs,j*cs,cs*0.25,cs)}
 c.fillStyle='#c8dcc0';c.fillRect(cs,cs,w-2*cs,h-2*cs);c.save();c.translate(w/2,h/2);c.rotate(-Math.PI/4);c.fillStyle='#b02020';c.fillRect(-w*0.28,-h*0.06,w*0.56,h*0.12);c.restore();
 c.fillStyle='#f0c040';c.save();c.translate(w*0.27,h*0.73);c.rotate(-Math.PI/4);c.fillRect(-w*0.08,-h*0.05,w*0.16,h*0.1);c.restore();c.fillStyle='#4a90d0';c.save();c.translate(w*0.73,h*0.27);c.rotate(-Math.PI/4);c.fillRect(-w*0.08,-h*0.05,w*0.16,h*0.1);c.restore()},512,512)}
function noteTex(col){return tex((c,w,h)=>{c.fillStyle=col;c.fillRect(0,0,w,h);c.strokeStyle='rgba(0,0,0,0.35)';c.lineWidth=4;c.strokeRect(5,5,w-10,h-10);c.fillStyle='rgba(0,0,0,0.45)';c.font='bold 46px Georgia';c.textAlign='center';c.textBaseline='middle';c.fillText('\u00a3',w*0.15,h/2);c.fillText('\u00a3',w*0.85,h/2);c.beginPath();c.ellipse(w/2,h/2,w*0.13,h*0.3,0,0,7);c.stroke()},256,128)}
S.train={build(){const sc=new T.Scene();sc.background=new T.Color(0x0b1426);
  // ===== NIGHT LINE =====
  const NL=new T.Group();sc.add(NL);
  const gr=new T.Mesh(new T.PlaneGeometry(500,200),M(0x1c2a1c,{roughness:1}));gr.rotation.x=-Math.PI/2;NL.add(gr);track(NL);
  const st=[];{const geo=new T.BufferGeometry();const p=[];for(let i=0;i<500;i++){const a=rnd(i)*6.28,e=0.08+rnd(i+1)*1.3;p.push(Math.cos(a)*400*Math.cos(e),400*Math.sin(e),Math.sin(a)*400*Math.cos(e))}geo.setAttribute('position',new T.Float32BufferAttribute(p,3));NL.add(new T.Points(geo,new T.PointsMaterial({color:0xffffff,size:1.4,sizeAttenuation:false,fog:false})))}
  const moon=new T.Mesh(new T.SphereGeometry(6,16,12),new T.MeshBasicMaterial({color:0xf2f0e0,fog:false}));moon.position.set(-120,90,-260);NL.add(moon);
  for(let i=0;i<40;i++){const tr=new T.Group();const h=3+rnd(i)*4;const tk=new T.Mesh(new T.CylinderGeometry(0.15,0.2,h*0.4,5),M(0x2a1e14));tk.position.y=h*0.2;tr.add(tk);const cr=new T.Mesh(new T.SphereGeometry(h*0.35,7,5),M(0x14241a));cr.position.y=h*0.55;cr.scale.y=1.2;tr.add(cr);
   const s=rnd(i+9)>0.5?1:-1;tr.position.set(-120+rnd(i+3)*240,0,s*(9+rnd(i+5)*25));NL.add(tr)}
  NL.add(new T.HemisphereLight(0x8098d8,0x182018,2.6));const ml=new T.DirectionalLight(0xb0c0ff,1.6);ml.position.set(-40,60,30);NL.add(ml);
  // signal
  const SG=new T.Group();SG.position.set(-6,0,-2.3);NL.add(SG);
  const pole=new T.Mesh(new T.CylinderGeometry(0.09,0.12,2.5,8),M(0x2a2a2e));pole.position.y=1.25;SG.add(pole);
  const head=new T.Mesh(new T.BoxGeometry(0.6,1.3,0.4),M(0x111114));head.position.y=3.0;SG.add(head);
  const bdd=new T.Mesh(new T.CircleGeometry(0.55,20),M(0x0a0a0a));bdd.position.set(0,3.0,0.21);bdd.scale.y=1.5;SG.add(bdd);
  const gL=new T.Mesh(new T.CircleGeometry(0.17,16),new T.MeshBasicMaterial({color:0x30ff70}));gL.position.set(0,3.32,0.22);SG.add(gL);
  const rL=new T.Mesh(new T.CircleGeometry(0.17,16),new T.MeshBasicMaterial({color:0xff2a1a}));rL.position.set(0,2.72,0.22);SG.add(rL);
  [3.32,2.72].forEach(y=>{const hd=new T.Mesh(new T.CylinderGeometry(0.21,0.21,0.18,12,1,true,-Math.PI/2,Math.PI),M(0x111114,{side:T.DoubleSide}));hd.rotation.x=Math.PI/2;hd.position.set(0,y+0.02,0.3);SG.add(hd)});
  const gPL=new T.PointLight(0x30ff70,6,8,1.5);gPL.position.set(0,3.32,0.8);SG.add(gPL);const rPL=new T.PointLight(0xff2a1a,8,9,1.5);rPL.position.set(0,2.72,0.8);SG.add(rPL);
  const gGlow=new T.Mesh(new T.CircleGeometry(0.5,16),new T.MeshBasicMaterial({color:0x30ff70,transparent:true,opacity:0.35,blending:T.AdditiveBlending,depthWrite:false}));gGlow.position.set(0,3.32,0.25);SG.add(gGlow);
  const rGlow=new T.Mesh(new T.CircleGeometry(0.55,16),new T.MeshBasicMaterial({color:0xff2a1a,transparent:true,opacity:0.4,blending:T.AdditiveBlending,depthWrite:false}));rGlow.position.set(0,2.72,0.25);SG.add(rGlow);
  const gv=glove();SG.add(gv);
  const bat=new T.Group();const bb=new T.Mesh(new T.BoxGeometry(0.5,0.35,0.3),M(0x202020));bb.position.y=0.17;bat.add(bb);const bl=new T.Mesh(new T.PlaneGeometry(0.4,0.14),E(0xe8c020));bl.position.set(0,0.2,0.152);bat.add(bl);
  [-0.12,0.12].forEach((x,i)=>{const tm=new T.Mesh(new T.CylinderGeometry(0.03,0.03,0.06,6),M(i?0xc02020:0x333333));tm.position.set(x,0.37,0);bat.add(tm)});bat.position.set(0.45,0,0.35);SG.add(bat);
  const wire=new T.Mesh(new T.CylinderGeometry(0.012,0.012,2.4,4),M(0xc02020));wire.position.set(0.3,1.5,0.25);wire.rotation.z=0.08;SG.add(wire);
  const rob=thief();NL.add(rob);
  const TRN=new T.Group();NL.add(TRN);const lc=loco();TRN.add(lc);const cs=[];for(let i=0;i<4;i++){const c=coach(i<2?0x5a1818:0x4a1414,19,true);c.position.x=-21-i*19.6;cs.push(c)}cs.forEach(c=>TRN.add(c));
  // loco front faces -x: rotate whole train
  TRN.rotation.y=Math.PI;
  const LR=lorry();LR.position.set(4,0,9.5);LR.rotation.y=-Math.PI/2;NL.add(LR);
  const crew=[thief(),thief(),thief(),thief()];crew.forEach(c=>NL.add(c));const bags=[];for(let i=0;i<9;i++){const s=sack();NL.add(s);bags.push(s)}
  const pile=[];for(let i=0;i<10;i++){const s=sack();s.position.set(3.2+(i%4)*0.55,0,7.6+Math.floor(i/4)*0.5);s.rotation.y=rnd(i)*3;NL.add(s);pile.push(s)}
  const torch=new T.SpotLight(0xfff0d0,90,24,0.5,0.6,1.2);NL.add(torch,torch.target);
  // ===== FARM (day) =====
  const FM=new T.Group();sc.add(FM);
  const fsky=new T.Mesh(new T.PlaneGeometry(500,160),new T.MeshBasicMaterial({map:tex((c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#6a98d0');g.addColorStop(0.7,'#c8d8e0');g.addColorStop(1,'#e8e0c8');c.fillStyle=g;c.fillRect(0,0,w,h)},64,256),fog:false}));fsky.position.set(0,40,-140);FM.add(fsky);
  const fieldT=tex((c,w,h)=>{c.fillStyle='#6a8a3a';c.fillRect(0,0,w,h);for(let i=0;i<h;i+=16){c.fillStyle=i%32?'#76964a':'#5e7e34';c.fillRect(0,i,w,8)}},256,256);fieldT.wrapS=fieldT.wrapT=T.RepeatWrapping;fieldT.repeat.set(20,20);
  const fg=new T.Mesh(new T.PlaneGeometry(400,400),new T.MeshStandardMaterial({map:fieldT,roughness:1}));fg.rotation.x=-Math.PI/2;FM.add(fg);
  const road=new T.Mesh(new T.PlaneGeometry(3,90),M(0x8a7a5a,{roughness:1}));road.rotation.x=-Math.PI/2;road.position.set(3,0.02,20);FM.add(road);
  const house=new T.Group();house.position.set(-2,0,-4);FM.add(house);const hw=new T.Mesh(new T.BoxGeometry(9,4.4,5),M(0xe8e0d0));hw.position.y=2.2;house.add(hw);
  const roofG=new T.CylinderGeometry(3.6,3.6,9.4,3,1);const rf=new T.Mesh(roofG,M(0x4a3a34));rf.rotation.z=Math.PI/2;rf.rotation.x=Math.PI/2;rf.scale.set(1,1,0.45);rf.position.y=5.6;rf.rotation.set(0,0,Math.PI/2);rf.rotation.y=0;house.add(rf);
  const chim=new T.Mesh(new T.BoxGeometry(0.7,2,0.7),M(0x8a5a40));chim.position.set(3,6.6,0);house.add(chim);
  for(let i=0;i<4;i++){const w=new T.Mesh(new T.PlaneGeometry(0.9,1.1),M(0x2a3038,{roughness:0.2,metalness:0.5}));w.position.set(-3+i*2,i==1?1.2:2.9,2.51);if(i==1){w.scale.set(1,1.8,1);w.material=M(0x3a2414)}house.add(w);const w2=w.clone();w2.position.y=i==1?3.1:1.0;if(i!=1)house.add(w2)}
  const barn=new T.Mesh(new T.BoxGeometry(10,5,6),M(0x6a4a34));barn.position.set(11,2.5,-8);FM.add(barn);const brf=new T.Mesh(new T.BoxGeometry(10.6,0.4,6.6),M(0x3a3a3c));brf.position.set(11,5.2,-8);FM.add(brf);
  for(let i=0;i<30;i++){const tr=new T.Group();const h=5+rnd(i+50)*5;const tk=new T.Mesh(new T.CylinderGeometry(0.25,0.35,h*0.4,6),M(0x4a3420));tk.position.y=h*0.2;tr.add(tk);const cr=new T.Mesh(new T.SphereGeometry(h*0.33,8,6),M(0x3a5a2a));cr.position.y=h*0.6;tr.add(cr);
   const a=rnd(i+70)*6.28,r=18+rnd(i+90)*40;tr.position.set(Math.cos(a)*r,0,Math.sin(a)*r-10);FM.add(tr)}
  for(let i=0;i<14;i++){const hg=new T.Mesh(new T.BoxGeometry(6,1.2,1),M(0x3e5e2c));hg.position.set(-40+i*6.2,0.6,6+(i%3));FM.add(hg)}
  const LR2=lorry();LR2.position.set(5.5,0,1.5);LR2.rotation.y=-0.4;FM.add(LR2);
  const es=sack();es.scale.set(1.6,0.45,1.6);es.position.set(0.5,0,9);FM.add(es);
  FM.add(new T.HemisphereLight(0xdfe8ff,0x506030,1.6));const fsun=new T.DirectionalLight(0xfff0d8,2.2);fsun.position.set(20,30,20);FM.add(fsun);
  // ===== ROOM (board game) =====
  const RM=new T.Group();sc.add(RM);
  const flo=new T.Mesh(new T.PlaneGeometry(20,20),M(0x4a3a2c));flo.rotation.x=-Math.PI/2;RM.add(flo);
  const wl=new T.Mesh(new T.PlaneGeometry(20,8),M(0x6a6050));wl.position.set(0,4,-3.5);RM.add(wl);const wl2=wl.clone();wl2.rotation.y=Math.PI/2;wl2.position.set(-3.5,4,0);RM.add(wl2);
  const tbl=new T.Mesh(new T.BoxGeometry(1.8,0.08,1.8),M(0x7a5434));tbl.position.y=0.78;RM.add(tbl);[[-0.8,-0.8],[0.8,-0.8],[-0.8,0.8],[0.8,0.8]].forEach(([x,z])=>{const l=new T.Mesh(new T.BoxGeometry(0.08,0.78,0.08),M(0x5a3a22));l.position.set(x,0.39,z);RM.add(l)});
  const brd=new T.Mesh(new T.BoxGeometry(1.0,0.02,1.0),[M(0xd0c8b0),M(0xd0c8b0),new T.MeshStandardMaterial({map:boardTex(),roughness:0.6}),M(0xd0c8b0),M(0xd0c8b0),M(0xd0c8b0)]);brd.position.set(0,0.83,0);RM.add(brd);
  const notes=[];const nc=['#b8a0c8','#8aa8c8','#c8a080','#a8c0a0'];for(let i=0;i<16;i++){const n=new T.Mesh(new T.BoxGeometry(0.2,0.03+rnd(i)*0.05,0.1),[M(0xe0d8c8),M(0xe0d8c8),new T.MeshStandardMaterial({map:noteTex(nc[i%4]),roughness:0.8}),M(0xe0d8c8),M(0xe0d8c8),M(0xe0d8c8)]);
   const side=i%4;const off=-0.3+Math.floor(i/4)*0.2;const p=[[off,0.66],[0.66,off],[-off,-0.66],[-0.66,-off]][side];n.position.set(p[0],0.84+n.geometry.parameters.height/2,p[1]);n.rotation.y=side*Math.PI/2+(rnd(i+5)-0.5)*0.5;RM.add(n);notes.push(n)}
  const dice=[];for(let i=0;i<2;i++){const dd=new T.Mesh(new T.BoxGeometry(0.06,0.06,0.06),M(0xf4f0e8,{roughness:0.4,flatShading:false}));dd.position.set(0.12+i*0.09,0.87,0.12);RM.add(dd);dice.push(dd)}
  const tokens=[];[0xc0c0c8,0xd8b040,0x9a9aa0].forEach((cc,i)=>{const tk=new T.Mesh(new T.CylinderGeometry(0.02,0.03,0.07,8),M(cc,{metalness:0.8,roughness:0.3}));tk.position.set(-0.44+i*0.05,0.875,0.44);RM.add(tk);tokens.push(tk)});
  const bottle=new T.Group();{const pts=[];[[0,0],[0.06,0],[0.065,0.02],[0.065,0.15],[0.04,0.22],[0.025,0.27],[0.028,0.3],[0,0.3]].forEach(([r,y])=>pts.push(new T.Vector2(r,y)));const bt=new T.Mesh(new T.LatheGeometry(pts,14),M(0xb01010,{roughness:0.25,metalness:0.1,flatShading:false}));bottle.add(bt);
   const lab=new T.Mesh(new T.CylinderGeometry(0.067,0.067,0.07,14,1,true),M(0xf0e8d8,{side:T.DoubleSide}));lab.position.y=0.09;bottle.add(lab);const cp=new T.Mesh(new T.CylinderGeometry(0.03,0.03,0.03,10),M(0xf4f0e8));cp.position.y=0.31;bottle.add(cp)}
  bottle.position.set(0.62,0.82,-0.25);RM.add(bottle);
  const players=[0x3a4a5a,0x5a4a3a,0x2a2a30].map((s,i)=>{const p=person({shirt:s,pants:0x22242a,hair:[0x2a1d14,0x4a3020,0x111111][i]});RM.add(p);return p});
  const chairs=[];for(let i=0;i<3;i++){const ch=new T.Mesh(new T.BoxGeometry(0.5,0.45,0.5),M(0x5a3a22));RM.add(ch);chairs.push(ch)}
  const bulb=new T.Mesh(new T.SphereGeometry(0.09,10,8),E(0xffe8b0));bulb.position.set(0,2.3,0);RM.add(bulb);const cord=new T.Mesh(new T.CylinderGeometry(0.01,0.01,1.5,4),M(0x111111));cord.position.set(0,3.05,0);RM.add(cord);
  const shade=new T.Mesh(new T.ConeGeometry(0.35,0.25,14,1,true),M(0x2a3a2a,{side:T.DoubleSide}));shade.position.set(0,2.4,0);RM.add(shade);
  const bL=new T.PointLight(0xffd8a0,14,8,1.4);bL.position.set(0,2.2,0);RM.add(bL);const rHem=new T.HemisphereLight(0xfff0d8,0x2a2018,0.9);RM.add(rHem);
  const uv=new T.SpotLight(0x7a98ff,3,8,0.3,0.7,1.2);RM.add(uv,uv.target);
  const prints=[];[[-0.2,0.15,0.3],[0.18,-0.12,1.4],[0.05,0.3,2.1],[-0.3,-0.25,3.3]].forEach(([x,z,s],i)=>{const fp=new T.Mesh(new T.PlaneGeometry(0.17,0.22),new T.MeshBasicMaterial({map:fprintTex(s),transparent:true,blending:T.AdditiveBlending,depthWrite:false}));fp.rotation.x=-Math.PI/2;fp.rotation.z=s;fp.position.set(x,0.845,z);RM.add(fp);prints.push(fp)});
  const bp=new T.Mesh(new T.PlaneGeometry(0.06,0.08),new T.MeshBasicMaterial({map:fprintTex(7),transparent:true,blending:T.AdditiveBlending,depthWrite:false}));bp.position.set(0.62,1.01,-0.18);RM.add(bp);prints.push(bp);
  return {sc,c:cam(46),NL,FM,RM,SG,gL,rL,gPL,rPL,gGlow,rGlow,gv,rob,TRN,lc,LR,crew,bags,pile,torch,LR2,es,notes,dice,players,chairs,bL,rHem,uv,prints,bulb,brd,bottle,fsun}},
 upd(o,lt,d,t,p){const k=eio(lt/d);const m=p.mode||'signal';
  const G={signal:'NL',train:'NL',bags:'NL',farm:'FM',empty:'FM',game:'RM',prints:'RM'}[m];['NL','FM','RM'].forEach(n=>o[n].visible=n==G);
  const bg=G=='NL'?0x0b1426:G=='FM'?0xc8d8e0:0x1a1410;o.sc.background.set(bg);o.sc.fog=G=='NL'?new T.FogExp2(0x0e1830,0.009):G=='FM'?new T.Fog(bg,40,160):new T.Fog(bg,6,20);o.c.fov=46;
  if(G=='NL'){const sw=m=='signal'?cl((k-0.35)/0.2):1;const red=m=='signal'?cl((k-0.6)/0.1):1;
   o.gL.visible=o.gGlow.visible=sw<0.95;o.gPL.intensity=6*(1-sw);o.rL.visible=o.rGlow.visible=red>0;o.rPL.intensity=8*red*(0.85+0.15*Math.sin(t*6));o.rGlow.material.opacity=0.4*red;
   o.gv.visible=m=='signal';o.rob.visible=m=='signal';o.TRN.visible=m!='signal';o.LR.visible=o.crew[0].visible=m=='bags';o.crew.forEach(c=>c.visible=m=='bags');o.bags.forEach(b=>b.visible=m=='bags');o.pile.forEach(b=>b.visible=m=='bags');o.torch.visible=m=='bags';
   if(m=='signal'){o.rob.position.set(-5.4,0,-1.55);o.rob.rotation.y=Math.PI*0.95;walk(o.rob,0,0);const u=o.rob.userData;const up=cl(k/0.3);u.aR.rotation.x=-2.9*up;u.aR.rotation.z=0.25*up;u.head.rotation.x=-0.5*up;
    const hp=new T.Vector3(0,-0.68,0);u.aR.localToWorld(hp);o.SG.worldToLocal(hp);const tgt=new T.Vector3(0,3.32,0.3);const s=cl((k-0.3)/0.25);o.gv.position.copy(hp.lerp(tgt,eio(s)));o.gv.rotation.set(0,0,s*0.15);
    if(k>0.55){o.gv.position.copy(tgt)}
    o.c.position.copy(lv([-1.8,2.0,5.2],[-3.6,2.9,3.4],k));o.c.lookAt(-6,4.6,-2.3)}
   else if(m=='train'){const x=lerp(38,6,1-Math.pow(1-k,2.2));o.TRN.position.set(x,0,0);o.lc.children.forEach(()=>{});
    o.c.position.copy(lv([-15,3.2,10],[-13.5,3.4,8.5],k));o.c.lookAt(-4.5,4.6,0)}
   else{o.TRN.position.set(6,0,0);
    // chain: coach door (x=0,z=-?) train is at z=0, lorry at z=9.5; train side facing camera z=+1.4
    const pts=[[0.6,1.9],[0.9,3.8],[1.3,5.6],[2.0,7.2]];o.crew.forEach((c,i)=>{c.position.set(pts[i][0],0,pts[i][1]);c.rotation.y=-0.1+(i%2)*0.2;walk(c,0,0);const u=c.userData;u.aL.rotation.x=u.aR.rotation.x=-0.9+0.35*Math.sin(t*5+i*1.6);u.body.rotation.x=0.15*Math.sin(t*5+i*1.6)});
    const path=[V(0.4,1.9,1.4),...pts.map(q=>V(q[0],1.3,q[1]+0.35)),V(3.2,0.6,7.9)];
    o.bags.forEach((b,i)=>{const ph=((t*0.8+i/o.bags.length)%1)*(path.length-1);const j=Math.floor(ph),f=ph-j;const a=path[j],c2=path[Math.min(j+1,path.length-1)];b.position.set(lerp(a.x,c2.x,f),lerp(a.y,c2.y,f)+Math.sin(f*Math.PI)*0.25-0.4,lerp(a.z,c2.z,f));b.rotation.set(0.3*Math.sin(t*3+i),i,0)});
    o.torch.position.set(2.5,3.5,6.5);o.torch.target.position.set(0.8,0.8,3.5);
    o.c.position.copy(lv([-5,2.8,12.5],[-3.5,2.5,11],k));o.c.lookAt(1.8,3.3,4.5)}
   return}
  if(G=='FM'){o.es.visible=m=='empty';o.fsun.intensity=m=='empty'?1.4:2.2;
   if(m=='farm'){o.c.position.copy(lv([14,14,36],[9,9,24],k));o.c.lookAt(1,4.5,-3)}
   else{o.c.position.copy(lv([2.4,1.6,13.2],[1.6,1.2,11.6],k));o.c.lookAt(0.4,1.6,8.8)}
   return}
  if(G=='RM'){const seats=[[0,1.25,Math.PI],[1.25,0,-Math.PI/2],[-1.25,0,Math.PI/2]];
   const show=m=='game';o.players.forEach((pl,i)=>{pl.visible=show;o.chairs[i].visible=true;const s=seats[i];o.chairs[i].position.set(s[0]*1.05,0.22,s[1]*1.05);if(!show)return;
    pl.position.set(s[0],0.18,s[1]);pl.rotation.y=s[2];sit(pl,0);const u=pl.userData;u.body.rotation.x=0.25;u.aL.rotation.x=-1.0;u.aR.rotation.x=-1.0-(i==0?0.3*Math.max(0,Math.sin(t*4)):0);u.head.rotation.x=0.3;u.hip.position.y=0.5});
   o.dice.forEach((dd,i)=>{dd.rotation.set(t*(show?3:0)+i,t*(show?2:0)+i*2,0)});
   o.bL.intensity=show?14:0.2;o.rHem.intensity=show?0.9:0.03;o.bulb.material.color.set(show?0xffe8b0:0x333333);o.uv.visible=!show;
   const pr=show?0:cl((k-0.1)/0.35);o.prints.forEach((f,i)=>{f.visible=!show;f.material.opacity=cl(pr*1.6-i*0.15);f.material.color.setScalar(1.6)});
   if(show){const a=0.6+k*0.5;o.c.position.set(Math.sin(a)*3.3,2.5+0.2*(1-k),Math.cos(a)*3.3);o.c.lookAt(0,1.45,0)}
   else{o.uv.position.set(0.6,1.9,1.2);o.uv.target.position.set(0.05+0.1*Math.sin(t),0.84,0);o.c.position.copy(lv([0.1,1.75,1.45],[0.15,1.5,1.15],k));o.c.lookAt(0.2,1.2,-0.15)}}}};

function monaTex(){return tex((c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#5a6a4a');g.addColorStop(0.45,'#3e4a34');g.addColorStop(1,'#1e1a12');c.fillStyle=g;c.fillRect(0,0,w,h);
 c.strokeStyle='rgba(150,160,120,0.5)';c.lineWidth=3;for(let i=0;i<4;i++){c.beginPath();c.moveTo(0,h*(0.22+i*0.05));c.bezierCurveTo(w*0.3,h*(0.18+i*0.06),w*0.6,h*(0.3+i*0.04),w,h*(0.2+i*0.05));c.stroke()}
 c.fillStyle='#1a140c';c.beginPath();c.ellipse(w/2,h*0.86,w*0.42,h*0.3,0,Math.PI,0);c.fill();c.fillRect(w*0.08,h*0.86,w*0.84,h*0.14);
 c.fillStyle='#2a1a0e';c.beginPath();c.ellipse(w/2,h*0.37,w*0.2,h*0.2,0,0,7);c.fill();
 c.fillStyle='#c89a62';c.beginPath();c.ellipse(w/2,h*0.39,w*0.13,h*0.15,0,0,7);c.fill();c.fillRect(w*0.44,h*0.5,w*0.12,h*0.08);
 c.beginPath();c.ellipse(w/2,h*0.64,w*0.16,h*0.05,0,0,Math.PI);c.fill();
 c.fillStyle='#b08a56';c.beginPath();c.ellipse(w*0.46,h*0.82,w*0.12,h*0.035,-0.2,0,7);c.fill();c.beginPath();c.ellipse(w*0.56,h*0.8,w*0.12,h*0.035,0.2,0,7);c.fill();
 c.fillStyle='#2a1a10';[0.45,0.55].forEach(x=>{c.beginPath();c.ellipse(w*x,h*0.37,w*0.018,h*0.01,0,0,7);c.fill()});
 c.strokeStyle='#6a3a24';c.lineWidth=2.5;c.beginPath();c.arc(w/2,h*0.43,w*0.04,0.3,Math.PI-0.3);c.stroke();
 const v=c.createRadialGradient(w/2,h/2,w*0.2,w/2,h/2,w*0.8);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(20,14,0,0.55)');c.fillStyle=v;c.fillRect(0,0,w,h)},256,384)}
function panel(){const g=new T.Group();const b=new T.Mesh(new T.BoxGeometry(0.53,0.77,0.04),M(0x5a4028,{roughness:0.9}));g.add(b);
 const f=new T.Mesh(new T.PlaneGeometry(0.52,0.76),new T.MeshStandardMaterial({map:monaTex(),roughness:0.7}));f.position.z=0.021;g.add(f);return g}
function smockMan(){const p=person({shirt:0xeeeae0,pants:0x2a2a30,hair:0x1a1410,skin:0xd2a07a});const u=p.userData;
 const sk=new T.Mesh(new T.CylinderGeometry(0.24,0.3,0.55,12,1,true),M(0xeeeae0,{side:T.DoubleSide}));sk.position.y=-0.05;u.body.add(sk);
 const mu=new T.Mesh(new T.BoxGeometry(0.16,0.03,0.04),M(0x1a1410));mu.position.set(0,-0.06,0.165);u.head.add(mu);return p}
function visitor(i){const cols=[0x2a2a34,0x3a2a22,0x1e2a3a,0x4a3a2a,0x2e2e2e,0x5a2a2a,0x2a3a2a];const p=person({shirt:cols[i%7],pants:0x1e1e22,hair:[0x2a1d14,0x111111,0x5a3a20][i%3],skin:[0xe0b090,0xd2a07a,0xc99a78][i%3]});const h=p.userData.head;
 if(i%3==0){const b=new T.Mesh(new T.SphereGeometry(0.19,12,8,0,Math.PI*2,0,Math.PI/2),M(0x151515));b.position.y=0.06;h.add(b);const br=new T.Mesh(new T.CylinderGeometry(0.27,0.27,0.02,14),M(0x151515));br.position.y=0.06;h.add(br)}
 else if(i%3==1){const cr=new T.Mesh(new T.CylinderGeometry(0.15,0.17,0.13,14),M(0xcab07a));cr.position.y=0.14;h.add(cr);const br=new T.Mesh(new T.CylinderGeometry(0.3,0.3,0.02,16),M(0xcab07a));br.position.y=0.08;h.add(br)}
 else{const br=new T.Mesh(new T.CylinderGeometry(0.36,0.36,0.03,16),M(0x6a2a3a));br.position.y=0.1;h.add(br);const fl=new T.Mesh(new T.SphereGeometry(0.08,8,6),M(0xe8d0d8));fl.position.set(0.12,0.16,0);h.add(fl)}
 return p}
function trunkBox(){const g=new T.Group();const wd=M(0x6a4428,{roughness:0.8}),st=M(0x2a2018,{metalness:0.5,roughness:0.5});
 const L=1.3,W=0.75,Hh=0.55,th=0.05;[[0,th/2,0,L,th,W],[0,Hh/2,W/2,L,Hh,th],[0,Hh/2,-W/2,L,Hh,th],[L/2,Hh/2,0,th,Hh,W],[-L/2,Hh/2,0,th,Hh,W]].forEach(([x,y,z,a,b,c])=>{const m=new T.Mesh(new T.BoxGeometry(a,b,c),wd);m.position.set(x,y,z);g.add(m)});
 [-0.4,0.4].forEach(x=>{const s=new T.Mesh(new T.BoxGeometry(0.06,Hh+0.01,W+0.02),st);s.position.set(x,Hh/2,0);g.add(s)});
 const lid=new T.Group();lid.position.set(0,Hh,-W/2);g.add(lid);const lm=new T.Mesh(new T.BoxGeometry(L,0.06,W),wd);lm.position.set(0,0.03,W/2);lid.add(lm);
 [-0.4,0.4].forEach(x=>{const s=new T.Mesh(new T.BoxGeometry(0.06,0.07,W+0.02),st);s.position.set(x,0.03,W/2);lid.add(s)});lid.rotation.x=-1.9;
 const fb=new T.Mesh(new T.BoxGeometry(L-0.12,0.03,W-0.12),M(0x8a6040,{roughness:0.9}));g.add(fb);
 const clothes=new T.Mesh(new T.BoxGeometry(0.5,0.12,0.5),M(0x3a3a4a));g.add(clothes);
 const pn=panel();pn.rotation.x=-Math.PI/2;pn.scale.setScalar(0.82);pn.position.set(0,0.1,0);g.add(pn);
 g.userData={fb,clothes,pn};return g}
S.mona={build(){const sc=new T.Scene();sc.background=new T.Color(0x0a0807);sc.fog=new T.Fog(0x0a0807,9,32);
  const G=new T.Group();sc.add(G);
  const fl=new T.Mesh(new T.PlaneGeometry(24,16),M(0x5a3a22,{roughness:0.5}));fl.rotation.x=-Math.PI/2;G.add(fl);
  const wallM=M(0x6a2a22,{roughness:0.95});const bw=new T.Mesh(new T.PlaneGeometry(24,7),wallM);bw.position.set(0,3.5,-4);G.add(bw);
  const mold=new T.Mesh(new T.BoxGeometry(24,0.15,0.1),new T.MeshStandardMaterial({color:0xa8823a,metalness:0.7,roughness:0.4}));mold.position.set(0,5.6,-3.95);G.add(mold);
  const fr=[gframe(1.8,1.5,false,['#4a3a20','#8a6a40']),gframe(1.6,2.0,false,['#283a48','#6a7a70']),gframe(2.0,1.4,false,['#402818','#906848']),gframe(1.5,1.8,false,['#3a3020','#7a6040'])];
  [[-2.6,2.7,-3.97],[2.6,2.8,-3.97],[-5.4,2.6,-3.97],[5.3,2.7,-3.97]].forEach((q,i)=>{fr[i].position.set(...q);G.add(fr[i])});
  const hooks=[];[[-0.25,3.15],[0.25,3.15],[-0.25,2.15],[0.25,2.15]].forEach(([x,y])=>{const hk=new T.Mesh(new T.TorusGeometry(0.05,0.015,6,10,Math.PI*1.3),M(0x222222,{metalness:0.8,roughness:0.3}));hk.position.set(x,y,-3.95);G.add(hk);hooks.push(hk)});
  const ghost=new T.Mesh(new T.PlaneGeometry(0.75,1.05),M(0x7a3428,{roughness:1}));ghost.position.set(0,2.65,-3.98);G.add(ghost);
  const box=new T.Group();const bx=new T.Mesh(new T.BoxGeometry(0.72,0.98,0.1),new T.MeshStandardMaterial({color:0x9a7a3a,metalness:0.6,roughness:0.4}));box.add(bx);const gl=new T.Mesh(new T.PlaneGeometry(0.66,0.9),new T.MeshStandardMaterial({color:0xaac0cc,metalness:0.9,roughness:0.05,transparent:true,opacity:0.25}));gl.position.z=0.08;box.add(gl);
  const pnl=panel();pnl.position.z=0.06;box.add(pnl);box.position.set(0,2.65,-3.9);G.add(box);
  const amb=new T.HemisphereLight(0xa0a8c0,0x301810,1.3);G.add(amb);const warm=new T.PointLight(0xffc080,12,18,1.2);warm.position.set(1,5,1.5);G.add(warm);
  const spot=new T.SpotLight(0xfff0d0,60,14,0.35,0.5,1.2);spot.position.set(0,5.8,0);const st=new T.Object3D();st.position.set(0,2.65,-4);G.add(spot,st);spot.target=st;
  const man=smockMan();G.add(man);
  const crowd=[];for(let i=0;i<16;i++){const v=visitor(i);G.add(v);crowd.push(v)}
  // trunk room
  const TR=new T.Group();sc.add(TR);const tf=new T.Mesh(new T.PlaneGeometry(10,10),M(0x3a2a1c,{roughness:0.9}));tf.rotation.x=-Math.PI/2;TR.add(tf);
  const tw=new T.Mesh(new T.PlaneGeometry(10,5),M(0x5a5048,{roughness:1}));tw.position.set(0,2.5,-2);TR.add(tw);
  const tb=trunkBox();TR.add(tb);const bed=new T.Mesh(new T.BoxGeometry(1.0,0.5,2.0),M(0x8a8070));bed.position.set(-2.0,0.25,-0.8);TR.add(bed);
  const lampL=new T.PointLight(0xffb060,7,7,1.4);lampL.position.set(-0.6,1.8,1.2);TR.add(lampL);
  const tbl=new T.Mesh(new T.BoxGeometry(0.6,0.05,0.6),M(0x4a3020));tbl.position.set(1.0,1.15,0.6);TR.add(tbl);
  TR.add(new T.HemisphereLight(0x6070a0,0x201008,0.7));
  // deal room (Florence)
  const DL=new T.Group();sc.add(DL);const df=new T.Mesh(new T.PlaneGeometry(12,12),M(0x8a6a4a,{roughness:0.7}));df.rotation.x=-Math.PI/2;DL.add(df);
  const dw=new T.Mesh(new T.PlaneGeometry(12,6),M(0xb8a888,{roughness:1}));dw.position.set(0,3,-2.5);DL.add(dw);
  const win=new T.Mesh(new T.PlaneGeometry(1.4,2.2),E(0xf0e0b0));win.position.set(-1.8,2.4,-2.48);DL.add(win);
  const table=new T.Mesh(new T.BoxGeometry(2.0,0.08,1.0),M(0x3a2414,{roughness:0.5}));table.position.set(0,0.85,0);DL.add(table);
  [[-0.9,-0.4],[0.9,-0.4],[-0.9,0.4],[0.9,0.4]].forEach(([x,z])=>{const l=new T.Mesh(new T.BoxGeometry(0.07,0.85,0.07),M(0x3a2414));l.position.set(x,0.42,z);DL.add(l)});
  const dp=panel();dp.rotation.x=-Math.PI/2+0.25;dp.position.set(0,0.95,0.05);dp.scale.setScalar(1.3);DL.add(dp);
  const dealers=[gangster(0x3a3a44),gangster(0x2a2a2a)];dealers.forEach(d=>DL.add(d));const seller=person({shirt:0x5a4a3a,pants:0x2a2a30,hair:0x1a1410,skin:0xd2a07a});DL.add(seller);
  const mu=new T.Mesh(new T.BoxGeometry(0.16,0.03,0.04),M(0x1a1410));mu.position.set(0,-0.06,0.165);seller.userData.head.add(mu);
  DL.add(new T.HemisphereLight(0xfff0d8,0x403020,1.6));const sun=new T.DirectionalLight(0xffe8c0,2.2);sun.position.set(-4,6,3);DL.add(sun);
  return {sc,c:cam(46),G,box,pnl,ghost,hooks,spot,amb,man,crowd,TR,tb,DL,dealers,seller}},
 upd(o,lt,d,t,p){const k=eio(lt/d);const m=p.mode||'hero';
  o.G.visible=['hero','take','exit','crowd'].includes(m);o.TR.visible=m=='trunk';o.DL.visible=m=='deal';
  if(o.G.visible){o.sc.background.set(0x0a0807);o.sc.fog.color.set(0x0a0807);o.sc.fog.near=9;o.sc.fog.far=32;
   const gone=m=='crowd'||m=='exit';o.box.visible=m=='hero'||m=='take';o.ghost.visible=gone;o.man.visible=m=='take'||m=='exit';o.crowd.forEach(c=>c.visible=m=='crowd');
   o.spot.intensity=m=='crowd'?40:32;o.amb.intensity=m=='crowd'?1.0:0.8;
   const u=o.man.userData;u.aL.rotation.set(0,0,0);u.aR.rotation.set(0,0,0);u.body.rotation.set(0,0,0);
   if(m=='hero'){o.box.position.set(0,2.65,-3.9);o.box.rotation.set(0,0,0);o.c.position.copy(lv([0,2.5,6.5],[0,2.6,2.2],k));o.c.lookAt(0,2.4,-4)}
   if(m=='take'){const a=cl(lt/(d*0.55));o.man.position.set(0.55,0,-3.0);o.man.rotation.y=Math.PI*0.85;
    u.aL.rotation.x=-2.0+a*0.6;u.aR.rotation.x=-2.0+a*0.6;u.aL.rotation.z=0.25;u.aR.rotation.z=-0.25;
    o.box.position.set(lerp(0,0.35,a),lerp(2.65,1.65,a),lerp(-3.9,-3.35,a));o.box.rotation.set(0,lerp(0,0.3,a),0);
    o.c.position.copy(lv([3.4,1.9,-0.6],[2.9,1.8,-1.2],k));o.c.lookAt(0.2,1.9,-3.6)}
   if(m=='exit'){walk(o.man,t*5.5,0.55);const z=lerp(-2.6,2.2,k);o.man.position.set(lerp(0.2,1.2,k),0,z);o.man.rotation.y=0.2;
    u.aR.rotation.x=-0.5;u.aR.rotation.z=-0.15;
    if(!o.cp){o.cp=panel();o.man.add(o.cp)}o.cp.visible=true;o.cp.position.set(-0.5,1.0,0.15);o.cp.rotation.set(0,-0.3,0);
    o.c.position.set(lerp(-1.6,-0.4,k),1.7,z+3.6);o.c.lookAt(o.man.position.x,1.5,z-2.5)}
   else if(o.cp)o.cp.visible=false;
   if(m=='crowd'){o.crowd.forEach((c,i)=>{const r=Math.floor(i/6),q=i%6;c.position.set(-2.6+q*1.05+(r%2)*0.5+(rnd(i)-0.5)*0.3,0,-1.9+r*1.15+rnd(i+3)*0.3);c.rotation.y=Math.PI+(rnd(i+7)-0.5)*0.5;c.userData.head.rotation.y=Math.sin(t*0.8+i)*0.15;c.userData.head.rotation.x=-0.1});
    o.c.position.copy(lv([0,3.6,6.5],[0,3.2,3.0],k));o.c.lookAt(0,2.4,-4)}}
  if(m=='trunk'){o.sc.background.set(0x08070a);o.sc.fog.color.set(0x08070a);o.sc.fog.near=5;o.sc.fog.far=16;const U=o.tb.userData;const a=cl(lt/(d*0.6));
   U.fb.position.set(lerp(0,-0.75,a),lerp(0.18,0.45,a),0);U.fb.rotation.z=lerp(0,1.1,a);U.clothes.position.set(lerp(0,0.95,a),lerp(0.27,0.1,a),lerp(0,0.4,a));U.clothes.visible=a<0.98;
   const an=-0.25+k*0.5;o.c.position.set(Math.sin(an)*1.5,3.4,Math.cos(an)*1.5+0.9);o.c.lookAt(0,0.25,0.15)}
  if(m=='deal'){o.sc.background.set(0xb8a888);o.sc.fog.color.set(0xb8a888);o.sc.fog.near=10;o.sc.fog.far=30;
   o.dealers.forEach((g,i)=>{g.position.set(-0.4+i*0.8,0,-0.9);g.rotation.y=0;const uu=g.userData;uu.body.rotation.x=0.2;uu.head.rotation.x=0.1;uu.aL.rotation.x=uu.aR.rotation.x=-0.5});
   o.seller.position.set(1.4,0,0.6);o.seller.rotation.y=-Math.PI/2-0.3;o.seller.userData.aL.rotation.x=-0.6+Math.sin(t*2)*0.2;
   const an=-0.5+k*0.5;o.c.position.set(Math.sin(an)*4.4+0.5,2.4,Math.cos(an)*4.4);o.c.lookAt(0.3,1.1,-0.2)}}};

// ===== LEDGER (Capone tax case, Chicago 1930-31) =====
function taxman(){const p=person({shirt:0x3a3e48,pants:0x2a2c32,hair:0x3a2a1a,skin:0xd8a880});const h=p.userData.head;
 const gm=M(0x1a1a1a,{metalness:0.6,roughness:0.3});[-1,1].forEach(s=>{const r=new T.Mesh(new T.TorusGeometry(0.045,0.009,6,14),gm);r.position.set(s*0.065,0.02,0.165);h.add(r)});
 const br=new T.Mesh(new T.BoxGeometry(0.04,0.008,0.008),gm);br.position.set(0,0.025,0.17);h.add(br);
 const sh=new T.Mesh(new T.BoxGeometry(0.16,0.3,0.02),M(0xeeeae0));sh.position.set(0,0.56,0.15);p.userData.body.add(sh);
 const tie=new T.Mesh(new T.BoxGeometry(0.045,0.26,0.02),M(0x2a3a6a));tie.position.set(0,0.54,0.162);p.userData.body.add(tie);return p}
function judgeFig(){const p=person({shirt:0x101012,pants:0x101012,hair:0xd8d8d8,skin:0xe0b090});return p}
function ledgerTex(){return tex((c,w,h)=>{c.fillStyle='#2a1a10';c.fillRect(0,0,w,h);
 [[16,w/2-6],[w/2+6,w-16]].forEach(([a,b])=>{const g=c.createLinearGradient(a,0,b,0);g.addColorStop(0,'#efe3c4');g.addColorStop(1,'#e2d2ac');c.fillStyle=g;c.fillRect(a,14,b-a,h-28)});
 c.fillStyle='rgba(0,0,0,0.25)';c.fillRect(w/2-10,14,20,h-28);
 const rows=16,y0=70,rh=(h-100)/rows;
 [[16,w/2-6],[w/2+6,w-16]].forEach(([a,b],pg)=>{c.strokeStyle='rgba(60,90,150,0.45)';c.lineWidth=2;for(let i=0;i<=rows;i++){c.beginPath();c.moveTo(a+10,y0+i*rh);c.lineTo(b-10,y0+i*rh);c.stroke()}
  c.strokeStyle='rgba(170,40,40,0.55)';[a+70,b-150,b-70].forEach(x=>{c.beginPath();c.moveTo(x,40);c.lineTo(x,h-24);c.stroke()});
  c.fillStyle='#2a2440';c.font='italic 26px Georgia';c.textBaseline='middle';
  for(let i=0;i<rows;i++){if(pg==1&&i==9)continue;const s=rnd(i*7+pg*31);c.fillText(String(1+((i*3+pg*11)%28)),a+22,y0+(i+0.5)*rh);
   c.fillText(['net','paid','A','R','J','bank','rent','cash','loan','fees'][Math.floor(s*10)]+' '+['.......','.....','........'][i%3],a+84,y0+(i+0.5)*rh);
   c.textAlign='right';c.fillText((Math.floor(s*9000)+300).toLocaleString('en-US')+'.00',b-78,y0+(i+0.5)*rh);c.textAlign='left'}
  c.fillStyle='#5a2a2a';c.font='bold italic 30px Georgia';c.fillText(pg?'1926':'1925',a+(b-a)/2-30,40)});
 c.fillStyle='#1a1430';c.font='italic bold 33px Georgia';c.textBaseline='middle';c.fillText('Frank paid $17,500 for Al',w/2+86,y0+9.5*rh)},1024,640)}
function moneyStack(){const g=new T.Group();const bt=tex((c,w,h)=>{c.fillStyle='#a8c098';c.fillRect(0,0,w,h);c.strokeStyle='#3a5a30';c.lineWidth=4;c.strokeRect(5,5,w-10,h-10);c.fillStyle='#3a5a30';c.font='bold 40px Georgia';c.textAlign='center';c.textBaseline='middle';c.fillText('100',w*0.18,h/2);c.fillText('100',w*0.82,h/2);c.beginPath();c.ellipse(w/2,h/2,w*0.12,h*0.34,0,0,7);c.fill()},256,110);
 const side=M(0xd8dcc8);const top=new T.MeshStandardMaterial({map:bt,roughness:0.8});
 const b=new T.Mesh(new T.BoxGeometry(0.32,0.09,0.14),[side,side,top,side,side,side]);b.position.y=0.045;g.add(b);
 const band=new T.Mesh(new T.BoxGeometry(0.06,0.092,0.142),M(0xd8b860));band.position.y=0.045;g.add(band);return g}
S.ledger={build(){const sc=new T.Scene();sc.background=new T.Color(0x0a0908);sc.fog=new T.Fog(0x0a0908,8,26);
  // ===== OFFICE (night) =====
  const OF=new T.Group();sc.add(OF);
  const fl=new T.Mesh(new T.PlaneGeometry(30,30),M(0x3a2618,{roughness:0.8}));fl.rotation.x=-Math.PI/2;OF.add(fl);
  const wl=new T.Mesh(new T.PlaneGeometry(30,8),M(0x2e3a30,{roughness:0.95}));wl.position.set(0,4,-3);OF.add(wl);
  const wn=new T.Mesh(new T.PlaneGeometry(2.6,2.4),new T.MeshBasicMaterial({map:tex((c,w,h)=>{c.fillStyle='#0a1228';c.fillRect(0,0,w,h);for(let i=0;i<14;i++){const x=i*w/14,bh=h*(0.3+rnd(i)*0.55);c.fillStyle='#101830';c.fillRect(x,h-bh,w/14-3,bh);for(let j=0;j<20;j++){if(rnd(i*31+j)>0.55){c.fillStyle='#ffc870';c.fillRect(x+4+(j%3)*10,h-bh+8+Math.floor(j/3)*16,5,7)}}}
   c.strokeStyle='#3a2a1a';c.lineWidth=14;c.strokeRect(0,0,w,h);c.beginPath();c.moveTo(w/2,0);c.lineTo(w/2,h);c.moveTo(0,h/2);c.lineTo(w,h/2);c.stroke()},256,256)}));wn.position.set(-2.4,2.6,-2.98);OF.add(wn);
  const desk=new T.Group();OF.add(desk);const wood=M(0x5a3820,{roughness:0.55});
  const dt=new T.Mesh(new T.BoxGeometry(2.4,0.08,1.2),wood);dt.position.y=0.8;desk.add(dt);
  [[-1.05,0],[1.05,0]].forEach(([x])=>{const l=new T.Mesh(new T.BoxGeometry(0.28,0.8,1.1),wood);l.position.set(x,0.4,0);desk.add(l)});
  const book=new T.Mesh(new T.PlaneGeometry(0.9,0.56),new T.MeshStandardMaterial({map:ledgerTex(),roughness:0.85}));book.rotation.x=-Math.PI/2;book.position.set(0,0.845,0.18);desk.add(book);
  const hl=new T.Mesh(new T.PlaneGeometry(0.36,0.032),new T.MeshBasicMaterial({color:0xffe040,transparent:true,opacity:0.0,depthWrite:false}));hl.rotation.x=-Math.PI/2;hl.position.set(0.25,0.848,0.243);desk.add(hl);
  const lamp=new T.Group();lamp.position.set(-0.75,0.84,-0.25);desk.add(lamp);
  const lb=new T.Mesh(new T.CylinderGeometry(0.09,0.11,0.04,12),M(0xb08a40,{metalness:0.8,roughness:0.3}));lamp.add(lb);const ls=new T.Mesh(new T.CylinderGeometry(0.015,0.015,0.4,6),M(0xb08a40,{metalness:0.8}));ls.position.y=0.2;lamp.add(ls);
  const sh=new T.Mesh(new T.CylinderGeometry(0.06,0.2,0.14,14,1,true),M(0x1a6a3a,{emissive:0x0a3a1a,side:T.DoubleSide,roughness:0.3}));sh.position.set(0.1,0.42,0.05);sh.rotation.z=-0.3;lamp.add(sh);
  const bulb=new T.Mesh(new T.SphereGeometry(0.04,8,6),E(0xfff0c0));bulb.position.set(0.12,0.37,0.05);lamp.add(bulb);
  const sp=new T.SpotLight(0xffe0a8,22,6,0.75,0.5,1.4);sp.position.set(-0.6,1.25,-0.15);sp.target.position.set(0.1,0.8,0.2);OF.add(sp,sp.target);
  const piles=[];for(let i=0;i<5;i++){const n=4+Math.floor(rnd(i)*6);const pg=new T.Group();for(let j=0;j<n;j++){const s=new T.Mesh(new T.BoxGeometry(0.34,0.05,0.26),M(j%2?0xe8dcc0:0xd8c8a0));s.position.y=0.025+j*0.052;s.rotation.y=(rnd(i*9+j)-0.5)*0.3;pg.add(s)}pg.position.set([0.75,0.95,-0.35,1.0,0.6][i],0.84,[-0.3,0.25,-0.35,-0.25,-0.35][i]);if(i<2||i==3)desk.add(pg);piles.push(pg)}
  // file boxes / shelves
  const boxM=M(0x8a6a44,{roughness:0.9}),boxL=M(0xe8e0c8);const shelves=new T.Group();OF.add(shelves);
  for(let s=0;s<6;s++){const sx=-5+s*2.0;if(s==2||s==3)continue;for(let r=0;r<5;r++)for(let q=0;q<3;q++){const b=new T.Mesh(new T.BoxGeometry(0.55,0.4,0.5),boxM);b.position.set(sx-0.6+q*0.6,0.2+r*0.44,-2.6);shelves.add(b);const lab=new T.Mesh(new T.PlaneGeometry(0.22,0.1),boxL);lab.position.set(sx-0.6+q*0.6,0.22+r*0.44,-2.34);shelves.add(lab)}}
  for(let i=0;i<14;i++){const b=new T.Mesh(new T.BoxGeometry(0.55,0.4,0.5),boxM);b.position.set(-3.2+rnd(i)*6.5,0.2+(i%3==0?0.4:0),1.2+rnd(i+5)*2.5);b.rotation.y=rnd(i+9);if(Math.abs(b.position.x)>1.4||b.position.z>2.6)OF.add(b)}
  const man=taxman();OF.add(man);
  const chair=new T.Mesh(new T.BoxGeometry(0.5,0.08,0.5),wood);chair.position.set(0,0.45,-0.95);OF.add(chair);const cb=new T.Mesh(new T.BoxGeometry(0.5,0.7,0.06),wood);cb.position.set(0,0.85,-1.2);OF.add(cb);
  OF.add(new T.HemisphereLight(0x8090b0,0x201810,0.9));const face=new T.PointLight(0xffd8a0,4,3,1.5);face.position.set(0.3,1.5,0.4);OF.add(face);const moon=new T.PointLight(0x7090d0,6,10,1.5);moon.position.set(-2.4,2.6,-1.8);OF.add(moon);
  const bulb2=new T.PointLight(0xffc888,3,8,1.6);bulb2.position.set(0,3,1.5);OF.add(bulb2);
  // cash table (same room, side)
  const CS=new T.Group();CS.position.set(4.5,0,1.5);OF.add(CS);const ct=new T.Mesh(new T.BoxGeometry(1.6,0.06,1.0),M(0x3a2414,{roughness:0.5}));ct.position.y=0.78;CS.add(ct);
  [[-0.7,-0.42],[0.7,-0.42],[-0.7,0.42],[0.7,0.42]].forEach(([x,z])=>{const l=new T.Mesh(new T.BoxGeometry(0.06,0.78,0.06),M(0x2a1a10));l.position.set(x,0.39,z);CS.add(l)});
  const stacks=[];for(let i=0;i<22;i++){const s=moneyStack();const lvl=Math.floor(i/11);const q=i%11;s.position.set(-0.6+(q%4)*0.36+(lvl?0.18:0),0.81+lvl*0.09+(q>7?0.09:0),-0.3+Math.floor(q/4)*0.2);s.rotation.y=(rnd(i)-0.5)*0.2;CS.add(s);stacks.push(s)}
  const csl=new T.SpotLight(0xffe8b8,30,5,0.6,0.5,1.4);csl.position.set(4.5,2.6,1.6);csl.target.position.set(4.5,0.8,1.5);OF.add(csl,csl.target);
  // ===== STREET (night, Chicago) =====
  const ST=new T.Group();sc.add(ST);
  const rd=new T.Mesh(new T.PlaneGeometry(60,60),M(0x1a1a1e,{roughness:0.4,metalness:0.3}));rd.rotation.x=-Math.PI/2;ST.add(rd);
  const swk=new T.Mesh(new T.BoxGeometry(30,0.15,3),M(0x4a4a4a));swk.position.set(0,0.075,-3.5);ST.add(swk);
  const fa=new T.Mesh(new T.BoxGeometry(24,14,1),M(0x5a3428,{roughness:0.9}));fa.position.set(0,7,-5.5);ST.add(fa);
  for(let f=0;f<4;f++)for(let i=0;i<9;i++){const lit=rnd(f*9+i)>0.4;const w=new T.Mesh(new T.PlaneGeometry(1.0,1.5),lit?E(0xffc870):M(0x15161c));w.position.set(-10+i*2.5,2.6+f*3,-4.99);ST.add(w)}
  const cn=new T.Mesh(new T.PlaneGeometry(5,0.9),new T.MeshBasicMaterial({map:tex((c,w,h)=>{c.fillStyle='#161210';c.fillRect(0,0,w,h);c.fillStyle='#ffd070';c.font='bold 74px Georgia';c.textAlign='center';c.textBaseline='middle';c.fillText('HOTEL',w/2,h/2+4)},512,96)}));cn.position.set(0,1.6,-4.98);
  const ent=new T.Mesh(new T.PlaneGeometry(2.2,2.6),E(0xe8b060));ent.position.set(0,1.3,-4.985);ST.add(ent);cn.position.set(0,3.2,-4.97);ST.add(cn);
  const pole=new T.Mesh(new T.CylinderGeometry(0.06,0.08,4.2,8),M(0x1a1a1a,{metalness:0.6}));pole.position.set(-4,2.1,-2.4);ST.add(pole);const glb=new T.Mesh(new T.SphereGeometry(0.22,10,8),E(0xfff0c8));glb.position.set(-4,4.3,-2.4);ST.add(glb);
  const pl=new T.PointLight(0xffd8a0,30,12,1.4);pl.position.set(-4,4.1,-2.2);ST.add(pl);const pl2=new T.PointLight(0xffc070,18,8,1.5);pl2.position.set(0,2.2,-3.6);ST.add(pl2);
  ST.add(new T.HemisphereLight(0x4060a0,0x100808,0.9));
  const car=oldCar();car.position.set(1.2,0,-1.0);car.rotation.y=Math.PI/2;ST.add(car);
  const boss=gangster(0x6a6a72);const bg1=gangster(0x2a2a30),bg2=gangster(0x2a2a30);ST.add(boss,bg1,bg2);
  // ===== COURT =====
  const CT=new T.Group();sc.add(CT);
  const cf=new T.Mesh(new T.PlaneGeometry(30,30),M(0x4a3020,{roughness:0.7}));cf.rotation.x=-Math.PI/2;CT.add(cf);
  const cw=new T.Mesh(new T.PlaneGeometry(30,10),M(0xc8b898,{roughness:0.9}));cw.position.set(0,5,-5);CT.add(cw);
  const pnl=M(0x5a3820,{roughness:0.5});const wainsc=new T.Mesh(new T.BoxGeometry(30,1.6,0.1),pnl);wainsc.position.set(0,0.8,-4.9);CT.add(wainsc);
  const bench=new T.Mesh(new T.BoxGeometry(4,1.6,1.2),pnl);bench.position.set(0,0.8,-3.6);CT.add(bench);const bt=new T.Mesh(new T.BoxGeometry(4.3,0.1,1.4),M(0x3a2414));bt.position.set(0,1.65,-3.6);CT.add(bt);
  const seal=new T.Mesh(new T.CircleGeometry(0.7,32),new T.MeshBasicMaterial({map:tex((c,w,h)=>{c.fillStyle='#c8a040';c.beginPath();c.arc(w/2,h/2,w/2-2,0,7);c.fill();c.fillStyle='#2a3a6a';c.beginPath();c.arc(w/2,h/2,w/2-18,0,7);c.fill();c.fillStyle='#e8d090';c.font='bold 30px Georgia';c.textAlign='center';c.textBaseline='middle';c.fillText('UNITED STATES',w/2,h*0.32);c.fillText('DISTRICT COURT',w/2,h*0.68);c.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?16:40;c.lineTo(w/2+Math.cos(a)*r,h/2+Math.sin(a)*r)}c.closePath();c.fill()},256,256)}));seal.position.set(0,3.8,-4.94);CT.add(seal);
  const judge=judgeFig();judge.position.set(0,0.75,-4.0);CT.add(judge);
  const gav=new T.Group();const gh=new T.Mesh(new T.CylinderGeometry(0.06,0.06,0.22,10),M(0x3a2010));gh.rotation.z=Math.PI/2;gav.add(gh);const gs=new T.Mesh(new T.CylinderGeometry(0.015,0.015,0.3,6),M(0x3a2010));gs.position.y=-0.15;gav.add(gs);CT.add(gav);
  const blk=new T.Mesh(new T.CylinderGeometry(0.1,0.1,0.04,12),M(0x2a1808));blk.position.set(0.6,1.72,-3.2);CT.add(blk);
  const dtab=new T.Mesh(new T.BoxGeometry(2.0,0.08,0.9),pnl);dtab.position.set(-1.4,0.78,0.2);CT.add(dtab);const ptab=new T.Mesh(new T.BoxGeometry(2.0,0.08,0.9),pnl);ptab.position.set(1.8,0.78,0.2);CT.add(ptab);
  [[-1.4,0.2],[1.8,0.2]].forEach(([x,z])=>[-0.8,0.8].forEach(dx=>{const l=new T.Mesh(new T.BoxGeometry(0.08,0.78,0.8),pnl);l.position.set(x+dx,0.39,z);CT.add(l)}));
  const defn=gangster(0x6a6a72);defn.position.set(-1.4,0,0.95);defn.rotation.y=Math.PI;CT.add(defn);
  const pros=taxman();pros.position.set(1.4,0,-0.6);pros.rotation.y=-0.4;CT.add(pros);
  const jury=[];const jb=new T.Mesh(new T.BoxGeometry(1.4,1.0,4.2),pnl);jb.position.set(5,0.5,-1);CT.add(jb);
  for(let i=0;i<12;i++){const j=person({shirt:[0x3a3a44,0x4a3a2e,0x2e3a4a,0x5a5a5a][i%4],pants:0x22222a,hair:[0x2a1d14,0x888888,0x111111][i%3]});j.position.set(5.2+(i%2)*0.6,(i%2)*0.35,-2.6+Math.floor(i/2)*0.6);j.rotation.y=-Math.PI/2;sit(j,0);j.userData.aL.rotation.x=j.userData.aR.rotation.x=-0.6;j.userData.body.rotation.x=0.05;CT.add(j);jury.push(j)}
  CT.add(new T.HemisphereLight(0xfff0e0,0x403020,1.4));const cdl=new T.DirectionalLight(0xfff0d8,1.4);cdl.position.set(-4,8,6);CT.add(cdl);
  return {sc,c:cam(46),OF,ST,CT,man,book,hl,stacks,boss,bg1,bg2,car,judge,gav,defn,pros,jury,bulb2,sp}},
 upd(o,lt,d,t,p){const k=eio(lt/d);const m=p.mode||'office';
  const G={office:'OF',stacks:'OF',late:'OF',book:'OF',line:'OF',cash:'OF',boss:'ST',court:'CT',gavel:'CT'}[m];['OF','ST','CT'].forEach(n=>o[n].visible=n==G);
  const bg=G=='CT'?0x2a2018:0x0a0908;o.sc.background.set(bg);o.sc.fog=new T.Fog(bg,G=='ST'?12:8,G=='ST'?40:26);o.c.fov=46;
  if(G=='OF'){const u=o.man.userData;o.hl.material.opacity=0;
   if(m=='stacks'){o.man.position.set(lerp(-3.2,-0.8,k),0,lerp(0.4,0.0,k));o.man.rotation.y=Math.PI/2-0.2;walk(o.man,t*5,0.45);u.aL.rotation.x=u.aR.rotation.x=-1.2;u.aL.rotation.z=0.2;u.aR.rotation.z=-0.2;u.body.rotation.x=0;u.head.rotation.x=0;
    if(!o.carry){o.carry=new T.Mesh(new T.BoxGeometry(0.5,0.36,0.42),M(0x8a6a44,{roughness:0.9}));o.man.add(o.carry)}o.carry.visible=true;o.carry.position.set(0,1.3,0.42);
    o.c.position.copy(lv([-4.5,2.4,4.6],[-2.0,2.2,4.0],k));o.c.lookAt(lerp(-2.8,-0.8,k),1.6,-1.2);return}
   if(o.carry)o.carry.visible=false;
   o.man.position.set(0,0.0,-0.75);o.man.rotation.y=0;sit(o.man,0);u.hip.position.y=0.5;u.lL.rotation.x=u.lR.rotation.x=-1.5;u.body.rotation.x=0.32;u.aL.rotation.x=u.aR.rotation.x=-1.15;u.aL.rotation.z=0.35;u.aR.rotation.z=-0.35;u.head.rotation.x=0.45+Math.sin(t*0.9)*0.04;u.head.rotation.y=0;
   o.bulb2.intensity=m=='late'||m=='office'?1.5:3;
   if(m=='office'){o.c.position.copy(lv([1.7,1.6,3.3],[1.0,1.5,2.3],k));o.c.lookAt(0,1.85,-0.5)}
   if(m=='late'){const an=-0.6+k*0.4;o.c.position.set(Math.sin(an)*2.6,1.45,Math.cos(an)*2.6-0.3);o.c.lookAt(-0.2,1.8,-0.6)}
   o.man.visible=!(m=='book'||m=='line');if(m=='book'||m=='line'){if(m=='line'){o.hl.material.opacity=0.55*cl((lt-0.25)/0.5);o.hl.scale.x=cl((lt-0.25)/0.6)+0.001;o.hl.position.x=0.07+0.18*o.hl.scale.x}
    const z=m=='book'?lerp(1.25,0.95,k):lerp(0.75,0.62,k);const fx=m=='line'?0.25:0.0,fz=m=='line'?0.243:0.18;o.c.position.set(fx,0.85+z*1.3,fz+z*0.55);o.c.lookAt(fx,0.86,fz-0.12)}
   if(m=='cash'){o.c.position.copy(lv([3.0,2.2,3.6],[3.6,1.9,2.8],k));o.c.lookAt(4.5,1.15,1.3);o.stacks.forEach((s,i)=>{s.position.y=s.userData.y0??(s.userData.y0=s.position.y)})}
   return}
  if(G=='ST'){const ap=cl(k*1.2);o.boss.position.set(lerp(0.0,-0.6,ap),0,lerp(0.4,-2.6,ap));o.boss.rotation.y=Math.PI;walk(o.boss,t*4.5,ap<1?0.4:0);
   [o.bg1,o.bg2].forEach((g,i)=>{g.position.set(o.boss.position.x+(i?0.9:-0.9),0,o.boss.position.z+0.6);g.rotation.y=Math.PI;walk(g,t*4.5+i,ap<1?0.4:0)});
   o.c.position.copy(lv([-3.4,1.6,6.6],[-2.4,1.7,5.0],k));o.c.lookAt(-0.3,2.6,-2.6);return}
  if(G=='CT'){const u=o.judge.userData;sit(o.judge,0);u.hip.position.y=0.25;u.body.rotation.x=0.1;u.aL.rotation.x=-1.0;u.aR.rotation.x=-1.0;
   sit(o.defn,0);o.defn.userData.hip.position.y=0.5;o.defn.userData.aL.rotation.x=o.defn.userData.aR.rotation.x=-1.1;o.defn.userData.body.rotation.x=0.1;o.defn.position.set(-1.4,0,0.95);
   walk(o.pros,0,0);o.pros.userData.aR.rotation.x=-0.9+Math.sin(t*2.2)*0.25;
   const hit=m=='gavel'?Math.max(0,Math.sin(cl((lt-0.3)/0.5)*Math.PI)):0;const hp=new T.Vector3(0.55,1.95+hit*0.0,-3.25);o.gav.position.set(0.55,1.86+0.3*(1-hit),-3.25);o.gav.rotation.set(0,0,-0.4+(m=='gavel'?(1-hit)*0.0:0));
   if(m=='gavel'){const sw=lt<0.3?0:lt<0.55?(lt-0.3)/0.25:1;o.gav.position.y=lerp(2.25,1.78,eio(sw));o.gav.rotation.z=lerp(-0.9,0,eio(sw));
    o.c.position.copy(lv([1.2,2.1,-1.9],[0.9,2.05,-2.4],k));o.c.lookAt(0.35,1.95,-3.4)}
   else{o.c.position.copy(lv([-1.9,2.3,3.4],[-1.4,2.2,2.5],k));o.c.lookAt(-0.3,1.75,-3.0)}}}};

// ---------- Hatton Garden 2015 ----------
function oldGuy(i){const p=person({shirt:[0x2a2e36,0x3a3228,0x26303a][i%3],pants:[0x2a2a30,0x3a3a44,0x24242a][i%3],hair:[0xd8d8d8,0xbdbdbd,0xeeeeee][i%3],skin:[0xe6b89a,0xdcae88,0xe0b090][i%3]});const u=p.userData;
 const vm=new T.MeshStandardMaterial({color:0xd6f032,emissive:0x3a4a00,roughness:0.6,flatShading:true});const v=new T.Mesh(new T.CapsuleGeometry(0.228,0.3,4,8),vm);v.position.y=0.47;v.scale.set(1,1,0.76);u.body.add(v);
 const sm=new T.MeshStandardMaterial({color:0xe8e8e8,emissive:0x707070,metalness:0.6,roughness:0.2});[0.36,0.54].forEach(y=>{const s=new T.Mesh(new T.CylinderGeometry(0.232,0.232,0.045,14),sm);s.position.y=y;s.scale.set(1,1,0.78);u.body.add(s)});
 if(i%3==1){const c=new T.Mesh(new T.CylinderGeometry(0.17,0.185,0.09,14),M(0x4a4236));c.position.set(0,0.13,-0.01);c.rotation.x=-0.12;u.head.add(c);const b=new T.Mesh(new T.BoxGeometry(0.26,0.025,0.12),M(0x4a4236));b.position.set(0,0.1,0.16);u.head.add(b)}
 if(i%3==2){const g=new T.Mesh(new T.TorusGeometry(0.035,0.008,6,12),E(0x222222));[-1,1].forEach(s=>{const q=g.clone();q.position.set(s*0.06,0.02,0.168);u.head.add(q)})}
 return p}
function whiteCar(){const g=new T.Group();const wm=M(0xf2f2ee,{roughness:0.25,metalness:0.35}),bk=M(0x0c0c0e,{roughness:0.2,metalness:0.5});
 const lo=new T.Mesh(new T.BoxGeometry(4.7,0.62,1.86),wm);lo.position.y=0.62;g.add(lo);
 const hood=new T.Mesh(new T.BoxGeometry(1.3,0.12,1.8),wm);hood.position.set(1.65,0.98,0);hood.rotation.z=-0.08;g.add(hood);
 const trunk=new T.Mesh(new T.BoxGeometry(0.9,0.12,1.8),wm);trunk.position.set(-1.9,0.98,0);g.add(trunk);
 const roof=new T.Mesh(new T.BoxGeometry(2.1,0.08,1.6),bk);roof.position.set(-0.25,1.5,0);g.add(roof);
 [[0.85,0.7],[-1.35,0.7],[0.85,-0.7],[-1.35,-0.7],[-0.25,0.7],[-0.25,-0.7]].forEach(([x,z],i)=>{const pl=new T.Mesh(new T.BoxGeometry(i<4?0.1:0.07,0.55,0.07),i<4?wm:bk);pl.position.set(x,1.22,z);pl.rotation.z=i<4?(x>0?-0.45:0.4):0;g.add(pl)});
 const wg=new T.MeshStandardMaterial({color:0x10141a,metalness:0.9,roughness:0.08,transparent:true,opacity:0.45});
 const ws=new T.Mesh(new T.PlaneGeometry(0.62,1.55),wg);ws.position.set(1.08,1.22,0);ws.rotation.set(0,Math.PI/2,0);ws.rotateX(-0.5);g.add(ws);
 [[0.92],[-0.92]].forEach(([z])=>{const w=new T.Mesh(new T.PlaneGeometry(2.2,0.46),wg);w.position.set(-0.25,1.2,z);if(z<0)w.rotation.y=Math.PI;g.add(w)});
 const wl=M(0x111111,{roughness:0.8}),al=M(0x1a1a1c,{metalness:0.8,roughness:0.3});
 [[1.45,0.92],[-1.5,0.92],[1.45,-0.92],[-1.5,-0.92]].forEach(([x,z])=>{const t=new T.Mesh(new T.CylinderGeometry(0.36,0.36,0.26,18),wl);t.rotation.x=Math.PI/2;t.position.set(x,0.36,z);g.add(t);const a=new T.Mesh(new T.CylinderGeometry(0.22,0.22,0.27,10),al);a.rotation.x=Math.PI/2;a.position.set(x,0.36,z);g.add(a)});
 [-0.6,0.6].forEach(z=>{const h=new T.Mesh(new T.BoxGeometry(0.05,0.12,0.38),new T.MeshBasicMaterial({color:0xfff6dc}));h.position.set(2.36,0.78,z);g.add(h);const r=new T.Mesh(new T.BoxGeometry(0.05,0.12,0.4),new T.MeshBasicMaterial({color:0xc01010}));r.position.set(-2.36,0.8,z);g.add(r)});
 const plT=tex((c,w,h)=>{c.fillStyle='#f2d21a';c.fillRect(0,0,w,h);c.fillStyle='#1a1a1a';for(let i=0;i<7;i++)c.fillRect(20+i*32+(i>3?14:0),18,20,h-36)},256,64);
 const pl=new T.Mesh(new T.PlaneGeometry(0.52,0.13),new T.MeshBasicMaterial({map:plT}));pl.position.set(-2.37,0.62,0);pl.rotation.y=-Math.PI/2;g.add(pl);g.userData.plate=pl;
 const grl=new T.Mesh(new T.BoxGeometry(0.04,0.2,0.7),bk);grl.position.set(2.36,0.66,0);g.add(grl);return g}
S.hatton={build(){const sc=new T.Scene();sc.background=new T.Color(0x0a1020);sc.fog=new T.Fog(0x0a1020,10,46);
 // ===== street =====
 const ST=new T.Group();sc.add(ST);
 const road=new T.Mesh(new T.PlaneGeometry(80,30),M(0x1e2024,{roughness:0.6,metalness:0.1}));road.rotation.x=-Math.PI/2;road.position.z=8;ST.add(road);
 const pave=new T.Mesh(new T.BoxGeometry(80,0.15,3.2),M(0x4a4a4c));pave.position.set(0,0.075,-1.6);ST.add(pave);
 for(let i=0;i<16;i++){const l=new T.Mesh(new T.PlaneGeometry(1.6,0.12),E(0xd8c020));l.rotation.x=-Math.PI/2;l.position.set(-30+i*4,0.01,0.25);ST.add(l)}
 const stone=M(0x6e665a,{roughness:0.9});const fac=new T.Mesh(new T.BoxGeometry(26,16,1),stone);fac.position.set(0,8,-3.7);ST.add(fac);
 const wins=[];for(let r=0;r<5;r++)for(let c=0;c<10;c++){if(r==0&&c>=4&&c<=5)continue;const on=rnd(r*10+c)<0.35;const w=new T.Mesh(new T.PlaneGeometry(1.4,1.6),new T.MeshBasicMaterial({color:on?0xffd890:0x141a24}));w.position.set(-11.25+c*2.5,1.9+r*2.9,-3.19);ST.add(w);wins.push(w)}
 const dfr=new T.Mesh(new T.BoxGeometry(2.4,3.4,0.3),M(0x2a2622));dfr.position.set(0,1.85,-3.15);ST.add(dfr);
 const door=new T.Mesh(new T.BoxGeometry(1.5,2.8,0.1),M(0x0e0f10,{roughness:0.4,metalness:0.3}));door.position.set(0,1.55,-2.98);ST.add(door);
 const nT=tex((c,w,h)=>{c.fillStyle='#0e0f10';c.fillRect(0,0,w,h);c.fillStyle='#c8a050';c.font='bold 70px Georgia';c.textAlign='center';c.textBaseline='middle';c.fillText('88 - 90',w/2,h/2)},256,96);
 const num=new T.Mesh(new T.PlaneGeometry(1.4,0.52),new T.MeshBasicMaterial({map:nT}));num.position.set(0,3.75,-3.18);ST.add(num);
 const lampM=M(0x1a1a1a,{metalness:0.6});const lamps=[];[-7,6].forEach(x=>{const p=new T.Mesh(new T.CylinderGeometry(0.07,0.09,4.6,8),lampM);p.position.set(x,2.3,-0.4);ST.add(p);const hd=new T.Mesh(new T.SphereGeometry(0.22,10,8),new T.MeshBasicMaterial({color:0xffe2a8}));hd.position.set(x,4.65,-0.4);ST.add(hd);const pl=new T.PointLight(0xffc880,14,12,1.4);pl.position.set(x,4.4,-0.2);ST.add(pl);lamps.push(pl)});
 ST.add(new T.HemisphereLight(0x5a70a8,0x141414,0.8));const mn=new T.DirectionalLight(0xa8b8e8,0.7);mn.position.set(-10,16,10);ST.add(mn);
 const car=whiteCar();car.position.set(4.2,0,0.95);ST.add(car);const ck=new T.PointLight(0xfff4e0,16,9,1.3);ck.position.set(3.4,3.2,4.2);ST.add(ck);
 const men=[0,1,2].map(i=>{const q=oldGuy(i);ST.add(q);return q});
 const bagM=M(0x22242a,{roughness:0.7});const mbags=men.map(q=>{const b=new T.Mesh(new T.BoxGeometry(0.5,0.32,0.22),bagM);b.position.set(0,-0.72,0.02);q.userData.aR.add(b);return b});
 const frame=new T.Group();const fm=new T.MeshBasicMaterial({color:0xff2a2a});[[0,0.75,5.4,0.06],[0,-0.75,5.4,0.06],[2.7,0,0.06,1.56],[-2.7,0,0.06,1.56]].forEach(([x,y,w,h])=>{const b=new T.Mesh(new T.PlaneGeometry(w,h),fm);b.position.set(x,y,0);frame.add(b)});ST.add(frame);
 const sigM=new T.MeshBasicMaterial({color:0xff3030,transparent:true,opacity:0.6,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide});const rings=[0,1,2].map(()=>{const r=new T.Mesh(new T.TorusGeometry(0.5,0.03,6,40),sigM.clone());ST.add(r);return r});
 const led=new T.Mesh(new T.SphereGeometry(0.06,8,6),new T.MeshBasicMaterial({color:0xff2020}));ST.add(led);const ledL=new T.PointLight(0xff2020,0,3,1.5);ST.add(ledL);
 const sitters=[oldGuy(0),oldGuy(2)];sitters.forEach(q=>ST.add(q));
 // ===== concrete wall + drill =====
 const DW=new T.Group();sc.add(DW);
 const fl=new T.Mesh(new T.PlaneGeometry(14,12),M(0x3a3834,{roughness:1}));fl.rotation.x=-Math.PI/2;DW.add(fl);
 const cT=tex((c,w,h)=>{c.fillStyle='#8a8780';c.fillRect(0,0,w,h);for(let i=0;i<1400;i++){const v=110+rnd(i)*60|0;c.fillStyle=`rgba(${v},${v-4},${v-10},0.55)`;c.fillRect(rnd(i+3)*w,rnd(i+7)*h,2+rnd(i+9)*4,2+rnd(i+11)*4)}},256,256);
 const wall=new T.Mesh(new T.BoxGeometry(8,5,0.6),new T.MeshStandardMaterial({map:cT,roughness:0.95}));wall.position.set(0,2.5,-1);DW.add(wall);
 const holes=[-0.42,0,0.42].map((x,i)=>{const h=new T.Mesh(new T.CircleGeometry(0.34,28),E(0x030303));h.position.set(x,0.75,-0.69);DW.add(h);const rim=new T.Mesh(new T.RingGeometry(0.34,0.38,28),M(0x5a5650));rim.position.set(x,0.75,-0.688);DW.add(rim);return {h,rim}});
 const rig=new T.Group();DW.add(rig);const red=M(0xc81e1e,{roughness:0.45,metalness:0.2}),gm=M(0x2a2a2e,{metalness:0.6,roughness:0.4}),st2=M(0xb8bcc2,{metalness:0.9,roughness:0.25});
 const base=new T.Mesh(new T.BoxGeometry(0.7,0.08,0.9),gm);base.position.set(0,0.04,0.6);rig.add(base);
 const col=new T.Mesh(new T.BoxGeometry(0.1,1.3,0.1),st2);col.position.set(0,0.69,0.95);rig.add(col);
 const mot=new T.Group();rig.add(mot);const mb=new T.Mesh(new T.BoxGeometry(0.42,0.42,0.6),red);mot.add(mb);const hdl=new T.Mesh(new T.CylinderGeometry(0.03,0.03,0.7,8),gm);hdl.rotation.z=Math.PI/2;hdl.position.set(0,0.05,0.35);mot.add(hdl);
 const bit=new T.Group();mot.add(bit);const bc=new T.Mesh(new T.CylinderGeometry(0.3,0.3,0.7,24,1,true),new T.MeshStandardMaterial({color:0x9aa0a6,metalness:0.9,roughness:0.3,side:T.DoubleSide}));bc.rotation.x=Math.PI/2;bc.position.z=-0.55;bit.add(bc);
 for(let i=0;i<8;i++){const s=new T.Mesh(new T.BoxGeometry(0.06,0.06,0.04),M(0x444444,{metalness:0.8}));const a=i/8*Math.PI*2;s.position.set(Math.cos(a)*0.3,Math.sin(a)*0.3,-0.9);bit.add(s)}
 const dust=new T.InstancedMesh(new T.SphereGeometry(0.03,5,4),new T.MeshStandardMaterial({color:0xcfc8b8,roughness:1}),120);DW.add(dust);
 const dwk=oldGuy(1);DW.add(dwk);
 DW.add(new T.HemisphereLight(0x8090a8,0x1a1814,1.0));const wl=new T.SpotLight(0xfff0d0,30,12,0.6,0.5,1.2);wl.position.set(-1.8,3.6,2.6);wl.target.position.set(0,0.8,-0.7);DW.add(wl,wl.target);
 return {sc,c:cam(46),ST,DW,car,men,mbags,frame,rings,led,ledL,sitters,wins,holes,mot,bit,dust,dwk,dm:new T.Object3D()}},
 upd(o,lt,d,t,p){const k=eio(lt/d);const m=p.mode||'street';const st=m!='drill';o.ST.visible=st;o.DW.visible=!st;
  if(!st){o.sc.background.set(0x0a0908);o.sc.fog=new T.Fog(0x0a0908,6,24);
   const hx=[-0.42,0,0.42];const prog=p.done?1:cl(lt/d*1.1);const cur=Math.min(2,Math.floor(prog*3));
   o.holes.forEach((h,i)=>{const s=i<cur?1:i==cur?cl((prog*3-i)*1.2):0;h.h.scale.setScalar(Math.max(0.001,s));h.rim.visible=s>0.05});
   const bx=hx[cur];o.mot.position.set(bx,0.75,lerp(0.35,0.2,(prog*3)%1));o.bit.rotation.z=t*40;
   const on=!p.done;for(let i=0;i<120;i++){const q=(t*1.3+rnd(i))%1;const a=rnd(i+5)*6.28;o.dm.position.set(bx+Math.cos(a)*(0.35+q*0.6),0.75+Math.sin(a)*0.3*(1-q)-q*q*0.7,-0.62+q*(0.4+rnd(i+9)*0.8));o.dm.scale.setScalar(on?(1-q)*1.2:0.001);o.dm.updateMatrix();o.dust.setMatrixAt(i,o.dm.matrix)}o.dust.instanceMatrix.needsUpdate=true;
   const u=o.dwk;u.position.set(bx+1.1,0,0.55);u.rotation.y=-Math.PI/2-0.3;kneel(u,t*3);u.userData.aL.rotation.x=-1.5;u.userData.aR.rotation.x=-1.5;
   o.c.position.copy(lv([-2.6,1.3,3.0],[-1.9,1.15,2.3],k));o.c.lookAt(0.0,1.45,-0.7);return}
  o.sc.background.set(0x0a1020);o.sc.fog=new T.Fog(0x0a1020,10,46);
  const cctv=m=='car'||m=='cctv';o.frame.visible=m=='car';o.rings.forEach(r=>r.visible=m=='bug');o.led.visible=m=='bug'&&Math.sin(t*10)>-0.2;o.ledL.intensity=m=='bug'?4:0;
  o.sitters.forEach(q=>q.visible=m=='bug');o.men.forEach(q=>q.visible=m=='street'||m=='cctv');
  if(m=='street'||m=='cctv'){o.men.forEach((q,i)=>{const x=lerp(-3.2,-0.6,k)-i*1.25+(m=='cctv'?2:0);q.position.set(x,0.15,-1.2-(i%2)*0.45);q.rotation.y=Math.PI/2;walk(q,t*5.5+i*1.7,0.45);q.userData.aR.rotation.x=0.05})}
  if(m=='street'){o.c.position.copy(lv([-6.8,1.7,5.6],[-5.0,1.6,4.6],k));o.c.lookAt(lerp(-3.4,-1.8,k),2.6,-1)}
  else if(m=='cctv'){o.c.position.set(-7+Math.sin(t*0.3)*0.05,6.2,5.5);o.c.lookAt(0.5,0.2,-0.6)}
  else if(m=='car'){const c=o.car;o.frame.position.set(c.position.x,0.85,c.position.z+1.05);o.frame.scale.setScalar(1+0.04*Math.sin(t*8));o.frame.children.forEach(b=>b.material.opacity=1);
   o.c.position.copy(lv([-2.0,3.6,13.5],[0.2,3.2,12.0],k));o.c.lookAt(4.2,2.6,0.9)}
  else{const c=o.car;o.sitters.forEach((q,i)=>{q.position.set(c.position.x+0.15-i*0.15,0.05,c.position.z+(i?-0.42:0.42));q.rotation.y=Math.PI/2;sit(q,0);q.userData.aL.rotation.x=q.userData.aR.rotation.x=-1.1;q.userData.head.rotation.y=Math.sin(t*2+i*2)*0.4;q.userData.body.rotation.x=0.05});
   o.led.position.set(c.position.x+0.75,1.0,c.position.z);o.ledL.position.copy(o.led.position);
   o.rings.forEach((r,i)=>{const q=(t*0.7+i/3)%1;r.position.set(c.position.x-0.1,1.6+q*1.2,c.position.z);r.rotation.x=Math.PI/2;r.scale.setScalar(0.6+q*2.2);r.material.opacity=0.7*(1-q)});
   o.c.position.copy(lv([1.4,1.5,6.4],[2.4,1.45,5.2],k));o.c.lookAt(4.0,2.5,0.9)}}};

// ---------- Zhong popcorn tin 2021 ----------
function tinTex(){return tex((c,w,h)=>{for(let i=0;i<16;i++){c.fillStyle=i%2?'#f4efe4':'#c81e24';c.fillRect(i*w/16,0,w/16+1,h)}
 c.fillStyle='#1a2a6a';c.fillRect(0,h*0.36,w,h*0.3);c.fillStyle='#ffd23a';c.font='bold 54px Arial';c.textAlign='center';c.textBaseline='middle';
 [0.1667,0.5,0.8333].forEach(x=>c.fillText('POPCORN',w*x,h*0.515));c.fillStyle='#e8c060';c.fillRect(0,0,w,10);c.fillRect(0,h-10,w,10)},1024,256)}
function boardTex(){return tex((c,w,h)=>{c.fillStyle='#0f6a3a';c.fillRect(0,0,w,h);c.strokeStyle='#c8a040';c.lineWidth=2;
 for(let i=0;i<14;i++){c.beginPath();c.moveTo(rnd(i)*w,0);c.lineTo(rnd(i)*w,h*0.4+rnd(i+3)*h*0.3);c.lineTo(rnd(i+7)*w,h);c.stroke()}
 c.fillStyle='#1a1a1a';c.fillRect(w*0.35,h*0.3,w*0.28,h*0.4);c.fillStyle='#d8d8d8';c.fillRect(w*0.05,h*0.08,w*0.2,h*0.25);
 for(let i=0;i<20;i++){c.fillStyle='#e0c060';c.fillRect(w*0.05+i*w*0.045,h*0.86,w*0.025,h*0.08)}},256,160)}
function screenRows(c,w,h,n){c.fillStyle='#05080c';c.fillRect(0,0,w,h);c.fillStyle='#1a2a3a';c.fillRect(0,0,w,46);c.fillStyle='#9fc8ff';c.font='bold 26px monospace';c.textBaseline='middle';c.fillText('ACCOUNT > WITHDRAW',16,23);
 const rows=Math.min(n,14),st=Math.max(0,n-14);for(let i=0;i<rows;i++){const y=66+i*31;c.fillStyle='#3cff8a';c.font='22px monospace';c.fillText('WITHDRAW  500 BTC',16,y);c.fillStyle='#ffd23a';c.fillText('OK',320,y);c.fillStyle='#6a7a8a';c.fillText('#'+(st+i+1),400,y)}
 c.fillStyle=n%2?'#ff3a3a':'#c81e24';c.fillRect(w*0.62,h-62,w*0.34,46);c.fillStyle='#fff';c.font='bold 24px monospace';c.textAlign='center';c.fillText('WITHDRAW',w*0.79,h-39);c.textAlign='left'}
S.popcorn={build(){const sc=new T.Scene();sc.background=new T.Color(0x0c0b0a);sc.fog=new T.Fog(0x0c0b0a,6,20);
  // ===== CLOSET =====
  const CL=new T.Group();sc.add(CL);
  const fl=new T.Mesh(new T.PlaneGeometry(10,10),M(0x6a6458,{roughness:0.6}));fl.rotation.x=-Math.PI/2;CL.add(fl);
  const bw=new T.Mesh(new T.PlaneGeometry(10,6),M(0x4a5248,{roughness:0.95}));bw.position.set(0,3,-1.0);CL.add(bw);
  [-1,1].forEach(s=>{const sw=new T.Mesh(new T.BoxGeometry(0.08,3.2,1.2),M(0x8a8478));sw.position.set(s*1.05,1.6,-0.45);CL.add(sw);const jb=new T.Mesh(new T.BoxGeometry(0.16,3.3,0.12),M(0x9a948a));jb.position.set(s*1.12,1.65,0.18);CL.add(jb)});
  const shM=M(0x9a958c,{roughness:0.5});[0.45,1.05,1.7,2.35].forEach(y=>{const s=new T.Mesh(new T.BoxGeometry(2.02,0.05,0.8),shM);s.position.set(0,y,-0.6);CL.add(s)});
  const bcol=[0x5a7aa8,0xc8b89a,0x8a4a4a,0x4a6a5a,0xd8d0c0,0x6a5a8a,0x9aa8b8];
  const blank=(x,y,z,i,n)=>{for(let j=0;j<n;j++){const b=new T.Mesh(new T.BoxGeometry(0.62,0.11,0.5),M(bcol[(i+j)%7],{roughness:1}));b.position.set(x+(rnd(i*7+j)-0.5)*0.05,y+0.06+j*0.115,z);b.rotation.y=(rnd(i*3+j)-0.5)*0.12;CL.add(b)}};
  blank(-0.6,1.075,-0.6,0,4);blank(0.65,1.075,-0.6,2,3);blank(-0.55,1.725,-0.6,3,5);blank(0.15,1.725,-0.6,1,4);blank(0.7,1.725,-0.6,5,3);blank(-0.5,0.475,-0.6,4,3);blank(0.6,0.475,-0.6,6,4);blank(-0.4,2.375,-0.6,2,3);blank(0.5,2.375,-0.6,0,2);
  const tin=new T.Group();tin.position.set(0.02,1.075,-0.45);CL.add(tin);
  const tb=new T.Mesh(new T.CylinderGeometry(0.2,0.2,0.36,28,1,true),new T.MeshStandardMaterial({map:tinTex(),metalness:0.45,roughness:0.35,side:T.DoubleSide}));tb.position.y=0.18;tb.rotation.y=-0.55;tin.add(tb);
  const tbot=new T.Mesh(new T.CircleGeometry(0.2,28),M(0x3a3a3a));tbot.rotation.x=-Math.PI/2;tbot.position.y=0.005;tin.add(tbot);
  const fab=new T.Mesh(new T.SphereGeometry(0.19,14,10),M(0x6a8ab0,{roughness:1}));fab.scale.set(1,0.38,1);fab.position.y=0.33;tin.add(fab);
  const lid=new T.Group();const ld=new T.Mesh(new T.CylinderGeometry(0.212,0.212,0.05,28),M(0xc81e24,{metalness:0.5,roughness:0.3}));lid.add(ld);const lr=new T.Mesh(new T.TorusGeometry(0.205,0.012,6,28),M(0xe8c060,{metalness:0.8,roughness:0.3}));lr.rotation.x=Math.PI/2;lr.position.y=0.026;lid.add(lr);lid.position.y=0.385;tin.add(lid);
  const brd=new T.Group();const bp=new T.Mesh(new T.BoxGeometry(0.17,0.012,0.11),new T.MeshStandardMaterial({map:boardTex(),roughness:0.5}));brd.add(bp);
  const chip=new T.Mesh(new T.BoxGeometry(0.04,0.012,0.04),M(0x1a1a1a));chip.position.set(0.0,0.012,0);brd.add(chip);
  const leds=[];[[-0.06,0.03,0x3cff8a],[-0.045,0.03,0xff3a3a],[0.06,-0.035,0x3cc8ff]].forEach(([x,z,col])=>{const l=new T.Mesh(new T.SphereGeometry(0.008,6,4),E(col));l.position.set(x,0.012,z);brd.add(l);leds.push(l)});
  brd.position.y=0.3;brd.scale.setScalar(1.7);brd.visible=false;tin.add(brd);const glow=new T.PointLight(0x3cff8a,0,0.9,1.6);glow.position.set(0,0.5,0.05);tin.add(glow);
  CL.add(new T.HemisphereLight(0xfff4e0,0x302820,0.35));const bulb=new T.PointLight(0xffe2b0,3,6,1.5);bulb.position.set(0,2.9,0.6);CL.add(bulb);
  const fl1=new T.SpotLight(0xf0f4ff,0,5,0.32,0.5,1.3);fl1.position.set(0.9,1.9,1.6);fl1.target.position.copy(tin.position).add(V(0,0.25,0));CL.add(fl1,fl1.target);
  // ===== FLOOR SAFE =====
  const FS=new T.Group();sc.add(FS);
  const tl=tex((c,w,h)=>{for(let i=0;i<8;i++)for(let j=0;j<8;j++){c.fillStyle=(i+j)%2?'#8a8274':'#7a7366';c.fillRect(i*w/8,j*h/8,w/8,h/8)}c.strokeStyle='#8a8478';c.lineWidth=3;for(let i=0;i<=8;i++){c.beginPath();c.moveTo(i*w/8,0);c.lineTo(i*w/8,h);c.moveTo(0,i*h/8);c.lineTo(w,i*h/8);c.stroke()}},512,512);
  tl.wrapS=tl.wrapT=T.RepeatWrapping;tl.repeat.set(3,3);
  const fm=new T.MeshStandardMaterial({map:tl,roughness:0.6});[[0,-2.23,8,3.54],[0,2.23,8,3.54],[-2.23,0,3.54,0.92],[2.23,0,3.54,0.92]].forEach(([x,z,w,h])=>{const ff=new T.Mesh(new T.PlaneGeometry(w,h),fm);ff.rotation.x=-Math.PI/2;ff.position.set(x,0,z);FS.add(ff)});[[0,-0.46,0.92,0],[0,0.46,0.92,0],[-0.46,0,0.92,1],[0.46,0,0.92,1]].forEach(([x,z,w,r])=>{const wl=new T.Mesh(new T.PlaneGeometry(w,0.3),M(0x2a2622,{side:T.DoubleSide}));wl.position.set(x,-0.15,z);wl.rotation.y=r?Math.PI/2:0;FS.add(wl)});
  
  const sf=new T.Mesh(new T.BoxGeometry(0.76,0.06,0.76),M(0x3a3e44,{metalness:0.7,roughness:0.35}));sf.position.y=-0.06;FS.add(sf);
  const dial=new T.Mesh(new T.CylinderGeometry(0.13,0.13,0.04,24),M(0xb8b8b8,{metalness:0.9,roughness:0.2}));dial.position.set(-0.12,-0.02,0.05);FS.add(dial);
  const knob=new T.Mesh(new T.BoxGeometry(0.03,0.03,0.1),M(0x222222));knob.position.set(-0.12,0.01,0.05);FS.add(knob);
  const hdl=new T.Mesh(new T.BoxGeometry(0.2,0.04,0.04),M(0xc8c8c8,{metalness:0.9,roughness:0.2}));hdl.position.set(0.2,-0.01,0.05);FS.add(hdl);
  const hatch=new T.Group();hatch.position.set(0,0.0,-0.46);FS.add(hatch);const hp=new T.Mesh(new T.BoxGeometry(0.92,0.04,0.92),new T.MeshStandardMaterial({map:tl.clone(),roughness:0.6}));hp.material.map.repeat.set(0.36,0.36);hp.position.set(0,0.02,0.46);hatch.add(hp);
  const coins=[];for(let i=0;i<10;i++){const cn=new T.Mesh(new T.CylinderGeometry(0.06,0.06,0.012,18),M(0xe8b830,{metalness:0.95,roughness:0.15,emissive:0x3a2800}));cn.position.set(0.1+(rnd(i)-0.5)*0.4,-0.025+(i%3)*0.012,-0.22+(rnd(i+4)-0.5)*0.2);cn.rotation.set((rnd(i+1)-0.5)*0.3,rnd(i+2)*3,0);FS.add(cn);coins.push(cn)}
  FS.add(new T.HemisphereLight(0xfff4e0,0x302820,0.3));const fsl=new T.SpotLight(0xf0f4ff,22,6,0.4,0.5,1.3);fsl.position.set(0.8,2.6,1.4);fsl.target.position.set(0,0,0);FS.add(fsl,fsl.target);
  // ===== CLICK (2012 screen) =====
  const CK=new T.Group();sc.add(CK);
  const cf=new T.Mesh(new T.PlaneGeometry(12,12),M(0x2a2420,{roughness:0.8}));cf.rotation.x=-Math.PI/2;CK.add(cf);
  const cw=new T.Mesh(new T.PlaneGeometry(12,6),M(0x1a1e26,{roughness:0.95}));cw.position.set(0,3,-1.6);CK.add(cw);
  const dk=new T.Mesh(new T.BoxGeometry(1.8,0.06,0.8),M(0x3a2a1e,{roughness:0.5}));dk.position.set(0,0.76,-0.8);CK.add(dk);
  [-0.8,0.8].forEach(x=>{const l=new T.Mesh(new T.BoxGeometry(0.06,0.76,0.7),M(0x2a2018));l.position.set(x,0.38,-0.8);CK.add(l)});
  const scv=document.createElement('canvas');scv.width=512;scv.height=520;const stx=new T.CanvasTexture(scv);stx.colorSpace=T.SRGBColorSpace;
  const mon=new T.Mesh(new T.BoxGeometry(0.9,0.62,0.04),M(0x111111));mon.position.set(0,1.18,-1.02);CK.add(mon);
  const scr=new T.Mesh(new T.PlaneGeometry(0.84,0.56),new T.MeshBasicMaterial({map:stx}));scr.position.set(0,1.18,-0.998);CK.add(scr);
  const ms=new T.Mesh(new T.BoxGeometry(0.05,0.3,0.05),M(0x111111));ms.position.set(0,0.92,-1.04);CK.add(ms);
  const kb=new T.Mesh(new T.BoxGeometry(0.5,0.02,0.16),M(0x1a1a1a));kb.position.set(-0.05,0.8,-0.6);CK.add(kb);
  const mouse=new T.Mesh(new T.SphereGeometry(0.035,8,6),M(0x222222));mouse.scale.set(1,0.5,1.4);mouse.position.set(0.38,0.8,-0.58);CK.add(mouse);
  const hk=person({shirt:0x2a2e3a,pants:0x22242a,hair:0x111111,skin:0xe0b890});hk.position.set(0.05,0,-0.05);hk.rotation.y=Math.PI;CK.add(hk);
  const hood=new T.Mesh(new T.SphereGeometry(0.21,12,8,0,Math.PI*2,0,Math.PI*0.62),M(0x2a2e3a));hood.position.set(0,0.03,-0.02);hood.rotation.x=-0.35;hk.userData.head.add(hood);
  const sg=new T.PointLight(0x7ab8ff,6,3,1.5);sg.position.set(0,1.2,-0.7);CK.add(sg);CK.add(new T.HemisphereLight(0x405070,0x100c08,0.6));
  const rim=new T.PointLight(0x6080c0,4,5,1.5);rim.position.set(-1.4,2.2,1.0);CK.add(rim);
  return {sc,c:cam(46),CL,FS,CK,tin,lid,brd,fab,leds,glow,fl1,bulb,hatch,coins,dial,scv,stx,hk,mouse,lastN:-1}},
 upd(o,lt,d,t,p){const k=eio(lt/d);const m=p.mode||'tin';
  const G={tin:'CL',closet:'CL',safe:'FS',click:'CK'}[m];['CL','FS','CK'].forEach(n=>o[n].visible=n==G);o.c.fov=46;
  if(G=='CL'){const op=m=='tin'?cl((lt-0.35)/0.8):(p.open?1:0);const e=eio(op);
   o.lid.position.set(lerp(0,0.42,e),lerp(0.385,0.03,e)+0.25*Math.sin(e*Math.PI),lerp(0,0.05,e));o.lid.rotation.set(0,0,lerp(0,-0.25,e));
   const bu=cl((lt-0.9)/0.6);o.brd.visible=op>0.6;o.brd.position.y=lerp(0.3,0.55,eio(bu));o.brd.rotation.set(lerp(0,-0.9,eio(bu)),0.2,0);o.fab.position.y=0.33;o.fab.scale.set(1,0.38,1);
   o.leds.forEach((l,i)=>l.visible=Math.sin(t*(6+i*3)+i)>-0.2);o.glow.intensity=o.brd.visible?1.1*eio(bu):0;
   o.fl1.intensity=m=='tin'?18:6;o.bulb.intensity=m=='tin'?1.2:3;
   if(m=='tin'){o.c.position.copy(lv([0.6,1.85,2.1],[0.3,1.75,1.3],k));o.c.lookAt(0.08,1.75,-0.45)}
   else{o.c.position.copy(lv([0.0,1.95,3.6],[0.0,1.9,2.9],k));o.c.lookAt(0,2.05,-0.6)}
   return}
  if(G=='FS'){const op=eio(cl((lt-0.2)/0.9));o.hatch.rotation.x=-op*1.75;o.dial.rotation.y=t*0.8;o.coins.forEach((c,i)=>c.material.emissiveIntensity=0.6+0.4*Math.sin(t*4+i));
   o.c.position.copy(lv([0.25,2.0,1.55],[0.12,1.6,1.1],k));o.c.lookAt(0,0.25,-0.25);return}
  if(G=='CK'){const n=Math.floor(cl((lt-0.15)/1.6)*28);if(n!=o.lastN){screenRows(o.scv.getContext('2d'),512,520,n);o.stx.needsUpdate=true;o.lastN=n}
   const u=o.hk.userData;sit(o.hk,0);u.hip.position.y=0.5;u.lL.rotation.x=u.lR.rotation.x=-1.5;u.body.rotation.x=0.2;u.aL.rotation.x=-1.25;u.aR.rotation.x=-1.25+(Math.sin(t*18)>0?0.06:0);u.aL.rotation.z=0.25;u.aR.rotation.z=-0.2;u.head.rotation.x=0.05;
   o.c.position.copy(lv([1.25,1.7,1.4],[1.0,1.6,0.9],k));o.c.lookAt(-0.05,1.45,-1.0)}}};

// ---- winston (Harry Winston 2008: store, disguised robbers, handbag print, cemented drain) ----
function disguised(i){const cols=[[0x7a1f3a,0x2a1a22],[0x1f2f5a,0x1a1a22],[0x3a3a3a,0x1a1418]][i%3];const hairC=[0xd8b060,0x1a1210,0x6a3a1a][i%3];
 const p=person({shirt:cols[0],pants:0xd8b8a0,hair:hairC,skin:0xd9a27e});const u=p.userData;
 const sk=new T.Mesh(new T.ConeGeometry(0.34,0.55,12,1,true),M(cols[1],{side:T.DoubleSide}));sk.position.y=-0.18;u.hip.add(sk);
 const lh=new T.Mesh(new T.SphereGeometry(0.2,12,10,0,Math.PI*2,0,Math.PI*0.7),M(hairC,{roughness:0.5}));lh.scale.set(1.05,1.5,1.0);lh.position.set(0,-0.04,-0.05);u.head.add(lh);
 const bag=new T.Mesh(new T.BoxGeometry(0.22,0.18,0.08),M(0x111111,{roughness:0.4}));bag.position.set(0,-0.68,0.02);u.aR.add(bag);
 return p}
function suitMan(){const p=person({shirt:0x1a1c22,pants:0x16181c,hair:0x141010});const tie=new T.Mesh(new T.BoxGeometry(0.05,0.3,0.02),M(0x8a1a1a));tie.position.set(0,0.52,0.155);p.userData.body.add(tie);return p}
function plateTex(txt){return tex((c,w,h)=>{c.fillStyle='#14110c';c.fillRect(0,0,w,h);c.fillStyle='#e8cf8a';c.font='bold 64px serif';c.textAlign='center';c.textBaseline='middle';c.fillText(txt,w/2,h/2+4);c.strokeStyle='#b89a50';c.lineWidth=4;c.strokeRect(8,8,w-16,h-16)},1024,128)}
function ring(){const g=new T.Group();const b=new T.Mesh(new T.TorusGeometry(0.05,0.012,8,20),M(0xe8c060,{metalness:0.9,roughness:0.2}));g.add(b);const s=gem(0.028,0xe8f6ff);s.position.y=0.065;g.add(s);return g}
S.winston={build(){const sc=new T.Scene();sc.background=new T.Color(0x0c1220);sc.fog=new T.Fog(0x0c1220,12,48);
  // ===== STREET / STORE =====
  const ST=new T.Group();sc.add(ST);
  const gr=new T.Mesh(new T.PlaneGeometry(60,40),M(0x24262c,{roughness:0.35,metalness:0.3}));gr.rotation.x=-Math.PI/2;ST.add(gr);
  const sw=new T.Mesh(new T.BoxGeometry(30,0.12,4),M(0x6a6660,{roughness:0.7}));sw.position.set(0,0.06,-0.2);ST.add(sw);
  const fac=new T.Mesh(new T.BoxGeometry(16,10,0.6),M(0x8a8272,{roughness:0.9}));fac.position.set(0,5,-2.5);ST.add(fac);
  [-1,1].forEach(s=>{const wn=new T.Mesh(new T.PlaneGeometry(3.2,2.6),E(0xffd89a));wn.position.set(s*3.2,1.75,-2.18);ST.add(wn);
   const fr=new T.Mesh(new T.BoxGeometry(3.5,2.9,0.1),M(0x1a1612,{metalness:0.6,roughness:0.3}));fr.position.set(s*3.2,1.75,-2.24);ST.add(fr);
   for(let i=0;i<5;i++){const g=gem(0.1,0xffffff);g.position.set(s*3.2+(i-2)*0.55,1.4+0.35*(i%2),-2.0);ST.add(g)}
   for(let j=0;j<3;j++){const uw=new T.Mesh(new T.PlaneGeometry(1.4,1.8),E(0x3a3020));uw.position.set(s*(2+j*2.2),6.2,-2.18);ST.add(uw)}});
  const door=new T.Mesh(new T.PlaneGeometry(1.5,2.6),M(0x10141a,{metalness:0.6,roughness:0.15}));door.position.set(0,1.42,-2.18);ST.add(door);
  const df=new T.Mesh(new T.BoxGeometry(1.75,2.85,0.08),M(0xc8a050,{metalness:0.9,roughness:0.25}));df.position.set(0,1.42,-2.24);ST.add(df);
  const pl=new T.Mesh(new T.PlaneGeometry(5.2,0.65),new T.MeshBasicMaterial({map:plateTex('JOAILLERIE')}));pl.position.set(0,3.55,-2.17);ST.add(pl);
  const lg=new T.BufferGeometry();const lp=[];for(let i=0;i<60;i++){lp.push(-7.5+i*0.25,3.15+0.12*Math.sin(i*0.9),-2.1)}
  const trees=[-5.5,5.5,-12,12];trees.forEach((x,ti)=>{const tr=new T.Mesh(new T.CylinderGeometry(0.12,0.18,4,6),M(0x2a2018));tr.position.set(x,2,1.4);ST.add(tr);for(let i=0;i<70;i++){const a=rnd(i+ti*99)*6.28,r=0.3+rnd(i*3+ti)*1.3,y=3+rnd(i*7+ti)*2.6;lp.push(x+Math.cos(a)*r,y,1.4+Math.sin(a)*r)}});
  lg.setAttribute('position',new T.Float32BufferAttribute(lp,3));const xl=new T.Points(lg,new T.PointsMaterial({color:0xfff0b0,size:0.09}));ST.add(xl);
  ST.add(new T.HemisphereLight(0x8090c0,0x201810,0.9));const sl=new T.PointLight(0xffd090,18,12,1.4);sl.position.set(0,3,1.5);ST.add(sl);
  const crew=[disguised(0),disguised(1),disguised(2),suitMan()];crew.forEach(c=>ST.add(c));
  // ===== INSIDE =====
  const IN=new T.Group();sc.add(IN);
  const fl=new T.Mesh(new T.PlaneGeometry(14,14),M(0xd8d0c0,{roughness:0.25,metalness:0.1}));fl.rotation.x=-Math.PI/2;IN.add(fl);
  const bw=new T.Mesh(new T.PlaneGeometry(14,6),M(0x5a4a38,{roughness:0.9}));bw.position.set(0,3,-2.4);IN.add(bw);
  const gems=[];
  [-2.2,0,2.2].forEach((x,ci)=>{const base=new T.Mesh(new T.BoxGeometry(1.8,0.9,0.8),M(0x2a1c14,{roughness:0.4}));base.position.set(x,0.45,-0.9);IN.add(base);
   const vel=new T.Mesh(new T.BoxGeometry(1.7,0.02,0.7),M(0x101830,{roughness:1}));vel.position.set(x,0.91,-0.9);IN.add(vel);
   const gl=new T.Mesh(new T.BoxGeometry(1.8,0.4,0.8),new T.MeshStandardMaterial({color:0xcfe8ff,transparent:true,opacity:0.12,roughness:0.05,metalness:0.2}));gl.position.set(x,1.12,-0.9);IN.add(gl);
   for(let i=0;i<6;i++){const r=ring();r.position.set(x-0.6+i*0.24,0.97,-0.9+(i%2?0.15:-0.12));r.rotation.y=rnd(i+ci*7)*3;IN.add(r);gems.push(r.children[1])}
   const lt=new T.SpotLight(0xfff4e0,14,4,0.5,0.5,1.2);lt.position.set(x,2.8,-0.6);lt.target.position.set(x,0.9,-0.9);IN.add(lt,lt.target)});
  IN.add(new T.HemisphereLight(0xfff0dc,0x403020,1.3));
  const crew2=[disguised(0),disguised(1),disguised(2)];crew2.forEach((c,i)=>{c.position.set(-2.2+i*2.2,0,0.15);c.rotation.y=Math.PI;IN.add(c)});
  // ===== HANDBAG =====
  const HB=new T.Group();sc.add(HB);
  const hf=new T.Mesh(new T.PlaneGeometry(8,8),M(0x2a2622,{roughness:0.5}));hf.rotation.x=-Math.PI/2;HB.add(hf);
  const bG=new T.Group();bG.rotation.y=-0.35;HB.add(bG);const bag=new T.Mesh(new T.BoxGeometry(0.62,0.42,0.24),M(0xa84068,{roughness:0.45}));bag.position.set(0,0.21,0);bG.add(bag);
  const hd=new T.Mesh(new T.TorusGeometry(0.18,0.025,8,20,Math.PI),M(0x5a1a30));hd.position.set(0,0.42,0);bG.add(hd);
  const fp=new T.Mesh(new T.PlaneGeometry(0.26,0.26),new T.MeshBasicMaterial({map:fprintTex(3),transparent:true,opacity:0,depthWrite:false}));fp.position.set(0.06,0.22,0.125);bG.add(fp);
  HB.add(new T.HemisphereLight(0x6070a0,0x100c08,0.9));const uv=new T.SpotLight(0x6a5cff,0,5,0.35,0.5,1.2);uv.position.set(1.2,1.6,1.4);uv.target.position.set(0,0.2,0);HB.add(uv,uv.target);
  // ===== DRAIN (night, ringleader's yard) =====
  const DR=new T.Group();sc.add(DR);
  const ct=tex((c,w,h)=>{c.fillStyle='#3e3c38';c.fillRect(0,0,w,h);for(let i=0;i<900;i++){c.fillStyle=`rgba(${20+rnd(i)*60|0},${20+rnd(i+1)*55|0},${20+rnd(i+2)*50|0},0.5)`;c.fillRect(rnd(i+3)*w,rnd(i+4)*h,3,3)}c.strokeStyle='#26241f';c.lineWidth=3;for(let i=1;i<4;i++){c.beginPath();c.moveTo(i*w/4,0);c.lineTo(i*w/4,h);c.moveTo(0,i*h/4);c.lineTo(w,i*h/4);c.stroke()}},512,512);
  const dg=new T.Mesh(new T.PlaneGeometry(6,6),new T.MeshStandardMaterial({map:ct,roughness:0.9}));dg.rotation.x=-Math.PI/2;DR.add(dg);
  const hw=new T.Mesh(new T.PlaneGeometry(8,5),M(0x6a6258,{roughness:0.95}));hw.position.set(0,2.5,-1.2);DR.add(hw);
  const pipe=new T.Mesh(new T.CylinderGeometry(0.07,0.07,3.2,10),M(0x4a4e52,{metalness:0.5,roughness:0.4}));pipe.position.set(0.35,1.6,-1.08);DR.add(pipe);
  const elb=new T.Mesh(new T.CylinderGeometry(0.075,0.075,0.5,10),M(0x4a4e52,{metalness:0.5,roughness:0.4}));elb.rotation.x=Math.PI/2;elb.position.set(0.35,0.05,-0.85);DR.add(elb);
  const hole=new T.Mesh(new T.PlaneGeometry(0.7,0.7),E(0x050403));hole.rotation.x=-Math.PI/2;hole.position.set(0.35,0.004,-0.35);DR.add(hole);
  const slab=new T.Group();slab.position.set(0.35,0,-0.7);DR.add(slab);
  const sm=new T.Mesh(new T.BoxGeometry(0.76,0.05,0.76),M(0x9a968c,{roughness:0.8}));sm.position.set(0,0.025,0.35);slab.add(sm);
  const bot=new T.Group();bot.position.set(0.35,-0.2,-0.35);DR.add(bot);
  const bb=new T.Mesh(new T.CylinderGeometry(0.07,0.08,0.3,16),M(0xf2f0ea,{roughness:0.3}));bb.position.y=0.15;bot.add(bb);
  const bc=new T.Mesh(new T.CylinderGeometry(0.035,0.04,0.06,12),M(0x2a6ab0,{roughness:0.3}));bc.position.y=0.33;bot.add(bc);
  const sparks=[];for(let i=0;i<9;i++){const g=gem(0.03,0xffffff);g.position.set(0.35+(rnd(i)-0.5)*0.5,0.03,-0.35+(rnd(i+5)-0.5)*0.5);g.visible=false;DR.add(g);sparks.push(g)}
  const bglow=new T.PointLight(0xcfe8ff,0,1.5,1.6);bglow.position.set(0.35,0.4,-0.3);DR.add(bglow);
  DR.add(new T.HemisphereLight(0x5070a0,0x0a0806,1.1));const porch=new T.PointLight(0xffc880,6,5,1.4);porch.position.set(-0.8,2.4,-0.6);DR.add(porch);const fl2=new T.SpotLight(0xf4f8ff,14,8,0.22,0.45,1.2);fl2.position.set(-1.2,2.2,2.2);DR.add(fl2,fl2.target);
  // ===== BOTTLE close-up =====
  const BT=new T.Group();sc.add(BT);
  const cloth=new T.Mesh(new T.PlaneGeometry(4,4),M(0x0e1420,{roughness:1}));cloth.rotation.x=-Math.PI/2;BT.add(cloth);
  const b2=new T.Group();BT.add(b2);const b2b=new T.Mesh(new T.CylinderGeometry(0.07,0.08,0.3,16),M(0xf2f0ea,{roughness:0.3}));b2b.rotation.z=Math.PI/2;b2b.position.set(-0.2,0.08,0);b2.add(b2b);const b2c=new T.Mesh(new T.CylinderGeometry(0.035,0.04,0.06,12),M(0x2a6ab0));b2c.rotation.z=Math.PI/2;b2c.position.set(-0.03,0.08,0);b2.add(b2c);
  const bg=[];for(let i=0;i<14;i++){const g=i%3==0?ring():gem(0.03+rnd(i)*0.02,0xeaf6ff);g.position.set(0.05+rnd(i+1)*0.45,0.03,(rnd(i+2)-0.5)*0.35);g.rotation.y=rnd(i)*3;BT.add(g);bg.push(g)}
  const big=gem(0.07,0xf8fcff);big.position.set(0.2,0.08,0.02);BT.add(big);
  BT.add(new T.HemisphereLight(0x8090b0,0x0a0806,0.5));const bs=new T.SpotLight(0xffffff,24,4,0.4,0.5,1.2);bs.position.set(0.6,1.6,0.9);bs.target.position.set(0.15,0,0);BT.add(bs,bs.target);
  return {sc,c:cam(46),ST,IN,HB,DR,BT,crew,crew2,gems,fp,uv,slab,bot,sparks,bglow,fl2,bg,big}},
 upd(o,lt,d,t,p){const k=eio(lt/d);const m=p.mode||'store';
  const G={store:'ST',walk:'ST',inside:'IN',bag:'HB',drain:'DR',open:'DR',bottle:'BT'}[m];['ST','IN','HB','DR','BT'].forEach(n=>o[n].visible=n==G);o.c.fov=46;
  if(G=='ST'){o.crew.forEach((c,i)=>{const sx=[0.6,-0.4,1.4,-1.2][i];if(m=='walk'){const z=lerp(5.5,0.9,cl(lt/(d+0.6)))+i*0.35;c.position.set(sx*0.6+lerp(3.5,0,cl(lt/(d+0.6)))*0.6,0,z);c.rotation.y=Math.PI+0.1;walk(c,t*7+i)}else{c.position.set(sx*0.9,0,1.1+i*0.3);c.rotation.y=Math.PI;walk(c,0,0)}});
   if(m=='walk'){o.c.position.copy(lv([5.5,2.2,12],[4,2,10],k));o.c.lookAt(0,2.4,-1)}else{o.c.position.copy(lv([0,1.5,9.5],[0,1.4,7.5],k));o.c.lookAt(0,2.6,-2)}return}
  if(G=='IN'){o.gems.forEach((g,i)=>{g.material.emissiveIntensity=1+Math.sin(t*6+i)});o.crew2.forEach((c,i)=>{walk(c,0,0);const u=c.userData;u.aL.rotation.x=-1.0+Math.sin(t*5+i)*0.25;u.aR.rotation.x=-0.9+Math.cos(t*5+i)*0.25});
   o.c.position.copy(lv([-5.2,2.4,3.4],[-4.0,2.1,2.6],k));o.c.lookAt(-0.3,0.9,-0.6);return}
  if(G=='HB'){const on=cl((lt-0.25)/0.7);o.uv.intensity=10*on;o.fp.material.opacity=on;o.c.position.copy(lv([1.5,1.25,2.1],[1.0,0.9,1.5],k));o.c.lookAt(0.05,0.35,0);return}
  if(G=='DR'){const op=m=='open'?eio(cl((lt-0.25)/0.9)):0;o.slab.position.x=0.35+op*0.95;o.slab.position.y=op*0.06;o.slab.rotation.z=op*0.12;const rise=m=='open'?eio(cl((lt-0.7)/0.8)):0;o.bot.position.y=lerp(-0.4,0.02,rise);
   o.sparks.forEach((g,i)=>{g.visible=rise>0.3;g.material.emissiveIntensity=1+Math.sin(t*9+i)*1.5});o.bglow.intensity=rise*2.5;
   const sw=m=='drain'?Math.sin(lt*1.6)*0.9*(1-k):0;o.fl2.target.position.set(0.35+sw,0,-0.35+sw*0.3);
   if(m=='drain'){o.c.position.copy(lv([0.9,1.5,2.9],[0.6,1.2,2.0],k));o.c.lookAt(0.35,0.75,-0.6)}else{o.c.position.copy(lv([0.7,1.5,1.5],[0.55,1.25,1.1],k));o.c.lookAt(0.35,0.1,-0.45)}return}
  if(G=='BT'){o.bg.forEach((g,i)=>{const s=g.material||g.children[1].material;s.emissiveIntensity=1+Math.sin(t*7+i)*1.5});o.big.rotation.y=t*0.8;
   o.c.position.copy(lv([0.9,0.75,0.9],[0.6,0.5,0.55],k));o.c.lookAt(0.15,0.04,0)}}};

// ===== pickles (World Cup trophy found by a dog, London 1966) =====
function dogModel(){const g=new T.Group();const blk=M(0x18181a),wht=M(0xf2efe8),pink=M(0xc06070);
 const body=new T.Mesh(new T.SphereGeometry(0.24,14,10),blk);body.scale.set(0.8,0.78,1.7);body.position.set(0,0.52,0);g.add(body);
 const chest=new T.Mesh(new T.SphereGeometry(0.2,12,10),wht);chest.position.set(0,0.5,0.34);chest.scale.set(0.7,0.8,0.55);g.add(chest);
 const neck=new T.Mesh(new T.CylinderGeometry(0.11,0.15,0.3,10),blk);neck.position.set(0,0.72,0.38);neck.rotation.x=0.6;g.add(neck);
 const head=new T.Group();head.position.set(0,0.86,0.48);g.add(head);
 const hd=new T.Mesh(new T.SphereGeometry(0.13,14,10),blk);hd.scale.set(1,0.95,1.05);head.add(hd);
 const blaze=new T.Mesh(new T.BoxGeometry(0.05,0.1,0.02),wht);blaze.position.set(0,0.04,0.125);head.add(blaze);
 const snout=new T.Mesh(new T.CylinderGeometry(0.045,0.07,0.2,10),wht);snout.rotation.x=Math.PI/2;snout.position.set(0,-0.04,0.17);head.add(snout);
 const nose=new T.Mesh(new T.SphereGeometry(0.03,8,6),M(0x0a0a0a,{roughness:0.3}));nose.position.set(0,-0.03,0.275);head.add(nose);
 const tongue=new T.Mesh(new T.BoxGeometry(0.04,0.01,0.06),pink);tongue.position.set(0,-0.09,0.22);head.add(tongue);
 [-1,1].forEach(s=>{const e=new T.Mesh(new T.ConeGeometry(0.045,0.11,4),blk);e.position.set(s*0.08,0.12,-0.01);e.rotation.set(-0.2,0,-s*0.45);head.add(e);
  const ey=new T.Mesh(new T.SphereGeometry(0.022,8,6),M(0x3a2410,{roughness:0.2}));ey.position.set(s*0.055,0.03,0.11);head.add(ey)});
 const col=new T.Mesh(new T.TorusGeometry(0.12,0.018,6,14),M(0xb02020));col.position.set(0,0.7,0.4);col.rotation.x=0.9;g.add(col);
 const legs=[];[[-0.1,0.28],[0.1,0.28],[-0.1,-0.3],[0.1,-0.3]].forEach(([x,z])=>{const p=new T.Group();p.position.set(x,0.48,z);const l=new T.Mesh(new T.CylinderGeometry(0.05,0.045,0.3,6),blk);l.position.y=-0.15;p.add(l);
  const lo=new T.Mesh(new T.CylinderGeometry(0.042,0.042,0.16,6),wht);lo.position.y=-0.36;p.add(lo);const pw=new T.Mesh(new T.SphereGeometry(0.05,6,4),wht);pw.position.set(0,-0.46,0.02);pw.scale.y=0.6;p.add(pw);g.add(p);legs.push(p)});
 const tail=[];let par=g;for(let i=0;i<7;i++){const s=new T.Group();s.position.set(0,i?0.08:0.58,i?0:-0.38);par.add(s);const m=new T.Mesh(new T.CylinderGeometry(0.05-i*0.003,0.055-i*0.003,0.09,6),i>4?wht:blk);m.position.y=0.04;s.add(m);tail.push(s);par=s}
 g.userData={head,legs,tail,body};return g}
function dogAnim(dg,t,sp,sniff){const u=dg.userData;u.tail.forEach((s,i)=>{s.rotation.x=i==0?-2.2:0.12;s.rotation.z=Math.sin(t*(sp?8:5)-i*0.4)*0.3});
 u.legs.forEach((l,i)=>l.rotation.x=sp?Math.sin(t*sp+(i==0||i==3?0:Math.PI))*0.55:0);
 if(sniff){u.head.position.set(0,0.55+Math.sin(t*14)*0.015,0.6);u.head.rotation.x=0.55+Math.sin(t*16)*0.06;u.head.rotation.y=Math.sin(t*3)*0.2}
 else{u.head.position.set(0,0.86,0.48);u.head.rotation.x=0;u.head.rotation.y=Math.sin(t*1.1)*0.2}}
function trophyModel(){const g=new T.Group();const gold=new T.MeshStandardMaterial({color:0xe8b830,metalness:0.95,roughness:0.22,flatShading:true,emissive:0x3a2600});
 const base=new T.Mesh(new T.CylinderGeometry(0.16,0.18,0.16,8),new T.MeshStandardMaterial({color:0x1d3a8a,metalness:0.3,roughness:0.3,flatShading:true}));base.position.y=0.08;g.add(base);
 const plate=new T.Mesh(new T.CylinderGeometry(0.165,0.165,0.03,8),gold);plate.position.y=0.17;g.add(plate);
 const fig=new T.Mesh(new T.CylinderGeometry(0.05,0.1,0.32,8),gold);fig.position.y=0.34;g.add(fig);
 const hd=new T.Mesh(new T.SphereGeometry(0.04,10,8),gold);hd.position.set(0,0.52,0.02);g.add(hd);
 [-1,1].forEach(s=>{const w=new T.Mesh(new T.BoxGeometry(0.03,0.36,0.14),gold);w.position.set(s*0.1,0.52,-0.02);w.rotation.z=-s*0.32;g.add(w)});
 const cup=new T.Mesh(new T.CylinderGeometry(0.15,0.06,0.16,8,1,true),new T.MeshStandardMaterial({color:0xe8b830,metalness:0.95,roughness:0.22,flatShading:true,emissive:0x3a2600,side:T.DoubleSide}));cup.position.y=0.66;g.add(cup);
 const rim=new T.Mesh(new T.TorusGeometry(0.15,0.012,6,8),gold);rim.rotation.x=Math.PI/2;rim.position.y=0.74;g.add(rim);return g}
function paperTex(){return tex((c,w,h)=>{c.fillStyle='#d9d3c2';c.fillRect(0,0,w,h);c.fillStyle='#222';c.font='bold 34px Georgia';c.textAlign='center';c.fillText('DAILY NEWS',w/2,40);c.fillRect(20,52,w-40,3);
 c.font='bold 22px Georgia';c.fillText('MARCH 1966',w/2,78);for(let col=0;col<4;col++)for(let y=96;y<h-10;y+=9){c.fillStyle=rnd(col*91+y)>0.12?'#6a665c':'#d9d3c2';c.fillRect(20+col*(w-40)/4+4,y,(w-40)/4-12-rnd(y+col)*18,4)}},256,256)}
function hedge(len){const g=new T.Group();const lm=[M(0x2f5a2a),M(0x3a6a30),M(0x264a22)];for(let i=0;i<len*7;i++){const b=new T.Mesh(new T.IcosahedronGeometry(0.32+rnd(i)*0.2,0),lm[i%3]);b.position.set(-len/2+rnd(i+3)*len,0.25+rnd(i+7)*0.9,(rnd(i+11)-0.5)*0.5);g.add(b)}return g}
function semi(col){const g=new T.Group();const w=new T.Mesh(new T.BoxGeometry(7,5,5),M(col));w.position.y=2.5;g.add(w);
 const rf=new T.Mesh(new T.ConeGeometry(5.1,2.6,4),M(0x5a3a30));rf.rotation.y=Math.PI/4;rf.scale.set(1,1,0.72);rf.position.y=6.3;g.add(rf);
 const tb=M(0xf0ece0),bm=M(0x2a2420);[[-1.8,3.6],[1.8,3.6],[-1.8,1.4]].forEach(([x,y])=>{const f=new T.Mesh(new T.BoxGeometry(1.6,1.3,0.1),tb);f.position.set(x,y,2.52);g.add(f);const gl=new T.Mesh(new T.PlaneGeometry(1.3,1.0),M(0x34404c,{roughness:0.2,metalness:0.5}));gl.position.set(x,y,2.58);g.add(gl)});
 const dr=new T.Mesh(new T.BoxGeometry(1.0,2.0,0.1),M(0x2a4a7a));dr.position.set(1.8,1.0,2.52);g.add(dr);
 for(let i=0;i<4;i++){const b=new T.Mesh(new T.BoxGeometry(0.1,1.6,0.06),bm);b.position.set(-2.6+i*0.55,4.2,2.53);g.add(b)}return g}
S.pickles={build(){const sc=new T.Scene();sc.background=new T.Color(0x9cc2e6);sc.fog=new T.Fog(0x9cc2e6,18,70);
  // ===== STREET =====
  const ST=new T.Group();sc.add(ST);
  const gr=new T.Mesh(new T.PlaneGeometry(90,90),M(0x4f7a3a));gr.rotation.x=-Math.PI/2;ST.add(gr);
  const road=new T.Mesh(new T.PlaneGeometry(60,6),M(0x44464a,{roughness:0.8}));road.rotation.x=-Math.PI/2;road.position.set(0,0.01,4.5);ST.add(road);
  const pav=new T.Mesh(new T.BoxGeometry(60,0.1,2.2),M(0xa8a49a));pav.position.set(0,0.05,0.6);ST.add(pav);
  for(let i=0;i<10;i++){const ln=new T.Mesh(new T.PlaneGeometry(1.6,0.12),E(0xf0f0f0));ln.rotation.x=-Math.PI/2;ln.position.set(-20+i*4.5,0.02,4.5);ST.add(ln)}
  const hg=hedge(9);hg.position.set(-1.0,0,-0.75);ST.add(hg);const hg2=hedge(9);hg2.position.set(-12.5,0,-0.75);ST.add(hg2);const hg3=hedge(9);hg3.position.set(10.5,0,-0.75);ST.add(hg3);
  const gate=new T.Mesh(new T.BoxGeometry(1.6,1.0,0.08),M(0xe8e4da));gate.position.set(4.7,0.5,-0.75);ST.add(gate);
  [[-6,0xd8c0a0],[5,0xc8b8a0],[-17,0xd0b898]].forEach(([x,c])=>{const h=semi(c);h.position.set(x,0,-7.5);ST.add(h)});
  [[-9,-3],[8,-3.5],[16,-4]].forEach(([x,z],i)=>{const tr=new T.Group();const tk=new T.Mesh(new T.CylinderGeometry(0.2,0.28,3,7),M(0x5a4530));tk.position.y=1.5;tr.add(tk);const cr=new T.Mesh(new T.IcosahedronGeometry(1.8,1),M(0x3d6a32));cr.position.y=3.8;tr.add(cr);tr.position.set(x,0,z);ST.add(tr)});
  const car=oldCar(0x7a1a1a);car.position.set(9,0,3.4);car.rotation.y=Math.PI/2;ST.add(car);
  const parcel=new T.Group();const pm=new T.MeshStandardMaterial({map:paperTex(),roughness:0.95});const pbx=new T.Mesh(new T.BoxGeometry(0.5,0.3,0.36),pm);pbx.position.y=0.15;parcel.add(pbx);
  [0,1].forEach(i=>{const s=new T.Mesh(new T.BoxGeometry(i?0.52:0.02,0.31,i?0.02:0.38),M(0x8a6a40));s.position.y=0.15;parcel.add(s)});parcel.position.set(0.35,0.1,-0.3);parcel.rotation.y=0.3;ST.add(parcel);
  const dog=dogModel();ST.add(dog);const man=person({shirt:0x3a3f4a,pants:0x2a2a30,hair:0x2a1d14,skin:0xe0b090});ST.add(man);
  const lead=new T.Line(new T.BufferGeometry().setFromPoints([V(0,0,0),V(0,0,0)]),new T.LineBasicMaterial({color:0x3a2010}));ST.add(lead);
  ST.add(new T.HemisphereLight(0xdfeeff,0x4a5a30,1.5));const sun=new T.DirectionalLight(0xfff0d0,2.6);sun.position.set(8,14,10);ST.add(sun);
  // ===== UNWRAP close-up =====
  const UW=new T.Group();sc.add(UW);
  const ug=new T.Mesh(new T.PlaneGeometry(12,12),M(0x4a6a34));ug.rotation.x=-Math.PI/2;UW.add(ug);const uh=hedge(5);uh.position.set(0,0,-1.1);UW.add(uh);
  const flaps=[];const ptx=paperTex();[0,1,2,3].forEach(i=>{const pv=new T.Group();const a=i*Math.PI/2;pv.position.set(Math.sin(a)*0.25,0.01,Math.cos(a)*0.25);pv.rotation.y=a;
   const f=new T.Mesh(new T.PlaneGeometry(0.5,0.5),new T.MeshStandardMaterial({map:ptx,side:T.DoubleSide,roughness:0.95}));f.geometry.translate(0,0.25,0);pv.add(f);UW.add(pv);flaps.push(pv)});
  const pfl=new T.Mesh(new T.PlaneGeometry(0.5,0.5),new T.MeshStandardMaterial({map:ptx,roughness:0.95}));pfl.rotation.x=-Math.PI/2;pfl.position.y=0.005;UW.add(pfl);
  const tro=trophyModel();tro.scale.setScalar(0.85);UW.add(tro);
  const glow=new T.PointLight(0xffd070,0,3,1.5);glow.position.set(0,0.6,0.4);UW.add(glow);
  UW.add(new T.HemisphereLight(0xdfeeff,0x3a4a20,1.4));const us=new T.DirectionalLight(0xfff0d0,2.4);us.position.set(3,6,4);UW.add(us);
  // ===== HALL (stamp exhibition) =====
  const HL=new T.Group();sc.add(HL);
  const hf=new T.Mesh(new T.PlaneGeometry(30,30),M(0x6a4a34,{roughness:0.7}));hf.rotation.x=-Math.PI/2;HL.add(hf);
  const hw=new T.Mesh(new T.PlaneGeometry(30,8),M(0xd8d0bc));hw.position.set(0,4,-4);HL.add(hw);
  const stT=tex((c,w,h)=>{c.fillStyle='#2a3a5a';c.fillRect(0,0,w,h);for(let i=0;i<6;i++)for(let j=0;j<4;j++){const x=14+i*40,y=14+j*46;c.fillStyle='#f4f0e4';c.fillRect(x,y,32,38);c.fillStyle=['#c03030','#3060a0','#3a8a4a','#c08a20'][(i+j)%4];c.fillRect(x+4,y+4,24,26)}},256,200);
  [-5.5,-2.2,2.2,5.5].forEach(x=>{const b=new T.Mesh(new T.BoxGeometry(2.8,2.2,0.12),new T.MeshStandardMaterial({map:stT,roughness:0.7}));b.position.set(x,2.0,-3.6);HL.add(b);
   [-1.2,1.2].forEach(dx=>{const l=new T.Mesh(new T.CylinderGeometry(0.04,0.04,1.0,6),M(0x333333));l.position.set(x+dx,0.5,-3.6);HL.add(l)})});
  const ped=new T.Mesh(new T.BoxGeometry(0.9,1.1,0.9),M(0x3a2a20));ped.position.set(0,0.55,-0.4);HL.add(ped);
  const glass=new T.Mesh(new T.BoxGeometry(0.85,0.95,0.85),new T.MeshStandardMaterial({color:0xcfe6ff,transparent:true,opacity:0.18,roughness:0.05,metalness:0.2}));glass.position.set(0,1.58,-0.4);HL.add(glass);
  const htro=trophyModel();htro.position.set(0,1.1,-0.4);htro.scale.setScalar(1.1);HL.add(htro);
  const guard=cop();HL.add(guard);
  HL.add(new T.HemisphereLight(0xfff4e0,0x302010,1.3));const hs=new T.SpotLight(0xfff0d0,30,10,0.4,0.5,1.2);hs.position.set(0,4.5,1.5);hs.target.position.set(0,1.3,-0.4);HL.add(hs,hs.target);
  const alarm=new T.PointLight(0xff2020,0,9,1.2);alarm.position.set(0,3,0);HL.add(alarm);
  return {sc,c:cam(46),ST,UW,HL,dog,man,lead,parcel,flaps,tro,glow,htro,guard,alarm}},
 upd(o,lt,d,t,p){const k=eio(lt/d);const m=p.mode||'hero';
  const G={hero:'ST',walk:'ST',sniff:'ST',unwrap:'UW',trophy:'UW',hall:'HL',empty:'HL'}[m];['ST','UW','HL'].forEach(n=>o[n].visible=n==G);
  o.sc.background.set(G=='HL'?0x2a2420:0x9cc2e6);o.sc.fog=new T.Fog(o.sc.background.getHex(),G=='HL'?12:18,G=='HL'?40:70);o.c.fov=46;o.c.updateProjectionMatrix();
  if(G=='ST'){const dg=o.dog;
   if(m=='walk'){const wk=k;const x=lerp(-7,-1.2,wk);dg.position.set(x+1.4,0.1,0.55);dg.rotation.y=Math.PI/2;dogAnim(dg,t,9,false);
    o.man.visible=true;o.man.position.set(x,0.1,0.85);o.man.rotation.y=Math.PI/2;walk(o.man,t*5.2,0.5);o.man.userData.aR.rotation.x=-0.5;
    o.lead.visible=true;const hp=new T.Vector3();o.man.userData.aR.children[1].getWorldPosition(hp);o.lead.geometry.setFromPoints([hp,V(dg.position.x+0.42,0.88,0.55)]);
    o.c.position.copy(lv([x-0.2,1.3,5.8],[x+1.3,1.2,5.2],k));o.c.lookAt(x+0.9,0.85,0.4)}
   else{o.man.visible=m=='hero';o.lead.visible=false;dg.position.set(-0.45,0.1,0.2);dg.rotation.y=2.05;dogAnim(dg,t,0,true);
    if(m=='hero'){o.man.position.set(-2.0,0.1,0.95);o.man.rotation.y=1.3;walk(o.man,0,0);o.man.userData.head.rotation.x=0.25;
     const a=0.55+lt*0.07;const r=lerp(3.6,3.0,k);o.c.position.set(0.1+Math.sin(a)*r,lerp(1.15,1.0,k),Math.cos(a)*r);o.c.lookAt(-0.3,1.05,-0.1)}
    else{dg.userData.head.rotation.y=Math.sin(t*5)*0.25;o.c.position.copy(lv([0.85,0.6,1.5],[0.7,0.5,1.15],k));o.c.lookAt(0.15,0.4,-0.15)}}
   return}
  if(G=='UW'){const op=m=='trophy'?1:eio(cl((lt-0.2)/0.9));o.flaps.forEach(f=>{f.rotation.x=lerp(0,1.45,op)});
   const rise=m=='trophy'?1:eio(cl((lt-0.8)/0.9));o.tro.position.y=lerp(-0.62,0.02,rise);o.tro.rotation.y=t*0.6;o.glow.intensity=rise*6;
   if(m=='unwrap'){o.c.position.copy(lv([1.0,0.95,1.7],[0.7,0.8,1.25],k));o.c.lookAt(0,0.42,0)}else{o.c.position.copy(lv([0.75,0.7,1.2],[0.5,0.6,0.85],k));o.c.lookAt(0,0.45,0)}return}
  if(G=='HL'){o.htro.visible=m=='hall';o.htro.rotation.y=t*0.4;o.alarm.intensity=m=='empty'?(Math.sin(t*9)>0?18:2):0;
   const g=o.guard;if(m=='hall'){g.position.set(lerp(-2.6,-1.0,k),0,lerp(0.9,0.7,k));g.rotation.y=Math.PI/2;walk(g,t*5,0.45)}else{g.position.set(-0.9,0,0.6);g.rotation.y=Math.PI/2+0.3;walk(g,0,0);g.userData.head.rotation.y=Math.sin(t*2)*0.4}
   o.c.position.copy(lv([1.2,2.1,4.4],[0.6,1.8,3.1],k));o.c.lookAt(-0.5,1.3,-0.5)}}};

// ---- queen (Cryptoqueen: arena stage, empty stage, night airliner, boarding) ----
function gownWoman(col){const p=person({shirt:col,pants:col,hair:0x1c1210,skin:0xe2b08e});const u=p.userData;
 const pts=[[0.2,0.28],[0.24,0.1],[0.34,-0.2],[0.5,-0.55],[0.68,-0.93]].map(a=>new T.Vector2(a[0],a[1]));
 const sk=new T.Mesh(new T.LatheGeometry(pts,22),M(col,{side:T.DoubleSide,roughness:0.45}));u.hip.add(sk);u.gown=sk;
 const lh=new T.Mesh(new T.SphereGeometry(0.19,12,10,0,Math.PI*2,0,Math.PI*0.72),M(0x1c1210,{roughness:0.5}));lh.scale.set(1.12,1.6,0.8);lh.position.set(0,-0.06,-0.11);u.head.add(lh);
 [u.aL,u.aR].forEach(a=>{a.children[0].material=M(0xe2b08e)});return p}
function airliner(){const g=new T.Group();const w=M(0xe6eaf0,{roughness:0.35,metalness:0.25,flatShading:false}),b=M(0x24406e,{roughness:0.4}),gy=M(0x8a929c,{roughness:0.4,metalness:0.4});
 const f=new T.Mesh(new T.CapsuleGeometry(1.9,26,10,22),w);f.rotation.x=Math.PI/2;g.add(f);
 const tc=new T.Mesh(new T.ConeGeometry(1.86,7,22),w);tc.rotation.x=-Math.PI/2;tc.position.set(0,0.35,-16.2);g.add(tc);
 const wing=s=>{const sh=new T.Shape();sh.moveTo(0,3);sh.lineTo(s*15,-5);sh.lineTo(s*15,-6.6);sh.lineTo(s*5,-3.4);sh.lineTo(0,-3.4);const m=new T.Mesh(new T.ExtrudeGeometry(sh,{depth:0.3,bevelEnabled:false}),gy.clone());m.material.side=T.DoubleSide;m.rotation.x=Math.PI/2;m.position.set(s*1.2,-0.7,1);g.add(m);
  const e=new T.Mesh(new T.CylinderGeometry(0.95,0.75,3.2,16),b);e.rotation.x=Math.PI/2;e.position.set(s*6,-1.9,1.4);g.add(e);const ei=new T.Mesh(new T.CircleGeometry(0.8,16),E(0x10141a));ei.position.set(s*6,-1.9,3.02);g.add(ei);
  const hs=new T.Shape();hs.moveTo(0,1.4);hs.lineTo(s*5.4,-1.6);hs.lineTo(s*5.4,-2.6);hs.lineTo(0,-1.4);const h=new T.Mesh(new T.ExtrudeGeometry(hs,{depth:0.2,bevelEnabled:false}),gy);h.material.side=T.DoubleSide;h.rotation.x=Math.PI/2;h.position.set(s*0.5,0.9,-16);g.add(h)};wing(1);wing(-1);
 const fs=new T.Shape();fs.moveTo(0,0);fs.lineTo(-4.6,6.2);fs.lineTo(-7,6.2);fs.lineTo(-5.6,0);const fin=new T.Mesh(new T.ExtrudeGeometry(fs,{depth:0.3,bevelEnabled:false}),b);fin.rotation.y=-Math.PI/2;fin.position.set(0.15,1.2,-12.2);g.add(fin);
 const wm=E(0xffdf9a);for(let i=0;i<24;i++)[-1,1].forEach(s=>{const q=new T.Mesh(new T.PlaneGeometry(0.42,0.56),wm);q.position.set(s*1.9,0.45,10.5-i*0.95);q.rotation.y=s*Math.PI/2;g.add(q)});
 const ck=new T.Mesh(new T.BoxGeometry(1.9,0.5,0.5),E(0x10161e));ck.position.set(0,1.0,14.25);ck.rotation.x=-0.6;g.add(ck);
 const nl=[[16.2,-0.6,-5,0x30ff60],[-16.2,-0.6,-5,0xff3030],[0,2.1,0,0xff3030]].map(a=>{const m=new T.Mesh(new T.SphereGeometry(0.28,8,6),E(a[3]));m.position.set(a[0],a[1],a[2]);g.add(m);return m});
 g.userData={nl};return g}
S.queen={build(){const sc=new T.Scene();
  const AR=new T.Group(),SK=new T.Group(),GT=new T.Group();sc.add(AR,SK,GT);
  // arena
  const fl=new T.Mesh(new T.PlaneGeometry(60,60),M(0x0c0c12));fl.rotation.x=-Math.PI/2;AR.add(fl);
  const st=new T.Mesh(new T.BoxGeometry(13,1.3,6),M(0x1c1c28,{roughness:0.3,metalness:0.3}));st.position.set(0,0.65,-4);AR.add(st);
  const ed=new T.Mesh(new T.BoxGeometry(13,0.08,0.08),E(0xffc040));ed.position.set(0,1.28,-0.97);AR.add(ed);
  const bk=new T.Mesh(new T.PlaneGeometry(13,9),M(0x14122a,{roughness:0.9}));bk.position.set(0,5.6,-7.6);AR.add(bk);
  const coin=new T.Mesh(new T.CylinderGeometry(1.7,1.7,0.22,40),M(0xe8b040,{metalness:0.6,roughness:0.3,emissive:0x6a4208,flatShading:false}));coin.rotation.x=Math.PI/2;const cg=new T.Group();cg.add(coin);const rm=new T.Mesh(new T.TorusGeometry(1.45,0.07,8,40),M(0xffe090,{emissive:0x7a5010}));rm.position.z=0.12;cg.add(rm);const r2=rm.clone();r2.position.z=-0.12;cg.add(r2);cg.position.set(0,6.5,-5);AR.add(cg);
  const wom=gownWoman(0xc01020);wom.position.set(0,1.3,-2.6);AR.add(wom);
  const beams=[];for(let i=0;i<6;i++){const b=new T.Mesh(new T.ConeGeometry(1.0,11,18,1,true),new T.MeshBasicMaterial({color:i%2?0xffd080:0x8090ff,transparent:true,opacity:0.1,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide}));b.geometry.translate(0,-5.5,0);b.position.set(-5+i*2,10.5,-4);AR.add(b);beams.push(b)}
  const n=26,cr=[];const hm=M(0x1a1a26),bm=M(0x12121c);for(let r=0;r<5;r++)for(let i=0;i<n;i++){const g=new T.Group();const h=new T.Mesh(new T.SphereGeometry(0.17,8,6),hm);h.position.y=1.5;const bo=new T.Mesh(new T.CapsuleGeometry(0.22,0.6,3,7),bm);bo.position.y=0.95;g.add(h,bo);if(rnd(i*5+r*31)>0.6){const a=new T.Mesh(new T.CapsuleGeometry(0.05,0.5,3,5),bm);a.position.set(0.2,1.7,0);a.rotation.z=-0.25;g.add(a);if(r<2&&rnd(i+r*7)>0.5){const ph=new T.Mesh(new T.PlaneGeometry(0.1,0.17),E(0xcfe0ff));ph.position.set(0.28,2.03,0.05);g.add(ph)}}
   g.position.set((i-n/2)*0.56+rnd(i+r*9)*0.2,0,0.6+r*0.85);g.userData.s=rnd(i*3+r*17)*6;AR.add(g);cr.push(g)}
  const N=260,sg=new T.BufferGeometry();sg.setAttribute('position',new T.Float32BufferAttribute(new Array(N*3).fill(0),3));const sp=new T.Points(sg,new T.PointsMaterial({color:0xffd070,size:0.11,transparent:true,blending:T.AdditiveBlending,depthWrite:false}));sp.frustumCulled=false;AR.add(sp);
  const eb=new T.Mesh(new T.ConeGeometry(1.5,8.4,28,1,true),new T.MeshBasicMaterial({color:0xfff0d0,transparent:true,opacity:0.16,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide}));eb.position.set(0,5.5,-2.6);const ep=new T.Mesh(new T.CircleGeometry(1.5,32),new T.MeshBasicMaterial({color:0xd8c49a}));ep.rotation.x=-Math.PI/2;ep.position.set(0,1.31,-2.6);const EM=new T.Group();EM.add(eb,ep);AR.add(EM);const key=new T.SpotLight(0xfff0dc,90,16,0.2,0.5,1.2);key.position.set(0,9.5,3);key.target.position.set(0,1.8,-2.6);AR.add(key,key.target);
  const amb=new T.HemisphereLight(0x8080d0,0x201010,0.9);AR.add(amb);const fp=new T.PointLight(0xffb050,20,12,1.4);fp.position.set(0,3.4,-5);AR.add(fp);
  // sky
  stars(SK,600);const cl1=new T.Group();for(let i=0;i<90;i++){const s=new T.Mesh(new T.SphereGeometry(6+rnd(i)*9,9,7),M(0x4a5c84,{roughness:1,flatShading:false}));s.scale.y=0.28;s.position.set((rnd(i+3)-0.5)*190,-17-rnd(i+8)*5,(rnd(i+5)-0.5)*240);cl1.add(s)}SK.add(cl1);
  const mo=new T.Mesh(new T.SphereGeometry(9,20,14),E(0xf2f0e0));mo.position.set(-60,95,-300);SK.add(mo);
  SK.add(new T.HemisphereLight(0x8fa8e0,0x1a2038,1.5));const ml=new T.DirectionalLight(0xd0dcff,2.2);ml.position.set(40,50,40);SK.add(ml);
  const pl=airliner();SK.add(pl);
  // gate / tarmac
  const gr=new T.Mesh(new T.PlaneGeometry(200,200),M(0x23262e,{roughness:0.4,metalness:0.3}));gr.rotation.x=-Math.PI/2;GT.add(gr);
  const ln=new T.Mesh(new T.PlaneGeometry(0.25,60),E(0xc8a020));ln.rotation.x=-Math.PI/2;ln.position.set(0,0.02,4);GT.add(ln);
  const p2=airliner();p2.position.set(-1,4.2,-15);p2.rotation.y=Math.PI/2;GT.add(p2);
  [[8,-15],[-4,-12.6],[-4,-17.4]].forEach(a=>{const l=new T.Mesh(new T.CylinderGeometry(0.16,0.16,2.4,8),M(0x777777));l.position.set(a[0],1.6,a[1]);GT.add(l);const wh=new T.Mesh(new T.CylinderGeometry(0.6,0.6,0.5,14),M(0x111111));wh.rotation.x=Math.PI/2;wh.position.set(a[0],0.6,a[1]);GT.add(wh)});
  const dr=new T.Mesh(new T.PlaneGeometry(1.2,2.2),E(0xffe2a0));dr.position.set(7.5,4.5,-13.02);GT.add(dr);
  for(let i=0;i<13;i++){const s=new T.Mesh(new T.BoxGeometry(1.7,0.12,0.5),M(0xc8ccd2));s.position.set(7.5,0.26+i*0.26,-7.6-i*0.42);GT.add(s)}
  [-0.9,0.9].forEach(s=>{const r=new T.Mesh(new T.BoxGeometry(0.07,0.07,6.2),M(0xe8e8e8));r.position.set(7.5+s,2.8,-10.1);r.rotation.x=0.555;GT.add(r);const q=new T.Mesh(new T.BoxGeometry(0.1,0.5,6.2),M(0x3a4a66));q.position.set(7.5+s,1.75,-10.1);q.rotation.x=0.555;GT.add(q)});
  const tv=person({shirt:0x2a2630,pants:0x1a1a20,hair:0x1c1210,skin:0xe2b08e});const hh=new T.Mesh(new T.SphereGeometry(0.19,12,10,0,Math.PI*2,0,Math.PI*0.72),M(0x1c1210));hh.scale.set(1.12,1.6,0.8);hh.position.set(0,-0.06,-0.11);tv.userData.head.add(hh);
  const ct=new T.Mesh(new T.CylinderGeometry(0.24,0.36,0.75,12,1,true),M(0x2a2630,{side:T.DoubleSide}));ct.position.y=-0.15;tv.userData.hip.add(ct);GT.add(tv);
  const cs=new T.Group();const cb=new T.Mesh(new T.BoxGeometry(0.4,0.62,0.26),M(0xb01828,{roughness:0.4}));cb.position.y=0.4;cs.add(cb);const hd=new T.Mesh(new T.BoxGeometry(0.22,0.4,0.03),M(0x888888));hd.position.y=0.88;cs.add(hd);GT.add(cs);
  GT.add(new T.HemisphereLight(0x8098d0,0x20202a,1.3));const g1=new T.PointLight(0xffd8a0,60,26,1.3);g1.position.set(11,7,-5);GT.add(g1);const g2=new T.PointLight(0xffe8d0,45,30,1.2);g2.position.set(9,5,7);GT.add(g2);
  return {sc,c:cam(46),EM,AR,SK,GT,cg,wom,beams,cr,sp,N,key,fp,amb,cl1,pl,p2,tv,cs}},
 upd(o,lt,d,t,p){const k=eio(lt/d),kl=cl(lt/d);const m=p.mode||'stage';const G={stage:'AR',empty:'AR',close:'AR',fly:'SK',away:'SK',gate:'GT'}[m];['AR','SK','GT'].forEach(n=>o[n].visible=n==G);
  const bg=G=='AR'?0x07060e:G=='SK'?0x0e1a38:0x0c1426;o.sc.background=new T.Color(bg);o.sc.fog=G=='AR'?new T.Fog(bg,14,40):G=='SK'?new T.FogExp2(bg,0.006):new T.Fog(bg,24,90);
  if(G=='AR'){const em=m=='empty';o.wom.visible=!em;o.EM.visible=em;o.cg.rotation.y=em?0.4:t*1.1;o.cg.visible=!em;
   const u=o.wom.userData;const r=eio(cl((lt-0.2)/0.6));u.aL.rotation.z=-2.2*r;u.aR.rotation.z=2.2*r;u.gown.rotation.y=Math.sin(t*2)*0.15;o.wom.rotation.y=Math.sin(t*1.2)*0.15;
   o.beams.forEach((b,i)=>{b.visible=!em;b.rotation.z=Math.sin(t*1.3+i)*0.45;b.rotation.x=0.15});o.fp.intensity=em?0:18+6*Math.sin(t*20);o.amb.intensity=em?2.2:1.4;
   o.cr.forEach(g=>{g.position.y=em?0:Math.abs(Math.sin(t*5+g.userData.s))*0.09});
   const a=o.sp.geometry.attributes.position;o.sp.visible=!em;for(let i=0;i<o.N;i++){const s=i%4,ph=(t*0.9+rnd(i))%1,an=(rnd(i+9)-0.5)*0.9;a.setXYZ(i,[-5.2,-3.4,3.4,5.2][s]+Math.sin(an)*ph*2.2,1.3+ph*6*(0.6+rnd(i+4)*0.5)-ph*ph*3.6,-4.6+(rnd(i+2)-0.5)*ph)}a.needsUpdate=true;
   if(m=='close'){o.c.position.copy(lv([1.2,2.7,1.6],[0.6,2.7,0.7],k));o.c.lookAt(0,2.65,-2.6)}else{o.c.position.copy(lv([0.8,3.3,9.2],[0,3.0,6.6],k));o.c.lookAt(0,3.5,-3)}return}
  if(G=='SK'){const fz=(t*16)%60;o.cl1.position.z=-fz;o.pl.userData.nl.forEach((q,i)=>q.visible=i<2||Math.sin(t*8)>0.3);o.pl.position.set(0,Math.sin(t*1.1)*0.35,0);o.pl.rotation.set(-0.05,0,Math.sin(t*0.8)*0.05);
   if(m=='fly'){const a=lerp(0.75,0.45,kl);const R0=lerp(72,62,kl);o.c.position.set(Math.sin(a)*R0,6,Math.cos(a)*R0);o.c.lookAt(0,8,0)}
   else{o.pl.position.z=lerp(0,90,kl*kl);o.pl.position.y=lerp(0,14,kl);o.c.position.set(-9,6,-44);o.c.lookAt(0,9,10)}return}
  if(G=='GT'){o.p2.userData.nl.forEach((q,i)=>q.visible=i<2||Math.sin(t*8)>0.3);const z=lerp(0.5,-5.6,kl);o.tv.position.set(7.4,0,z);o.tv.rotation.y=Math.PI;walk(o.tv,t*6,0.5);o.tv.userData.aR.rotation.x=0.45;o.cs.position.set(7.05,0,z+0.5);o.cs.rotation.x=0.3;
   o.c.position.copy(lv([8.8,2.0,6.4],[8.3,1.8,1.6],k));o.c.lookAt(7.3,2.5,-9)}}};

// ===== brinks (Great Brink's Robbery, Boston 1950) =====
function maskMan(i){const p=person({shirt:0x18233c,pants:0x1c1c22,hair:0x111111,skin:0xc99a78});const h=p.userData.head,u=p.userData;
 const mc=[0xe8e2cc,0xc8d8b0,0xe0c0a8,0xd8d8e0][i%4];const mk=new T.Mesh(new T.SphereGeometry(0.195,16,12,0,Math.PI,0.25,Math.PI*0.74),M(mc,{roughness:0.5,side:T.DoubleSide}));mk.scale.set(1,1.12,1.08);h.add(mk);
 [-1,1].forEach(s=>{const e=new T.Mesh(new T.SphereGeometry(0.042,10,8),E(0x08080a));e.scale.set(1.15,0.85,0.5);e.position.set(s*0.07,0.03,0.2);e.rotation.z=s*0.35;h.add(e);const b=new T.Mesh(new T.BoxGeometry(0.1,0.018,0.02),E(0x2a1a14));b.position.set(s*0.075,0.095,0.195);b.rotation.z=s*0.4;h.add(b)});
 const ns=new T.Mesh(new T.ConeGeometry(0.045,0.13,6),M(i%2?0xb04030:mc));ns.rotation.x=Math.PI/2;ns.position.set(0,-0.03,0.25);h.add(ns);
 const mo=new T.Mesh(new T.TorusGeometry(0.075,0.014,6,14,Math.PI),E(0x5a1414));mo.rotation.z=Math.PI;mo.position.set(0,-0.08,0.2);h.add(mo);
 const cm=M(0x8a7c64,{roughness:1});const top=new T.Mesh(new T.CylinderGeometry(0.25,0.2,0.09,18),cm);top.position.set(0,0.2,-0.01);h.add(top);const bd=new T.Mesh(new T.CylinderGeometry(0.2,0.2,0.07,18),M(0x6e624e));bd.position.set(0,0.135,-0.01);h.add(bd);
 const vs=new T.Mesh(new T.CylinderGeometry(0.2,0.2,0.016,18,1,false,-Math.PI/2,Math.PI),M(0x08080a,{roughness:0.2,metalness:0.3}));vs.scale.z=0.75;vs.position.set(0,0.11,0.12);vs.rotation.x=0.2;h.add(vs);
 const ct=new T.Mesh(new T.CylinderGeometry(0.24,0.3,0.6,12),M(0x18233c));ct.scale.z=0.78;ct.position.y=0.05;u.body.add(ct);
 [-1,1].forEach(s=>{for(let j=0;j<3;j++){const b=new T.Mesh(new T.SphereGeometry(0.02,8,6),M(0xc8a850,{metalness:0.8,roughness:0.3}));b.position.set(s*0.08,0.55-j*0.17,0.17+j*0.025);u.body.add(b)}
  const lp=new T.Mesh(new T.BoxGeometry(0.12,0.2,0.03),M(0x223052));lp.position.set(s*0.1,0.7,0.14);lp.rotation.z=s*0.45;u.body.add(lp)});
 [u.aL,u.aR].forEach(a=>{const g=new T.Mesh(new T.SphereGeometry(0.088,8,6),M(0x0c0c0e));g.position.y=-0.62;a.add(g)});return p}
function calTex(){return tex((c,w,h)=>{c.fillStyle='#f3ecd8';c.fillRect(0,0,w,h);c.fillStyle='#a81c1c';c.fillRect(0,0,w,210);c.fillStyle='#fff6e4';c.textAlign='center';c.font='bold 118px Georgia,serif';c.fillText('JANUARY',w/2,118);c.font='bold 66px Georgia,serif';c.fillText('1956',w/2,188);
 const D=['S','M','T','W','T','F','S'],cw=w/7;c.font='bold 44px Georgia,serif';c.fillStyle='#7a1818';D.forEach((s,i)=>c.fillText(s,cw*(i+0.5),262));
 c.strokeStyle='#b8ac90';c.lineWidth=3;for(let r=0;r<=5;r++){c.beginPath();c.moveTo(0,285+r*145);c.lineTo(w,285+r*145);c.stroke()}for(let i=1;i<7;i++){c.beginPath();c.moveTo(i*cw,285);c.lineTo(i*cw,1010);c.stroke()}
 c.font='bold 72px Georgia,serif';for(let n=1;n<=31;n++){const r=Math.floor((n-1)/7),q=(n-1)%7;c.fillStyle=q==0?'#a81c1c':'#2a241c';c.fillText(n,cw*(q+0.5),285+r*145+98)}},1024,1024)}
S.brinks={build(){const sc=new T.Scene();
  // calendar
  const CA=new T.Group();sc.add(CA);const wl=new T.Mesh(new T.PlaneGeometry(14,14),M(0x4a5a50,{roughness:1}));wl.position.z=-0.1;CA.add(wl);
  const pg=new T.Mesh(new T.BoxGeometry(2.1,2.1,0.05),[0,1,2,3,4,5].map(i=>i==4?new T.MeshStandardMaterial({map:calTex(),roughness:0.9}):M(0xd8d0b8)));CA.add(pg);
  const nail=new T.Mesh(new T.SphereGeometry(0.04,10,8),M(0xb0b0b0,{metalness:0.9,roughness:0.2}));nail.position.set(0,1.1,0.04);CA.add(nail);
  const pos=n=>{const r=Math.floor((n-1)/7),q=(n-1)%7;return [(-0.5+(q+0.5)/7)*2.1,(0.5-(285+r*145+72)/1024)*2.1]};
  const xs=[];for(let n=1;n<=12;n++){const g=new T.Group();const a=pos(n);g.position.set(a[0],a[1],0.035);[-1,1].forEach(s=>{const b=new T.Mesh(new T.BoxGeometry(0.28,0.026,0.004),E(0xc01818));b.rotation.z=s*0.8;g.add(b)});CA.add(g);xs.push(g)}
  const rg=new T.Mesh(new T.TorusGeometry(0.165,0.02,8,40),E(0x18a040));const a17=pos(17);rg.position.set(a17[0],a17[1],0.04);CA.add(rg);
  CA.add(new T.HemisphereLight(0xb0b8d0,0x302418,0.7));const cs=new T.SpotLight(0xffe2b0,26,9,0.55,0.6,1.2);cs.position.set(1.4,2.2,3.4);cs.target.position.set(0,-0.1,0);CA.add(cs,cs.target);
  // night street
  const ST=new T.Group();sc.add(ST);const gr=new T.Mesh(new T.PlaneGeometry(70,50),M(0x2a2e36,{roughness:0.5,metalness:0.2}));gr.rotation.x=-Math.PI/2;ST.add(gr);
  const sw=new T.Mesh(new T.BoxGeometry(40,0.14,3),M(0x6a6c70));sw.position.set(0,0.07,-3);ST.add(sw);
  const bt=tex((c,w,h)=>{c.fillStyle='#54443a';c.fillRect(0,0,w,h);for(let r=0;r<32;r++)for(let i=0;i<17;i++){const v=rnd(r*31+i);c.fillStyle=`rgb(${110+v*38|0},${56+v*20|0},${44+v*16|0})`;c.fillRect(i*32-(r%2)*16+1,r*16+1,30,14)}},512,512);bt.wrapS=bt.wrapT=T.RepeatWrapping;bt.repeat.set(5,3);
  const bd=new T.Mesh(new T.BoxGeometry(24,13,1),new T.MeshStandardMaterial({map:bt,roughness:1}));bd.position.set(0,6.5,-5);ST.add(bd);
  for(let r=0;r<3;r++)for(let i=0;i<7;i++){if(r==0&&i==3)continue;const x=(i-3)*3.1,y=2.3+r*3.6;const f=new T.Mesh(new T.BoxGeometry(1.7,2.1,0.1),M(0x2a2824));f.position.set(x,y,-4.47);ST.add(f);const on=r==1&&(i==2||i==3||i==4);const w=new T.Mesh(new T.PlaneGeometry(1.45,1.85),E(on?0xffd080:0x141c2a));w.position.set(x,y,-4.4);ST.add(w);[0].forEach(()=>{const b=new T.Mesh(new T.BoxGeometry(1.45,0.06,0.05),M(0x2a2824));b.position.set(x,y,-4.38);ST.add(b);const v=new T.Mesh(new T.BoxGeometry(0.06,1.85,0.05),M(0x2a2824));v.position.set(x,y,-4.38);ST.add(v)})}
  const df=new T.Mesh(new T.BoxGeometry(1.9,3.1,0.16),M(0x8a8478));df.position.set(0,1.6,-4.46);ST.add(df);const dr=new T.Mesh(new T.PlaneGeometry(1.4,2.7),E(0x0a0c10));dr.position.set(0,1.45,-4.36);ST.add(dr);
  const dl=new T.PointLight(0xffd090,30,14,1.3);dl.position.set(0,4,-2.6);ST.add(dl);const lb=new T.Mesh(new T.SphereGeometry(0.16,12,10),E(0xfff0c0));lb.position.set(0,3.5,-4.1);ST.add(lb);
  const crew=[];for(let i=0;i<7;i++){const c=maskMan(i);ST.add(c);const s=sack(0xc8b890);s.scale.setScalar(0.85);ST.add(s);c.userData.sk=s;crew.push(c)}
  const lo=lorry();lo.position.set(5.6,0,-1.1);lo.rotation.y=Math.PI/2;ST.add(lo);
  const N=260,sg=new T.BufferGeometry(),sp=[];for(let i=0;i<N;i++)sp.push((rnd(i)-0.5)*16,rnd(i+3)*9,(rnd(i+6)-0.5)*14);sg.setAttribute('position',new T.Float32BufferAttribute(sp,3));
  ST.add(new T.HemisphereLight(0x7088c0,0x201c20,1.5));const ky=new T.PointLight(0xbcd0ff,40,22,1.3);ky.position.set(-3,5,7);ST.add(ky);
  // lock
  const LK=new T.Group();sc.add(LK);const dw=tex((c,w,h)=>{c.fillStyle='#3a4a3c';c.fillRect(0,0,w,h);for(let i=0;i<300;i++){c.fillStyle=`rgba(0,0,0,${rnd(i)*0.16})`;c.fillRect(rnd(i+1)*w,0,1+rnd(i+2)*2,h)}},512,512);
  const dp=new T.Mesh(new T.PlaneGeometry(6,8),new T.MeshStandardMaterial({map:dw,roughness:0.7}));LK.add(dp);const br=()=>new T.MeshStandardMaterial({color:0xd0a048,metalness:0.85,roughness:0.28});
  const pl=new T.Mesh(new T.BoxGeometry(0.62,1.7,0.06),br());pl.position.set(0,-0.25,0.03);LK.add(pl);const kb=new T.Mesh(new T.SphereGeometry(0.23,20,16),br());kb.position.set(0,-0.72,0.34);LK.add(kb);const ks=new T.Mesh(new T.CylinderGeometry(0.07,0.09,0.3,12),br());ks.rotation.x=Math.PI/2;ks.position.set(0,-0.72,0.15);LK.add(ks);
  const ho=new T.Mesh(new T.CircleGeometry(0.17,24),E(0x040404));ho.position.set(0,0.15,0.065);LK.add(ho);
  const cy=new T.Group();cy.position.set(0,0.15,0);LK.add(cy);const cb=new T.Mesh(new T.CylinderGeometry(0.165,0.165,0.5,24),br());cb.rotation.x=Math.PI/2;cb.position.z=-0.1;cy.add(cb);const cf=new T.Mesh(new T.TorusGeometry(0.165,0.025,8,28),br());cf.position.z=0.15;cy.add(cf);const sl=new T.Mesh(new T.PlaneGeometry(0.03,0.16),E(0x0a0806));sl.position.z=0.155;cy.add(sl);
  const key=new T.Group();LK.add(key);const kr=new T.Mesh(new T.TorusGeometry(0.15,0.045,8,24),br());key.add(kr);const kh=new T.Mesh(new T.BoxGeometry(0.5,0.075,0.035),br());kh.position.x=0.4;key.add(kh);for(let i=0;i<4;i++){const q=new T.Mesh(new T.BoxGeometry(0.05,0.05+0.03*(i%3),0.035),br());q.position.set(0.36+i*0.085,-0.06,0);key.add(q)}
  LK.add(new T.HemisphereLight(0x8898b8,0x201810,1.1));const ls=new T.SpotLight(0xfff0d0,30,9,0.4,0.6,1.2);ls.position.set(-1.6,1.8,3.4);LK.add(ls,ls.target);
  return {sc,c:cam(46),CA,ST,LK,xs,rg,crew,lo,cy,key,cs}},
 upd(o,lt,d,t,p){const k=eio(lt/d),kl=cl(lt/d),m=p.mode||'calendar';const G={calendar:'CA',walk:'ST',masks:'ST',loot:'ST',lock:'LK'}[m];['CA','ST','LK'].forEach(n=>o[n].visible=n==G);
  const bg=G=='ST'?0x0c1428:0x0a0c0c;o.sc.background=new T.Color(bg);o.sc.fog=G=='ST'?new T.Fog(bg,16,60):null;
  if(G=='CA'){const n=p.still?12:p.from?p.from:8+lt*5;o.xs.forEach((g,i)=>{const s=cl((n-i)*1.5);g.visible=s>0;g.scale.setScalar(1.6-0.6*s)});const pu=1+0.12*Math.sin(t*7);o.rg.scale.set(pu,pu,1);
   o.c.position.copy(lv([0.5,0.9,5.7],[0.12,0.75,5.0],k));o.c.lookAt(0,0.98,0);return}
  if(G=='ST'){const lo=m=='loot';o.lo.visible=lo;o.crew.forEach((c,i)=>{const u=c.userData;u.sk.visible=lo;c.visible=true;
    if(m=='masks'){const x=[0,-0.75,0.75,-0.4,0.42,-1.25,1.25][i],z=[3.2,2.5,2.4,1.5,1.4,0.8,0.7][i]+kl*0.8;c.position.set(x,0,z);c.rotation.y=0;walk(c,t*6+i,0.35);u.head.rotation.y=Math.sin(t*1.5+i)*0.15}
    else if(m=='walk'){const z=lerp(4.2,0.2,kl)+(i>>1)*1.05-1.4;c.position.set((i%2?0.45:-0.45),0,Math.max(-3.8,z));c.rotation.y=Math.PI;walk(c,t*7+i*0.8,0.55);u.head.rotation.y=0}
    else{c.visible=i<4;u.sk.visible=i<4;const q=((i/4)+t*0.2)%1;const x=lerp(-0.6,2.2,q),z=lerp(-3.6,-0.9,q);c.position.set(x,0,z);c.rotation.y=0.8;walk(c,t*7+i,0.5);u.aL.rotation.x=-0.9;u.aR.rotation.x=-0.9;u.head.rotation.y=0;u.sk.position.set(x+0.34,0.95,z+0.34);u.sk.rotation.y=0.3}});
   if(m=='masks'){o.c.position.copy(lv([0.5,1.75,6.6],[0.1,1.75,6.1],k));o.c.lookAt(0,1.75,0)}else if(m=='walk'){o.c.position.copy(lv([2.2,2.2,9.5],[1.2,1.9,7.4],k));o.c.lookAt(0,2.5,-4)}
   else{o.c.position.copy(lv([0.4,2.2,7.6],[0.9,2.0,6.2],k));o.c.lookAt(1.6,2.1,-2)}return}
  if(G=='LK'){const q=eio(cl((lt-0.15)/0.8));o.cy.position.z=q*0.75;o.cy.rotation.z=q*1.5;const r=eio(cl((lt-0.7)/0.7));o.key.position.set(lerp(-2.2,-0.2,r),0.95,0.4);o.key.rotation.set(0.2,Math.sin(t*2)*0.3,0.1);
   o.c.position.copy(lv([1.2,0.5,3.4],[0.8,0.4,2.8],k));o.c.lookAt(0,0.15,0.1)}}};

// ===== graff (Graff Diamonds, London 2009: make-up studio, car hits taxi, phone by the handbrake) =====
function tintCar(col){const g=whiteCar();g.traverse(o=>{if(o.isMesh&&o.material&&o.material.color&&o.material.color.getHex()==0xf2f2ee){o.material=o.material.clone();o.material.color.setHex(col)}});return g}
function blackCab(){const g=tintCar(0x111214);const sg=new T.Mesh(new T.BoxGeometry(0.5,0.16,0.3),new T.MeshBasicMaterial({color:0xffb21e}));sg.position.set(0.3,1.62,0);g.add(sg);g.scale.set(1,1.12,1);return g}
function bulbMirror(){const g=new T.Group();const fr=new T.Mesh(new T.BoxGeometry(1.5,1.9,0.06),M(0x1c1816,{roughness:0.5}));g.add(fr);
 const gl=new T.Mesh(new T.PlaneGeometry(1.3,1.7),new T.MeshStandardMaterial({color:0x8090a0,metalness:0.9,roughness:0.12}));gl.position.z=0.035;g.add(gl);
 const bulbs=[];const bm=new T.MeshBasicMaterial({color:0xfff2d0});for(let i=0;i<5;i++)[-1,1].forEach(s=>{const b=new T.Mesh(new T.SphereGeometry(0.05,10,8),bm);b.position.set(s*0.72,-0.8+i*0.4,0.06);g.add(b);bulbs.push(b)});
 for(let i=0;i<3;i++){const b=new T.Mesh(new T.SphereGeometry(0.05,10,8),bm);b.position.set(-0.36+i*0.36,0.92,0.06);g.add(b)}return g}
function wigStand(col){const g=new T.Group();const st=new T.Mesh(new T.CylinderGeometry(0.03,0.08,0.4,8),M(0x2a2a2a));st.position.y=0.2;g.add(st);
 const hd=new T.Mesh(new T.SphereGeometry(0.13,12,10),M(0xe8e0d8,{roughness:0.4}));hd.position.y=0.52;g.add(hd);
 const hr=new T.Mesh(new T.SphereGeometry(0.145,12,10,0,Math.PI*2,0,Math.PI*0.62),M(col));hr.position.y=0.54;g.add(hr);return g}
function phoneTex(n){return tex((c,w,h)=>{c.fillStyle='#071018';c.fillRect(0,0,w,h);c.fillStyle='#1d3a58';c.fillRect(0,0,w,34);c.fillStyle='#bfe0ff';c.font='bold 22px monospace';c.textBaseline='middle';c.fillText('CONTACTS',12,18);
 for(let i=0;i<n;i++){const y=50+i*30;c.fillStyle='#86b8e8';c.fillText('07'+String(100+((i*7919)%900)).padStart(3,'0')+' '+String(100000+((i*104729)%899999)),12,y+12);c.fillStyle='#24405c';c.fillRect(8,y+26,w-16,1)}},256,384)}
S.graff={build(){const sc=new T.Scene();sc.background=new T.Color(0x0c0b0d);sc.fog=new T.Fog(0x0c0b0d,8,30);
  // ===== MAKE-UP STUDIO =====
  const MU=new T.Group();sc.add(MU);
  const fl=new T.Mesh(new T.PlaneGeometry(12,12),M(0x2a2420,{roughness:0.6}));fl.rotation.x=-Math.PI/2;MU.add(fl);
  const wl=new T.Mesh(new T.PlaneGeometry(12,6),M(0x3a2e2a,{roughness:0.95}));wl.position.set(0,3,-1.6);MU.add(wl);
  const desk=new T.Mesh(new T.BoxGeometry(3.4,0.08,0.7),M(0x5a4030,{roughness:0.5}));desk.position.set(0,0.95,-1.15);MU.add(desk);
  const dl=new T.Mesh(new T.BoxGeometry(3.3,0.9,0.6),M(0x3a2a20));dl.position.set(0,0.48,-1.2);MU.add(dl);
  const mir=bulbMirror();mir.position.set(0,1.95,-1.5);MU.add(mir);
  const w1=wigStand(0x1a1210);w1.position.set(-1.2,0.99,-1.15);MU.add(w1);const w2=wigStand(0x6a3a1a);w2.position.set(1.25,0.99,-1.15);MU.add(w2);
  const pots=[0xc04050,0xe0b090,0x8a5a3a,0x30a0c0];pots.forEach((c,i)=>{const p=new T.Mesh(new T.CylinderGeometry(0.06,0.06,0.07,12),M(c,{roughness:0.4}));p.position.set(-0.6+i*0.18,1.03,-1.0);MU.add(p)});
  const chair=new T.Group();chair.position.set(0,0,-0.2);MU.add(chair);
  const seat=new T.Mesh(new T.BoxGeometry(0.62,0.1,0.6),M(0x111111,{roughness:0.4}));seat.position.y=0.55;chair.add(seat);
  const back=new T.Mesh(new T.BoxGeometry(0.62,0.9,0.1),M(0x111111,{roughness:0.4}));back.position.set(0,1.05,0.3);chair.add(back);
  const pole=new T.Mesh(new T.CylinderGeometry(0.04,0.04,0.5,8),M(0x888888,{metalness:0.8}));pole.position.y=0.27;chair.add(pole);
  const sitter=suitMan();sitter.position.set(0,0.3,-0.05);sitter.rotation.y=Math.PI;chair.add(sitter);
  const su=sitter.userData;su.lL.rotation.x=su.lR.rotation.x=-1.45;su.aL.rotation.x=su.aR.rotation.x=-0.5;
  const hd=su.head.children[0];hd.material=hd.material.clone();
  const artist=person({shirt:0x2a2a30,pants:0x1a1a1e,hair:0xe8d0a0,skin:0xe0b090});artist.position.set(0.6,0,-0.95);artist.rotation.y=-0.88;MU.add(artist);
  const brush=new T.Mesh(new T.CylinderGeometry(0.012,0.02,0.22,6),M(0xd0b080));artist.userData.aR.add(brush);brush.position.set(0,-0.72,0.05);
  MU.add(new T.HemisphereLight(0xffe0c0,0x201410,0.9));const ml=new T.PointLight(0xfff0d0,16,6,1.3);ml.position.set(0,2.2,-1.0);MU.add(ml);
  // ===== STREET: blue car + black cab =====
  const SR=new T.Group();sc.add(SR);
  const rd=new T.Mesh(new T.PlaneGeometry(40,30),M(0x34363a,{roughness:0.7}));rd.rotation.x=-Math.PI/2;SR.add(rd);
  for(let i=0;i<8;i++){const ln=new T.Mesh(new T.PlaneGeometry(1.4,0.12),E(0xd8d8d0));ln.rotation.x=-Math.PI/2;ln.position.set(-14+i*4,0.01,1.2);SR.add(ln)}
  const pv=new T.Mesh(new T.BoxGeometry(40,0.16,3),M(0x8a867e,{roughness:0.8}));pv.position.set(0,0.08,-3.2);SR.add(pv);
  const bcol=[0x8a6a52,0xa89880,0x6e5a4a,0x9a8a74];for(let i=0;i<5;i++){const b=new T.Mesh(new T.BoxGeometry(7.6,9+rnd(i)*4,3),M(bcol[i%4],{roughness:0.9}));b.position.set(-16+i*8,b.geometry.parameters.height/2,-6.2);SR.add(b);
   for(let r=0;r<3;r++)for(let q=0;q<3;q++){const w=new T.Mesh(new T.PlaneGeometry(1.2,1.6),M(0x2a3440,{roughness:0.2,metalness:0.6}));w.position.set(-18.4+i*8+q*2.4,3+r*2.8,-4.68);SR.add(w)}}
  const car=tintCar(0x1c3e8a);SR.add(car);const cab=blackCab();cab.rotation.y=Math.PI/2;cab.position.set(1.4,0,-0.4);SR.add(cab);
  const bits=[];for(let i=0;i<10;i++){const b=new T.Mesh(new T.BoxGeometry(0.06,0.02,0.04),M(0xb8c8d8,{metalness:0.6,roughness:0.2}));b.visible=false;SR.add(b);bits.push(b)}
  SR.add(new T.HemisphereLight(0xc8d8f0,0x403a30,1.6));const sun=new T.DirectionalLight(0xfff0d8,2.4);sun.position.set(-8,14,10);SR.add(sun);
  // ===== CAR INTERIOR: phone by the handbrake =====
  const IN=new T.Group();sc.add(IN);
  const iv=new T.Mesh(new T.BoxGeometry(3,2,3),M(0x050506,{roughness:1,side:T.BackSide}));iv.position.set(0,0.6,0);IN.add(iv);
  const seatD=new T.Mesh(new T.BoxGeometry(0.55,0.16,0.55),M(0x1a1a1e,{roughness:0.8}));seatD.position.set(-0.36,0.18,0);IN.add(seatD);
  const seatB=new T.Mesh(new T.BoxGeometry(0.55,0.75,0.14),M(0x1a1a1e,{roughness:0.8}));seatB.position.set(-0.36,0.6,0.3);seatB.rotation.x=-0.18;IN.add(seatB);
  const seatP=seatD.clone();seatP.position.x=0.36;IN.add(seatP);const seatPB=seatB.clone();seatPB.position.x=0.36;IN.add(seatPB);
  const tun=new T.Mesh(new T.BoxGeometry(0.17,0.2,0.9),M(0x1a1a1c,{roughness:0.5}));tun.position.set(0,0.1,-0.05);IN.add(tun);
  const hbG=new T.Group();hbG.position.set(0,0.2,0.15);IN.add(hbG);const hb=new T.Mesh(new T.BoxGeometry(0.06,0.05,0.34),M(0x2c2c30,{roughness:0.35,metalness:0.4}));hb.position.set(0,0.03,-0.16);hb.rotation.x=0.38;hbG.add(hb);
  const grip=new T.Mesh(new T.BoxGeometry(0.07,0.07,0.12),M(0x0e0e10,{roughness:0.6}));grip.position.set(0,0.1,-0.33);grip.rotation.x=0.38;hbG.add(grip);
  const ph=new T.Group();ph.position.set(-0.1,0.25,0.02);ph.rotation.set(1.05,Math.PI,0.3);ph.scale.setScalar(1.7);IN.add(ph);
  const pb=new T.Mesh(new T.BoxGeometry(0.07,0.13,0.018),M(0x1a1c20,{roughness:0.3,metalness:0.5}));ph.add(pb);
  const pt=phoneTex(10);const scr=new T.Mesh(new T.PlaneGeometry(0.058,0.088),new T.MeshBasicMaterial({map:pt,transparent:true,opacity:0}));scr.position.set(0,0.015,0.0095);ph.add(scr);
  const keys=new T.Mesh(new T.PlaneGeometry(0.05,0.03),M(0x30343a));keys.position.set(0,-0.045,0.0095);ph.add(keys);
  const glow=new T.PointLight(0x7ab8ff,0,0.8,1.5);glow.position.set(-0.1,0.3,0.0);IN.add(glow);
  IN.add(new T.HemisphereLight(0x9aa8c0,0x202024,2.2));const tl=new T.SpotLight(0xfff4e0,3,4,0.3,0.6,1.2);tl.position.set(0.3,1.4,0.9);tl.target.position.set(-0.05,0.2,0.05);IN.add(tl,tl.target);
  const fl3=new T.SpotLight(0xe8f0ff,0,4,0.18,0.4,1.2);fl3.position.set(-0.9,1.0,-0.6);fl3.target.position.set(-0.1,0.23,0.08);IN.add(fl3,fl3.target);
  return {sc,c:cam(46),MU,SR,IN,sitter,hd,artist,mir,car,cab,bits,ph,scr,glow,fl3}},
 upd(o,lt,d,t,p){const k=eio(lt/d);const m=p.mode||'mirror';
  const G={mirror:'MU',face:'MU',crash:'SR',street:'SR',phone:'IN',found:'IN'}[m];['MU','SR','IN'].forEach(n=>o[n].visible=n==G);o.c.fov=46;
  if(G=='MU'){const a=o.artist.userData;a.aR.rotation.x=-1.7+Math.sin(t*6)*0.18;a.aR.rotation.z=Math.sin(t*4)*0.12;a.aL.rotation.x=-0.6;
   const tone=p.still?1:cl(lt/d);o.hd.material.color.setHex(0xd9a27e).lerp(new T.Color(0x8a5a3e),tone*0.7);
   if(m=='face'){o.c.position.copy(lv([1.5,1.7,-0.55],[1.1,1.62,-0.6],k));o.c.lookAt(-0.1,1.45,-0.55)}else{o.c.position.copy(lv([3.6,2.1,0.2],[3.0,1.95,-0.2],k));o.c.lookAt(-0.2,1.85,-0.9)}return}
  if(G=='SR'){const hitT=0.55;const u=m=='crash'?cl(lt/hitT):1;const x=lerp(-7,-1.55,eio(u));o.car.position.set(x,0,-0.4);o.car.rotation.y=0;
   const jolt=m=='crash'&&lt>hitT?Math.exp(-(lt-hitT)*7)*Math.sin((lt-hitT)*40)*0.08:0;o.cab.position.x=1.4+jolt+(m=='crash'&&lt>hitT?0.18*cl((lt-hitT)/0.3):0.18);o.car.rotation.z=jolt*0.4;
   o.bits.forEach((b,i)=>{const s=m=='crash'?lt-hitT:9;b.visible=s>0&&s<1.6;if(b.visible){b.position.set(0.85+(rnd(i)-0.3)*s*1.6,Math.max(0.02,0.8+s*(1.2*rnd(i+3))-4.9*s*s),-0.4+(rnd(i+5)-0.5)*s*2);b.rotation.set(s*9*rnd(i),s*7,s*5)}});
   o.c.position.copy(lv([-3.5,2.6,7.5],[-2.2,2.0,6.0],k));o.c.lookAt(0.2,2.3,-0.4);return}
  if(G=='IN'){const on=m=='found'?1:cl((lt-0.35)/0.5);o.scr.material.opacity=on;o.glow.intensity=on*1.8;const bz=m=='phone'?Math.sin(t*60)*0.004*(Math.sin(t*3)>0?1:0):0;o.ph.position.x=-0.1+bz;
   o.fl3.intensity=m=='found'?9:0;
   if(m=='found'){o.c.position.copy(lv([-0.3,0.62,-0.42],[-0.22,0.5,-0.3],k));o.c.lookAt(-0.09,0.24,0.08)}else{o.c.position.copy(lv([0.42,0.8,-0.62],[0.25,0.6,-0.4],k));o.c.lookAt(-0.08,0.3,0.08)}}}};
// ---------- PIRATE (signal intrusion 1987) ----------
function tvDraw(c,w,h,st,t,ch){
 if(st=='static'){const id=c.createImageData(w,h);const a=id.data;let s=Math.floor(t*997)%9973+1;for(let i=0;i<a.length;i+=4){s=(s*16807)%2147483647;const v=s%255;a[i]=a[i+1]=a[i+2]=v;a[i+3]=255}c.putImageData(id,0,0)}
 else if(st=='news'){c.fillStyle='#14305a';c.fillRect(0,0,w,h);c.fillStyle='#1d4f8f';c.fillRect(0,h*0.62,w,h*0.38);c.fillStyle='#c9a77c';c.beginPath();c.ellipse(w*0.5,h*0.38,w*0.07,h*0.12,0,0,7);c.fill();c.fillStyle='#2a2f3a';c.beginPath();c.ellipse(w*0.5,h*0.72,w*0.2,h*0.16,0,0,7);c.fill();
  c.fillStyle='#d8261c';c.fillRect(0,h*0.8,w*0.45,h*0.1);c.fillStyle='#fff';c.font='bold 30px Arial';c.textAlign='left';c.fillText('SPORTS',14,h*0.875)}
 else{const off=Math.sin(t*2.2)*0.35;c.save();c.translate(w/2,h/2);c.rotate(off*0.25);for(let i=-16;i<16;i++){c.fillStyle=i%2?'#1a1a22':'#6a6e7a';c.fillRect(i*36,-h,36,h*2)}c.restore();
  const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'rgba(0,0,0,0.2)');g.addColorStop(1,'rgba(0,0,0,0.6)');c.fillStyle=g;c.fillRect(0,0,w,h);
  const nod=Math.sin(t*7)*6;c.fillStyle='#050507';c.beginPath();c.ellipse(w*0.5,h*0.4+nod,w*0.12,h*0.2,0,0,7);c.fill();c.beginPath();c.ellipse(w*0.5,h*0.95,w*0.3,h*0.25,0,0,7);c.fill();
  c.fillStyle='#000';c.fillRect(w*0.4,h*0.34+nod,w*0.2,h*0.06);c.fillStyle='rgba(200,220,255,0.7)';c.fillRect(w*0.42,h*0.35+nod,w*0.03,h*0.015);c.fillRect(w*0.52,h*0.35+nod,w*0.03,h*0.015);
  c.fillStyle='#fff';c.font='bold 90px Arial';c.textAlign='center';c.globalAlpha=0.85;c.fillText('?',w*0.5,h*0.47+nod);c.globalAlpha=1;
  for(let k=0;k<6;k++){const y=((t*173+k*97)%h);c.fillStyle='rgba(255,255,255,0.12)';c.fillRect(0,y,w,4+k%3*3)}
  const sh=(Math.sin(t*31)>0.85)?14:0;if(sh){const im=c.getImageData(0,h*0.3,w,40);c.putImageData(im,sh,h*0.3)}}
 if(ch){c.fillStyle='#7cff7c';c.font='bold 34px monospace';c.textAlign='right';c.fillText(ch,w-16,44)}
 c.globalAlpha=0.16;for(let y=0;y<h;y+=4){c.fillStyle='#000';c.fillRect(0,y,w,2)}c.globalAlpha=1}
S.pirate={build(){const sc=new T.Scene();sc.background=new T.Color(0x07080c);sc.fog=new T.Fog(0x07080c,10,60);
  const cv=document.createElement('canvas');cv.width=512;cv.height=384;const ctx=cv.getContext('2d');const tt=new T.CanvasTexture(cv);tt.colorSpace=T.SRGBColorSpace;
  // ===== ROOM =====
  const RM=new T.Group();sc.add(RM);
  const fl=new T.Mesh(new T.PlaneGeometry(14,14),M(0x2a2420));fl.rotation.x=-Math.PI/2;RM.add(fl);
  const wl=new T.Mesh(new T.PlaneGeometry(14,6),M(0x3a3a46));wl.position.set(0,3,-2.2);RM.add(wl);
  const stand=new T.Mesh(new T.BoxGeometry(1.9,0.7,0.9),M(0x3b2a1c));stand.position.set(0,0.35,-1.6);RM.add(stand);
  const box=new T.Mesh(new T.BoxGeometry(1.7,1.3,1.1),M(0x2e241c,{roughness:0.6}));box.position.set(0,1.35,-1.6);RM.add(box);
  const scr=new T.Mesh(new T.PlaneGeometry(1.3,0.98),new T.MeshBasicMaterial({map:tt}));scr.position.set(-0.08,1.37,-1.04);RM.add(scr);
  [0.3,0.05].forEach(y=>{const k=new T.Mesh(new T.CylinderGeometry(0.05,0.05,0.04,12),M(0x999999,{metalness:0.6}));k.rotation.x=Math.PI/2;k.position.set(0.7,1.35+y,-1.04);RM.add(k)});
  const ant=new T.Group();ant.position.set(0,2.0,-1.7);[-1,1].forEach(s=>{const r=new T.Mesh(new T.CylinderGeometry(0.012,0.012,1.1,5),M(0xaaaaaa,{metalness:0.7}));r.position.set(s*0.3,0.5,0);r.rotation.z=-s*0.55;ant.add(r)});RM.add(ant);
  const sofa=new T.Group();sofa.position.set(0,0,2.2);const sb=new T.Mesh(new T.BoxGeometry(2.6,0.5,0.9),M(0x4a2e2a));sb.position.y=0.45;sofa.add(sb);const sk=new T.Mesh(new T.BoxGeometry(2.6,0.8,0.25),M(0x4a2e2a));sk.position.set(0,0.95,0.4);sofa.add(sk);RM.add(sofa);
  const viewer=person({shirt:0x6b5a3a,pants:0x2b2b33,hair:0x3a2a1a});viewer.position.set(1.0,0.1,2.15);viewer.rotation.y=Math.PI;const vu=viewer.userData;vu.lL.rotation.x=-1.5;vu.lR.rotation.x=-1.5;vu.hip.position.y=0.62;RM.add(viewer);
  const glow=new T.PointLight(0x9ab0ff,14,9,1.4);glow.position.set(0,1.4,-0.6);RM.add(glow);RM.add(new T.HemisphereLight(0x303448,0x0a0a0c,0.7));
  const lamp=new T.PointLight(0xffa860,3,6,1.5);lamp.position.set(-2.4,1.6,1.2);RM.add(lamp);
  // ===== TOWER =====
  const TW=new T.Group();sc.add(TW);const wins=[];
  const gnd=new T.Mesh(new T.PlaneGeometry(200,200),M(0x0c0e14));gnd.rotation.x=-Math.PI/2;TW.add(gnd);
  const wtex=tex((c,w,h)=>{c.fillStyle='#0b0c10';c.fillRect(0,0,w,h);for(let y=4;y<h;y+=10)for(let x=3;x<w;x+=8){if(rnd(x*7+y)>0.62){c.fillStyle=rnd(x+y*3)>0.5?'#ffd98a':'#cfe0ff';c.fillRect(x,y,4,5)}}},128,512);
  const big=new T.Mesh(new T.BoxGeometry(6,44,6),new T.MeshStandardMaterial({map:wtex,emissive:0xffffff,emissiveMap:wtex,emissiveIntensity:0.55,roughness:0.8}));big.scale.set(1,1,1);big.position.set(4,22,-10);TW.add(big);
  [-1.5,1.5].forEach(x=>{const a=new T.Mesh(new T.CylinderGeometry(0.15,0.25,9,6),M(0x222228));a.position.set(4+x,48.5,-10);TW.add(a);const r=new T.Mesh(new T.SphereGeometry(0.35,8,6),E(0xff2020));r.position.set(4+x,53.2,-10);TW.add(r);wins.push(r)});
  for(let i=0;i<14;i++){const hh=6+rnd(i)*16,ww=3+rnd(i+9)*3;const b=new T.Mesh(new T.BoxGeometry(ww,hh,ww),new T.MeshStandardMaterial({map:wtex,emissive:0xffffff,emissiveMap:wtex,emissiveIntensity:0.4,roughness:0.8}));b.position.set(-22+i*3.6,hh/2,-4-rnd(i+3)*16);if(Math.abs(b.position.x-4)<5&&b.position.z<-6)b.position.z=-24;TW.add(b)}
  const roof=new T.Mesh(new T.BoxGeometry(5,8,5),M(0x1a1c24));roof.position.set(-9,4,6);TW.add(roof);
  const dish=new T.Group();dish.position.set(-9,8.9,6);const bowl=new T.Mesh(new T.SphereGeometry(1.0,16,8,0,Math.PI*2,0,Math.PI*0.32),M(0xd8d8d8,{metalness:0.4,roughness:0.4,side:T.DoubleSide}));bowl.rotation.x=-Math.PI/2;dish.add(bowl);const pole=new T.Mesh(new T.CylinderGeometry(0.08,0.08,1.2,6),M(0x777777));pole.position.y=-0.6;dish.add(pole);
  dish.lookAt(4,48,-10);TW.add(dish);
  const rings=[];for(let i=0;i<6;i++){const r=new T.Mesh(new T.TorusGeometry(1,0.06,6,40),new T.MeshBasicMaterial({color:0xff3030,transparent:true}));TW.add(r);rings.push(r)}
  TW.add(new T.HemisphereLight(0x2a3a60,0x050508,0.8));const moon=new T.DirectionalLight(0x8090c0,0.6);moon.position.set(-10,30,20);TW.add(moon);
  return {sc,c:cam(50),RM,TW,cv,ctx,tt,scr,glow,wins,rings,dish}},
 upd(o,lt,d,t,p){const k=eio(lt/d);const m=p.mode||'room';const G=m=='tower'?'TW':'RM';o.RM.visible=G=='RM';o.TW.visible=G=='TW';o.c.fov=50;o.sc.fog.far=G=='TW'?220:60;o.sc.fog.near=G=='TW'?40:10;
  if(G=='RM'){let st=p.state||'mask';if(p.swap!=null&&lt<p.swap)st=p.from||'news';tvDraw(o.ctx,512,384,st,t,p.ch||'');o.tt.needsUpdate=true;o.glow.intensity=10+Math.sin(t*23)*3;o.glow.color.setHex(st=='static'?0xc0c0c0:st=='news'?0x7aa0ff:0x9a9ab0);
   if(m=='screen'){o.c.position.copy(lv([-0.08,1.2,2.3],[-0.08,1.25,1.55],k));o.c.lookAt(-0.08,1.37,-1.04)}
   else{o.c.position.copy(lv([-1.4,3.0,5.4],[-0.9,2.7,4.3],k));o.c.lookAt(0.1,2.1,-1.0)}return}
  o.wins.forEach((w,i)=>w.visible=Math.sin(t*4+i)>-0.2);
  const A=o.dish.position,B=V(4,47,-10);o.rings.forEach((r,i)=>{const f=((t*0.55+i/6)%1);r.position.copy(A.clone().lerp(B,f));r.lookAt(B);r.scale.setScalar(0.6+f*2.2);r.material.opacity=(1-f)*0.95});
  o.c.position.copy(lv([-30,4,44],[-26,7,38],k));o.c.lookAt(-2,24,-6)}};
const OBJ={};
window.T3render=(p,lt,d,t)=>{if(!R)init();const s=p.scene;if(!OBJ[s])OBJ[s]=S[s].build();const o=OBJ[s];S[s].upd(o,lt,d,t,p);R.render(o.sc,o.c);return {cv:R.domElement,labels:o.labels}};
})();
