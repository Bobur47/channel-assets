function ovTail(t,lt,head){X.fillStyle='rgba(20,35,92,.5)';X.beginPath();X.roundRect(140,150,800,10,5);X.fill();X.fillStyle=YEL;X.beginPath();X.roundRect(140,150,800*cl(t/END),10,5);X.fill();
  X.font='700 34px U';X.fillStyle='#fff';X.textAlign='center';X.textBaseline='middle';X.lineWidth=7;X.strokeStyle=NV;X.strokeText(head,W/2,215);X.fillText(head,W/2,215);
  captions(t);if(lt<.07){X.fillStyle=`rgba(255,255,255,${.55*(1-lt/.07)})`;X.fillRect(0,0,W,H)}}
function regroup(){if(window._rg||!GROUPS.length)return;window._rg=1;const all=GROUPS.flat();const out=[];let g=[];all.forEach((w,i)=>{const p=all[i-1];const gap=p?w.s-(p.s+p.d):0;const len=g.reduce((a,x)=>a+x.w.length+1,0)+w.w.length;if(g.length&&(g.length>=3||gap>.22||len>19)){out.push(g);g=[]}g.push(w)});if(g.length)out.push(g);GROUPS=out;}
function overlay(t){regroup();const o=OV,lt=o.lt;
  if(o.id==='hook'){big(['12 ЛЕТ','БЕЗ ПРИБЫЛИ?!'],390,lt,['#fff',YEL]);if(lt>1.2)pill('СОЗДАТЕЛЬ ТЕТРИСА',630,lt-1.2,NV,'#fff',42)}
  if(o.id==='lab'){big(['1984','МОСКВА'],390,lt,[YEL,'#fff']);if(lt>2.2)pill('ВЫЧИСЛИТЕЛЬНЫЙ ЦЕНТР',630,lt-2.2,NV,'#fff',38);if(lt>3.4)stamp('АКАДЕМИЯ НАУК',lt-3.4,1120,YEL)}
  if(o.id==='brk'){big(['НЕТ','ГРАФИКИ'],390,lt,['#fff','#ff5a6a']);if(lt>3.2)pill('ФИГУРЫ ИЗ СКОБОК [ ]',630,lt-3.2,'#1a8a3a','#fff',40)}
  if(o.id==='name'){big(['ТЕТРА','+ ТЕННИС'],390,lt,[YEL,'#fff']);if(lt>1.3)pill('ТЕТРА = ЧЕТЫРЕ',630,lt-1.3,NV,'#fff',44)}
  if(o.id==='flop'){big(['ДИСКЕТЫ','ПО ВСЕМУ МИРУ'],390,lt,['#fff',YEL])}
  if(o.id==='safe'){big(['ПРАВА —','У ГОСУДАРСТВА'],390,lt,['#fff','#ff5a6a']);if(lt>1)stamp('АВТОРУ — НОЛЬ',lt-1,1120)}
  if(o.id==='deal'){big(['1996'],410,lt,[YEL]);if(lt>1.4)pill('СВОЯ КОМПАНИЯ',550,lt-1.4,NV,'#fff',44);if(lt>3.2)stamp('НАКОНЕЦ-ТО!',lt-3.2,1120,YEL)}
  if(o.id==='end'){big(['А ТЫ БЫ','СТЕРПЕЛ?'],400,lt,['#fff',YEL]);if(lt>1.5)pill('ПИШИ В КОММЕНТАХ',1220,lt-1.5,PINK)}
  ovTail(t,lt,'ИСТОРИЯ ТЕТРИСА')}
