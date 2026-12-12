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
const skyDay=skyG('#3a8fe0','#bfe6ff'),skyRoom=skyG('#2a2f5a','#4a4a7a'),skyDusk=skyG('#2a1a4a','#ff8a5a'),skyNight=skyG('#0a0f2a','#2a2f5a',true);
scene.background=skyDay;
// blocky field
const field=G();const gr=new THREE.Mesh(new THREE.CircleGeometry(120,48),M(0x5aa84a,{roughness:1}));gr.rotation.x=-Math.PI/2;gr.position.y=-1.55;field.add(gr);
for(let i=0;i<26;i++){const a=rnd(i)*Math.PI*2,r=26+rnd(i+3)*50;const tr=new THREE.Group();const tk=rbox(2,6,2,0x7a5232,.05);tk.position.y=1.5;tr.add(tk);const lf=rbox(7,6,7,0x2f8a3a,.08);lf.position.y=7;tr.add(lf);tr.position.set(Math.cos(a)*r,-1.5,Math.sin(a)*r);field.add(tr);}
for(let i=0;i<14;i++){const a=rnd(i+40)*Math.PI*2,r=18+rnd(i+50)*30;const b=rbox(3,3,3,[0x8a6a4a,0x9a9aa4,0x5aa84a][i%3],.05);b.position.set(Math.cos(a)*r,0,Math.sin(a)*r);field.add(b);}
// pig (original, box style). k: 0 normal, 1 swapped height/length
const PINKC=new THREE.Color(0xff9ab8),LIME=new THREE.Color(0x7ad84a),PINKD=new THREE.Color(0xe86a90),LIMED=new THREE.Color(0x4aa82a);
function mkPig(){const g=new THREE.Group();const bodyM=M(0xff9ab8),darkM=M(0xe86a90);
  const body=new THREE.Mesh(rgeo(1,1,1,.08),bodyM);g.add(body);
  const head=new THREE.Group();g.add(head);const hd=new THREE.Mesh(rgeo(6,6,5,.1),bodyM);head.add(hd);
  const sn=new THREE.Mesh(rgeo(3,2,1.2,.2),darkM);sn.position.set(0,-.8,2.8);head.add(sn);
  const nm=M(0x5a2030);for(const x of[-.7,.7]){const n=rbox(.5,.7,.3,0x5a2030,.2);n.position.set(x,-.8,3.45);head.add(n);}
  for(const x of[-1.6,1.6]){const w=rbox(1.3,1.3,.3,0xffffff,.2);w.position.set(x,1,2.55);head.add(w);const p=rbox(.7,.8,.3,0x14235c,.2);p.position.set(x,.9,2.7);head.add(p);}
  for(const x of[-2.2,2.2]){const e=rbox(1.6,1.2,.5,0xe86a90,.2);e.position.set(x,3.3,0);head.add(e);}
  const legs=[];for(const [x,z] of[[-2.5,1],[2.5,1],[-2.5,-1],[2.5,-1]]){const l=new THREE.Mesh(rgeo(2,1,2,.15),darkM);g.add(l);legs.push([l,x,z]);}
  g.userData={body,head,legs,bodyM,darkM};scene.add(g);return g;}
function pigShape(p,k,col){const u=p.userData;k=cl(k);const bw=7,bh=5+7*k,bl=12-7.5*k,lh=3-1.2*k;
  u.legs.forEach(([l,x,z])=>{l.scale.set(1,lh,1);l.position.set(x,lh/2,z*(bl/2-1.2));});
  u.body.scale.set(bw,bh,bl);u.body.position.set(0,lh+bh/2,0);
  u.head.position.set(0,lh+bh*(1-k)*.75+(bh+3)*k*1,bl/2*(1-k)+2*(1-k)+.4*k);
  const c=col||0;u.bodyM.color.copy(PINKC).lerp(LIME,c);u.darkM.color.copy(PINKD).lerp(LIMED,c);}
const PIG=mkPig();const PIG2=mkPig();
// number cards
function card(txt,lab,col){const g=new THREE.Group();const b=rbox(7,7,.6,col,.2);g.add(b);const t=plane(6.4,6.4,tex(256,256,(c,w,h)=>{ctxText(c,lab,128,50,34,'#ffffff',null,0,700);ctxText(c,txt,128,150,130,'#ffffff','#14235c',.12);}));t.position.z=.35;g.add(t);scene.add(g);return g;}
const cH=card('5','ВЫСОТА',0x2a6aff),cL=card('12','ДЛИНА',0xff3d5a);
// room
const room=mkRoom(0x3a2f5a,0x3a2f4a);const desk=mkDesk();scene.add(desk);
const scr=new THREE.Group();const sb=rbox(9,6,.5,0x14141a,.2);scr.add(sb);const st=plane(8.4,5.4,tex(420,270,(c,w,h)=>{c.fillStyle='#0d1a3a';c.fillRect(0,0,w,h);c.font='700 22px monospace';const L=['pig.height = 5;','pig.length = 12;','','// ...','pig.draw();'];L.forEach((s,i)=>{c.fillStyle=i<2?'#3dff8a':'#8aa0d0';c.fillText(s,20,40+i*40)})}));st.position.z=.27;scr.add(st);scene.add(scr);
const cal=plane(4,4,tex(200,200,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.fillStyle='#ff3d5a';c.fillRect(0,0,w,60);ctxText(c,'2009',100,130,70,'#14235c',null)}));scene.add(cal);
// paint bucket + drops
const bucket=new THREE.Group();const bk=new THREE.Mesh(new THREE.CylinderGeometry(2,1.6,3,18),M(0xc0c8d4,{metalness:.4}));bucket.add(bk);const pt=new THREE.Mesh(new THREE.CylinderGeometry(1.8,1.8,.3,18),M(0x7ad84a));pt.position.y=1.3;bucket.add(pt);scene.add(bucket);
const drops=[...Array(10)].map(()=>{const d=new THREE.Mesh(new THREE.SphereGeometry(.6,10,8),M(0x7ad84a));scene.add(d);return d;});
// explosion bits
const bits=[...Array(36)].map((_,i)=>{const b=rbox(2.2,2.2,2.2,i%3?0x7ad84a:0xffd23f,.1);scene.add(b);return b;});
const ring=new THREE.Mesh(new THREE.SphereGeometry(1,24,16),new THREE.MeshBasicMaterial({color:0xfff2a0,transparent:true}));scene.add(ring);
const hiss=plane(8,3,tex(400,150,(c,w,h)=>ctxText(c,'ШШШ...',200,75,90,'#ffffff','#14235c',.14)));scene.add(hiss);
const qs=qbub();
const B=bot();scene.add(B);const C=coder();scene.add(C);
const SC=[[0,'hook'],[3.45,'notch'],[9.0,'pig'],[10.25,'bug'],[13.55,'tall'],[18.8,'paint'],[24.25,'boom'],[26.3,'born'],[28.1,'end']];
const PROPS=[field,PIG,PIG2,cH,cL,room,desk,scr,cal,bucket,...drops,...bits,ring,hiss,qs];const CAST=[B,C];
function pigAt(p,x,z,ry,k,c,s=1){p.visible=true;p.position.set(x,-1.5,z);p.rotation.set(0,ry,0);p.scale.setScalar(s);pigShape(p,k,c);}
function update(t){const {id,lt,d}=begin(t);scene.background=skyDay;
  if(id==='hook'){scene.background=skyNight;hemi.intensity=.8;field.visible=true;pigAt(PIG,-4,-4,.5,1,1);const bob=Math.sin(t*3)*.3;PIG.position.y+=bob;
    place(B,8,0,4,-.5,.5);idle(B,t);B.userData.body.rotation.z=Math.sin(t*6)*.06;qs.visible=true;qs.position.set(10,11,5);qs.scale.setScalar(back(cl((lt-.2)/.4))+.001);qs.lookAt(cam.position);
    warm.intensity=40;warm.color.setHex(0x9aff7a);warm.position.set(0,10,10);orbit(0,13,0,26,.1-lt*.05,1);}
  if(id==='notch'){scene.background=skyRoom;room.visible=true;hemi.intensity=1.2;place(desk,0,0,2,0,1);place(C,0,0,-1.3,0,1);idle(C,t,.3);typing(C,t);
    place(scr,-9,6,-6,.35,1);place(cal,9,10,-14,0,1);place(B,10,0,5,-.6,.4);idle(B,t);orbit(0,6,0,21,-.1+lt*.03,2);}
  if(id==='pig'){field.visible=true;pigAt(PIG,0,0,.6+Math.sin(t)*.1,0,0);hop(B,t,3,.6);place(B,-9,0,4,.6,.4);idle(B,t);wave(B,t);orbit(0,5,0,20,.25+lt*.06,3);}
  if(id==='bug'){scene.background=skyRoom;room.visible=true;hemi.intensity=1.2;place(scr,0,8,-6,0,1.2);place(desk,0,0,2,0,1);place(C,0,0,-1.3,0,1);idle(C,t,.3);typing(C,t);
    const s=eio((lt-.9)/1.2);cH.visible=cL.visible=true;cH.position.set(-6+12*s,13+Math.sin(s*Math.PI)*3,4);cL.position.set(6-12*s,13-Math.sin(s*Math.PI)*3,4.5);cH.rotation.set(0,s*Math.PI*2,0);cL.rotation.set(0,-s*Math.PI*2,0);
    warm.intensity=s>0&&s<1?50:0;warm.color.setHex(0xff2a3a);warm.position.set(0,12,8);orbit(0,11,0,24,0,1.5);}
  if(id==='tall'){field.visible=true;const k=eio((lt-.3)/2.2);pigAt(PIG,0,0,.5+lt*.12,k,0);place(B,-7,0,6,.6,.4);idle(B,t);if(lt>2.5){B.userData.body.rotation.x=-.2;hop(B,t,5,.8);}
    orbit(0,6+k*7,0,21+k*5,.3,2+k*1);}
  if(id==='paint'){field.visible=true;const c=eio((lt-.8)/2.2);pigAt(PIG,0,0,.4,1,c);bucket.visible=true;bucket.position.set(6,20,2);bucket.rotation.z=.9*eio(lt/.8);
    drops.forEach((dr,i)=>{const ph=(lt*1.3+i/10)%1;dr.visible=lt>.5&&lt<3.4;dr.position.set(4-i*.3+Math.sin(i)*1.2,19-ph*10,1+Math.cos(i*2)*1.5);});
    place(C,-9,0,4,.5,1);idle(C,t);C.userData.aR.rotation.set(-1.8,0,-.3);place(B,7,0,6,-.6,.4);idle(B,t);
    if(lt>3.2){hiss.visible=true;hiss.position.set(-5,16+Math.sin(t*20)*.2,4);hiss.lookAt(cam.position);PIG.position.x=Math.sin(t*40)*.15;}
    orbit(0,13,0,26,.15-lt*.03,2);}
  if(id==='boom'){field.visible=true;const e=lt-.5;if(e<0){pigAt(PIG,0,0,.4,1,1);PIG.scale.setScalar(1+lt*.4);PIG.position.x=Math.sin(t*60)*.3;}
    else{ring.visible=e<.6;ring.scale.setScalar(2+e*25);ring.position.set(0,8,0);ring.material.opacity=1-e/.6;warm.intensity=120*Math.max(0,1-e*2);warm.color.setHex(0xfff2a0);warm.position.set(0,8,6);
      bits.forEach((b,i)=>{b.visible=true;const a=rnd(i)*Math.PI*2,v=8+rnd(i+7)*14,up=6+rnd(i+3)*12;b.position.set(Math.cos(a)*v*e,8+up*e-9*e*e,Math.sin(a)*v*e);b.rotation.set(e*5+i,e*4,0);});
      place(B,-11,0,6,.6,.4);idle(B,t);B.userData.body.rotation.x=.3;}
    orbit(0,12,0,26,.2,2);}
  if(id==='born'){scene.background=skyDusk;hemi.intensity=1.3;field.visible=true;const s=back(cl(lt/.6));pigAt(PIG,0,0,.3+lt*.3,1,1,Math.max(.01,s));place(B,-7,0,6,.6,.4);idle(B,t);cheer(B,t);orbit(0,12,0,26,.2+lt*.05,2);}
  if(id==='end'){scene.background=skyDusk;field.visible=true;pigAt(PIG,-6,-8,.5,1,1,.9);place(B,4,0,4,-.2,.6);idle(B,t);wave(B,t);qs.visible=true;qs.position.set(7,10,6);qs.scale.setScalar(back(cl((lt-.3)/.4))+.001);qs.lookAt(cam.position);orbit(0,11,0,26,Math.sin(lt*.6)*.12,3);}
  finish();}
