function ovTail(t,lt,head){X.fillStyle='rgba(20,35,92,.5)';X.beginPath();X.roundRect(140,150,800,10,5);X.fill();X.fillStyle=YEL;X.beginPath();X.roundRect(140,150,800*cl(t/END),10,5);X.fill();
  X.font='700 34px U';X.fillStyle='#fff';X.textAlign='center';X.textBaseline='middle';X.lineWidth=7;X.strokeStyle=NV;X.strokeText(head,W/2,215);X.fillText(head,W/2,215);
  captions(t);if(lt<.07){X.fillStyle=`rgba(255,255,255,${.55*(1-lt/.07)})`;X.fillRect(0,0,W,H)}}
function overlay(t){const o=OV,lt=o.lt;
  if(o.id==='hook'){big(['ПЕРВАЯ ПАСХАЛКА','НАЗЛО БОССАМ!'],390,lt,['#fff',YEL])}
  if(o.id==='atari'){big(['КОНЕЦ 70-Х'],410,lt,[YEL]);if(lt>1.2)pill('УОРРЕН РОБИНЕТТ',550,lt-1.2,NV,'#fff',40);if(lt>2.6)pill('ИГРА ADVENTURE ДЛЯ ATARI',640,lt-2.6,'#ffffff',NV,36)}
  if(o.id==='noname'){big(['БЕЗ ИМЁН','АВТОРОВ'],390,lt,['#fff','#ff5a6e']);if(lt>2.4)pill('БОЯЛИСЬ, ЧТО ПЕРЕМАНЯТ',630,lt-2.4,NV,'#fff',38)}
  if(o.id==='secret'){big(['ТАЙНАЯ','КОМНАТА'],390,lt,['#fff',YEL]);if(lt>2.6)pill('С ЕГО ИМЕНЕМ',630,lt-2.6,NV,'#fff',42)}
  if(o.id==='boss'){big(['БОССЫ','НЕ ЗНАЛИ'],390,lt,['#fff',YEL])}
  if(o.id==='found'){if(lt<2.9)big(['УОРРЕН','УЖЕ УШЁЛ'],390,lt,['#fff',YEL]);else{big(['ИГРОК','НАШЁЛ!'],390,lt-2.9,['#fff','#3dff8a']);if(lt>4.7)pill('ПИСЬМО В ATARI',630,lt-4.7,NV,'#fff',40)}}
  if(o.id==='eggs'){big(['ТАК ПОЯВИЛИСЬ','ПАСХАЛКИ'],390,lt,['#fff',YEL])}
  if(o.id==='end'){big(['А ТЫ','НАХОДИЛ?'],400,lt,['#fff',YEL]);if(lt>2.0)pill('ПИШИ В КОММЕНТАХ',1220,lt-2.0,PINK)}
  ovTail(t,lt,'ИСТОРИЯ ПАСХАЛОК')}
