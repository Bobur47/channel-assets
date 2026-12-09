// ---------- world ----------
const skyNight=tex(16,512,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#060a1e');g.addColorStop(1,'#1d2a5a');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#fff';for(let i=0;i<50;i++)c.fillRect(rnd(i)*w,rnd(i+9)*h*.7,1.5,1.5)});
const skyDay=tex(16,512,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#2e9bff');g.addColorStop(.6,'#7fd0ff');g.addColorStop(1,'#d6f3ff');c.fillStyle=g;c.fillRect(0,0,w,h)});
const skyOffice=tex(16,512,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#cfd8e8');g.addColorStop(1,'#f2f5fa');c.fillStyle=g;c.fillRect(0,0,w,h)});
const skyRed=tex(16,512,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#2a0610');g.addColorStop(1,'#6a1020');c.fillStyle=g;c.fillRect(0,0,w,h)});
scene.background=skyNight;
// bedroom (hack)
const room=G();const rf=rbox(60,1,44,0x3a2f4a,.05);rf.position.y=-2;room.add(rf);const rw=rbox(60,34,1,0x2a2f5a,.02);rw.position.set(0,15,-14);room.add(rw);
const poster=plane(7,9.5,tex(210,285,(c,w,h)=>{c.fillStyle='#ff7a2f';c.fillRect(0,0,w,h);c.fillStyle='#14235c';c.beginPath();c.arc(w/2,120,50,0,7);c.fill();c.fillStyle='#ffd23f';c.fillRect(40,200,130,30);}));poster.position.set(-12,15,-13.4);room.add(poster);
const winp=plane(10,8,tex(200,160,(c,w,h)=>{c.fillStyle='#0b1440';c.fillRect(0,0,w,h);c.fillStyle='#fff8c0';c.beginPath();c.arc(150,45,18,0,7);c.fill();c.strokeStyle='#5a4a3a';c.lineWidth=10;c.strokeRect(0,0,w,h);c.beginPath();c.moveTo(w/2,0);c.lineTo(w/2,h);c.stroke();}));winp.position.set(12,16,-13.4);room.add(winp);
const dsk=rbox(13,.7,6,0x5a3a22,.1);dsk.position.set(0,1.6,0);room.add(dsk);for(const x of[-6,6]){const l=rbox(.5,3.6,.5,0x3a2a1a,.1);l.position.set(x,-.2,0);room.add(l);}
const scrC=document.createElement('canvas');scrC.width=480;scrC.height=330;const scrT=new THREE.CanvasTexture(scrC);scrT.colorSpace=THREE.SRGBColorSpace;
const mon=rbox(8,5.6,3,0xd8d2c0,.4);mon.position.set(0,5.4,-1.2);room.add(mon);const ms=plane(7,4.8,scrT);ms.position.set(0,5.4,.32);room.add(ms);
function drawScr(t,mode){const g=scrC.getContext('2d');g.fillStyle='#03100a';g.fillRect(0,0,480,330);g.font='bold 22px monospace';g.fillStyle='#3dff6a';g.textBaseline='top';
  if(mode==='hack'){for(let i=0;i<10;i++){const s=('> scan 10.0.'+((i*37)%255)+'.'+((i*91)%255)+'  OK');g.fillText(s.slice(0,Math.floor(cl(t*3-i*.25)*s.length)),16,14+i*26);}
    if(t>3){g.fillStyle='#ff3d5a';g.fillRect(90,120,300,90);g.fillStyle='#fff';g.font='900 40px U';g.textAlign='center';g.fillText('ДОСТУП',240,145);g.textAlign='left';}}
  scrT.needsUpdate=true;}
// server + flying files
const srv=new THREE.Group();for(let i=0;i<3;i++){const r=rbox(4,11,3.4,0x2a2f3a,.2);r.position.set(-5+i*5,5.5,0);srv.add(r);for(let k=0;k<8;k++){const l=new THREE.Mesh(new THREE.BoxGeometry(3,.15,.1),new THREE.MeshBasicMaterial({color:k%3?0x3dff6a:0x5ff5ff}));l.position.set(-5+i*5,1.5+k*1.2,1.75);srv.add(l);}}scene.add(srv);srv.position.set(-8,-1.5,-6);
const fileT=tex(128,160,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.fillStyle='#14235c';for(let i=0;i<7;i++)c.fillRect(14,20+i*18,(i*37%60)+40,8);c.fillStyle='#ff7a2f';c.fillRect(0,0,w,14);});
const files=[];for(let i=0;i<26;i++){const p=plane(1.6,2,fileT,{side:THREE.DoubleSide});scene.add(p);files.push(p);}
const globe=new THREE.Mesh(new THREE.SphereGeometry(6,40,30),new THREE.MeshStandardMaterial({map:tex(512,256,(c,w,h)=>{c.fillStyle='#2f7fe8';c.fillRect(0,0,w,h);c.fillStyle='#4fd46a';[[60,60,90,50],[200,40,120,70],[330,70,110,60],[250,150,80,60],[100,150,60,50],[420,170,60,40]].forEach(([x,y,a,b])=>{c.beginPath();c.ellipse(x,y,a/2,b/2,0,0,7);c.fill();})}),roughness:.7}));scene.add(globe);
// calendar
const calC=document.createElement('canvas');calC.width=512;calC.height=560;const calT=new THREE.CanvasTexture(calC);calT.colorSpace=THREE.SRGBColorSpace;const cal=new THREE.Group();const cb=rbox(10.6,11.6,.6,0xffffff,.3);cal.add(cb);const cp=plane(10,11,calT);cp.position.z=.32;cal.add(cp);scene.add(cal);
function drawCal(top,big){const g=calC.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,512,560);g.fillStyle='#ff3d5a';g.fillRect(0,0,512,150);ctxText(g,top,256,80,64,'#fff',null,0,900);ctxText(g,big,256,350,180,'#14235c',null);calT.needsUpdate=true;}
// envelope
const env=new THREE.Group();const eb=rbox(5,3.2,.25,0xfff4dc,.1);env.add(eb);const ef=plane(5,3.2,tex(250,160,(c,w,h)=>{c.fillStyle='#fff4dc';c.fillRect(0,0,w,h);c.strokeStyle='#c8a878';c.lineWidth=5;c.beginPath();c.moveTo(0,0);c.lineTo(w/2,h*.6);c.lineTo(w,0);c.stroke();c.fillStyle='#ff3d5a';c.beginPath();c.arc(w/2,h*.6,16,0,7);c.fill();}));ef.position.z=.14;env.add(ef);scene.add(env);
// office (interview)
const office=G();const of=rbox(60,1,44,0x9aa4b8,.05);of.position.y=-2;office.add(of);const ow=rbox(60,34,1,0xe8eef8,.02);ow.position.set(0,15,-14);office.add(ow);
for(let i=0;i<3;i++){const w=plane(9,12,tex(90,120,(c,w,h)=>{c.fillStyle='#9fd4ff';c.fillRect(0,0,w,h);c.strokeStyle='#fff';c.lineWidth=6;c.strokeRect(0,0,w,h);}));w.position.set(-14+i*14,15,-13.4);office.add(w);}
const tbl=rbox(16,.8,6,0xf2f2f2,.2);tbl.position.set(0,1.8,-1);office.add(tbl);for(const x of[-7,7]){const l=rbox(.5,3.6,.5,0x9aa0aa,.1);l.position.set(x,-.2,-1);office.add(l);}
const spk=new THREE.Mesh(new THREE.CylinderGeometry(1.4,1.6,.5,3),M(0x222831));spk.position.set(0,2.45,-1);office.add(spk);
const ring=new THREE.Mesh(new THREE.TorusGeometry(1.8,.12,8,30),new THREE.MeshBasicMaterial({color:0x3dff8a}));ring.rotation.x=Math.PI/2;ring.position.set(0,2.9,-1);office.add(ring);
// trap: plane + cage
const jet=new THREE.Group();const jb=new THREE.Mesh(new THREE.CapsuleGeometry(1.2,8,8,16),M(0xffffff));jb.rotation.z=Math.PI/2;jet.add(jb);const jw=rbox(2.6,.3,11,0xd0d6e0,.1);jet.add(jw);const jt=rbox(1.6,2.6,.3,0x3a7aff,.1);jt.position.set(-4.4,1.6,0);jet.add(jt);scene.add(jet);
const cage=new THREE.Group();for(let i=0;i<14;i++){const a=i/14*Math.PI*2;const bar=new THREE.Mesh(new THREE.CylinderGeometry(.12,.12,9,8),M(0x5a6070,{metalness:.7,roughness:.3}));bar.position.set(Math.cos(a)*3.4,4.5,Math.sin(a)*3.4);cage.add(bar);}
const ctop=new THREE.Mesh(new THREE.CylinderGeometry(3.6,3.6,.4,24),M(0x5a6070,{metalness:.7}));ctop.position.y=9;cage.add(ctop);scene.add(cage);
const chair=new THREE.Group();const cs=rbox(3,.5,3,0x3a3a4a,.1);cs.position.y=2;chair.add(cs);const cbk=rbox(3,3.5,.4,0x3a3a4a,.1);cbk.position.set(0,3.9,-1.3);chair.add(cbk);const tag=plane(3,1.4,tex(200,90,(c,w,h)=>{c.fillStyle='#ffd23f';c.beginPath();c.roundRect(0,0,w,h,14);c.fill();ctxText(c,'РАБОТА',w/2,h/2+3,40,'#14235c',null)}));tag.position.set(0,4.2,-1.05);chair.add(tag);scene.add(chair);
// police car (arrest) + house
const house=new THREE.Group();const hb=rbox(14,9,10,0xe8d8b8,.1);hb.position.y=4.5;house.add(hb);const hr=new THREE.Mesh(new THREE.ConeGeometry(10.5,5,4),M(0xa83a2a));hr.rotation.y=Math.PI/4;hr.scale.z=.75;hr.position.y=11.5;house.add(hr);
const hd=rbox(2.4,4.4,.3,0x6a4a2a,.1);hd.position.set(0,2.2,5.05);house.add(hd);for(const x of[-4.5,4.5]){const hw=new THREE.Mesh(new THREE.PlaneGeometry(2.6,2.4),new THREE.MeshBasicMaterial({color:0xfff2a0}));hw.position.set(x,5.5,5.06);house.add(hw);}scene.add(house);
const car=new THREE.Group();const cbd=rbox(8,1.8,3.8,0x2a8a5a,.4);cbd.position.y=1.4;car.add(cbd);const ctp=rbox(4.4,1.5,3.4,0xf2f2f2,.4);ctp.position.set(-.3,3,0);car.add(ctp);
for(const [x,z] of[[-2.6,1.9],[2.6,1.9],[-2.6,-1.9],[2.6,-1.9]]){const w=new THREE.Mesh(new THREE.CylinderGeometry(.75,.75,.5,16),M(0x1a1a1a));w.rotation.x=Math.PI/2;w.position.set(x,.75,z);car.add(w);}
const lb1=new THREE.Mesh(new THREE.BoxGeometry(.9,.5,.9),new THREE.MeshBasicMaterial({color:0x2a6aff}));lb1.position.set(-.8,4,0);car.add(lb1);const lb2=lb1.clone();lb2.material=lb1.material.clone();lb2.position.x=.4;car.add(lb2);scene.add(car);
const blueL=new THREE.PointLight(0x3a6aff,0,40);scene.add(blueL);
const gavel=new THREE.Group();const gh=new THREE.Mesh(new THREE.CylinderGeometry(.9,.9,3,20),M(0x8a5a2b));gh.rotation.z=Math.PI/2;gavel.add(gh);const gs=rbox(.45,5,.45,0x6a4220,.1);gs.position.y=-2.5;gavel.add(gs);scene.add(gavel);
const block=new THREE.Mesh(new THREE.CylinderGeometry(2,2.2,.8,24),M(0x6a4220));scene.add(block);
const qT=tex(512,420,(c,w,h)=>{c.fillStyle='#ffd23f';c.beginPath();c.roundRect(10,10,w-20,h-90,90);c.fill();c.beginPath();c.moveTo(140,h-85);c.lineTo(90,h-10);c.lineTo(230,h-85);c.fill();ctxText(c,'?',w/2,(h-80)/2+10,230,'#14235c',null)});const qb=plane(5,4.1,qT);scene.add(qb);
// cast
const K=human({shirt:0x2a2a2a,pants:0x2a4a8a,hair:0xe8c060});scene.add(K);const B=bot();scene.add(B);const S1=suit();scene.add(S1);const S2=suit();scene.add(S2);const C=coder();scene.add(C);
const cops=[human({shirt:0x2a6a4a,pants:0x1a2a3a,hair:0x3a2a1a}),human({shirt:0x2a6a4a,pants:0x1a2a3a,hair:0x1a1a1a})];cops.forEach(c=>scene.add(c));
// ---------- timeline ----------
const SC=[[0,'hack'],[5.74,'leak'],[9.6,'delay'],[12.04,'email'],[16.18,'interview'],[18.49,'trap'],[22.35,'arrest'],[26.74,'end']];
function sceneAt(t){let i=0;for(let k=0;k<SC.length;k++)if(t>=SC[k][0])i=k;return{i,id:SC[i][1],lt:t-SC[i][0],d:(SC[i+1]?SC[i+1][0]:END)-SC[i][0]};}
const PROPS=[room,srv,...files,globe,cal,env,office,jet,cage,chair,house,car,gavel,block,qb];const CAST=[K,B,S1,S2,C,...cops];
function place(o,x,y,z,ry=0,s){o.position.set(x,y,z);o.rotation.set(0,ry,0);if(s)o.scale.setScalar(s);o.visible=true;}
function orbit(tx,ty,tz,r,ang,h){r*=1.8;h*=1.5;cam.position.set(tx+Math.sin(ang)*r,ty+h,tz+Math.cos(ang)*r);cam.lookAt(tx,ty,tz);}
function typing(p,t){p.userData.aL.rotation.set(-1.2+Math.sin(t*18)*.12,0,0);p.userData.aR.rotation.set(-1.2-Math.sin(t*18+1)*.12,0,0);}
let OV=null;let GY=-1.5,NOG=new Set();
function update(t){const {id,lt,d}=sceneAt(t);OV={id,lt,d};GY=-1.5;NOG=new Set();
  PROPS.forEach(o=>o.visible=false);CAST.forEach(o=>{o.visible=false;o.userData.body.scale.set(1,1,1);o.userData.body.rotation.set(0,0,0)});
  scene.background=skyDay;hemi.intensity=1.6;sun.intensity=2.3;warm.intensity=0;blueL.intensity=0;
  if(id==='hack'){scene.background=skyNight;room.visible=true;hemi.intensity=.8;sun.intensity=.6;warm.intensity=40;warm.position.set(0,7,6);warm.color.setHex(0x7dffa0);drawScr(lt,'hack');
    place(K,0,0,4.2,Math.PI,1);idle(K,t,.3);typing(K,t);place(B,9,0,5,-.6,.42);idle(B,t);orbit(0,5,0,20,.55-lt*.06,4);}
  else warm.color.setHex(0xffd9a0);
  if(id==='leak'){scene.background=skyNight;hemi.intensity=1.1;srv.visible=true;globe.visible=true;globe.position.set(9,9,-4);globe.rotation.y=t*.4;
    files.forEach((f,i)=>{f.visible=true;const q=((lt*.6+i/26)%1);f.position.set(-8+17*q,4+Math.sin(q*Math.PI)*9+(i%5),-4+Math.sin(i)*3);f.rotation.set(t*2+i,t*1.5+i,t);});
    orbit(0,6,-4,24,-.1+lt*.04,2);}
  if(id==='delay'){cal.visible=true;place(cal,0,6,-2,0,.85);const yr=lt<1.2?'2003':'2004';drawCal(lt<1.2?'РЕЛИЗ':'ПЕРЕНОС',yr);cal.rotation.z=lt>1.1&&lt<1.5?Math.sin(t*30)*.08:0;
    place(B,-7,0,5,.4,.45);idle(B,t);B.userData.body.rotation.x=.15;place(C,7,0,4,-.4,1);idle(C,t);C.userData.aL.rotation.set(-2.6,0,.3);C.userData.aR.rotation.set(-2.6,0,-.3);orbit(0,6,0,22,Math.sin(lt*.5)*.1,3);}
  if(id==='email'){scene.background=skyNight;room.visible=true;hemi.intensity=.9;warm.intensity=30;warm.position.set(0,8,6);drawScr(3.5,'hack');place(K,0,0,4.2,Math.PI,1);idle(K,t,.3);typing(K,t);
    env.visible=true;const q=eio(cl((lt-1.0)/1.8));env.position.set(0+q*14,6+q*12+Math.sin(q*Math.PI)*4,1-q*10);env.rotation.set(0,q*2,Math.sin(t*3)*.2);env.scale.setScalar(1-q*.5);
    orbit(0,6,0,20,-.35+lt*.05,4);}
  if(id==='interview'){scene.background=skyOffice;office.visible=true;hemi.intensity=1.5;ring.material.color.setHex(((t*3)|0)%2?0x3dff8a:0x1a7a4a);
    place(S1,-4,0,-5,0,1);idle(S1,t);place(S2,4,0,-5,0,1);idle(S2,t);S2.userData.aR.rotation.set(-1.4,0,0);orbit(0,4,-1,20,.15+lt*.04,4);}
  if(id==='trap'){scene.background=skyRed;hemi.intensity=1.2;sun.intensity=1.6;place(chair,0,-1.5,0,0,1);cage.visible=true;const q=cl((lt-.4)/.45);cage.position.set(0,-1.5+(1-eo(q))*18,0);
    jet.visible=true;jet.position.set(-14+lt*6,14,-10);jet.rotation.set(0,0,.08);place(S1,-8,0,4,.4,1);idle(S1,t);place(S2,8,0,4,-.4,1);idle(S2,t);S2.userData.aR.rotation.set(-1.6,0,0);
    orbit(0,5,0,22,Math.sin(lt*.5)*.12,3);}
  if(id==='arrest'){scene.background=skyNight;hemi.intensity=.9;sun.intensity=.7;house.visible=true;house.position.set(0,-1.5,-10);car.visible=true;car.position.set(-8,-1.5,4);car.rotation.y=.3;
    const f=((t*4)|0)%2;lb1.material.color.setHex(f?0x2a6aff:0x0a1a4a);lb2.material.color.setHex(f?0x0a1a4a:0x2a6aff);blueL.intensity=f?60:15;blueL.position.set(-8,5,4);
    place(cops[0],-3.6,0,1,.3,1);idle(cops[0],t);place(cops[1],3.6,0,1,-.3,1);idle(cops[1],t);place(K,0,0,1.5,0,1);idle(K,t,.2);K.userData.body.rotation.x=.15;
    const gv=lt>2.0;gavel.visible=gv;block.visible=gv;if(gv){block.position.set(9,6,3);const sw=Math.max(0,Math.sin(cl((lt-2.0)/.4)*Math.PI));gavel.position.set(10.5,7.8+sw*.8,3);gavel.rotation.set(0,0,.6+sw*.6);}
    orbit(0,4,-2,24,.2+lt*.03,4);}
  if(id==='end'){scene.background=skyNight;room.visible=true;hemi.intensity=1.0;warm.intensity=35;warm.position.set(0,8,7);drawScr(3.5,'hack');place(K,-3,0,4,.3,1);idle(K,t);wave(K,t);place(B,4,0,5,-.3,.5);idle(B,t);cheer(B,t);hop(B,t,4,1);
    qb.visible=true;qb.position.set(6,11,3);qb.scale.setScalar(back(cl((lt-.3)/.4)));qb.lookAt(cam.position);orbit(0,5,0,22,Math.sin(lt*.6)*.12,4);}
  CAST.forEach(o=>{if(o.visible&&!NOG.has(o))o.position.y=GY+o.userData.foot*o.scale.x;});
  sun.position.set(cam.position.x-30,50,cam.position.z+30);
}
