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
const skyDay=skyG('#5ac8ff','#d8f4ff'),skyEve=skyG('#ff9a5a','#ffe0b0'),skyFun=skyG('#3a1a6a','#ff5fa8',true),skyOff=skyG('#2a2f5a','#4a4a7a');
// city map texture (original)
const pMapT=tex(512,512,(c,w,h)=>{c.fillStyle='#8fd16a';c.fillRect(0,0,w,h);c.fillStyle='#6ab84a';for(let i=0;i<6;i++){c.beginPath();c.arc(rnd(i)*w,rnd(i+3)*h,40+rnd(i+7)*30,0,7);c.fill();}
  c.strokeStyle='#5ab4ff';c.lineWidth=34;c.beginPath();c.moveTo(0,380);c.bezierCurveTo(160,300,300,470,512,360);c.stroke();
  c.strokeStyle='#f4f0e6';c.lineWidth=18;for(let i=1;i<6;i++){c.beginPath();c.moveTo(i*90-20,0);c.lineTo(i*90-20,h);c.stroke();c.beginPath();c.moveTo(0,i*90-30);c.lineTo(w,i*90-30);c.stroke();}
  c.fillStyle='#ffd23f';c.fillRect(0,124,w,6);c.fillRect(244,0,6,h);});
const pMap=plane(70,70,pMapT);pMap.rotation.x=-Math.PI/2;pMap.position.y=-1.48;scene.add(pMap);
// pins
const pins=[...Array(7)].map((_,i)=>{const g=new THREE.Group();const cn=new THREE.Mesh(new THREE.ConeGeometry(.9,2.4,16),M([0xff3d5a,0xffd23f,0x3a7aff][i%3]));cn.rotation.x=Math.PI;cn.position.y=1.2;g.add(cn);const sp=new THREE.Mesh(new THREE.SphereGeometry(1.2,16,12),M([0xff3d5a,0xffd23f,0x3a7aff][i%3]));sp.position.y=2.8;g.add(sp);const dt=new THREE.Mesh(new THREE.SphereGeometry(.5,10,8),M(0xffffff));dt.position.set(0,2.9,.9);g.add(dt);scene.add(g);return g;});
// original critters (not any real creature)
function crit(col){const g=new THREE.Group();const b=new THREE.Mesh(new THREE.SphereGeometry(1.4,20,14),M(col,{roughness:.4}));b.scale.y=.9;b.position.y=1.25;g.add(b);
  for(const x of[-.5,.5]){const e=new THREE.Mesh(new THREE.SphereGeometry(.2,8,6),new THREE.MeshBasicMaterial({color:0x14235c}));e.position.set(x,1.5,1.25);g.add(e);const ear=new THREE.Mesh(new THREE.ConeGeometry(.35,.9,8),M(col));ear.position.set(x*1.4,2.6,0);ear.rotation.z=-x*.6;g.add(ear);}
  const bl=new THREE.Mesh(new THREE.SphereGeometry(.22,8,6),M(0xff8aa8));bl.position.set(.9,1.15,1.05);g.add(bl);scene.add(g);return g;}
const crs=[0x5ff5ff,0xff9a3d,0xb07aff,0x3dff8a,0xff5fa8,0xffd23f,0x7ab8ff,0xff6a5a].map(crit);
// calendar
const calT=tex(256,300,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.fillStyle='#ff3d5a';c.fillRect(0,0,w,80);ctxText(c,'АПРЕЛЬ',w/2,42,44,'#fff',null);ctxText(c,'1',w/2,180,170,'#14235c',null);});
const cal=G();const cb=rbox(9,10.6,.6,0xffffff,.1);cal.add(cb);const cp=plane(8.4,9.8,calT);cp.position.z=.32;cal.add(cp);
// phone
const phone=G();phone.add(rbox(3,5.6,.4,0x14141a,.4));const ps=plane(2.6,5,pMapT);ps.position.z=.22;phone.add(ps);
// city blocks + portals
const blocks=[...Array(10)].map((_,i)=>{const h=4+rnd(i+20)*10;const b=rbox(6,h,6,[0xe8e0f0,0xcfd8ff,0xffe0c0][i%3],.2);b.userData.h=h;scene.add(b);return b;});
const portals=[...Array(3)].map((_,i)=>{const g=new THREE.Group();const p=new THREE.Mesh(new THREE.CylinderGeometry(.6,1.6,7,12),new THREE.MeshBasicMaterial({color:i==1?0x3dff8a:0x5ff5ff,transparent:true,opacity:.75}));p.position.y=2;g.add(p);const r=new THREE.Mesh(new THREE.TorusGeometry(2.4,.25,8,24),new THREE.MeshBasicMaterial({color:i==1?0x3dff8a:0x5ff5ff}));r.rotation.x=Math.PI/2;r.position.y=-1.2;g.add(r);scene.add(g);return g;});
const bulb=new THREE.Mesh(new THREE.SphereGeometry(1.1,16,12),new THREE.MeshBasicMaterial({color:0xffe066}));scene.add(bulb);
const room=mkRoom(0x3a2f5a,0x4a3a5a);const qs=qbub();
const B=bot();scene.add(B);const HK=suit();scene.add(HK);
const PP=[human({shirt:0xff5a3a,pants:0x2a2a4a}),human({shirt:0x3a7aff,pants:0x2a2a3a,hair:0x1a1a1a}),human({shirt:0x2fbf5a,pants:0x3a3a5a,hair:0x8a5a2a}),human({shirt:0xffd23f,pants:0x2a2a4a,hair:0x1a1a1a}),human({shirt:0xff5fa8,pants:0x3a2a4a}),human({shirt:0x8a4aff,pants:0x2a2a3a,hair:0xd8a050})];PP.forEach(p=>scene.add(p));
const SC=[[0,'hook'],[3.13,'map'],[8.16,'laugh'],[9.36,'hanke'],[14.39,'walk'],[18.41,'release'],[23.43,'end']];
const PROPS=[pMap,...pins,...crs,cal,phone,...blocks,...portals,bulb,room,qs];const CAST=[B,HK,...PP];
function critsOn(t,n,r,lt,dl){crs.forEach((c,i)=>{if(i>=n)return;const q=back(cl((lt-dl-i*.15)/.3));if(q<=0)return;c.visible=true;const a=i/n*Math.PI*2+.3;c.position.set(Math.cos(a)*r,-1.5+Math.abs(Math.sin(t*4+i))*.8,Math.sin(a)*r*.7);c.scale.setScalar(q*1.2+.001);c.rotation.y=Math.sin(t*2+i)*.6;});}
function update(t){const {id,lt}=begin(t);scene.background=skyDay;
  if(id==='hook'){pMap.visible=true;critsOn(t,6,9,lt,.1);place(cal,0,9,-10,0,1);cal.rotation.z=Math.sin(t*2)*.06;place(B,0,0,4,0,.5);idle(B,t);cheer(B,t);orbit(0,5,0,22,Math.sin(lt*.5)*.2,2);}
  if(id==='map'){pMap.visible=true;pins.forEach((p,i)=>{const at=.3+i*.55;if(lt<at)return;const q=cl((lt-at)/.35);p.visible=true;const a=[[-14,-10],[8,-14],[18,4],[-6,6],[4,16],[-18,12],[14,-2]][i];p.position.set(a[0],-1.5+(1-eo(q))*14,a[1]);p.scale.setScalar(1.3);});
    crs.forEach((c,i)=>{if(i>=7)return;const at=.6+i*.55;if(lt<at)return;const q=back(cl((lt-at)/.3));const a=[[-14,-10],[8,-14],[18,4],[-6,6],[4,16],[-18,12],[14,-2]][i];c.visible=true;c.position.set(a[0]+2.6,-1.5+Math.abs(Math.sin(t*4+i))*.6,a[1]+1);c.scale.setScalar(q*1.1+.001);});
    place(phone,-13,7,4,0,1.5);phone.rotation.set(-.3,.5+Math.sin(t)*.15,0);orbit(0,0,0,23,lt*.08,15);}
  if(id==='laugh'){scene.background=skyOff;room.visible=true;[0,1,2].forEach(i=>{place(PP[i],-9+i*9,0,0,0,1);idle(PP[i],t);cheer(PP[i],t+i);hop(PP[i],t+i*.3,4,.7);});place(B,12,0,6,-.6,.4);idle(B,t);hop(B,t,4,.5);orbit(0,5,0,22,0,1);}
  if(id==='hanke'){scene.background=skyOff;room.visible=true;place(HK,0,0,0,0,1.1);idle(HK,t);if(lt>3.6){const q=back(cl((lt-3.6)/.35));bulb.visible=true;bulb.position.set(4.2,10.5,1);bulb.scale.setScalar(q*1.3+.001);HK.userData.aR.rotation.set(-2.6,0,0);}else{HK.userData.head.rotation.z=Math.sin(t*1.5)*.12;}
    place(phone,-7,6,3,0,1.2);phone.rotation.set(0,.4+Math.sin(t)*.1,0);place(B,9,0,5,-.6,.42);idle(B,t);if(lt>3.6)cheer(B,t);orbit(0,5,0,21,Math.sin(lt*.4)*.15,1.5);}
  if(id==='walk'){scene.background=skyEve;pMap.visible=true;blocks.forEach((b,i)=>{b.visible=true;const side=i%2?1:-1;b.position.set(side*(9+rnd(i)*3),-1.5+b.userData.h/2,-30+i*6.5);});
    const z=-6+lt*3.2;const P=PP[1];place(P,0,0,z,0,1);walk(P,t,1);P.userData.aR.rotation.set(-1.3,0,0);place(phone,1.4,5.3,z+2.2,0,.55);phone.rotation.x=-.4;
    portals.forEach((p,i)=>{p.visible=true;p.position.set([-5,4,-4][i],2,z+6+i*7);p.rotation.y=t*(i%2?1:-1);});orbit(0,4,z,18,Math.sin(lt*.3)*.12,2.5);}
  if(id==='release'){pMap.visible=true;PP.forEach((P,i)=>{const a=i/6*Math.PI*2+lt*.25;const r=10+(i%2)*5;place(P,Math.cos(a)*r,0,Math.sin(a)*r,-a,1);walk(P,t+i,1);P.userData.aR.rotation.set(-1.3,0,0);});
    critsOn(t,8,16,lt,.4);place(B,0,0,0,0,.55);idle(B,t);cheer(B,t);hop(B,t,3,.6);orbit(0,4,0,31,lt*.12,8);}
  if(id==='end'){scene.background=skyFun;pMap.visible=true;critsOn(t,6,8,lt,0);place(B,0,0,4,0,.55);idle(B,t);orbit(0,6,0,22,Math.sin(lt*.6)*.12,2);qs.visible=true;qs.position.set(6,12,5);qs.scale.setScalar(back(cl((lt-.3)/.4))+.001);qs.lookAt(cam.position);}
  finish();}
