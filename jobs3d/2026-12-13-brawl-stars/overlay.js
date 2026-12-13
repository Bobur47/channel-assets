function ovTail(t,lt,head){X.fillStyle='rgba(20,35,92,.5)';X.beginPath();X.roundRect(140,150,800,10,5);X.fill();X.fillStyle=YEL;X.beginPath();X.roundRect(140,150,800*cl(t/END),10,5);X.fill();
  X.font='700 34px U';X.fillStyle='#fff';X.textAlign='center';X.textBaseline='middle';X.lineWidth=7;X.strokeStyle=NV;X.strokeText(head,W/2,215);X.fillText(head,W/2,215);
  captions(t);if(lt<.07){X.fillStyle=`rgba(255,255,255,${.55*(1-lt/.07)})`;X.fillRect(0,0,W,H)}}
function overlay(t){const o=OV,lt=o.lt;
  if(o.id==='hook'){big(['ЧУТЬ НЕ','ЗАКРЫЛИ'],390,lt,['#fff','#ff3d5a']);if(lt>1.2)stamp('ДО ВЫХОДА!',lt-1.2,1180)}
  if(o.id==='test'){big(['ЛЕТО 2017'],410,lt,[YEL]);if(lt>2.9)pill('ТЕСТОВЫЙ ЗАПУСК',550,lt-2.9,NV,'#fff',44)}
  if(o.id==='stats'){big(['ЦИФРЫ','СЛАБЫЕ'],390,lt,['#fff','#ff3d5a']);if(lt>2.2)pill('СРАВНИЛИ СО СВОИМИ ХИТАМИ',630,lt-2.2,NV,'#fff',36);if(lt>3.8)pill('«ВЫГЛЯДИМ ПЛОХО»',1250,lt-3.8,PINK,'#fff',46)}
  if(o.id==='edge'){big(['1,5 ГОДА'],410,lt,[YEL]);if(lt>.9)pill('НА ГРАНИ ОТМЕНЫ',550,lt-.9,'#ff3d5a','#fff',46)}
  if(o.id==='rework'){big(['ПЕРЕДЕЛАЛИ','ВСЁ'],390,lt,['#fff',YEL])}
  if(o.id==='rotate'){big(['ЭКРАН','ПОВЕРНУЛИ'],390,lt,['#fff',YEL]);if(lt>2.3)pill('НОВОЕ УПРАВЛЕНИЕ',630,lt-2.3,GRN,'#fff',44)}
  if(o.id==='launch'){big(['12.12.2018'],410,lt,[YEL]);if(lt>.6)pill('ПО ВСЕМУ МИРУ',550,lt-.6,NV,'#fff',44);if(lt>4.0)stamp('ХИТ!',lt-4.0,1180,GRN)}
  if(o.id==='end'){big(['А ТЫ БЫ','ЗАКРЫЛ?'],400,lt,['#fff',YEL]);if(lt>1.8)pill('ПИШИ В КОММЕНТАХ',1220,lt-1.8,PINK)}
  ovTail(t,lt,'ИСТОРИЯ BRAWL STARS')}
