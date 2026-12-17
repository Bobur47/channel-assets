function ovTail(t,lt,head){X.fillStyle='rgba(20,35,92,.5)';X.beginPath();X.roundRect(140,150,800,10,5);X.fill();X.fillStyle=YEL;X.beginPath();X.roundRect(140,150,800*cl(t/END),10,5);X.fill();
  X.font='700 34px U';X.fillStyle='#fff';X.textAlign='center';X.textBaseline='middle';X.lineWidth=7;X.strokeStyle=NV;X.strokeText(head,W/2,215);X.fillText(head,W/2,215);
  captions(t);if(lt<.07){X.fillStyle=`rgba(255,255,255,${.55*(1-lt/.07)})`;X.fillRect(0,0,W,H)}}
function regroup(){if(window._rg||!GROUPS.length)return;window._rg=1;const all=GROUPS.flat();const out=[];let g=[];all.forEach((w,i)=>{const p=all[i-1];const gap=p?w.s-(p.s+p.d):0;const len=g.reduce((a,x)=>a+x.w.length+1,0)+w.w.length;if(g.length&&(g.length>=3||gap>.22||len>19)){out.push(g);g=[]}g.push(w)});if(g.length)out.push(g);GROUPS=out;}
function overlay(t){regroup();const o=OV,lt=o.lt;
  if(o.id==='hook'){big(['ЛАРА КРОФТ','БЫЛА МУЖЧИНОЙ?!'],390,lt,['#fff',YEL])}
  if(o.id==='draw'){big(['СЕРЕДИНА 90-Х'],410,lt,[YEL]);if(lt>1.2)pill('ХУДОЖНИК ТОБИ ГАРД',550,lt-1.2,NV,'#fff',40);if(lt>3.2)pill('ИГРА TOMB RAIDER',640,lt-3.2,'#ffffff',NV,38)}
  if(o.id==='male'){big(['ПЕРВЫЙ ГЕРОЙ —','МУЖЧИНА'],390,lt,['#fff',YEL]);if(lt>1.4)pill('ШЛЯПА И КНУТ',1130,lt-1.4,NV,'#fff',44)}
  if(o.id==='boss'){big(['СЛИШКОМ','ПОХОЖЕ'],390,lt,['#fff','#ff5a6a']);if(lt>2.4)pill('НА ИНДИАНУ ДЖОНСА',630,lt-2.4,NV,'#fff',40);if(lt>3.9)stamp('НУЖНО СВОЁ',lt-3.9,1130)}
  if(o.id==='tries'){big(['~5 ВАРИАНТОВ'],410,lt,['#fff']);if(lt>2.6)pill('И РЕШЕНИЕ: ГЕРОИНЯ',550,lt-2.6,PINK,'#fff',40)}
  if(o.id==='name'){big(['СМЕНА','ИМЕНИ'],390,lt,['#fff',YEL])}
  if(o.id==='icon'){big(['ЛЕГЕНДА','ИГР'],390,lt,['#fff',YEL])}
  if(o.id==='end'){big(['А ТЫ','ЗНАЛ?'],400,lt,['#fff',YEL]);if(lt>1.1)pill('ПИШИ В КОММЕНТАХ',1220,lt-1.1,PINK)}
  ovTail(t,lt,'ИСТОРИЯ ЛАРЫ КРОФТ')}
