// ---------- overlay ----------
let GROUPS=[];const YEL='#ffd23f',NV='#14235c',PINK='#ff3d7f',GRN='#2fbf5a';
function T(s,x,y,sz,col='#fff',wgt=900,sw=.17){ctxText(X,s,x,y,sz,col,NV,sw,wgt)}
function fitSz(s,sz,maxw,wgt=900){X.font=`${wgt} ${sz}px U`;while(X.measureText(s).width>maxw&&sz>20){sz-=4;X.font=`${wgt} ${sz}px U`}return sz}
const pop=(lt,dl=0)=>back((lt-dl)/.3);
function big(lines,y,lt,cols){lines.forEach((s,i)=>{const q=pop(lt,i*.12);if(q<=0)return;const sz=fitSz(s,i==0?180:120,960);X.save();X.translate(W/2,y+i*sz*1.05);X.scale(q,q);T(s,0,0,sz,cols?cols[i]:'#fff');X.restore()})}
function pill(s,y,lt,bg=NV,fg='#fff',sz=46){const q=pop(lt);if(q<=0)return;X.save();X.translate(W/2,y);X.scale(q,q);X.font=`700 ${sz}px U`;const w=X.measureText(s).width+70;X.fillStyle=bg;X.beginPath();X.roundRect(-w/2,-sz*.95,w,sz*1.9,sz);X.fill();X.fillStyle=fg;X.textAlign='center';X.textBaseline='middle';X.fillText(s,0,4);X.restore()}
function stamp(s,lt,y,col='#ff2a3a'){if(lt<0)return;const q=cl(lt/.16);const sc=1+2*(1-eo(q));const sz=fitSz(s,100,820);X.save();X.translate(W/2,y);X.rotate(-.08);X.scale(sc,sc);X.globalAlpha=q;X.font=`900 ${sz}px U`;const w=X.measureText(s).width+70;X.lineWidth=14;X.strokeStyle=col;X.strokeRect(-w/2,-sz*.8,w,sz*1.6);X.fillStyle=col;X.textAlign='center';X.textBaseline='middle';X.fillText(s,0,6);X.restore();X.globalAlpha=1}
function counter(s,y,lt,sz=120,col=YEL){const q=pop(lt);if(q<=0)return;sz=fitSz(s,sz,980);X.save();X.translate(W/2,y);X.scale(q,q);T(s,0,0,sz,col);X.restore()}
function captions(t){const gi=GROUPS.findIndex((g,i)=>t>=g[0].s-.05&&(i+1>=GROUPS.length||t<GROUPS[i+1][0].s-.05));if(gi<0)return;const g=GROUPS[gi];if(t>g[g.length-1].s+g[g.length-1].d+.6)return;
  const ws=g.map(w=>w.w.replace(/[«».,!?]/g,'').toUpperCase());let sz=72;X.font=`900 ${sz}px U`;let line=ws.join(' ');const LW=()=>X.measureText(ws.join('')).width+sz*.5*(ws.length-1);while(LW()>960&&sz>40){sz-=3;X.font=`900 ${sz}px U`}
  let tw=LW(),xs=W/2-tw/2;const Y=1390;const gq=eo((t-g[0].s+.05)/.12);
  g.forEach((w,i)=>{const s=ws[i];X.font=`900 ${sz}px U`;const ww=X.measureText(s).width;const cur=t>=w.s&&(i+1>=g.length||t<g[i+1].s);const p=cur?1+.16*(1-eo((t-w.s)/.12)):1;
   X.save();X.translate(xs+ww/2,Y);X.scale(p*(.7+.3*gq),p*(.7+.3*gq));ctxText(X,s,0,0,sz,cur?YEL:'#fff',NV,.2);X.restore();xs+=ww+sz*.5});}
function overlay(t){const o=OV,lt=o.lt;
  if(o.id==='hook'){big(['6 ДНЕЙ'],430,lt,[YEL]);pill('САМАЯ ПРОДАВАЕМАЯ ИГРА',590,lt-.4,PINK,'#fff',40)}
  if(o.id==='dev'){big(['МАЙ 2009'],430,lt,['#fff']);pill('ШВЕЦИЯ · В СВОБОДНОЕ ВРЕМЯ',590,lt-1.9,NV,'#fff',38)}
  if(o.id==='days'){counter('ДЕНЬ '+o.day,430,lt,170,YEL);pill(lt<2.5?'10 МАЯ: СТАРТ':'17 МАЯ: ВЫЛОЖИЛ НА ФОРУМ',590,lt<2.5?lt:lt-2.5,lt<2.5?NV:GRN,'#fff',40)}
  if(o.id==='cave'){if(!o.lines[0])pill('ПЕРВОЕ НАЗВАНИЕ',430,lt);else{const L=[['НИ СЮЖЕТА','#fff'],['НИ ЦЕЛИ','#fff'],['ТОЛЬКО БЛОКИ',YEL]];L.forEach(([s,c],i)=>{if(o.lines[i]){const q=pop(lt-[2.7,3.9,4.5][i]);X.save();X.translate(W/2,360+i*120);X.scale(q,q);T(s,0,0,fitSz(s,100,960),c);X.restore()}})}if(lt>5.6)pill('ЛЮДЯМ ПОНРАВИЛОСЬ СТРОИТЬ',1220,lt-5.6,PINK,'#fff',38)}
  if(o.id==='sales'){big(['ИЮНЬ 2009'],410,lt,['#fff']);if(lt>1.4){counter(o.sales.toLocaleString('ru-RU')+' КОПИЙ',560,lt-1.4,96,YEL)}if(o.st>0)pill('УШЁЛ С РАБОТЫ',1220,o.st,PINK)}
  if(o.id==='msft'){if(!o.is14){big(['2011'],430,lt,[YEL]);stamp('ПОЛНАЯ ВЕРСИЯ',lt-1.2,620,PINK)}else{big(['2014'],410,lt-3.1,['#fff']);pill('MICROSOFT ПОКУПАЕТ СТУДИЮ',560,lt-3.3,NV,'#fff',38);if(o.money!==null&&lt>5.4)counter('$'+o.money.toLocaleString('en-US'),1180,lt-5.4,120,YEL)}}
  if(o.id==='record'){counter(o.copies.toLocaleString('ru-RU'),420,lt,140,YEL);pill('КОПИЙ ПРОДАНО',570,lt-.3,PINK);if(lt>3.6)stamp('№1 В ИСТОРИИ',lt-3.6,1200,YEL)}
  if(o.id==='end'){big(['СКОЛЬКО','ЧАСОВ?'],400,lt,['#fff',YEL]);if(lt>2.1)pill('ПИШИ В КОММЕНТАХ',1220,lt-2.1,PINK)}
  X.fillStyle='rgba(20,35,92,.5)';X.beginPath();X.roundRect(140,150,800,10,5);X.fill();X.fillStyle=YEL;X.beginPath();X.roundRect(140,150,800*cl(t/END),10,5);X.fill();
  X.font='700 34px U';X.fillStyle='#fff';X.textAlign='center';X.textBaseline='middle';X.lineWidth=7;X.strokeStyle=NV;X.strokeText('КАК ДЕЛАЛИ MINECRAFT',W/2,215);X.fillText('КАК ДЕЛАЛИ MINECRAFT',W/2,215);
  captions(t);if(lt<.07){X.fillStyle=`rgba(255,255,255,${.55*(1-lt/.07)})`;X.fillRect(0,0,W,H)}}
