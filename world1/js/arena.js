// World 5/6: Галт уулын арена, the Volcano Arena. The map, the heat, the jobs and all nine chapters. The fights and the run are in bout.js.
// S.vol: checkpoint 0-23. S.spark: sparks earned. S.plate: fire armor level. S.hold: wrestling grip level. S.vent: vents opened (bits). S.boutTry: lost bouts. S.gone: Har gave his light away.
const VOL_W=3000,VOL_H=1700,VOL_END=23;
const FIRE_ARENA=[1900,560],FIRE_DOOR=[1900,790],FIRE_GYM=[2520,660],FIRE_FORGE=[2560,1330],FIRE_SHOP=[1720,1260],FIRE_BOARD=[1990,1330],FIRE_HILL=[2760,330];
const volStops=[
  [640,1250,'Лаавын голд хүр','Reach the river of lava'],
  [1440,1250,'Чулуун дээгүүр голыг гатал','Cross the river on the stones'],
  [...FIRE_DOOR,'Аренагийн хаалганд бүртгүүл','Sign up at the arena gate'],
  [2520,720,'Хуучин өрсөлдөгчийг ол','Find the old rival'],
  [2520,720,'Цогтой тэнцвэрийн дасгал хий','Train your balance with Tsog'],
  [2560,1400,'Галын хуяг давт','Forge the fire armor'],
  [1720,1320,'Мухлагийн зуухыг хала','Heat the bun oven'],
  [2520,720,'Цогийн том чулууг өргө','Lift Tsog’s great stone'],
  [1720,1320,'Мухлагаа нээ','Open the bun shop'],
  [...FIRE_DOOR,'1-р давааны барилдаанд гар','Wrestle in round 1'],
  [2730,1010,'Халуун рашаанд амар','Rest at the hot spring'],
  [...FIRE_DOOR,'2-р давааны барилдаанд гар','Wrestle in round 2'],
  [2250,330,'Гууба дээр оч','Go to Guuba'],
  [0,0,'Уулын гурван амсрыг нээ','Open the mountain’s three vents'],
  [...FIRE_DOOR,'Хагас шигшээд Цогтой барилд','Wrestle Tsog in the semi-final'],
  [2520,720,'Цогтой ярь','Talk to Tsog'],
  [2760,390,'Толгой дээр Хартай суу','Sit on the hill with Har'],
  [1720,1320,'Мухлагт унтаж амар','Sleep at the bun shop'],
  [...FIRE_DOOR,'Финалд гар','Enter the final'],
  [...FIRE_DOOR,'Нурж буй аренагаас гар!','Get out of the falling arena!'],
  [...FIRE_DOOR,'…','…'],
  [1720,1320,'Мухлаг руу буц','Go back to the shop'],
  [...FIRE_DOOR,'Нээгдсэн хаалган дээр оч','Go to the open gate'],
  [...FIRE_BOARD,'Самбараас ажил сонго','Pick a job from the board']
];
const volHints=[
  ['Зүүн тийш, улаан гэрэл рүү яв.','Go east, toward the red glow.'],
  ['Улайсан чулуу удахгүй живнэ. Уур буцалсан чулуу чамайг цааш шиднэ!','A stone that turns red is about to sink. The steaming ones throw you across!'],
  ['Арена бол хойд талын том дугуй барилга.','The arena is the great round building to the north.'],
  ['Аренагаас зүүн тийш бөмбөр дуугарч байна.','A drum is beating east of the arena.'],
  ['Цог бөмбөрийнхөө дэргэд хүлээж байна.','Tsog is waiting by the drum.'],
  ['Дархны газар зүүн өмнө. Самбараас ✨ цуглуулаарай.','The forge is to the southeast. Earn ✨ from the board.'],
  ['Мухлаг голын зүүн эрэгт. Самбараас ✨ цуглуулаарай.','The shop is on the east bank. Earn ✨ from the board.'],
  ['Том чулуу Цогийн бөмбөрийн дэргэд. Самбараас ✨ цуглуулаарай.','The great stone is by Tsog’s drum. Earn ✨ from the board.'],
  ['Зуух халуун. Бүгд мухлаг дээр байна.','The oven is hot. Everyone is at the shop.'],
  ['Тэр татах талын ЭСРЭГ тийш нал.','Lean AGAINST the way he pulls.'],
  ['Рашаан зүүн талд ууршиж байна.','The hot spring is steaming in the east.'],
  ['Оч хуурамч дайралт хийдэг. Хуурамчид нь бүү хөдөл!','Och bluffs. When it is a bluff, stay still!'],
  ['Гууба хойд хаданд газар чагнаж байна.','Guuba is listening to the ground by the north rocks.'],
  ['Амсар бүр дээр зүүг НОГООН дотор барь.','At each vent, keep the needle in the GREEN.'],
  ['Цог эхлээд нэг тийш харна, дараа нь нөгөө тийш татна.','Tsog looks one way, then pulls the other.'],
  ['Цог бөмбөрийнхөө дэргэд сууж байна.','Tsog is sitting by the drum.'],
  ['Хар зүүн хойд толгой дээр гал түлжээ.','Har has lit a fire on the northeast hill.'],
  ['Маргааш том өдөр.','Tomorrow is a big day.'],
  ['Галт аваргыг хөртөл нь бултаад, хөрөхөөр нь цохи.','Dodge until the champion cools down, then strike.'],
  ['Гүй!','Run!'],['…','…'],
  ['Бүгд мухлагт байна.','Everyone is at the shop.'],
  ['Арена байсан газарт хаалга нээгджээ.','Where the arena stood, a gate is open.'],
  ['Уул амарч байна. Самбараас ажил хийж болно.','The mountain is resting. There are jobs on the board.']
];
const volChapters=[[0,1,'Галын хаалга','The gate of fire','Газар нь амьсгалдаг','Here the ground breathes'],[3,2,'Хуучин өрсөлдөгч','The old rival','Харыг мэддэг нэгэн','Someone who knows Har'],[9,3,'Галт бөхчүүд','The fire wrestlers','Унасан нь биш, босоогүй нь ялагддаг','You lose by staying down, not by falling'],[12,4,'Уулын уур','The mountain’s temper','Доороос ямар нэгэн юм тогшиж байна','Something is knocking from below'],[14,5,'Цогийн барилдаан','Tsog’s bout','Хуучин өр','An old debt'],[16,6,'Хоёр загас','Two fish','Тэмцээний өмнөх шөнө','The night before'],[18,7,'Галт аварга','The champion of fire','Хэзээ ч ялагдаагүй','Never beaten'],[21,9,'Дүүрэн аяга','A full bowl','','']];
const FIRE_SPRINGS=[[2730,950,96],[1560,1530,74],[2180,1080,66],[560,1050,62]],FIRE_VENTS=[[1560,330],[2880,700],[2300,1540]];
// Geysers: from, to. Each blows every three seconds and carries whoever stands on it.
const FIRE_PADS=[[1500,1420,1610,620],[2380,920,2700,1240],[2860,1450,2080,1500],[2230,560,2620,450]];
const FIRE_POOLS=[[2200,820,120,60],[2380,1190,110,58],[1500,870,130,64],[2860,1220,90,48],[300,640,170,84],[1960,170,190,64]];
const FIRE_COST={5:6,6:8,7:10};
const fireProps=[['rock',210,1010],['rock',480,1500],['rock',1470,1080],['rock',2060,1560],['rock',2900,560],['rock',2420,420],['rock',2920,1080],['column',330,1210],['column',620,820],['column',1640,820],['column',2110,960],['column',2720,1560],['column',2450,1540],['column',1520,190],['column',2560,180],['banner',1690,850],['banner',2110,760],['banner',2360,700],['lantern',1580,1350],['lantern',1880,1200],['lantern',2700,1180],['lantern',2330,1310]];
const FIRE_SOLID={rock:50,column:42,banner:12,lantern:14};
const lavaMid=y=>1050+Math.sin(y/300)*46,LAVA=330;
// The river: three stones, a leap, and two more. Kept in three rows so there is always another way.
const fireStones=[];for(const [r,y] of [1110,1250,1390].entries())for(const [k,o] of [-262,-176,-88,96,182,266].entries())fireStones.push({x:lavaMid(y)+o,y:y+(k%2?14:-10),k,r,a:r*1.4+k*.9});
const stoneUp=(q,T=G.t)=>q.k===2||q.k===3?1:(u=>u<3.1?1:u<3.7?1-(u-3.1)/.6:u<4.4?0:(u-4.4)/.4)((T*.9+q.a)%4.8);
const padBlow=(i,T=G.t)=>(T+i*.8)%3;
const volUnlocked=()=>S.step===ST.END&&!!S.groveReward&&desertDone()&&seaDone();
const volDone=()=>S.vol>=VOL_END;
const harAway=()=>!!S.gone||harHurt();
function enterFire(){if(!volUnlocked()||scene===Fire)return;S.inForest=S.inDesert=S.inSea=0;S.inFire=1;go(Fire);Save.now(1);}
const fireButton=()=>btn('🌋 '+t(S.vol?'Галт уулын арена руу буцах':'Галт уулын аренад очих',S.vol?'Return to the Volcano Arena':'Go to the Volcano Arena'),'go',enterFire);
const fireSay=(who,mn,en,pose)=>[who,mn,en,pose];
const fireJobs={
  coal:{from:3,pay:3,time:52,icon:'🪨',mn:'Халуун нүүрс түү',en:'Gather live coals',info:['6 халуун нүүрсийг хөрөхөөс өмнө түү','Pick up 6 coals before they cool']},
  buns:{from:4,pay:4,time:58,icon:'🥟',mn:'Бөхчүүдэд бууз хүргэ',en:'Feed the wrestlers',info:['3 өлссөн бөхөд халуун бууз хүргэ','Bring hot buns to 3 hungry wrestlers']},
  egg:{from:5,pay:4,icon:'🥚',mn:'Рашаанд өндөг чана',en:'Boil spring eggs',info:['Өндгийг НОГООН дээр нь гарга. 3 өндөг.','Lift each egg out on GREEN. 3 eggs.']},
  hop:{from:6,pay:5,time:66,icon:'💨',mn:'Уурын шуудан',en:'Geyser post',info:['Уурын амсраар үсэрч 4 туг цуглуул','Ride the geysers and collect 4 flags']},
  spar:{from:10,pay:5,icon:'🤼',mn:'Бэлтгэл барилдаан',en:'Practice bout',info:['Галт бөхтэй нэг барилд','One bout with a fire wrestler']}
};

const Fire={hud:true,
  panel(...a){return Sea.panel(...a);},stage(...a){return Sea.stage(...a);},story(...a){return Sea.story.call(this,...a);},
  enter(){
    for(const k of ['vol','spark','plate','hold','vent','boutTry','volSeen','gone'])S[k]=S[k]||0;
    const n=S.vol,a=n<1?[170,1250]:n===1?[640,1250]:n===2?[1460,1250]:n===3||n===10||n===12||n===15||n>17&&n<21||n===22?[FIRE_DOOR[0]-10,860]:n===16?[2620,480]:[1720,1370];
    this.p={x:a[0],y:a[1],moving:false,flip:false};this.pals=[[a[0]-78,a[1]+8],[a[0]+78,a[1]+8]];this.safe=[...a];this.fly=null;this.job=this.mini=null;this.fx=[];this.tick=0;this.heat=0;this.burn=0;this.warned=false;this.shake=0;
    S.warm=Math.max(S.warm,85);this.refresh();$('menu').style.display='';this.chapter();
    if(!n&&!S.volMet)this.wait=setTimeout(()=>scene===this&&!S.vol&&!$('layer').children.length&&this.arrive(),3000);
  },
  exit(){clearTimeout(this.wait);},
  chapter(){for(const [from,ch,mn,en,a,b] of volChapters)if(S.vol===from&&S.volSeen<ch){S.volSeen=ch;Card.show(t(`5/6 · ${ch}-р бүлэг`,`5/6 · Chapter ${ch}`),t(mn,en),t(a,b));Save.now(1);}},
  arrive(){S.volMet=1;talk([
    fireSay('har','Дулаан. Эцэст нь. Би энд үлдье.','Warm. At last. I am staying here.',{mouth:'smile',lid:.6}),
    fireSay('guuba','Чиний хөл дор ГАЗАР бүлтэлзэж байна шүү дээ!','The GROUND is bubbling under your feet!',{mouth:'open'}),
    fireSay('har','Массаж.','A massage.',{mouth:'smirk',lid:.7}),
    fireSay('hero','Бөмбөг «сэлэмтэй хүнийг тэнд хүлээж байдаг» гэсэн. Хэн хүлээж байгаа юм бол?','Ball said they wait there for whoever carries a sword. Who is waiting, I wonder?'),
    fireSay('guuba','Шөнийн тал руу ордог ганц хаалга энэ уулан дотор бий. Түүнийг зөвхөн аренагийн түрүү бөхөд нээдэг. Эмээ тэр хаалганы цаана байгаа.','The only gate to the Night Steppe is inside this mountain. It opens only for the arena’s champion. Grandma is beyond it.'),
    fireSay('hero','Тэгвэл би түрүүлнэ.','Then I will be the champion.',{mouth:'angry'})],()=>toast(this.hint()));},
  cost(){return FIRE_COST[S.vol]||0;},
  target(){
    const j=this.job,p=this.p,near=l=>l.sort((a,b)=>dist(a[0],a[1],p.x,p.y)-dist(b[0],b[1],p.x,p.y))[0];
    if(j){const m=fireJobs[j.k],q=near(j.items.filter(q=>!q.off).map(q=>[q.x,q.y]));return [...(q||[p.x,p.y]),m.mn,m.en];}
    if(S.vol===13){const q=near(FIRE_VENTS.filter((_,i)=>!(S.vent>>i&1)));return q?[q[0],q[1]+50,volStops[13][2],volStops[13][3]]:[...FIRE_DOOR,'',''];}
    if(this.cost()&&S.spark<this.cost())return [...FIRE_BOARD,'Самбараас ажил сонгож ✨ цуглуул','Earn ✨ from the job board'];
    return volStops[S.vol];
  },
  goal(){
    const j=this.job,q=this.target(),need=this.cost();if(j){const m=fireJobs[j.k];return m.icon+' '+t(m.mn,m.en)+` · ${j.n}/${j.need} · `+Math.ceil(j.time)+t('с','s');}
    return '🌋 '+t(q[2],q[3])+(S.vol===13?` · ${[0,1,2].filter(i=>S.vent>>i&1).length}/3`:'')+(need?` · ✨${Math.min(S.spark,need)}/${need}`:'');
  },
  hint(){return t(...volHints[S.vol]);},
  refresh(){const g=this.goal();if($('goal').textContent!==g)$('goal').textContent=g;setAct(null);hud();},
  pop(s,x,y){this.fx.push({s,x,y,t:0});},
  pay(n){S.spark+=n;Snd.good();this.pop('+'+n+' ✨',this.p.x,this.p.y-105);Save.now(1);},
  step(n){if(S.vol>=n)return;S.vol=n;Save.now(1);this.refresh();this.chapter();toast($('goal').textContent);},
  reward(fish,n){gain({fish,food:30,en:30});this.pay(n);Snd.win();toast(`+${fish} 🐟 · +${n} ✨`);},
  leave(){if(S.vol>18&&S.vol<21)return toast('…');S.inFire=0;World.p=null;S.px=FIRE_GATE[0];S.py=FIRE_GATE[1]+70;go(World);Save.now(1);},
  route(){
    const s=sheet('🌋 '+t('Галт уулын арена','The Volcano Arena'),()=>layer());s.append(el('p','lead',this.goal()+'\n'+this.hint()),this.map(),el('p','lead',`🐟 ${S.fish} · ✨ ${S.spark} · 🛡️ ${S.plate} · 🤼 ${S.hold}`),btn(t('Үргэлжлүүлэх','Continue'),'go',()=>layer()));
    if(!(S.vol>18&&S.vol<21))s.append(btn(t('Гутлын хот руу буцах','Return to Boot Town'),'alt',()=>this.leave()));layer(s);
  },
  map(){
    const v=el('canvas','duneMap');v.width=600;v.height=340;v.style.cssText='width:100%;border-radius:14px;background:#4a2a35';const c=v.getContext('2d'),k=.2;c.drawImage(this.terrain(),200*.6,200*.6,VOL_W*.6,VOL_H*.6,0,0,600,340);
    for(const [e,x,y] of [['🏟️',...FIRE_ARENA],['🥁',...FIRE_GYM],['⚒️',...FIRE_FORGE],['🥟',...FIRE_SHOP],['📋',...FIRE_BOARD],['⛰️',...FIRE_HILL],...FIRE_SPRINGS.map(q=>['♨️',q[0],q[1]])])text(c,e,x*k,y*k,22,'#fff',null);const q=this.target();disc(c,q[0]*k,q[1]*k,11,11,'#ffc93c88',3);disc(c,this.p.x*k,this.p.y*k,7,7,'#ff9d3c',3);return v;
  },

  // ---------- chapter 1 ----------
  shore(){talk([
    fireSay('hero','Гол нь… буцалж байна.','The river is… boiling.',{mouth:'open'}),
    fireSay('guuba','Чулуу живж, дахин гарч ирж байна. Улайвал битгий гишгэ. Уур буцалсан дээр нь зогсвол…','The stones sink and rise again. Do not step on the red ones. And if you stand where it steams…'),
    fireSay('har','Нисдэг.','You fly.',{mouth:'smirk'}),
    fireSay('hero','Чи яаж мэдсэн юм?','How do you know?'),
    fireSay('har','Сүүл минь нэг удаа түрүүлээд гарчихсан юм.','My tail once got across before I did.',{mouth:'flat',lid:.4})],()=>this.step(1));},
  signUp(){talk([
    fireSay('dol','Бүртгэл! Нэр? Жин? Ямар нэг юм шатаах дуртай юу?','Registration! Name? Weight? Any fondness for setting things alight?'),
    fireSay('hero','Ёондон. Би түрүүлэх гэж ирсэн.','Yoondon. I am here to become champion.'),
    fireSay('dol','Бүгд тэгдэг. Би бүртгэдэг, хаалга манадаг, тасалбар шалгадаг, бас 1-р даваанд барилддаг. Төсөв бага.','They all say that. I sign people up, guard the gate, check the tickets and wrestle in round one. Small budget.'),
    fireSay('dol','Дүрэм: багийн нэр хэрэгтэй. Сарвуу, өвдөгнөөс өөр юм газар хүрвэл унасан. Зодоон биш, БАРИЛДААН.','Rules: you need a team name. Anything but a paw or a knee on the ground is a fall. Not a brawl. WRESTLING.'),
    fireSay('har','«Дөрвөн бууз».','“Four buns.”'),
    fireSay('dol','…Баг чинь гурвуулаа байна.','…There are three of you.'),
    fireSay('har','Нэг нь эмээгийнх.','One is Grandma’s.',{mouth:'smile',lid:.4}),
    fireSay('dol','«ДӨРВӨН БУУЗ» бүртгэгдлээ! …Хар? Тэр Хар мөн үү? Цог чамайг харвал дургүйцнэ дээ.','“FOUR BUNS” is signed up! …Har? THE Har? Tsog will not be pleased to see you.')],()=>{this.reward(6,4);this.step(3);});},
  // ---------- chapter 2 ----------
  meetTsog(){talk([
    fireSay('tsog','Найман жил. Найман жил би энэ бөмбөрийг цохилоо. Нэг хар муурыг бодож.','Eight years. For eight years I have beaten this drum, thinking of one black cat.'),
    fireSay('har','Сайн уу, Цог. Таргалчихсан байна.','Hello, Tsog. You have put on weight.',{mouth:'smile',lid:.3}),
    fireSay('tsog','ЭНЭ БОЛ БУЛЧИН! Чи тэр финалд намайг ялсан хэрнээ шагналаа аваагүй. Зүгээр л… явчихсан.','THIS IS MUSCLE! You beat me in that final and never took the prize. You just… left.',{mouth:'angry'}),
    fireSay('hero','Хар, чи энд түрүүлж байсан юм уу?!','Har, you were CHAMPION here?!',{mouth:'open'}),
    fireSay('har','Нэг удаа. Хоол өгнө гэж сонссон. Буруу сонссон байсан.','Once. I heard there was food. I had misheard.',{mouth:'flat',lid:.4}),
    fireSay('tsog','Чи түүний шавь уу? Тэгвэл би чамайг бэлдэнэ. Сул шавийг ялах нь надад сонин биш.','You are his student? Then I will train you. Beating a weak one is no fun.'),
    fireSay('tsog','Эхний хичээл: битгий уна.','Lesson one: do not fall over.')],()=>this.step(4));},
  // Stand on a rocking stone: hold the side that keeps the marker in the middle.
  balance(){
    const s=this.panel('🥁 '+t('Тэнцвэрийн чулуу','The rocking stone'),t('Гурван удаа бөмбөр дуустал унахгүй зогс.','Stay up until the drum stops. Three rounds.')),v=this.stage(),c=v.getContext('2d'),status=el('p','lead'),row=el('div','duneMemo'),q=this.mini={panel:s,x:0,v:0,u:0,r:0,dir:0,falls:0};
    q.push=d=>{q.v+=d*1.05;Snd.hit(.05,.08,0,900);};row.append(btn('◀','',()=>q.push(-1)),btn('▶','',()=>q.push(1)));
    q.tick=dt=>{
      const T=G.t;if(!q.won){const m=move();q.v+=(Math.sin(T*1.9)*(.5+q.r*.22)+Math.sin(T*3.1)*.35+q.x*1.15+m.x*2.4)*dt;q.v*=1-dt*.9;q.x+=q.v*dt;q.u+=dt;
        if(Math.abs(q.x)>1){q.x=q.v=0;q.u=0;q.falls++;Snd.bad();status.textContent=t('Цог: «Дахиад! Харын сүүл чамаас илүү тэнцвэртэй!»','Tsog: “Again! Har’s tail has better balance!”');}
        if(q.u>5+q.r){q.u=0;q.r++;Snd.good();status.textContent=q.r<3?t('Цог: «Болж байна. Одоо хурдан!»','Tsog: “Good. Now faster!”'):t('⭐ Унасангүй!','⭐ You stayed up!');if(q.r>=3){q.won=true;setTimeout(()=>{if(!s.isConnected)return;this.mini=null;layer();talk([fireSay('tsog','Хм. Хөл чинь газартай ярьдаг юм байна.','Hm. Your feet know how to talk to the ground.'),fireSay('har','Би түүнд ерөөсөө заагаагүй. Тэр зүгээр л надтай хамт алхсан.','I never taught him. He just walked with me.',{mouth:'smile',lid:.4}),fireSay('tsog','Одоо хуяг. Энд хуяггүй муур шарсан муур болдог.','Now armor. Here, a cat without armor is a roast cat.')],()=>{this.pay(4);this.step(5);});},900);}}}
      this.sky(c,'#5a2338','#e8743c','#6b4048');blob(c,`M200 262 Q280 ${214} 360 262 Z`,'#574656',5);c.save();c.translate(280,238);c.rotate(q.x*.5);blob(c,'M-104 -4 L104 -4 L88 16 L-88 16Z','#8a7078',5);drawCat(c,'hero',q.x*26,-4,.62,{t:T,pose:{lx:-46,ly:-92+q.x*34,rx:46,ry:-92-q.x*34,mouth:Math.abs(q.x)>.6?'open':'flat',brow:.3}});c.restore();
      drawCat(c,'tsog',92,280,.6,{t:T,pose:{ly:-70+Math.abs(Math.sin(T*(3+q.r)))*30,mouth:'open'}});drawCat(c,'har',476,282,.52,{t:T,flip:1,act:'sit',pose:{mouth:'smile',lid:.5}});
      rr(c,140,18,280,20,9,'#2a1420',4);rr(c,230,22,100,12,6,'#5fd6a4',0);disc(c,280+q.x*132,28,9,13,'#ffc93c',3);text(c,`${Math.min(3,q.r)}/3 · ${Math.max(0,Math.ceil(5+q.r-q.u))}`,280,60,20);
    };s.append(v,status,row);q.tick(0);
  },
  sky(c,a,b,g){Sea.sky.call(this,c,a,b,g);},
  // Forge: heat with the bellows, then strike while the iron is the right colour.
  forge(){
    const s=this.panel('⚒️ '+t('Галын хуяг','Fire armor'),t('Төмөр ШАР болоход нь цохи. Улаан: хүйтэн. Цагаан: хэт халуун.','Strike while the iron is YELLOW. Red is too cold, white is too hot.')),v=this.stage(),c=v.getContext('2d'),status=el('p','lead'),row=el('div','duneMemo'),q=this.mini={panel:s,h:.15,n:0,hit:0,miss:0};
    const paid=S.vol===5?6:0;q.blow=()=>{if(!q.won){q.h=Math.min(1.1,q.h+.17);Snd.hit(.16,.12,0,900);}};
    q.strike=()=>{if(q.won)return;q.hit=.3;const ok=q.h>.52&&q.h<.8;Snd.tone(ok?1250:500,.3,'triangle',.2,0,-200);if(ok){q.n++;q.h-=.2;}else{q.miss++;status.textContent=q.h<.52?t('Дэндүү хүйтэн. Үлээ!','Too cold. Pump the bellows!'):t('Дэндүү халуун. Түр хүлээ!','Too hot. Wait a moment!');return;}status.textContent=`⚒️ ${q.n}/7`;
      if(q.n>=7){q.won=true;Snd.win();setTimeout(()=>{if(!s.isConnected)return;this.mini=null;layer();S.spark-=paid;S.plate=Math.max(1,S.plate);talk([fireSay('hero','Хөнгөхөн! Бас… дулаахан биш байна!','It is light! And… it is not hot!',{mouth:'smile'}),fireSay('guuba','Галын хуяг: гадна тал нь гал, дотор тал нь сэрүүн сүүдэр.','Fire armor: flame outside, cool shade inside.'),fireSay('har','Дотор нь бууз багтах уу?','Would a bun fit inside?')],()=>this.step(6));},900);}};
    row.append(btn('💨 '+t('Үлээ','Pump'),'alt',q.blow),btn('🔨 '+t('Цохи','Strike'),'go',q.strike));
    q.tick=dt=>{const T=G.t;q.hit=Math.max(0,q.hit-dt);if(!q.won)q.h=Math.max(.05,q.h-dt*.13);const col=q.h<.3?'#a83a34':q.h<.52?'#ff6a3c':q.h<.8?'#ffd23f':'#fff8dc';this.sky(c,'#24131f','#6b3040','#3a2430');
      const g=c.createRadialGradient(120,190,8,120,190,170);g.addColorStop(0,`rgba(255,170,60,${.4+q.h*.5})`);g.addColorStop(1,'rgba(255,90,30,0)');c.fillStyle=g;c.fillRect(0,20,300,280);Embers.draw(c,'forge',120,270,1);
      blob(c,'M230 262 L250 214 L236 206 L236 190 L420 190 Q404 214 360 216 L376 262Z','#4d5870',6);blob(c,'M274 188 Q280 144 330 142 Q382 144 388 188 Q330 202 274 188Z',col,5);for(let i=0;i<q.n;i++)disc(c,288+i*14,176,3,3,'#8a3a2a',0);
      drawCat(c,'hero',462,282,.66,{t:T,flip:1,act:q.hit>0?'hit':undefined,pose:{mouth:'angry',brow:.4}});if(q.hit>0)for(let i=0;i<7;i++)disc(c,330+Math.cos(i*.9)*(1-q.hit/.3)*90,160-Math.abs(Math.sin(i*.9))*(1-q.hit/.3)*80,4,4,'#ffe07c',0);
      rr(c,60,18,440,22,9,'#17122b',4);rr(c,64+432*.47,22,432*.255,14,4,'#5fd6a4',0);disc(c,64+432*Math.min(1,q.h/1.1),29,8,13,'#ffc93c',3);};
    s.append(v,status,row);q.tick(0);
  },
  // The oven: slide the dampers so that every bun gets the same heat.
  oven(){
    const s=this.panel('🔥 '+t('Мухлагийн зуух','The bun oven'),t('Нүх бүрийн галыг НОГООН болго. Хаалт хоёр хажуугийн галыг бас өөрчилнө.','Turn every fire GREEN. Each damper also changes the fires beside it.')),v=this.stage(),c=v.getContext('2d'),status=el('p','lead'),row=el('div','duneMemo'),q=this.mini={panel:s,h:[2,2,2,2]};
    const turn=(i,d)=>{for(const k of [i-1,i,i+1])if(k>=0&&k<4)q.h[k]=(q.h[k]+d+4)%4;};q.turn=i=>{if(q.won)return;turn(i,1);Snd.tone(300+q.h[i]*120,.16,'triangle',.14);if(q.h.every(h=>h===2)){q.won=true;Snd.win();status.textContent=t('🥟 Жигд халлаа!','🥟 Even heat!');setTimeout(()=>{if(!s.isConnected)return;this.mini=null;layer();S.spark-=8;talk([fireSay('mice','Галт уулаар бууз жигнэнэ! Түлээ ч хэрэггүй!','Buns steamed by a volcano! No firewood needed!'),fireSay('guuba','Уур нь шууд уулнаас ирж байна. …Уул өнөөдөр арай их амьсгалж байна уу даа?','The steam comes straight from the mountain. …Is it breathing a little harder today?')],()=>this.step(7));},1100);}};
    do{q.h=[2,2,2,2];for(let i=0;i<6;i++)turn(Math.random()*4|0,1+(Math.random()*3|0));}while(q.h.every(h=>h===2));for(let i=0;i<4;i++)row.append(btn('🔥 '+(i+1),'',()=>q.turn(i)));
    q.tick=()=>{const T=G.t;this.sky(c,'#3a1f33','#a8523c','#4a2f38');rr(c,40,70,480,196,30,'#8a5a50',7);for(let i=0;i<9;i++)line(c,[[60+i*54,72],[60+i*54,110]],-3,'#6b4040');q.h.forEach((h,i)=>{const x=108+i*115,g=h===2;blob(c,`M${x-44} 226 L${x-44} 160 Q${x} 112 ${x+44} 160 L${x+44} 226Z`,'#23121d',5);for(let k=0;k<h+1;k++)Desert.flame(c,x-18+k*12,220,.32+h*.14,T+i+k);bz(c,x,128-(g?Math.abs(Math.sin(T*4+i))*5:0),.9);disc(c,x,250,13,13,g?'#5fd6a4':h>2?'#ff6d63':'#7fb4d8',4);});drawCat(c,'guuba',524,292,.44,{t:T,flip:1,pose:{mouth:q.won?'open':'flat'}});};
    status.textContent=t('Хөх: хүйтэн · Ногоон: яг · Улаан: шатна','Blue: cold · Green: just right · Red: it burns');s.append(v,status,row);q.tick(0);
  },
  // The great stone: lift with your breath, not with force.
  lift(){
    const s=this.panel('🪨 '+t('Цогийн том чулуу','Tsog’s great stone'),t('Цагираг БАГАСАЖ хүрэх мөчид дар. 5 удаа өргө.','Press when the ring shrinks onto the circle. 5 lifts.')),v=this.stage(),c=v.getContext('2d'),status=el('p','lead'),q=this.mini={panel:s,u:0,n:0,h:0};
    q.hit=()=>{if(q.won)return;const e=Math.abs(q.u-1);if(e<.14){q.n++;q.u=0;Snd.tone(300+q.n*80,.3,'triangle',.2);status.textContent=`🪨 ${q.n}/5 · ${t(...[['Амьсгал!','Breathe!'],['Хөлөөрөө!','With your legs!'],['Сайн!','Good!'],['Бараг боллоо!','Nearly there!'],['ӨРГӨЛӨӨ!','YOU DID IT!']][q.n-1])}`;}else{q.u=0;q.n=Math.max(0,q.n-1);Snd.bad();status.textContent=t('Цог: «Хүчээр биш. Амьсгалаар!»','Tsog: “Not with force. With your breath!”');}
      if(q.n>=5){q.won=true;Snd.win();setTimeout(()=>{if(!s.isConnected)return;this.mini=null;layer();S.spark-=10;S.hold=Math.max(1,S.hold);talk([fireSay('tsog','Энэ чулууг надаас гадна ганцхан муур өргөсөн.','Only one other cat ever lifted this stone.'),fireSay('har','Доор нь загас байгаа гэж бодсон юм.','I thought there was a fish under it.',{mouth:'flat',lid:.4}),fireSay('tsog','…Найман жил би яаж ялагдсанаа ойлгоогүй байсан юм.','…For eight years I could not work out how I lost.'),fireSay('hero','(Тэр инээж байна уу?)','(Is that a smile?)')],()=>{toast('🤼 '+t('Барьц 1: илүү хүчтэй түлхэнэ','Grip 1: you push harder'));this.step(8);});},1000);}};
    q.tick=dt=>{const T=G.t;if(!q.won){q.u+=dt*(.62+q.n*.07);if(q.u>1.25){q.u=0;if(q.n){q.n--;Snd.bad();}}}q.h+=(q.n/5-q.h)*Math.min(1,dt*5);this.sky(c,'#5a2338','#e8743c','#6b4048');const y=150-q.h*66;drawCat(c,'hero',280,276,.8,{t:T,pose:{lx:-34,ly:-62-q.h*66,rx:34,ry:-62-q.h*66,mouth:'angry',brow:.5}});blob(c,`M202 ${y+16} Q196 ${y-44} 262 ${y-56} Q340 ${y-60} 356 ${y-8} Q352 ${y+24} 280 ${y+26} Q220 ${y+28} 202 ${y+16}Z`,'#6f6470',6);blob(c,`M226 ${y-14} Q240 ${y-44} 282 ${y-44} Q246 ${y-28} 226 ${y-14}Z`,'#a396a0',0);
      c.strokeStyle='#ffffff';c.lineWidth=6;c.beginPath();c.arc(470,150,34,0,7);c.stroke();c.strokeStyle=Math.abs(q.u-1)<.14?'#7fe0a4':'#ffc93c';c.beginPath();c.arc(470,150,34+Math.max(0,1-q.u)*70,0,7);c.stroke();drawCat(c,'tsog',88,284,.6,{t:T,pose:{mouth:'smile'}});};
    s.append(v,status,btn('💪 '+t('Өргө!','Lift!'),'go',q.hit));q.tick(0);
  },
  openShop(){this.story(t('Тав дахь салбар','The fifth branch'),t('Үд дундын нар, уурын үүл, бууз.','Noon sun, clouds of steam, buns.'),[
    ['Аренагийн бүх бөх дугаарлав. Хамгийн урд нь Дөл. «Би бас хоолны байцаагч.»','Every wrestler in the arena queues up. Döl is first. “I am the food inspector too.”'],
    ['Цог нэг бууз авч үнэрлээд, удаан чимээгүй байв.','Tsog takes a bun, smells it, and says nothing for a long time.'],
    ['Цог: «Тэр финалын өмнө би гурван өдөр юм идээгүй байсан. Хэн нэгэн миний хаалган дээр яг ийм бууз үлдээсэн.»','Tsog: “Before that final I had not eaten for three days. Someone left a bun just like this at my door.”'],
    ['Бүгд Хар руу харав. Хар тэнгэр рүү харав. «Ямар сайхан үүл вэ.»','Everyone looks at Har. Har looks at the sky. “What a nice cloud.”']],
    (c,q,T)=>{this.sky(c,'#ff9d5c','#ffe0a8','#8a5a50');Embers.draw(c,'shop',300,250,.92);wrestler(c,470,290,.52,{t:T,k:0,flip:1,talk:q.i===0});wrestler(c,535,296,.5,{t:T,k:1,flip:1});drawCat(c,'tsog',400,294,.5,{t:T,flip:1,pose:{mouth:q.i>1?'open':'flat'}});if(q.i>0)bz(c,400,218,.8);drawCat(c,'hero',150,294,.5,{t:T,act:'sit',pose:{mouth:'smile'}});drawCat(c,'har',70,292,.46,{t:T,pose:{mouth:'smile',lid:.5,look:q.i>2?-1:0}});},
    t('Мухлаг нээлттэй!','We are open!'),()=>{this.reward(15,8);S.food=S.en=100;this.step(9);});},
  // ---------- chapters 3-5 ----------
  spring(){this.story(t('Халуун рашаан','The hot spring'),t('Ялсны дараах амралт.','A rest after the win.'),[
    ['Гууба: «Миний арьс ЭНЭ газрыг ойлгож байна.»','Guuba: “My skin understands THIS place.”'],
    ['Дөл: «Чи намайг унагалаа. Гоё байсан. Буузны хямдрал өгөх үү?»','Döl: “You threw me. It was lovely. Do I get a discount on buns?”'],
    ['Дөл: «Дараагийнх нь Оч. Тэр хуурдаг. ХУУРАМЧ гэж байвал битгий хөдөл.»','Döl: “Och is next. Och bluffs. When it is a BLUFF, do not move.”'],
    ['Хар усанд живчихжээ. Зөвхөн гэдэс нь дуугарч байна.','Har has sunk out of sight. Only his stomach can be heard.'],
    ['Хар: «Би өндөг чанаж байна. Дээр нь суугаад.»','Har: “I am boiling eggs. By sitting on them.”']],
    (c,q,T)=>{this.sky(c,'#7a3a5a','#ffb07a','#6b4a50');disc(c,280,240,236,54,'#4a3038',6);disc(c,280,236,222,46,'#6fc6d0',0);const dip=(x,f)=>{c.save();c.beginPath();c.rect(x-90,0,180,238);c.clip();f();c.restore();disc(c,x,238,44,7,'#c9f2f2aa',0);};dip(180,()=>drawCat(c,'hero',180,276,.6,{t:T,noShadow:true,pose:{mouth:'smile',lid:.7}}));dip(290,()=>drawCat(c,'guuba',290,272,.56,{t:T,noShadow:true,pose:{mouth:'smile',lid:.5}}));dip(410,()=>wrestler(c,410,280,.6,{t:T,k:0,talk:q.i===1||q.i===2,flip:1}));if(q.i>3)dip(90,()=>drawCat(c,'har',90,276,.56,{t:T,noShadow:true,pose:{mouth:'smile',lid:.5}}));else for(let i=0;i<4;i++){const u=(T*.8+i/4)%1;c.globalAlpha=1-u;disc(c,90+Math.sin(i*4)*18,238-u*26,5+u*5,5+u*4,'#e6ffff',2);c.globalAlpha=1;}for(let i=0;i<7;i++){const u=(T*.2+i/7)%1;c.globalAlpha=.35*(1-u);disc(c,60+i*74+Math.sin(T+i)*12,220-u*150,24+u*30,18+u*20,'#fff',0);}c.globalAlpha=1;},
    t('2-р даваа руу','On to round 2'),()=>{gain({food:60,en:100,hp:100});this.heat=0;this.step(11);});},
  rumble(){this.shake=1;Snd.hit(1,.35,0,120);talk([
    fireSay('guuba','Чшш. Чихээ газарт тавь. Уул доороос тогшиж байна.','Shh. Put your ear to the ground. The mountain is knocking from below.'),
    fireSay('hero','Тук… тук… тук…','Knock… knock… knock…'),
    fireSay('tsog','Энэ чимээг би мэднэ. Аваргын зүрх суларвал уул сэрдэг гэсэн хуучин үг бий.','I know that sound. The old saying goes: when the champion’s heart grows weak, the mountain wakes.'),
    fireSay('guuba','Гурван амсар нь бөглөрчээ. Нээвэл уураа гаргаж тайвширна. Одоохондоо.','Its three vents are blocked. Open them and it will let off steam and calm down. For now.'),
    fireSay('har','Гэдэс ч бас тэгдэг.','Stomachs work the same way.',{mouth:'flat',lid:.4})],()=>this.step(13));},
  valve(i){
    const s=this.panel('♨️ '+t('Уулын амсар','The mountain’s vent')+` ${i+1}/3`,t('ДАРЖ бариад даралтыг нэм. Зүүг НОГООН дотор 6 секунд барь.','HOLD to raise the pressure. Keep the needle in the GREEN for 6 seconds.')),v=this.stage(),c=v.getContext('2d'),b=btn('🔧 '+t('Дараад барь','Hold'),'go',()=>{}),q=this.mini={panel:s,p:.2,v:0,ok:0,on:false};
    q.set=on=>q.on=on;b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture?.(e.pointerId);q.on=true;};b.onpointerup=b.onpointercancel=()=>q.on=false;b.onkeydown=e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();q.on=true;}};b.onkeyup=()=>q.on=false;
    q.zone=()=>.55+Math.sin(G.t*(.7+i*.14)+i)*(.16+i*.03);
    q.tick=dt=>{const T=G.t,z=q.zone();if(!q.won){q.v+=((q.on?1.5:-1.25)-q.v*1.6)*dt;q.p=clamp(q.p+q.v*dt,0,1);if(q.p===0||q.p===1)q.v=0;const ok=Math.abs(q.p-z)<.13;q.ok=clamp(q.ok+(ok?dt:-dt*.5),0,6);if(ok&&!(this.hum>T)){this.hum=T+.3;Snd.tone(220+q.ok*60,.2,'sine',.08);}
        if(q.ok>=6){q.won=true;Snd.hit(1.2,.4,0,1600);setTimeout(()=>{if(!s.isConnected)return;this.mini=null;layer();S.vent|=1<<i;this.pay(3);this.pop('💨 Пшшш…',...FIRE_VENTS[i]);if(S.vent===7)talk([fireSay('guuba','Тогшихоо болилоо. …Харин ч санаа алдлаа.','The knocking stopped. …It sounded more like a sigh.'),fireSay('tsog','Сайн ажиллалаа. Одоо надтай барилд. Би 8 жил хүлээсэн.','Good work. Now wrestle me. I have waited 8 years.')],()=>this.step(14));else{Save.now(1);this.refresh();}},1000);}}
      this.sky(c,'#3a1a2a','#b8503a','#4a2f38');disc(c,280,160,122,122,'#5b6b80',7);disc(c,280,160,100,100,'#fff1d8',4);const A=u=>-3.8+u*4.46;c.lineWidth=20;c.strokeStyle='#e2cfae';c.beginPath();c.arc(280,160,78,A(0),A(1));c.stroke();c.strokeStyle='#5fd6a4';c.beginPath();c.arc(280,160,78,A(z-.13),A(z+.13));c.stroke();const a=A(q.p);line(c,[[280,160],[280+Math.cos(a)*78,160+Math.sin(a)*78]],7,'#d8524a');disc(c,280,160,11,11,'#3f4d60',4);rr(c,170,276,220,16,8,'#17122b',3);if(q.ok>.1)rr(c,173,279,214*q.ok/6,10,5,'#ffc93c',0);if(q.won||q.on)for(let k=0;k<6;k++){const u=(T*1.2+k/6)%1;c.globalAlpha=.5*(1-u);disc(c,440+Math.sin(k*5)*20,230-u*190,16+u*30,14+u*26,'#fff',0);}c.globalAlpha=1;drawCat(c,'hero',90,292,.6,{t:T,pose:{mouth:q.on?'angry':'flat',rx:54,ry:-80}});};
    s.append(v,b);q.tick(0);
  },
  tsogTells(){this.story(t('Найман жилийн өмнөх финал','The final, eight years ago'),t('Цог анх удаа бөмбөрөө цохихоо больсон.','For the first time, Tsog’s drum is silent.'),[
    ['Цог: «Чи намайг яг л түүн шиг унагалаа. Зөөлөн.»','Tsog: “You threw me just as he did. Gently.”'],
    ['Цог: «Тэр бууз. Тэр буузгүй байсан бол би рингэнд ч гарч чадахгүй байсан.»','Tsog: “That bun. Without it I could not even have stepped into the ring.”'],
    ['Цог: «Хоосон гэдэстэй нь тэр байсан юм. Хоолоо надад өгчихөөд, тэгээд л намайг ялсан.»','Tsog: “The hungry one was him. He gave me his food, and then he beat me.”'],
    ['Хар: «Өлссөн бөхийг ялах нь шударга биш.»','Har: “Beating a hungry wrestler is not fair.”'],
    ['Цог: «…Би 8 жил уурласан. Баярлалаа гэж хэлэх ёстой байж.»','Tsog: “…I was angry for 8 years. I should have said thank you.”'],
    ['Хар: «Одоо хэлчихлээ шүү дээ. Хурдан байна. Би 10 жил гэж бодсон.»','Har: “You just did. That was quick. I had guessed ten.”']],
    (c,q,T)=>{this.sky(c,'#4a2348','#ff8a5a','#5f3a45');if(q.i>0&&q.i<4){c.save();c.globalAlpha=.92;disc(c,280,104,168,84,'#ffe9c4',5);c.beginPath();c.ellipse(280,104,165,81,0,0,7);c.clip();rr(c,170,60,70,120,4,'#a06a4a',4);drawCat(c,'har',330,180,.5,{t:T,flip:1,act:q.i===2?undefined:'walk',m:T*4,pose:{mouth:'flat',lid:.4}});bz(c,q.i===2?300:216,q.i===2?120:170,.8);c.restore();}Embers.draw(c,'drum',452,284,.8);drawCat(c,'tsog',368,290,.66,{t:T,flip:1,act:'sit',pose:{mouth:q.i>3?'smile':'sad'}});drawCat(c,'har',196,290,.6,{t:T,pose:{mouth:'smile',lid:.4}});drawCat(c,'hero',96,292,.6,{t:T,act:'sit',pose:{mouth:q.i>3?'smile':'open'}});},
    t('Орой болж байна','Evening is falling'),()=>{this.reward(12,10);S.plate=Math.max(2,S.plate);toast('🛡️ '+t('Цогийн бэлэг: Галын хуяг 2','Tsog’s gift: Fire armor 2'));this.step(16);});},
  // ---------- chapter 6: two fish ----------
  twoFish(){
    const s=this.panel('🐟🐟 '+t('Хоёр загас','Two fish'),t('Хоёр загасаа шар. Түлэгдэхээс нь өмнө ЭРГҮҮЛ.','Grill both fish. TURN them before they burn.')),v=this.stage(),c=v.getContext('2d'),status=el('p','lead',t('Хар: «Загас шарах нь барилдаан шиг. Яарвал унана.»','Har: “Grilling fish is like wrestling. Hurry and you fall.”')),row=el('div','duneMemo'),q=this.mini={panel:s,f:[{a:0,b:0,up:0},{a:0,b:0,up:0}]};
    q.turn=i=>{const f=q.f[i];if(q.won||f.done)return;f.up^=1;f.flip=.3;Snd.hit(.2,.12,0,2400);};
    q.tick=dt=>{const T=G.t;if(!q.won)q.f.forEach((f,i)=>{if(f.done)return;f.flip=Math.max(0,(f.flip||0)-dt);const k=f.up?'b':'a';f[k]+=dt*(i?.19:.155);if(f[k]>1.15){f.a=Math.min(f.a,.5);f.b=Math.min(f.b,.5);Snd.bad();f.up^=1;status.textContent=t('Хар: «Жаахан харлачихаж. Над шиг. Зүгээр ээ.»','Har: “A little black. Like me. It is fine.”');}if(f.a>.62&&f.b>.62){f.done=1;Snd.good();}});
      if(!q.won&&q.f.every(f=>f.done)){q.won=true;status.textContent=t('Хоёр загас бэлэн!','Two fish, ready!');setTimeout(()=>{if(!s.isConnected)return;this.mini=null;layer();this.hillTalk();},1100);}
      this.night(c,T);Desert.flame(c,280,262,1.1,T);line(c,[[150,214],[410,214]],7,'#5b6b80');q.f.forEach((f,i)=>{const x=220+i*120,k=f.up?f.a:f.b,col=k<.3?'#9fc0d8':k<.62?'#e8b070':k<1?'#c9803c':'#4a2f28';c.save();c.translate(x,200);c.scale(1,f.flip>0?Math.cos(f.flip/.3*3.14):1);blob(c,'M-46 0 Q-16 -24 26 -2 L48 -18 L44 16 L26 4 Q-16 24 -46 0Z',col,5);disc(c,-26,-4,3.4,3.4,OUT,0);c.restore();const under=f.up?f.b:f.a;rr(c,x-34,154,68,13,6,'#17122b',3);rr(c,x-32+64*.54,156,64*.33,9,3,'#5fd6a4',0);disc(c,x-32+64*Math.min(1,under/1.15),160,5,8,'#ffc93c',2);if(f.done)text(c,'✓',x,136,24,'#7fe0a4');});drawCat(c,'har',84,290,.62,{t:T,act:'sit',pose:{mouth:'smile',lid:.4}});drawCat(c,'hero',476,290,.62,{t:T,flip:1,act:'sit',pose:{mouth:'smile'}});};
    for(let i=0;i<2;i++)row.append(btn('🔄 '+t('Загас','Fish')+' '+(i+1),'',()=>q.turn(i)));s.append(v,status,row);q.tick(0);
  },
  night(c,T){this.sky(c,'#0f1238','#4a2a5c','#3a2438');for(let i=0;i<26;i++){c.globalAlpha=.5+Math.sin(T*2+i)*.4;disc(c,(i*97)%560,(i*53)%170,1.8,1.8,'#fff',0);}c.globalAlpha=1;blob(c,'M330 232 L420 130 L452 130 L550 236Z','#2a1830',4);const g=c.createRadialGradient(436,130,2,436,130,70);g.addColorStop(0,'rgba(255,130,60,.8)');g.addColorStop(1,'rgba(255,90,40,0)');c.fillStyle=g;c.fillRect(360,60,150,140);},
  hillTalk(){this.story(t('Хоёр загас','Two fish'),t('Хот доор унтаж байна. Уул намуухан гэрэлтэнэ.','The town sleeps below. The mountain glows softly.'),[
    ['Хар том загасаа Ёондон руу түлхэв. «Маргааш том өдөр. Том загас.»','Har pushes the bigger fish to you. “Big day tomorrow. Big fish.”'],
    ['Ёондон буцааж түлхэв. Хар дахин түлхэв. Загас хөрөх шахав.','You push it back. He pushes it again. The fish nearly goes cold.'],
    ['Ёондон: «Нэг удаа ч гэсэн том нь чинийх байг. Хоёр байвал нэг нь чинийх.»','Yoondon: “Let the big one be yours for once. If there are two, one is yours.”'],
    ['Хар удаан харав. Тэгээд том загасыг идлээ. Анх удаа.','Har looks at him for a long while. Then he eats the bigger fish. For the first time.'],
    ['Хар: «…Энэ амттай юм байна. Би үргэлж л гайхдаг байсан юм.»','Har: “…So that is how it tastes. I always wondered.”'],
    ['Гууба: «Хар, чи тэгээд хэдэн амьтай юм бэ?» Хар: «Хангалттай. Унт.»','Guuba: “Har, how many lives do you have, anyway?” Har: “Enough. Go to sleep.”'],
    ['Ёондон: «Эмээг олоод бүгдээрээ мухлагтаа буцна. Чи аягатайгаа, би чамтай.»','Yoondon: “We will find Grandma and all go home to the shop. You with your bowl, and me with you.”'],
    ['Хар: «Сайхан төлөвлөгөө байна. Бууз ч нэмчих.»','Har: “It is a good plan. Add some buns.”']],
    (c,q,T)=>{this.night(c,T);Desert.flame(c,280,274,.8,T);drawCat(c,'har',196,290,.66,{t:T,act:'sit',pose:{mouth:q.i>2?'smile':'flat',lid:.4}});drawCat(c,'hero',366,292,.66,{t:T,flip:1,act:'sit',pose:{mouth:'smile'}});if(S.guuba)drawCat(c,'guuba',488,292,.5,{t:T,flip:1,act:q.i===5?undefined:'sleep',pose:{mouth:'open'}});if(q.i<3){const x=280+(q.i===1?Math.sin(T*3)*60:q.i?-40:40);blob(c,`M${x-34} 236 Q${x-8} 218 ${x+20} 234 L${x+36} 222 L${x+34} 250 L${x+20} 240 Q${x-8} 254 ${x-34} 236Z`,'#c9803c',4);}},
    t('Унтъя','Time to sleep'),()=>{if(S.vol!==16)return;S.hgave++;S.hfed++;gain({food:60});this.pay(4);this.step(17);});},
  sleep(){this.story(t('Тэмцээний өмнөх шөнө','The night before'),t('Зуухны дулаан. Хулганууд хурхирна.','The warmth of the oven. The mice are snoring.'),[
    ['Ёондон хөнжилдөө орлоо. Хөл нь хүйтэн байна. Хэн нэгэн хөнжлийнхөө хагасыг нөмрүүлэв.','You crawl under the blanket with cold feet. Someone pulls half a blanket over to you.'],
    ['Гурван өнцөгт сүүдэр: хоёр чих, нэг урт гар.','A shadow on the wall: two ears and one long arm.'],
    ['Хар нойрондоо: «…нэг… хоёр… гурав… дөрөв.» Тэгээд инээмсэглэв.','Har, asleep: “…one… two… three… four.” And he smiles.']],
    (c,q,T)=>{this.sky(c,'#20152c','#5a3038','#4a2f30');for(let i=0;i<5;i++)line(c,[[0,40+i*44],[560,40+i*44]],2,'#3a2030');const g=c.createRadialGradient(90,210,8,90,210,220);g.addColorStop(0,`rgba(255,170,80,${.5+Math.sin(T*5)*.05})`);g.addColorStop(1,'rgba(255,120,50,0)');c.fillStyle=g;c.fillRect(0,0,340,300);Desert.flame(c,90,246,.7,T);drawCat(c,'har',250,276,.62,{t:T,act:'sleep'});drawCat(c,'hero',356,282,.6,{t:T,act:'sleep'});if(S.guuba)drawCat(c,'guuba',462,284,.5,{t:T,act:'sleep'});blob(c,'M200 292 Q216 252 290 254 Q380 250 410 292Z','#7a4fc0',5);for(let i=0;i<3;i++)text(c,'z',250+i*16,196-i*18+Math.sin(T*2+i)*4,18+i*4);},
    t('Өглөө боллоо','Morning'),()=>{gain({hp:100,en:100,food:Math.max(0,90-S.food)});S.boutTry=0;this.step(18);});},
  final(){talk([
    fireSay('dol','ФИНАЛ! «ДӨРВӨН БУУЗ» — ХҮРМЭН АВАРГА! Тасалбар надаас авна!','THE FINAL! “FOUR BUNS” against KHÜRMEN, CHAMPION OF FIRE! Tickets from me!'),
    fireSay('khurmen','Жижигхэн юм. Буц.','Little one. Go home.'),
    fireSay('hero','Би хаалгаар гарах хэрэгтэй. Эмээ маань тэнд байгаа.','I need to get through that gate. My Grandma is out there.',{mouth:'angry'}),
    fireSay('khurmen','Намайг унавал уул босдог. Тийм болохоор би хэзээ ч унадаггүй. …Гурван зуун жил.','When I fall, the mountain rises. That is why I never fall. …Three hundred years.'),
    fireSay('hero','Тэгвэл чи… амарч үзээгүй юм уу?','Then you have… never had a rest?',{mouth:'sad'}),
    fireSay('khurmen','…БАРИЛД.','…FIGHT.')],()=>go(Champion));},
  // ---------- chapter 9: the full bowl ----------
  bowl(){this.story(t('Дүүрэн аяга','A full bowl'),t('Уул унтжээ. Үнс цас шиг орно.','The mountain is asleep. Ash falls like snow.'),[
    ['Хулганууд мухлагаа нээсэн. Хэн ч тэгээрэй гэж хэлээгүй.','The mice have opened the shop. Nobody told them to.'],
    ['Хэн нэгэн лангуун дээр нэг аяга тавьжээ. Дүүрэн. Уур нь савсана.','Someone has put a bowl on the counter. It is full, and steaming.'],
    ['Ёондон аягыг цонхны дэргэд зөөв. Хамгийн дулаан газарт.','Yoondon moves the bowl next to the window. To the warmest spot.'],
    ['Ёондон: «Ирэхдээ өлссөн байх вий дээ.»','Yoondon: “He might be hungry when he comes.”'],
    ['Цог юу ч хэлсэнгүй. Хажууд нь хоёр дахь буузыг тавив.','Tsog says nothing, and sets a second bun beside it.'],
    ['Гууба: «Би… замыг мэднэ. Шөнийн тал. Би өөрөө тийшээ орж чадахгүй. Гэхдээ хаалга хүртэл чамтай явъя.»','Guuba: “I… know the way. The Night Steppe. I cannot go in. But I will walk with you to the gate.”']],
    (c,q,T)=>{this.sky(c,'#6f6a84','#c9b4b4','#8f8590');Embers.draw(c,'shop',280,246,.98);for(let i=0;i<30;i++)disc(c,(i*71+Math.sin(T+i)*12)%560,(i*43+T*16)%300,2.4,2.4,'#e8e2e6',0);drawCat(c,'hero',150,292,.6,{t:T,act:'sit',pose:{mouth:'sad',lid:.3}});if(S.guuba)drawCat(c,'guuba',76,294,.48,{t:T,pose:{mouth:q.i>4?'open':'sad'}});drawCat(c,'tsog',470,294,.6,{t:T,flip:1,act:'sit',pose:{mouth:'sad',lid:.3}});const x=q.i<2?300:220;if(q.i){blob(c,`M${x-28} 206 L${x+28} 206 Q${x+22} 232 ${x} 232 Q${x-22} 232 ${x-28} 206Z`,'#7fb4d8',5);disc(c,x,206,28,7,'#f3e2c4',4);for(let i=0;i<3;i++)bz(c,x-14+i*14,204,.5);for(let i=0;i<3;i++){const u=(T*.4+i/3)%1;c.globalAlpha=.6*(1-u);disc(c,x-10+i*10,192-u*50,6+u*9,5+u*8,'#fff',0);}c.globalAlpha=1;}if(q.i>3)bz(c,x+48,230,.8);},
    t('Явъя','Let us go'),()=>{if(S.vol!==21)return;gain({food:100,en:100,hp:100});this.step(22);});},
  gateOpen(){this.story(t('Шөнийн талын хаалга','The gate to the Night Steppe'),t('Арена байсан газарт хар хаалга зогсоно. Цаана нь од байхгүй.','Where the arena was, a dark gate stands. There are no stars beyond it.'),[
    ['Хүрмэн аварга чулуун дээр сууж байна. Анх удаа. «Уул надгүйгээр ч унтаж чаддаг юм байна.»','Khürmen is sitting on a rock. For the first time. “It turns out the mountain can sleep without me.”'],
    ['Хүрмэн: «Чиний найз намайг ч бас дэнлүүний доороос түлхэж гаргасан. Нэрийг нь асууж амжаагүй.»','Khürmen: “Your friend pushed me out from under the roof too. I never got to ask his name.”'],
    ['Ёондон: «Хар. Далжгар Хар. Эмээгийн муур.»','Yoondon: “Har. Daljgar Har. Grandma’s cat.”'],
    ['Цог: «Би энд бөмбөрөө цохиод хүлээж байя. Буцах замаа олоход чинь хэрэг болно.»','Tsog: “One cat will wait here, beating a drum. So that you can find your way back.”'],
    ['Ёондон гутлаа татаж, ороолтоо засав.','Yoondon pulls up his boot and straightens his scarf.'],
    ['Ёондон: «Одоо би хоёр хүний төлөө явна.»','Yoondon: “Now I am going for two.”']],
    (c,q,T)=>{this.sky(c,'#3a3a5c','#a08aa0','#6f6474');Embers.draw(c,'gate',280,262,1.25);wrestler(c,470,294,.8,{t:T,k:2,mode:'rest',cold:1,flip:1,talk:q.i<2});drawCat(c,'tsog',378,296,.52,{t:T,flip:1,pose:{mouth:'flat'}});drawCat(c,'hero',180,294,.62,{t:T,flip:0,pose:{mouth:q.i>3?'angry':'sad',brow:q.i>3?.3:0}});if(S.guuba)drawCat(c,'guuba',86,294,.48,{t:T,pose:{mouth:'sad'}});},
    '…',()=>{
      if(S.vol>=VOL_END)return;S.vol=VOL_END;S.plate=3;gain({fish:25,food:100,en:100,hp:100});S.spark+=15;this.refresh();
      const p=sheet(t('🌋 Галт уулын арена · Дууслаа','🌋 The Volcano Arena · Complete'),()=>layer());p.append(el('p','lead',t('+25 🐟 · +15 ✨\n🛡️ Галын хуяг 3\n\n6/6 · Шөнийн тал нээгдлээ.','+25 🐟 · +15 ✨\n🛡️ Fire armor 3\n\n6/6 · The Night Steppe is open.')),btn(t('Хаалгаар орох','Walk through the gate'),'go',enterSteppe),btn(t('Дараа','Later'),'alt',()=>layer()));layer(p);Save.now(1);
    });},

  // ---------- jobs ----------
  board(){
    const s=sheet('📋 '+t('Мухлагийн самбар','The shop’s board'),()=>layer()),need=this.cost();s.classList.add('groveTrial');s.append(el('p','lead',`✨ ${S.spark}`+(need?' · '+t(volStops[S.vol][2],volStops[S.vol][3])+`: ✨ ${need}`:'')));
    for(const k in fireJobs){const j=fireJobs[k],on=S.vol>=j.from,b=btn(on?`${j.icon} ${t(j.mn,j.en)} · +${j.pay} ✨\n${t(...j.info)}`:'🔒 '+t(j.mn,j.en),on?'':'alt',()=>this.start(k));b.classList.add('duneJob');b.disabled=!on;s.append(b);}
    if(S.vol>8&&S.hold<(S.vol>13?3:2)){const n=[8,12,16][S.hold],b=btn(`🤼 ${t('Барьц','Grip')} ${S.hold+1} · ${t('Илүү хүчтэй түлхэж, удаан тогтоно','Push harder, stand longer')} · ${n} ✨`,'go',()=>{if(S.spark<n)return;S.spark-=n;S.hold++;Save.now(1);Snd.win();this.board();});b.disabled=S.spark<n;b.classList.add('duneJob');s.append(b);}
    layer(s);
  },
  start(k){
    layer();if(k==='egg')return this.eggs();if(k==='spar')return go(Bout,3);
    const j=this.job={k,n:0,time:fireJobs[k].time,items:[]},p=this.p,free=(x,y)=>!this.hits(x,y,34)&&!this.lava(x,y,60)&&dist(x,y,p.x,p.y)>150;
    if(k==='coal'){j.need=6;while(j.items.length<8){const x=1500+Math.random()*1380,y=860+Math.random()*760;if(free(x,y)&&!j.items.some(q=>dist(q.x,q.y,x,y)<130))j.items.push({x,y,life:26+j.items.length*4});}}
    if(k==='buns'){j.need=3;j.items=[[2360,560],[2820,1120],[2180,1590],[1560,760],[2700,1430]].sort(()=>Math.random()-.5).slice(0,3).map(([x,y],i)=>({x,y,i}));}
    if(k==='hop'){j.need=4;j.items=FIRE_PADS.map(q=>({x:q[2],y:q[3]}));}
    this.refresh();toast(fireJobs[k].icon+' '+t(...fireJobs[k].info));
  },
  stop(ok,msg){const j=this.job;this.job=null;if(ok)this.pay(fireJobs[j.k].pay);else{Snd.bad();toast(msg);}this.refresh();if(ok&&this.cost()&&S.spark>=this.cost())setTimeout(()=>scene===this&&!this.job&&toast('🔨 '+t('✨ хүрэлцлээ! ','Enough ✨! ')+t(volStops[S.vol][2],volStops[S.vol][3])),900);},
  jobTick(dt){
    const j=this.job;if(!j)return;const p=this.p;j.time-=dt;if(j.time<=0)return this.stop(0,t('Амжсангүй. Самбараас дахин оролдоорой.','Too late. Try again from the board.'));
    for(const q of j.items){if(q.off)continue;if(q.life&&(q.life-=dt)<=0){q.off=2;continue;}if(this.fly||dist(q.x,q.y,p.x,p.y)>62)continue;q.off=1;j.n++;Snd.tone(620+j.n*90,.2,'triangle',.18);this.pop(j.k==='coal'?'🪨 +1':j.k==='buns'?t('🥟 Баярлалаа!','🥟 Thank you!'):'🚩',q.x,q.y-90);if(j.n>=j.need)return this.stop(1);}
    if(j.items.filter(q=>!q.off).length<j.need-j.n)this.stop(0,t('Нүүрс хөрчихлөө. Дахиад!','The coals went cold. Try again!'));
  },
  eggs(){
    const s=this.panel('🥚 '+t('Рашааны өндөг','Spring eggs'),t('Зүү НОГООН дээр ирэхэд гарга. 2 удаа алдвал дуусна.','Lift it out when the marker is on GREEN. Two misses and it is over.')),v=this.stage(),c=v.getContext('2d'),status=el('p','lead'),q=this.mini={panel:s,u:0,n:0,miss:0};
    q.lift=()=>{if(q.won||q.wait>0)return;const ok=q.u>.62&&q.u<.8;q.wait=.7;if(ok){q.n++;Snd.good();}else{q.miss++;Snd.bad();}q.last=ok?t('Төгс!','Perfect!'):q.u<.62?t('Шингэн байна','Still runny'):t('Чулуу болчихож','Hard as a rock');status.textContent=`🥚 ${q.n}/3 · 💔 ${q.miss}/2 · ${q.last}`;q.u=0;
      if(q.n>=3||q.miss>=2){q.won=true;const ok=q.n>=3;setTimeout(()=>{if(!s.isConnected)return;this.mini=null;layer();ok?this.pay(4):toast(t('Самбараас дахин оролдоорой.','Try again from the board.'));this.refresh();},900);}};
    q.tick=dt=>{const T=G.t;q.wait=Math.max(0,(q.wait||0)-dt);if(!q.won&&!q.wait){q.u+=dt*(.34+q.n*.09);if(q.u>=1)q.lift();}this.sky(c,'#7a3a5a','#ffb07a','#6b4a50');disc(c,280,214,190,56,'#4a3038',6);disc(c,280,210,176,48,'#6fc6d0',0);const y=212+Math.sin(T*3)*5;blob(c,`M254 ${y} Q254 ${y-56} 280 ${y-58} Q306 ${y-56} 306 ${y} Q280 ${y+14} 254 ${y}Z`,q.u>.8?'#c9a890':'#fff6ea',5);for(let i=0;i<8;i++){const u=(T*.9+i/8)%1;c.globalAlpha=1-u;disc(c,160+i*34,226-u*30,4+u*4,4+u*3,'#e6ffff',2);}c.globalAlpha=1;rr(c,90,26,380,22,9,'#17122b',4);rr(c,94+372*.62,30,372*.18,14,4,'#5fd6a4',0);disc(c,94+372*Math.min(1,q.u),37,8,13,'#ffc93c',3);drawCat(c,'hero',500,290,.56,{t:T,flip:1,pose:{mouth:'smile'}});};
    s.append(v,status,btn('🥄 '+t('Гарга','Lift out'),'go',q.lift));q.tick(0);
  },

  // ---------- every frame ----------
  lava(x,y,pad=0){
    if(Math.abs(x-lavaMid(y))<LAVA+pad&&!(S.vol>1&&Math.abs(y-1250)<52-Math.min(20,pad*.3)))return true;
    return FIRE_POOLS.some(([a,b,w,h])=>((x-a)/(w+pad))**2+((y-b)/(h+pad*.7))**2<1);
  },
  hits(x,y,pad=20){
    for(const [k,a,b] of fireProps){const r=FIRE_SOLID[k],dx=x-a,dy=(y-b)*1.5,d=Math.hypot(dx,dy);if(d<r+pad)return [dx/(d||1),dy/(d||1)/1.5,r+pad-d];}
    for(const [a,b,r] of [[FIRE_ARENA[0],FIRE_ARENA[1]+10,S.vol>20?120:218],[FIRE_GYM[0]+70,FIRE_GYM[1]-10,54],[FIRE_FORGE[0],FIRE_FORGE[1]-10,66],[FIRE_SHOP[0],FIRE_SHOP[1]-26,104],...FIRE_VENTS.map(q=>[q[0],q[1]-6,40])]){const dx=x-a,dy=(y-b)*1.5,d=Math.hypot(dx,dy);if(d<r+pad)return [dx/(d||1),dy/(d||1)/1.5,r+pad-d];}
    return null;
  },
  scorch(m){const p=this.p;[p.x,p.y]=this.safe;this.fly=null;this.pals=[[p.x-78,p.y+8],[p.x+78,p.y+8]];S.hp=Math.max(12,S.hp-6);this.heat=Math.min(80,this.heat+18);this.burn=1;Snd.hit(.3,.4,0,900);Snd.meow(1.4);this.pop('🔥 '+(m||t('АЙЙ!','OW!')),p.x,p.y-110);hud();},
  body(dt){
    const p=this.p;this.cool=FIRE_SPRINGS.some(([x,y,r])=>dist(x,y,p.x,p.y)<r+34)||S.vol>8&&dist(FIRE_SHOP[0],FIRE_SHOP[1]+60,p.x,p.y)<110;
    if(p.moving){S.food=Math.max(0,S.food-.26*dt);S.en=Math.max(0,S.en-.2*dt);}S.warm=Math.max(S.warm,85);
    const calm=S.vol>20,near=this.lava(p.x,p.y,90);this.heat=clamp(this.heat+(this.cool?-28:calm?-6:[1.15,.8,.58,.4][S.plate]*(near?2.4:1)*(S.vol===16||S.vol===17?.4:1))*dt,0,100);
    if(this.heat>=100){const q=[...FIRE_SPRINGS].filter(q=>S.vol<2===q[0]<720).sort((a,b)=>dist(a[0],a[1],p.x,p.y)-dist(b[0],b[1],p.x,p.y))[0];p.x=q[0];p.y=q[1]+q[2]*.62+30;this.heat=35;S.hp=Math.max(0,S.hp-16);this.pals=[[p.x-78,p.y+8],[p.x+78,p.y+8]];Snd.bad();toast(t('🥵 Халуунд ухаан алдлаа. Найзууд чинь рашаан руу чирж ирэв.','🥵 You passed out from the heat. Your friends dragged you to a spring.'));}
    this.tick+=dt;if(this.tick<.35)return;this.tick=0;hud();const g=this.goal();if($('goal').textContent!==g)$('goal').textContent=g;
    const low=Math.min(S.food,S.en);if(low<25&&!this.warned){this.warned=true;toast(S.food<25?t('🍖 Өлсөж байна! Мухлаг руу яв','🍖 Hungry! Go to the shop'):t('⚡ Ядарлаа! Рашаанд амар','⚡ Worn out! Rest at a spring'));}if(low>40)this.warned=false;
  },
  update(dt){
    if($('layer').children.length){setAct(null);if(this.mini?.panel.isConnected)this.mini.tick?.(dt);return;}
    this.mini=null;const p=this.p,m=move(),T=G.t;for(const f of this.fx)f.t+=dt;this.fx=this.fx.filter(f=>f.t<1.3);this.burn=Math.max(0,this.burn-dt);this.shake=Math.max(0,this.shake-dt*.5);
    if(this.fly){const f=this.fly;f.u+=dt/f.d;const u=Math.min(1,f.u);p.x=lerp(f.a[0],f.b[0],u);p.y=lerp(f.a[1],f.b[1],u);p.moving=false;p.flip=f.b[0]<f.a[0];if(f.u>=1){this.fly=null;this.safe=S.vol===1&&this.lava(p.x,p.y)?this.safe:[p.x,p.y];Snd.hit(.1,.2,0,500);}}
    else{
      const sp=S.en<8?130:215;p.x=clamp(p.x+m.x*sp*dt,50,VOL_W-50);p.y=clamp(p.y+m.y*sp*.88*dt,120,VOL_H-40);p.moving=!!(m.x||m.y);if(m.x)p.flip=m.x<0;const h=this.hits(p.x,p.y);if(h){p.x+=h[0]*(h[2]+.5);p.y+=h[1]*(h[2]+.5);}
      if(S.vol===0&&p.x>700)p.x=700;
      if(this.lava(p.x,p.y)){
        // On the river the stones carry him; anywhere else the edge of the lava simply stops him.
        const river=Math.abs(p.x-lavaMid(p.y))<LAVA,on=S.vol===1&&river&&fireStones.find(q=>stoneUp(q)>.35&&dist(q.x,(q.y),p.x,p.y+(p.y-q.y)*.3)<52);
        if(on){if(on.k===2||on.k===3)this.safe=[on.x,on.y];if(on.k===2&&padBlow(on.r)<.28){const to=fireStones.find(q=>q.k===3&&q.r===on.r);this.launch([to.x,to.y],1);}}
        else if(river&&S.vol<2){if(S.vol===1&&Math.abs(p.x-lavaMid(p.y))<LAVA-20)return this.scorch();if(S.vol===1&&!p.moving)return this.scorch();}
        else{p.x=this.last?.[0]??p.x;p.y=this.last?.[1]??p.y;}
      }else{this.last=[p.x,p.y];if(!this.lava(p.x,p.y,16))this.safe=[p.x,p.y];}
      if(S.vol>1)FIRE_PADS.forEach(([a,b,x,y],i)=>{if(!this.fly&&dist(a,b,p.x,p.y)<44&&padBlow(i)<.28)this.launch([x,y],1.25);});
    }
    this.pals.forEach((q,i)=>{const s=i?1:-1,x=p.x+s*(p.flip?-80:80),y=p.y+9,k=1-Math.exp(-dt*(this.fly?6:3.4));q[0]+=(x-q[0])*k;q[1]+=(y-q[1])*k;});
    this.body(dt);if(depleted())return;this.jobTick(dt);if(scene!==this||$('layer').children.length||this.fly)return;
    if(S.vol===0&&p.x>610)return this.shore();
    if(S.vol===1&&p.x>lavaMid(p.y)+LAVA+16){this.reward(4,3);return talk([fireSay('guuba','Миний үс өрөөсөн тийшээ зогсчихлоо.','My fur is all standing up on one side.',{mouth:'open'}),fireSay('mice','Бид гүүр барьчихлаа! Та нар яагаад нисээд байгаа юм?','We built a bridge! Why were you all flying?'),fireSay('hero','…','…',{mouth:'flat',lid:.5})],()=>this.step(2));}
    const a=this.near();a?setAct(a[0],a[1]):setAct(null);
  },
  launch(to,d){this.fly={a:[this.p.x,this.p.y],b:to,u:0,d};Snd.hit(.5,.3,0,1500);Snd.tone(240,.6,'sine',.14,0,500);this.pop('💨',this.p.x,this.p.y-60);setAct(null);},
  near(){
    const p=this.p,o=[],n=S.vol,add=(x,y,r,l,f,w=0)=>{const d=dist(p.x,p.y,x,y);if(d<r)o.push([l,f,d/r+w]);};if(this.job)return null;const D=[FIRE_DOOR[0],FIRE_DOOR[1]+10],G_=[FIRE_GYM[0],FIRE_GYM[1]+60],F=[FIRE_FORGE[0],FIRE_FORGE[1]+70],B=[FIRE_SHOP[0],FIRE_SHOP[1]+60],c=this.cost(),pay=(l,f)=>S.spark>=c?add(...l,120,f[0]+(c?` · ✨${c}`:''),f[1],-1):0;
    if(n===2)add(...D,130,t('📜 Бүртгүүлэх','📜 Sign up'),()=>this.signUp(),-1);
    if(n===3)add(...G_,130,t('🥁 Ярих','🥁 Talk'),()=>this.meetTsog(),-1);
    if(n===4)add(...G_,130,t('⚖️ Дасгал','⚖️ Train'),()=>this.balance(),-1);
    if(n===5)pay(F,['⚒️ '+t('Давтах','Forge'),()=>this.forge()]);if(n===6)pay(B,['🔥 '+t('Зуух','Oven'),()=>this.oven()]);if(n===7)pay(G_,['🪨 '+t('Өргөх','Lift'),()=>this.lift()]);
    if(n===8)add(...B,130,t('🥟 Мухлагаа нээх','🥟 Open the shop'),()=>this.openShop(),-1);
    if(n===9||n===11||n===14)add(...D,130,t('🤼 Барилдах','🤼 Wrestle'),()=>go(Bout,n===9?0:n===11?1:2),-1);
    if(n===10)add(2730,1010,140,t('♨️ Рашаанд орох','♨️ Get in'),()=>this.spring(),-1);
    if(n===12)add(2250,330,130,t('👂 Чагнах','👂 Listen'),()=>this.rumble(),-1);
    if(n===13)FIRE_VENTS.forEach(([x,y],i)=>{if(!(S.vent>>i&1))add(x,y+50,105,t('🔧 Нээх','🔧 Open'),()=>this.valve(i),-1);});
    if(n===15)add(...G_,130,t('🥁 Суух','🥁 Sit down'),()=>this.tsogTells(),-1);
    if(n===16)add(2760,390,130,t('🐟 Хартай суух','🐟 Sit with Har'),()=>this.twoFish(),-1);
    if(n===17)add(...B,130,t('🌙 Унтах','🌙 Sleep'),()=>this.sleep(),-1);
    if(n===18)add(...D,130,t('🏆 Финал','🏆 The final'),()=>this.final(),-1);
    if(n===19)add(...D,170,t('🏃 Гүй!','🏃 Run!'),()=>go(Escape),-1);if(n===20)add(...D,170,'…',()=>go(Farewell),-1);
    if(n===21)add(...B,130,t('Ойртох','Come closer'),()=>this.bowl(),-1);if(n===22)add(...D,150,t('Хаалга','The gate'),()=>this.gateOpen(),-1);if(n>=VOL_END)add(...D,150,t('🌙 Шөнийн тал','🌙 The Night Steppe'),enterSteppe,-1);
    if(n>8&&(n<18||n===18||n>=VOL_END))add(...B,120,t('🥟 Хооллож амрах','🥟 Eat and rest'),()=>{gain({food:100,en:100});this.heat=0;Snd.good();this.pop('🥟 🛏️',p.x,p.y-100);Save.now(1);},.5);
    if(n>2&&(n<16||n>=VOL_END))add(...FIRE_BOARD,84,t('📋 Самбар','📋 Job board'),()=>this.board());
    if(n<9&&S.food<65)add(...B,120,t('🥟 Идэх','🥟 Eat'),()=>{gain({food:80-S.food});Snd.good();this.pop('🥟',p.x,p.y-100);},.6);
    if(S.food<45&&n<2)add(560,1050,110,t('🥚 Өндөг идэх','🥚 Eat an egg'),()=>{gain({food:40});Snd.good();});
    if(S.en<45)for(const [x,y,r] of FIRE_SPRINGS)add(x,y,r+44,t('♨️ Амрах','♨️ Rest'),()=>{gain({en:75-S.en});Snd.good();this.pop('♨️',p.x,p.y-100);},.4);
    if(n>3&&(n<14||n>=VOL_END)&&![4,7].includes(n))add(...G_,110,t('Ярих','Talk'),()=>talk([S.gone?fireSay('tsog','Би бөмбөрөө цохисоор л байна. Холоос ч сонсогдоно.','I keep beating the drum. It carries a long way.'):pick([fireSay('tsog','Уналт бол алдаа биш. Боссонгүй л бол алдаа.','A fall is no mistake. Not getting up is.'),fireSay('tsog','Хар барилдахдаа хэзээ ч түрүүлж хөдөлдөггүй байсан. Залхуурсан юм шиг байгаа юм.','When Har wrestled he never moved first. I think he was just lazy.'),fireSay('tsog','Энэ бөмбөр чиний зүрхнээс удаан цохидог. Тэгж цохиж сур.','This drum beats slower than your heart. Learn to beat like it.')])]),.4);
    return o.sort((a,b)=>a[2]-b[2])[0];
  },

  // ---------- picture ----------
  terrain(){
    if(this.land)return this.land;const k=.6,art=el0((VOL_W+400)*k,(VOL_H+400)*k),c=art.getContext('2d');c.scale(k,k);const g=c.createLinearGradient(0,0,VOL_W,VOL_H);g.addColorStop(0,'#6b4650');g.addColorStop(.5,'#7d5254');g.addColorStop(1,'#5d3d4c');c.fillStyle=g;c.fillRect(0,0,VOL_W+400,VOL_H+400);c.translate(200,200);
    let seed=9091;const rand=()=>((seed=seed*16807%2147483647)/2147483647);c.lineCap=c.lineJoin='round';
    for(let i=0;i<70;i++){const x=rand()*VOL_W,y=rand()*VOL_H,r=70+rand()*170,q=c.createRadialGradient(x,y,4,x,y,r);q.addColorStop(0,['#a86a5055','#4a304455','#c9865a33'][i%3]);q.addColorStop(1,'#00000000');c.fillStyle=q;c.fillRect(x-r,y-r,r*2,r*2);}
    // Cooled plates with a little fire still showing between them.
    for(let i=0;i<120;i++){let x=rand()*VOL_W,y=rand()*VOL_H,a=rand()*6.28;const p=[[x,y]];for(let j=0;j<5;j++){a+=(rand()-.5)*1.4;x+=Math.cos(a)*(26+rand()*40);y+=Math.sin(a)*(18+rand()*28);p.push([x,y]);}for(const [w,col] of [[9,'#3a2430aa'],[3.4,i%3?'#e8683c99':'#4a2c38']]){c.strokeStyle=col;c.lineWidth=w;c.beginPath();p.forEach((q,j)=>j?c.lineTo(...q):c.moveTo(...q));c.stroke();}}
    for(let i=0;i<420;i++){const x=rand()*VOL_W,y=rand()*VOL_H,r=3+rand()*9;disc(c,x,y+2,r,r*.6,'#3f2835aa',0);disc(c,x,y,r,r*.6,['#94686a','#b07a68','#7a545e'][i%3],0);}
    // Trodden paths between the places people use.
    c.strokeStyle='#b98668';c.lineWidth=74;c.globalAlpha=.5;for(const p of [[[60,1250],[700,1250]],[[1400,1250],[1720,1330],[2000,1340],[2560,1410]],[[1720,1330],[1800,1000],[1900,800]],[[1900,810],[2200,720],[2520,730]],[[2520,730],[2700,560],[2760,390]],[[2000,1340],[2180,1160],[2500,1050],[2730,1010],[2560,730]]]){c.beginPath();p.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.stroke();}c.globalAlpha=1;
    const lava=(d,col,w=0)=>{if(w){c.lineWidth=w;c.strokeStyle=col;c.stroke(d);}else{c.fillStyle=col;c.fill(d);}},river=w=>{const d=new Path2D();for(let y=-200;y<=VOL_H+200;y+=20)d.lineTo(lavaMid(y)-w-Math.sin(y*.05)*7,y);for(let y=VOL_H+200;y>=-200;y-=20)d.lineTo(lavaMid(y)+w+Math.sin(y*.06)*7,y);d.closePath();return d;},pool=([x,y,w,h],e)=>{const d=new Path2D();for(let i=0;i<=40;i++){const a=i*.15708,q=e+.04*Math.sin(a*5+x)+.03*Math.sin(a*9);d.lineTo(x+Math.cos(a)*w*q,y+Math.sin(a)*h*q);}d.closePath();return d;};
    for(const f of [e=>river(LAVA+(e-1)*110),...FIRE_POOLS.map(q=>e=>pool(q,e))]){lava(f(1.14),'#38222e');lava(f(1.06),'#5a2c30');lava(f(1),'#c9402a');lava(f(.93),'#f0702c');lava(f(.8),'#ff9a3c');}
    c.save();c.clip(river(LAVA*.86));for(let i=0;i<150;i++){const y=rand()*VOL_H,x=lavaMid(y)+(rand()*2-1)*LAVA*.84,w=18+rand()*46;c.fillStyle=i%3?'#ffc35a99':'#d8502c99';c.beginPath();c.ellipse(x,y,w,5+rand()*9,.1,0,7);c.fill();}c.restore();
    for(const [x,y,r] of FIRE_SPRINGS){disc(c,x,y,r*1.16,r*.74,'#4a3038',0);for(let i=0;i<16;i++){const a=i*.3927;disc(c,x+Math.cos(a)*r*1.05,y+Math.sin(a)*r*.66,13+i%3*3,10,['#a08890','#857078','#b89c9c'][i%3],3);}disc(c,x,y,r*.94,r*.56,'#4fa8b8',0);disc(c,x-r*.12,y-r*.06,r*.72,r*.4,'#7fd6d8',0);}
    disc(c,FIRE_ARENA[0],FIRE_ARENA[1]+60,300,150,'#a87a62',0);disc(c,FIRE_HILL[0],FIRE_HILL[1]+50,190,96,'#4f3442',0);disc(c,FIRE_HILL[0],FIRE_HILL[1]+30,176,84,'#8f6a68',0);return this.land=art;
  },
  cover:{column:[52,120],arena:[230,200],shop:[116,170],forge:[80,130],gate:[80,140]},
  prop(c,key,x,y,s=1){c.save();const q=this.cover[key],p=this.p;if(q&&p.y<y&&p.y>y-q[1]&&Math.abs(p.x-x)<q[0])c.globalAlpha*=.42;Embers.draw(c,key,x,y,s);c.restore();},
  light(n){return n===16||n===17?['#7a78c0','#8f6fae','#b97a90']:n>20?['#c4bcd0','#cfc2cc','#d8c8c8']:['#ffd9c9','#ffe3cf','#ffc9b0'];},
  draw(){
    const c=cx,p=this.p,T=G.t,z=clamp(Math.min(W/490,H/760),.58,1.45),posing=PhotoMode.active(),n=S.vol,j=this.job,sh=this.shake>0?Math.sin(T*70)*this.shake*8:0;
    c.fillStyle='#6b4650';c.fillRect(0,0,W,H);c.save();if(posing)PhotoMode.frame(c,W/2,H*.55-51*z);c.translate(W/2+sh,H*.55);c.scale(z,z);c.translate(-p.x,-p.y);
    const land=this.terrain(),lw=VOL_W+400,lh=VOL_H+400,x0=p.x-W/(2*z),x1=p.x+W/(2*z),y0=p.y-H*.55/z,y1=y0+H/z,vw=x1-x0,vh=y1-y0,tiles=f=>{for(let a=Math.floor((x0+200)/lw);a<=Math.floor((x1+200)/lw);a++)for(let b=Math.floor((y0+200)/lh);b<=Math.floor((y1+200)/lh);b++)f(a,b);};
    if(!window.meshGame?.ground(c,x0,y0,vw,vh,tile=>tiles((a,b)=>tile('fire'+a+','+b,land,a*lw-200,b*lh-200,lw,lh,a%2,b%2))))tiles((a,b)=>{c.save();c.translate((a+(a%2?1:0))*lw-200,(b+(b%2?1:0))*lh-200);c.scale(a%2?-1:1,b%2?-1:1);c.drawImage(land,0,0,lw,lh);c.restore();});
    const vis=(x,y,w=170,h=300)=>x>x0-w&&x<x1+w&&y>y0-40&&y<y1+h,L=[],put=(y,f)=>L.push([y,f]),at=(k,x,y,s=1,w=170,h=300)=>vis(x,y,w,h)&&put(y,()=>this.prop(c,k,x,y,s));
    // Moving light on the lava, and its bubbles.
    c.save();c.globalCompositeOperation='lighter';for(let i=0;i<9;i++){const y=y0+((i*223+T*20-y0)%(vh+300)+vh+300)%(vh+300)-150,x=lavaMid(y)+Math.sin(i*7)*220,g=c.createRadialGradient(x,y,4,x,y,150);g.addColorStop(0,'#ff9a3c44');g.addColorStop(1,'#00000000');c.fillStyle=g;c.fillRect(x-150,y-150,300,300);}c.restore();
    for(let i=0;i<26;i++){const y=(i*331)%VOL_H,x=i<18?lavaMid(y)+Math.sin(i*5)*250:FIRE_POOLS[i%6][0]+Math.sin(i)*50,Y=i<18?y:FIRE_POOLS[i%6][1],u=(T*.6+i*.37)%1;if(!vis(x,Y,30,30))continue;c.globalAlpha=1-u;disc(c,x,Y-u*8,6+u*15,(6+u*15)*.55,'#ffd27a',2.5);c.globalAlpha=1;}
    if(n===1)for(const q of fireStones){const u=stoneUp(q);if(u<.05||!vis(q.x,q.y))continue;const soon=(T*.9+q.a)%4.8>2.3&&q.k!==2&&q.k!==3,b=Math.sin(T*2+q.a)*2+(1-u)*14;c.globalAlpha=Math.min(1,u*1.4);disc(c,q.x,q.y+12+b,50*u+4,25*u+2,'#7a2a20',0);disc(c,q.x,q.y+b,47*u+4,23*u+2,soon?(T*8|0)%2?'#c9503c':'#a0443c':'#5b4652',5);disc(c,q.x-9,q.y-5+b,24*u,8*u,soon?'#ff9a6a':'#8f7480',0);c.globalAlpha=1;if(q.k===2)this.geyser(c,q.x,q.y,padBlow(q.r),T);}
    if(n>1&&vis(1050,1250,420,120)){for(let x=720;x<1390;x+=26){blob(c,`M${x} 1206 l23 0 l0 88 l-23 0Z`,x/26%2<1?'#a5744a':'#8f6240',3);}for(const y of [1204,1294])line(c,[[716,y],[1392,y]],6,'#6b4630');}
    if(n>1)FIRE_PADS.forEach(([x,y,a,b],i)=>{if(vis(x,y)){disc(c,x,y+4,52,27,'#3f2835',0);disc(c,x,y,48,24,'#8f7480',5);disc(c,x,y,27,13,'#4a2c38',3);this.geyser(c,x,y,padBlow(i),T);const q=Math.atan2(b-y,a-x);c.save();c.translate(x+Math.cos(q)*70,y+Math.sin(q)*44);c.rotate(q);blob(c,'M15 0 L-9 -11 L-4 0 L-9 11Z','#fff1d8',3);c.restore();}});
    if(n===13||n>13)FIRE_VENTS.forEach(([x,y],i)=>{at('vent',x,y);if(vis(x,y))put(y+1,()=>{const open=S.vent>>i&1;for(let k=0;k<(open?6:2);k++){const u=(T*(open?.7:.3)+k/6)%1;c.globalAlpha=.5*(1-u);disc(c,x+Math.sin(k*4+T)*12*u,y-56-u*(open?130:30),10+u*26,8+u*22,'#fff',0);}c.globalAlpha=1;});});
    for(const [k,x,y] of fireProps)at(k,x,y);at(n>20?'ruin':'arena',FIRE_ARENA[0],FIRE_ARENA[1]+100,1,330,420);if(n>21)at('gate',FIRE_ARENA[0],FIRE_ARENA[1]+130,1);at('drum',FIRE_GYM[0]+70,FIRE_GYM[1]);at('forge',...FIRE_FORGE);at('shop',...FIRE_SHOP);if(n>2)at('board',FIRE_BOARD[0],FIRE_BOARD[1]-20);
    if(vis(...FIRE_SHOP))put(FIRE_SHOP[1]+1,()=>{if(n>8)text(c,t('Хар муур мухлаг','Black Cat Buns'),FIRE_SHOP[0],FIRE_SHOP[1]-198,17,'#fff6d7');if(n>8)for(let k=0;k<3;k++)mouse(c,FIRE_SHOP[0]-70+k*66,FIRE_SHOP[1]+12+k%2*6,.6,{t:T+k,k,hat:k===1});if(S.gone&&n>21){disc(c,FIRE_SHOP[0]+100,FIRE_SHOP[1]+18,20,7,'#7fb4d8',4);bz(c,FIRE_SHOP[0]+100,FIRE_SHOP[1]+12,.6);}});
    for(const [x,y,r] of FIRE_SPRINGS)if(vis(x,y))put(y+r*.6,()=>{for(let i=0;i<5;i++){const u=(T*.25+i/5)%1;c.globalAlpha=.34*(1-u);disc(c,x+Math.sin(i*3+T*.6)*r*.5,y-u*100,16+u*24,11+u*17,'#fff',0);}c.globalAlpha=1;});
    if(vis(...FIRE_GYM))put(FIRE_GYM[1]+20,()=>drawCat(c,'tsog',FIRE_GYM[0]-26,FIRE_GYM[1]+20,.56,{t:T,flip:p.x<FIRE_GYM[0],pose:n===21||n===22?{mouth:'sad',lid:.3}:{ly:-70+Math.max(0,Math.sin(T*3))*26,mouth:'flat'}}));
    if(n<21&&vis(FIRE_DOOR[0]+110,FIRE_DOOR[1]))put(FIRE_DOOR[1]-20,()=>{wrestler(c,FIRE_DOOR[0]+130,FIRE_DOOR[1]-20,.62,{t:T,k:0,flip:1});if(n>8)wrestler(c,FIRE_DOOR[0]-150,FIRE_DOOR[1]-16,.6,{t:T,k:1});});
    if(n===12)put(330,()=>{});if(n===16){if(vis(2760,340)){put(330,()=>{Desert.flame(c,2760,336,.9,T);disc(c,2760,340,30,9,'#4a3038',4);});if(!S.gone)put(340,()=>drawCat(c,'har',2690,346,.46,{t:T,act:'sit',pose:{mouth:'smile',lid:.4}}));}}
    if(n>=VOL_END&&vis(2070,790))put(790,()=>wrestler(c,2070,790,.86,{t:T,k:2,mode:'rest',cold:1,flip:1}));
    if(j)j.items.forEach(q=>{if(q.off||!vis(q.x,q.y))return;put(q.y,()=>{if(j.k==='coal'){const u=clamp(q.life/14,.25,1);Forms?.halo?.(c,q.x,q.y-10,46,'#ff8a3c',u);blob(c,`M${q.x-20} ${q.y} L${q.x-12} ${q.y-20} L${q.x+8} ${q.y-24} L${q.x+22} ${q.y-6} L${q.x+12} ${q.y+5}Z`,u>.6?'#ff8a3c':'#a84a38',4);}else if(j.k==='buns'){wrestler(c,q.x,q.y,.58,{t:T+q.i,k:q.i%2,flip:p.x<q.x});disc(c,q.x+30,q.y-112,24,20,'#fff',4);bz(c,q.x+30,q.y-104,.7);}else{line(c,[[q.x,q.y],[q.x,q.y-64]],5,'#8a5a3a');blob(c,`M${q.x} ${q.y-64} Q${q.x+26} ${q.y-70+Math.sin(T*5)*5} ${q.x+44} ${q.y-54} L${q.x} ${q.y-38}Z`,'#ff5a4a',4);}});});
    if(!posing){
      const h=this.fly?Math.sin(Math.min(1,this.fly.u)*Math.PI)*170:0,pal=(q,w)=>put(q[1],()=>drawCat(c,w,q[0],q[1]-h*.8,.39,{t:T,flip:p.flip,act:p.moving&&!this.fly?'walk':undefined,m:T*13,amt:1,pose:{mouth:n>20?'sad':this.fly?'open':'smile'}}));
      if(!harAway()&&n!==16)pal(this.pals[0],'har');if(S.guuba)pal(this.pals[1],'guuba');
      put(p.y+(this.fly?300:0),()=>{if(this.fly)disc(c,p.x,p.y,30,10,'#2a142055',0);c.save();c.translate(p.x,p.y-h);if(this.fly)c.rotate(this.fly.u*6.28*(p.flip?-1:1));drawCat(c,'hero',0,0,.53,{t:T,act:this.fly?'duck':p.moving?'walk':'sit',flip:p.flip,m:T*12,noShadow:!!this.fly,pose:n>20&&n<VOL_END?{mouth:'sad',lid:.3}:undefined});c.restore();if(this.burn>0)for(let i=0;i<4;i++)Desert.flame(c,p.x-18+i*12,p.y-10,.3,T+i);if(j?.k==='buns')bz(c,p.x,p.y-116+Math.sin(T*6)*3,1);});
    }else put(p.y,()=>PhotoMode.group(c,p.x,p.y,.53,T));
    const [x,y]=this.target(),d=dist(x,y,p.x,p.y);if(!posing){disc(c,x,y+8,52,24,'#ffe25a40',0);c.strokeStyle='#ffb52e';c.lineWidth=4;c.beginPath();c.ellipse(x,y+8,52,24,0,0,7);c.stroke();}
    L.sort((a,b)=>a[0]-b[0]);for(const q of L)q[1]();for(const f of this.fx){c.globalAlpha=Math.min(1,(1.3-f.t)*2);text(c,f.s,f.x,f.y-f.t*38,23,'#ffffff');}c.globalAlpha=1;
    c.globalCompositeOperation='multiply';const g=c.createLinearGradient(x0,y0,x1,y1);this.light(n).forEach((q,i)=>g.addColorStop([0,.6,1][i],q));c.fillStyle=g;c.fillRect(x0,y0,vw,vh);c.globalCompositeOperation='lighter';
    for(const [X,Y,r,a] of [...fireProps.filter(q=>q[0]==='lantern').map(q=>[q[1],q[2]-50,130,.28]),[FIRE_FORGE[0],FIRE_FORGE[1]-40,150,.3],[FIRE_SHOP[0],FIRE_SHOP[1]-60,190,.2],...(n===16?[[2760,310,200,.4]]:[])]){if(!vis(X,Y+r,r,r*2))continue;const h=c.createRadialGradient(X,Y,2,X,Y,r);h.addColorStop(0,`rgba(255,180,90,${a+Math.sin(T*5+X)*.03})`);h.addColorStop(1,'rgba(255,120,40,0)');c.fillStyle=h;c.fillRect(X-r,Y-r,r*2,r*2);}c.globalCompositeOperation='source-over';
    const ash=n>20;for(let i=0;i<40;i++){const X=x0+((i*271+T*(18+i%5*7)-x0)%vw+vw)%vw,Y=y0+((i*157+T*(ash?26+i%4*8:-(34+i%4*14))-y0)%vh+vh)%vh;c.globalAlpha=ash?.7:.4+.5*Math.sin(T*3+i)**2;disc(c,X,Y,1.6+i%3*.8,1.6+i%3*.8,ash?'#e6dfe4':'#ffb45a',0);}c.globalAlpha=1;c.restore();
    if(posing)return;const e=c.createRadialGradient(W/2,H*.5,Math.min(W,H)*.35,W/2,H*.5,Math.max(W,H)*.72),hot=clamp((this.heat-45)/55,0,1);e.addColorStop(0,'#ff6a3c00');e.addColorStop(1,`rgba(${n>20?'90,80,110':'200,50,20'},${.22+hot*.55})`);c.fillStyle=e;c.fillRect(0,0,W,H);if($('layer').children.length)return;
    const top=H*.55-142*z;if(this.cool&&this.heat>2)text(c,t('♨️ Сэрүүцэж байна','♨️ Cooling down'),W/2,top,18,'#c9f6f2');else if(this.heat>70)text(c,t('🥵 Халуун! Рашаан хай','🥵 Too hot! Find a spring'),W/2,top,18,'#ffb0a0');
    if(d>84&&!this.fly){const a=Math.atan2(y-p.y,x-p.x),r=Math.min(d*z,W*.34,H*.23,147),X=W/2+Math.cos(a)*r,Y=H*.55+Math.sin(a)*r;c.save();c.translate(X,Y);c.rotate(a);blob(c,'M18 0 L-12 -13 L-6 0 L-12 13Z','#ffd358',4);c.restore();text(c,Math.ceil(d/10)+' м',X,Y+29,15);}drawJoy();
  },
  geyser(c,x,y,u,T){if(u>2.1)for(let i=0;i<4;i++){const v=(T*2+i/4)%1;disc(c,x-14+i*9,y-v*16,3+v*3,3+v*2,'#ffffffcc',0);}if(u<.7)for(let i=0;i<8;i++){const v=(u*1.6+i/9)%1;c.globalAlpha=(1-v)*(1-u);disc(c,x+Math.sin(i*5)*12,y-v*170,12+v*18,11+v*16,'#fff',0);}c.globalAlpha=1;}
};

const FIRE_GATE=[1682,1392];
function fireGate(c,x,y,T){c.save();c.translate(x,y);disc(c,0,2,56,13,'#1a173366',0);Embers.draw(c,'portal',0,0,1);for(let i=0;i<7;i++){const u=(T*.5+i/7)%1;c.globalAlpha=1-u;disc(c,Math.sin(i*9+T)*22,-20-u*86,2.8,2.8,'#ffc35a',0);}c.globalAlpha=1;text(c,t('Галт уулын арена','Volcano Arena'),0,-154,20,'#ffe0b0');c.restore();}

// ---------- painted characters ----------
// Fire wrestlers: broad salamanders in an open-chested zodog jacket. k 0 Döl, 1 Och, 2 the champion Khürmen, whose skin is basalt over fire.
// o.mode: idle, l, r, lift, grab, stun, down, bow, rest, high, low. o.w: wind-up 0-1. o.cold: his fire has gone out.
function wrestler(c,x,y,s,o={}){
  const t=o.t||0,k=o.k||0,m=o.mode||'idle',w=o.w??1,b=Math.sin(t*2.2)*2,champ=k===2,fur=champ?o.cold?'#5b5563':'#6b3f3a':['#e8743c','#f0b03c'][k],belly=champ?o.cold?'#77707e':'#ff9a3c':['#ffd9a0','#fff0c0'][k],cloth=['#3f7fc0','#c23a4a','#8a2f3c'][k],lean=(m==='l'?-.24:m==='r'?.24:m==='stun'?Math.sin(t*7)*.1:m==='down'?1.4:m==='bow'?.4:0)*w,low=m==='lift'||m==='low'?16*w:0;
  c.save();c.translate(x,y);disc(c,0,0,62*s,12*s,'#2a142055',0);c.scale(s*(o.flip?-1:1),s);c.rotate(lean);
  blob(c,`M-34 -20 Q-84 -8 ${-104} ${-34+Math.sin(t*3)*8} Q-96 -56 -78 -40 Q-60 -34 -36 -44Z`,fur,5);if(!o.cold)Desert.flame(c,-98,-34+Math.sin(t*3)*8,.36,t);
  for(const q of [-1,1])blob(c,`M${q*14} 0 L${q*10} -36 L${q*42} -40 L${q*48} -6 Q${q*46} 4 ${q*14} 0Z`,fur,5);
  c.translate(0,low);blob(c,'M-50 -30 Q-62 -84 -36 -112 L36 -112 Q62 -84 50 -30 Q0 -12 -50 -30Z',fur,6);blob(c,'M-28 -30 Q-36 -74 -16 -100 L16 -100 Q36 -74 28 -30 Q0 -20 -28 -30Z',belly,0);
  blob(c,'M-50 -80 Q-56 -114 -30 -116 L-20 -112 Q-30 -88 -36 -62Z',cloth,4);blob(c,'M50 -80 Q56 -114 30 -116 L20 -112 Q30 -88 36 -62Z',cloth,4);blob(c,'M-50 -44 Q0 -28 50 -44 L48 -26 Q0 -10 -48 -26Z',cloth,4);
  const up=m==='high'?-52*w:m==='lift'||m==='low'?34*w:m==='bow'?-20:0;for(const q of [-1,1])blob(c,`M${q*42} -106 Q${q*80} ${-96+up*.5} ${q*78} ${-62+up} Q${q*70} ${-46+up} ${q*58} ${-60+up} Q${q*56} -80 ${q*38} -84Z`,fur,5);
  c.translate(0,b-116);blob(c,'M-44 0 Q-54 -44 -24 -58 Q0 -66 26 -58 Q58 -42 48 2 Q0 20 -44 0Z',fur,6);blob(c,'M-24 2 Q0 -14 40 0 Q38 14 8 14 Q-18 14 -24 2Z',belly,0);
  if(champ)for(const q of [-1,1])blob(c,`M${q*26} -50 Q${q*54} -60 ${q*52} -88 Q${q*36} -78 ${q*14} -58Z`,'#d9c4a8',5);else blob(c,'M-26 -50 L-8 -84 L10 -62 L24 -82 L30 -48Z',cloth,5);
  for(const X of [-14,22]){if(m==='stun'||m==='down'){line(c,[[X-6,-32],[X+6,-22]],4,OUT);line(c,[[X-6,-22],[X+6,-32]],4,OUT);}else if(m==='rest'){line(c,[[X-8,-27],[X,-23],[X+8,-27]],-4,OUT);}else{disc(c,X,-27,9,10,champ?'#ffe07c':'#ffffff',4);disc(c,X+2,-26,4,6,OUT,0);}}
  if(m!=='rest'&&m!=='stun'&&m!=='down')for(const [a,e] of [[-26,-4],[34,12]])line(c,[[a,champ?-46:-42],[e,-37]],5,OUT);
  if(o.talk&&Math.sin(t*13)>0||m==='high')disc(c,12,-1,13,8,'#7a1f35',4);else line(c,[[-6,-2],[10,3],[28,-3]],-4,OUT);if(champ&&!o.cold){c.globalAlpha=.6+Math.sin(t*4)*.3;for(const q of [[[-36,-10],[-28,-30],[-34,-44]],[[40,-8],[34,-24],[42,-38]]])line(c,q,-4,'#ffc35a');c.globalAlpha=1;}
  c.restore();
}
FACES.dol=port(g=>wrestler(g,40,214,1.05,{t:.4,k:0}));FACES.och=port(g=>wrestler(g,40,214,1.05,{t:.4,k:1}));FACES.khurmen=port(g=>wrestler(g,40,214,1.05,{t:.4,k:2}));
Object.assign(LOOK,{tsog:{s:'#6b1f1c',b:'#b8432f',l:'#ffc48a',ear:'#e08a6a',eye:'#ffd23f',bw:29,top:-106,hip:-38,hs:1.02,arm:1.08,nose:'#7a2f2a',scar:1,tabby:1,scarf:'#2f3a5c'}});CATS.tsog=CATS.tough;

const emberPaint={
  rock(c){blob(c,'M-56 4 L-50 -34 L-20 -62 L22 -58 L52 -28 L58 4Z','#6b5560',6);blob(c,'M-44 -32 L-18 -56 L18 -52 L-6 -34Z','#94808a',0);line(c,[[8,-34],[16,-14],[8,2]],3,'#e8683c');},
  column(c){for(const [x,h] of [[-28,70],[0,120],[26,88]]){rr(c,x-15,-h,30,h+4,3,'#5f4b58',5);blob(c,`M${x-15} ${-h} l8 -8 l16 0 l7 8Z`,'#8f7a86',4);}},
  banner(c){line(c,[[0,0],[0,-120]],7,'#8a5a3a');blob(c,`M0 -118 L46 -112 L40 -90 L48 -66 L0 -60Z`,'#c23a4a',5);disc(c,22,-90,9,9,'#ffc93c',3);},
  lantern(c){rr(c,-14,-34,28,36,4,'#6b5560',5);rr(c,-18,-62,36,28,4,'#ffc35a',5);blob(c,'M-26 -62 L0 -82 L26 -62Z','#4a3642',5);},
  arena(c){blob(c,'M-230 -40 L-216 -190 Q0 -236 216 -190 L230 -40 Q0 40 -230 -40Z','#a87a68',7);disc(c,0,-196,214,44,'#5a3440',6);for(let i=-3;i<4;i++)if(i)blob(c,`M${i*58-17} -20 L${i*58-17} -76 Q${i*58} -100 ${i*58+17} -76 L${i*58+17} -20Z`,'#4a2c38',4);blob(c,'M-42 6 L-42 -88 Q0 -136 42 -88 L42 6Z','#2a1420',6);text(c,t('АРЕНА','ARENA'),0,-150,28,'#ffc93c');},
  ruin(c){blob(c,'M-220 0 L-206 -70 L-170 -96 L-150 -40 L-90 -30 L-60 -60 L-30 -20 L60 -24 L96 -84 L130 -50 L176 -104 L214 -40 L222 0Z','#8f7a80',7);for(let i=0;i<7;i++)disc(c,-150+i*50,2,22,13,'#77646c',4);},
  gate(c){blob(c,'M-66 4 L-60 -120 Q0 -186 60 -120 L66 4 L40 4 L38 -108 Q0 -146 -38 -108 L-40 4Z','#3f3a52',6);blob(c,'M-40 4 L-38 -108 Q0 -146 38 -108 L40 4Z','#0d0b1e',0);},
  portal(c){blob(c,'M-52 4 L-46 -88 Q0 -146 46 -88 L52 4 L32 4 L30 -78 Q0 -112 -30 -78 L-32 4Z','#6b4650',6);blob(c,'M-32 4 L-30 -78 Q0 -112 30 -78 L32 4Z','#f0702c',0);},
  drum(c){disc(c,0,-52,48,50,'#8a3a2a',6);disc(c,0,-52,38,40,'#f3e2c4',4);disc(c,0,-52,10,11,'#c23a4a',0);for(const q of [-1,1])line(c,[[q*34,-14],[q*46,4]],8,'#8a5a3a');},
  forge(c){blob(c,'M-60 4 L-56 -70 L-24 -88 L-20 -130 L20 -130 L24 -88 L56 -70 L60 4Z','#77646c',6);blob(c,'M-28 -8 L-28 -42 Q0 -66 28 -42 L28 -8Z','#ff8a3c',5);},
  shop(c){rr(c,-92,-78,184,82,8,'#a5683c',6);blob(c,'M-108 -78 L-88 -132 L88 -132 L108 -78Z','#c23a4a',6);for(let i=0;i<3;i++)blob(c,`M${-72+i*60} -78 L${-62+i*60} -130 L${-38+i*60} -130 L${-42+i*60} -78Z`,'#fff1d8',0);rr(c,-72,-60,144,34,4,'#ffdc87',4);rr(c,48,-166,26,40,4,'#77646c',5);},
  vent(c){blob(c,'M-46 4 L-26 -52 L26 -52 L46 4Z','#6b5560',6);disc(c,0,-52,26,9,'#2a1420',4);line(c,[[30,-20],[56,-30]],7,'#d8524a');disc(c,58,-31,11,11,'#d8524a',4);},
  board(c){for(const x of [-36,36])line(c,[[x,20],[x,-60]],8,'#8a5a3a');rr(c,-52,-78,104,60,5,'#a5683c',5);for(const x of [-34,0,34])rr(c,x-12,-68,24,32,2,'#fff1d8',2);}
};
const Embers={draw(c,k,x,y,s=1){c.save();c.translate(x,y);c.scale(s,s);if(!window.Ember?.draw(c,k))emberPaint[k]?.(c);c.restore();}};
