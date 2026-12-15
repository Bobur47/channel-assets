function ovTail(t,lt,head){X.fillStyle='rgba(20,35,92,.5)';X.beginPath();X.roundRect(140,150,800,10,5);X.fill();X.fillStyle=YEL;X.beginPath();X.roundRect(140,150,800*cl(t/END),10,5);X.fill();
  X.font='700 34px U';X.fillStyle='#fff';X.textAlign='center';X.textBaseline='middle';X.lineWidth=7;X.strokeStyle=NV;X.strokeText(head,W/2,215);X.fillText(head,W/2,215);
  captions(t);if(lt<.07){X.fillStyle=`rgba(255,255,255,${.55*(1-lt/.07)})`;X.fillRect(0,0,W,H)}}
function regroup(){if(window._rg||!GROUPS.length)return;window._rg=1;const all=GROUPS.flat();const out=[];let g=[];all.forEach((w,i)=>{const p=all[i-1];const gap=p?w.s-(p.s+p.d):0;const len=g.reduce((a,x)=>a+x.w.length+1,0)+w.w.length;if(g.length&&(g.length>=3||gap>.22||len>19)){out.push(g);g=[]}g.push(w)});if(g.length)out.push(g);GROUPS=out;}
function overlay(t){regroup();const o=OV,lt=o.lt;
  if(o.id==='hook'){big(['5 ЧЕЛОВЕК','ЗА ПОЛГОДА?!'],390,lt,['#fff',YEL]);if(lt>1.6)pill('CLASH OF CLANS',630,lt-1.6,NV,'#fff',44)}
  if(o.id==='flop'){big(['СНАЧАЛА —','ПРОВАЛ'],390,lt,['#fff','#ff5a6a']);if(lt>2.9)pill('GUNSHINE ДЛЯ FACEBOOK',630,lt-2.9,NV,'#fff',40)}
  if(o.id==='half'){big(['500 000'],410,lt,[YEL]);if(lt>.6)pill('ИГРОКОВ — МАКСИМУМ',550,lt-.6,NV,'#fff',40);if(lt>1.6)stamp('МАЛО',lt-1.6,1120)}
  if(o.id==='giant'){big(['ZYNGA','НЕ ПОБЕДИТЬ'],390,lt,['#fff',YEL]);if(lt>3.4)pill('УХОДИМ НА iPAD',630,lt-3.4,PINK,'#fff',44)}
  if(o.id==='demo'){big(['ДЕМО ЗА','2 МЕСЯЦА'],390,lt,['#fff',YEL]);if(lt>1.4)pill('С ДЕРЕВНЕЙ',630,lt-1.4,NV,'#fff',44)}
  if(o.id==='weekend'){big(['ВСЯ СТУДИЯ','ИГРАЛА'],390,lt,['#fff',YEL]);if(lt>2.9)stamp('ЭТО ХИТ!',lt-2.9,1120,YEL)}
  if(o.id==='launch'){big(['2012'],410,lt,[YEL]);if(lt>1.4)pill('ИГРА ВЫШЛА',550,lt-1.4,NV,'#fff',44);if(lt>2.7)stamp('БЫЛО 5, СТАЛО 8',lt-2.7,1120,YEL)}
  if(o.id==='end'){big(['А ТЫ БЫ','РИСКНУЛ?'],400,lt,['#fff',YEL]);if(lt>2.6)pill('ПИШИ В КОММЕНТАХ',1220,lt-2.6,PINK)}
  ovTail(t,lt,'ИСТОРИЯ CLASH OF CLANS')}
