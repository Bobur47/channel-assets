function ovTail(t,lt,head){X.fillStyle='rgba(20,35,92,.5)';X.beginPath();X.roundRect(140,150,800,10,5);X.fill();X.fillStyle=YEL;X.beginPath();X.roundRect(140,150,800*cl(t/END),10,5);X.fill();
  X.font='700 34px U';X.fillStyle='#fff';X.textAlign='center';X.textBaseline='middle';X.lineWidth=7;X.strokeStyle=NV;X.strokeText(head,W/2,215);X.fillText(head,W/2,215);
  captions(t);if(lt<.07){X.fillStyle=`rgba(255,255,255,${.55*(1-lt/.07)})`;X.fillRect(0,0,W,H)}}
function overlay(t){const o=OV,lt=o.lt;
  if(o.id==='hook'){big(['МОНСТРА СОЗДАЛИ','ПО ОШИБКЕ!'],390,lt,['#fff','#7ad84a'])}
  if(o.id==='notch'){big(['НОТЧ'],410,lt,[YEL]);if(lt>.6)pill('2009 · ОДИН РАЗРАБОТЧИК',550,lt-.6,NV,'#fff',38);if(lt>3.2)pill('ПИШЕТ МАЙНКРАФТ',640,lt-3.2,PINK,'#fff',40)}
  if(o.id==='pig'){big(['ХОТЕЛ','СВИНЬЮ'],390,lt,['#fff','#ff9ab8'])}
  if(o.id==='bug'){big(['ПЕРЕПУТАЛ','ЧИСЛА'],390,lt,['#fff','#ff5a6e']);if(lt>1.2)pill('ВЫСОТА ⇄ ДЛИНА',630,lt-1.2,NV,'#fff',42)}
  if(o.id==='tall'){big(['ОШИБКА!'],410,lt,['#ff5a6e']);if(lt>2.4)pill('ВЫСОКАЯ И ТОНКАЯ',550,lt-2.4,NV,'#fff',42)}
  if(o.id==='paint'){big(['НЕ УДАЛИЛ'],410,lt,['#fff']);if(lt>2.2)pill('ПОКРАСИЛ В ЗЕЛЁНЫЙ',550,lt-2.2,GRN,'#fff',42)}
  if(o.id==='boom'){big(['БА-БАХ!'],410,lt,[YEL])}
  if(o.id==='born'){big(['ТАК ПОЯВИЛСЯ','КРИПЕР'],390,lt,['#fff','#7ad84a'])}
  if(o.id==='end'){big(['БОИШЬСЯ','КРИПЕРОВ?'],400,lt,['#fff','#7ad84a']);if(lt>1.6)pill('ПИШИ В КОММЕНТАХ',1220,lt-1.6,PINK)}
  ovTail(t,lt,'ИСТОРИЯ МАЙНКРАФТА')}
