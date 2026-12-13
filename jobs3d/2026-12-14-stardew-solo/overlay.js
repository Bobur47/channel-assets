function ovTail(t,lt,head){X.fillStyle='rgba(20,35,92,.5)';X.beginPath();X.roundRect(140,150,800,10,5);X.fill();X.fillStyle=YEL;X.beginPath();X.roundRect(140,150,800*cl(t/END),10,5);X.fill();
  X.font='700 34px U';X.fillStyle='#fff';X.textAlign='center';X.textBaseline='middle';X.lineWidth=7;X.strokeStyle=NV;X.strokeText(head,W/2,215);X.fillText(head,W/2,215);
  captions(t);if(lt<.07){X.fillStyle=`rgba(255,255,255,${.55*(1-lt/.07)})`;X.fillRect(0,0,W,H)}}
function overlay(t){const o=OV,lt=o.lt;
  if(o.id==='hook'){big(['STARDEW VALLEY —','ОДИН ЧЕЛОВЕК!'],390,lt,['#fff',YEL])}
  if(o.id==='nojob'){big(['ЭРИК БАРОНЕ'],410,lt,[YEL]);if(lt>.9)pill('ОКОНЧИЛ УНИВЕРСИТЕТ',550,lt-.9,NV,'#fff',40);if(lt>2.4)stamp('НЕТ РАБОТЫ',lt-2.4,1120)}
  if(o.id==='start'){big(['ИГРА','ПРО ФЕРМУ'],390,lt,['#fff',YEL]);if(lt>2.1)pill('ЧТОБЫ НАУЧИТЬСЯ КОДИТЬ',630,lt-2.1,NV,'#fff',38)}
  if(o.id==='solo'){big(['ВСЁ','САМ'],390,lt,['#fff',YEL]);const L=[['КОД',.1],['ПИКСЕЛЬ-АРТ',1.35],['МУЗЫКА',2.65],['ДИАЛОГИ',3.95]];let n=0;L.forEach(([s,a])=>{if(lt>a)n++});if(n)pill(L[n-1][0],630,lt-L[n-1][1],NV,'#fff',44)}
  if(o.id==='grind'){big(['10 ЧАСОВ','В ДЕНЬ'],390,lt,['#fff',YEL]);if(lt>2.55)pill('4,5 ГОДА',630,lt-2.55,PINK,'#fff',50)}
  if(o.id==='hit'){big(['2016'],410,lt,[YEL]);if(lt>2.3)pill('ОГРОМНЫЙ ХИТ',550,lt-2.3,PINK,'#fff',46)}
  if(o.id==='end'){big(['А ТЫ','СМОГ БЫ?'],400,lt,['#fff',YEL]);if(lt>2.4)pill('ПИШИ В КОММЕНТАХ',1220,lt-2.4,PINK)}
  ovTail(t,lt,'ИСТОРИЯ STARDEW VALLEY')}
