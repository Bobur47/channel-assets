function ovTail(t,lt,head){X.fillStyle='rgba(20,35,92,.5)';X.beginPath();X.roundRect(140,150,800,10,5);X.fill();X.fillStyle=YEL;X.beginPath();X.roundRect(140,150,800*cl(t/END),10,5);X.fill();
  X.font='700 34px U';X.fillStyle='#fff';X.textAlign='center';X.textBaseline='middle';X.lineWidth=7;X.strokeStyle=NV;X.strokeText(head,W/2,215);X.fillText(head,W/2,215);
  captions(t);if(lt<.07){X.fillStyle=`rgba(255,255,255,${.55*(1-lt/.07)})`;X.fillRect(0,0,W,H)}}
function overlay(t){const o=OV,lt=o.lt;
  if(o.id==='hook'){big(['HALO ДЕЛАЛИ','ДЛЯ MAC!'],390,lt,['#fff',YEL])}
  if(o.id==='stage'){big(['MACWORLD','1999'],390,lt,['#fff',YEL]);if(lt>1.6)pill('ПОКАЗАЛ СТИВ ДЖОБС',630,lt-1.6,NV,'#fff',42)}
  if(o.id==='cool'){big(['«ОДНА ИЗ САМЫХ','КРУТЫХ ИГР»'],390,lt,['#fff',YEL])}
  if(o.id==='buy'){big(['MICROSOFT','КУПИЛА СТУДИЮ'],390,lt,['#fff','#3dff8a']);if(lt>.8)pill('2000 ГОД',630,lt-.8,NV,'#fff',44)}
  if(o.id==='xbox'){big(['ГЛАВНАЯ ИГРА','XBOX'],390,lt,['#fff','#6aff5a'])}
  if(o.id==='angry'){big(['ДЖОБС','В ЯРОСТИ'],390,lt,['#fff','#ff5a6e']);if(lt>1.2)pill('ЗВОНИЛ БОССУ MICROSOFT',630,lt-1.2,NV,'#fff',38)}
  if(o.id==='mac'){big(['НА MAC —','ТОЛЬКО В 2003'],390,lt,['#fff',YEL])}
  if(o.id==='end'){big(['ЗНАЛ ЭТУ','ИСТОРИЮ?'],400,lt,['#fff',YEL]);if(lt>1.6)pill('ПИШИ В КОММЕНТАХ',1220,lt-1.6,PINK)}
  ovTail(t,lt,'ИСТОРИЯ HALO')}
