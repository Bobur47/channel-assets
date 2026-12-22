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
// ---------- bug catcher -> monster game (own designs, no game characters) ----------
const skMead=skyG('#7fd8ff','#fff4c8'),skDusk=skyG('#ff9a5a','#ffe0b0'),skLab2=skyG('#1a1a4a','#4a3a9a',true);
function beetle(col,s=1){const g=G();const bd=new THREE.Mesh(new THREE.SphereGeometry(1,18,14),M(col,{roughness:.3,metalness:.2}));bd.scale.set(1,.6,1.35);g.add(bd);
  const ln=rbox(.08,.62,2.6,0x14141a,.02);ln.position.set(0,.55,0);g.add(ln);
  const hd=new THREE.Mesh(new THREE.SphereGeometry(.55,14,10),M(0x1a1a22));hd.position.set(0,.05,1.45);g.add(hd);
  for(const x of[-.22,.22]){const e=new THREE.Mesh(new THREE.SphereGeometry(.14,8,6),new THREE.MeshBasicMaterial({color:0xffffff}));e.position.set(x,.3,1.85);g.add(e);
    const an=new THREE.Mesh(new THREE.CylinderGeometry(.04,.04,1.3,5),M(0x1a1a22));an.position.set(x*2.6,.75,2.1);an.rotation.set(.9,0,x*-2);g.add(an);}
  const legs=[];for(const sx of[-1,1])for(const z of[-.6,0,.6]){const l=new THREE.Mesh(new THREE.CylinderGeometry(.06,.06,1.3,5),M(0x1a1a22));l.position.set(sx*1.05,-.3,z);l.rotation.z=sx*1.0;g.add(l);legs.push(l);}
  g.userData.legs=legs;g.scale.setScalar(s);scene.add(g);return g;}
function crawl(b,t){b.userData.legs.forEach((l,i)=>l.rotation.x=Math.sin(t*14+i*1.3)*.35);}
const BCOL=[0xff3d5a,0x2fc6b5,0xffd23f,0x8b5bff,0x3dff8a,0xff8a2f];
const bugs=[...Array(10)].map((_,i)=>beetle(BCOL[i%6],.8));
const GLOW=beetle(0x5ff5ff,.9);GLOW.children[0].material.emissive=new THREE.Color(0x2fc6b5);GLOW.children[0].material.emissiveIntensity=.9;
// meadow
const MEAD=G();{const f=rbox(90,1,70,0x6ccf5a,.05);f.position.y=-2;MEAD.add(f);
  for(let i=0;i<120;i++){const c=new THREE.Mesh(new THREE.ConeGeometry(.35,1.6+rnd(i)*1.6,5),M(i%3?0x4aae3a:0x8ae26a));c.position.set((rnd(i+3)-.5)*60,-1,(rnd(i+11)-.5)*40-4);MEAD.add(c);}
  for(let i=0;i<5;i++){const tr=G(MEAD);const tk=new THREE.Mesh(new THREE.CylinderGeometry(.6,.8,7,8),M(0x7a4a2a));tk.position.y=2;tr.add(tk);const cr=new THREE.Mesh(new THREE.SphereGeometry(4,14,10),M(0x3a9a3a));cr.position.y=7.5;tr.add(cr);tr.position.set(-26+i*13,-1.5,-22-rnd(i)*6);}}
const grass=MEAD.children.filter(c=>c.geometry&&c.geometry.type==='ConeGeometry');
// houses that grow over the field
const HOUSES=[...Array(9)].map((_,i)=>{const h=G();const hh=5+rnd(i+4)*9;const b=rbox(6,hh,6,[0xe8e2d0,0xc8d4e8,0xf0c8a0][i%3],.15);b.position.y=hh/2;h.add(b);
  for(let r=0;r<Math.floor(hh/3);r++)for(const x of[-1.5,1.5]){const w=plane(1.2,1.3,tex(8,8,(c,w,h)=>{c.fillStyle='#9fd4ff';c.fillRect(0,0,w,h)}));w.position.set(x,2+r*3,3.02);h.add(w);}
  const rf=new THREE.Mesh(new THREE.ConeGeometry(4.6,3,4),M(0xb8432a));rf.rotation.y=Math.PI/4;rf.position.y=hh+1.5;h.add(rf);h.userData.i=i;return h;});
// boy with net + jar
const BOY=human({shirt:0xffd23f,pants:0x2a6aff,hair:0x1a1a1a});scene.add(BOY);
const NET=G(BOY.userData.aR);{const st=new THREE.Mesh(new THREE.CylinderGeometry(.1,.1,5,6),M(0x8a5a2a));st.position.y=-3.5;NET.add(st);
  const rim=new THREE.Mesh(new THREE.TorusGeometry(1.3,.1,6,20),M(0xdddddd));rim.position.y=-7;NET.add(rim);
  const bag=new THREE.Mesh(new THREE.ConeGeometry(1.25,2.2,14,1,true),new THREE.MeshStandardMaterial({color:0xffffff,transparent:true,opacity:.55,side:THREE.DoubleSide}));bag.position.set(0,-7,-1.1);bag.rotation.x=-Math.PI/2;NET.add(bag);}
const JAR=G();{const j=new THREE.Mesh(new THREE.CylinderGeometry(1.4,1.4,3,16,1,true),new THREE.MeshStandardMaterial({color:0xcfefff,transparent:true,opacity:.35,side:THREE.DoubleSide}));JAR.add(j);const lid=new THREE.Mesh(new THREE.CylinderGeometry(1.5,1.5,.4,16),M(0xff3d5a));lid.position.y=1.7;JAR.add(lid);}
const jarBugs=[0,1,2].map(i=>{const b=beetle(BCOL[i+2],.35);JAR.add(b);return b;});
const sign=plane(9,2.4,tex(420,112,(c,w,h)=>{c.fillStyle='#ffd23f';c.beginPath();c.roundRect(4,4,w-8,h-8,24);c.fill();ctxText(c,'ДОКТОР ЖУК',w/2,h/2+3,40,'#14235c',null)}));scene.add(sign);
// handhelds + cable (own design: wide, orange & teal)
function handheld(col){const g=G();g.add(rbox(7,4.4,1.2,col,.5));const s=plane(3.6,2.8,scrT);s.position.set(0,.1,.62);g.add(s);
  const dp=rbox(1.3,.42,.3,0x14235c,.1);dp.position.set(-2.6,0,.65);g.add(dp);const dp2=rbox(.42,1.3,.3,0x14235c,.1);dp2.position.set(-2.6,0,.65);g.add(dp2);
  for(const [x,y] of[[2.3,.4],[2.9,-.3]]){const b=new THREE.Mesh(new THREE.CylinderGeometry(.33,.33,.3,12),M(0xff3d5a));b.rotation.x=Math.PI/2;b.position.set(x,y,.65);g.add(b);}return g;}
const scrT=tex(256,200,(c,w,h)=>{c.fillStyle='#1a2a4a';c.fillRect(0,0,w,h);c.fillStyle='#3dff8a';for(let i=0;i<5;i++)c.fillRect(30+i*42,150,26,26);ctxText(c,'ЖУКИ',w/2,70,54,'#ffd23f',null)});
const HH1=handheld(0xff8a2f),HH2=handheld(0x2fc6b5);
const CURVE=new THREE.CatmullRomCurve3([new THREE.Vector3(-1.6,7.6,.3),new THREE.Vector3(-.5,6,1.5),new THREE.Vector3(1.5,5.7,2.2),new THREE.Vector3(3.5,5.6,1.5),new THREE.Vector3(4.6,4.4,.3)]);
const CABLE=new THREE.Mesh(new THREE.TubeGeometry(CURVE,60,.22,8),M(0x2a2a35));scene.add(CABLE);
// desk scene
const office=mkRoom(0x3a2a6a,0x2a2a4a);const DESK=mkDesk();scene.add(DESK);const DEV=coder();scene.add(DEV);
const bub=plane(7,5.5,tex(400,320,(c,w,h)=>{c.fillStyle='#fff';c.beginPath();c.roundRect(8,8,w-16,h-70,60);c.fill();c.beginPath();c.moveTo(90,h-64);c.lineTo(60,h-8);c.lineTo(170,h-64);c.fill();
  c.fillStyle='#ff3d5a';c.beginPath();c.ellipse(w/2,(h-60)/2+10,70,95,0,0,7);c.fill();c.fillStyle='#14235c';c.fillRect(w/2-3,60,6,190);c.beginPath();c.arc(w/2,60,30,0,7);c.fill()}));scene.add(bub);
// kids trading
const K1=human({shirt:0xff3d5a,pants:0x2a2a3a,hair:0x6a3a1a}),K2=human({shirt:0x2a9a6a,pants:0x3a3a4a,hair:0x2a1a10});[K1,K2].forEach(o=>scene.add(o));
// years / money
const coins=[...Array(16)].map(()=>{const c=new THREE.Mesh(new THREE.CylinderGeometry(.9,.9,.25,18),M(0xffd23f,{metalness:.5,roughness:.3}));scene.add(c);return c;});
const SAFE=G();{SAFE.add(rbox(7,7,6,0x6a7a8a,.3));const d=new THREE.Mesh(new THREE.CylinderGeometry(1.3,1.3,.5,20),M(0x2a2a35));d.rotation.x=Math.PI/2;d.position.set(0,.5,3.2);SAFE.add(d);}
const calC=document.createElement('canvas');calC.width=256;calC.height=256;const calT=new THREE.CanvasTexture(calC);calT.colorSpace=THREE.SRGBColorSpace;
const CAL=G();CAL.add(rbox(6.4,7,.4,0xffffff,.1));{const p=plane(6,6,calT);p.position.set(0,-.3,.22);CAL.add(p);const tp=rbox(6.4,1.4,.5,0xff3d5a,.1);tp.position.set(0,3.4,.05);CAL.add(tp);}
const B=bot();scene.add(B);
const BNET=G(B.userData.aR);{const st=new THREE.Mesh(new THREE.CylinderGeometry(.25,.25,8,6),M(0x8a5a2a));st.position.y=-6;BNET.add(st);const rim=new THREE.Mesh(new THREE.TorusGeometry(2.4,.22,6,20),M(0xdddddd));rim.position.y=-11;BNET.add(rim);}
const qs=qbub();
const SC=[[0,'hook'],[3.3,'boy'],[9.3,'city'],[12.95,'idea'],[15.75,'cable'],[22.3,'trade'],[24.15,'years'],[27.5,'end']];
const PROPS=[...bugs,GLOW,MEAD,...HOUSES,JAR,sign,HH1,HH2,CABLE,office,DESK,bub,...coins,SAFE,CAL,qs];const CAST=[B,BOY,DEV,K1,K2];
const pp=(lt,d)=>back(cl((lt-d)/.35))+.001;
function flyBugs(n,cx,cy,cz,R,t,sp=1){bugs.forEach((b,i)=>{if(i>=n)return;b.visible=true;const a=i/n*Math.PI*2+t*.7*sp;b.position.set(cx+Math.cos(a)*R,cy+Math.sin(a*2+i)*2,cz+Math.sin(a)*R*.5);b.rotation.set(.3,-a,0);crawl(b,t);b.scale.setScalar(.8);});}
function update(t){const {id,lt}=begin(t);scene.background=skMead;BNET.visible=false;if(id!=='city')grass.forEach(g=>g.scale.setScalar(1));
  if(id==='hook'){MEAD.visible=true;place(BOY,-3,0,0,.35,1);idle(BOY,t);BOY.userData.aR.rotation.set(0,0,2.2+Math.sin(t*5)*.6);
    flyBugs(8,-2,7,0,8,t,1.3);place(B,6,0,6,-.5,.36);idle(B,t);hop(B,t,4,.8);orbit(0,5.5,0,15,Math.sin(lt*.4)*.2+.15,.35);}
  if(id==='boy'){MEAD.visible=true;place(BOY,0,0,0,0,1);walk(BOY,t,.5,.6);BOY.userData.aR.rotation.set(0,0,1.6+Math.sin(t*3)*.9);
    place(JAR,-4,1.5,3,0,1);jarBugs.forEach((b,i)=>{b.position.set(Math.sin(t*2+i*2)*.6,-.6+i*.5,Math.cos(t*2+i*2)*.6);b.rotation.y=t*2+i;crawl(b,t);});
    flyBugs(6,1,8,-2,9,t);
    place(B,7,0,5,-.6,.34);idle(B,t);if(lt>5)cheer(B,t);orbit(0,6,0,16,Math.sin(lt*.25)*.3,.4);}
  if(id==='city'){MEAD.visible=true;scene.background=skDusk;const k=eo(cl(lt/2));
    HOUSES.forEach((h,i)=>{h.visible=true;const x=(i%5-2)*9+(i>4?4.5:0),z=i>4?-12:-3;h.position.set(x,-1.5,z);h.rotation.set(0,0,0);h.scale.set(1,Math.max(.01,eo(cl((lt-i*.18)/.6))),1);});
    grass.forEach((g,i)=>g.scale.setScalar(Math.max(.01,1-k)));
    bugs.forEach((b,i)=>{if(i>=7)return;b.visible=lt<3.2;b.position.set((i-3)*4,3+lt*3+i*.4,6);b.rotation.set(.3,t+i,0);b.scale.setScalar(.8*Math.max(.01,1-cl((lt-1.8)/1.2)));crawl(b,t);});
    place(BOY,0,0,8,0,1);sad(BOY);idle(BOY,t,.3);place(B,6,0,9,-.4,.32);sad(B);orbit(0,6,0,22,Math.sin(lt*.25)*.15,.55);}
  if(id==='idea'){scene.background=skLab2;office.visible=true;place(DESK,0,-1.5,0,0,1);place(DEV,0,0,-3.6,0,1);idle(DEV,t);typing(DEV,t);
    bub.visible=true;bub.position.set(-4.5,12,0);bub.scale.setScalar(pp(lt,.4));bub.rotation.z=Math.sin(t*2)*.05;
    GLOW.visible=lt>1.2;GLOW.position.set(3,2.6+Math.abs(Math.sin(t*4))*.4,2);GLOW.rotation.set(0,t*1.5,0);GLOW.scale.setScalar(.6*pp(lt,1.2));crawl(GLOW,t);
    place(B,5,0,3,-.5,.3);idle(B,t);if(lt>1.4)cheer(B,t);orbit(0,6.5,0,15,Math.sin(lt*.3)*.15+.1,.45);bub.lookAt(cam.position);}
  if(id==='cable'){scene.background=skLab2;office.visible=true;place(HH1,-3,9.2,0,.15,.8);place(HH2,3.6,2.8,0,-.15,.8);HH1.rotation.z=.12;HH2.rotation.z=-.12;
    CABLE.visible=lt>.8;CABLE.scale.set(1,1,1);const u=cl((lt-2.4)/3.6);GLOW.visible=lt>2.2;const p=CURVE.getPointAt(Math.min(.999,u)),q=CURVE.getPointAt(Math.min(1,u+.01));
    GLOW.position.copy(p);GLOW.position.y+=.75;GLOW.lookAt(q.x,q.y+.75,q.z);GLOW.scale.setScalar(.55*pp(lt,2.2));crawl(GLOW,t);
    place(B,-3.2,0,4,.3,.28);idle(B,t);B.userData.body.rotation.y=(u-.5)*1.4;orbit(.3,6.5,0,13,Math.sin(lt*.2)*.12,.3);}
  if(id==='trade'){MEAD.visible=true;place(K1,-4.5,0,0,.9,1);place(K2,4.5,0,0,-.9,1);idle(K1,t);idle(K2,t+1);K1.userData.aR.rotation.set(-1.3,0,0);K2.userData.aL.rotation.set(-1.3,0,0);
    const u=(Math.sin(lt*2.2)*.5+.5);GLOW.visible=true;GLOW.position.set(-3+6*u,4.5+Math.sin(u*Math.PI)*3,1.5);GLOW.rotation.set(0,u>.5?-1.6:1.6,0);GLOW.scale.setScalar(.8);crawl(GLOW,t);
    place(B,0,0,6,0,.3);idle(B,t);if(lt>.8)cheer(B,t);orbit(0,5,0,14,Math.sin(lt*.3)*.2,.4);}
  if(id==='years'){scene.background=skyOff;office.visible=true;place(CAL,-5,8,-2,.2,1);const yr=1+Math.min(5,Math.floor(lt/.45));const c=calC.getContext('2d');c.fillStyle='#fff';c.fillRect(0,0,256,256);ctxText(c,'ГОД',128,60,40,'#14235c',null);ctxText(c,String(yr),128,160,130,yr>5?'#ff3d5a':'#14235c',null);calT.needsUpdate=true;
    place(SAFE,4,2,-1,-.3,.8);coins.forEach((cn,i)=>{const k=((lt*1.2+i/16)%1);cn.visible=lt>1;cn.position.set(4+Math.sin(i)*2,1+(1-k)*4-k*4,2+Math.cos(i)*1.5);cn.rotation.set(t*3+i,0,t*2);cn.scale.setScalar(Math.max(.01,1-k));});
    place(B,1,0,6,0,.34);idle(B,t,.3);sad(B);B.userData.body.rotation.z=Math.sin(t*2)*.06;orbit(0,5.5,0,17,Math.sin(lt*.3)*.12,.5);}
  if(id==='end'){MEAD.visible=true;place(B,0,0,2,0,.55);idle(B,t);BNET.visible=true;B.userData.aR.rotation.set(0,0,2.3+Math.sin(t*4)*.4);
    flyBugs(9,0,7,0,10,t,.9);orbit(0,5,0,20,Math.sin(lt*.5)*.12,1);qs.visible=true;qs.position.set(-6,10,5);qs.scale.setScalar(pp(lt,.3));qs.lookAt(cam.position);}
  finish();}
