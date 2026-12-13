function ovTail(t,lt,head){X.fillStyle='rgba(20,35,92,.5)';X.beginPath();X.roundRect(140,150,800,10,5);X.fill();X.fillStyle=YEL;X.beginPath();X.roundRect(140,150,800*cl(t/END),10,5);X.fill();
  X.font='700 34px U';X.fillStyle='#fff';X.textAlign='center';X.textBaseline='middle';X.lineWidth=7;X.strokeStyle=NV;X.strokeText(head,W/2,215);X.fillText(head,W/2,215);
  captions(t);if(lt<.07){X.fillStyle=`rgba(255,255,255,${.55*(1-lt/.07)})`;X.fillRect(0,0,W,H)}}
function overlay(t){const o=OV,lt=o.lt;
  if(o.id==='hook'){big(['DOTA СДЕЛАЛ','ФАНАТ!'],390,lt,['#fff',YEL])}
  if(o.id==='editor'){big(['2003'],410,lt,[YEL]);if(lt>1.0)pill('ИГРОК ПОД НИКОМ EUL',550,lt-1.0,NV,'#fff',40);if(lt>2.7)pill('КАРТА В РЕДАКТОРЕ WARCRAFT III',640,lt-2.7,'#ffffff',NV,34);if(lt>4.1)pill('«ЗАЩИТА ДРЕВНИХ»',730,lt-4.1,GRN,'#fff',40)}
  if(o.id==='fans'){if(lt<2.1)big(['ФАНАТЫ','ПОДХВАТИЛИ'],390,lt,['#fff',YEL]);else big(['ЗАГАДОЧНЫЙ','ICEFROG'],390,lt-2.1,['#fff',YEL])}
  if(o.id==='popular'){big(['БЕЗУМНО','ПОПУЛЯРНА'],390,lt,['#fff',YEL])}
  if(o.id==='valve'){big(['2009'],410,lt,[YEL]);if(lt>1.4)pill('VALVE СРАЗУ ВЗЯЛА ICEFROG',550,lt-1.4,NV,'#fff',38)}
  if(o.id==='dota2'){big(['DOTA 2'],410,lt,[YEL]);if(lt>2.2)pill('ТОП КИБЕРСПОРТА',550,lt-2.2,PINK,'#fff',42)}
  if(o.id==='end'){big(['А ТЫ','ИГРАЛ?'],400,lt,['#fff',YEL]);if(lt>1.8)pill('ПИШИ В КОММЕНТАХ',1220,lt-1.8,PINK)}
  ovTail(t,lt,'ИСТОРИЯ DOTA')}
