// ---------- world ----------
function skyG(a,b,stars){return tex(16,512,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(0,0,w,h);if(stars){c.fillStyle='#fff';for(let i=0;i<80;i++)c.fillRect(rnd(i)*w,rnd(i+9)*h*.85,1.5,1.5)}})}
function mkRoom(wall,floor){const r=G();const f=rbox(80,1,56,floor,.05);f.position.y=-2;r.add(f);const w=rbox(80,44,1,wall,.02);w.position.set(0,19,-16);r.add(w);return r;}
function mkDesk(){const g=new THREE.Group();const d=rbox(13,.7,6,0x5a3a22,.1);d.position.set(0,1.6,0);g.add(d);for(const x of[-6,6]){const l=rbox(.5,3.6,.5,0x3a2a1a,.1);l.position.set(x,-.2,0);g.add(l);}
  const lid=rbox(5.4,3.6,.3,0x9aa4b4,.2);lid.position.set(0,3.9,-1.2);lid.rotation.x=.18;g.add(lid);const lg=plane(1.2,1.2,tex(64,64,(c,w,h)=>{c.fillStyle='#ffffff';c.beginPath();c.arc(32,32,26,0,7);c.fill();}));lg.position.set(0,3.95,-1.02);lg.rotation.x=.18;g.add(lg);const kb=rbox(5.4,.25,3,0x7a8494,.1);kb.position.set(0,2.05,-2.6);g.add(kb);return g;}
const qT=tex(512,420,(c,w,h)=>{c.fillStyle='#ffd23f';c.beginPath();c.roundRect(10,10,w-20,h-90,90);c.fill();c.beginPath();c.moveTo(140,h-85);c.lineTo(90,h-10);c.lineTo(230,h-85);c.fill();ctxText(c,'?',w/2,(h-80)/2+10,230,'#14235c',null)});
function qbub(){const q=plane(4,3.3,qT);scene.add(q);return q;}
function cabinet(col,scrT){const g=new THREE.Group();const b=rbox(6.4,13,5,col,.3);b.position.y=4.6;g.add(b);const bz=rbox(5.6,4.6,.4,0x14141a,.2);bz.position.set(0,8,2.4);g.add(bz);const s=plane(5,4,scrT);s.position.set(0,8,2.62);g.add(s);
  const cp=rbox(6.6,.8,3,0x2a2a35,.2);cp.position.set(0,4.4,3.2);g.add(cp);const st=new THREE.Mesh(new THREE.CylinderGeometry(.15,.15,1.2,8),M(0x2a2a30));st.position.set(-1.6,5.2,3.4);g.add(st);const ball=new THREE.Mesh(new THREE.SphereGeometry(.45,12,10),M(0xff3d5a));ball.position.set(-1.6,5.8,3.4);g.add(ball);
  for(let i=0;i<3;i++){const bt=new THREE.Mesh(new THREE.CylinderGeometry(.35,.35,.3,12),M([0xffd23f,0x3dff8a,0x5ff5ff][i]));bt.position.set(.3+i*1,4.95,3.4);g.add(bt);}const mq=rbox(6.4,1.8,1.2,0xffd23f,.2);mq.position.set(0,12,1.6);g.add(mq);return g;}
function car(col,police){const g=new THREE.Group();const b=rbox(4.4,1.5,8.4,col,.5);b.position.y=1.3;g.add(b);const top=rbox(3.8,1.4,4.2,police?0xf4f6fa:col,.5);top.position.set(0,2.7,-.4);g.add(top);
  const gl=plane(3.4,1.1,tex(8,8,(c,w,h)=>{c.fillStyle='#9fd4ff';c.fillRect(0,0,w,h)}));gl.position.set(0,2.75,1.72);g.add(gl);
  for(const [x,z] of[[-2.2,2.6],[2.2,2.6],[-2.2,-2.6],[2.2,-2.6]]){const w=new THREE.Mesh(new THREE.CylinderGeometry(.9,.9,.7,14),M(0x1a1a1a));w.rotation.z=Math.PI/2;w.position.set(x,.7,z);g.add(w);}
  if(police){const r=new THREE.Mesh(new THREE.BoxGeometry(1.4,.5,.8),new THREE.MeshBasicMaterial({color:0xff2a3a}));r.position.set(-.8,3.65,-.4);g.add(r);const bl=new THREE.Mesh(new THREE.BoxGeometry(1.4,.5,.8),new THREE.MeshBasicMaterial({color:0x2a6aff}));bl.position.set(.8,3.65,-.4);g.add(bl);g.userData.L=[r,bl];const st=rbox(4.5,.5,8.5,0x14235c,.1);st.position.y=1.3;st.scale.set(1.01,1,1.01);g.add(st);}
  return g;}
function flash(c,t){if(c.userData.L){const on=Math.floor(t*8)%2;c.userData.L[0].material.color.setHex(on?0xff2a3a:0x4a0a10);c.userData.L[1].material.color.setHex(on?0x10184a:0x2a6aff);}}
function sceneAt(t){let i=0;for(let k=0;k<SC.length;k++)if(t>=SC[k][0])i=k;return{i,id:SC[i][1],lt:t-SC[i][0],d:(SC[i+1]?SC[i+1][0]:END)-SC[i][0]};}
function place(o,x,y,z,ry=0,s){o.position.set(x,y,z);o.rotation.set(0,ry,0);if(s)o.scale.setScalar(s);o.visible=true;}
function orbit(tx,ty,tz,r,ang,h){r*=1.8;h*=1.5;cam.position.set(tx+Math.sin(ang)*r,ty+h,tz+Math.cos(ang)*r);cam.lookAt(tx,ty,tz);}
function typing(p,t){p.userData.aL.rotation.set(-1.2+Math.sin(t*18)*.12,0,0);p.userData.aR.rotation.set(-1.2-Math.sin(t*18+1)*.12,0,0);}
function punch(p,t,f,right){const u=p.userData;const k=Math.max(0,Math.sin(t*f));(right?u.aR:u.aL).rotation.set(-1.55*k,0,0);}
function sad(p){p.userData.body.rotation.x=.25;p.userData.aL.rotation.set(0,0,-.1);p.userData.aR.rotation.set(0,0,.1);}
let OV=null;let GY=-1.5,NOG=new Set();
function begin(t){const s=sceneAt(t);OV=s;GY=-1.5;NOG=new Set();PROPS.forEach(o=>o.visible=false);CAST.forEach(o=>{o.visible=false;o.userData.body.scale.set(1,1,1);o.userData.body.rotation.set(0,0,0);o.userData.body.position.y=0;});
  hemi.intensity=1.5;sun.intensity=2.3;warm.intensity=0;warm.color.setHex(0xffd9a0);scene.fog=null;return s;}
function finish(){CAST.forEach(o=>{if(o.visible&&!NOG.has(o))o.position.y=GY+o.userData.foot*o.scale.x;});sun.position.set(cam.position.x-30,50,cam.position.z+30);}
const skyDay=skyG('#5ac8ff','#e8f8ff'),skyOff=skyG('#2a2f5a','#4a4a7a'),skyNightS=skyG('#0a0a2a','#2a2a5a',true),skyFun=skyG('#3a1a6a','#ff5fa8',true),skyGold=skyG('#ff9a3a','#ffe8a0');
// ---------- mascot contest (sega) ----------
const skStage=skyG('#1a2a6a','#4a7adf'),skVil=skyG('#1a0a2a','#5a1a3a',true);
function sign(lines,bg,fg,w=8,h=4){const t=tex(420,210,(c,W2,H2)=>{c.fillStyle=bg;c.beginPath();c.roundRect(6,6,W2-12,H2-12,26);c.fill();lines.forEach((s,i)=>ctxText(c,s,W2/2,H2/2+(i-(lines.length-1)/2)*72,s.length>10?34:52,fg,null));});
  const g=G();g.add(rbox(w+.4,h+.4,.4,0x2a2a35,.2));const p=plane(w,h,t);p.position.z=.22;g.add(p);return g;}
const sContest=sign(['КОНКУРС','ТАЛИСМАНОВ'],'#ffd23f','#14235c',11,5);
const sWin=sign(['ПОБЕДА!'],'#3dff8a','#14235c',10,3.4);
const sVil=sign(['ЗЛОДЕЙ'],'#ff3d5a','#ffffff',8,3.2);
// lightning bolt
const boltS=new THREE.Shape();[[0,4],[2.2,4],[1,1.3],[2.8,1.3],[-1,-4],[.2,-.4],[-1.6,-.4]].forEach((p,i)=>i?boltS.lineTo(p[0],p[1]):boltS.moveTo(p[0],p[1]));
function bolt(col){const m=new THREE.Mesh(new THREE.ExtrudeGeometry(boltS,{depth:.6,bevelEnabled:true,bevelSize:.15,bevelThickness:.15,bevelSegments:2}),M(col,{emissive:col,emissiveIntensity:.35}));const g=G();g.add(m);return g;}
const bolt1=bolt(0x2a6aff),bolt2=bolt(0x2a6aff);
const streaks=[...Array(7)].map(()=>{const s=new THREE.Mesh(new THREE.BoxGeometry(6,.25,.25),new THREE.MeshBasicMaterial({color:0x3a8aff,transparent:true,opacity:.8}));scene.add(s);return s;});
// pedestals
function pedestal(col){const g=G();const c=new THREE.Mesh(new THREE.CylinderGeometry(3.4,3.8,3.5,28),M(col));c.position.y=1.75;g.add(c);const t=new THREE.Mesh(new THREE.CylinderGeometry(3.9,3.9,.5,28),M(0xf4f6fa));t.position.y=3.6;g.add(t);return g;}
const pedA=pedestal(0xd8432a),pedB=pedestal(0x8a8fa0),pedW=pedestal(0x2a9a6a);
function crown(){const g=G();const r=new THREE.Mesh(new THREE.CylinderGeometry(1.6,1.6,1.1,20,1,true),M(0xffd23f,{metalness:.5,roughness:.3,side:THREE.DoubleSide}));g.add(r);
  for(let i=0;i<6;i++){const a=i/6*Math.PI*2;const k=new THREE.Mesh(new THREE.ConeGeometry(.35,1,8),M(0xffd23f,{metalness:.5,roughness:.3}));k.position.set(Math.cos(a)*1.6,1,Math.sin(a)*1.6);g.add(k);}return g;}
const crn=crown();
function trophy(){const g=G();const cup=new THREE.Mesh(new THREE.CylinderGeometry(1.6,.7,2.4,24),M(0xffd23f,{metalness:.6,roughness:.25}));cup.position.y=2.6;g.add(cup);
  for(const x of[-1.7,1.7]){const h=new THREE.Mesh(new THREE.TorusGeometry(.6,.16,8,16),M(0xffd23f,{metalness:.6,roughness:.25}));h.position.set(x,2.8,0);g.add(h);}
  const st=new THREE.Mesh(new THREE.CylinderGeometry(.25,.25,1,10),M(0xffd23f,{metalness:.6}));st.position.y=1;g.add(st);const bs=rbox(2,.6,2,0x3a2a1a,.2);bs.position.y=.3;g.add(bs);return g;}
const tro=trophy();
// easels with own drawings
function easel(drawFn){const g=G();for(const x of[-1.4,1.4]){const l=rbox(.3,8,.3,0x8a5a32,.1);l.position.set(x,2.5,0);l.rotation.z=x>0?-.12:.12;g.add(l);}
  const cv=plane(4.6,4,tex(256,224,drawFn));cv.position.set(0,4.6,.25);g.add(cv);const fr=rbox(5,4.4,.2,0xf4f6fa,.1);fr.position.set(0,4.6,.1);g.add(fr);return g;}
const blank=(c,w,h)=>{c.fillStyle='#fffbe8';c.fillRect(0,0,w,h);c.strokeStyle='#14235c';c.lineWidth=5;c.beginPath();c.arc(w/2,h/2,40,0,5);c.stroke();};
const eas=[0,1,2].map(()=>easel(blank));
// swatches
const sw=[0x2fbf5a,0xd8432a,0x2a6aff].map(c=>{const g=G();g.add(rbox(4,5.4,.5,c,.2));return g;});
const bucket=G();{const b=new THREE.Mesh(new THREE.CylinderGeometry(2,1.6,3,20),M(0xb8c0cc,{metalness:.4,roughness:.4}));b.position.y=1.5;bucket.add(b);const p=new THREE.Mesh(new THREE.CylinderGeometry(1.9,1.9,.1,20),M(0x2a6aff));p.position.y=2.95;bucket.add(p);}
const puddle=new THREE.Mesh(new THREE.CircleGeometry(1,32),M(0x2a6aff,{roughness:.2}));puddle.rotation.x=-Math.PI/2;scene.add(puddle);
// candidates (own designs)
function bunny(){const g=G();const wh=0xf4f0ea;const b=new THREE.Mesh(new THREE.SphereGeometry(1.8,20,16),M(wh));b.position.y=1.8;g.add(b);const h=new THREE.Mesh(new THREE.SphereGeometry(1.3,20,16),M(wh));h.position.y=4.2;g.add(h);
  const ears=[-.55,.55].map(x=>{const p=G(g);p.position.set(x,5.2,0);const e=rbox(.6,3.2,.4,wh,.45);e.position.y=1.6;p.add(e);const inn=rbox(.3,2.4,.1,0xff9ab0,.4);inn.position.set(0,1.6,.22);p.add(inn);return p;});
  for(const x of[-.45,.45]){const e=new THREE.Mesh(new THREE.SphereGeometry(.17,8,6),M(NAVY));e.position.set(x,4.4,1.2);g.add(e);}const n=new THREE.Mesh(new THREE.SphereGeometry(.2,8,6),M(0xff7a9a));n.position.set(0,4.05,1.3);g.add(n);g.userData.ears=ears;return g;}
function armad(){const g=G();const d=new THREE.Mesh(new THREE.SphereGeometry(2.3,24,16,0,Math.PI*2,0,Math.PI/2),M(0x9a8a7a));d.scale.set(1.25,1,1);d.position.y=.6;g.add(d);
  for(let i=-2;i<=2;i++){const r=new THREE.Mesh(new THREE.TorusGeometry(2.3,.12,6,24,Math.PI),M(0x6a5a4a));r.rotation.y=Math.PI/2;r.position.set(i*.9,.6,0);r.scale.set(1,1-.06*i*i,1);g.add(r);}
  const h=new THREE.Mesh(new THREE.SphereGeometry(.8,14,10),M(0xc8b0a0));h.position.set(3,1.2,0);g.add(h);const e=new THREE.Mesh(new THREE.SphereGeometry(.14,8,6),M(NAVY));e.position.set(3.5,1.5,.55);g.add(e);
  for(const [x,z] of[[-1.6,1],[1.6,1],[-1.6,-1],[1.6,-1]]){const l=rbox(.5,.8,.5,0xc8b0a0,.3);l.position.set(x,.4,z);g.add(l);}g.rotation.order='YXZ';return g;}
function doggo(){const g=G();const br=0xb5763a;const b=rbox(4.2,2.2,2.2,br,.4);b.position.y=2.2;g.add(b);const h=rbox(2.2,2,2,br,.4);h.position.set(2.4,3.8,0);g.add(h);const sn=rbox(1,.9,1.2,0xe8c8a0,.4);sn.position.set(3.7,3.4,0);g.add(sn);
  const no=new THREE.Mesh(new THREE.SphereGeometry(.25,8,6),M(NAVY));no.position.set(4.25,3.6,0);g.add(no);for(const z of[-.6,.6]){const e=new THREE.Mesh(new THREE.SphereGeometry(.16,8,6),M(NAVY));e.position.set(3.3,4.3,z);g.add(e);const ea=rbox(.4,1.4,.7,0x6a3a1a,.4);ea.position.set(2.2,3.9,z*1.9);g.add(ea);}
  for(const [x,z] of[[-1.5,.7],[1.5,.7],[-1.5,-.7],[1.5,-.7]]){const l=rbox(.6,1.6,.6,br,.3);l.position.set(x,.8,z);g.add(l);}const tl=rbox(1.6,.4,.4,br,.4);tl.position.set(-2.6,3,0);tl.rotation.z=.6;g.add(tl);g.userData.tail=tl;return g;}
const BUN=bunny(),ARM=armad(),DOG=doggo(),BUN2=bunny(),ARM2=armad(),DOG2=doggo();
[BUN,ARM,DOG,BUN2,ARM2,DOG2].forEach(o=>o.rotation.order='YXZ');
const enemy=G();{const e=rbox(1.6,1.6,1.6,0x6a6a7a,.3);e.position.y=.8;enemy.add(e);for(const x of[-.35,.35]){const ey=new THREE.Mesh(new THREE.SphereGeometry(.16,8,6),new THREE.MeshBasicMaterial({color:0xff3d3d}));ey.position.set(x,1,.82);enemy.add(ey);}}
// rolling ball (orange/white stripes)
const ballT=tex(256,128,(c,w,h)=>{for(let i=0;i<8;i++){c.fillStyle=i%2?'#ffffff':'#ff8a1a';c.fillRect(i*w/8,0,w/8,h);}});
const ball=new THREE.Mesh(new THREE.SphereGeometry(1.8,28,20),new THREE.MeshStandardMaterial({map:ballT,roughness:.4}));scene.add(ball);
// own game box
const boxT=tex(300,380,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#1a3aaf');g.addColorStop(1,'#5ac8ff');c.fillStyle=g;c.fillRect(0,0,w,h);
  c.fillStyle='#ffd23f';c.beginPath();[[150,40],[210,40],[170,140],[230,140],[110,290],[140,180],[80,180]].forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fill();
  ctxText(c,'ХИТ',w/2,310,56,'#fff',null);ctxText(c,'1991',w/2,355,40,'#ffd23f',null);});
const gbox=G();gbox.add(rbox(7,9,2,0x1a3aaf,.3));const gbp=plane(6.2,8,boxT);gbp.position.z=1.02;gbox.add(gbp);
const stars=[...Array(12)].map(()=>{const s=new THREE.Mesh(new THREE.OctahedronGeometry(.6,0),new THREE.MeshBasicMaterial({color:0xffd23f}));scene.add(s);return s;});
const qs=qbub();
const stage=mkRoom(0x2a3a8a,0x3a2a4a),office=mkRoom(0xe8e2d0,0x7a6a5a);
const B=bot(),BOSS=suit();BOSS.userData.case&&(BOSS.userData.case.visible=false);
const A1=human({shirt:0xd8432a,pants:0x2a2a3a,hair:0x2a1a10}),A2=human({shirt:0x2a9a6a,pants:0x3a3a4a,hair:0x6a3a1a}),A3=human({shirt:0x8b5bff,pants:0x2a2a3a,hair:0x1a1a1a});
const FAT=human({shirt:0xd8432a,pants:0x2a2a3a,hair:0x6a3a1a});
{const mu=rbox(2.6,.5,.6,0x6a3a1a,.5);mu.position.set(0,4.9,1.8);FAT.userData.body.add(mu);const nose=new THREE.Mesh(new THREE.SphereGeometry(.45,10,8),M(0xf2a080));nose.position.set(0,5.4,1.9);FAT.userData.body.add(nose);
 for(const x of[-.7,.7]){const g=new THREE.Mesh(new THREE.TorusGeometry(.42,.08,6,16),M(0x14235c));g.position.set(x,5.9,1.85);FAT.userData.body.add(g);}FAT.userData.hair.visible=false;}
[B,BOSS,A1,A2,A3,FAT].forEach(o=>scene.add(o));
const SC=[[0,'hook'],[4.25,'rival'],[7.9,'contest'],[10.7,'cands'],[16.9,'winner'],[20.25,'color'],[23.08,'villain'],[25.98,'release'],[28.85,'end']];
const PROPS=[sContest,sWin,sVil,bolt1,bolt2,...streaks,pedA,pedB,pedW,crn,tro,...eas,...sw,bucket,puddle,BUN,ARM,DOG,BUN2,ARM2,DOG2,enemy,ball,gbox,...stars,qs,stage,office];const CAST=[B,BOSS,A1,A2,A3,FAT];
const pp=(lt,d)=>back(cl((lt-d)/.35))+.001;
function fat(){FAT.userData.body.scale.set(1.5,1,1.35);}
function run(o,t,x0,v,spd){}
function update(t){const {id,lt}=begin(t);scene.background=skStage;
  if(id==='hook'){stage.visible=true;const x=-16+lt*7.5;place(B,x,0,2,Math.PI/2,.55);walk(B,t,2.2,1.3);
    streaks.forEach((s,i)=>{s.visible=true;s.position.set(x-4-(i%3)*2.5-rnd(i)*2,1+i*1.1,2+(i%2)*1.5);s.scale.x=.6+rnd(i+3);s.material.opacity=.4+.4*Math.sin(t*12+i);});
    place(bolt1,-5,7,-6,Math.sin(t*2)*.3,back(cl(lt/.4))*1.1+.001);place(pedW,8,-1.5,-6,0,1);place(tro,8,2.6,-6,t,1.2);
    orbit(x*.8,4,0,26,Math.sin(lt*.4)*.15,.6);}
  if(id==='rival'){stage.visible=true;place(pedA,-7,-1.5,-2,0,1);place(crn,-7,3.6+.6,-2,t*.6,1);crn.position.y=3.8+Math.sin(t*3)*.2;
    place(pedB,7,-1.5,-2,0,1);qs.visible=true;qs.position.set(7,7.5,-2);qs.scale.setScalar(pp(lt,1.2)*1.1);
    place(B,0,0,5,lt<1.9?-.6:.6,.5);idle(B,t);if(lt>1.9)sad(B);orbit(0,4,0,24,Math.sin(lt*.3)*.15,1);qs.lookAt(cam.position);}
  if(id==='contest'){scene.background=skyOff;office.visible=true;
    place(BOSS,0,0,-2,0,1);idle(BOSS,t);if(lt>.8)wave(BOSS,t);
    [A1,A2,A3].forEach((a,i)=>{const x=(i-1)*9;place(eas[i],x+1.5,-1.5,3,-.2*(i-1),1);place(a,x-1.8,0,5,.9,1);idle(a,t+i);if(lt>1.2)a.userData.aR.rotation.set(-1.3+Math.sin(t*6+i)*.3,0,0);});
    orbit(0,6,0,34,Math.sin(lt*.3)*.12,1.6);}
  if(id==='cands'){stage.visible=true;const xs=[-10,-4,1.5,7.5];
    place(BUN,xs[0],-1.5,0,.3,pp(lt,1.1)*1.05);place(ARM,xs[1],-1.5,0,-Math.PI/2+.4,pp(lt,3.3)*.95);place(DOG,xs[2],-1.5,0,-Math.PI/2+.5,pp(lt,4.1)*.9);
    place(FAT,xs[3],0,0,-.3,pp(lt,5.25));fat();idle(FAT,t);
    const g=cl((lt-2.1)/.5)-cl((lt-3.2)/.4);BUN.userData.ears.forEach((e,i)=>e.rotation.set(g*1.9,0,(i?-.15:.15)+(1-g)*.0));
    place(enemy,xs[0],-1.5+g*3.5,4.5-g*1.2,0,lt>1.8?1:.001);DOG.userData.tail.rotation.z=.6+Math.sin(t*14)*.4;
    if(FAT.visible&&FAT.scale.x<.05)FAT.visible=false;
    const fx=lt<3?xs[0]:lt<5?0:2;orbit(lt<3?fx*.6:-1,4,0,lt<3?17:31,Math.sin(lt*.3)*.1,lt<3?.5:.9);}
  if(id==='winner'){stage.visible=true;place(pedW,-5,-1.5,-4,0,1);place(tro,-5,2.6,-4,t*.8,1.3);place(sWin,-5,9.5,-4,0,pp(lt,.1));
    const k=cl((lt-1.2)/2);const x=-14+k*30;ball.visible=lt>1.1;ball.scale.setScalar(lt<1.3?cl((lt-1.1)/.2)+.001:1);ball.position.set(lt<1.3?-14:x,.3,4);ball.rotation.set(0,0,-x/1.8);
    streaks.forEach((s,i)=>{s.visible=k>0&&k<1;s.position.set(x-4-(i%3)*2-rnd(i)*2,-1+i*.55,4+(i%2)*.6);s.scale.x=.5+rnd(i+3);});
    place(B,8,0,-2,-.5,.5);idle(B,t);if(lt>2.2)cheer(B,t);orbit(0,4,0,26,Math.sin(lt*.3)*.12+.1,.9);}
  if(id==='color'){office.visible=true;scene.background=skyOff;sw.forEach((s,i)=>{const pick=i===2&&lt>.8;place(s,(i-1)*6,4+(pick?eo(cl((lt-.8)/.5))*2:0),-4+(pick?eo(cl((lt-.8)/.5))*4:0),0,pick?1+.35*eo(cl((lt-.8)/.5)):1);});
    place(bucket,7,-1.5,4,0,1);const tip=eo(cl((lt-1.2)/.6));bucket.rotation.z=tip*1.3;puddle.visible=tip>.1;puddle.position.set(4.5,-1.45,4);puddle.scale.setScalar(.5+tip*3+cl(lt-1.8)*1.2);
    place(bolt2,-7,5,2,Math.sin(t*2)*.3,pp(lt,1.8)*.8);place(B,0,0,6,0,.5);idle(B,t);if(lt>1.9)cheer(B,t);orbit(0,4,0,24,Math.sin(lt*.3)*.12,1);}
  if(id==='villain'){scene.background=skVil;stage.visible=true;hemi.intensity=.7;warm.intensity=900;warm.color.setHex(0xff2a4a);warm.position.set(0,12,8);
    place(FAT,0,0,0,0,1.15);fat();idle(FAT,t);if(lt>1)cheer(FAT,t);
    place(B,8,0,5,-.6,.45);idle(B,t);sad(B);orbit(0,5,0,22,Math.sin(lt*.3)*.12,.9);}
  if(id==='release'){scene.background=skyGold;place(gbox,-2,5,0,Math.sin(lt*1.2)*.25,back(cl(lt/.5))+.001);place(B,7,0,5,-.4,.45);idle(B,t);if(lt>.9)cheer(B,t);
    stars.forEach((s,i)=>{s.visible=lt>.4;const a=i/12*Math.PI*2+t*1.5;s.position.set(Math.cos(a)*7-2,5+Math.sin(a*2)*3,Math.sin(a)*3+1);s.rotation.y=t*3;});
    orbit(0,5,0,24,Math.sin(lt*.3)*.12,1);}
  if(id==='end'){stage.visible=true;place(B,0,0,4,0,.6);idle(B,t);wave(B,t);place(BUN2,-9,-1.5,0,.4,1);place(ARM2,-3.5,-1.5,-3,-Math.PI/2+.6,.85);place(DOG2,7,-1.5,0,-Math.PI/2-.4,.85);
    DOG2.userData.tail.rotation.z=.6+Math.sin(t*14)*.4;BUN2.userData.ears.forEach((e,i)=>e.rotation.set(Math.sin(t*3+i)*.15,0,i?-.15:.15));
    orbit(0,5,0,22,Math.sin(lt*.6)*.12,1.2);qs.visible=true;qs.position.set(3.5,9.5,6);qs.scale.setScalar(back(cl((lt-.3)/.4))+.001);qs.lookAt(cam.position);}
  finish();}
