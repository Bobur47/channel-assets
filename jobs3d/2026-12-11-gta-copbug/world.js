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
const skyDay=skyG('#3a8fe0','#bfe6ff'),skyRoom=skyG('#2a2f5a','#4a4a7a'),skyDusk=skyG('#2a1a4a','#ff8a5a');
scene.background=skyDay;
// city
const city=G();const gr=new THREE.Mesh(new THREE.CircleGeometry(110,48),M(0x6a9a5a,{roughness:1}));gr.rotation.x=-Math.PI/2;gr.position.y=-1.55;city.add(gr);
const ring=new THREE.Mesh(new THREE.RingGeometry(13,23,64),M(0x3a3a44,{roughness:.9}));ring.rotation.x=-Math.PI/2;ring.position.y=-1.5;city.add(ring);
const dash=new THREE.Mesh(new THREE.RingGeometry(17.8,18.2,64),new THREE.MeshBasicMaterial({color:0xfff27a}));dash.rotation.x=-Math.PI/2;dash.position.y=-1.45;city.add(dash);
const BC=[0xff7a2f,0x5ff5ff,0xff5fa8,0xffd23f,0x8a7aff,0x3dff8a];
for(let i=0;i<18;i++){const a=i/18*Math.PI*2;const r=58+rnd(i)*14;const h=8+rnd(i+4)*22;const b=rbox(7,h,7,BC[i%6],.3);b.position.set(Math.cos(a)*r,h/2-1.5,Math.sin(a)*r);city.add(b);
  const wn=plane(5.6,h*.8,tex(64,128,(c,w,hh)=>{c.fillStyle='rgba(20,35,92,.35)';for(let y=8;y<hh-8;y+=16)for(let x=8;x<w-8;x+=18)c.fillRect(x,y,10,9)}),{transparent:true});wn.position.set(Math.cos(a)*(r-3.55),h/2-1.5,Math.sin(a)*(r-3.55));wn.lookAt(0,h/2-1.5,0);city.add(wn);}
for(let i=0;i<10;i++){const a=i/10*Math.PI*2+.3;const tr=new THREE.Group();const tk=rbox(.8,3,.8,0x6a4a2a,.1);tk.position.y=0;tr.add(tk);const cr=new THREE.Mesh(new THREE.SphereGeometry(i%2?1.4:2.2,12,10),M(0x2f9a4a));cr.position.y=i%2?2:2.8;tr.add(cr);if(i%2)tr.scale.setScalar(.6);tr.position.set(Math.cos(a)*(i%2?8:30),-.2,Math.sin(a)*(i%2?8:30));city.add(tr);}
const P1=car(0xffd23f,false);scene.add(P1);const cops=[0,1,2].map(()=>{const c=car(0xf4f6fa,true);scene.add(c);return c;});
const smoke=[0,1,2,3,4,5].map(()=>{const s=new THREE.Mesh(new THREE.SphereGeometry(1,10,8),new THREE.MeshBasicMaterial({color:0xdddddd,transparent:true}));scene.add(s);return s;});
function onRing(c,ang,r,wob){c.visible=true;c.position.set(Math.cos(ang)*r,-1.5,Math.sin(ang)*r);c.rotation.set(0,-ang+(wob||0),0);}
// office
const room=mkRoom(0x3a2f5a,0x3a2f4a);const desk=mkDesk();scene.add(desk);
const board=new THREE.Group();const bb=rbox(14,9,.4,0xf4f6fa,.2);board.add(bb);const bt=plane(13,8,tex(520,320,(c,w,h)=>{c.strokeStyle='#14235c';c.lineWidth=6;c.strokeRect(40,60,180,120);c.strokeRect(300,160,180,120);c.beginPath();c.moveTo(220,120);c.lineTo(300,220);c.stroke();ctxText(c,'КОПЫ',130,120,40,'#2a6aff',null);ctxText(c,'ГОНЩИК',390,220,40,'#ff3d5a',null);}));bt.position.z=.22;board.add(bt);scene.add(board);
const zz=[0,1,2].map(()=>{const z=plane(1.6,1.6,tex(96,96,(c,w,h)=>ctxText(c,'Z',48,52,80,'#ffffff',null)),{transparent:true});scene.add(z);return z;});
const qs=qbub();
const B=bot();scene.add(B);const C=coder();scene.add(C);const D1=human({shirt:0xff7a2f,pants:0x2a2a4a,hair:0x3a2416});scene.add(D1);
const SC=[[0,'hook'],[2.60,'studio'],[8.77,'boring'],[12.00,'bug'],[18.12,'keep'],[21.67,'gta'],[25.22,'end']];
const PROPS=[city,P1,...cops,...smoke,room,desk,board,...zz,qs];const CAST=[B,C,D1];
function chase(t,sp,crazy){const a0=t*sp;onRing(P1,a0,18,Math.sin(t*5)*.15*crazy);P1.position.y=-1.5;cops.forEach((c,i)=>{const lag=(.35+i*.3)*(1-crazy*.5)+Math.sin(t*3+i)*.08*crazy;const r=18+Math.sin(t*4+i*2)*2.5*crazy;onRing(c,a0-lag,r,Math.sin(t*7+i)*.5*crazy);flash(c,t+i*.3);
    if(crazy>0){c.rotation.z=Math.sin(t*9+i)*.08;}});
  smoke.forEach((s,i)=>{const ph=(t*1.5+i/6)%1;const a=a0-.12-ph*.3;s.visible=true;s.position.set(Math.cos(a)*18,-1+ph*1.5,Math.sin(a)*18);s.scale.setScalar(.5+ph*1.4);s.material.opacity=.7-ph*.7;});}
function update(t){const {id,lt}=begin(t);scene.background=skyDay;
  if(id==='hook'){city.visible=true;chase(t,.9,1);const a=t*.9;orbit(Math.cos(a)*18,1,Math.sin(a)*18,14,-a-.55,4);}
  if(id==='studio'){scene.background=skyRoom;room.visible=true;hemi.intensity=1.2;place(desk,4,0,1,-.2,1);place(C,4.8,0,-3.3,-.2,1);idle(C,t,.3);typing(C,t);place(board,-9,7,-9,.25,1);
    place(D1,-6,0,0,.4,1);idle(D1,t);D1.userData.aR.rotation.set(-1.6,0,-.5);place(B,11,0,6,-.6,.4);idle(B,t);orbit(0,5,0,23,.15+lt*.03,2);}
  if(id==='boring'){city.visible=true;chase(t,.35,0);place(B,0,0,0,0,.6);idle(B,t,.3);sad(B);B.userData.body.rotation.x=.3;
    zz.forEach((z,i)=>{z.visible=true;const ph=(t*.6+i/3)%1;z.position.set(2+ph*3,9+ph*5,1);z.scale.setScalar(.6+ph);z.lookAt(cam.position);});orbit(0,3,0,22,.2+lt*.02,11);}
  if(id==='bug'){city.visible=true;chase(t,1.1,1);warm.intensity=60*(Math.floor(t*8)%2);warm.color.setHex(0xff2a3a);const a=t*1.1;warm.position.set(Math.cos(a)*18,6,Math.sin(a)*18);
    orbit(Math.cos(a)*18,1,Math.sin(a)*18,13,-a-.6,3.5);}
  if(id==='keep'){scene.background=skyRoom;room.visible=true;place(desk,0,0,0,0,1);[[C,-4,-5],[D1,4,-5]].forEach(([p,x,z])=>{place(p,x,0,z,0,1);idle(p,t+x);cheer(p,t+x);hop(p,t+x,3,.6);});
    place(B,9,0,5,-.6,.4);idle(B,t);cheer(B,t);orbit(0,5,0,22,Math.sin(lt*.5)*.12,2);}
  if(id==='gta'){scene.background=skyDusk;hemi.intensity=1.3;city.visible=true;chase(t,1.2,1);const ag=t*1.2;orbit(Math.cos(ag-.2)*18,0,Math.sin(ag-.2)*18,16,-ag-.9,9);}
  if(id==='end'){scene.background=skyDusk;city.visible=true;chase(t,.8,.6);place(B,0,0,0,0,.6);idle(B,t);cheer(B,t);qs.visible=true;qs.position.set(5,10,4);qs.scale.setScalar(back(cl((lt-.3)/.4))+.001);qs.lookAt(cam.position);orbit(0,4,0,22,Math.sin(lt*.6)*.15,4);}
  finish();}
