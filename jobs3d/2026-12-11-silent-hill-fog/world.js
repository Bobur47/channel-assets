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
const skyClear=skyG('#6a8ab0','#c8d4e0'),skyRoom=skyG('#2a2f5a','#4a4a7a');
const FOGC=0xb8bcc4;
scene.background=skyClear;
// town
const town=G();const gr=new THREE.Mesh(new THREE.PlaneGeometry(300,300),M(0x6a6a70,{roughness:1}));gr.rotation.x=-Math.PI/2;gr.position.y=-1.55;town.add(gr);
const road=rbox(10,.1,300,0x3a3a40,.02);road.position.y=-1.5;town.add(road);
const HB=[];for(let i=0;i<24;i++){const side=i%2?1:-1;const z=10-Math.floor(i/2)*14;const h=8+rnd(i)*12;const g=new THREE.Group();const b=rbox(9,h,9,[0x8a7a6a,0x7a6a5a,0x9a8a7a,0x6a6a7a][i%4],.2);b.position.y=h/2-1.5;g.add(b);
  const rf=new THREE.Mesh(new THREE.ConeGeometry(7,4,4),M(0x5a3a32,{flatShading:true}));rf.position.y=h-1.5+2;rf.rotation.y=Math.PI/4;g.add(rf);
  const wn=plane(6.6,h*.6,tex(64,96,(c,w,hh)=>{c.fillStyle='rgba(30,30,40,.6)';for(let y=8;y<hh-8;y+=22)for(let x=8;x<w-8;x+=22)c.fillRect(x,y,12,14)}),{transparent:true});wn.position.set(-side*4.56,h/2,0);wn.rotation.y=-side*Math.PI/2;g.add(wn);
  g.position.set(side*13,0,z);town.add(g);HB.push(g);}
const lamps=[];for(let i=0;i<8;i++){const l=new THREE.Group();const p=new THREE.Mesh(new THREE.CylinderGeometry(.2,.2,8,8),M(0x2a2a30));p.position.y=2.5;l.add(p);const bl=new THREE.Mesh(new THREE.SphereGeometry(.6,10,8),new THREE.MeshBasicMaterial({color:0xfff2b0}));bl.position.y=6.7;l.add(bl);l.position.set((i%2?1:-1)*6.5,0,6-i*12);town.add(l);lamps.push(l);}
// flashlight + enemy blob
const torch=new THREE.SpotLight(0xfff2c0,0,60,.5,.5,1);scene.add(torch);scene.add(torch.target);
const beam=new THREE.Mesh(new THREE.ConeGeometry(4,16,24,1,true),new THREE.MeshBasicMaterial({color:0xfff2c0,transparent:true,opacity:.12,side:THREE.DoubleSide,depthWrite:false}));scene.add(beam);
const shade=new THREE.Group();const sb=new THREE.Mesh(new THREE.SphereGeometry(2,14,12),M(0x1a1416,{roughness:1}));sb.scale.set(1,1.5,1);sb.position.y=3;shade.add(sb);for(const x of[-.6,.6]){const e=new THREE.Mesh(new THREE.SphereGeometry(.22,8,6),new THREE.MeshBasicMaterial({color:0xff3a2a}));e.position.set(x,4,1.8);shade.add(e);}scene.add(shade);
const radio=new THREE.Group();const rb=rbox(2.6,1.8,1,0x3a3a40,.2);radio.add(rb);const ant=new THREE.Mesh(new THREE.CylinderGeometry(.06,.06,2,6),M(0x9aa0aa));ant.position.set(.9,1.8,0);radio.add(ant);const rg=plane(1.6,1,tex(64,40,(c,w,h)=>{for(let i=0;i<300;i++){c.fillStyle=Math.random()>.5?'#ddd':'#333';c.fillRect(Math.random()*w,Math.random()*h,2,2)}}));rg.position.set(-.3,0,.52);radio.add(rg);scene.add(radio);
const waves=[0,1,2].map(()=>{const w=new THREE.Mesh(new THREE.TorusGeometry(1,.08,6,24,Math.PI*.6),new THREE.MeshBasicMaterial({color:0xff5a3a,transparent:true}));scene.add(w);return w;});
// office
const room=mkRoom(0x3a3448,0x2a2632);const desk=mkDesk();scene.add(desk);
const sk=[0,1,2].map(()=>{const s=plane(3.4,2.4,tex(160,110,(c,w,h)=>{c.fillStyle='#f4f6fa';c.fillRect(0,0,w,h);c.strokeStyle='#5a5a6a';c.lineWidth=4;c.strokeRect(20,30,50,60);c.strokeRect(90,20,50,70);c.beginPath();c.moveTo(10,95);c.lineTo(150,95);c.stroke();}));scene.add(s);return s;});
const ps=new THREE.Group();const pb=rbox(8,1.8,6,0xc0c4cc,.4);ps.add(pb);const lidp=new THREE.Mesh(new THREE.CylinderGeometry(2.2,2.2,.3,32),M(0xa8acb4));lidp.position.set(1.2,1,0);ps.add(lidp);const pbt=rbox(.9,.3,.6,0x5a5a68,.1);pbt.position.set(-2.6,1,1.8);ps.add(pbt);scene.add(ps);
const qs=qbub();
const B=bot();scene.add(B);const WK=human({shirt:0x5a6a8a,pants:0x2a2a3a,hair:0x3a2416});scene.add(WK);
const T1=coder();scene.add(T1);const T2=human({shirt:0x8a5a4a,pants:0x2a2a4a,hair:0x1a1a1a});scene.add(T2);const T3=human({shirt:0x4a7a5a,pants:0x2a2a4a,hair:0x6a3a1a});scene.add(T3);
const SC=[[0,'hook'],[3.33,'year'],[6.97,'team'],[10.28,'popin'],[15.47,'fog'],[18.98,'radio'],[23.33,'result'],[26.96,'end']];
const PROPS=[town,torch,beam,shade,radio,...waves,room,desk,...sk,ps,qs];const CAST=[B,WK,T1,T2,T3];
function setFog(d,dark){const c=new THREE.Color(FOGC).lerp(new THREE.Color(0x14141a),dark||0);scene.fog=new THREE.FogExp2(c.getHex(),d);scene.background=c;}
function houses(cutoff){HB.forEach((h,i)=>{h.scale.y=1;h.visible=h.position.z>cutoff;});}
function update(t){const {id,lt}=begin(t);scene.background=skyClear;torch.intensity=0;
  if(id==='hook'){town.visible=true;houses(-999);setFog(.05);place(WK,0,0,-4-lt*1.2,Math.PI,1);walk(WK,t,.6,.6);place(B,4,0,2,-.4,.4);idle(B,t);B.userData.body.rotation.z=Math.sin(t*6)*.05;orbit(0,4,0,10,.1,1.5);}
  if(id==='year'){scene.background=skyRoom;room.visible=true;hemi.intensity=1.1;place(ps,0,3.4,2,0,1);ps.rotation.set(.25,Math.sin(t*.8)*.4,0);place(desk,0,0,0,0,1);place(B,8,0,6,-.6,.4);idle(B,t);orbit(0,5,0,20,Math.sin(lt*.5)*.12,2);}
  if(id==='team'){scene.background=skyRoom;room.visible=true;hemi.intensity=1;[[T1,-5,-4,.3],[T2,0,-5,0],[T3,5,-4,-.3]].forEach(([p,x,z,r])=>{place(p,x,0,z,r,1);idle(p,t+x,.4);sad(p);});
    sk.forEach((s,i)=>{s.visible=true;s.position.set(-8+i*8,10+Math.sin(t+i)*.2,-14.4);});place(B,9,0,5,-.6,.4);idle(B,t);sad(B);orbit(0,4,0,21,Math.sin(lt*.5)*.12,2);}
  if(id==='popin'){town.visible=true;const cut=-10-((lt*20)%60);houses(cut);HB.forEach(h=>{const z=h.position.z;const d=z-cut;h.scale.y=d<12?Math.max(.05,d/12):1;});
    place(B,2,0,-6,Math.PI,.45);walk(B,t,.7,.6);orbit(0,6,-20,26,.25,6);}
  if(id==='fog'){town.visible=true;houses(-999);HB.forEach(h=>h.scale.y=1);const k=eio(cl(lt/2));setFog(.005+k*.06,k*.4);hemi.intensity=1.5-k*.6;place(B,0,0,4,0,.45);idle(B,t);orbit(0,5,0,16,.2,2);}
  if(id==='radio'){town.visible=true;houses(-999);setFog(.05,.75);hemi.intensity=.45;sun.intensity=.3;warm.intensity=60;warm.color.setHex(0xffe0b0);warm.position.set(1,6,-6);place(WK,0,0,0,Math.PI,1);walk(WK,t,.4,.5);WK.userData.aR.rotation.set(-1.3,0,0);
    torch.intensity=500;torch.position.set(1.6,4,-1);torch.target.position.set(0,0,-20);beam.visible=true;beam.position.set(1.6,3.2,-9);beam.rotation.set(-Math.PI/2+.08,0,0);
    radio.visible=true;radio.position.set(-2.6,4.2,.4);radio.rotation.set(0,Math.PI,Math.sin(t*30)*.05);waves.forEach((w,i)=>{w.visible=true;const ph=(t*1.4+i/3)%1;w.position.set(-2.6,5.6+ph*1.2,.4);w.scale.setScalar(.5+ph*2);w.rotation.set(0,0,Math.PI*.2);w.material.opacity=1-ph;});
    shade.visible=lt>1.5;shade.position.set(-4,-1.5,7-cl((lt-1.5)/3)*3);shade.rotation.y=Math.PI;orbit(0,7,0,12,Math.PI-.4,.4);}
  if(id==='result'){town.visible=true;houses(-999);setFog(.045,.3);hemi.intensity=1;lamps.forEach(l=>l.visible=true);place(B,0,0,4,0,.5);idle(B,t);B.userData.body.rotation.z=Math.sin(t*5)*.06;shade.visible=true;shade.position.set(-4,-1.5,-14);orbit(0,5,-2,16,-.2+lt*.05,2.5);}
  if(id==='end'){town.visible=true;houses(-999);setFog(.04,.2);place(B,0,0,4,0,.55);idle(B,t);qs.visible=true;qs.position.set(5,11,6);qs.scale.setScalar(back(cl((lt-.3)/.4))+.001);qs.lookAt(cam.position);orbit(0,5,0,20,Math.sin(lt*.6)*.12,2);}
  finish();}
