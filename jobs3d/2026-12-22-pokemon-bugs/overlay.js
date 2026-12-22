function ovTail(t,lt,head){X.fillStyle='rgba(20,35,92,.5)';X.beginPath();X.roundRect(140,150,800,10,5);X.fill();X.fillStyle=YEL;X.beginPath();X.roundRect(140,150,800*cl(t/END),10,5);X.fill();
  X.font='700 34px U';X.fillStyle='#fff';X.textAlign='center';X.textBaseline='middle';X.lineWidth=7;X.strokeStyle=NV;X.strokeText(head,W/2,215);X.fillText(head,W/2,215);
  captions(t);if(lt<.07){X.fillStyle=`rgba(255,255,255,${.55*(1-lt/.07)})`;X.fillRect(0,0,W,H)}}
function regroup(){if(window._rg||!GROUPS.length)return;window._rg=1;const all=GROUPS.flat();const out=[];let g=[];all.forEach((w,i)=>{const p=all[i-1];const gap=p?w.s-(p.s+p.d):0;const len=g.reduce((a,x)=>a+x.w.length+1,0)+w.w.length;if(g.length&&(g.length>=3||gap>.22||len>19)){out.push(g);g=[]}g.push(w)});if(g.length)out.push(g);GROUPS=out;}
function overlay(t){regroup();const o=OV,lt=o.lt;
  if(o.id==='hook'){if(lt<1.9)big(['ПОКЕМОНОВ','ПРИДУМАЛ…'],390,lt,['#fff',YEL]);else big(['ЛОВЕЦ','ЖУКОВ?!'],390,lt-1.9,['#fff','#3dff8a'])}
  if(o.id==='boy'){if(lt<4.8){big(['САТОСИ','ТАДЗИРИ'],390,lt,['#fff',YEL]);if(lt>1.6)pill('ГОРОДОК МАТИДА, ЯПОНИЯ',630,lt-1.6,NV,'#fff',42)}else big(['«ДОКТОР','ЖУК»'],390,lt-4.8,['#fff','#3dff8a'])}
  if(o.id==='city'){if(lt<2.5)big(['ПОЛЯ','ЗАСТРОИЛИ'],390,lt,['#fff','#ff9a5a']);else big(['ЖУКИ','ИСЧЕЗЛИ'],390,lt-2.5,['#fff','#ff3d5a'])}
  if(o.id==='idea'){big(['ПУСТЬ ЛОВЯТ','В ИГРЕ!'],390,lt,['#fff','#3dff8a'])}
  if(o.id==='cable'){if(lt<2.6)big(['КАБЕЛЬ','НА ДВОИХ'],390,lt,['#fff','#5ff5ff']);else big(['ЖУК ПОЛЗЁТ','ПО ПРОВОДУ'],390,lt-2.6,['#fff',YEL])}
  if(o.id==='trade'){big(['ТАК ПОЯВИЛСЯ','ОБМЕН'],390,lt,['#fff','#3dff8a'])}
  if(o.id==='years'){counter('6 ЛЕТ',420,lt,170,YEL);if(lt>2.3)pill('СТУДИЯ ЕДВА НЕ РАЗОРИЛАСЬ',580,lt-2.3,PINK,'#fff',44)}
  if(o.id==='end'){big(['А ТЫ ЛОВИЛ','ЖУКОВ?'],400,lt,['#fff',YEL]);if(lt>1.3)pill('ПИШИ В КОММЕНТАХ',1560,lt-1.3,PINK)}
  ovTail(t,lt,'КАК ПРИДУМАЛИ ПОКЕМОНОВ')}
