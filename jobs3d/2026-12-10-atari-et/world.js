// ---------- world ----------
const skyDesert=tex(16,512,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#3a8fe0');g.addColorStop(.55,'#9fd4f2');g.addColorStop(1,'#ffe2b0');c.fillStyle=g;c.fillRect(0,0,w,h)});
const skyDusk=tex(16,512,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#2a1a4a');g.addColorStop(.6,'#c4507a');g.addColorStop(1,'#ffb060');c.fillStyle=g;c.fillRect(0,0,w,h)});
const skyNight=tex(16,512,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#060a1e');g.addColorStop(1,'#26305e');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#fff';for(let i=0;i<60;i++)c.fillRect(rnd(i)*w,rnd(i+9)*h*.7,1.5,1.5)});
const skyRoom=tex(16,512,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#3a2f5a');g.addColorStop(1,'#6a5a8a');c.fillStyle=g;c.fillRect(0,0,w,h)});
const skyStore=tex(16,512,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#dfe8f5');g.addColorStop(1,'#fff');c.fillStyle=g;c.fillRect(0,0,w,h)});
scene.background=skyDesert;
// desert
const desert=G();const sand=new THREE.Mesh(new THREE.CircleGeometry(120,48),M(0xe8c48a,{roughness:.95}));sand.rotation.x=-Math.PI/2;sand.position.y=-1.5;desert.add(sand);
for(let i=0;i<9;i++){const a=Math.PI+.2+i/9*(Math.PI-.4),r=34+rnd(i)*20;const cac=G(desert);const tr=new THREE.Mesh(new THREE.CylinderGeometry(.8,.9,7,10),M(0x3a9a4a));tr.position.y=2;cac.add(tr);const ar=new THREE.Mesh(new THREE.CylinderGeometry(.5,.5,3,8),M(0x3a9a4a));ar.position.set(1.3,3,0);cac.add(ar);cac.position.set(Math.cos(a)*r,0,Math.sin(a)*r-20);}
for(let i=0;i<5;i++){const mt=new THREE.Mesh(new THREE.ConeGeometry(14+i*3,10+rnd(i)*8,5),M(0xc8885a,{flatShading:true}));mt.position.set(-60+i*30,2,-70);desert.add(mt);}
// pit
const pit=G();const hole=new THREE.Mesh(new THREE.CircleGeometry(9,40),M(0x4a3220,{roughness:1}));hole.rotation.x=-Math.PI/2;hole.position.y=-1.45;pit.add(hole);
const rim=new THREE.Mesh(new THREE.TorusGeometry(9.3,.9,8,40),M(0xb88a5a,{roughness:1}));rim.rotation.x=Math.PI/2;rim.position.y=-1.3;pit.add(rim);
const mound=new THREE.Mesh(new THREE.SphereGeometry(9.5,32,12,0,Math.PI*2,0,Math.PI/2),M(0xdcb47a,{roughness:1}));mound.scale.y=.25;mound.position.y=-1.5;pit.add(mound);
// cartridge
const labT=[0,1,2].map(k=>tex(120,90,(c,w,h)=>{const cols=[['#ff7a2f','#ffd23f'],['#3a7aff','#5ff5ff'],['#ff3d5a','#ffd23f']][k];c.fillStyle=cols[0];c.fillRect(0,0,w,h);c.fillStyle=cols[1];for(let i=0;i<5;i++)c.fillRect(0,12+i*14,w,6);c.fillStyle='#14235c';c.fillRect(10,64,100,20);}));
function cart(k=0){const g=new THREE.Group();const b=rbox(3,3.6,.9,0x2a2a30,.15);g.add(b);const l=plane(2.4,1.8,labT[k%3]);l.position.set(0,.5,.47);g.add(l);const ed=rbox(2.6,.5,.7,0x1a1a20,.1);ed.position.y=-2;g.add(ed);return g;}
const carts=[];for(let i=0;i<46;i++){const c=cart(i);scene.add(c);carts.push(c);}
// truck
function truck(col){const g=new THREE.Group();const cab=rbox(4,4.4,4.2,col,.3);cab.position.set(5,2.9,0);g.add(cab);const win=plane(3.4,1.6,tex(8,8,(c,w,h)=>{c.fillStyle='#9fd4ff';c.fillRect(0,0,w,h)}));win.position.set(7.02,3.8,0);win.rotation.y=Math.PI/2;g.add(win);
  const ch=rbox(12,.8,4,0x3a3a40,.1);ch.position.set(0,1.1,0);g.add(ch);const bed=new THREE.Group();const bb=rbox(8,3.2,4.2,0x8a9098,.15);bb.position.set(4,1.6,0);bed.add(bb);bed.position.set(-5,1.5,0);g.add(bed);g.userData.bed=bed;
  for(const [x,z] of[[-4,2.1],[-1.2,2.1],[5,2.1],[-4,-2.1],[-1.2,-2.1],[5,-2.1]]){const w=new THREE.Mesh(new THREE.CylinderGeometry(1,1,.7,16),M(0x1a1a1a));w.rotation.x=Math.PI/2;w.position.set(x,.5,z);g.add(w);}return g;}
const trucks=[truck(0xffd23f),truck(0xff7a2f),truck(0x3a7aff)];trucks.forEach(t=>scene.add(t));
// cinema screen + reel
const screen=new THREE.Group();const sf=rbox(16,10,.6,0x2a1a3a,.2);screen.add(sf);const sp=plane(14.6,8.6,tex(440,260,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#1a2a6a');g.addColorStop(1,'#4a3a8a');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#fff';for(let i=0;i<40;i++)c.fillRect(rnd(i+3)*w,rnd(i+5)*h,2,2);ctxText(c,'ФИЛЬМ',w/2,h/2,90,'#ffd23f');}));sp.position.z=.32;screen.add(sp);scene.add(screen);
const reel=new THREE.Group();const rd=new THREE.Mesh(new THREE.CylinderGeometry(3,3,.6,32),M(0x9aa0aa,{metalness:.7,roughness:.3}));rd.rotation.x=Math.PI/2;reel.add(rd);for(let i=0;i<5;i++){const a=i/5*Math.PI*2;const hl=new THREE.Mesh(new THREE.CylinderGeometry(.7,.7,.7,16),M(0x2a2a30));hl.rotation.x=Math.PI/2;hl.position.set(Math.cos(a)*1.8,Math.sin(a)*1.8,0);reel.add(hl);}scene.add(reel);
const arrow=plane(4,2.4,tex(200,120,(c,w,h)=>{c.fillStyle='#ffd23f';c.beginPath();c.moveTo(0,40);c.lineTo(120,40);c.lineTo(120,0);c.lineTo(200,60);c.lineTo(120,120);c.lineTo(120,80);c.lineTo(0,80);c.fill();}));scene.add(arrow);
// dev room
const room=G();const rf=rbox(60,1,44,0x3a2f4a,.05);rf.position.y=-2;room.add(rf);const rw=rbox(60,34,1,0x4a3f6a,.02);rw.position.set(0,15,-14);room.add(rw);
const dsk=rbox(13,.7,6,0x5a3a22,.1);dsk.position.set(0,1.6,0);room.add(dsk);for(const x of[-6,6]){const l=rbox(.5,3.6,.5,0x3a2a1a,.1);l.position.set(x,-.2,0);room.add(l);}
const mon=rbox(7,5,3,0xd8d2c0,.4);mon.position.set(0,5,-1.2);room.add(mon);const msc=plane(6.2,4.2,tex(240,160,(c,w,h)=>{c.fillStyle='#03100a';c.fillRect(0,0,w,h);c.fillStyle='#3dff6a';for(let i=0;i<8;i++)c.fillRect(12,12+i*18,40+((i*53)%150),8);}));msc.position.set(0,5,.32);room.add(msc);
const calC=document.createElement('canvas');calC.width=512;calC.height=560;const calT=new THREE.CanvasTexture(calC);calT.colorSpace=THREE.SRGBColorSpace;
function mkCal(){const g=new THREE.Group();const cb=rbox(10.6,11.6,.6,0xffffff,.3);g.add(cb);return g;}
const cal=mkCal();const cp=plane(10,11,calT);cp.position.z=.32;cal.add(cp);scene.add(cal);
function drawCal(top,big,col){const g=calC.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,512,560);g.fillStyle=col||'#ff3d5a';g.fillRect(0,0,512,150);ctxText(g,top,256,80,64,'#fff',null,0,900);ctxText(g,big,256,350,200,'#14235c',null);calT.needsUpdate=true;}
const clockF=new THREE.Group();const cf=new THREE.Mesh(new THREE.CylinderGeometry(3,3,.5,32),M(0xffffff));cf.rotation.x=Math.PI/2;clockF.add(cf);const hand=rbox(.3,2.4,.2,0x14235c,.05);hand.position.z=.35;clockF.add(hand);const hand2=rbox(.3,1.6,.2,0xff3d5a,.05);hand2.position.z=.4;clockF.add(hand2);scene.add(clockF);
// store
const store=G();const sfl=rbox(60,1,44,0xc8d0dc,.05);sfl.position.y=-2;store.add(sfl);const swl=rbox(60,34,1,0xf2f5fa,.02);swl.position.set(0,15,-14);store.add(swl);
const shelf=new THREE.Group();for(let r=0;r<3;r++){const b=rbox(20,.5,4,0xb08a5a,.05);b.position.set(0,1+r*4.4,0);shelf.add(b);}for(const x of[-10,10]){const s=rbox(.6,13,4,0x8a6a40,.05);s.position.set(x,5.5,0);shelf.add(s);}store.add(shelf);shelf.position.set(0,-1.5,-9);
const shelfCarts=[];for(let r=0;r<3;r++)for(let i=0;i<8;i++){const c=cart(i+r);c.scale.setScalar(.8);c.position.set(-8.4+i*2.4,2.2+r*4.4,0);shelf.add(c);shelfCarts.push(c);}
const tagC=document.createElement('canvas');tagC.width=300;tagC.height=160;const tagT=new THREE.CanvasTexture(tagC);tagT.colorSpace=THREE.SRGBColorSpace;const ptag=plane(5,2.7,tagT);scene.add(ptag);
function drawTag(s,cross){const g=tagC.getContext('2d');g.fillStyle='#ffd23f';g.beginPath();g.roundRect(4,4,292,152,24);g.fill();ctxText(g,s,150,82,80,'#14235c',null);if(cross){g.strokeStyle='#ff2a3a';g.lineWidth=12;g.beginPath();g.moveTo(30,130);g.lineTo(270,30);g.stroke();}tagT.needsUpdate=true;}
// excavator
const exc=new THREE.Group();const eb=rbox(7,3.4,5,0xffc21a,.3);eb.position.y=3.2;exc.add(eb);const ecab=rbox(3,3.4,3.6,0xffc21a,.3);ecab.position.set(-1.4,6.2,0);exc.add(ecab);const ew=plane(2.6,2,tex(8,8,(c,w,h)=>{c.fillStyle='#9fd4ff';c.fillRect(0,0,w,h)}));ew.position.set(.12,6.4,0);ew.rotation.y=Math.PI/2;exc.add(ew);
const trk=rbox(8,1.6,6,0x2a2a30,.4);trk.position.y=.8;exc.add(trk);const boom=new THREE.Group();boom.position.set(3,5,0);exc.add(boom);const bm=rbox(1.2,8,1.2,0xffc21a,.2);bm.position.y=4;boom.add(bm);
const stick=new THREE.Group();stick.position.y=8;boom.add(stick);const sk=rbox(1,6,1,0xffc21a,.2);sk.position.y=-3;stick.add(sk);const bucket=rbox(2.6,2,2.6,0x5a5a60,.2);bucket.position.y=-6.4;stick.add(bucket);scene.add(exc);
const camF=new THREE.Group();const cbx=rbox(2.4,1.8,3,0x1a1a20,.2);camF.add(cbx);const lens=new THREE.Mesh(new THREE.CylinderGeometry(.7,.7,1.4,16),M(0x2a2a30));lens.rotation.x=Math.PI/2;lens.position.z=2;camF.add(lens);const rec=new THREE.Mesh(new THREE.SphereGeometry(.25,8,8),new THREE.MeshBasicMaterial({color:0xff2a3a}));rec.position.set(.8,1.1,1);camF.add(rec);scene.add(camF);
const qT=tex(512,420,(c,w,h)=>{c.fillStyle='#ffd23f';c.beginPath();c.roundRect(10,10,w-20,h-90,90);c.fill();c.beginPath();c.moveTo(140,h-85);c.lineTo(90,h-10);c.lineTo(230,h-85);c.fill();ctxText(c,'?',w/2,(h-80)/2+10,230,'#14235c',null)});
const qs=[0,1,2].map(()=>{const q=plane(4,3.3,qT);scene.add(q);return q;});
// cast
const B=bot();scene.add(B);const C=coder();scene.add(C);const K=human({shirt:0x3a7aff,pants:0x2a2a4a,hair:0x3a2416});scene.add(K);
const crowd=[0,1,2,3,4].map(i=>{const h=human({shirt:[0xff7a2f,0x3dff8a,0xff3d5a,0x5ff5ff,0xffd23f][i],pants:0x2a2f4a,hair:[0x3a2416,0xe8c060,0x1a1a1a,0x8a4a2a,0x3a2416][i]});scene.add(h);return h;});
// ---------- timeline ----------
const SC=[[0,'intro'],[5.30,'film'],[8.40,'rush'],[12.70,'flop'],[16.38,'dump'],[19.75,'legend'],[22.07,'dig'],[26.27,'end']];
function sceneAt(t){let i=0;for(let k=0;k<SC.length;k++)if(t>=SC[k][0])i=k;return{i,id:SC[i][1],lt:t-SC[i][0],d:(SC[i+1]?SC[i+1][0]:END)-SC[i][0]};}
const PROPS=[desert,pit,...carts,...trucks,screen,reel,arrow,room,cal,clockF,store,ptag,exc,camF,...qs];const CAST=[B,C,K,...crowd];
function place(o,x,y,z,ry=0,s){o.position.set(x,y,z);o.rotation.set(0,ry,0);if(s)o.scale.setScalar(s);o.visible=true;}
function orbit(tx,ty,tz,r,ang,h){r*=1.8;h*=1.5;cam.position.set(tx+Math.sin(ang)*r,ty+h,tz+Math.cos(ang)*r);cam.lookAt(tx,ty,tz);}
function typing(p,t){p.userData.aL.rotation.set(-1.2+Math.sin(t*18)*.12,0,0);p.userData.aR.rotation.set(-1.2-Math.sin(t*18+1)*.12,0,0);}
function pile(n,cx,cz,r,top){for(let i=0;i<n;i++){const c=carts[i];c.visible=true;const a=rnd(i+40)*Math.PI*2,rr=Math.sqrt(rnd(i+70))*r;c.position.set(cx+Math.cos(a)*rr,top+rnd(i+90)*1.2,cz+Math.sin(a)*rr);c.rotation.set(-Math.PI/2+rnd(i)*.6,rnd(i+1)*6,rnd(i+2)*.6);c.scale.setScalar(1);}}
let OV=null;let GY=-1.5,NOG=new Set();
function update(t){const {id,lt,d}=sceneAt(t);OV={id,lt,d};GY=-1.5;NOG=new Set();
  PROPS.forEach(o=>o.visible=false);CAST.forEach(o=>{o.visible=false;o.userData.body.scale.set(1,1,1);o.userData.body.rotation.set(0,0,0)});
  scene.background=skyDesert;hemi.intensity=1.6;sun.intensity=2.4;warm.intensity=0;warm.color.setHex(0xffd9a0);
  boom.rotation.set(0,0,0);stick.rotation.set(0,0,0);trucks.forEach(tr=>tr.userData.bed.rotation.set(0,0,0));
  if(id==='intro'){desert.visible=true;pit.visible=true;mound.visible=false;
    const tr=trucks[0];tr.visible=true;tr.position.set(-13,-1.5,0);tr.rotation.set(0,0,0);const tilt=eio(cl((lt-.6)/1.2))*.75;tr.userData.bed.rotation.z=tilt;
    for(let i=0;i<30;i++){const c=carts[i];c.visible=true;const q=cl((lt-1.0-i*.06)/1.1);c.position.set(-15+q*14+rnd(i)*3-1.5,4+Math.sin(q*Math.PI)*5-q*6+rnd(i+5),rnd(i+8)*6-3);c.rotation.set(t*3+i,t*2+i*.7,i);if(q>=1){c.position.y=-1.2+rnd(i+3)*1.2;c.position.x=rnd(i)*10-5;c.position.z=rnd(i+8)*10-5;c.rotation.set(-Math.PI/2+rnd(i)*.5,i,0);}}
    place(B,9,0,8,-.7,.42);idle(B,t);orbit(-2,3,0,22,.7-lt*.05,5);}
  if(id==='film'){scene.background=skyNight;hemi.intensity=1.1;place(screen,0,9,-6,0,1);reel.visible=true;reel.position.set(-9,4,0);reel.rotation.set(0,.3,t*2);
    const c=carts[0];c.visible=true;const q=back(cl((lt-.9)/.5));c.position.set(7,5,0);c.rotation.set(0,-.3+Math.sin(t*2)*.1,0);c.scale.setScalar(q*1.5+.001);
    arrow.visible=lt>.7;arrow.position.set(0,4.5,1);arrow.scale.setScalar(cl((lt-.7)/.3)+.001);place(B,0,0,6,0,.4);idle(B,t);cheer(B,t);orbit(0,6,0,22,Math.sin(lt*.5)*.12,2);}
  if(id==='rush'){scene.background=skyRoom;room.visible=true;hemi.intensity=1.1;warm.intensity=30;warm.position.set(0,8,6);place(C,0,0,4.2,Math.PI,1);idle(C,t,.3);typing(C,t);
    place(cal,-10,10,-8,.25,.8);const n=Math.max(0,5-Math.floor(lt*1.6));const late=lt>2.3;drawCal(late?'ОБЫЧНО':'ОСТАЛОСЬ',late?'1 ГОД':String(n),late?'#3a7aff':'#ff3d5a');cal.rotation.z=!late&&((lt*1.6)%1)<.15?Math.sin(t*40)*.06:0;
    clockF.visible=true;clockF.position.set(10,12,-8);hand.rotation.z=-t*6;hand2.rotation.z=-t*.6;hand.position.set(Math.sin(t*6)*1.1,Math.cos(t*6)*1.1,.35);hand2.position.set(Math.sin(t*.6)*.7,Math.cos(t*.6)*.7,.4);
    place(B,8,0,5,-.6,.42);idle(B,t);B.userData.body.rotation.x=.12;orbit(0,5,0,21,.45-lt*.06,4);}
  if(id==='flop'){scene.background=skyStore;store.visible=true;hemi.intensity=1.5;ptag.visible=true;ptag.position.set(0,11.5,-6.5);drawTag(lt<1.6?'$40':'$5',lt>1.6);ptag.rotation.z=lt>1.6&&lt<1.9?Math.sin(t*40)*.1:0;
    crowd.slice(0,3).forEach((h,i)=>{const x=-16+((lt*5+i*9)%34);place(h,x,0,2+i*1.6,Math.PI/2,1);walk(h,t+i,1.2);});
    place(B,6,0,6,-.5,.42);idle(B,t,.4);B.userData.body.rotation.x=.25;orbit(0,5,-3,23,-.15+lt*.05,3);}
  if(id==='dump'){scene.background=skyDusk;hemi.intensity=1.3;sun.intensity=1.8;desert.visible=true;pit.visible=true;mound.visible=false;
    trucks.forEach((tr,i)=>{tr.visible=true;const a=-.9+i*.9;const q=eo(cl((lt-i*.35)/1.2));const R=13+(1-q)*25;tr.position.set(Math.sin(a)*R,-1.5,Math.cos(a)*R);tr.rotation.set(0,a-Math.PI/2,0);tr.userData.bed.rotation.z=eio(cl((lt-1.3-i*.3)/.9))*.75;});
    pile(Math.min(46,Math.floor(cl((lt-1.6)/1.6)*46)),0,0,6.5,-1.3);for(let i=0;i<12;i++){const c=carts[30+i];const q=((lt*.9+i/12)%1);if(lt>1.6){c.visible=true;const a=-.9+(i%3)*.9;c.position.set(Math.sin(a)*(10-q*8),6-q*7,Math.cos(a)*(10-q*8));c.rotation.set(t*3+i,t*2,i);}}
    orbit(0,2,0,27,.2+lt*.06,9);}
  if(id==='legend'){scene.background=skyNight;hemi.intensity=.8;sun.intensity=.6;desert.visible=true;pit.visible=true;hole.visible=true;mound.visible=true;mound.scale.y=.05+eo(cl(lt/1.2))*.2;
    qs.forEach((q,i)=>{q.visible=lt>.3+i*.35;q.position.set(-7+i*7,7+Math.sin(t*2+i)*.8+i,0);q.scale.setScalar(back(cl((lt-.3-i*.35)/.4))*(.8+i*.15)+.001);q.lookAt(cam.position);});
    place(B,8,0,8,-.6,.42);idle(B,t);orbit(0,3,0,24,-.3+lt*.05,5);}
  if(id==='dig'){scene.background=skyDesert;desert.visible=true;pit.visible=true;mound.visible=false;exc.visible=true;exc.position.set(-11,-1.5,-3);exc.rotation.set(0,.5,0);
    const sw=Math.sin(lt*2.2);boom.rotation.z=-.5-sw*.25;stick.rotation.z=-.8+sw*.4;
    pile(28,0,0,6,-1.3);for(let i=28;i<40;i++){const c=carts[i];c.visible=true;const q=((lt*.7+(i-28)/12)%1);c.position.set(-3+q*4+Math.sin(i)*2,-1+Math.sin(q*Math.PI)*9,Math.cos(i)*3);c.rotation.set(t*2+i,t*1.5,i);}
    crowd.forEach((h,i)=>{place(h,-2+i*2.8,0,-11-(i%2)*2,.3-i*.08,1);idle(h,t+i);if(lt>1.2&&i%2==0)cheer(h,t);});
    camF.visible=true;camF.position.set(12,4,2);camF.rotation.set(0,-1.2,0);place(B,4,0,11,-.3,.42);idle(B,t);if(lt>1.0){cheer(B,t);hop(B,t,4,1);}
    orbit(0,3,0,26,.45+lt*.05,6);}
  if(id==='end'){desert.visible=true;pit.visible=true;mound.visible=false;scene.background=skyDusk;hemi.intensity=1.3;place(B,0,0,4,0,.55);idle(B,t);B.userData.aR.rotation.set(-2.4,0,0);
    const c=carts[45];c.visible=true;c.scale.setScalar(1.1);c.position.set(2.6,9.2+Math.sin(t*3)*.2,5.2);c.rotation.set(0,Math.sin(t*1.5)*.4,.1);
    pile(20,0,-12,5,-1.3);qs[0].visible=true;qs[0].position.set(-7,11,3);qs[0].scale.setScalar(back(cl((lt-.3)/.4))+.001);qs[0].lookAt(cam.position);orbit(0,5,0,22,Math.sin(lt*.6)*.14,4);}
  CAST.forEach(o=>{if(o.visible&&!NOG.has(o))o.position.y=GY+o.userData.foot*o.scale.x;});
  sun.position.set(cam.position.x-30,50,cam.position.z+30);
}
