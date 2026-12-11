function ovTail(t,lt,head){X.fillStyle='rgba(20,35,92,.5)';X.beginPath();X.roundRect(140,150,800,10,5);X.fill();X.fillStyle=YEL;X.beginPath();X.roundRect(140,150,800*cl(t/END),10,5);X.fill();
  X.font='700 34px U';X.fillStyle='#fff';X.textAlign='center';X.textBaseline='middle';X.lineWidth=7;X.strokeStyle=NV;X.strokeText(head,W/2,215);X.fillText(head,W/2,215);
  captions(t);if(lt<.07){X.fillStyle=`rgba(255,255,255,${.55*(1-lt/.07)})`;X.fillRect(0,0,W,H)}}
function overlay(t){const o=OV,lt=o.lt;
  if(o.id==='hook'){big(['ТУМАН ИЗ-ЗА','СЛАБОЙ ПРИСТАВКИ'],390,lt,['#fff',YEL])}
  if(o.id==='year'){big(['SILENT HILL'],410,lt,['#fff']);if(lt>.8)pill('1999 · KONAMI · PLAYSTATION',550,lt-.8,NV,'#fff',38)}
  if(o.id==='team'){big(['В НИХ','НЕ ВЕРИЛИ'],390,lt,['#fff','#ff5a6e']);if(lt>1.2)pill('КОМАНДА «НЕУДАЧНИКОВ»',630,lt-1.2,NV,'#fff',40)}
  if(o.id==='popin'){big(['ДОМА ИЗ','ВОЗДУХА'],390,lt,['#fff',YEL]);if(lt>1.0)pill('ВЕСЬ ГОРОД НЕ ТЯНУЛА',630,lt-1.0,NV,'#fff',40)}
  if(o.id==='fog'){big(['ВКЛЮЧИЛИ','ТУМАН'],390,lt,['#fff',YEL]);if(lt>1.6)pill('+ ТЕМНОТУ',630,lt-1.6,NV,'#fff',44)}
  if(o.id==='radio'){big(['НИЧЕГО','НЕ ВИДНО'],390,lt,['#fff','#ff5a6e']);if(lt>2.0)pill('ШУМ РАДИО = ВРАГ РЯДОМ',630,lt-2.0,'#ff3d5a','#fff',38)}
  if(o.id==='result'){big(['САМЫЙ ЖУТКИЙ','ГОРОД'],390,lt,['#fff',YEL]);if(lt>1.4)pill('СЛАБОСТЬ СТАЛА СТИЛЕМ',630,lt-1.4,NV,'#fff',40)}
  if(o.id==='end'){big(['ЗАШЁЛ БЫ','В ТУМАН?'],400,lt,['#fff',YEL]);if(lt>1.6)pill('ПИШИ В КОММЕНТАХ',1220,lt-1.6,PINK)}
  ovTail(t,lt,'ИСТОРИЯ SILENT HILL')}
