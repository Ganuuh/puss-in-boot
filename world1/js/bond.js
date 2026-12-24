// ---------- Далжгар Хар the friend: goofy, wise, always gives his share away ----------
// S.hpar: parcels he sent from the cage. S.hgave: fish he gave you. S.hfed: times you fed him. S.hhun: he gave his food away and is hungry.
// S.hst: campfire stories already told (bits). S.hgt: hour of his last gift. S.hpd / S.hday / S.hthr: day of the last parcel / help / throw in a fight.
const GRR='Гүрррр…';
const Har={idle:40,fire:0,say_:null,
  doorAt:[DEN[0]+74,DEN[1]+44],
  // --- before they meet: half a fish on the doorstep, with a long hand print on the paper
  parcel(){ return !S.har&&S.step>=3&&S.hpd!==D()&&S.clock>=6&&S.food<72; },
  take(){ S.hpd=D(); S.hpar++; gain({food:16}); Snd.good(); World.pop('🍖 +16',this.doorAt[0],this.doorAt[1]-40); Save.now(1);
    if(S.hpar===1)talk([['hero','Хаалган дээр минь… хагас загас? Цаасанд ороочихож.','',{mouth:'open'}],['hero','Цаасан дээр нь урт хуруутай алганы мөр байна. Хэн надад хоолоо өгдөг юм бэ?','',{mouth:'flat',lid:.3}]]);
    else if(S.hpar===2)talk([['hero','Дахиад нэг! Энэ удаа бичигтэй: «Хоёр байсан. Нэг нь чинийх».','',{mouth:'open'}],['hero','Намайг хэн ч ингэж хооллож байгаагүй. …Нүдэнд юм орчихлоо.','',{mouth:'sad',lid:.4}]]);
    else World.pop('🖐️ «Нэг нь чинийх»',this.doorAt[0],this.doorAt[1]-84); },
  // --- a small speech bubble while walking
  say(s,d=4.6){ this.say_={s,t:0,d}; },
  spot(){ const i=S.camel?1:0; return World.fol&&World.fol[i]; },
  free(){ return scene===World&&!$('layer').children.length&&!World.busy&&!Card.on; },
  // --- he shares his food
  canShare(lim){ return S.har&&!S.gone&&S.food<lim&&hoursNow()-S.hgt>=12; },
  share(done){ const n=S.hgave, up=S.hhun?20:26; S.hgt=hoursNow(); S.hgave++; S.hhun=1; Save.now(1); const fin=()=>{ gain({food:up,hp:6}); Snd.good(); toast('🐟 Хар хоолоо хуваалцлаа · 🍖 +'+up); Save.now(1); done&&done(); };
    if(n<HAR_SHARE.length)talk(HAR_SHARE[n],fin); else { fin(); if(scene===World)this.say(pick(HAR_SHORT)); } },
  feed(){ if(S.fish<3)return toast('3 🐟 хэрэгтэй'); gain({fish:-3}); S.hfed++; S.hhun=0; Snd.good(); Save.now(1); talk([HAR_THANKS[(S.hfed-1)%HAR_THANKS.length]],()=>this.sheet()); },
  sheet(){ const back=()=>Home.ui(), s=sheet('🐈‍⬛ Далжгар Хар',back); s.append(el('p','lead',(S.hhun?GRR+' «Би цадсан.»':'«Гэдэс дүүрэн, толгой хоосон. Төгс тэнцвэр.»')+`\n📖 `+(kidN()<6?'1-р хичээл: Хоосон сарвуу':S.step<ST.END?'Шалгалт: Мэлхий ноён':'1/6 хичээл дууссан')+`\n🐟 Чамд өгсөн: ${S.hgave+S.hpar} · 🍽️ Чи өгсөн: ${S.hfed}`));
    const q=this.story(); s.append(btn('🔥 '+(q?'Хамт суух ❗':'Хамт суух'),q?'go':'',()=>q?this.tell(q):this.wise()),btn('🍽️ Харт хоол өгөх · 3 🐟',S.hhun?'go':'alt',()=>this.feed()));
    s.append(btn('🕺 Бүжгийг нь үзэх','alt',()=>go(Meme,'har',{replay:1}))); layer(s); },
  wise(){ talk([HAR_WISE[(S.hw=(S.hw||0)+1)%HAR_WISE.length]],()=>this.sheet()); },
  // --- campfire stories
  story(){ if(!S.har||S.gone)return null; return HAR_STORY.find(q=>!(S.hst&q.b)&&q.on())||null; },
  tell(q,done){ S.hst|=q.b; Save.now(1); talk(q.l(),()=>{ if(scene===Home)Home.ui(); toast('🔥 '+q.n); done&&done(); }); },
  // --- once a day he has already done a bit of your work
  help(){ if(!S.har||S.gone||S.hday===D())return; S.hday=D(); const q=(S.tasks||[]).find(q=>HAR_HELP[q.k]&&q.n<q.g-1); if(!q)return; did(q.k,1); setTimeout(()=>scene===World&&this.say(HAR_HELP[q.k]+' (+1)',6),1500); },
  tick(dt){ const p=World.p; if(this.say_&&(this.say_.t+=dt)>this.say_.d)this.say_=null; if(!this.free())return;
    if(this.parcel()&&dist(p.x,p.y,...this.doorAt)<46)return this.take(); if(!S.har||S.gone)return; if(World.age>2)this.help();
    if(World.age>4&&this.canShare(30))return this.share();
    const q=World.age>6&&this.story(); if(q){ this.fire+=dt*(World.fire||isNight()?6:1); if(this.fire>40){ this.fire=0; return this.tell(q); } }
    this.idle-=dt; if(this.idle<=0&&!this.say_){ this.idle=rnd(45,85); const l=HAR_IDLE.filter(q=>q[0](p)&&q[1]!==this.last); if(l.length){ this.last=pick(l)[1]; this.say(this.last); } } },
  draw(L,c,T,vis){ if(!this.parcel()||!vis(...this.doorAt,40,60))return; const[x,y]=this.doorAt; L.push([y,()=>{ c.save(); c.translate(x,y); c.fillStyle='rgba(34,12,48,.3)'; c.beginPath(); c.ellipse(2,1,25,7,0,0,7); c.fill(); c.drawImage(spr('gift',70,56,g=>{ cel(g,sub('M8 50 L12 16 L34 9 L60 18 L63 48 Q36 56 8 50Z'),'#e3c08a',8,9,55,46,{marks:5,shine:1,lw:5}); g.save(); g.translate(36,33); g.scale(.36,.36); g.rotate(-1.4); g.fillStyle='#3a2a55'; g.fill(HANDS.open.P); g.restore(); brush(g,58,18,18,-.9,6,'#6f9fc4'); }),-35,-50,70,56); c.restore(); text(c,'!',x,y-66+Math.sin(T*4)*4,30,'#ffc93c'); }]); },
  bubble(c){ const q=this.say_, f=S.har&&!S.gone&&this.spot(); if(!q||!f||World.ride||$('layer').children.length)return; c.save(); c.font='900 21px ui-rounded,"SF Pro Rounded",system-ui,sans-serif'; const W_=250, l=[]; let a=''; q.s.split(' ').forEach(w=>{ if(a&&c.measureText(a+' '+w).width>W_){ l.push(a); a=w; } else a=a?a+' '+w:w; }); l.push(a); const w=Math.max(...l.map(s=>c.measureText(s).width))+30,h=l.length*25+18, k=Math.min(1,q.t*6,(q.d-q.t)*4); const x=clamp(f.x,w/2+12,X1-w/2-12),y=f.y-86-h; c.globalAlpha=Math.max(0,k); c.fillStyle='#fff6e4'; c.strokeStyle=INK; c.lineWidth=4; c.lineJoin='round'; c.beginPath(); c.roundRect(x-w/2,y,w,h,14); c.stroke(); c.beginPath(); c.moveTo(f.x-9,y+h-1); c.lineTo(f.x+1,y+h+14); c.lineTo(f.x+10,y+h-1); c.stroke(); c.fill(); c.beginPath(); c.roundRect(x-w/2,y,w,h,14); c.fill(); l.forEach((s,i)=>text(c,s,x,y+22+i*25,21,'#2a1a2e',null)); c.restore(); }
};
// Every line is Mongolian. The second text is only read by the old English test mode.
const H_=(s,o)=>['har',s,'',o||{mouth:'smile',lid:.35}], Y_=(s,o)=>['hero',s,'',o||{mouth:'open'}];
const HAR_SHARE=[
  [H_('Гэдэс чинь миний алганаас чанга дуугарч байна.',{mouth:'flat',lid:.4}),H_('Надад хоёр загас байна. Май. Нэг нь чинийх.'),Y_('Чи өөрөө идэхгүй юм уу?'),H_('Би цадсан. …'+GRR,{mouth:'grin'}),Y_('Гэдэс чинь дуугарлаа.',{mouth:'flat',lid:.4}),H_('Энэ бол сэтгэл ханасны чимээ.',{mouth:'smirk',lid:.45})],
  [H_('Зам хол. Хоосон гэдэстэй баатар гэж байдаггүй. Энэ томыг нь ав.'),Y_('Чи үргэлж томыг нь надад өгдөг.',{mouth:'smile'}),H_('Жижиг загас тархинд сайн. Тийм болохоор л би ийм ухаантай.',{mouth:'grin'})],
  [H_('Өнөөдөр ганц загас олдлоо.',{mouth:'flat',lid:.4}),Y_('Тэгвэл хоёр хуваая.',{mouth:'smile'}),H_('Хуваачихлаа. Загас нь чинийх, үнэр нь минийх.',{mouth:'grin'}),Y_('Хар…',{mouth:'sad',lid:.2}),H_('Энгийн дүрэм: хоёр байвал нэг нь чинийх. Нэг байвал… тэр ч чинийх.',{mouth:'smile',lid:.3})]];
const HAR_SHORT=['Май, миний хувь. Би цадсан. '+GRR,'Ид, ид. Би үнэрээр нь хооллоно.','Нэг нь чинийх. Дүрэм бол дүрэм.','Хоосон гэдсээр ухаантай юм хийдэггүй. Би туршаад үзсэн.'];
const HAR_THANKS=[H_('Надад уу? …Хэн ч надад хоол өгч байгаагүй юм. Хулганаас л өөр. Тэр ч санамсаргүй юм.',{mouth:'open',lid:.1}),H_('Амттай! Нэг тал нь одоо чинийх. Үгүй ээ, маргахгүй!',{mouth:'grin'}),H_('Өгсөн хоол хоёр удаа цатгадаг. Би тоолсон. Дөрөв хүртэл тоолж чадна.',{mouth:'smirk',lid:.4}),H_('Чи ингээд байвал би таргална. Урт гартай, бөөрөнхий муур. Аймаар гоё.',{mouth:'grin'})];
const HAR_WISE=[H_('Замаа алдвал зогс. Зам ч бас чамайг хайж байгаа.'),H_('Хүчтэй нь цохидог. Ухаантай нь бултдаг. Би хоол иддэг.',{mouth:'smirk',lid:.4}),H_('Нэг гутлаар хол явахгүй. Найз гэдэг чинь нөгөө гутал.'),H_('Мөнгөөр загас авч болно. Загасаар найзтай болж болно. Тэгэхээр загас л чухал.',{mouth:'grin'}),H_('Айж байвал зүгээр. Айдаггүй муур модноос бууж чаддаггүй.'),H_('Би нэг удаа гурван өдөр бодсон. Дараа нь юу бодож байснаа мартсан.',{mouth:'flat',lid:.4})];
const HAR_HELP={dig:'Чамайг унтаж байхад би нэг авдар уудаллаа. Дотор нь дахиад авдар байсан.',beg:'Би чиний өмнөөс нэг загас гуйчихлаа. Хүн айгаад хоёрыг шидсэн.',loot:'Замд хэрэгтэй юм олоод авчихлаа. Юу болохыг нь мэдэхгүй.',fish:'Өглөө эрт нэг загас барьсан. Гараараа. Урт гарын давуу тал.'};
const HAR_IDLE=[
  [()=>1,'Би чимээгүй алхаж чадна. …Сонсож байна уу? Яг тийм.'],[()=>1,'Гутал өмссөн болгон замаа мэддэггүй. Мэдэхгүй бол асуу.'],[()=>1,'Гар минь урт. Тийм болохоор би хоёр удаа тэвэрч чадна.'],[()=>1,'Ухаантай муур асуудаг. Тэнэг муур хариулдаг. Чи юу гэж бодож байна?'],[()=>1,'Хоёулаа явахад зам богино болдог. Хэмжсэн.'],[()=>1,'Би тэр муурын гутлыг арван жил арчсан. Нууц нь: нулимас биш, шүлс.'],
  [()=>S.camel,'Тэмээ минь, чи амьсгал авдаг уу?'],[()=>S.hhun,GRR+' Энэ би биш. Энэ шороо.'],[()=>isNight(),'Торноос сар харагддаггүй байсан. Одоо өдөр бүр хардаг. Шөнө бүр гэх гэсэн юм.'],[()=>isNight(),'Гэрлийн шон дээрх шувуу руу бүү хар. Тэр исгэрдэг.'],[()=>storm(),'Цасан шуурга! Ам нээвэл үнэгүй зайрмаг. …Амтгүй юм байна.'],[()=>S.hp<45,'Чи доголж байна. Удаан алхъя. Би бас доголъё.'],[()=>S.warm<40,'Даарч байна уу? Миний гар хөнжил шиг урт.'],[()=>S.en<30,'Унтах бол ажил. Миний хамгийн сайн хийдэг ажил.'],[()=>S.cl<30,'Чиний үнэр түрүүлж ирээд, чи дараа нь ирдэг болчихож.'],
  [p=>distAt(p.x,p.y)===5,'Ус чимээгүй байхдаа хамгийн олон загастай.'],[p=>distAt(p.x,p.y)===3,'Хаягдсан гутал бүр нэгэн цагт хэн нэгнийг гэрт нь хүргэсэн.'],[p=>distAt(p.x,p.y)===2,'Мэлхий ноён өндөрт амьдардаг. Унах зам нь ч урт.']];
const HAR_STORY=[
  {b:1,n:'Хагас загасны нууц',on:()=>1,l:()=>S.hpar?[Y_('Хар… хаалган дээр минь хагас загас тавьдаг хүн чи байсан уу?'),H_('Хэрээ хэлсэн юм: «Шаахайд нэг муур өлсөж байна» гэж. Торонд надад өдөрт хоёр загас өгдөг байлаа.',{mouth:'smile',lid:.3}),Y_('Чи торонд сууж байж надад хоолоо өгсөн үү?!'),H_('Хоёр байсан. Нэг нь чинийх. Энэ чинь тооны хичээл.',{mouth:'grin'}),Y_('…Би чамд нэг загасны өртэй.',{mouth:'sad',lid:.2}),H_('Найзууд өр тоолдоггүй. Загас тоолдог.',{mouth:'smirk',lid:.4})]:[H_('Намайг гаргасанд баярлалаа. Дүрмээ хэлье: хоёр загас байвал нэг нь чинийх.'),Y_('Яагаад?'),H_('Ганцаараа идсэн хоол амтгүй. Би торонд долоо хоног туршсан.',{mouth:'flat',lid:.3})]},
  {b:2,n:'Ганц үлдсэн амь',on:()=>S.hst&1&&(kidN()>=3||S.step>=ST.G2),l:()=>[Y_('Муур бүр есөн амьтай. Чамд хэд үлдсэн бэ?'),H_('Нэг.',{mouth:'smile',lid:.3}),Y_('НЭГ?! Найм нь хаачсан юм?'),H_('Нэгийг нь бууз хөөж яваад. Нэгийг нь… бас бууз. Эмээгийн бууз байлаа.',{mouth:'grin'}),H_('Бусдыг нь өөр хүмүүст өгсөн. Гол руу унасан зулзага. Галд үлдсэн эмээ. Тэдэнд илүү хэрэгтэй байсан.',{mouth:'flat',lid:.35}),Y_('Тэгээд чи айдаггүй юм уу?',{mouth:'sad',lid:.2}),H_('Есөн амьтай байхдаа би юу ч анзаардаггүй байсан. Нэгтэй болохоор загас хүртэл илүү амттай.',{mouth:'smile',lid:.3})]},
  {b:4,n:'Гутал арчдаг муур',on:()=>S.hst&2&&kidN()===6,l:()=>[Y_('Сүүлчийн Гуталт муур ямар байсан бэ?'),H_('Хурдан. Хөгжилтэй. Миний загасыг байнга хулгайлдаг.',{mouth:'grin'}),Y_('Тэгээд түүнд юу тохиолдсон юм?',{mouth:'flat',lid:.2}),H_('Шөнийн Уургачтай ганцаараа мөрий тавьсан. Надад хэлээгүй. Би тэр шөнө гутлыг нь арчих гээд хүлээсэн.',{mouth:'flat',lid:.4}),H_('Өглөө нь нэг л гутал үлдсэн байсан.',{mouth:'sad',lid:.4}),Y_('Би чамайг хүлээлгэхгүй.',{mouth:'flat',lid:.15}),H_('Мэднэ. Тийм болохоор энэ удаа би хамт явна.',{mouth:'smile',lid:.3})]},
  {b:8,n:'Шөнийн зочин',on:()=>S.hst&4&&S.step>=ST.END,l:()=>[['heron','Дахиад нэг шавьтай болчихож уу, Хар?',''],H_('Чимээгүй. Тэр өнөөдөр их ядарсан.',{mouth:'flat',lid:.3}),['heron','Өмнөхийг нь чи аварч чадаагүй.',''],H_('Тийм. Би хоцорсон.',{mouth:'sad',lid:.4}),['heron','Одоо чамд ганцхан амь үлджээ.',''],H_('Нэг хангалттай. Энэ удаа би хоцрохгүй.',{mouth:'smile',lid:.4}),H_('Хоёр загас шарсан юм. Нэгийг нь авах уу?',{mouth:'grin'}),['heron','…900 жилд надаас ингэж асуусан амьтан байгаагүй.',''],['heron','…Давстай юу?',''],]}
];
// What the teacher says after each thing you give back.
const HAR_KID=['Нэг. Сарвуу чинь арай хөнгөн боллоо.','Хоёр. Өгөх нь авахаас хурдан юм байна, тийм ээ?','Гурав. Хараач, цонхнууд нь гэрэлтэж байна.','Дөрөв. Би үүнээс цааш тоолж чаддаггүй. Чи тоол.','Дөрөв… бас нэг. Эмээ чамаар бахархана даа.','Бүгд. Сарвуу чинь хоосон, зүрх чинь дүүрэн.'];
// Handed over at the boss's door, whatever the food bar says.
const HAR_BOSS=[H_('Зогс. Мэлхий ноёны өмнө хоосон гэдэстэй ордоггүй.',{mouth:'flat',lid:.3}),H_('Хоёр загас байна. Нэг нь чинийх. …Нөгөөг нь ч ав. Багш хүн хоосон ходоодоор илүү ухаантай.'),Y_('Чи юу ч идээгүй биз дээ.',{mouth:'sad',lid:.2}),H_('Чи ялаад ир. Тэгээд намайг бууз руу дагуул.',{mouth:'grin'})];
