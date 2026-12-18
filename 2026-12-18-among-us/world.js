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
const skNight=skyG('#0e1430','#2a3360',true),skRoom=skyG('#2a2f5a','#4a4a7a'),skPop=skyG('#3a1a6a','#ff5fa8',true),skLive=skyG('#1a1040','#6a2a9a',true);
function scrTex(lines,bg,fg){return tex(400,320,(c,w,h)=>{c.fillStyle=bg;c.fillRect(0,0,w,h);lines.forEach((s,i)=>ctxText(c,s,w/2,h/2+(i-(lines.length-1)/2)*80,s.length>8?44:60,fg,null));});}
let onl=1;const scrOnline=tex(400,320,(c,w,h)=>{});
function drawOnline(n){const cv=scrOnline.image;const c=cv.getContext('2d');c.fillStyle='#101a2a';c.fillRect(0,0,cv.width,cv.height);ctxText(c,'ОНЛАЙН',cv.width/2,90,52,'#9fd4ff',null);ctxText(c,String(n),cv.width/2,200,110,n>20?'#3dff8a':'#ff5a6a',null);scrOnline.needsUpdate=true;}
drawOnline(3);
const cab=cabinet(0x3a6aff,scrOnline);
scene.add(cab);const room=mkRoom(0x3a3a5a,0x4a3a2a);
const desks=[0,1,2].map(i=>mkDesk());
const C1=coder(),C2=human({shirt:0xd8432a,pants:0x2a2a3a,hair:0x2a1a10}),C3=human({shirt:0x2a9a6a,pants:0x3a3a4a,hair:0x6a3a1a});
const B=bot();const ST=human({shirt:0x7a3aff,pants:0x1a1a2a,hair:0x1a1a1a});
[C1,C2,C3,B,ST].forEach(o=>scene.add(o));
// streamer setup
const mon=G();const mb=rbox(9,5.4,.5,0x14141a,.2);mb.position.y=7;mon.add(mb);const liveT=tex(400,240,(c,w,h)=>{c.fillStyle='#1a1030';c.fillRect(0,0,w,h);c.fillStyle='#ff2a3a';c.beginPath();c.roundRect(20,20,150,60,14);c.fill();ctxText(c,'LIVE',95,52,40,'#fff',null);ctxText(c,'ИГРАЕМ!',w/2,160,64,'#ffd23f',null);});
const ms=plane(8.4,4.8,liveT);ms.position.set(0,7,.27);mon.add(ms);const stand=rbox(.6,3,.6,0x2a2a30,.1);stand.position.y=3.2;mon.add(stand);
const hearts=[...Array(14)].map((_,i)=>{const h=plane(1.6,1.6,tex(64,64,(c,w,hh)=>{c.fillStyle=['#ff3d7f','#ffd23f','#3dff8a','#5ff5ff'][i%4];c.beginPath();c.arc(22,24,14,0,7);c.arc(42,24,14,0,7);c.fill();c.beginPath();c.moveTo(9,30);c.lineTo(32,58);c.lineTo(55,30);c.fill();}));scene.add(h);return h;});
// phones
const phT=tex(120,220,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#ff5fa8');g.addColorStop(1,'#5f8aff');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#fff';c.beginPath();c.moveTo(45,80);c.lineTo(85,110);c.lineTo(45,140);c.fill();});
const phones=[...Array(16)].map(()=>{const g=G();g.add(rbox(2.2,4,.35,0x1a1a22,.3));const p=plane(1.9,3.5,phT);p.position.z=.19;g.add(p);scene.add(g);return g;});
// boxes "1" and "2"
function gbox(n,col){const g=G();g.add(rbox(7,9,2,col,.3));const t=tex(300,380,(c,w,h)=>{c.fillStyle='#fffbe8';c.fillRect(0,0,w,h);ctxText(c,'ИГРА',w/2,90,60,'#14235c',null);ctxText(c,n,w/2,240,190,col===0x3a6aff?'#3a6aff':'#d8432a',null);});const p=plane(6.2,8,t);p.position.z=1.02;g.add(p);scene.add(g);return g;}
const box1=gbox('1',0x3a6aff),box2=gbox('2',0xd8432a);
const x1=rbox(10,1,.5,0xff2a3a,.1);x1.rotation.z=.8;const x2=x1.clone();x2.rotation.z=-.8;scene.add(x1);scene.add(x2);
const stars=[...Array(12)].map(()=>{const s=new THREE.Mesh(new THREE.OctahedronGeometry(.6,0),new THREE.MeshBasicMaterial({color:0xffd23f}));scene.add(s);return s;});
const qs=qbub();
const SC=[[0,'hook'],[4.75,'studio'],[9.7,'empty'],[13.3,'stream'],[17.25,'boom'],[20.6,'cancel'],[23.5,'merge'],[25.5,'end']];
const PROPS=[cab,room,...desks,mon,...hearts,...phones,box1,box2,x1,x2,...stars,qs];const CAST=[C1,C2,C3,B,ST];
desks.forEach(d=>scene.add(d));scene.add(mon);
function update(t){const {id,lt}=begin(t);scene.background=skRoom;
  if(id==='hook'){scene.background=skNight;const n=lt<2.2?3:Math.floor(3+Math.pow((lt-2.2)/2.3,3)*99000);drawOnline(Math.min(n,99999));place(cab,0,-1.5,0,0,1);place(B,5,0,5,-.5,.45);idle(B,t);if(lt>2.4)cheer(B,t);
    orbit(0,7,0,22,Math.sin(lt*.5)*.15,.8);if(lt<2.2){qs.visible=true;qs.position.set(4.5,11,4);qs.scale.setScalar(back(cl((lt-.5)/.4))+.001);qs.lookAt(cam.position);}
    if(lt>2.4)stars.forEach((s,i)=>{s.visible=true;const a=i/12*Math.PI*2+t*2;const r=4+(lt-2.4)*2;s.position.set(Math.cos(a)*r,8+Math.sin(a*3)*2,Math.sin(a)*r*.5+2);s.rotation.y=t*3;});}
  if(id==='studio'){room.visible=true;[C1,C2,C3].forEach((c,i)=>{const x=(i-1)*10;place(desks[i],x,-1.5,0,0,.85);place(c,x,0,-4.2,0,1);idle(c,t);typing(c,t+i);});
    const q=back(cl((lt-.3)/.4));orbit(0,6,0,30,0,1.2);}
  if(id==='empty'){scene.background=skNight;drawOnline(lt<2?3:(Math.floor(lt*2)%2?2:4));place(cab,0,-1.5,0,0,1);place(C2,-5,0,5,.6,.9);idle(C2,t);if(lt>1)sad(C2);place(B,5,0,6,-.6,.45);idle(B,t);
    if(lt>1.4){B.userData.aR.rotation.set(-1.4+Math.sin(t*10)*.3,0,0);}orbit(0,6,2,22,Math.sin(lt*.4)*.2,1);}
  if(id==='stream'){scene.background=skLive;place(mon,0,-1.5,-2,0,1);place(desks[0],0,-1.5,2,0,.9);place(ST,0,0,7,Math.PI,1);idle(ST,t);typing(ST,t);
    hearts.forEach((h,i)=>{const st=i*.22;const k=lt-st;h.visible=k>0;const y=4+((k*4)%14);h.position.set(-8+(i%7)*2.6,y,3+(i%3));h.scale.setScalar(.8+.3*Math.sin(t*5+i));h.lookAt(cam.position);});
    orbit(0,6,2,22,.55+Math.sin(lt*.4)*.1,1.3);}
  if(id==='boom'){scene.background=skPop;place(B,0,0,0,0,.6);idle(B,t);cheer(B,t);
    phones.forEach((p,i)=>{const k=lt-i*.12;p.visible=k>0;const a=i/16*Math.PI*2+lt*1.2;const r=9;p.position.set(Math.cos(a)*r,2+i*.9+Math.sin(t*2+i)*.4,Math.sin(a)*r);p.lookAt(cam.position);p.scale.setScalar(back(cl(k/.3))+.001);});
    orbit(0,8,0,26,Math.sin(lt*.3)*.2,1.2);}
  if(id==='cancel'){room.visible=true;place(box2,0,4.5,0,0,1);place(B,6,0,5,-.5,.45);idle(B,t);if(lt>2.3){const q=cl((lt-2.3)/.25);x1.visible=x2.visible=true;x1.position.set(0,4.5,1.6);x2.position.set(0,4.5,1.6);x1.scale.x=x2.scale.x=q+.001;sad(B);}
    place(C1,-6,0,5,.5,.9);idle(C1,t);orbit(0,6,0,22,0,1);}
  if(id==='merge'){room.visible=true;place(box2,-6,4.5,0,.3,.75);x1.visible=x2.visible=true;x1.position.set(-6,4.5,1.4);x2.position.set(-6,4.5,1.4);x1.scale.x=x2.scale.x=.8;const g=1+.25*cl((lt-1)/1);place(box1,6,4.5,0,-.3,g);
    stars.forEach((s,i)=>{const k=cl((lt-i*.12)/.8);s.visible=k>0&&k<1;s.position.set(-6+12*k,5+Math.sin(k*Math.PI)*7,1);s.rotation.y=t*4;});place(B,0,0,6,0,.45);idle(B,t);if(lt>1.2)cheer(B,t);orbit(0,6,0,26,0,1);}
  if(id==='end'){scene.background=skPop;place(box1,-5,4.5,-2,.3,1.1);place(B,4,0,5,-.3,.6);idle(B,t);wave(B,t);orbit(0,6,2,22,Math.sin(lt*.6)*.12,1.5);qs.visible=true;qs.position.set(7,9.5,6);qs.scale.setScalar(back(cl((lt-.3)/.4))+.001);qs.lookAt(cam.position);}
  finish();}
