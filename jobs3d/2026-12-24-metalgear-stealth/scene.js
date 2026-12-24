// ---------- stealth born from weak hardware (own designs, no game characters/logos) ----------
const skYard=skyG('#1a2a4a','#5a7a9a',true),skCine=skyG('#0a0a14','#1a1a2a'),skRoom=skyG('#2a3a5a','#6a7aa0');
// military yard
const YARD=G();{const f=rbox(120,1,90,0x8a8a72,.05);f.position.y=-2;YARD.add(f);
  for(const [x,z,w,d] of[[0,-26,90,2],[-44,0,2,54],[44,0,2,54]]){const wl=rbox(w,7,d,0x5a6a5a,.1);wl.position.set(x,1.5,z);YARD.add(wl);}
  const tw=G();const leg=rbox(1,16,1,0x3a3a3a,.05);for(const [x,z] of[[-2,-2],[2,-2],[-2,2],[2,2]]){const l=leg.clone();l.position.set(x,6,z);tw.add(l);}
  const cab=rbox(7,4,7,0x4a5a4a,.2);cab.position.y=15;tw.add(cab);const lamp=new THREE.Mesh(new THREE.SphereGeometry(1,12,10),new THREE.MeshBasicMaterial({color:0xfff2a0}));lamp.position.set(0,15,4);tw.add(lamp);tw.position.set(-24,-2,-18);YARD.add(tw);}
function crate(s=1){const g=G();const b=rbox(4.6*s,4.6*s,4.6*s,0xa8743a,.15);g.add(b);const st=rbox(4.8*s,.6*s,4.8*s,0x6a4420,.05);st.position.y=1.4*s;g.add(st);const st2=st.clone();st2.position.y=-1.4*s;g.add(st2);return g;}
const CR=[crate(),crate(),crate(1.2),crate(),crate(.9)];
const crPos=[[-6,1,4],[-1.5,1,4.5],[6,1.2,-3],[-12,1,-6],[12,.9,6]];
function guard(){const g=helper(0x6a7a5a);const cone=new THREE.Mesh(new THREE.ConeGeometry(4.5,14,20,1,true),new THREE.MeshBasicMaterial({color:0xfff27a,transparent:true,opacity:.28,side:THREE.DoubleSide,depthWrite:false}));
  cone.rotation.x=-Math.PI/2;cone.position.set(0,.2,8);g.add(cone);g.userData.cone=cone;const hat=rbox(2.8,.5,2.8,0x3a4a2a,.1);hat.position.y=1.5;g.add(hat);return g;}
const G1=guard(),G2=guard();scene.add(G1);scene.add(G2);
const EXC=plane(2.2,3.2,tex(128,190,(c,w,h)=>{ctxText(c,'!',w/2,h/2,170,'#ff3d3d','#14235c',.12)}),{transparent:true});
// retro computer
const scrC=document.createElement('canvas');scrC.width=320;scrC.height=240;const scrT=new THREE.CanvasTexture(scrC);scrT.colorSpace=THREE.SRGBColorSpace;
const PC=G();{const base=rbox(8,1.8,6,0xe6dcc0,.2);base.position.y=.9;PC.add(base);const mon=rbox(7,5.6,5,0xddd2b4,.4);mon.position.set(0,4.6,-.4);PC.add(mon);
  const bz=rbox(6,4.6,.3,0x2a2a2a,.15);bz.position.set(0,4.7,2.15);PC.add(bz);const sc=plane(5.4,4,scrT);sc.position.set(0,4.7,2.32);PC.add(sc);
  const kb=rbox(8,.6,2.6,0xd8ccae,.15);kb.position.set(0,.3,4.6);kb.rotation.x=.1;PC.add(kb);for(let i=0;i<10;i++){const k=rbox(.55,.25,.55,0x8a8270,.05);k.position.set(-3.3+i*.73,.7,4.4);PC.add(k);}
  const lbl=plane(3.4,.7,tex(256,52,(c,w,h)=>{c.fillStyle='#ff3d5a';c.beginPath();c.roundRect(2,2,w-4,h-4,10);c.fill();ctxText(c,'ЭМ-ЭС-ИКС 2',w/2,h/2+2,28,'#fff',null)}));lbl.position.set(0,1,3.02);PC.add(lbl);}
const DESK=G();{const t=rbox(16,.7,8,0x6a4a2a,.1);t.position.y=1.4;DESK.add(t);for(const x of[-7,7])for(const z of[-3,3]){const l=rbox(.5,3.4,.5,0x3a2a1a,.05);l.position.set(x,-.4,z);DESK.add(l);}}
const ROOM=mkRoom(0x4a5a7a,0x7a6a5a);
const CAL=plane(5,6,tex(256,300,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.fillStyle='#ff3d5a';c.fillRect(0,0,w,80);ctxText(c,'ГОД',w/2,42,40,'#fff',null);ctxText(c,'1987',w/2,190,84,'#14235c',null)}));
const PAPER=plane(5.6,7,tex(280,350,(c,w,h)=>{c.fillStyle='#fff8e6';c.fillRect(0,0,w,h);ctxText(c,'ЗАДАНИЕ',w/2,50,36,'#ff3d5a',null);c.fillStyle='#c8c0b0';for(let i=0;i<3;i++)c.fillRect(30,90+i*22,w-60,8);
  ctxText(c,'ВОЕННАЯ',w/2,210,44,'#14235c',null);ctxText(c,'ИГРА',w/2,270,48,'#14235c',null)}),{side:THREE.DoubleSide});
const BOSS=suit();BOSS.userData.case.visible=false;scene.add(BOSS);
// cinema
const SCREEN=plane(26,15,tex(520,300,(c,w,h)=>{c.fillStyle='#d8d0b8';c.fillRect(0,0,w,h);c.fillStyle='#4a4a40';c.fillRect(0,h-70,w,70);
  c.strokeStyle='#2a2a24';c.lineWidth=4;for(let x=10;x<w;x+=26){c.beginPath();c.moveTo(x,h-70);c.lineTo(x,h-170);c.stroke();}c.beginPath();c.moveTo(0,h-160);c.lineTo(w,h-160);c.moveTo(0,h-120);c.lineTo(w,h-120);c.stroke();
  c.fillStyle='#2a2a24';c.fillRect(w-120,40,16,h-110);c.fillRect(w-150,30,76,40);c.fillStyle='rgba(255,250,200,.6)';c.beginPath();c.moveTo(w-112,50);c.lineTo(80,h-60);c.lineTo(200,h-60);c.fill();
}));
const REEL=G();{for(const z of[-.3,.3]){const d=new THREE.Mesh(new THREE.CylinderGeometry(2.4,2.4,.25,24),M(0x2a2a35,{metalness:.6,roughness:.3}));d.rotation.x=Math.PI/2;d.position.z=z;REEL.add(d);}
  for(let i=0;i<5;i++){const h=new THREE.Mesh(new THREE.CylinderGeometry(.5,.5,.9,10),M(0xcccccc));h.rotation.x=Math.PI/2;const a=i/5*Math.PI*2;h.position.set(Math.cos(a)*1.4,Math.sin(a)*1.4,0);REEL.add(h);}}
const BEAM=new THREE.Mesh(new THREE.ConeGeometry(9,36,24,1,true),new THREE.MeshBasicMaterial({color:0xfff6c8,transparent:true,opacity:.12,side:THREE.DoubleSide,depthWrite:false}));
const BULB=G();{const g=new THREE.Mesh(new THREE.SphereGeometry(1.3,16,12),new THREE.MeshBasicMaterial({color:0xffe14a}));BULB.add(g);const s=rbox(1,1,1,0x9a9aa0,.1);s.position.y=-1.4;BULB.add(s);}
// genre box
const BOX=G();BOX.add(rbox(7,9,1.8,0x2a3a2a,.2));{const p=plane(6.2,8.2,tex(256,340,(c,w,h)=>{c.fillStyle='#14235c';c.fillRect(0,0,w,h);ctxText(c,'НОВЫЙ',w/2,50,38,'#ffd23f',null);ctxText(c,'ЖАНР',w/2,100,44,'#ffd23f',null);
  c.fillStyle='#3a4a3a';c.fillRect(60,140,136,100);c.fillStyle='#a8743a';c.fillRect(80,170,96,70);ctxText(c,'?',128,196,56,'#fff',null);ctxText(c,'СТЕЛС',w/2,290,52,'#3dff8a',null)}));p.position.z=.92;BOX.add(p);}
const PED=new THREE.Mesh(new THREE.CylinderGeometry(5,5.6,2,24),M(0xffd23f,{metalness:.4,roughness:.3}));
const stars=[...Array(16)].map((_,i)=>{const s=new THREE.Mesh(new THREE.OctahedronGeometry(.6),new THREE.MeshBasicMaterial({color:[0xffd23f,0x3dff8a,0xff5fa8,0x5ff5ff][i%4]}));scene.add(s);return s;});
[EXC,CAL,PAPER,SCREEN,BEAM,PED].forEach(o=>scene.add(o));
const B=bot();scene.add(B);const qs=qbub();
function drawScr(mode,t){const c=scrC.getContext('2d'),w=320,h=240;c.fillStyle='#0a1a0a';c.fillRect(0,0,w,h);
  if(mode==='lag'){const on=Math.floor(t*9)%3!==0;c.fillStyle='#2a4a2a';c.fillRect(0,0,w,h);
    for(let i=0;i<14;i++){if((i+Math.floor(t*7))%3===0&&!on)continue;c.fillStyle='#ff4a4a';c.fillRect(20+((i*53)%280),20+((i*37)%120),18,18);}
    c.fillStyle='#3dff8a';c.fillRect(150,200,18,18);
    for(let i=0;i<22;i++){if(i%2===Math.floor(t*10)%2)continue;c.fillStyle='#ffe14a';c.fillRect((i*29+t*20)%w,(i*41+t*60)%180+10,6,6);}
    if(Math.floor(t*4)%2){c.fillStyle='rgba(0,0,0,.55)';c.fillRect(0,0,w,h);ctxText(c,'ТОРМОЗИТ…',w/2,h/2,40,'#ff4a4a',null);}}
  else if(mode==='hide'){c.fillStyle='#4a5a3a';c.fillRect(0,0,w,h);c.fillStyle='#a8743a';for(const [x,y] of[[60,60],[200,90],[120,160]])c.fillRect(x,y,40,40);
    const gx=40+((Math.sin(t*1.2)+1)/2)*240;c.fillStyle='rgba(255,240,120,.45)';c.beginPath();c.moveTo(gx,30);c.lineTo(gx-40,120);c.lineTo(gx+40,120);c.fill();c.fillStyle='#ff4a4a';c.fillRect(gx-8,20,16,16);
    c.fillStyle='#3dff8a';c.fillRect(132,206,16,16);}
  else{c.fillStyle='#14235c';c.fillRect(0,0,w,h);ctxText(c,'ВОЕННАЯ',w/2,90,40,'#ffd23f',null);ctxText(c,'ИГРА?',w/2,150,40,'#ffd23f',null);}
  scrT.needsUpdate=true;}
const SC=[[0,'hook'],[4.15,'year'],[6.75,'task'],[11.75,'lag'],[16.75,'idea'],[20.4,'hide'],[22.6,'genre'],[25.7,'end']];
const PROPS=[YARD,...CR,EXC,PC,DESK,ROOM,CAL,PAPER,SCREEN,REEL,BEAM,BULB,BOX,PED,...stars,qs];const CAST=[B,G1,G2,BOSS];
const pp=(lt,d)=>back(cl((lt-d)/.35))+.001;
function yard(){YARD.visible=true;CR.forEach((c,i)=>place(c,crPos[i][0],-1.5+2.3*crPos[i][1],crPos[i][2],i*.3,1));}
function patrol(g,x0,x1,z,sp,t,ph){const k=(Math.sin(t*sp+ph)+1)/2;const x=x0+(x1-x0)*k;const dir=Math.cos(t*sp+ph)>0?1:-1;place(g,x,0,z,dir*Math.PI/2,1.6);g.userData.body.rotation.z=Math.sin(t*8)*.06;}
function update(t){const {id,lt}=begin(t);scene.background=skYard;
  if(id==='hook'||id==='hide'||id==='end'){yard();hemi.intensity=1.1;sun.intensity=1.6;}
  if(id==='hook'){patrol(G1,1,9,-1,.9,t,0);place(B,-3.8,0,8.6,0,.3);idle(B,t);
    const peek=Math.max(0,Math.sin(lt*2.2));B.position.x=-3.8+peek*1.6;B.userData.body.rotation.z=-peek*.25;
    if(lt>2.6){place(EXC,-1.5,7.5,8.6,0,1);EXC.scale.setScalar(pp(lt,2.6));}
    orbit(-1,2,1,16,Math.sin(lt*.3)*.12+.2,4.5);EXC.lookAt(cam.position);}
  if(id==='year'||id==='task'||id==='lag'){scene.background=skRoom;ROOM.visible=true;place(DESK,0,-1.5,-2,0,1);place(PC,0,.25,-3,0,1);drawScr(id==='lag'?'lag':'title',t);}
  if(id==='year'){place(CAL,-5.5,9.5,-14.8,0,1);CAL.scale.setScalar(pp(lt,.2));place(B,5,0,4,-.4,.3);idle(B,t);hop(B,t,3,.5);orbit(0,5,0,17,Math.sin(lt*.3)*.2-.1,.35);}
  if(id==='task'){place(BOSS,-5.5,0,3.5,.6,.8);idle(BOSS,t,.3);const give=cl((lt-1)/.8);BOSS.userData.aR.rotation.set(-1.3*give,0,0);
    place(PAPER,-3+give*2.4,8+give*1.2,5.5,0,.8);PAPER.rotation.y=.3;PAPER.scale.setScalar(pp(lt,.6)*.8);
    place(B,3.8,0,5,-.5,.28);idle(B,t);if(lt>2.6)cheer(B,t);orbit(-1,5,1,17,Math.sin(lt*.25)*.15,.35);}
  if(id==='lag'){const shake=Math.floor(t*9)%3===0?.15:0;PC.position.x=shake;place(B,6.5,0,4,-.5,.28);sad(B);idle(B,t,.3);
    B.userData.body.rotation.z=Math.sin(t*2)*.05;orbit(0,4.7,-1,9,Math.sin(lt*.3)*.12,.05);
    if(Math.floor(t*4)%2){hemi.intensity=.7;}}
  if(id==='idea'){scene.background=skCine;hemi.intensity=.8;sun.intensity=.9;place(SCREEN,0,6.5,-14,0,1);place(REEL,-5,7.5,22,Math.PI/2,1);REEL.rotation.x=t*2;
    place(BEAM,0,8.2,4,0,1);BEAM.rotation.set(Math.PI/2,0,0);
    place(B,3,0,5,Math.PI*.85,.32);idle(B,t);if(lt>1.6){place(BULB,3,6.3,5,0,1);BULB.scale.setScalar(pp(lt,1.6)*(1+Math.sin(t*8)*.05));B.rotation.y=Math.PI*.15;cheer(B,t);}
    orbit(1,5,-3,15,Math.sin(lt*.2)*.15+.2,.3);}
  if(id==='hide'){patrol(G1,-12,4,0,1.1,t,1);patrol(G2,-2,14,-8,.8,t,2.5);
    const k=cl(lt/2.1);place(B,-4+k*8,0,9.5,Math.PI/2,.28);walk(B,t,.7,.7);B.userData.body.rotation.x=.3;
    orbit(0,1,2,16,.1,8);}
  if(id==='genre'){scene.background=skyFun;place(PED,0,-1.5+1,0,0,1);place(BOX,0,5.6,0,0,1);BOX.rotation.y=Math.sin(t*1.3)*.4;BOX.scale.setScalar(pp(lt,.1));
    stars.forEach((s,i)=>{const a=i/16*Math.PI*2+t*.8;const r=8+Math.sin(t*2+i)*1.2;s.visible=true;s.position.set(Math.cos(a)*r,5.5+Math.sin(t*3+i)*3,Math.sin(a)*r*.6);s.rotation.set(t*2+i,t*3,0);});
    place(B,-4.6,0,5,.5,.28);idle(B,t);cheer(B,t);hop(B,t,4,.6);orbit(0,6,0,17,Math.sin(lt*.4)*.2,.3);}
  if(id==='end'){place(B,-1.5,0,8.4,0,.33);idle(B,t);const peek=(Math.sin(lt*2)+1)/2;B.position.x=-1.5+peek*1.2;hop(B,t,3,.3);
    patrol(G1,-12,12,-7,.7,t,0);qs.visible=true;qs.position.set(-5,10,6);qs.scale.setScalar(pp(lt,.3));orbit(-1,2,2,16,Math.sin(lt*.4)*.12-.15,4);qs.lookAt(cam.position);}
  finish();}
