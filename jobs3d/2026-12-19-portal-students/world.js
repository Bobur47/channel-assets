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
// ---------- portal: students ----------
const skCampus=skyG('#3a7adf','#bfe6ff'),skLab=skyG('#1a1f3a','#3a3f6a',true),skPark=skyG('#ff8a4a','#ffe0a0');
function ring(col){const g=G();const t=new THREE.Mesh(new THREE.TorusGeometry(3.2,.45,14,48),new THREE.MeshBasicMaterial({color:col}));g.add(t);
  const inner=new THREE.Mesh(new THREE.CircleGeometry(3.0,40),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.35}));g.add(inner);
  const glow=new THREE.Mesh(new THREE.CircleGeometry(4.2,40),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.15}));glow.position.z=-.05;g.add(glow);g.scale.set(.8,1.25,1);scene.add(g);return g;}
const pO=ring(0xff8a1a),pB=ring(0x2a9aff),pO2=ring(0xff8a1a),pB2=ring(0x2a9aff);
function sign(lines,bg,fg,w=8,h=4){const t=tex(420,210,(c,W2,H2)=>{c.fillStyle=bg;c.beginPath();c.roundRect(6,6,W2-12,H2-12,26);c.fill();lines.forEach((s,i)=>ctxText(c,s,W2/2,H2/2+(i-(lines.length-1)/2)*72,s.length>10?34:52,fg,null));});
  const g=G();g.add(rbox(w+.4,h+.4,.4,0x2a2a35,.2));const p=plane(w,h,t);p.position.z=.22;g.add(p);scene.add(g);return g;}
const sDip=sign(['ДИПЛОМ','2005'],'#fffbe8','#14235c');
const sFair=sign(['ЯРМАРКА','ВАКАНСИЙ'],'#ffd23f','#14235c',10,4);
const sHired=sign(['НАНЯТЫ!'],'#3dff8a','#14235c',8,3.4);
// game screen on a monitor (own art: a dungeon wall with 2 portal dots)
const gT=tex(400,260,(c,w,h)=>{c.fillStyle='#2a2440';c.fillRect(0,0,w,h);c.fillStyle='#4a4060';for(let y=0;y<h;y+=40)for(let x=(y/40)%2*30;x<w;x+=60)c.fillRect(x+2,y+2,56,36);
  c.fillStyle='#ff8a1a';c.beginPath();c.ellipse(110,140,34,56,0,0,7);c.fill();c.fillStyle='#2a9aff';c.beginPath();c.ellipse(290,140,34,56,0,0,7);c.fill();});
function monitor(){const g=G();g.add(rbox(8,5,.5,0x14141a,.2));const p=plane(7.4,4.6,gT);p.position.z=.27;g.add(p);const st=rbox(.6,2.6,.6,0x2a2a30,.1);st.position.y=-3.6;g.add(st);scene.add(g);return g;}
const mon1=monitor(),mon2=monitor();
const room=mkRoom(0x3a4a7a,0x5a4a3a),office=mkRoom(0xe8e2d0,0x7a6a5a);
const desks=[0,1,2].map(()=>{const d=mkDesk();scene.add(d);return d;});
const booths=[0,1].map(i=>{const g=G();const b=rbox(9,6,4,[0xd8432a,0x2a9a6a][i],.3);b.position.y=1.5;g.add(b);const top=rbox(10,1.2,1,0xfffbe8,.2);top.position.set(0,8,1.5);g.add(top);scene.add(g);return g;});
const cars=[car(0x3a6aff),car(0xd8432a),car(0xf4f6fa)];cars.forEach(c=>scene.add(c));
const lines=[...Array(5)].map(()=>{const l=rbox(.4,.05,8,0xffffff,.02);scene.add(l);return l;});
const lot=rbox(80,1,60,0x4a4a52,.05);scene.add(lot);
// own game box
const boxT=tex(300,380,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#1a1f3a');g.addColorStop(1,'#3a3f6a');c.fillStyle=g;c.fillRect(0,0,w,h);
  c.fillStyle='#ff8a1a';c.beginPath();c.ellipse(95,170,42,70,0,0,7);c.fill();c.fillStyle='#2a9aff';c.beginPath();c.ellipse(205,170,42,70,0,0,7);c.fill();ctxText(c,'ПОРТАЛ',w/2,300,50,'#fff',null);ctxText(c,'2007',w/2,350,40,'#ffd23f',null);});
const gbox=G();gbox.add(rbox(7,9,2,0x1a1f3a,.3));const gbp=plane(6.2,8,boxT);gbp.position.z=1.02;gbox.add(gbp);scene.add(gbox);
const stars=[...Array(12)].map(()=>{const s=new THREE.Mesh(new THREE.OctahedronGeometry(.6,0),new THREE.MeshBasicMaterial({color:0xffd23f}));scene.add(s);return s;});
const qs=qbub();
const S1=coder(),S2=human({shirt:0xd8432a,pants:0x2a2a3a,hair:0x2a1a10}),S3=human({shirt:0x2a9a6a,pants:0x3a3a4a,hair:0x6a3a1a});
const B=bot();const RW=human({shirt:0xf4f6fa,pants:0x2a3a5a,hair:0x3a2416});const GN=suit();GN.userData.case&&(GN.userData.case.visible=false);
[S1,S2,S3,B,RW,GN].forEach(o=>scene.add(o));
const SC=[[0,'hook'],[3.9,'college'],[8.8,'portals'],[11.9,'fair'],[16.85,'office'],[20.55,'parking'],[24.25,'release'],[28.3,'end']];
const PROPS=[pO,pB,pO2,pB2,sDip,sFair,sHired,mon1,mon2,room,office,...desks,...booths,...cars,...lines,lot,gbox,...stars,qs];const CAST=[S1,S2,S3,B,RW,GN];
function students(x0,z,t,k){[S1,S2,S3].forEach((c,i)=>{place(c,x0+(i-1)*4.5,0,z,0,1);idle(c,t+i);if(k)cheer(c,t+i*.3);});}
function spin(r,t){r.children[1].material.opacity=.3+.15*Math.sin(t*6);}
function update(t){const {id,lt}=begin(t);scene.background=skCampus;
  if(id==='hook'){scene.background=skLab;place(pO,-5,5,0,.25,1);place(pB,5,5,0,-.25,1);spin(pO,t);spin(pB,t);
    const k=(lt*.6)%1;let x;if(k<.5){x=-11+k*2*6;place(B,x,0,1,Math.PI/2,.5);B.visible=x<-5.4;}else{x=5+(k-.5)*2*6;place(B,x,0,1,Math.PI/2,.5);B.visible=x>5.4;}walk(B,t,1.4);
    if(lt>1.6){B.visible=false;students(0,6,t,true);}
    orbit(0,5,0,20,Math.sin(lt*.4)*.12,.6);}
  if(id==='college'){scene.background=skLab;room.visible=true;[S1,S2,S3].forEach((c,i)=>{const x=(i-1)*10;place(desks[i],x,-1.5,0,0,.85);place(c,x,0,-4.2,0,1);idle(c,t);typing(c,t+i);});
    place(sDip,0,13,-8,0,1.2);orbit(0,6,0,30,Math.sin(lt*.3)*.1,1.2);}
  if(id==='portals'){scene.background=skLab;place(pO,-5,5,0,.3,1);place(pB,5,5,0,-.3,1);spin(pO,t);spin(pB,t);
    const k=cl(lt/2.6);let x;if(k<.5){x=-11+k*2*6;place(B,x,0,1,Math.PI/2,.55);B.visible=x<-5.4;}else{x=5+(k-.5)*2*6;place(B,x,0,1,Math.PI/2,.55);B.visible=x>5.4;}
    walk(B,t,1.4);if(lt>2.6){B.visible=true;place(B,8,0,2,-.4,.55);cheer(B,t);}
    orbit(0,5,0,24,0,.9);}
  if(id==='fair'){scene.background=skCampus;booths.forEach((b,i)=>place(b,(i?1:-1)*11,-1.5,-6,0,1));
    place(desks[0],0,-1.5,2,0,.9);place(mon1,0,6.2,1,0,.8);students(0,6.5,t,false);S1.position.x=-4.5;S2.position.x=4.5;S3.visible=false;
    place(RW,8,0,6,-1.1,1);idle(RW,t);if(lt>1.6)wave(RW,t);place(B,-9,0,7,.6,.45);idle(B,t);
    orbit(0,6,2,26,Math.sin(lt*.3)*.15+.15,1.2);}
  if(id==='office'){scene.background=skCampus;office.visible=true;place(desks[1],0,-1.5,-3,0,.9);place(mon2,0,5,-3.6,0,.8);
    place(GN,7,0,1,-.7,1);idle(GN,t);if(lt>1.6)cheer(GN,t);[S1,S2,S3].forEach((c,i)=>{place(c,-9+i*4.2,0,4,.7,1);idle(c,t+i);if(lt>2.6)cheer(c,t+i*.3);});
    if(lt>2.4){place(sHired,0,13,-6,0,(back(cl((lt-2.4)/.4))+.001)*1.1);}
    orbit(0,6,0,26,Math.sin(lt*.3)*.12,1.1);}
  if(id==='parking'){scene.background=skPark;lot.visible=true;lot.position.set(0,-2,0);cars.forEach((c,i)=>place(c,(i-1)*9,-1.5,-6,0,1));lines.forEach((l,i)=>{l.visible=true;l.position.set(-13.5+i*9,-1.45,-6);});
    students(0,4,t,false);[S1,S2,S3].forEach((c,i)=>{c.rotation.y=(i-1)*.3;c.userData.aL.rotation.set(-2.6,0,.3);c.userData.aR.rotation.set(-2.6,0,-.3);});
    place(B,8,0,6,-.6,.45);idle(B,t);orbit(0,5,0,24,Math.sin(lt*.25)*.2,1);}
  if(id==='release'){scene.background=skLab;place(pO2,-9,6,-2,.3,1.1);place(pB2,9,6,-2,-.3,1.1);spin(pO2,t);spin(pB2,t);
    place(gbox,-2,4.5,0,Math.sin(lt*1.2)*.25,back(cl(lt/.5))+.001);place(B,7,0,6,-.4,.45);idle(B,t);if(lt>1)cheer(B,t);
    stars.forEach((s,i)=>{s.visible=lt>.5;const a=i/12*Math.PI*2+t*1.5;s.position.set(Math.cos(a)*7,5+Math.sin(a*2)*3,Math.sin(a)*3+1);s.rotation.y=t*3;});
    orbit(0,5,0,26,Math.sin(lt*.3)*.12,1);}
  if(id==='end'){scene.background=skLab;place(pO,-6,5,-3,.3,.8);place(pB,6,5,-3,-.3,.8);spin(pO,t);spin(pB,t);place(B,0,0,4,0,.6);idle(B,t);wave(B,t);
    orbit(0,5,0,22,Math.sin(lt*.6)*.12,1.2);qs.visible=true;qs.position.set(3.5,9.5,6);qs.scale.setScalar(back(cl((lt-.3)/.4))+.001);qs.lookAt(cam.position);}
  finish();}
