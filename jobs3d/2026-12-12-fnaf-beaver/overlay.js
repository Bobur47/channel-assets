function ovTail(t,lt,head){X.fillStyle='rgba(20,35,92,.5)';X.beginPath();X.roundRect(140,150,800,10,5);X.fill();X.fillStyle=YEL;X.beginPath();X.roundRect(140,150,800*cl(t/END),10,5);X.fill();
  X.font='700 34px U';X.fillStyle='#fff';X.textAlign='center';X.textBaseline='middle';X.lineWidth=7;X.strokeStyle=NV;X.strokeText(head,W/2,215);X.fillText(head,W/2,215);
  captions(t);if(lt<.07){X.fillStyle=`rgba(255,255,255,${.55*(1-lt/.07)})`;X.fillRect(0,0,W,H)}}
function overlay(t){const o=OV,lt=o.lt;
  if(o.id==='hook'){big(['FNAF НАЧАЛСЯ','С ПРОВАЛА'],390,lt,['#fff','#ff5a6e'])}
  if(o.id==='game'){big(['ДОБРАЯ ИГРА','ПРО БОБРА'],390,lt,['#fff',YEL]);if(lt>1.0)pill('2013 · СКОТТ КОУТОН',630,lt-1.0,NV,'#fff',40)}
  if(o.id==='reviews'){big(['«ОН ЖУТКИЙ!»'],410,lt,['#ff5a6e'])}
  if(o.id==='sad'){big(['ПОЧТИ','БРОСИЛ'],390,lt,['#fff','#9aa0aa'])}
  if(o.id==='idea'){big(['ПУСТЬ ПУГАЮТ','СПЕЦИАЛЬНО!'],390,lt,['#fff',YEL])}
  if(o.id==='made'){big(['НОЧНОЙ','ОХРАННИК'],390,lt,['#fff','#3dff8a']);if(lt>1.2)pill('И ЖУТКИЕ РОБОТЫ',630,lt-1.2,'#ff3d5a','#fff',42)}
  if(o.id==='hit'){big(['2014 — ХИТ!'],410,lt,[YEL]);if(lt>.8)pill('ИГРЫ, КНИГИ, ФИЛЬМ',550,lt-.8,NV,'#fff',42)}
  if(o.id==='end'){big(['ИГРАЛ','ВО ФРЕДДИ?'],400,lt,['#fff',YEL]);if(lt>1.6)pill('ПИШИ В КОММЕНТАХ',1220,lt-1.6,PINK)}
  ovTail(t,lt,'ИСТОРИЯ FNAF')}
