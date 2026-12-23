function ovTail(t,lt,head){X.fillStyle='rgba(20,35,92,.5)';X.beginPath();X.roundRect(140,150,800,10,5);X.fill();X.fillStyle=YEL;X.beginPath();X.roundRect(140,150,800*cl(t/END),10,5);X.fill();
  X.font='700 34px U';X.fillStyle='#fff';X.textAlign='center';X.textBaseline='middle';X.lineWidth=7;X.strokeStyle=NV;X.strokeText(head,W/2,215);X.fillText(head,W/2,215);
  captions(t);if(lt<.07){X.fillStyle=`rgba(255,255,255,${.55*(1-lt/.07)})`;X.fillRect(0,0,W,H)}}
function regroup(){if(window._rg||!GROUPS.length)return;window._rg=1;const all=GROUPS.flat();const out=[];let g=[];all.forEach((w,i)=>{const p=all[i-1];const gap=p?w.s-(p.s+p.d):0;const len=g.reduce((a,x)=>a+x.w.length+1,0)+w.w.length;if(g.length&&(g.length>=3||gap>.22||len>19)){out.push(g);g=[]}g.push(w)});if(g.length)out.push(g);GROUPS=out;}
function overlay(t){regroup();const o=OV,lt=o.lt;
  if(o.id==='hook'){if(lt<1.5)big(['ГЕРОЯ ИГРЫ','НАЗВАЛИ…'],390,lt,['#fff',YEL]);else big(['В ЧЕСТЬ','АДВОКАТА?!'],390,lt-1.5,['#fff',PINK])}
  if(o.id==='sue'){if(lt<2.4)big(['КИНОСТУДИЯ','ПОДАЛА В СУД'],390,lt,['#fff','#ff9a5a']);else{big(['УКРАЛИ','КИНГ-КОНГА?'],390,lt-2.4,['#fff',YEL]);pill('ИГРА «ДОНКИ КОНГ», 1981',630,lt-2.8,NV,'#fff',40)}}
  if(o.id==='threat'){big(['ГРОЗИЛИ','ВЫПЛАТЫ'],390,lt,['#fff','#ff3d5a']);pill('НИНТЕНДО В БЕДЕ',630,lt-.6,PINK,'#fff',44)}
  if(o.id==='lawyer'){big(['АДВОКАТ','ДЖОН КИРБИ'],390,lt,['#fff',YEL])}
  if(o.id==='proof'){if(lt<2.2)big(['КИНОСТУДИЯ','САМА ГОВОРИЛА…'],390,lt,['#fff','#ff9a5a']);else big(['КИНГ-КОНГ','НИЧЕЙ!'],390,lt-2.2,['#fff','#3dff8a'])}
  if(o.id==='win'){big(['НИНТЕНДО','ПОБЕДИЛА'],390,lt,['#fff','#3dff8a']);if(lt>1.8){counter('$1,8 МЛН',630,lt-1.8,130,YEL);pill('ЗАПЛАТИЛА КИНОСТУДИЯ',770,lt-2.2,NV,'#fff',40)}}
  if(o.id==='yacht'){big(['ПОДАРОК —','ЯХТА!'],390,lt,['#fff',YEL])}
  if(o.id==='rename'){if(lt<2.9)big(['ПОПОПО?','НЕТ…'],390,lt,['#fff','#ff3d5a']);else big(['КИРБИ!'],420,lt-2.9,[PINK])}
  if(o.id==='end'){big(['А ТЫ ЭТО','ЗНАЛ?'],400,lt,['#fff',YEL]);if(lt>1.2)pill('ПИШИ В КОММЕНТАХ',1560,lt-1.2,PINK)}
  ovTail(t,lt,'КАК ПРИДУМАЛИ ИМЯ КИРБИ')}
