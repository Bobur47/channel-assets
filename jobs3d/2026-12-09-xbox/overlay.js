function overlay(t){const o=OV,lt=o.lt;
  if(o.id==='towel'){big(['ПРИСТАВКУ','В ПОЛОТЕНЦЕ?!'],390,lt,['#fff',YEL]);if(lt>2.9)pill('ЭТО НЕ ШУТКА',580,lt-2.9,PINK,'#fff',44)}
  if(o.id==='ring'){big(['КРАСНОЕ КОЛЬЦО','СМЕРТИ'],390,lt-1.0,['#fff','#ff4a4a'])}
  if(o.id==='stats'){if(lt>1.4)counter(o.pct+'%',420,lt-1.4,170,'#ff5a6e');pill('ПРИСТАВКА СЛОМАЛАСЬ',560,lt-1.6,NV,'#fff',40);if(lt>2.4)pill('ОПРОС GAME INFORMER',670,lt-2.4,'#ff3d5a','#fff',46)}
  if(o.id==='heat'){if(lt<3.7){big(['ПЕРЕГРЕВ'],410,lt,['#ffd23f']);if(lt>2.7)pill('ОЖИЛА!',550,lt-2.7,'#2fbf5a','#fff',48)}else{big(['НЕНАДОЛГО…'],410,lt-3.7,['#ff5a6e'])}}
  if(o.id==='billion'){if(lt<.9)big(['ГАРАНТИЯ 3 ГОДА'],410,lt,['#fff']);else{counter('$'+o.cash.toLocaleString('ru-RU'),420,lt-.9,96,'#3dff8a');pill('НА РЕМОНТ',540,lt-1.1,NV,'#fff',44)}}
  if(o.id==='end'){big(['А У ТЕБЯ','ЛОМАЛАСЬ?'],400,lt,['#fff',YEL]);if(lt>1.8)pill('ПИШИ В КОММЕНТАХ',1220,lt-1.8,PINK)}
  X.fillStyle='rgba(20,35,92,.5)';X.beginPath();X.roundRect(140,150,800,10,5);X.fill();X.fillStyle=YEL;X.beginPath();X.roundRect(140,150,800*cl(t/END),10,5);X.fill();
  X.font='700 34px U';X.fillStyle='#fff';X.textAlign='center';X.textBaseline='middle';X.lineWidth=7;X.strokeStyle=NV;X.strokeText('ИСТОРИЯ XBOX 360',W/2,215);X.fillText('ИСТОРИЯ XBOX 360',W/2,215);
  captions(t);if(lt<.07){X.fillStyle=`rgba(255,255,255,${.55*(1-lt/.07)})`;X.fillRect(0,0,W,H)}}
