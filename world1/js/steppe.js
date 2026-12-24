// World 6/6: Шөнийн тал, the Night Steppe. The map, the dark, the jobs and the chapters. The night watch, the Lassoer and the ending are in nightfall.js.
// S.tal: checkpoint 0-17. S.glow: lights gathered. S.lamp: lantern level. S.pair: he has both boots. S.leap: boot level. S.named: lights that got their names back (bits).
// S.fires: hearths burning (bits). S.shawl: Grandma's scarf, a gift. S.watchTry, S.heronTry: lost fights. S.thaw: winter is over.
const TAL_W=3000,TAL_H=1700,TAL_END=17;
const TAL_CAMP=[900,900],TAL_BOARD=[1080,1010],TAL_SHOP=[720,1090],TAL_STONES=[420,400],TAL_NEST=[2740,820],TAL_DOOR=[150,900];
const TAL_LOST=[[560,1430],[1290,520],[1400,1130]],TAL_FIRES=[[1440,270],[1180,1500],[2150,1400],[2240,480]];
const talStops=[
  [900,960,'Харанхуйгаар алхаж гал хай','Walk into the dark and find a fire'],
  [900,960,'Гал түл','Light the fire'],
  [0,0,'Төөрсөн гэрлүүдээс нэрийг нь асуу','Ask the lost lights their names'],
  [420,480,'Буган чулууны дэргэдэх юүдэнтэйг ол','Find the hooded one by the deer stones'],
  [420,480,'Нүд цавчихгүй тулаан','The staring contest'],
  [420,480,'Юүдэнтэйн түүхийг сонс','Hear the stranger’s story'],
  [900,960,'Дэнлүүгээ чангал','Make the lantern stronger'],
  [0,0,'Дөрвөн голомтод гал түл','Light the four hearths'],
  [900,960,'Гал руугаа буц','Go back to your fire'],
  [720,1150,'Сүүлчийн салбарыг барь','Build the last branch'],
  [720,1150,'Мухлагаа нээ','Open the shop'],
  [900,960,'Бүгдтэй хамт галын дэргэд суу','Sit by the fire with everyone'],
  [900,960,'Галаа хамгаал','Guard the fire'],
  [2740,900,'Уургачийн үүр рүү яв','Go to the Lassoer’s nest'],
  [2740,900,'Шөнийн Уургачтай тулгар','Face the Night Lassoer'],
  [2740,900,'Есөн уяаг тайл','Untie the nine knots'],
  [150,960,'Гэртээ харь','Go home'],
  [900,960,'Тал амар амгалан','The steppe is at peace']
];
const talHints=[
  ['Исгэрэх чимээ гарвал ХӨДӨЛ: газар цагираг буухаас өмнө гар.','When you hear the whistle, MOVE: get out before the ring closes.'],
  ['Гал дээр очоод хэт чулуугаа цохи.','Go to the hearth and strike your flint.'],
  ['Гурван гэрэл талд төөрч яваа. Гал бүр дэнлүүг чинь цэнэглэнэ.','Three lights are lost out there. Any fire refills your lantern.'],
  ['Буган чулуунууд баруун хойд зүгт зогсоно.','The deer stones stand to the northwest.'],
  ['Нүд анихаасаа өмнө дар. Гэхдээ хэт олон биш!','Tap before your eyes close. But not too often!'],
  ['Юүдэнтэй чамайг хүлээж байна.','The stranger is waiting for you.'],
  ['Самбараас гэрэл 🕯️ цуглуул.','Earn lights 🕯️ from the board.'],
  ['Жалга руу зоригтой гүй. Хос гутал чамайг давуулна.','Run straight at the ravine. The pair of boots will carry you over.'],
  ['Алсад гэрлүүд хөдөлж байна. Хэн нэгэн ирж байна!','Lights are moving far away. Someone is coming!'],
  ['Самбараас гэрэл 🕯️ цуглуул.','Earn lights 🕯️ from the board.'],
  ['Бүгд мухлаг дээр байна.','Everyone is at the shop.'],
  ['Шөнө намуухан байна.','The night is quiet.'],
  ['Дэнлүүгээ сүүдэр ирж буй зүг рүү харуул.','Turn your lantern toward the shadows as they come.'],
  ['Үүр зүүн захад, хамгийн өндөр хаданд бий.','The nest is on the tallest crag, far to the east.'],
  ['Уурга буух эгнээнээс зайл, дараа нь олсыг ОГТОЛ.','Leave the lane where the noose lands, then CUT the rope.'],
  ['Аажуухан.','Slowly.'],
  ['Хаалга баруун захад нээлттэй байна.','The gate stands open in the west.'],
  ['Самбарын ажил нээлттэй хэвээр.','There are still jobs on the board.']
];
const talChapters=[[0,1,'Ганцаараа','Alone','Энд од байхгүй','There are no stars here'],[2,2,'Нэргүй гэрлүүд','Lights without names','Хэн ч асуугаагүй','Nobody ever asked'],[3,3,'Хос гутал','A pair of boots','Урагдсан мөр','The torn line'],[6,4,'Дөрвөн гал','Four fires','Нэг, хоёр, гурав…','One, two, three…'],[8,5,'Бүгд ирлээ','Everyone came','Сүүлчийн салбар','The last branch'],[11,6,'Эмээгийн аяга','Grandma’s bowl','Нам гүм шөнө','A quiet night'],[12,7,'Сүүдрүүд','The shadows','Гал битгий унтраасай','Do not let the fire go out'],[13,8,'Шөнийн Уургач','The Night Lassoer','Чи л над руу гүйгээд байна','You are the one running to me'],[15,9,'Есөн уяа','Nine knots','','']];
const TAL_COST={6:6,7:3,9:8};
const duskProps=[['stone',330,350],['stone',420,300],['stone',520,340],['stone',250,440],['tree',620,700],['tree',1580,760],['tree',2060,960],['tree',2560,1240],['tree',240,1240],['ovoo',1130,250],['ovoo',2460,700],['crag',300,140],['crag',820,300],['crag',1560,1580],['crag',1960,240],['crag',2440,1560],['crag',2900,1240],['crag',2860,500],['crag',820,1540],['post',2480,980],['post',2560,720],['post',1900,740]];
const DUSK_SOLID={stone:26,tree:24,ovoo:52,crag:56,post:14};
const ravine=y=>1690+Math.sin(y/260)*56,RAVINE=64;
const talUnlocked=()=>volUnlocked()&&volDone();
const talDone=()=>S.tal>=TAL_END;
function enterSteppe(){if(!talUnlocked()||scene===Steppe)return;S.inForest=S.inDesert=S.inSea=S.inFire=0;S.inTal=1;go(Steppe);Save.now(1);}
const steppeButton=()=>btn('🌙 '+t(S.tal?'Шөнийн тал руу буцах':'Шөнийн тал руу орох',S.tal?'Return to the Night Steppe':'Enter the Night Steppe'),'go',enterSteppe);
const talSay=(who,mn,en,pose)=>[who,mn,en,pose];
const count4=n=>{let k=0;for(let i=0;i<4;i++)k+=n>>i&1;return k;};
const talJobs={
  dung:{from:2,pay:3,time:58,icon:'🐂',mn:'Аргал түү',en:'Gather dried dung',info:['Галд 6 аргал түү. Тийм ээ, энэ бол түлш.','Pick up 6 pieces for the fire. Yes, it is fuel.']},
  spark:{from:2,pay:4,time:62,icon:'🌠',mn:'Унасан оч барь',en:'Catch fallen sparks',info:['6 оч барь. Тэд зугтдаг!','Catch 6 sparks. They run away!']},
  lead:{from:4,pay:5,time:80,icon:'🕯️',mn:'Төөрсөн гэрлийг дагуул',en:'Lead lost lights home',info:['3 гэрлийг олоод гал руу аваачиж өг','Find 3 lights and lead them to the fire']},
  star:{from:8,pay:4,icon:'✨',mn:'Од зур',en:'Draw the stars',info:['Дүрсийг хараад, одуудыг дарааллаар нь холбо','Look at the picture, then join the stars in order']},
  watch:{from:13,pay:5,icon:'🏮',mn:'Шөнийн манаа',en:'Stand watch',info:['Галаа сүүдрүүдээс богинохон хамгаал','A short watch against the shadows']}
};
// Names for the lost lights: what they still remember, three guesses, which one is right, and what they say.
const talNames=[
  {c:'#ffd27a',l:['Би өглөө бүр хамгийн түрүүнд дуугардаг байсан. Бүх тосгон намайг хараадаг байсан.','Every morning I was the first to make a noise. The whole village cursed me.'],o:[['Нойрмог','Sleepyhead'],['Донгодой азарган тахиа','Dongodoi the rooster'],['Чимээгүй загас','The silent fish']],k:1,r:['ДОНГОДОЙ! Тийм ээ! …Одоо хэдэн цаг болж байна? Би хоцорсон уу?','DONGODOI! Yes! …What time is it? Am I late?']},
  {c:'#8fe0ff',l:['Би нэг удаа уул шиг загас барьсан. За яах вэ, толгод шиг. За, гутал шиг.','I once caught a fish as big as a mountain. All right, a hill. All right, a boot.'],o:[['Загасчин Бааз','Baaz the fisherman'],['Уулчин Бор','Bor the climber'],['Гуталчин Пүрэв','Pürev the bootmaker']],k:0,r:['БААЗ! Загасчин Бааз! Тэр загас үнэхээр том байсан шүү!','BAAZ! Baaz the fisherman! That fish really was big, you know!']},
  {c:'#ffb0d0',l:['Би хэнд ч хэлээгүй. Шөнө бүр хэн нэгнийг хөнжлөөр нь хучдаг байсан. Дараа нь гэрэл унтраадаг байсан.','I never told anyone. Every night I pulled up somebody’s blanket. Then I put out the lamp.'],o:[['Дэнлүүчин','The lamplighter'],['Хөнжилчин','The blanket maker'],['Ээж','Mother']],k:2,r:['…Ээж. Тийм. Намайг тэгж дууддаг байсан. Баярлалаа, хүү минь.','…Mother. Yes. That is what they called me. Thank you, little one.']}
];
const talShapes=[
  {n:['Бууз','A bun'],p:[[180,210],[150,160],[190,110],[270,84],[350,110],[390,160],[360,210]]},
  {n:['Гутал','A boot'],p:[[210,70],[300,70],[300,160],[390,190],[390,230],[210,230]]},
  {n:['Загас','A fish'],p:[[120,150],[200,95],[310,110],[410,80],[400,215],[310,185],[200,205]]},
  {n:['Муур','A cat'],p:[[190,220],[170,130],[190,66],[240,106],[320,106],[370,66],[390,130],[370,220]]}
];

const Steppe={hud:true,
  panel(...a){return Sea.panel(...a);},stage(...a){return Sea.stage(...a);},story(...a){return Sea.story.call(this,...a);},sky(c,a,b,g){Sea.sky.call(this,c,a,b,g);},
  enter(){
    for(const k of ['tal','glow','lamp','pair','leap','named','fires','shawl','watchTry','heronTry','talSeen','talMet','thaw'])S[k]=S[k]||0;
    const n=S.tal,a=n<1?[230,920]:n===14||n===15||n===16?[2640,960]:n===4||n===5?[470,520]:[810,1010];
    this.p={x:a[0],y:a[1],moving:false,flip:false};this.pal=[a[0]-78,a[1]+8];this.safe=[...a];this.fly=null;this.job=this.mini=null;this.fx=[];this.tick=0;this.light=100;this.hurt=0;this.noose=null;this.next=9;this.lunge=null;this.wait2=6;this.warned=false;this.cued=n>0;
    this.shades=[[640,480],[1180,760],[520,1180],[1500,1330],[2000,620],[2320,1120],[2580,480],[1960,1560]].map(([x,y],i)=>({x,y,hx:x,hy:y,a:i}));
    S.warm=Math.max(S.warm,70);this.refresh();$('menu').style.display='';this.chapter();
    if(!n&&!S.talMet)this.wait=setTimeout(()=>scene===this&&!S.tal&&!$('layer').children.length&&this.arrive(),3000);
  },
  exit(){clearTimeout(this.wait);},
  chapter(){for(const [from,ch,mn,en,a,b] of talChapters)if(S.tal===from&&S.talSeen<ch){S.talSeen=ch;Card.show(t(`6/6 · ${ch}-р бүлэг`,`6/6 · Chapter ${ch}`),t(mn,en),t(a,b));Save.now(1);}},
  arrive(){S.talMet=1;talk([
    talSay('guuba','Миний хөл цааш явахгүй байна. Тэр удаа би… эндээс зугтсан юм. Найзаа орхиод.','My legs will not go any further. That time I… ran away from here. I left a friend behind.',{mouth:'sad'}),
    talSay('hero','Зүгээр ээ. Чи намайг хаалга хүртэл авчирсан.','It is all right. You brought me to the gate.',{mouth:'smile'}),
    talSay('guuba','Дэнлүүгээ бүү унтраа. Исгэрэхийг сонсвол битгий зогс. Тэгээд… буцаж ирээрэй.','Do not let your lantern go out. If you hear a whistle, do not stand still. And… come back.'),
    talSay('hero','Энд нэг ч од алга.','There is not a single star here.',{mouth:'flat',lid:.3})],()=>toast(this.hint()));},
  cost(){return TAL_COST[S.tal]||0;},
  lit(){const l=[];if(S.tal>1)l.push(TAL_CAMP);TAL_FIRES.forEach((q,i)=>S.fires>>i&1&&l.push(q));return l;},
  target(){
    const j=this.job,p=this.p,near=l=>l.sort((a,b)=>dist(a[0],a[1],p.x,p.y)-dist(b[0],b[1],p.x,p.y))[0];
    if(j){const m=talJobs[j.k],q=near(j.items.filter(q=>!q.off).map(q=>[q.x,q.y]));return [...(q||[TAL_CAMP[0],TAL_CAMP[1]+50]),m.mn,m.en];}
    if(S.tal===2){const q=near(TAL_LOST.filter((_,i)=>!(S.named>>i&1)));return [...(q||TAL_CAMP),talStops[2][2],talStops[2][3]];}
    if(this.cost()&&S.glow<this.cost())return [TAL_BOARD[0],TAL_BOARD[1]+30,'Самбараас ажил сонгож 🕯️ цуглуул','Earn 🕯️ from the job board'];
    if(S.tal===7){const q=near(TAL_FIRES.filter((_,i)=>!(S.fires>>i&1)).map(q=>[q[0],q[1]+50]));return [...(q||TAL_CAMP),talStops[7][2],talStops[7][3]];}
    return talStops[S.tal];
  },
  goal(){
    const j=this.job,q=this.target(),need=this.cost();if(j){const m=talJobs[j.k];return m.icon+' '+t(m.mn,m.en)+` · ${j.n}/${j.need} · `+Math.ceil(j.time)+t('с','s');}
    return '🌙 '+t(q[2],q[3])+(S.tal===2?` · ${count4(S.named)}/3`:S.tal===7?` · ${count4(S.fires)}/4`:'')+(need?` · 🕯️${Math.min(S.glow,need)}/${need}`:'');
  },
  hint(){return t(...talHints[S.tal]);},
  refresh(){const g=this.goal();if($('goal').textContent!==g)$('goal').textContent=g;setAct(null);hud();},
  pop(s,x,y){this.fx.push({s,x,y,t:0});},
  pay(n){S.glow+=n;Snd.good();this.pop('+'+n+' 🕯️',this.p.x,this.p.y-105);Save.now(1);},
  step(n){if(S.tal>=n)return;S.tal=n;Save.now(1);this.refresh();this.chapter();toast($('goal').textContent);},
  reward(fish,n){gain({fish,food:30,en:30});this.pay(n);Snd.win();toast(`+${fish} 🐟 · +${n} 🕯️`);},
  leave(){S.inTal=0;World.p=null;S.px=TAL_GATE[0];S.py=TAL_GATE[1]+70;go(World);Save.now(1);},
  route(){
    const s=sheet('🌙 '+t('Шөнийн тал','The Night Steppe'),()=>layer());s.append(el('p','lead',this.goal()+'\n'+this.hint()),this.map(),el('p','lead',`🐟 ${S.fish} · 🕯️ ${S.glow} · 🏮 ${S.lamp} · 👢 ${S.pair?2:1}`),btn(t('Үргэлжлүүлэх','Continue'),'go',()=>layer()));
    if(S.tal!==15&&S.tal!==16)s.append(btn(t('Гутлын хот руу буцах','Return to Boot Town'),'alt',()=>this.leave()));layer(s);
  },
  map(){
    const v=el('canvas','duneMap');v.width=600;v.height=340;v.style.cssText='width:100%;border-radius:14px;background:#1b1a3a';const c=v.getContext('2d'),k=.2;c.drawImage(this.terrain(),120,120,TAL_W*.6,TAL_H*.6,0,0,600,340);
    for(const [e,x,y] of [['🚪',...TAL_DOOR],['🗿',...TAL_STONES],['🪶',...TAL_NEST],...(S.tal>9?[['🥟',...TAL_SHOP]]:[]),...this.lit().map(q=>['🔥',...q])])text(c,e,x*k,y*k,22,'#fff',null);const q=this.target();disc(c,q[0]*k,q[1]*k,11,11,'#ffc93c88',3);disc(c,this.p.x*k,this.p.y*k,7,7,'#ff9d3c',3);return v;
  },

  // ---------- chapter 1: alone ----------
  first(){this.cued=true;Snd.whistle(.3);talk([
    talSay('hero','…Энэ чимээ. Эмээ «цонх руу битгий яв» гэж хэлсэн.','…That sound. Grandma said not to go to the window.',{mouth:'flat',lid:.1}),
    talSay('heron','Чи өөрөө хүрээд ирэв үү.','So you came by yourself.'),
    talSay('hero','Харагдахгүй байна! Гарч ир!','I cannot see you! Come out!',{mouth:'angry'}),
    talSay('heron','Би хэнийг ч хөөдөггүй. Чи л над руу гүйгээд байна.','I chase no one. You are the one running to me.')],()=>{this.throwNoose(2.3);toast(t('🪢 Цагирагаас ГАР!','🪢 Get OUT of the ring!'));});},
  flint(){
    const s=this.panel('🔥 '+t('Хэт чулуу','The flint'),t('Заагч НОГООН дээр ирэхэд цохи. 4 удаа.','Strike when the marker is on GREEN. 4 times.')),v=this.stage(),c=v.getContext('2d'),status=el('p','lead'),q=this.mini={panel:s,u:0,n:0,h:0};q.pos=()=>.5+Math.sin(q.u*(2+q.n*.35))*.48;
    q.hit=()=>{if(q.won||q.h>.25)return;q.h=.4;if(Math.abs(q.pos()-.5)<.13){q.n++;Snd.tone(700+q.n*140,.2,'triangle',.2);status.textContent=t(...[['Оч!','A spark!'],['Утаа гарлаа…','Smoke…'],['Үлээ, үлээ!','Blow, blow!'],['АСЛАА!','IT CAUGHT!']][q.n-1]);}else{Snd.hit(.06,.2,0,2600);status.textContent=t('Хар байсан бол «удаан» гэх байсан.','Har would have said “slowly.”');}
      if(q.n>=4){q.won=true;Snd.win();setTimeout(()=>{if(!s.isConnected)return;this.mini=null;layer();S.tal=Math.max(S.tal,1);talk([
        talSay('hero','…Дулаан. Ганцаараа түлсэн анхны гал минь.','…Warm. The first fire I ever made alone.',{mouth:'smile',lid:.3}),
        talSay('lost','…Гэрэл… Тэнд гэрэл байна…','…Light… There is a light over there…'),
        talSay('hero','Хэн нэг нь байна уу? Нэр чинь хэн бэ?','Is someone there? What is your name?'),
        talSay('lost','Нэр… Санахгүй байна. Хэн ч асууж байгаагүй.','Name… I do not remember. Nobody ever asked.'),
        talSay('hero','…Тэгвэл би асуулаа.','…Then I am asking.',{mouth:'smile'})],()=>{this.pay(3);this.light=100;this.step(2);});},900);}};
    q.tick=dt=>{const T=G.t;q.h=Math.max(0,q.h-dt);if(!q.won)q.u+=dt;this.sky(c,'#0d0c22','#262247','#1d1a35');Dusk.draw(c,'hearth',280,262,1.5);if(q.n)Desert.flame(c,280,240,.25+q.n*.2,T);if(q.h>0)for(let i=0;i<8;i++)disc(c,280+Math.cos(i)*(1-q.h/.4)*70,190-Math.abs(Math.sin(i*2))*(1-q.h/.4)*70,3,3,'#ffe07c',0);
      drawCat(c,'hero',150,286,.66,{t:T,act:'sit',pose:{mouth:q.won?'smile':'flat'}});rr(c,90,24,380,20,9,'#17122b',4);rr(c,94+372*.37,28,372*.26,12,4,'#5fd6a4',0);disc(c,94+372*q.pos(),34,8,13,'#ffc93c',3);};
    s.append(v,status,btn('🪨 '+t('Цохи','Strike'),'go',q.hit));q.tick(0);
  },
  // ---------- chapter 2: the names ----------
  askName(i){
    const d=talNames[i],s=this.panel('🕯️ '+t('Нэргүй гэрэл','A light without a name'),t(...d.l)),v=this.stage(230),c=v.getContext('2d'),status=el('p','lead',t('Энэ хэн байсан бэ?','Who was this?')),q=this.mini={panel:s};
    q.pick=k=>{if(q.won)return;if(k!==d.k){Snd.bad();status.textContent=t('«…Үгүй байх аа. Гэхдээ асуусанд баярлалаа.»','“…I don’t think so. But thank you for asking.”');return;}q.won=true;Snd.win();status.textContent='«'+t(...d.r)+'»';
      setTimeout(()=>{if(!s.isConnected)return;this.mini=null;layer();if(S.named>>i&1)return;S.named|=1<<i;this.pay(2);if(S.named<7){this.refresh();toast(t('🕯️ Гэрэл чиний хажууд явна','🕯️ The light walks beside you'));return;}talk([
        talSay('lost','Биднийг энд уяатай байхад нэр минь хамгийн түрүүнд алга болсон.','While we were tied up here, our names were the first thing to go.'),
        talSay('hero','Та нар нэг эмээг харсан уу? Буурал буржгар үстэй, хормогчтой. Бууз үнэртдэг.','Have you seen a grandma? Silver curls, an apron. She smells of buns.',{mouth:'open'}),
        talSay('lost','Уургачийн бүсэнд шинэ гэрэл байгаа. Хоёр нь. Нэг нь бүх шөнөжин бусдаас «өлссөн үү?» гэж асуудаг.','There are new lights on the Lassoer’s sash. Two of them. One spends all night asking the others: “Are you hungry?”'),
        talSay('hero','…Эмээ мөн байна.','…That is her.',{mouth:'sad',lid:.2}),
        talSay('lost','Буган чулуун дээр нэгэн юүдэнтэй зогсдог. Тэр замыг мэднэ. Тэр ч бас ганцаараа ирсэн юм.','Someone in a hood stands at the deer stones and knows the way. That one came here alone, too.')],()=>this.step(3));},1500);};
    const row=el('div');d.o.forEach((o,k)=>row.append(btn(t(...o),'',()=>q.pick(k))));
    q.tick=()=>{const T=G.t;this.sky(c,'#0d0c22','#262247','#1d1a35');this.lost(c,360,140+Math.sin(T*2)*6,1.9,d.c,T,q.won);drawCat(c,'hero',170,222,.58,{t:T,act:'sit',pose:{mouth:q.won?'smile':'flat'}});};s.append(v,status,row);q.tick();
  },
  lost(c,x,y,s,col,T,glad){Forms?.halo?.(c,x,y,46*s,col,.8);disc(c,x,y,13*s,14*s,'#fffbe8',3*s);disc(c,x,y+1*s,10*s,10*s,col+'88',0);for(const q of [-4,4])if(glad)line(c,[[x+(q-2)*s,y],[x+q*s,y-2.4*s],[x+(q+2)*s,y]],-1.6*s,OUT);else disc(c,x+q*s,y-1*s,1.7*s,2.3*s,OUT,0);},
  // ---------- chapter 3: the pair ----------
  meetHood(){const met=S.hood&1;talk([
    met?talSay('hood','Чи ирж чаджээ, Ёондон. Гутал чинь нэг ширхэг хэвээрээ юу?','You made it, Yoondon. Still only one boot?'):talSay('hood','Чи намайг харж чадаж байна. Тэгвэл чи үнэхээр эрж яваа юм байна.','You can see me. Then you really are searching.'),
    talSay('hero',met?'Хотын худалдаачин! Чи энд юу хийж байгаа юм?':'Чи хэн бэ?',met?'The merchant from town! What are you doing here?':'Who are you?',{mouth:'open'}),
    talSay('hood','Хүлээж байна. Би хүлээхдээ сайн. Уургач руу очих хүн эхлээд нэг юмыг давах ёстой.','Waiting. I am good at it. Whoever goes to the Lassoer must pass one thing first.'),
    talSay('hero','Тулаан уу?','A fight?',{mouth:'angry'}),
    talSay('hood','Түүнээс дор. Хэн түрүүлж нүдээ анивчих вэ.','Worse. Who blinks first.')],()=>this.step(4));},
  stare(){
    const s=this.panel('👁️ '+t('Хэн түрүүлж анивчих вэ','Who blinks first'),t('Зовхи унахаас өмнө дар. Дэндүү олон дарвал нулимс гарна! 14 секунд.','Tap before your eyelids fall. Tap too much and your eyes water! 14 seconds.')),v=this.stage(),c=v.getContext('2d'),status=el('p','lead'),q=this.mini={panel:s,o:.75,v:0,u:0,tries:0,said:0};
    const jokes=[['Юүдэнтэй: «Сүүл чинь шатаж байна.»','Stranger: “Your tail is on fire.”'],['Юүдэнтэй: «Таны ард бууз байна.»','Stranger: “There is a bun behind you.”'],['Юүдэнтэй: «…Би нэг удаа гутлаа зүүн, баруунаар нь сольж өмссөн.»','Stranger: “…I once wore my boots on the wrong feet.”']];
    q.tap=()=>{if(q.won)return;q.v=Math.max(q.v,0)+.62;Snd.tone(500+q.o*200,.05,'sine',.06);};
    const fail=(a,b)=>{q.o=.75;q.v=0;q.u=Math.max(0,q.u-4);q.tries++;Snd.bad();status.textContent=t(a,b);};
    q.tick=dt=>{const T=G.t;if(!q.won){q.u+=dt;q.v-=dt*(1.25+q.u*.035);q.o+=q.v*dt;if(q.o<=0)fail('Анивчлаа! −4 секунд','You blinked! −4 seconds');if(q.o>=1.12)fail('Нулимс гарлаа! −4 секунд','Your eyes watered! −4 seconds');if(q.said<3&&q.u>3+q.said*4){status.textContent=t(...jokes[q.said]);q.said++;q.v-=.16;}
        if(q.u>=14){q.won=true;Snd.win();status.textContent=t('Юүдэнтэй анивчлаа!','The stranger blinked!');setTimeout(()=>{if(!s.isConnected)return;this.mini=null;layer();this.step(5);this.pairStory();},1200);}}
      this.sky(c,'#0d0c22','#2f2a58','#1d1a35');hood(c,420,286,1.35,{t:T,flip:1});const o=clamp(q.o,.02,1);for(const X of [120,240]){disc(c,X,150,50,50,'#f08a2f',6);c.save();c.beginPath();c.ellipse(X,150,42,42*o,0,0,7);c.clip();disc(c,X,150,42,42,'#fff3dc',0);disc(c,X+8,150,27,30,'#3fc06a',4);disc(c,X+8,148,17,21,'#0d0808',0);disc(c,X+16,138,6,7,'#fff',0);c.restore();c.strokeStyle=OUT;c.lineWidth=6;c.beginPath();c.ellipse(X,150,42,42*o,0,0,7);c.stroke();if(q.o>.95)disc(c,X-20,200+Math.sin(T*9)*4,5,8,'#8fe0ff',2);}
      rr(c,60,24,250,18,8,'#17122b',4);if(q.u>.2)rr(c,63,27,244*Math.min(1,q.u/14),12,5,'#ffc93c',0);text(c,Math.max(0,Math.ceil(14-q.u))+t('с','s'),334,33,18);};
    s.append(v,status,btn('👁️ '+t('Нээлттэй!','Keep them open!'),'go',q.tap));q.tick(0);
  },
  pairStory(){this.story(t('Урагдсан мөр','The torn line'),t('Юүдэнтэй юүдэнгээ хойш нь болгов. Нэг чих нь урагдсан хөгшин муур.','The stranger lowers the hood. An old cat with one torn ear.'),[
    ['Юүдэнтэй: «Домгийн хуудсыг урсан нь би. Учир нь тэр домог минь намайг ичээдэг.»','Stranger: “I tore that page out of the legend. The legend made me ashamed.”'],
    ['«Би Гуталт муур байсан. Уургачтай мөрий тавьсан. Хэнд ч хэлээгүй. Багшдаа ч хэлээгүй.»','“I was the Booted Cat. I made a bet with the Lassoer. I told no one. Not even my teacher.”'],
    ['«Багш минь тэр шөнө гутлыг минь арчих гээд хүлээсэн. Урт гартай, хар муур.»','“My teacher waited up that night to polish my boots. A black cat with long arms.”'],
    ['Ёондон юу ч хэлсэнгүй. Юүдэнтэй ч бас хэсэг чимээгүй байв.','Yoondon says nothing. For a while, neither does the stranger.'],
    ['«Урагдсан мөр нь: хэрэв түүнтэй тааралдвал, хэзээ ч бүү ГАНЦААРАА ЯВ.»','“The torn line says: if you ever meet him, never GO ALONE.”'],
    ['Тэр өвөртөөсөө нэг гутал гаргав. «Үүнийг би олсон. Гэвч надад таараагүй. Ганцаараа явдаг хүнд энэ гутал таардаггүй юм.»','The stranger takes a boot from inside the cloak. “I found this. It never fit me again. These boots do not fit anyone who walks alone.”'],
    ['Ёондон хоёр дахь гутлыг өмсөв. Яг таарлаа.','Yoondon pulls on the second boot. It fits perfectly.']],
    (c,q,T)=>{this.sky(c,'#0d0c22','#2f2a58','#1d1a35');Dusk.draw(c,'stone',80,250,1.1);Dusk.draw(c,'stone',500,256,1.2);hood(c,370,288,1.1,{t:T,flip:1});drawCat(c,'hero',180,290,.68,{t:T,act:'sit',pose:{mouth:q.i>4?'smile':q.i===3?'sad':'flat',lid:q.i===3?.4:.1}});if(q.i>=5&&q.i<6)firstBoot(c,278,200+Math.sin(T*2)*5,.9,T);if(q.i===2||q.i===3)drawCat(c,'har',280,210,.0001,{t:T});},
    t('Ганцаараа биш','Not alone'),()=>{if(S.tal>5)return;S.pair=1;S.leap=Math.max(1,S.leap);this.reward(8,3);talk([
      talSay('hood','Долоон алхаад хотын нэг захаас нөгөөд хүрдэг байсан. Жалга руу шууд гүй. Гутал үлдсэнийг нь мэднэ.','Seven steps used to take me across the town. Run straight at the ravine. The boots know the rest.'),
      talSay('hero','Би ганцаараа ирсэн. Найзууд минь хаалганы цаана үлдсэн.','I came alone. My friends stayed beyond the gate.',{mouth:'sad'}),
      talSay('hood','Тэгвэл тэдэнд замыг нь заа. Талд дөрвөн хуучин голомт бий. Дөрвүүлээ асвал хаалганаас харагдана.','Then show them the way. There are four old hearths on the steppe. With all four burning, they can be seen from the gate.'),
      talSay('hero','Дөрөв…','Four…',{mouth:'flat',lid:.3})],()=>{this.step(6);toast('👢👢 '+t('Хос гутал: жалга давж үсэрнэ','The pair of boots: leap over ravines'));});});},
  strengthen(){if(S.tal!==6||S.glow<6)return;S.glow-=6;S.lamp=Math.max(1,S.lamp);Snd.win();this.light=100;talk([
    talSay('lost','Бид дэнлүүнд чинь багтана. Донгодой жаахан шахна.','We all fit inside your lantern. Dongodoi pushes a little.'),
    talSay('hero','Одоо хол харагдаж байна!','I can see so much further now!',{mouth:'grin'})],()=>{this.step(7);toast('🏮 '+t('Дэнлүү 1: илүү тод, удаан асна','Lantern 1: brighter, burns longer'));});},

  // ---------- chapter 4: four fires ----------
  light4(i){[()=>this.windFire(),()=>this.stack(),()=>this.stars(-1),()=>this.drum()][i]();},
  fireDone(i,lines){this.mini=null;layer();if(S.fires>>i&1)return;S.glow-=3;S.fires|=1<<i;this.light=100;Snd.win();gain({food:12,en:12});Save.now(1);const n=count4(S.fires);
    talk([...lines,talSay('hero',...[['Нэг.','One.'],['Хоёр.','Two.'],['Гурав.','Three.'],['…Дөрөв. Дөрөв хүрээд боллоо.','…Four. Four is enough.']][n-1],{mouth:n>3?'smile':'flat',lid:.3})],()=>{n>3?this.step(8):this.refresh();});},
  windFire(){
    const s=this.panel('💨 '+t('Салхины голомт','The windy hearth'),t('Салхи үлээх талд ЗОГСОЖ галаа халхал.','STAND on the side the wind comes from and shield the fire.')),v=this.stage(),c=v.getContext('2d'),status=el('p','lead'),row=el('div','duneMemo'),q=this.mini={panel:s,side:-1,w:-1,nx:3,f:.3};q.go=d=>q.side=d;row.append(btn('◀','',()=>q.go(-1)),btn('▶','',()=>q.go(1)));
    q.tick=dt=>{const T=G.t;if(!q.won){const m=move();if(m.x)q.side=Math.sign(m.x);q.nx-=dt;if(q.nx<=0){q.w*=-1;q.nx=1.5+Math.random()*1.7;Snd.hit(.4,.14,0,700);}const cover=q.side===q.w;q.f=clamp(q.f+(cover?.082:-.17)*dt,.05,1);if(q.f>=1){q.won=true;Snd.win();setTimeout(()=>s.isConnected&&this.fireDone(0,[talSay('camel','…Сигнал… сигнал ирлээ! Би чиний галыг харж байна! Шууд дамжуулалт эхэллээ!','…Signal… I have a signal! I can see your fire! We are live!'),talSay('hero','Тэмээ! Чиний дууг сонсох ямар сайхан юм бэ.','Temee! It is so good to hear you.',{mouth:'grin'})]),900);}}
      this.sky(c,'#0d0c22','#2f2a58','#1d1a35');const soon=q.nx<.55;for(let i=0;i<12;i++){const u=(T*1.3+i*.17)%1,x=q.w<0?u*560:560-u*560;line(c,[[x,60+i*17],[x+q.w*-40,60+i*17]],-3,'#b8c4e855');}Dusk.draw(c,'hearth',280,262,1.4);Desert.flame(c,280+(q.side===q.w?0:-q.w*10),240,.25+q.f*1.1,T);drawCat(c,'hero',280+q.side*110,288,.7,{t:T,flip:q.side<0,pose:{lx:-50,ly:-90,rx:50,ry:-90,mouth:'angry',brow:.3}});
      text(c,q.w<0?'💨➡':'⬅💨',280,70,34);if(soon)text(c,t('Салхи эргэх гэж байна!','The wind is turning!'),280,106,19,'#ffc93c');rr(c,140,18,280,18,8,'#17122b',4);rr(c,143,21,274*q.f,12,5,'#ff9d3c',0);status.textContent=q.side===q.w?'🔥':t('Нөгөө талд!','Other side!');};
    s.append(v,status,row);q.tick(0);
  },
  stack(){
    const s=this.panel('🐂 '+t('Аргалын цамхаг','The tower of dung'),t('Аргалыг яг дээр нь тавь. 6 давхар.','Drop each piece right on top. 6 layers.')),v=this.stage(),c=v.getContext('2d'),status=el('p','lead'),q=this.mini={panel:s,u:0,l:[0],f:0};q.x=()=>Math.sin(q.u*(1.7+q.l.length*.17))*150;
    q.drop=()=>{if(q.won||q.wait>0)return;const x=q.x(),e=x-q.l[q.l.length-1];q.wait=.3;if(Math.abs(e)<40){q.l.push(x);Snd.hit(.1,.2,0,500);status.textContent=Math.abs(e)<10?t('Төгс!','Perfect!'):`${q.l.length-1}/6`;}else{q.f++;Snd.bad();if(q.l.length>2)q.l.pop();status.textContent=t('Хулганууд: «Энэ бол урлаг биш, түлш!»','Mice: “This is fuel, not art!”');}
      if(q.l.length>6){q.won=true;Snd.win();setTimeout(()=>s.isConnected&&this.fireDone(1,[talSay('mice','Гал харагдаж байна! Бид тогоогоо авлаа! Гууба хамгийн түрүүнд гүйлээ!','We can see the fire! We have packed the pot! Guuba ran off first!'),talSay('hero','Гууба…? Тэр айж байсан шүү дээ.','Guuba…? But Guuba was so afraid.',{mouth:'open'}),talSay('mice','Айсаар гүйж байна.','Guuba is running afraid.')]),900);}};
    q.tick=dt=>{const T=G.t;q.wait=Math.max(0,(q.wait||0)-dt);if(!q.won)q.u+=dt;this.sky(c,'#0d0c22','#2f2a58','#1d1a35');Dusk.draw(c,'hearth',280,276,1.3);const cake=(x,y)=>{disc(c,x,y,40,13,'#5b4636',5);disc(c,x-6,y-4,24,5,'#86694e',0);};q.l.forEach((x,i)=>cake(280+x,250-i*22));if(!q.won)cake(280+q.x(),76);else Desert.flame(c,280+q.l[6],118,1.1,T);drawCat(c,'hero',70,290,.56,{t:T,act:'sit',pose:{mouth:'flat'}});};
    s.append(v,status,btn('⤓ '+t('Тавь','Drop'),'go',q.drop));q.tick(0);
  },
  // Look at the picture in the stars, then join them from memory. job -1 is the hearth.
  stars(job){
    const d=job<0?talShapes[3]:pick(talShapes.slice(0,3)),s=this.panel('✨ '+t('Од зурах','Drawing the stars'),t('Дүрсийг тогтоо. Дараа нь одуудыг ДАРААЛЛААР нь дар. Анивчиж байгаагаас эхэл.','Remember the picture. Then tap the stars IN ORDER, starting with the blinking one.')),v=this.stage(),c=v.getContext('2d'),status=el('p','lead'),q=this.mini={panel:s,d,n:0,show:4.2,miss:0,bad:0};
    q.extra=[[90,80],[470,90],[460,240],[90,240],[280,150]].filter(e=>d.p.every(p=>dist(...e,...p)>52)).slice(0,3);
    q.tap=i=>{if(q.won||q.show>0)return;if(i===q.n){q.n++;Snd.tone([523,587,659,784,880,988,1047,1175][i],.4,'sine',.16);if(q.n>=d.p.length){q.won=true;Snd.win();status.textContent='✨ '+t(...d.n)+'!';setTimeout(()=>{if(!s.isConnected)return;if(job<0)return this.fireDone(2,[talSay('ibex','Хррр… Аа. Муур од. 900 жил харсангүй. Би явж байна. Алхаж байгаад унтчихвал сэрээгээрэй.','Hrrr… Ah. The Cat star. I have not seen it in 900 years. I am coming. Wake me if I doze off on the way.'),talSay('seal','Би ч бас! Энэ удаа юм авахгүй, АВЧРАХ гэж байна!','Me too! And this time I am BRINGING something, not taking it!')]);this.mini=null;layer();this.pay(4);this.refresh();},1100);}}else{q.miss++;q.bad=.4;Snd.bad();if(q.miss%3===0){q.show=2;q.n=0;}status.textContent=t('Биш. Дахин бод.','Not that one. Think again.');}};
    v.onpointerdown=e=>{const r=v.getBoundingClientRect(),x=(e.clientX-r.left)*v.width/r.width,y=(e.clientY-r.top)*v.height/r.height,l=[...d.p,...q.extra].map((p,i)=>[dist(...p,x,y),i]).sort((a,b)=>a[0]-b[0])[0];if(l[0]<44)q.tap(l[1]);};
    q.tick=dt=>{const T=G.t;q.show=Math.max(0,q.show-dt);q.bad=Math.max(0,q.bad-dt);this.sky(c,'#0a0a20','#262250','#1d1a35');const P=d.p,seg=(a,b,col)=>line(c,[P[a],P[b]],-4,col);if(q.show>0)for(let i=0;i<P.length;i++)seg(i,(i+1)%P.length,`rgba(255,226,140,${Math.min(1,q.show)})`);for(let i=1;i<q.n;i++)seg(i-1,i,'#ffe07c');if(q.won)seg(P.length-1,0,'#ffe07c');
      [...P,...q.extra].forEach((p,i)=>{const on=i<q.n,next=i===0&&!q.n&&q.show<=0;disc(c,...p,on?11:8+(next?Math.sin(T*8)*4:0),on?11:8+(next?Math.sin(T*8)*4:0),on?'#ffe07c':q.bad>0?'#ff9a90':'#dfe6ff',3);});drawCat(c,'hero',60,296,.4,{t:T,act:'sit',pose:{mouth:q.won?'grin':'flat'}});if(q.show>0)text(c,Math.ceil(q.show)+'',520,34,24,'#ffe07c');};
    s.append(v,status);q.tick(0);
  },
  // Tsog's far-away drum: hear the call and send it back.
  drum(){
    const s=this.panel('🥁 '+t('Алсын бөмбөр','The far-away drum'),t('Цогийн дохиог сонсоод давт.','Listen to Tsog’s signal, then answer it.')),v=this.stage(),c=v.getContext('2d'),status=el('p','lead'),row=el('div','duneMemo'),q=this.mini={panel:s,r:0,seq:[],i:-1,u:.8,a:0,hit:[0,0]};
    const deal=()=>{q.seq=Array.from({length:3+q.r},()=>Math.random()*2|0);if(q.seq.every(k=>k===q.seq[0]))q.seq[1]^=1;q.i=0;q.a=0;q.u=.7;q.play=true;},snd=k=>{q.hit[k]=.3;k?Snd.tone(330,.12,'triangle',.22):Snd.hit(.3,.4,0,160);};deal();
    q.beat=k=>{if(q.won||q.play||q.wait>0)return;snd(k);if(k===q.seq[q.a]){q.a++;if(q.a>=q.seq.length){q.r++;Snd.good();if(q.r>=3){q.won=true;status.textContent=t('Бөмбөр хариуллаа!','The drum answers!');setTimeout(()=>s.isConnected&&this.fireDone(3,[talSay('tsog','СОНСЛОО. Би бөмбөрөө үүрээд явж байна. Хүнд юм. Гоё.','HEARD YOU. I am on my way with the drum on my back. It is heavy. Lovely.'),talSay('hero','Чи буцах замыг минь сахина гэсэн биз дээ?','I thought you were going to keep watch over my way back?'),talSay('tsog','Зам чинь надтай хамт явна.','Your way back is coming with me.')]),1000);}else{status.textContent=`${q.r}/3`;q.wait=.7;}}}else{Snd.bad();status.textContent=t('Цог: «Юу гэнэ ээ? Дахиад!»','Tsog: “What was that? Again!”');q.wait=.8;q.again=1;}};
    row.append(btn('🥁 '+t('ДУН','DOON'),'',()=>q.beat(0)),btn('🪵 '+t('ТАК','TAK'),'alt',()=>q.beat(1)));
    q.tick=dt=>{const T=G.t;q.hit=q.hit.map(h=>Math.max(0,h-dt));if(q.wait>0){q.wait-=dt;if(q.wait<=0){if(q.again){q.again=0;q.i=0;q.a=0;q.u=.4;q.play=true;}else deal();}}else if(q.play){q.u-=dt;if(q.u<=0){if(q.i<q.seq.length){snd(q.seq[q.i++]);q.u=.52;}else{q.play=false;q.a=0;status.textContent=t('Одоо чи!','Your turn!');}}}
      this.sky(c,'#0d0c22','#3a2a50','#1d1a35');blob(c,'M380 262 L470 130 L496 130 L560 220 L560 262Z','#241a38',0);Forms?.halo?.(c,483,130,60,'#ff8a3c',.6);drawCat(c,'tsog',430,284,.5,{t:T,flip:1,pose:{ly:q.play&&(q.hit[0]||q.hit[1])?-104:-70,mouth:'open'}});Dusk.draw(c,'hearth',210,270,1.1);if(q.won)Desert.flame(c,210,254,1,T);drawCat(c,'hero',100,288,.6,{t:T,pose:{mouth:q.play?'flat':'open'}});
      q.seq.forEach((k,i)=>{const on=q.play?i<q.i:i<q.a;disc(c,280-(q.seq.length-1)*24+i*48,60,on?17:9,on?17:9,on?(k?'#ffc93c':'#e2483d'):'#4a4470',4);});if(q.hit[0]||q.hit[1])text(c,q.hit[0]?t('ДУН!','DOON!'):t('ТАК!','TAK!'),280,120,28,'#ffe07c');};
    s.append(v,status,row);q.tick(0);
  },

  // ---------- chapter 5: everyone ----------
  crowd(c,T,o={}){const n=S.tal,f=(x,y,s,d)=>({x,y,s,d});return [
    f(780,846,.5,q=>ibex(c,q.x,q.y,.78,{t:T,mode:Math.sin(T*.3)>.6?'peek':'sleep'})),f(1040,850,.5,q=>seal(c,q.x,q.y,.62,{t:T,flip:1})),f(570,990,.5,q=>camel(c,q.x,q.y,.62,{t:T,talk:Math.sin(T*.5)>0,mic:1})),
    f(1010,960,.5,q=>drawCat(c,'tsog',q.x,q.y,.56,{t:T,flip:1,act:'sit',pose:{mouth:'smile'}})),f(1190,800,.5,q=>wrestler(c,q.x,q.y,.82,{t:T,k:2,mode:'rest',cold:1,flip:1})),f(700,850,.5,q=>wrestler(c,q.x,q.y,.52,{t:T,k:0})),
    f(960,820,.5,q=>hood(c,q.x,q.y,.62,{t:T,flip:1})),f(1090,1100,.5,q=>toad(c,q.x,q.y,.55,{t:T,flip:1}))].map(q=>[q.y,()=>q.d(q)]);},
  arrival(){this.story(t('Бүгд ирлээ','Everyone came'),t('Дөрвөн гал. Тэгээд талын захаас тав дахь, зургаа дахь гэрэл…','Four fires. And then, from the edge of the steppe, a fifth light, a sixth…'),[
    ['Гууба хамгийн түрүүнд гүйж ирэв. Чичирсээр. «Би айж байна! Айж байна! Гэхдээ би ЭНД байна!»','Guuba arrives first, shaking all over. “I am scared! I am scared! But I am HERE!”'],
    ['Тэмээ, Цог, Дөл, Хүрмэн. Далайн хав цас шүүрдэж, Янгир багш нойрондоо алхаж байв.','Temee, Tsog, Döl, Khürmen. The seal slides along, and Master Ibex is sleepwalking.'],
    ['Мэлхий ноён ч ирэв. «Би зүгээр л хажуугаар өнгөрч явна.»','Even the Toad Lord came. “I was only passing by.”'],
    ['Ёондон: «Гэдэс чинь өөр юм хэлээд байна.» Мэлхий ноён: «…Ква.»','Yoondon: “Your stomach says otherwise.” The Toad Lord: “…Croak.”'],
    ['Юүдэнтэй галаас хол зогсож байлаа. Гууба удаан харав. «…Чи амьд байсан юм уу.»','The stranger stands far from the fire. Guuba stares for a long time. “…You are alive.”'],
    ['Юүдэнтэй: «Чи тэр шөнө намайг орхисон биш. Би чамайг явуулсан.» Гууба уйлж, инээж, бас найтаав.','Stranger: “You did not leave me that night. I sent you away.” Guuba cries, laughs, and sneezes.'],
    ['Хулганууд: «За! Гал байна. Хүн байна. Дутуу юм ганцхан: МУХЛАГ!»','Mice: “Right! There is a fire. There are people. Only one thing is missing: A SHOP!”']],
    (c,q,T)=>{this.sky(c,'#0d0c22','#3a2f5c','#1d1a35');Forms?.halo?.(c,280,220,200,'#ff9d3c',.7);if(q.i>0){camel(c,70,276,.62,{t:T,talk:q.i===1,mic:1});wrestler(c,486,268,.72,{t:T,k:2,mode:'rest',cold:1,flip:1});drawCat(c,'tsog',410,280,.5,{t:T,flip:1,pose:{mouth:'open'}});seal(c,540,292,.5,{t:T,flip:1});ibex(c,140,270,.62,{t:T,mode:'sleep'});}if(q.i===2||q.i===3)toad(c,340,286,.6,{t:T,flip:1});if(q.i>3)hood(c,356,282,.66,{t:T,flip:1});Dusk.draw(c,'hearth',280,284,1);Desert.flame(c,280,268,.8,T);drawCat(c,'hero',196,292,.58,{t:T,pose:{mouth:q.i>4?'smile':'open'}});if(S.guuba)drawCat(c,'guuba',240,296,.46,{t:T,flip:q.i<4,pose:{mouth:q.i===5?'open':'smile'}});if(q.i===6)for(let k=0;k<3;k++)mouse(c,250+k*34,292,.7,{t:T+k,k,hat:1});},
    t('Мухлаг барья!','Let us build it!'),()=>{if(S.tal!==8)return;this.reward(10,2);this.step(9);});},
  // Pinch the buns. There is no wrong way to do it, only crooked ones.
  buns(){
    const s=this.panel('🥟 '+t('Бууз чимхэх','Pinching buns'),t('Тойрог дүүртэл чимх. Муруй байсан ч болно. 3 бууз.','Pinch all the way round. Crooked is fine. 3 buns.')),v=this.stage(),c=v.getContext('2d'),status=el('p','lead'),q=this.mini={panel:s,b:[],n:0,u:0};
    q.pinch=()=>{if(q.won||q.wait>0)return;q.b.push(.8+Math.sin(q.u*5)*.3);Snd.tone(420+q.b.length*36,.08,'sine',.12);if(q.b.length>=10){q.n++;Snd.good();q.wait=.9;status.textContent=t(...[['Хулганууд: «Энэ… бууз мөн үү?»','Mice: “Is that… a bun?”'],['Мэлхий ноён: «Гоё. Яг миний нүүр шиг.»','Toad Lord: “Beautiful. Just like my face.”'],['Ёондон: «Дэлхийн хамгийн муруй бууз.»','Yoondon: “The most crooked bun in the world.”']][q.n-1]);if(q.n>=3){q.won=true;setTimeout(()=>{if(!s.isConnected||S.tal!==9)return;this.mini=null;layer();S.glow-=8;this.step(10);this.openShop();},1500);}}};
    q.tick=dt=>{const T=G.t;q.u+=dt;if(q.wait>0){q.wait-=dt;if(q.wait<=0&&!q.won)q.b=[];}this.sky(c,'#2a1f45','#6b4460','#3a2a40');disc(c,280,170,130,96,'#f3e2c4',6);disc(c,280,170,46,30,'#c9785a',0);const k=q.b.length;for(let i=0;i<10;i++){const a=i*.6283-1.57,on=i<k,r=on?q.b[i]:1.25;disc(c,280+Math.cos(a)*66*r,170+Math.sin(a)*46*r,on?17:7,on?15:6,on?'#fff6e4':'#d8c4a0',on?4:2);}if(k>9)disc(c,280,166,20,14,'#fff6e4',4);for(let i=0;i<q.n;i++)bz(c,440+i*44,276,.9);drawCat(c,'hero',90,292,.62,{t:T,pose:{rx:60,ry:-70-Math.abs(Math.sin(q.u*5))*8,mouth:'smile'}});for(let i=0;i<2;i++)mouse(c,486+i*40,120,.7,{t:T+i,k:i,hat:1,flip:1});};
    s.append(v,status,btn('🤏 '+t('Чимх','Pinch'),'go',q.pinch));q.tick(0);
  },
  openShop(){this.story(t('Сүүлчийн салбар','The last branch'),t('«ХАР МУУР МУХЛАГ». Энд юу ч зарахгүй.','“BLACK CAT BUNS.” Nothing is for sale here.'),[
    ['Самбар дээр бичжээ: «Үнэ: өлссөн байх».','The sign says: “Price: be hungry.”'],
    ['Төөрсөн гэрлүүд нэг нэгээрээ дугаарлав. Донгодой хамгийн түрүүнд. Мэдээж.','The lost lights line up one by one. Dongodoi is first. Of course.'],
    ['Хулганууд нэг боодол гаргаж ирэв. «Эмээ үүнийг дуусгаж амжаагүй. Бид дуусгасан. Жаахан муруй.»','The mice bring out a parcel. “Grandma never finished this. We finished it. It is a bit crooked.”'],
    ['Улаан ороолт. Нэг захад нь эмээгийн оёдол, нөгөөд нь мянган жижигхэн хулганы оёдол.','A red scarf. At one end are Grandma’s stitches, and at the other a thousand tiny mouse stitches.'],
    ['Хулганууд: «Энэ бэлэг. Зарах юм биш.»','Mice: “It is a gift. It is not for sale.”'],
    [S.spoon?'Далайн хав эмээгийн халбагыг аяганы хажууд тавив. «212 дахь нь. Эцэст нь.»':'Далайн хав аяганы хажууд цэвэрхэн халбага тавив.',S.spoon?'The seal lays Grandma’s spoon beside the bowl. “Number 212. At last.”':'The seal lays a clean spoon beside the bowl.'],
    ['Лангууны голд нэг аяга. Дүүрэн.','In the middle of the counter stands one bowl. It is full.']],
    (c,q,T)=>{this.sky(c,'#14122e','#4a3560','#241f3f');Dusk.draw(c,'shop',280,266,1.05);for(let i=0;i<4;i++)this.lost(c,420+i*36,250+Math.sin(T*2+i)*5,.7,['#ffd27a','#8fe0ff','#ffb0d0','#c9b8ff'][i],T+i,q.i>0);drawCat(c,'hero',120,292,.6,{t:T,pose:{mouth:q.i>2?'smile':'open',lid:q.i===3?.3:0}});for(let k=0;k<3;k++)mouse(c,190+k*36,294,.62,{t:T+k,k,hat:1});if(q.i>1&&q.i<5)blob(c,`M150 214 Q190 ${196+Math.sin(T*2)*5} 236 212 Q240 226 228 236 Q190 220 154 234Z`,'#d8344e',4);if(q.i>4){disc(c,286,196,22,6,'#7fb4d8',4);bz(c,286,194,.55);}},
    t('Баярлалаа','Thank you'),()=>{if(S.tal!==10)return;S.shawl=1;this.reward(15,5);S.food=S.en=S.warm=100;this.step(11);toast('🧣 '+t('Эмээгийн ороолт: дэнлүү удаан асна','Grandma’s scarf: your lantern lasts longer'));});},
  // ---------- chapter 6: the quiet night ----------
  quiet(){const w=S.wish||0,wish=[
    ['Гууба: «Чи тэр шөнө юу хүссэн юм?» Ёондон: «…Одоо хүсэж байна. Бүгд гэртээ хариасай.»','Guuba: “What did you wish for that night?” Yoondon: “…I am wishing it now. That everyone gets home.”'],
    ['Гууба: «Чи цөлд «маргааш» гэж хүссэн.» Ёондон: «Маргааш ирдэг юм билээ. Хүлээж байсан хүн нь үргэлж ирдэггүй ч гэсэн.»','Guuba: “In the desert you wished for tomorrow.” Yoondon: “Tomorrow does come. Even if the one you waited for doesn’t.”'],
    ['Гууба: «Чи цөлд эмээгийн муруй бууз хүссэн.» Ёондон гартаа буузаа харав. «…Биеллээ. Муруй нь.»','Guuba: “In the desert you wished for Grandma’s crooked bun.” Yoondon looks at the bun in his paw. “…It came true. The crooked part.”'],
    ['Гууба: «Чи цөлд дөрвүүлээ хамт байхыг хүссэн.» Ёондон дөрвөн галаа заав. «Нэг. Хоёр. Гурав. Дөрөв.»','Guuba: “In the desert you wished for the four of us to be together.” Yoondon points at the four fires. “One. Two. Three. Four.”']][w]||null;
    this.story(t('Нам гүм шөнө','A quiet night'),t('Маргааш Уургач руу. Гэхдээ энэ шөнө гал байна.','Tomorrow, the Lassoer. But tonight there is a fire.'),[
    ['Тэмээ микрофоноо унтраав. Анх удаа.','Temee switches off the microphone. For the first time ever.'],
    ['Мэлхий ноён: «Би хэзээ ч хэнтэй ч хоол хуваалцаж байгаагүй юм. Хэцүү юм билээ. …Дахиад нэг хуваалцах уу?»','Toad Lord: “I never shared a meal with anyone before. It is hard. …Shall we share another?”'],
    wish,
    ['Юүдэнтэй: «Багш минь надад ууртай байсан уу?» Ёондон: «Тэр чиний гутлыг арван жил арчсан.»','Stranger: “Was my teacher angry with me?” Yoondon: “He polished your boot for ten years.”'],
    ['Юүдэнтэй юүдэнгээ доош татав. Мөр нь чичирч байлаа.','The stranger pulls the hood down low. Those shoulders are shaking.'],
    ['Гууба: «Хар байсан бол одоо юу гэх байсан бол?» Бүгд нэг дуугаар: «ЦААДАХ БУУЗАА ӨГӨӨЧ.»','Guuba: “What would Har say now?” Everyone, together: “PASS ME THAT BUN.”'],
    ['Инээд тал даяар явлаа. Тэгээд… исгэрэх чимээ.','Laughter rolls across the steppe. And then… a whistle.']],
    (c,q,T)=>{this.sky(c,'#0d0c22','#3a2f5c','#1d1a35');Forms?.halo?.(c,280,220,230,'#ff9d3c',.75);camel(c,64,276,.58,{t:T,mic:0});toad(c,486,282,.62,{t:T,flip:1});drawCat(c,'tsog',420,274,.48,{t:T,flip:1,act:'sit',pose:{mouth:'smile'}});ibex(c,146,266,.58,{t:T,mode:'sleep'});if(q.i>2)hood(c,350,276,.62,{t:T,flip:1});Dusk.draw(c,'hearth',280,288,1);Desert.flame(c,280,272,.85,T);drawCat(c,'hero',196,294,.56,{t:T,act:'sit',pose:{mouth:q.i===5?'grin':q.i===6?'flat':'smile',lid:.2}});if(S.guuba)drawCat(c,'guuba',240,298,.44,{t:T,act:q.i===6?undefined:'sit',pose:{mouth:q.i===5?'open':'smile'}});if(q.i===6&&!q.w){q.w=1;Snd.whistle(.3);}},
    t('Босоорой!','On your feet!'),()=>{if(S.tal!==11)return;gain({food:60,en:100,hp:100});this.step(12);});},
  // ---------- chapters 7-9 ----------
  startWatch(){talk([
    talSay('heron','Олон гэрэл байна. Удаан болоогүй юм байна.','So many lights. It has been a while.'),
    talSay('hood','Сүүдрүүдээ явуулж байна. Галыг унтраах гэж.','He is sending his shadows. To put out the fire.'),
    talSay('hero','Би дэнлүүгээ барина. Та нар зүгийг нь хэлж өг!','I will hold the lantern. You call out where they come from!',{mouth:'angry'}),
    talSay('tsog','Дөрвөн зүг, дөрвөн нүд. ЭХЭЛЦГЭЭЕ.','Four directions, four pairs of eyes. HERE WE GO.')],()=>go(Watch,0));},
  climb(){talk([
    talSay('guuba','Би өмнө нь эндээс буцсан. Энэ удаа чиний хажууд зогсоно.','Last time I turned back here. This time I will stand beside you.',{mouth:'flat'}),
    talSay('heron','Чи тэдний гэрлийг авах гэж ирсэн үү?','Have you come to take their lights?'),
    talSay('hero','Би тэднийг авах гэж ирээгүй. Уяаг нь тайлах гэж ирсэн.','I have not come to take them. I came to untie them.',{mouth:'angry'}),
    talSay('heron','900 жил хэн ч тэгж хэлээгүй.','In 900 years nobody has said that.'),
    talSay('heron','Гэхдээ бүс минь надаас өөрөө салдаггүй юм. Огтолж чадах уу?','But the sash does not come off by itself. Can you cut it?'),
    talSay('hero','Надад Од сэлэм бий. Бас… олон найз.','I have the Star Sword. And… a lot of friends.',{mouth:'smirk'})],()=>{this.step(14);go(Lassoer);});},

  // ---------- jobs ----------
  board(){
    const s=sheet('📋 '+t('Галын дэргэдэх самбар','The board by the fire'),()=>layer()),need=this.cost();s.classList.add('groveTrial');s.append(el('p','lead',`🕯️ ${S.glow}`+(need?' · '+t(talStops[S.tal][2],talStops[S.tal][3])+`: 🕯️ ${need}`:'')));
    for(const k in talJobs){const j=talJobs[k],on=S.tal>=j.from,b=btn(on?`${j.icon} ${t(j.mn,j.en)} · +${j.pay} 🕯️\n${t(...j.info)}`:'🔒 '+t(j.mn,j.en),on?'':'alt',()=>this.start(k));b.classList.add('duneJob');b.disabled=!on;s.append(b);}
    if(S.tal>7)for(const [k,i,a,b_,c,d] of [['lamp','🏮','Дэнлүү','Lantern','Илүү хол гэрэлтэж, удаан асна','Shines further, burns longer'],['leap','👢','Гутлын алхаа','Boot stride','Илүү хурдан алхана','Walk faster']])if(S[k]<3){const n=S[k]>1?12:8,b=btn(`${i} ${t(a,b_)} ${S[k]+1} · ${t(c,d)} · ${n} 🕯️`,'go',()=>{if(S.glow<n)return;S.glow-=n;S[k]++;Save.now(1);Snd.win();this.board();});b.disabled=S.glow<n;b.classList.add('duneJob');s.append(b);}
    layer(s);
  },
  start(k){
    layer();if(k==='star')return this.stars(1);if(k==='watch')return go(Watch,1);
    const j=this.job={k,n:0,time:talJobs[k].time,items:[],tail:[]},p=this.p,need=k==='lead'?3:6,x1=S.pair?2700:1560,free=(x,y)=>!this.hits(x,y,34)&&Math.abs(x-ravine(y))>110&&dist(x,y,p.x,p.y)>190;j.need=need;
    for(let i=0;i<4000&&j.items.length<need+(k==='dung'?2:0);i++){const r=k==='dung'?620:760,x=clamp(TAL_CAMP[0]+(Math.random()*2-1)*r,160,x1),y=clamp(TAL_CAMP[1]+(Math.random()*2-1)*560,200,1560);if(free(x,y)&&!j.items.some(q=>dist(q.x,q.y,x,y)<110))j.items.push({x,y,i:j.items.length});}
    this.refresh();toast(talJobs[k].icon+' '+t(...talJobs[k].info));
  },
  stop(ok,msg){const j=this.job;this.job=null;if(ok)this.pay(talJobs[j.k].pay);else{Snd.bad();toast(msg);}this.refresh();},
  jobTick(dt){
    const j=this.job;if(!j)return;const p=this.p;j.time-=dt;if(j.time<=0)return this.stop(0,t('Амжсангүй. Самбараас дахин оролдоорой.','Too late. Try again from the board.'));
    for(const q of j.items){if(q.off)continue;const d=dist(q.x,q.y,p.x,p.y);if(j.k==='spark'&&d<150&&d>1&&!(q.tired>1.6)){q.tired=(q.tired||0)+dt;const a=Math.atan2(q.y-p.y,q.x-p.x)+Math.sin(G.t*3+q.i)*.6,x=clamp(q.x+Math.cos(a)*165*dt,130,TAL_W-130),y=clamp(q.y+Math.sin(a)*150*dt,170,TAL_H-120);if(!this.hits(x,y,20)&&Math.abs(x-ravine(y))>90){q.x=x;q.y=y;}}else if(d>200)q.tired=0;
      if(this.fly||d>58)continue;q.off=1;Snd.tone(620+j.n*90,.2,'triangle',.18);if(j.k==='lead'){j.tail.push([q.x,q.y]);this.pop('🕯️',q.x,q.y-60);continue;}j.n++;this.pop(talJobs[j.k].icon+' +1',q.x,q.y-60);if(j.n>=j.need)return this.stop(1);}
    if(j.k==='lead'){let a=[p.x,p.y];j.tail.forEach((q,i)=>{const d=dist(q[0],q[1],a[0],a[1]),k=d>46?Math.min(1,dt*4.5)*(d-46)/d:0;q[0]+=(a[0]-q[0])*k;q[1]+=(a[1]-q[1])*k;a=q;});if(j.tail.length&&dist(p.x,p.y,...TAL_CAMP)<130){j.n+=j.tail.length;j.tail=[];Snd.good();if(j.n>=j.need)return this.stop(1);}}
  },

  // ---------- every frame ----------
  hits(x,y,pad=20){
    const l=duskProps.map(([k,a,b])=>[a,b,DUSK_SOLID[k]]);l.push([TAL_CAMP[0],TAL_CAMP[1],40],[TAL_NEST[0],TAL_NEST[1]-10,120],[TAL_DOOR[0]-60,TAL_DOOR[1]-60,50],[TAL_BOARD[0],TAL_BOARD[1]-20,34]);if(S.tal>9)l.push([TAL_SHOP[0],TAL_SHOP[1]-26,100]);TAL_FIRES.forEach(q=>l.push([q[0],q[1]-6,34]));
    for(const [a,b,r] of l){const dx=x-a,dy=(y-b)*1.5,d=Math.hypot(dx,dy);if(d<r+pad)return [dx/(d||1),dy/(d||1)/1.5,r+pad-d];}return null;
  },
  reach(){return [185,235,285,335][S.lamp]*(.55+.45*this.light/100);},
  throwNoose(d=1.55){this.noose={x:this.p.x,y:this.p.y,u:0,d};Snd.whistle(.22);},
  dim(n,s){this.light=Math.max(0,this.light-n);this.hurt=.5;S.hp=Math.max(12,S.hp-3);Snd.hit(.2,.35,0,260);Snd.meow(.8);this.pop(s||`-${n} 🏮`,this.p.x,this.p.y-105);hud();},
  body(dt){
    const p=this.p,calm=S.tal>14,home=this.lit().some(([x,y])=>dist(x,y,p.x,p.y)<230);this.home=home;
    if(p.moving){S.food=Math.max(0,S.food-.2*dt);S.en=Math.max(0,S.en-.15*dt);}S.warm=Math.max(S.warm,60);
    this.light=clamp(this.light+(home||calm?40:-[1.5,1.1,.8,.55][S.lamp]*(S.shawl?.6:1)*(S.tal<2?.5:1))*dt,0,100);
    if(this.light<=0){const q=this.lit().sort((a,b)=>dist(...a,p.x,p.y)-dist(...b,p.x,p.y))[0]||[230,870];p.x=q[0];p.y=q[1]+90;this.light=60;this.noose=this.lunge=this.fly=null;this.pal=[p.x-78,p.y+8];S.hp=Math.max(12,S.hp-6);Snd.bad();toast(t('🌑 Дэнлүү унтарлаа. Төөрсөн гэрлүүд чамайг гал руу хөтөлж ирэв.','🌑 Your lantern went out. The lost lights led you back to a fire.'));}
    // The Lassoer's nooses, and one bold shadow at a time.
    const danger=!calm&&!home&&!this.fly&&this.cued;if(danger)this.next-=dt;if(danger&&this.next<=0&&!this.noose){this.next=9+Math.random()*5;this.throwNoose();}
    if(this.noose){const q=this.noose;q.u+=dt/q.d;if(q.u>=1){this.noose=null;if(!calm&&!this.fly&&dist(q.x,(q.y),p.x,p.y+(p.y-q.y)*.5)<66){this.dim(22,t('🪢 Уургад орлоо! −22','🪢 Caught in the noose! −22'));p.x+=(q.x-p.x)*.5;}else{Snd.tone(720,.12,'sine',.1);this.pop(t('Мултарлаа!','Got away!'),p.x,p.y-100);}}}
    this.shades.forEach((q,i)=>{if(this.lunge?.q===q)return;const d=dist(q.x,q.y,p.x,p.y),R=this.reach()*1.04;let x=q.hx+Math.cos(G.t*.23+q.a)*170,y=q.hy+Math.sin(G.t*.31+q.a*2)*110;if(d<430&&!home){const a=Math.atan2(q.y-p.y,q.x-p.x)+.25;x=p.x+Math.cos(a)*R;y=p.y+Math.sin(a)*R;}const k=1-Math.exp(-dt*1.3);q.x+=(x-q.x)*k;q.y+=(y-q.y)*k;for(const [a,b] of this.lit()){const e=dist(a,b,q.x,q.y);if(e<270&&e>0){q.x+=(q.x-a)/e*(270-e);q.y+=(q.y-b)/e*(270-e);}}});
    if(this.lunge){const l=this.lunge,q=l.q;l.u+=dt;if(l.u>.75){if(!l.to){const a=Math.atan2(p.y-q.y,p.x-q.x);l.to=[Math.cos(a),Math.sin(a)];Snd.hit(.2,.2,0,700);}q.x+=l.to[0]*560*dt;q.y+=l.to[1]*560*dt;if(!l.done&&!this.fly&&dist(q.x,q.y,p.x,p.y)<44){l.done=1;this.dim(14);}if(l.u>1.7)this.lunge=null;}if(home)this.lunge=null;}
    else if(danger&&(this.wait2-=dt)<=0){const q=this.shades.find(q=>dist(q.x,q.y,p.x,p.y)<this.reach()*1.4);this.wait2=q?5+Math.random()*3:1;if(q&&!this.noose)this.lunge={q,u:0};}
    this.tick+=dt;if(this.tick<.35)return;this.tick=0;hud();const g=this.goal();if($('goal').textContent!==g)$('goal').textContent=g;
    const low=Math.min(S.food,S.en);if(low<25&&!this.warned){this.warned=true;toast(S.food<25?t('🍖 Өлсөж байна! Гал дээрээ очиж ид','🍖 Hungry! Eat at your fire'):t('⚡ Ядарлаа! Галын дэргэд амар','⚡ Worn out! Rest by a fire'));}if(low>40)this.warned=false;
  },
  update(dt){
    if($('layer').children.length){setAct(null);if(this.mini?.panel.isConnected)this.mini.tick?.(dt);return;}
    this.mini=null;const p=this.p,m=move();for(const f of this.fx)f.t+=dt;this.fx=this.fx.filter(f=>f.t<1.3);this.hurt=Math.max(0,this.hurt-dt);
    if(this.fly){const f=this.fly;f.u+=dt/f.d;const u=Math.min(1,f.u);p.x=lerp(f.a[0],f.b[0],u);p.y=lerp(f.a[1],f.b[1],u);p.moving=false;if(f.u>=1){this.fly=null;Snd.hit(.1,.2,0,500);}}
    else{
      const sp=(S.en<8?130:215)*(1+.09*Math.max(0,S.leap-1)),ox=p.x;p.x=clamp(p.x+m.x*sp*dt,60,TAL_W-60);p.y=clamp(p.y+m.y*sp*.88*dt,140,TAL_H-50);p.moving=!!(m.x||m.y);if(m.x)p.flip=m.x<0;const h=this.hits(p.x,p.y);if(h){p.x+=h[0]*(h[2]+.5);p.y+=h[1]*(h[2]+.5);}
      const mid=ravine(p.y),d=p.x-mid;if(Math.abs(d)<RAVINE+18){const west=ox<mid;if(S.pair&&(west?m.x>.1:m.x<-.1)){const y=clamp(p.y,170,TAL_H-80);this.fly={a:[p.x,p.y],b:[ravine(y)+(west?1:-1)*(RAVINE+46),y],u:0,d:.75};p.flip=!west;Snd.tone(300,.5,'sine',.14,0,500);this.pop('👢👢',p.x,p.y-90);setAct(null);}else{p.x=mid+(west?-1:1)*(RAVINE+19);if(!S.pair&&!(this.told>G.t)){this.told=G.t+6;toast(t('🕳️ Гүн жалга. Нэг гутлаар давахгүй.','🕳️ A deep ravine. One boot will not carry you over.'));}}}
    }
    {const x=p.x+(p.flip?80:-80),y=p.y+9,k=1-Math.exp(-dt*(this.fly?7:3.4));this.pal[0]+=(x-this.pal[0])*k;this.pal[1]+=(y-this.pal[1])*k;}
    this.body(dt);if(depleted())return;this.jobTick(dt);if(scene!==this||$('layer').children.length||this.fly)return;
    if(!this.cued&&p.x>470)return this.first();
    if(S.tal===0&&dist(p.x,p.y,...TAL_CAMP)<190)return this.step(1);
    const a=this.near();a?setAct(a[0],a[1]):setAct(null);
  },
  near(){
    const p=this.p,o=[],n=S.tal,c=this.cost(),add=(x,y,r,l,f,w=0)=>{const d=dist(p.x,p.y,x,y);if(d<r)o.push([l,f,d/r+w]);};if(this.job)return null;const C=[TAL_CAMP[0],TAL_CAMP[1]+60],B=[TAL_SHOP[0],TAL_SHOP[1]+60],H_=[TAL_STONES[0],TAL_STONES[1]+80],N=[TAL_NEST[0],TAL_NEST[1]+80],paid=S.glow>=c;
    if(n===1)add(...C,130,t('🔥 Асаах','🔥 Light it'),()=>this.flint(),-1);
    if(n===2)TAL_LOST.forEach(([x,y],i)=>{if(!(S.named>>i&1))add(x,y,110,t('🕯️ Нэрийг нь асуух','🕯️ Ask its name'),()=>this.askName(i),-1);});
    if(n===3)add(...H_,130,t('Ярих','Talk'),()=>this.meetHood(),-1);if(n===4)add(...H_,130,t('👁️ Ширтэх','👁️ Stare'),()=>this.stare(),-1);if(n===5)add(...H_,130,t('Сонсох','Listen'),()=>this.pairStory(),-1);
    if(n===6&&paid)add(...C,130,t('🏮 Чангалах','🏮 Strengthen')+` · 🕯️${c}`,()=>this.strengthen(),-1);
    if(n===7&&paid)TAL_FIRES.forEach(([x,y],i)=>{if(!(S.fires>>i&1))add(x,y+50,115,t('🔥 Асаах','🔥 Light it')+` · 🕯️${c}`,()=>this.light4(i),-1);});
    if(n===8)add(...C,140,t('Харах','Look'),()=>this.arrival(),-1);if(n===9&&paid)add(...B,130,t('🥟 Барих','🥟 Build')+` · 🕯️${c}`,()=>this.buns(),-1);if(n===10)add(...B,130,t('🥟 Нээх','🥟 Open'),()=>this.openShop(),-1);
    if(n===11)add(...C,140,t('🔥 Суух','🔥 Sit'),()=>this.quiet(),-1);if(n===12)add(...C,140,t('🏮 Галаа хамгаалах','🏮 Guard the fire'),()=>S.watchTry?go(Watch,0):this.startWatch(),-1);
    if(n===13)add(...N,150,t('🪶 Дуудах','🪶 Call out'),()=>this.climb(),-1);if(n===14)add(...N,150,t('⚔️ Тулгарах','⚔️ Face him'),()=>go(Lassoer),-1);if(n===15)add(...N,170,t('🪢 Тайлах','🪢 Untie'),()=>go(Untying),-1);
    if(n===16)add(TAL_DOOR[0]+20,TAL_DOOR[1]+50,150,t('🏠 Гэртээ харих','🏠 Go home'),()=>go(Thaw),-1);
    if(n>1&&n!==15&&n!==16)add(TAL_BOARD[0],TAL_BOARD[1]+30,90,t('📋 Самбар','📋 Job board'),()=>this.board());
    if(n>1&&(S.food<75||S.en<75))for(const [x,y] of this.lit())add(x,y+50,150,t('🥟 Идэж амрах','🥟 Eat and rest'),()=>{gain({food:Math.max(0,85-S.food),en:Math.max(0,85-S.en)});Snd.good();this.pop('🥟',p.x,p.y-100);Save.now(1);},.5);
    if(n>8&&n!==15&&n!==16)add(960,860,110,t('Юүдэнтэйтэй ярих','Talk to the stranger'),()=>talk([n>=TAL_END?talSay('hood','Би одоо худалдаачин биш. Гутал арчдаг муур болсон. Нэг ширхэг нь үнэгүй.','I am no merchant now. I polish boots. The first one is free.'):pick([talSay('hood','Уургач уурладаггүй. Тийм болохоор түүнд уурлах нь утгагүй.','The Lassoer is never angry. So there is no use being angry at him.'),talSay('hood','Бүсэнд нь чиний есөн амь бас уяатай байсан. Чи анзаараагүй байх.','Your nine lives were tied to that sash as well. You may not have noticed.')])]),.4);
    return o.sort((a,b)=>a[2]-b[2])[0];
  },

  // ---------- picture ----------
  terrain(){
    if(this.land)return this.land;const k=.6,art=el0((TAL_W+400)*k,(TAL_H+400)*k),c=art.getContext('2d');c.scale(k,k);const g=c.createLinearGradient(0,0,TAL_W,TAL_H);g.addColorStop(0,'#4c5688');g.addColorStop(.5,'#5b5a8c');g.addColorStop(1,'#4a4a7a');c.fillStyle=g;c.fillRect(0,0,TAL_W+400,TAL_H+400);c.translate(200,200);
    let seed=6007;const rand=()=>((seed=seed*16807%2147483647)/2147483647);c.lineCap=c.lineJoin='round';
    for(let i=0;i<90;i++){const x=rand()*TAL_W,y=rand()*TAL_H,r=80+rand()*190,q=c.createRadialGradient(x,y,4,x,y,r);q.addColorStop(0,['#6f78ab66','#3a3c6c66','#7a6a9c55'][i%3]);q.addColorStop(1,'#00000000');c.fillStyle=q;c.fillRect(x-r,y-r,r*2,r*2);}
    c.strokeStyle='#8a83ae';c.lineWidth=64;c.globalAlpha=.4;for(const p of [[[60,930],[900,960]],[[900,960],[620,700],[420,480]],[[900,960],[1290,520],[1440,330]],[[900,960],[1180,1540]],[[900,960],[1690,1000],[2200,980],[2740,920]],[[2200,980],[2150,1440]],[[2200,980],[2240,540]]]){c.beginPath();p.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.stroke();}c.globalAlpha=1;
    // Wind-combed grass, silver at the tips.
    for(let i=0;i<2300;i++){const x=rand()*TAL_W,y=rand()*TAL_H,h=9+rand()*17,b=4+rand()*9;c.strokeStyle=['#343762','#7f8ac0','#a3acd8','#57609a'][i%4];c.lineWidth=2+rand()*1.6;for(let j=-1;j<2;j++){c.beginPath();c.moveTo(x+j*4,y);c.quadraticCurveTo(x+j*4+b*.3,y-h*.6,x+j*4+b,y-h+Math.abs(j)*4);c.stroke();}}
    for(let i=0;i<150;i++){const x=rand()*TAL_W,y=rand()*TAL_H,r=4+rand()*9;disc(c,x,y+2,r,r*.6,'#2b2c55aa',0);disc(c,x,y,r,r*.6,['#8b8fb8','#a4a2c4','#6f73a2'][i%3],0);}
    const rav=w=>{const d=new Path2D();for(let y=-200;y<=TAL_H+200;y+=20)d.lineTo(ravine(y)-w-Math.sin(y*.06)*8,y);for(let y=TAL_H+200;y>=-200;y-=20)d.lineTo(ravine(y)+w+Math.sin(y*.05)*8,y);d.closePath();return d;};for(const [w,col] of [[RAVINE+16,'#2d2c56'],[RAVINE+6,'#8d87b4'],[RAVINE,'#3a3868'],[RAVINE-18,'#211f45'],[RAVINE-36,'#100f28']]){c.fillStyle=col;c.fill(rav(w));}
    for(const [x,y,r] of [[...TAL_CAMP,220],...TAL_FIRES.map(q=>[...q,130]),[TAL_NEST[0],TAL_NEST[1]+40,250],[TAL_STONES[0],TAL_STONES[1]+20,220]]){disc(c,x,y+30,r,r*.5,'#6f6a94',0);disc(c,x,y+26,r*.88,r*.42,'#827ba4',0);}return this.land=art;
  },
  cover:{tree:[60,130],crag:[60,100],stone:[30,100],shop:[116,170],nest:[130,260],ovoo:[50,90]},
  prop(c,key,x,y,s=1){c.save();const q=this.cover[key],p=this.p;if(q&&p.y<y&&p.y>y-q[1]&&Math.abs(p.x-x)<q[0])c.globalAlpha*=.42;Dusk.draw(c,key,x,y,s);c.restore();},
  // Everything outside a circle of light is dark. The circles are cut out of one small dark picture.
  darkness(c,x0,y0,vw,vh,lights,T){
    const k=.25,w=Math.ceil(vw*k)+2,h=Math.ceil(vh*k)+2,v=this.veil||(this.veil=el0(8,8));if(v.width!==w||v.height!==h){v.width=w;v.height=h;}const g=v.getContext('2d');g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.clearRect(0,0,w,h);g.fillStyle='rgba(9,8,30,.8)';g.fillRect(0,0,w,h);g.globalCompositeOperation='destination-out';
    for(const [x,y,r] of lights){const X=(x-x0)*k,Y=(y-y0)*k,R=r*k;if(X<-R||Y<-R||X>w+R||Y>h+R)continue;const q=g.createRadialGradient(X,Y,R*.2,X,Y,R);q.addColorStop(0,'rgba(0,0,0,1)');q.addColorStop(.6,'rgba(0,0,0,.8)');q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(X-R,Y-R,R*2,R*2);}
    c.imageSmoothingEnabled=true;c.drawImage(v,x0,y0,w/k,h/k);
  },
  draw(){
    const c=cx,p=this.p,T=G.t,z=clamp(Math.min(W/490,H/760),.58,1.45),posing=PhotoMode.active(),n=S.tal,j=this.job,dawn=n>15,calm=n>14;
    c.fillStyle='#3f4273';c.fillRect(0,0,W,H);c.save();if(posing)PhotoMode.frame(c,W/2,H*.55-51*z);c.translate(W/2,H*.55);c.scale(z,z);c.translate(-p.x,-p.y);
    const land=this.terrain(),lw=TAL_W+400,lh=TAL_H+400,x0=p.x-W/(2*z),x1=p.x+W/(2*z),y0=p.y-H*.55/z,y1=y0+H/z,vw=x1-x0,vh=y1-y0,tiles=f=>{for(let a=Math.floor((x0+200)/lw);a<=Math.floor((x1+200)/lw);a++)for(let b=Math.floor((y0+200)/lh);b<=Math.floor((y1+200)/lh);b++)f(a,b);};
    if(!window.meshGame?.ground(c,x0,y0,vw,vh,tile=>tiles((a,b)=>tile('dusk'+a+','+b,land,a*lw-200,b*lh-200,lw,lh,a%2,b%2))))tiles((a,b)=>{c.save();c.translate((a+(a%2?1:0))*lw-200,(b+(b%2?1:0))*lh-200);c.scale(a%2?-1:1,b%2?-1:1);c.drawImage(land,0,0,lw,lh);c.restore();});
    const vis=(x,y,w=170,h=300)=>x>x0-w&&x<x1+w&&y>y0-40&&y<y1+h,L=[],put=(y,f)=>L.push([y,f]),at=(k,x,y,s=1,w=170,h=300)=>vis(x,y,w,h)&&put(y,()=>this.prop(c,k,x,y,s)),lit=this.lit();
    for(const [k,x,y] of duskProps)at(k,x,y);at('nest',TAL_NEST[0],TAL_NEST[1]+20,1,230,460);at('board',TAL_BOARD[0],TAL_BOARD[1]-20);if(n>9)at('shop',...TAL_SHOP);
    if(vis(...TAL_DOOR,170,300))put(TAL_DOOR[1]-40,()=>{c.save();if(n>15)Forms?.halo?.(c,TAL_DOOR[0]-60,TAL_DOOR[1]-120,130,'#ffe0a0',.9);Embers.draw(c,'gate',TAL_DOOR[0]-60,TAL_DOOR[1]-40,.9);c.restore();});
    [TAL_CAMP,...TAL_FIRES].forEach((q,i)=>{if(!vis(...q))return;at('hearth',...q);if(lit.includes(q))put(q[1]+1,()=>{Desert.flame(c,q[0],q[1]-8,.8,T+i);});});
    if(n===2||n===1)TAL_LOST.forEach(([x,y],i)=>{if(!(S.named>>i&1)&&vis(x,y))put(y,()=>this.lost(c,x+Math.sin(T*.7+i)*16,y-34+Math.sin(T*1.9+i)*8,1.2,talNames[i].c,T));});
    if(n<9&&vis(TAL_STONES[0],TAL_STONES[1]))put(TAL_STONES[1]+34,()=>hood(c,TAL_STONES[0],TAL_STONES[1]+34,.72,{t:T,flip:p.x<TAL_STONES[0]}));
    if(n>8&&vis(...TAL_CAMP,500,500)){for(const [y,f] of this.crowd(c,T))put(y,f);if(n>9)for(let k=0;k<3;k++)put(TAL_SHOP[1]+12,()=>mouse(c,TAL_SHOP[0]-66+k*64,TAL_SHOP[1]+12+k%2*6,.6,{t:T+k,k,hat:k===1}));}
    if(n>9&&vis(...TAL_SHOP))put(TAL_SHOP[1]+1,()=>text(c,t('Хар муур мухлаг','Black Cat Buns'),TAL_SHOP[0],TAL_SHOP[1]-172,17,'#fff6d7'));
    if((n===13||n===14||n===15)&&vis(...TAL_NEST,300,500))put(TAL_NEST[1]+40,()=>heron(c,TAL_NEST[0]+20,TAL_NEST[1]+40,.95,{t:T,flip:p.x<TAL_NEST[0],n:n===15?9:9}));
    if(n>=TAL_END&&vis(...TAL_NEST,300,500))put(TAL_NEST[1]+40,()=>{heron(c,TAL_NEST[0]+20,TAL_NEST[1]+40,.95,{t:T,flip:1,n:0});});
    if(!calm)this.shades.forEach((q,i)=>{if(vis(q.x,q.y))put(q.y,()=>this.shade(c,q.x,q.y,.8,T+i,this.lunge?.q===q&&this.lunge.u<.75?1:0,p.x<q.x));});
    if(j)j.items.forEach(q=>{if(q.off||!vis(q.x,q.y))return;put(q.y,()=>{if(j.k==='dung'){disc(c,q.x,q.y,24,11,'#5b4636',4);disc(c,q.x-4,q.y-4,14,5,'#86694e',0);}else if(j.k==='spark'){Forms?.halo?.(c,q.x,q.y-20,44,'#ffe07c',.9);disc(c,q.x,q.y-20+Math.sin(T*6+q.i)*5,7,7,'#fffbe8',3);}else this.lost(c,q.x,q.y-26+Math.sin(T*2+q.i)*6,1,'#c9b8ff',T);});});
    j?.tail.forEach((q,i)=>put(q[1],()=>this.lost(c,q[0],q[1]-26+Math.sin(T*3+i)*5,1,'#c9b8ff',T,1)));
    const h=this.fly?Math.sin(Math.min(1,this.fly.u)*Math.PI)*130:0;
    if(!posing){
      if(n>12&&n<17&&S.guuba)put(this.pal[1],()=>drawCat(c,'guuba',this.pal[0],this.pal[1]-h*.8,.39,{t:T,flip:p.flip,act:p.moving&&!this.fly?'walk':undefined,m:T*13,amt:1,pose:{mouth:calm?'smile':'flat'}}));
      put(p.y,()=>{c.save();c.translate(p.x,p.y-h);if(this.fly)c.rotate(this.fly.u*6.28*(p.flip?-1:1));if(this.hurt>0&&(T*18|0)%2)c.globalAlpha=.5;drawCat(c,'hero',0,0,.53,{t:T,act:this.fly?'duck':p.moving?'walk':'sit',flip:p.flip,m:T*12,noShadow:!!this.fly});c.restore();if(!this.fly){const X=p.x+(p.flip?-44:44),Y=p.y-46+Math.sin(T*2.4)*3;Dusk.draw(c,'lamp',X,Y,.62);}});
      for(let i=0;i<3;i++)if(S.named>>i&1&&n<9){const a=T*.8+i*2.09,x=p.x+Math.cos(a)*74,y=p.y+Math.sin(a)*30;put(y,()=>this.lost(c,x,y-60-h,.62,talNames[i].c,T,1));}
    }else put(p.y,()=>PhotoMode.group(c,p.x,p.y,.53,T));
    if(this.noose){const q=this.noose,u=q.u;c.save();c.strokeStyle='#17122b';c.lineWidth=11;c.beginPath();c.ellipse(q.x,q.y,66+(1-u)*46,(66+(1-u)*46)*.6,0,0,7);c.stroke();c.strokeStyle=(T*(6+u*10)|0)%2?'#ffffff':'#7fe9ff';c.lineWidth=6;c.stroke();c.fillStyle=`rgba(127,233,255,${.12+u*.25})`;c.fill();c.restore();put(q.y-70,()=>line(c,[[q.x,q.y-40],[q.x+30,q.y-900]],-4,'#d6f8ff88'));}
    const [x,y]=this.target(),d=dist(x,y,p.x,p.y);if(!posing){disc(c,x,y+8,52,24,'#ffe25a40',0);c.strokeStyle='#ffb52e';c.lineWidth=4;c.beginPath();c.ellipse(x,y+8,52,24,0,0,7);c.stroke();}
    L.sort((a,b)=>a[0]-b[0]);for(const q of L)q[1]();
    if(!dawn){const R=this.reach()+Math.sin(T*7)*3,l=[[p.x,p.y-40-h*.5,R],...lit.map(q=>[q[0],q[1]-20,330+Math.sin(T*5+q[0])*8]),...(n<3?TAL_LOST.filter((_,i)=>!(S.named>>i&1)).map(q=>[q[0],q[1]-30,110]):[]),...(j?.items.filter(q=>!q.off&&j.k!=='dung').map(q=>[q.x,q.y-20,80])||[]),...(n>12?[[TAL_NEST[0],TAL_NEST[1]-60,calm?520:230]]:[])];if(posing)l[0][2]=420;this.darkness(c,x0,y0,vw,vh,l,T);
      c.globalCompositeOperation='lighter';for(const [X,Y,r] of l.slice(0,1+lit.length)){const q=c.createRadialGradient(X,Y,4,X,Y,r*.9);q.addColorStop(0,'rgba(255,170,80,.26)');q.addColorStop(1,'rgba(255,120,40,0)');c.fillStyle=q;c.fillRect(X-r,Y-r,r*2,r*2);}c.globalCompositeOperation='source-over';}
    else{c.globalCompositeOperation='soft-light';const g=c.createLinearGradient(x0,y0,x1,y1);g.addColorStop(0,'#ffd9a0');g.addColorStop(1,'#ffb0c0');c.globalAlpha=.75;c.fillStyle=g;c.fillRect(x0,y0,vw,vh);c.globalAlpha=1;c.globalCompositeOperation='source-over';}
    // Eyes in the dark.
    if(!calm)this.shades.forEach((q,i)=>{if(!vis(q.x,q.y)||dist(q.x,q.y,p.x,p.y)<this.reach()*.7)return;const red=this.lunge?.q===q,k=(T+i)%4<.14?.15:1;for(const e of [-7,8])disc(c,q.x+e,q.y-61,red?5:3.6,(red?6:4.6)*k,red?'#ff6a5a':'#9fe8ff',0);if(red&&this.lunge.u<.75)text(c,'❗',q.x,q.y-104,26);});
    for(const f of this.fx){c.globalAlpha=Math.min(1,(1.3-f.t)*2);text(c,f.s,f.x,f.y-f.t*38,23,'#ffffff');}c.globalAlpha=1;
    for(let i=0;i<26;i++){const X=x0+((i*271+T*(12+i%5*5)-x0)%vw+vw)%vw,Y=y0+((i*157+T*(8+i%4*5)-y0)%vh+vh)%vh;c.globalAlpha=.3+.4*Math.sin(T*1.6+i)**2;disc(c,X,Y,1.8,1.8,dawn?'#fff0c0':'#b8c4ff',0);}c.globalAlpha=1;c.restore();
    if(posing)return;if($('layer').children.length)return;const top=H*.55-142*z,bw=112;if(!calm){rr(c,W/2-bw/2,top-4,bw,13,6,'#17122b',3);if(this.light>4)rr(c,W/2-bw/2+2,top-2,(bw-4)*this.light/100,9,4,this.light<30?'#ff6d63':'#ffc93c',0);text(c,'🏮',W/2-bw/2-12,top+3,18);if(this.light<30)text(c,t('Гал руу буц!','Back to a fire!'),W/2,top-22,18,'#ffb0a0');}
    if(d>84&&!this.fly){const a=Math.atan2(y-p.y,x-p.x),r=Math.min(d*z,W*.34,H*.23,147),X=W/2+Math.cos(a)*r,Y=H*.55+Math.sin(a)*r;c.save();c.translate(X,Y);c.rotate(a);blob(c,'M18 0 L-12 -13 L-6 0 L-12 13Z','#ffd358',4);c.restore();text(c,Math.ceil(d/10)+' м',X,Y+29,15);}drawJoy();
  },
  shade(c,x,y,s,T,red,flip){c.save();c.translate(x,y);c.scale(s*(flip?-1:1),s);c.transform(1,0,Math.sin(T*1.7)*.07,1+Math.sin(T*2.1)*.03,0,0);Dusk.draw(c,'shade',0,0,1);if(red){c.globalAlpha=.8;disc(c,8,-76,5,6,'#ff6a5a',0);disc(c,-8,-76,5,6,'#ff6a5a',0);}c.restore();}
};

const TAL_GATE=[1790,1430];
function talGate(c,x,y,T){c.save();c.translate(x,y);disc(c,0,2,60,14,'#1a173366',0);if(talDone())Forms?.halo?.(c,0,-60,110,'#ffe0a0',.7);Embers.draw(c,'gate',0,0,.74);for(let i=0;i<6;i++){const u=(T*.3+i/6)%1;c.globalAlpha=(1-u)*.9;disc(c,Math.sin(i*9+T)*24,-20-u*92,2.6,2.6,talDone()?'#ffe07c':'#b8c4ff',0);}c.globalAlpha=1;text(c,t('Шөнийн тал','The Night Steppe'),0,-160,20,'#dfe0ff');c.restore();}

// ---------- painted versions ----------
const duskPaint={
  hearth(c){for(let i=0;i<9;i++){const a=i*.698;disc(c,Math.cos(a)*38,-6+Math.sin(a)*17,13,10,i%2?'#8b86a8':'#6f6a90',4);}disc(c,0,-6,26,11,'#2a2440',0);line(c,[[-18,0],[14,-14]],8,'#6b4630');line(c,[[18,0],[-14,-14]],8,'#8a5a3a');},
  stone(c){blob(c,'M-24 4 L-20 -112 Q-4 -132 18 -118 L26 4Z','#8a86a6',6);for(const y of [-92,-66,-40])blob(c,`M-12 ${y} Q0 ${y-12} 14 ${y-4} L20 ${y-14} M14 ${y-4} L18 ${y+6}Z`,'#5b5680',3);disc(c,0,-106,7,7,'#c9c4de',3);},
  tree(c){line(c,[[0,2],[-4,-50],[8,-96],[-2,-132]],15,'#5b4a5e');for(const p of [[[-2,-56],[-34,-86],[-44,-118]],[[6,-84],[38,-104],[52,-134]],[[2,-112],[-22,-138]]])line(c,p,7,'#5b4a5e');for(const [x,y,k] of [[-42,-110,'#7fb4ff'],[46,-122,'#ffc93c'],[-18,-128,'#e2583d']])blob(c,`M${x} ${y} l9 2 l-2 30 l-9 -4Z`,k,2);},
  ovoo(c){blob(c,'M-62 4 Q-40 -60 0 -72 Q42 -58 64 4Z','#77739a',6);for(let i=0;i<9;i++)disc(c,-42+i%5*21,-10-(i/5|0)*24,12,8,i%2?'#9a95b8':'#635f88',3);line(c,[[0,-66],[0,-128]],6,'#8a5a3a');blob(c,'M0 -124 L42 -112 L2 -92Z','#4f8fe0',4);},
  crag(c){blob(c,'M-62 4 L-54 -46 L-26 -92 L4 -70 L24 -104 L52 -40 L62 4Z','#5f5c88',6);blob(c,'M-48 -40 L-26 -82 L-8 -62 L-20 -30Z','#8d89b2',0);},
  post(c){line(c,[[0,2],[0,-116]],10,'#6b4a4a');disc(c,0,-120,9,9,'#c9b48c',4);for(let i=0;i<3;i++)disc(c,0,-40-i*22,12,5,'#8f1530',3);line(c,[[8,-84],[34,-60],[30,-30]],3,'#d6f8ff');},
  nest(c){blob(c,'M-130 6 L-104 -90 L-60 -150 L-20 -190 L44 -186 L90 -120 L132 6Z','#4f4c78',7);blob(c,'M-90 -80 L-52 -138 L-24 -100 L-60 -40Z','#77739f',0);disc(c,10,-196,96,30,'#4b3a4a',6);for(let i=0;i<12;i++)line(c,[[-76+i*15,-190],[-60+i*13,-216-i%3*14]],6,i%2?'#e4dcc6':'#6b5560');},
  shop(c){rr(c,-92,-78,184,82,8,'#8a5a4a',6);blob(c,'M-108 -78 L-88 -132 L88 -132 L108 -78Z','#4f458a',6);for(let i=0;i<3;i++)blob(c,`M${-72+i*60} -78 L${-62+i*60} -130 L${-38+i*60} -130 L${-42+i*60} -78Z`,'#ffe9b8',0);rr(c,-72,-60,144,34,4,'#ffdc87',4);for(const q of [-1,1])disc(c,q*66,4,22,22,'#6b4630',6);},
  lamp(c){line(c,[[0,-34],[0,-24]],4,'#6b4630');rr(c,-13,-24,26,32,5,'#ffdf8a',4);blob(c,'M-17 -22 L0 -36 L17 -22Z','#b8713a',4);disc(c,0,-8,6,9,'#ff9d3c',0);},
  shade(c){blob(c,'M0 -100 Q-34 -92 -30 -58 Q-42 -20 -36 2 Q-22 -10 -12 2 Q0 -10 12 2 Q24 -10 36 2 Q42 -24 28 -58 Q34 -92 0 -100Z','#1a1636',4);blob(c,'M4 -84 Q22 -84 46 -62 Q24 -62 6 -66Z','#cfc8dc',3);disc(c,-8,-76,4,5,'#9fe8ff',0);disc(c,8,-76,4,5,'#9fe8ff',0);},
  board(c){emberPaint.board(c);}
};
const Dusk={draw(c,k,x,y,s=1){c.save();c.translate(x,y);c.scale(s,s);if(!window.Gloam?.draw(c,k))duskPaint[k]?.(c);c.restore();}};
FACES.lost=port(g=>{disc(g,60,64,52,52,'#ffd27a55',0);disc(g,60,64,34,36,'#fffbe8',5);disc(g,50,60,4,6,OUT,0);disc(g,70,60,4,6,OUT,0);});
Object.assign(LOOK,{zul:{s:'#6f6a80',b:'#a9a3b8',l:'#f3eef6',ear:'#e8a0aa',eye:'#ffc62e',big:1,bw:21,top:-76,hip:-28,hs:1.08,arm:.82,nose:'#e58797',tabby:1}});CATS.zul=CATS.guuba;
