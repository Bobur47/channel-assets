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
const skyHall=skyG('#0a0a1e','#2a2a5a',true),skyRoom=skyG('#2a2f5a','#4a4a7a'),skySpace=skyG('#02030c','#14183a',true);
scene.background=skyHall;
// ring-world picture (original)
const ringT=tex(480,300,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#05081e');g.addColorStop(1,'#1a2a5a');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#fff';for(let i=0;i<60;i++)c.fillRect(rnd(i)*w,rnd(i+3)*h,1.5,1.5);
  c.fillStyle='#ffb060';c.beginPath();c.arc(380,70,30,0,7);c.fill();c.strokeStyle='#8ac8ff';c.lineWidth=10;c.beginPath();c.ellipse(240,170,190,46,-.15,0,7);c.stroke();c.strokeStyle='#4a8a5a';c.lineWidth=4;c.beginPath();c.ellipse(240,170,190,46,-.15,.2,2.8);c.stroke();});
// stage
const stage=G();const sf=rbox(40,1.4,14,0x1a1a2a,.1);sf.position.y=-1.2;stage.add(sf);const scr=rbox(30,17,.6,0x0a0a14,.2);scr.position.set(0,10,-6);stage.add(scr);const sp=plane(28.6,15.6,ringT);sp.position.set(0,10,-5.68);stage.add(sp);
const seats=[];for(let r=0;r<2;r++)for(let i=0;i<7;i++){const h=new THREE.Mesh(new THREE.SphereGeometry(1.1,10,8),M([0x3a3a5a,0x4a3a4a,0x2a3a4a][(i+r)%3]));h.position.set(-15+i*5+r*2.5,0,14+r*4);stage.add(h);seats.push(h);}
// money + box
const coinT=tex(64,64,(c,w,h)=>{c.fillStyle='#ffd23f';c.beginPath();c.arc(32,32,30,0,7);c.fill();ctxText(c,'$',32,34,40,'#b08a1a',null)});
const coins=[...Array(10)].map(()=>{const c=new THREE.Mesh(new THREE.CylinderGeometry(1,1,.3,20),[M(0xd8a82a),new THREE.MeshBasicMaterial({map:coinT}),new THREE.MeshBasicMaterial({map:coinT})]);scene.add(c);return c;});
const studio=new THREE.Group();const sb=rbox(8,6,6,0xc0a080,.3);studio.add(sb);const sl=plane(6,2,tex(240,80,(c,w,h)=>{ctxText(c,'BUNGIE',w/2,h/2+4,52,'#14235c',null)}));sl.position.set(0,.5,3.02);studio.add(sl);scene.add(studio);
const tag=plane(9,3,tex(300,100,(c,w,h)=>{c.fillStyle='#3dff8a';c.beginPath();c.roundRect(4,4,w-8,h-8,30);c.fill();ctxText(c,'КУПЛЕНО',w/2,h/2+4,52,'#14235c',null)}),{transparent:true});scene.add(tag);
// console (generic)
const cons=new THREE.Group();const cb=rbox(10,3,8,0x1a1a1e,.5);cons.add(cb);const cl2=new THREE.Mesh(new THREE.TorusGeometry(1.2,.25,10,30),new THREE.MeshBasicMaterial({color:0x6aff5a}));cl2.position.set(0,.2,4.05);cons.add(cl2);scene.add(cons);
const tv=new THREE.Group();const tb=rbox(16,10,1,0x14141a,.3);tv.add(tb);const ts=plane(15,9,ringT);ts.position.z=.52;tv.add(ts);scene.add(tv);
// phone + anger
const phone=rbox(.8,1.6,.3,0x1a1a1a,.1);scene.add(phone);
const bang=plane(3,3,tex(128,128,(c,w,h)=>ctxText(c,'!',64,70,120,'#ff3d5a',null)),{transparent:true});scene.add(bang);
const steam=[0,1].map(()=>{const s=new THREE.Mesh(new THREE.SphereGeometry(.7,8,6),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.7}));scene.add(s);return s;});
// office w/ computer + calendar
const room=mkRoom(0x3a2f5a,0x3a2f4a);const desk=mkDesk();scene.add(desk);
const pc=new THREE.Group();const pcb=rbox(9,7,4,0xeef0f4,.8);pc.add(pcb);const pcs=plane(7.4,5,ringT);pcs.position.z=2.02;pcs.position.y=.4;pc.add(pcs);const pst=rbox(2,2,2,0xd8dae0,.3);pst.position.y=-4.4;pc.add(pst);scene.add(pc);
const calC=document.createElement('canvas');calC.width=400;calC.height=420;const calT=new THREE.CanvasTexture(calC);calT.colorSpace=THREE.SRGBColorSpace;const cal=plane(6,6.3,calT);scene.add(cal);
function drawCal(y){const g=calC.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,400,420);g.fillStyle='#ff3d5a';g.fillRect(0,0,400,110);ctxText(g,'ГОД',200,58,50,'#fff',null);ctxText(g,String(y),200,270,130,'#14235c',null);calT.needsUpdate=true;}
const qs=qbub();
const B=bot();scene.add(B);const S=human({shirt:0x1a1a1a,pants:0x3a4a7a,hair:0x2a2a2a});scene.add(S);const D=human({shirt:0x3a7aff,pants:0x2a2a4a,hair:0x3a2416});scene.add(D);const D2=human({shirt:0x3dff8a,pants:0x2a2a4a,hair:0x1a1a1a});scene.add(D2);
const SC=[[0,'hook'],[2.84,'stage'],[8.73,'cool'],[12.31,'buy'],[15.20,'xbox'],[18.59,'angry'],[22.51,'mac'],[25.42,'end']];
const PROPS=[stage,...coins,studio,tag,cons,tv,phone,bang,...steam,room,desk,pc,cal,qs];const CAST=[B,S,D,D2];
function update(t){const {id,lt}=begin(t);scene.background=skyHall;
  if(id==='hook'){scene.background=skyRoom;room.visible=true;place(pc,0,6.5,0,0,1);pc.rotation.y=Math.sin(t*.8)*.25;place(B,6,0,5,-.5,.42);idle(B,t);orbit(0,6,0,17-lt*.8,.1,.5);}
  if(id==='stage'){stage.visible=true;hemi.intensity=1.1;warm.intensity=60;warm.color.setHex(0x8ac8ff);warm.position.set(0,12,8);place(S,-6,0,0,.3,1);idle(S,t);S.userData.aR.rotation.set(-1.3,0,-.3);seats.forEach((h,i)=>h.position.y=Math.abs(Math.sin(t*3+i))*.2);orbit(0,9,0,26,Math.sin(lt*.3)*.1,0.5);}
  if(id==='cool'){stage.visible=true;hemi.intensity=1.1;warm.intensity=60;warm.color.setHex(0x8ac8ff);warm.position.set(0,12,8);place(S,-6,0,0,.3,1);idle(S,t);cheer(S,t);place(D,-1,0,1,0,1);idle(D,t);wave(D,t);seats.forEach((h,i)=>h.position.y=Math.abs(Math.sin(t*6+i))*.6);orbit(0,9,0,26,-.1,0.5);}
  if(id==='buy'){scene.background=skyRoom;room.visible=true;hemi.intensity=1.2;place(studio,1.5,1.5,-2,-.2,1);studio.position.y=1.5+Math.sin(t*2)*.2;tag.visible=lt>1.2;tag.position.set(1.5,7.5,2);tag.scale.setScalar(back(cl((lt-1.2)/.4))+.001);tag.rotation.set(0,-.2,-.1);
    coins.forEach((c,i)=>{c.visible=true;const ph=(t*.9+i/10)%1;c.position.set(-6+Math.sin(i*2)*3,14-ph*16,1+Math.cos(i)*2);c.rotation.set(Math.PI/2+t*3+i,0,t*2);});place(B,-8,0,5,.4,.42);idle(B,t);orbit(0,5,0,22,0,1.5);}
  if(id==='xbox'){scene.background=skySpace;place(tv,0,9,-4,0,1);place(cons,0,0,3,0,1);cons.rotation.y=Math.sin(t*.7)*.2;warm.intensity=40;warm.color.setHex(0x6aff5a);warm.position.set(0,4,8);place(B,8,0,6,-.5,.42);idle(B,t);cheer(B,t);orbit(0,6,0,23,Math.sin(lt*.4)*.1,1);}
  if(id==='angry'){scene.background=skyRoom;room.visible=true;hemi.intensity=1;warm.intensity=50;warm.color.setHex(0xff3a2a);warm.position.set(0,8,6);place(S,0,0,0,0,1);idle(S,t,.5);S.userData.body.rotation.z=Math.sin(t*14)*.04;S.userData.aR.rotation.set(-2.6,0,-.3);S.userData.aL.rotation.set(-.6,0,.2);
    phone.visible=true;phone.position.set(-1.4,7.4,.8);phone.rotation.set(0,0,.3);bang.visible=true;bang.position.set(3,10+Math.sin(t*10)*.3,0);bang.scale.setScalar(1+Math.sin(t*12)*.1);steam.forEach((s,i)=>{s.visible=true;const ph=(t*1.5+i/2)%1;s.position.set((i?1.6:-1.6),8.2+ph*3,0);s.scale.setScalar(.5+ph);s.material.opacity=.7-ph*.7;});
    orbit(0,6,0,16,.1,1);}
  if(id==='mac'){scene.background=skyRoom;room.visible=true;place(desk,-4,0,0,.2,1);place(pc,6,5.5,-2,-.2,.9);cal.visible=true;cal.position.set(-6,12,-14.4);drawCal(Math.min(2003,1999+Math.floor(lt*2.2)));place(D2,-4.5,0,-4.5,.2,1);idle(D2,t);if(lt>1.8)cheer(D2,t);else typing(D2,t);place(B,9,0,6,-.6,.42);idle(B,t);orbit(0,6,0,23,.1,1.5);}
  if(id==='end'){scene.background=skySpace;place(tv,0,9,-6,0,1);place(B,0,0,4,0,.55);idle(B,t);cheer(B,t);orbit(0,6,0,22,Math.sin(lt*.6)*.12,2);qs.visible=true;qs.position.set(7,12,5);qs.scale.setScalar(back(cl((lt-.3)/.4))+.001);qs.lookAt(cam.position);}
  finish();}
