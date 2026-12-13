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
// farm
const farm=G();const fg=rbox(70,1,56,0x6ac84a,.05);fg.position.y=-2;farm.add(fg);
const rows=[];for(let i=0;i<5;i++){const r=rbox(18,.6,2.2,0x8a5a32,.1);r.position.set(-10,-1.2,-6+i*4);farm.add(r);rows.push(r);}
const crops=[];for(let i=0;i<5;i++)for(let j=0;j<5;j++){const c=new THREE.Group();const st=new THREE.Mesh(new THREE.ConeGeometry(.6,1.8,8),M(0x2fbf5a));st.position.y=.9;c.add(st);const fr=new THREE.Mesh(new THREE.SphereGeometry(.45,10,8),M([0xff5a3a,0xffd23f,0xff9a3a][(i+j)%3]));fr.position.y=1.9;c.add(fr);c.position.set(-17+j*3.5,-.9,-6+i*4);farm.add(c);crops.push(c);}
const barn=G();const bb=rbox(10,8,8,0xd8432a,.15);bb.position.y=2;barn.add(bb);const roof=new THREE.Mesh(new THREE.ConeGeometry(7.6,4,4),M(0x6a3a2a));roof.position.y=8;roof.rotation.y=Math.PI/4;barn.add(roof);const door=rbox(3.6,5,.4,0xfff4e0,.1);door.position.set(0,.6,4.1);barn.add(door);barn.position.set(14,0,-8);farm.add(barn);
for(let i=0;i<9;i++){const p=rbox(.5,2.4,.5,0xc8a06a,.1);p.position.set(-20+i*2.5,-.4,6);farm.add(p);}const rail=rbox(21,.4,.3,0xc8a06a,.1);rail.position.set(-10,.2,6);farm.add(rail);
// office door + rejections
const office=G();const ow=rbox(40,30,1,0x5a6a8a,.02);ow.position.set(0,13,-6);office.add(ow);const od=rbox(7,12,.6,0x3a2a1a,.1);od.position.set(0,4.5,-5.4);office.add(od);
const xs=[...Array(3)].map(()=>{const g=G();const a=rbox(5,1,1,0xff2a3a,.3);a.rotation.z=.785;g.add(a);const b2=rbox(5,1,1,0xff2a3a,.3);b2.rotation.z=-.785;g.add(b2);return g;});
const diploma=G();const dp=new THREE.Mesh(new THREE.CylinderGeometry(.45,.45,3,12),M(0xfff4e0));dp.rotation.z=Math.PI/2;diploma.add(dp);const rib=new THREE.Mesh(new THREE.CylinderGeometry(.5,.5,.4,12),M(0xff3d5a));rib.rotation.z=Math.PI/2;diploma.add(rib);
// pixel farm screen
const pfT=tex(160,96,(c,w,h)=>{c.fillStyle='#6ac84a';c.fillRect(0,0,w,h);c.fillStyle='#8a5a32';for(let i=0;i<4;i++)c.fillRect(10,10+i*20,70,10);c.fillStyle='#ffd23f';for(let i=0;i<4;i++)for(let j=0;j<6;j++)c.fillRect(14+j*12,8+i*20,5,5);c.fillStyle='#d8432a';c.fillRect(100,20,40,34);c.fillStyle='#6a3a2a';c.fillRect(96,12,48,10);c.fillStyle='#ffe0b0';c.fillRect(116,40,8,14);});
const monF=G();monF.add(rbox(10,6.4,.6,0x14141a,.3));const msc=plane(9.2,5.6,pfT);msc.position.z=.32;monF.add(msc);const mst=rbox(.8,2.4,.6,0x2a2a30,.1);mst.position.y=-4.2;monF.add(mst);
const room=mkRoom(0x3a4a6a,0x4a3a3a);const desk=mkDesk();desk.children.forEach((m,i)=>{if(i>2)m.visible=false});scene.add(desk);
// skill icons
const codeT=tex(200,140,(c,w,h)=>{c.fillStyle='#14141a';c.fillRect(0,0,w,h);ctxText(c,'</>',w/2,h/2,70,'#3dff8a',null);});const iCode=G();iCode.add(rbox(6,4.2,.4,0x2a2a30,.2));const icp=plane(5.6,3.9,codeT);icp.position.z=.22;iCode.add(icp);
const iArt=G();const pal=new THREE.Mesh(new THREE.CylinderGeometry(2.6,2.6,.4,24),M(0xe8c89a));pal.rotation.x=Math.PI/2;iArt.add(pal);[0xff3d5a,0x3a7aff,0xffd23f,0x3dff8a,0x8a4aff].forEach((cc,i)=>{const d=new THREE.Mesh(new THREE.SphereGeometry(.45,10,8),M(cc));const a=i/5*Math.PI*2;d.position.set(Math.cos(a)*1.6,Math.sin(a)*1.6,.3);iArt.add(d);});
const iMus=G();const nh=new THREE.Mesh(new THREE.SphereGeometry(1,16,12),M(0xff5fa8));nh.scale.set(1.3,1,1);iMus.add(nh);const nst=rbox(.35,5,.35,0xff5fa8,.1);nst.position.set(1.1,2.5,0);iMus.add(nst);const nfl=rbox(1.8,.7,.3,0xff5fa8,.1);nfl.position.set(1.9,4.6,0);nfl.rotation.z=-.4;iMus.add(nfl);
const dlgT=tex(240,180,(c,w,h)=>{c.fillStyle='#fff';c.beginPath();c.roundRect(10,10,w-20,h-60,40);c.fill();c.beginPath();c.moveTo(60,h-52);c.lineTo(40,h-10);c.lineTo(110,h-52);c.fill();ctxText(c,'...',w/2,(h-50)/2+5,80,'#14235c',null);});const iDlg=plane(5.4,4,dlgT,{side:THREE.DoubleSide});scene.add(iDlg);
const icons=[iCode,iArt,iMus,iDlg];
// clock + pages
const clock=G();const cf=new THREE.Mesh(new THREE.CylinderGeometry(4,4,.6,32),M(0xffffff));cf.rotation.x=Math.PI/2;clock.add(cf);const crim=new THREE.Mesh(new THREE.TorusGeometry(4,.35,8,32),M(0xff3d5a));clock.add(crim);const hh=rbox(.4,2.2,.2,0x14235c,.1);hh.geometry.translate(0,1.1,0);hh.position.z=.4;clock.add(hh);const mh=rbox(.3,3.3,.2,0x14235c,.1);mh.geometry.translate(0,1.6,0);mh.position.z=.45;clock.add(mh);
const pages=[...Array(6)].map(()=>{const p=plane(3,3.6,tex(60,72,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.fillStyle='#ff3d5a';c.fillRect(0,0,w,16);}),{side:THREE.DoubleSide});scene.add(p);return p;});
const coins=[...Array(14)].map((_,i)=>{const c=new THREE.Mesh(new THREE.CylinderGeometry(.9,.9,.25,18),M(i%2?0xffd23f:0xffffff,{metalness:.4,roughness:.3,emissive:i%2?0x4a3a00:0x222222}));scene.add(c);return c;});
const qs=qbub();
const B=bot();scene.add(B);const ER=human({shirt:0x3a7a4a,pants:0x3a4a8a,hair:0x8a5a2a});scene.add(ER);
const SC=[[0,'hook'],[2.55,'nojob'],[6.33,'start'],[10.5,'solo'],[15.39,'grind'],[19.49,'hit'],[23.15,'end']];
const PROPS=[farm,office,...xs,diploma,monF,room,desk,...icons,clock,...pages,...coins,qs];const CAST=[B,ER];
function cropsGrow(k){crops.forEach((c,i)=>{c.scale.setScalar(Math.max(.001,cl(k*1.4-i*.016)));});}
function update(t){const {id,lt}=begin(t);scene.background=skyDay;
  if(id==='hook'){farm.visible=true;cropsGrow(1);place(ER,-2,0,10,.2,1);idle(ER,t);ER.userData.aR.rotation.set(-2.6,0,0);place(B,6,0,11,-.4,.45);idle(B,t);cheer(B,t);orbit(-2,4,4,24,-.2+lt*.06,3);}
  if(id==='nojob'){scene.background=skyOff;office.visible=true;place(ER,0,0,4,0,1);idle(ER,t);if(lt<2.3){ER.userData.aR.rotation.set(-1.5,0,0);place(diploma,1.6,5.6,6.4,0,1);}else{sad(ER);place(diploma,1.6,1.8,5.6,0,1);diploma.rotation.z=.6;}
    xs.forEach((x,i)=>{const at=2.3+i*.3;const q=back(cl((lt-at)/.25));if(q<=0)return;place(x,-10+i*10,7.5+(i%2)*1.5,-4,0,q*.8+.001);x.rotation.z=Math.sin(t*3+i)*.1;});orbit(0,5,0,21,0,1);}
  if(id==='start'){room.visible=true;scene.background=skyOff;place(desk,0,0,0,0,1);place(monF,0,6.3,-1.5,0,.75);place(ER,0,0,6.5,Math.PI,1);idle(ER,t);typing(ER,t);place(B,10,0,5,-.6,.4);idle(B,t);orbit(1,5,2,20,.5+lt*.04,2.4);}
  if(id==='solo'){scene.background=skyFun;place(ER,0,0,0,0,1);idle(ER,t);const ats=[.1,1.35,2.65,3.95];
    icons.forEach((ic,i)=>{const q=back(cl((lt-ats[i])/.35));if(q<=0)return;ic.visible=true;const a=i/4*Math.PI*2+lt*.6+.8;ic.position.set(Math.cos(a)*6.5,6+Math.sin(a)*3,Math.sin(a)*3);ic.scale.setScalar(q+.001);ic.rotation.set(0,-a*0+Math.sin(t+i)*.3,0);});
    if(lt>3.95)cheer(ER,t);orbit(0,5,0,22,Math.sin(lt*.4)*.15,1);}
  if(id==='grind'){const dn=Math.floor(lt*2.2)%2;scene.background=dn?skyNightS:skyDay;room.visible=true;hemi.intensity=dn?.9:1.5;place(desk,0,0,0,0,1);place(monF,0,6.3,-1.5,0,.75);place(ER,0,0,6.5,Math.PI,1);idle(ER,t);typing(ER,t);
    place(clock,-11,13,-6,0,1);hh.rotation.z=-lt*2.4;mh.rotation.z=-lt*29;pages.forEach((p,i)=>{const pl=(lt*1.4+i/6)%1;p.visible=lt>2.4;p.position.set(10+pl*6,14-pl*12,-4+pl*6);p.rotation.set(pl*3,pl*5+i,pl*2);});orbit(1,6,1,22,.35,2);}
  if(id==='hit'){scene.background=skyGold;farm.visible=true;cropsGrow(cl(lt/1.6));place(ER,-2,0,10,.2,1);idle(ER,t);cheer(ER,t);if(lt>1.6)hop(ER,t,3,.5);place(B,6,0,11,-.4,.45);idle(B,t);cheer(B,t);hop(B,t,3,.6);
    coins.forEach((c,i)=>{const st=1.8+i*.1;if(lt<st)return;const u=(lt-st)%1.6;c.visible=true;const a=i*2.4;c.position.set(Math.cos(a)*(3+u*5)-1,3+u*14-u*u*5,Math.sin(a)*(3+u*5)+6);c.rotation.set(t*4+i,t*2,0);});orbit(-1,5,4,25,Math.sin(lt*.4)*.2,3);}
  if(id==='end'){scene.background=skyFun;farm.visible=true;cropsGrow(1);place(B,0,0,10,0,.55);idle(B,t);orbit(0,6,6,22,Math.sin(lt*.6)*.12,2);qs.visible=true;qs.position.set(6,12,11);qs.scale.setScalar(back(cl((lt-.3)/.4))+.001);qs.lookAt(cam.position);}
  finish();}
