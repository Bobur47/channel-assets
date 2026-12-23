function overlay(t){regroup();const o=OV,lt=o.lt;
  if(o.id==='hook'){if(lt<1.5)big(['ГЕРОЯ ИГРЫ','НАЗВАЛИ…'],390,lt,['#fff',YEL]);else big(['В ЧЕСТЬ','АДВОКАТА?!'],390,lt-1.5,['#fff',PINK])}
  if(o.id==='sue'){if(lt<2.4)big(['КИНОСТУДИЯ','ПОДАЛА В СУД'],390,lt,['#fff','#ff9a5a']);else{big(['УКРАЛИ','КИНГ-КОНГА?'],390,lt-2.4,['#fff',YEL]);pill('ИГРА «ДОНКИ КОНГ», 1981',630,lt-2.8,NV,'#fff',40)}}
  if(o.id==='threat'){big(['ГРОЗИЛИ','ВЫПЛАТЫ'],390,lt,['#fff','#ff3d5a']);pill('НИНТЕНДО В БЕДЕ',630,lt-.6,PINK,'#fff',44)}
  if(o.id==='lawyer'){big(['АДВОКАТ','ДЖОН КИРБИ'],390,lt,['#fff',YEL])}
  if(o.id==='proof'){if(lt<2.2)big(['КИНОСТУДИЯ','САМА ГОВОРИЛА…'],390,lt,['#fff','#ff9a5a']);else big(['КИНГ-КОНГ','НИЧЕЙ!'],390,lt-2.2,['#fff','#3dff8a'])}
  if(o.id==='win'){big(['НИНТЕНДО','ПОБЕДИЛА'],390,lt,['#fff','#3dff8a']);if(lt>1.8){counter('$1,8 МЛН',630,lt-1.8,130,YEL);pill('ЗАПЛАТИЛА КИНОСТУДИЯ',770,lt-2.2,NV,'#fff',40)}}
  if(o.id==='yacht'){big(['ПОДАРОК —','ЯХТА!'],390,lt,['#fff',YEL])}
  if(o.id==='rename'){if(lt<2.9)big(['ПОПОПО?','НЕТ…'],390,lt,['#fff','#ff3d5a']);else big(['КИРБИ!'],420,lt-2.9,[PINK])}
  if(o.id==='end'){big(['А ТЫ ЭТО','ЗНАЛ?'],400,lt,['#fff',YEL]);if(lt>1.2)pill('ПИШИ В КОММЕНТАХ',1560,lt-1.2,PINK)}
  ovTail(t,lt,'КАК ПРИДУМАЛИ ИМЯ КИРБИ')}
