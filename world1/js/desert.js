// World 3/6: Цагийн цөл, the Desert of Time. All nine chapters: the stuck sun, the inn that opens tomorrow, the sleeping master, the trials that bring back evening and night, four stars with Har, the hourglass, the Thirteenth Hour and the first morning.
// S.dune: checkpoint 0-40. S.load: stops made with the hourglass. S.hour: the Thirteenth Hour is beaten (1) or invited (2). S.hourTry: lost fights. S.duneDark: night, once time moves again. S.trail: half-buns found on Har's trail. S.quilt: his blanket. S.wish: what the hero wished for. S.thread: forks passed on Grandma's thread. S.moments: stray moments caught (bits). S.soup: ingredients found (bits). S.ibex: lessons learned from the master.
// S.sand: time sand. S.water: thirst. S.guests: travellers brought to the inn (bits). S.coat: sand coat level.
const DUNE_W=3400, DUNE_H=1700;
const duneStops=[
  [560,1300,'Нарны цагийг үз','Look at the sundial'],
  [980,820,'Загийн доороос ус ол','Find water under the saxaul'],
  [2230,560,'Элсэн шуургыг гатал','Cross the sandstorm'],
  [0,0,'Хонхны дууг дага','Follow the sound of the bell'],
  [2920,1215,'Дэн буудлын хаалгыг тогш','Knock at the inn'],
  [2700,1290,'Худгийг зас','Repair the well'],
  [3190,1030,'Майхныг зас','Repair the tent'],
  [2950,1130,'Зуухыг зас','Repair the stove'],
  [3030,1335,'Хамтдаа хооллох','Sit down to supper'],
  [1750,1540,'Хурхирааг дагаж агуйд оч','Follow the snoring to the cave'],
  [2920,1215,'Дэн буудлын хонхыг ав','Take the bell from the inn'],
  [1750,1540,'Хонхыг агуйд хүргэ','Carry the bell to the cave'],
  [0,0,'Шөлний орц цуглуул','Gather the soup ingredients'],
  [2950,1150,'Зуухан дээр шөл чана','Cook the soup on the stove'],
  [2950,1150,'Зуухнаас шөлөө ав','Pick up the soup at the stove'],
  [1750,1540,'Хартай хамт алга таш','Clap together with Har'],
  [1750,1540,'Багшаас эхний шалгуурыг сонс','Ask the master about the first trial'],
  [2480,330,'Элсэн цагчдыг ол','Find the sand watchmen'],
  [1230,330,'Гурван хором барь','Catch three moments'],
  [1230,330,'Ахлах цагчны шалгуурыг давах','Pass the chief watchman’s test'],
  [560,1300,'Хормуудыг нарны цагт тавь','Set the moments on the sundial'],
  [3030,1335,'Дэн буудалд оройн хоол ид','Have supper at the inn'],
  [3140,1330,'Ширээний дэргэд унтсан багштай ярь','Talk to the master asleep by the table'],
  [0,0,'Эмээгийн улаан утсыг дага','Follow Grandma’s red thread'],
  [2960,470,'Дурсамжуудыг дэс дараалуул','Put the memories in order'],
  [2960,470,'Засварласан дурсамжийг ол','Find the altered memories'],
  [2960,470,'Цагийг шөнө дунд хүртэл мушги','Wind the clock to midnight'],
  [3030,1335,'Дэн буудлын галд дулаац','Warm up by the fire at the inn'],
  [3030,1335,'Хар хаачсаныг галын дэргэд асуу','Ask by the fire where Har went'],
  [0,0,'Харын мөрийг дага','Follow Har’s paw prints'],
  [700,345,'Элсэн толгой дээр Харын хажууд суу','Sit beside Har on the dune'],
  [1750,1540,'Агуйд сүүлчийн шалгуурыг сонс','Hear the last trial at the cave'],
  [0,0,'Элсэн цагийг давааны овоонд хүргэ','Carry the hourglass to the pass'],
  [450,250,'Элсэн цагийг овоонд тавь','Put the hourglass down at the cairn'],
  [2960,480,'Цамхагт Арван гурав дахь цагтай уулз','Meet the Thirteenth Hour at the tower'],
  [2960,480,'Арван гурав дахь цагийг ял','Beat the Thirteenth Hour'],
  [3030,1335,'Галын дэргэд нар мандахыг хүлээ','Wait for the sunrise by the fire'],
  [3030,1335,'Эмээгийн аягыг хар','Look at Grandma’s bowl'],
  [2920,1215,'Дэн буудлын самбарыг эргүүл','Flip the sign on the inn'],
  [3140,1330,'Сэрсэн багштай ярь','Talk to the master. He is awake'],
  [2820,1330,'Самбараас ажил сонго','Pick a job from the board']
];
// The watchmen's field. Moving fills this.sink, standing still empties it, and the stones always hold.
const DUNE_FIELD=[1280,150,1160,300], DUNE_STONES=[[2090,330],[1730,240],[1410,360]], DUNE_GUARDS=[[2250,250,120],[1910,350,130],[1580,300,120],[1350,220,60]];
const duneMoments=[[2230,360],[1870,215],[1540,350]];
const DUNE_LURES=[['Дарж болохгүй','Do not press'],['👉 Дар л даа','👉 Oh, go on'],['🐟 +100 загас!','🐟 +100 fish!'],['⏩ Шалгуурыг алгасах','⏩ Skip the trial'],['🎁 Ганцхан удаа! Үнэгүй!','🎁 One time only! Free!'],['✅ Дууслаа! Одоо дар','✅ Finished! Press now']];
const duneEvening=()=>S.dune>20, duneNight=()=>S.dune>26&&S.dune<37||S.dune>=DUNE_END&&!!S.duneDark, duneMorning=()=>S.dune>36&&!duneNight();
const DUNE_LOADS=[[1470,1385],[960,970],[720,560]]; // where Grandma's voice comes from the glass
// Grandma's thread, from the inn to the clock tower. At every fork one thread carries her stitch (x x -) and the other is a forgery.
const DUNE_THREAD=[[2860,1430],[2100,1470],[1400,1200],[1900,830],[2960,470]], DUNE_FORGED=[[2330,1130],[1760,1190],[900,940],[2420,380]];
const DUNE_STITCH='xx-_', DUNE_FAKE=['-_-_','x-_x','xxx-_','x--_'];
function duneThread(k,fake,u){
  const a=DUNE_THREAD[k],b=fake?DUNE_FORGED[k]:DUNE_THREAD[k+1],d=Math.hypot(b[0]-a[0],b[1]-a[1]),w=Math.sin(u*6.283)*(fake?-46:58);
  return [a[0]+(b[0]-a[0])*u-(b[1]-a[1])/d*w,a[1]+(b[1]-a[1])*u+(b[0]-a[0])/d*w];
}
const duneMemories=[ // in the order they happened, each with the clue Har gives when it is missed
  {icon:'🥟',mn:'Анхны халуун бууз',en:'The first hot bun',clue:['Эхлээд чиний гэдэс дуугарсан биз дээ.','First of all, your belly rumbled.']},
  {icon:'📛',mn:'«Ёондон» гэдэг нэр',en:'The name “Yoondon”',clue:['Хоолны дараа эмээ нэг юм асуусан.','After the meal, Grandma asked you something.']},
  {icon:'🥣',mn:'Харын дүүрэн аяга',en:'Har’s full bowl',clue:['Дараа нь чи тавиур дээр нэг юм анзаарсан. Миний юмыг.','Then you noticed something on the shelf. Something of mine.']},
  {icon:'🧣',mn:'Улаан утсаар нөхсөн ороолт',en:'The scarf with red thread',clue:['«Нааш ир, цоорчихож» гэж хэн хэлсэн билээ?','Who said “Come here, it has a hole”?']},
  {icon:'🌀',mn:'Дэлхийн хамгийн муруй бууз',en:'The most crooked bun in the world',clue:['Чи өөрөө нэгийг чимхэж үзсэн.','You pinched one yourself.']},
  {icon:'🌙',mn:'«Маргааш уулзъя»',en:'“See you tomorrow”',clue:['Хамгийн сүүлд нь… үүдэн дээр.','And last of all… at the door.']}
];
// Three pictures of Grandma's shop. The Thirteenth Hour changed one thing in each (bad).
const duneScenes=[
  {bad:'sign',items:[['sign',380,40],['plate',150,238],['gran',380,170],['mice',610,232]],
    ok:{plate:['Халуун бууз. Уур нь ч яг ийм байсан.','Hot buns. Even the steam is right.'],gran:['Эмээ. Инээмсэглэл нь яг зөв.','Grandma. Her smile is exactly right.'],mice:['Буузны хулганчид. Малгай нь хүртэл зөв.','The bun thieves. Even the hat is right.']},
    fix:['«Хар НОХОЙ»?! Эмээ нохойтой байгаагүй! Мухлагийн нэр «Хар МУУР»!','“Black DOG”?! Grandma never had a dog! The shop is called “Black CAT”!']},
  {bad:'bowl',items:[['bowl',120,238],['scarf',260,240],['gran',400,170],['jar',610,238]],
    ok:{scarf:['Улаан утас. ✕✕ ―. Эмээгийн оёдол мөн.','Red thread. ✕✕ ―. That is her stitch.'],gran:['Эмээ. Нүдний шил нь жаахан хазгай. Зөв.','Grandma. Her glasses sit a little crooked. That is right.'],jar:['Зоостой шил. Миний гутлын мөнгө…','The jar of coins. For my boot…']},
    fix:['Харын аяга ХООСОН байна! Эмээ өдөр бүр дүүргэдэг байсан. Нэг ч өдөр мартаагүй.','Har’s bowl is EMPTY! Grandma filled it every day. She never forgot once.']},
  {bad:'bun',items:[['moon',110,96],['bun',250,240],['gran',400,170],['bowl',610,238]],
    ok:{moon:['Орой болсон байсан. Зөв.','It was evening by then. Right.'],gran:['Эмээ. Гар нь жаахан ядарсан байсан.','Grandma. Her hands were a little tired.'],bowl:['Дүүрэн аяга. Одоо зөв боллоо.','A full bowl. Now it is right.']},
    fix:['Энэ бууз ХЭТ ТӨГС байна! Минийх дэлхийн хамгийн муруй бууз байсан!','This bun is TOO PERFECT! Mine was the most crooked bun in the world!']}
];
// Har's trail. He left half a bun beside a campfire three times, so whoever followed him would eat and get warm.
const DUNE_TRAIL=[[2380,1070],[1560,1370],[1010,960]], DUNE_HILL=[700,300];
// The sky over the dune. Four stars answer Har's descriptions; the rest are only stars.
const DUNE_STARS=[
  {x:392,y:96,r:9,col:'#ffc46a',icon:'👵',mn:'Эмээ',en:'Grandma',clue:['Нэг. Хамгийн дулаан, шаргал нь. Огт анивчдаггүй. Харж суудаг.','One. The warmest, golden one. It never blinks. It just watches.']},
  {x:206,y:176,r:4.5,col:'#ffffff',icon:'🐱',mn:'Ёондон',en:'Yoondon',clue:['Хоёр. Хамгийн жижиг нь. Гэхдээ хамгийн хурдан анивчдаг.','Two. The smallest one. But it blinks the fastest of all.']},
  {x:566,y:170,r:6.5,col:'#a9e4ff',icon:'🕺',mn:'С.Гууба',en:'Guuba',clue:['Гурав. Нэг газраа тогтож чаддаггүй нь.','Three. The one that cannot stay in one place.']},
  {x:256,y:214,r:6,col:'#c3a6ff',icon:'🐈‍⬛',mn:'Хар',en:'Har',clue:['Энэ удаа би хэлье! Жижиг одны ЯГ ХАЖУУД бүдэг ягаан од байна.','This time I will say it! There is a dim purple star RIGHT NEXT to the little one.']}
];
const DUNE_FIRES=[[3150,1405],[2300,1010],[1490,1300],[930,900],[2260,470],[640,1400],[3060,560],[1840,1580]];
const DUNE_LAMPS=[[2380,1240],[2640,720],[2080,1300],[3130,780],[2480,1500],[1990,960]];
// What the sleeping master smells in his dreams. Two of the three salt crystals are mirages: they throw no shadow.
const duneFood=[
  {k:'salt',x:1230,y:1215,icon:'🧂',mn:'Давс',en:'Salt'},
  {k:'onion',x:2230,y:1500,icon:'🧅',mn:'Зэрлэг сонгино',en:'Wild onion'},
  {k:'herb',x:2600,y:700,icon:'🌿',mn:'Цөлийн ганга',en:'Desert thyme'}
], DUNE_SALT=[[1110,1285],[1235,1275],[1350,1290]], DUNE_CLAPS=[[0,1,2],[0,1,1.5,2.5],[0,.5,1,2,2.5,3]], DUNE_BEAT=.5;
const DUNE_END=40, DUNE_WOKE=16, DUNE_COST={5:8,6:14,7:18}, DUNE_BOARD=[2820,1330], DUNE_CAVE=[1750,1540], DUNE_SEEDLINGS=[2130,1010];
const desertUnlocked=()=>S.step===ST.END&&!!S.groveReward;
const desertDone=()=>S.dune>=DUNE_END;
const duneGuests=[
  {who:'mice',x:2250,y:1480,v:165,home:[3085,1165],mn:'Хулганууд',en:'The mice'},
  {who:'snail',x:1650,y:1180,v:92,home:[2610,1350],mn:'Мэргэн хумс',en:'Wise Snail'},
  {who:'camel',x:760,y:420,v:150,home:[3290,1200],mn:'Тэмээ',en:'Temee'}
];
// Everything that throws a shadow. The sun never moves, so neither do the shadows.
const DUNE_SHADE={boot:[96,10,150,52],rock:[58,8,92,34],palm:[64,6,92,36],saxaul:[52,6,84,34],arch:[70,10,128,44]};
const duneProps=[
  ['rock',330,1230],['boot',760,1130],['palm',700,1390],['saxaul',980,800],['palm',1130,905],['rock',860,960],['rock',1190,700],
  ['stormrock',1420,600],['stormrock',1590,520],['stormrock',1760,625],['stormrock',1920,530],['stormrock',2080,610],
  ['arch',2330,640],['palm',2560,860],['rock',2420,1010],['boot',2560,520],['saxaul',2820,720],['palm',2560,1240],['rock',2300,1330],
  ['saxaul',2050,1370],['boot',1880,1160],['rock',1590,1020],['palm',1400,1230],['rock',1230,1420],['boot',1130,1180],['saxaul',1500,1500],
  ['arch',560,620],['palm',870,330],['rock',1080,480],['saxaul',340,880],['boot',300,420],['rock',3180,640],['saxaul',3270,1450],['palm',2700,1560],['cactus',430,1440],['cactus',1010,1310],
  ['cactus',2400,1220],['cactus',1720,1330],['cactus',2690,1000],['cactus',3080,840],['cactus',640,850],['cactus',1310,1010],['clock',1460,820],['clock',3260,380],['clock',180,1100]
];
const softSand=[[1290,1130,150,56],[2010,840,170,60],[2420,1420,150,52],[690,690,150,52],[1560,1330,130,46],[2700,880,120,42],[2050,1240,120,42]];
const DUNE_STORM=[1290,2170];
const nearFire=(x,y)=>duneNight()&&(DUNE_FIRES.some(([a,b])=>dist(x,y,a,b)<125)||dist(x,y,2950,1150)<100||dist(x,y,3030,1335)<90);
const inShade=(x,y)=>duneProps.some(([k,a,b])=>{const s=DUNE_SHADE[k];return s&&((x-a-s[0])/s[2])**2+((y-b-s[1])/s[3])**2<1;})||S.dune>6&&dist(x,y,3190,1050)<95||S.dune>4&&dist(x,y,2950,1150)<90;
const onSoft=(x,y)=>softSand.some(([a,b,w,h])=>((x-a)/w)**2+((y-b)/h)**2<1);
const duneSay=(who,mn,en,pose)=>[who,mn,en,pose];
function enterDesert(){
  if(!desertUnlocked()||scene===Desert)return;
  S.inForest=0;S.inDesert=1;go(Desert);Save.now(1);
}
const desertButton=()=>btn('🏜️ '+t(S.dune?'Цагийн цөл рүү буцах':'Цагийн цөлд орох',S.dune?'Return to the Desert of Time':'Enter the Desert of Time'),'go',enterDesert);

const duneJobs={
  parts:{from:5,pay:3,time:42,icon:'⚙️',mn:'Цагийн эд анги',en:'Clock parts',info:['Элс булахаас өмнө 3-ыг ол','Find 3 before the sand hides them']},
  water:{from:6,pay:4,icon:'💧',mn:'Суулгацад ус зөө',en:'Water the seedlings',info:['Хамхуулд мөргүүлж болохгүй','Keep clear of the tumbleweeds']},
  scorpions:{from:7,pay:4,time:38,icon:'🦂',mn:'Хилэнц хөө',en:'Chase scorpions',info:['Дөрвийг нь гүйж хүрээд хөө','Run up to all four']},
  buns:{from:8,pay:5,icon:'🥟',mn:'Халуун бууз хүргэ',en:'Deliver hot buns',info:['Хөрөхөөс өмнө хурхирдаг агуйд хүргэ','Reach the snoring cave before they cool']},
  radio:{from:22,pay:5,time:50,icon:'📻',mn:'Подкастын сүлжээ',en:'Podcast signal',info:['Сүлжээ сайн газрыг олоод хөдлөхгүй зогс','Find the strongest signal, then stand still']},
  lamps:{from:28,pay:6,icon:'🏮',mn:'Шөнийн дэн асаа',en:'Light the night lamps',info:['4 дэн асаа. Гүйхэд дөл багасна, түүдэг гал дахин бадраана','Light 4 lamps. Running shrinks your flame; a campfire feeds it']},
  soup:{from:14,pay:0,story:1,icon:'🍲',mn:'Багшийн шөл',en:'The master’s soup',info:['Амьсгал гаргахад нь ЗОГС, татахад нь ЯВ. Тэгвэл асгарахгүй.','STOP when he breathes out, WALK when he breathes in. Then nothing spills.']}
};

const Desert={
  hud:true,
  enter(){
    S.dune=S.dune||0;S.sand=S.sand||0;S.guests=S.guests||0;S.coat=S.coat||0;
    if(!(S.water>0))S.water=100;
    const spot=S.dune===18||S.dune===19?[2480,390]:S.dune===23?[DUNE_THREAD[S.thread||0][0],DUNE_THREAD[S.thread||0][1]+20]:S.dune>23&&S.dune<27?[2960,540]:S.dune===20?[720,1390]:S.dune===29&&S.trail?[DUNE_TRAIL[S.trail-1][0]+30,DUNE_TRAIL[S.trail-1][1]+50]:S.dune===30?[790,460]:S.dune===31?[1750,1620]:S.dune===32?S.load?[DUNE_LOADS[S.load-1][0],DUNE_LOADS[S.load-1][1]+20]:[1750,1610]:S.dune===33?[560,330]:S.dune===35?[2960,560]:S.dune>4?[2830,1400]:S.dune===4?[2760,1240]:S.dune===3?[2230,620]:S.dune===2?[1080,880]:S.dune===1?[600,1340]:[140,1480];
    this.p={x:spot[0],y:spot[1],moving:false};
    this.pals=[[spot[0]-80,spot[1]+8],[spot[0]+80,spot[1]+8]];
    this.job=this.lead=this.mini=null;this.fx=[];this.fake=[0,0,0];this.real??=Math.random()*3|0;this.tug=0;
    S.moments=S.moments||0;S.thread=S.thread||0;S.trail=S.trail||0;S.load=S.load||0;this.heavy=this.help=0;this.lost=[0,0,0,0];if(duneNight())S.warm=Math.max(S.warm,55);this.sink=0;this.safe=[2480,330];this.mo=duneMoments.map(([x,y])=>({x,y,calm:0}));this.tick=this.wind=this.ding=0;this.warned=false;
    this.bell??=pick([[2330,1130],[2640,430],[2960,820],[2470,1560]]);
    this.weeds=Array.from({length:9},(_,i)=>({x:2050+i*120,y:950+i*151%560,v:70+i*23%60,r:i}));
    this.refresh();$('menu').style.display='';
    if(!S.dune&&!S.duneSeen){
      S.duneSeen=1;Card.show(t('3/6 · 1-р бүлэг','3/6 · Chapter 1'),t('Гацсан нар','The stuck sun'),t('Цагийн цөл','Desert of Time'));
      this.wait=setTimeout(()=>scene===this&&!S.dune&&!$('layer').children.length&&this.arrive(),3000);
    }
    if(S.dune===9)this.chapter3();if(S.dune===16)this.chapter4();if(S.dune===22)this.chapter5();if(S.dune===28)this.chapter6();if(S.dune===31)this.chapter7();if(S.dune===34)this.chapter8();if(S.dune===36)this.chapter9();
  },
  chapter3(){
    if(S.duneSeen>1)return;S.duneSeen=2;
    Card.show(t('3/6 · 3-р бүлэг','3/6 · Chapter 3'),t('Унтаж буй багш','The sleeping master'),t('Хурхирааг дага','Follow the snoring'));
  },
  chapter4(){
    if(S.duneSeen>2)return;S.duneSeen=3;
    Card.show(t('3/6 · 4-р бүлэг','3/6 · Chapter 4'),t('Тэвчээрийн шалгуур','The Trial of Patience'),t('Яаравч хүрэхгүй','Hurry, and you will be late'));
  },
  chapter5(){
    if(S.duneSeen>3)return;S.duneSeen=4;
    Card.show(t('3/6 · 5-р бүлэг','3/6 · Chapter 5'),t('Санах шалгуур','The Trial of Memory'),t('Гурван өдөр, нэг оёдол','Three days, one stitch'));
  },
  chapter6(){
    if(S.duneSeen>4)return;S.duneSeen=5;
    Card.show(t('3/6 · 6-р бүлэг','3/6 · Chapter 6'),t('Дөрвөн од','Four Stars'),t('Хоёр байвал нэг нь чинийх','If there are two, one is yours'));
  },
  exit(){clearTimeout(this.wait);},
  arrive(){talk([
    duneSay('hero','Цас алга! Сарвуу минь… ДУЛААН байна.','No snow! My paws are… WARM.',{mouth:'open'}),
    duneSay('har','Одоо хэдэн цаг болж байна?','What time is it?',{mouth:'flat',lid:.3}),
    duneSay('guuba','Гурван цаг.','Three o’clock.',{mouth:'smile'}),
    duneSay('har','Өчигдөр асуухад ч гурван цаг гэсэн.','You said three o’clock yesterday too.',{mouth:'flat',lid:.2}),
    duneSay('guuba','Өчигдөр гэж юу байдаг юм? Энд үдээс хойш л байдаг. 900 жил.','What yesterday? Here it is always afternoon. For 900 years.',{mouth:'smirk'}),
    duneSay('hero','Нар шатааж байна. Сүүдрээс сүүдэр рүү гүйцгээе!','The sun burns. Let’s run from shade to shade!')
  ],()=>toast($('goal').textContent));},
  cost(){return DUNE_COST[S.dune]||0;},
  nextGuest(){return duneGuests.findIndex((_,i)=>!(S.guests>>i&1)&&S.dune>=5+i);},
  target(){
    const j=this.job,p=this.p;
    if(j){
      if(j.k==='water')return [...DUNE_SEEDLINGS,'Суулгацад ус хүргэ','Water the seedlings'];
      if(j.k==='buns'||j.k==='soup')return [...DUNE_CAVE,'Хурхирдаг агуйд хүргэ','Take it to the snoring cave'];
      if(j.k==='radio')return [this.p.x,this.p.y,'Сүлжээ хай','Look for a signal'];
      const near=j.items.filter(q=>!q.off).sort((a,b)=>dist(a.x,a.y,p.x,p.y)-dist(b.x,b.y,p.x,p.y))[0];
      return [near?.x??p.x,near?.y??p.y,duneJobs[j.k].mn,duneJobs[j.k].en];
    }
    if(this.lead)return [2900,1260,'Аянчныг дэн буудалд хүргэ','Lead the traveller to the inn'];
    if(S.dune===32){const k=S.load||0;return [...(DUNE_LOADS[k]||[450,250]),duneStops[32][2],duneStops[32][3]];}
    if(S.dune===29&&DUNE_TRAIL[S.trail||0])return [...DUNE_TRAIL[S.trail||0],duneStops[29][2],duneStops[29][3]];
    if(S.dune===23)return [...DUNE_THREAD[S.thread||0],duneStops[23][2],duneStops[23][3]];
    if(S.dune===3)return [...this.bell,duneStops[3][2],duneStops[3][3]];
    if(S.dune===18){const i=duneMoments.findIndex((_,i)=>!(S.moments>>i&1));if(i>=0)return [this.mo[i].x,this.mo[i].y,'Гурван хором барь','Catch three moments'];return [1230,330,'Хормуудыг ахлах цагчинд үзүүл','Show the moments to the chief watchman'];}
    if(S.dune===12){const f=duneFood.find((_,i)=>!((S.soup||0)>>i&1))||duneFood[0];return [f.x,f.y,'Шөлний орц ол: '+f.mn,'Find for the soup: '+f.en];}
    const g=this.nextGuest(),need=this.cost();
    if(need&&S.sand<need||S.dune===8&&S.guests!==7)
      return g>=0?[duneGuests[g].x,duneGuests[g].y,'Төөрсөн аянчныг ол: '+duneGuests[g].mn,'Find the lost traveller: '+duneGuests[g].en]:[...DUNE_BOARD,'Самбараас ажил сонгож ⏳ цуглуул','Earn ⏳ from the job board'];
    return duneStops[S.dune];
  },
  goal(){
    const q=this.target(),j=this.job,need=this.cost();
    if(j){
      const m=duneJobs[j.k],left=j.k==='radio'?'📶'+Math.round(j.level)+'% · '+Math.ceil(j.time)+t('с','s'):j.k==='lamps'?'🔥'+Math.ceil(j.level)+'% · '+j.n+'/4':j.k==='water'?'💧'+Math.ceil(j.level)+'%':!j.time?'♨️'+Math.ceil(j.level)+'%':j.n+'/'+j.need+' · '+Math.ceil(j.time)+t('с','s');
      return m.icon+' '+t(m.mn,m.en)+' · '+left;
    }
    return '🏜️ '+t(q[2],q[3])+(need?` · ⏳${Math.min(S.sand,need)}/${need}`:'')+(S.dune===12&&!this.lead?` · ${duneFood.filter((_,i)=>(S.soup||0)>>i&1).length}/3`:'')+(S.dune===18&&!this.lead?` · ${[0,1,2].filter(i=>S.moments>>i&1).length}/3`:'')+(S.dune===23&&!this.lead?` · ${S.thread||0}/4`:'')+(S.dune===29&&!this.lead?` · 🥟${S.trail||0}/3`:'');
  },
  refresh(){const g=this.goal();if($('goal').textContent!==g)$('goal').textContent=g;setAct(null);hud();},
  pop(s,x,y){this.fx.push({s,x,y,t:0});},
  pay(n){S.sand+=n;Snd.good();this.pop('+'+n+' ⏳',this.p.x,this.p.y-105);Save.now(1);},
  leave(){S.inDesert=0;go(World);Save.now(1);},
  advance(){
    S.dune++;Save.now(1);this.refresh();
    if(S.dune===5)Card.show(t('3/6 · 2-р бүлэг','3/6 · Chapter 2'),t('«Маргааш нээнэ»','“Open tomorrow”'),t('Дэн буудлыг сэргээ','Bring the inn back to life'));
    else toast($('goal').textContent);
  },

  // ---------- panels ----------
  panel(title,info){
    const s=sheet(title,()=>layer());s.classList.add('tall','groveTrial');
    s.append(el('p','lead',info));layer(s);return s;
  },
  route(){
    const s=sheet(t('Цагийн цөл · 3/6','Desert of Time · 3/6'),()=>layer());s.classList.add('tall','groveTrial');
    const map=el('canvas','groveMap duneMap');map.width=720;map.height=360;
    const c=map.getContext('2d');c.scale(720/DUNE_W,360/DUNE_H);
    for(const [k,x,y] of duneProps)if(DUNE_SHADE[k])disc(c,x+DUNE_SHADE[k][0],y,DUNE_SHADE[k][2]*.7,DUNE_SHADE[k][3],'#a45f3f66',0);
    if(S.dune>3)for(const [i,q] of [[5,'💧'],[6,'⛺'],[7,'🔥']])text(c,S.dune>i?q:'🔨',duneStops[i][0],duneStops[i][1],110);
    duneGuests.forEach((q,i)=>S.dune>=5+i&&!(S.guests>>i&1)&&text(c,'❗',q.x,q.y,130));
    if(S.dune>6)text(c,S.dune<DUNE_WOKE?'💤':'🐐',...DUNE_CAVE,110);
    if(S.dune>21)text(c,'🕰️',2960,430,120);if(duneNight())for(const [x,y] of DUNE_FIRES)text(c,'🔥',x,y,80);
    if(S.dune>15&&S.dune<20){const [x,y,w,h]=DUNE_FIELD;rr(c,x,y,w,h,40,'#a45f3f55',8);text(c,'⏳',x+w/2,y+h/2,120);}
    if(S.dune===12)duneFood.forEach((q,i)=>!((S.soup||0)>>i&1)&&text(c,q.icon,q.x,q.y,120));
    if(S.dune!==3){const [x,y]=this.target();c.strokeStyle='#ffe07c';c.lineWidth=20;c.beginPath();c.arc(x,y,95,0,7);c.stroke();}
    disc(c,this.p.x,this.p.y,44,44,'#ff6d63',10);
    s.append(map,el('p','lead',t('🔴 Чи · 🟡 Дараагийн цэг · Бараан толбо: сүүдэр','🔴 You · 🟡 Next stop · Dark spots: shade')+'\n'+this.goal()+'\n'+this.hint()),
      btn(t('Үргэлжлүүлэх','Continue'),'go',()=>layer()));
    if(S.dune>4)s.append(btn(t('🏚️ Дэн буудал руу буцах','🏚️ Return to the inn'),'alt',()=>{this.job=this.lead=null;this.p.x=2830;this.p.y=1400;layer();this.refresh();}));
    s.append(btn(t('Хот руу буцах · Ахиц хадгалагдана','Return to town · Progress saved'),'alt',()=>this.leave()));
    layer(s);
  },
  hint(){
    if(this.job)return t(...duneJobs[this.job.k].info);
    if(this.lead)return t('Хэт хол явбал аянчин зогсоод хүлээнэ.','If you get too far ahead, the traveller stops and waits.');
    if(S.dune>4&&S.dune<8)return t('Аянчдыг авчирч, ажил хийгээд ⏳ цуглуул. Дараа нь засна.','Bring travellers in and do jobs to earn ⏳. Then make the repair.');
    return t(...[
      ['Чулуу, мод, том гутлын сүүдэрт ус багасахгүй.','You do not get thirsty in the shade of rocks, trees and giant boots.'],
      ['Чийг ойртох тусам элс бараан болно.','The sand gets darker as you get closer to water.'],
      ['Салхи намдахад гүй. Салхилахад чулууны зүүн талд нуугд.','Run while it is calm. Hide on the left of a rock when it blows.'],
      ['Хонх ойртох тусам хурдан дуугарна.','The bell rings faster as you get closer.'],
      ['Байшингийн үүдэнд оч.','Go up to the front door.'],[],[],[],
      ['Гурван аянчин бүгд ирсэн үед хооллоно.','Supper starts once all three travellers are here.'],
      ['Амьсгал гаргахад нь зогс, татахад нь яв.','Stop when he breathes out, walk when he breathes in.'],
      ['Хонх дэн буудлын үүдэнд бий.','The bell hangs by the door of the inn.'],
      ['Амьсгал гаргахад нь зогс, татахад нь яв.','Stop when he breathes out, walk when he breathes in.'],
      ['Жинхэнэ давс сүүдэртэй. Зэрэглээ сүүдэргүй.','Real salt throws a shadow. A mirage does not.'],
      ['Тогооч хулгана амсаад хэлж өгнө.','The cook mouse tastes it and tells you.'],
      ['Амьсгал гаргахад нь зогс. Тэгвэл шөл асгарахгүй.','Stop when he breathes out, and the soup will not spill.'],
      ['Харын ташилтыг сонсоод яг адилхан таш.','Listen to Har clap, then clap the same way.'],
      ['Багш агуйдаа нойрмоглож байна.','The master is dozing in his cave.'],
      ['Цагчид хойд талбайд, шуурганы хаднуудын цаана зогсдог.','The watchmen stand in the field to the north, past the storm rocks.'],
      ['Хөдөлбөл живнэ, зогсвол дээш өргөгдөнө. Хоромд ойртоод ХӨДӨЛГӨӨНГҮЙ зогс: өөрөө ирнэ.','You sink when you move and rise when you stop. Get near a moment and stand STILL: it will come to you.'],
      ['Ахлах цагчин талбайн баруун захад байна.','The chief watchman is at the west end of the field.'],
      ['Нарны цаг бол энэ аялалын хамгийн анхны зогсоол.','The sundial was the very first stop on this journey.'],
      ['Бүгд дэн буудалд хүлээж байна.','Everyone is waiting at the inn.'],
      ['Багш дэн буудлын ширээний дэргэд унтчихсан байна.','The master fell asleep by the table at the inn.'],
      ['Эмээгийн оёдол: ✕✕ ― (хоёр загалмай, нэг зураас). Салаа бүрд зөв утсыг нь сонго.','Grandma’s stitch: ✕✕ ― (two crosses, one line). Choose the right thread at every fork.'],
      ['Эхнээс нь сана: бууз, нэр, аяга… Алдвал Хар сануулна.','Start from the beginning: a bun, a name, a bowl… Har will help if you slip.'],
      ['Зураг бүрд нэг юм худлаа. Түүнийг нь дар.','One thing in each picture is false. Tap it.'],
      ['Зүүг барьж тойруул, эсвэл товчийг олон дар.','Drag the hand around, or keep pressing the button.'],
      ['Шөнө хүйтэн. Түүдэг галын дэргэд дулаацна.','The night is cold. Campfires warm you up.'],
      ['Гууба галын дэргэд байна. Тэр бүгдийг хардаг. Бараг.','Guuba is by the fire. He sees everything. Almost.'],
      ['Мөр түүдэг галаас гал руу явна. Замдаа дулаацаарай.','The prints lead from campfire to campfire. Warm up on the way.'],
      ['Хойд талын өндөр элсэн толгой. Хар тэнгэр өөд харж сууна.','The tall dune in the north. Har is sitting there, looking up.'],
      ['Багш агуйдаа хүлээж байна. Энэ удаа бараг сэрүүн.','The master is waiting in his cave. Almost awake this time.'],
      ['Алхах тусам хүндэрнэ. Хүндэрвэл товчийг дарж найзуудаасаа тусламж гуй.','It gets heavier as you walk. When it does, press the button to ask your friends for help.'],
      ['Аажуухан. Бэлэн болохоороо тавь.','Slowly. Put it down when you are ready.'],
      ['Цамхагт очихын өмнө хооллож, майханд амраарай.','Eat, and rest in the tent, before you go to the tower.'],
      ['Тэр «тик», «таг» хоёрын ЗАВСАРТ суларна. Ялагдах тусам дараагийн удаа амархан болно.','He is weak BETWEEN the ticks. Every loss makes the next try easier.'],
      ['Юу ч хийх хэрэггүй. Зүгээр л суу.','There is nothing to do. Just sit down.'],
      ['Аяга өчигдөр дүүрэн байсан.','The bowl was full last night.'],
      ['Самбар дэн буудлын үүдэнд бий.','The sign hangs by the door of the inn.'],
      ['Багш ширээний дэргэд байна.','The master is by the table.'],
      ['Майханд амарвал өдөр, шөнө солигдоно. 🏮 ажил шөнө нээлттэй.','Rest in the tent to switch between day and night. The 🏮 job opens at night.']
    ][Math.min(S.dune,DUNE_END)]);
  },
  sundial(){
    const s=this.panel(t('Зогссон нарны цаг','The stopped sundial'),t('Сүүдрийг дөрвөн цаг руу түлхэж үз.','Try pushing the shadow on to four o’clock.'));
    const dial=el('canvas','duneDial'),q=this.mini={panel:s,a:0,n:0};dial.width=dial.height=360;s.append(dial);
    q.tick=dt=>{
      q.a*=Math.exp(-dt*3.4);const c=dial.getContext('2d');c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,360,360);
      disc(c,180,190,164,150,'#c78d5b',8);disc(c,180,184,136,124,'#f2d39c',4);
      for(let i=1;i<=12;i++){const a=i/12*6.283-1.571;text(c,String(i),180+Math.cos(a)*108,184+Math.sin(a)*98,i===3?32:24,i===3?'#d8453a':'#7a4a34',null);}
      c.save();c.translate(180,184);c.rotate(q.a);blob(c,'M0 -9 L92 -3 L92 3 L0 9Z','#5b3350',3);c.restore();blob(c,'M168 190 L180 96 L192 190Z','#d9803f',5);
    };
    q.tick(0);
    s.append(btn(t('👉 Сүүдрийг түлхэх','👉 Push the shadow'),'go',()=>{
      q.a=.5;Snd.tone(240,.3,'triangle',.2,0,120);Snd.tone(360,.4,'triangle',.18,.45,-180);
      if(++q.n<3)return;
      layer();talk([
        duneSay('hero','Гурван удаа түлхлээ. Гурван удаа буцаад ирлээ!','I pushed it three times. It came back three times!',{mouth:'open'}),
        duneSay('har','Цаг өөрөө явахыг хүсэхгүй байгаа юм шиг.','It is as if time itself does not want to move.',{mouth:'flat',lid:.3}),
        duneSay('hero','Тэгвэл… энд хэзээ маргааш болох вэ?','Then… when does tomorrow come here?',{mouth:'flat'}),
        duneSay('guuba','Маргааш гэж энд үг л байдаг юм. Эхлээд ус олъё. Загийн доорх элс чийгтэй байдаг.','Here “tomorrow” is only a word. Let’s find water first. The sand under a saxaul stays damp.')
      ],()=>this.advance());
    }));
  },
  digWater(){
    const s=this.panel(t('Загийн доорх ус','Water under the saxaul'),t('Элсийг ухаж үз. Бараан, чийгтэй тал руу яв.','Dig in the sand. Move towards the darker, damper side.'));
    const grid=el('div','dampSand'),goal=Math.random()*24|0,cells=[];
    const cell=(i)=>{
      const b=cells[i];if(b.disabled)return;b.disabled=true;Snd.hit(.08,.22,0,500);
      const d=Math.max(Math.abs(i%6-goal%6),Math.abs((i/6|0)-(goal/6|0)));
      b.style.background=['#3fb4d8','#7a4b36','#a86c48','#cf9560','#e6bb7e','#efcf98'][d];b.textContent=d?['','💧','〰️','·','·','·'][d]:'⛲';
      if(d)return;
      for(const q of cells)q.disabled=true;Snd.win();
      setTimeout(()=>{if(!s.isConnected)return;S.water=100;layer();talk([
        duneSay('hero','УС! Хүйтэн, жинхэнэ ус!','WATER! Cold, real water!',{mouth:'open'}),
        duneSay('har','Нэг балга. Нөгөөг нь чи уу.','One sip for me. The rest is yours.',{mouth:'smile',lid:.3}),
        duneSay('hero','Хоёулаа ууя. Хоёр байвал нэг нь чинийх гэсэн шүү дээ.','We both drink. If there are two, one is yours. Remember?'),
        duneSay('guuba','Зүүн тийш элсэн шуурга хаалгыг нь хаадаг. Цаана нь дэн буудал байдаг гэсэн.','To the east a sandstorm guards the way. They say there is an inn behind it.')
      ],()=>this.advance());},650);
    };
    for(let i=0;i<24;i++){const b=btn('','',()=>cell(i));b.setAttribute('aria-label',t('Элс ','Sand ')+(i+1));cells.push(b);grid.append(b);}
    s.append(grid);
  },
  innDoor(){talk([
    duneSay('hero','Дэн буудал! …Хаалга нь хаалттай. Цаас наачихаж.','An inn! …The door is shut. There is a note on it.',{mouth:'open'}),
    duneSay('hero','«МАРГААШ НЭЭНЭ».','“OPEN TOMORROW”.',{mouth:'flat'}),
    duneSay('har','Хэзээ бичсэн юм бол?','I wonder when that was written.',{mouth:'flat',lid:.3}),
    duneSay('guuba','Доор нь огноо байна… 900 жилийн өмнө.','There is a date below… 900 years ago.',{mouth:'open'}),
    duneSay('hero','Эмээ ч надад «маргааш уулзъя» гэсэн. Энд маргааш болдоггүй учраас л… тэр ирээгүй байх.','Grandma told me “see you tomorrow” too. Maybe she has not come… because tomorrow never does.',{mouth:'sad',lid:.2}),
    duneSay('har','…','…',{mouth:'sad',lid:.5}),
    duneSay('hero','Би цагийг засна. Тэгвэл маргааш болно!','Then I will fix time. And tomorrow will come!',{mouth:'smile'}),
    duneSay('har','Эхлээд худгийг нь засъя, хүү минь. Маргаашийг хүлээхэд ус их хэрэгтэй.','Let’s fix the well first, little one. Tomorrow is thirsty work.',{mouth:'smile',lid:.3}),
    duneSay('guuba','Засварт ⏳ цагийн элс хэрэгтэй. Аянчдад тусалж, самбарын ажлыг хийвэл цуглана.','Repairs take ⏳ time sand. Help travellers and do the jobs on the board to earn it.')
  ],()=>this.advance());},
  repair(){
    const need=this.cost();
    if(S.sand<need){toast(t('Цагийн элс дутуу: ','Not enough time sand: ')+`⏳ ${S.sand}/${need}`);return;}
    [this.fixWell,this.fixTent,this.fixStove][S.dune-5].call(this);
  },
  fixed(lines){
    this.mini=null;S.sand-=this.cost();Snd.win();layer();talk(lines,()=>this.advance());
  },
  fixWell(){
    const s=this.panel(t('Худгийн хувин','The well bucket'),t('Хувин ногоон зурваст ирэхэд олсоо тат. Гурван удаа.','Pull the rope when the bucket is in the green. Three times.'));
    const track=el('div','orbTrack'),orb=el('span','','🪣'),status=el('p','lead');track.append(orb);
    const q=this.mini={panel:s,time:0,n:0};
    q.tick=dt=>{q.time+=dt;const u=(q.time/(1.9-.3*q.n))%1;q.ready=u>.66&&u<.92;orb.style.left=100*u+'%';status.textContent=q.n+'/3 · '+(q.ready?t('Одоо!','Now!'):t('Хүлээ…','Wait…'));};
    q.pull=()=>{
      if(!q.ready){Snd.bad();q.time=0;return;}
      Snd.good();q.time=0;q.ready=false;
      if(++q.n===3){S.water=100;this.fixed([
        duneSay('hero','Худаг амиллаа! Одоо хэн ч цангахгүй.','The well is alive! Nobody has to go thirsty now.',{mouth:'smile'}),
        duneSay('har','Доороос нь хэн нэгэн хурхираад байна уу?','Is somebody snoring down there?',{mouth:'flat',lid:.2}),
        duneSay('guuba','Элсний доогуур дуу хол явдаг. Хаа нэгтээ ХЭН НЭГЭН маш гүн унтаж байна.','Sound travels far under sand. SOMEBODY is fast asleep somewhere.')]);}
    };
    q.tick(0);s.append(track,status,btn(t('🪢 Олс татах','🪢 Pull the rope'),'go',q.pull));
  },
  fixTent(){
    const s=this.panel(t('Майхны уяа','The tent ropes'),t('Уяа дуугарах дарааллыг санаад, адилхан уя.','Remember the order the ropes ring in. Tie them the same way.'));
    const grid=el('div','tentRopes'),status=el('p','lead'),q=this.mini={panel:s,round:0,seq:[],at:0,busy:true},notes=[392,494,587,740];
    const ropes=['🟥','🟨','🟩','🟦'].map((e,i)=>btn(e,'',()=>press(i)));ropes.forEach((b,i)=>{b.setAttribute('aria-label',t('Уяа ','Rope ')+(i+1));grid.append(b);});
    const lit=i=>{ropes[i].classList.add('lit');Snd.tone(notes[i],.22,'triangle',.22);setTimeout(()=>ropes[i].classList.remove('lit'),300);};
    const play=()=>{
      q.busy=true;q.at=0;status.textContent=(q.round+1)+'/3 · '+t('Сонс…','Listen…');
      q.seq.forEach((n,i)=>setTimeout(()=>s.isConnected&&lit(n),550+i*520));
      setTimeout(()=>{if(s.isConnected){q.busy=false;status.textContent=(q.round+1)+'/3 · '+t('Чиний ээлж!','Your turn!');}},600+q.seq.length*520);
    };
    const next=()=>{q.seq=Array.from({length:3+q.round},()=>Math.random()*4|0);play();};
    const press=q.press=i=>{
      if(q.busy)return;lit(i);
      if(i!==q.seq[q.at]){Snd.bad();status.textContent=t('Зангилаа тайлагдлаа. Дахиад сонс.','The knot came loose. Listen again.');q.busy=true;setTimeout(()=>s.isConnected&&play(),700);return;}
      if(++q.at<q.seq.length)return;
      if(++q.round<3){q.busy=true;setTimeout(()=>s.isConnected&&next(),600);return;}
      this.fixed([
        duneSay('hero','Сүүдэр! Зөөлөн дэвсгэр! Одоо унтаж болно.','Shade! A soft bed! Now we can sleep.',{mouth:'smile'}),
        duneSay('har','Шөнө болохгүй бол яаж унтах юм?','How do you sleep if night never comes?',{mouth:'flat',lid:.3}),
        duneSay('guuba','Нүдээ аньчих. Тэр чинь хамгийн жижигхэн шөнө.','Close your eyes. That is the smallest night there is.',{mouth:'smile'})]);
    };
    s.append(grid,status);next();
  },
  fixStove(){
    const s=this.panel(t('Галыг сэргээ','Wake the fire'),t('Дэвж гал өрдө. Дөлийг ногоон зурваст 4 секунд барь.','Fan the fire. Hold the flame in the green for 4 seconds.'));
    const track=el('div','orbTrack'),orb=el('span','','🔥'),status=el('p','lead');track.append(orb);
    const q=this.mini={panel:s,heat:20,held:0};
    q.tick=dt=>{
      q.heat=clamp(q.heat-24*dt,0,100);if(q.heat>66&&q.heat<92)q.held+=dt;
      orb.style.left=q.heat+'%';status.textContent=Math.min(4,q.held).toFixed(1)+' / 4 · '+(q.heat<=66?t('Дэв!','Fan it!'):q.heat>=92?t('Хэт халуун!','Too hot!'):t('Яг таарч байна','Just right'));
      if(q.held>=4)this.fixed([
        duneSay('mice','Зуух асчихлаа! Эмээгийн жор, цөлийн салбар!','The stove is lit! Grandma’s recipe, desert branch!'),
        duneSay('hero','«Хар муур мухлаг» энд ч бас нээгдлээ!','The Black Cat Bun Shop is open here too!',{mouth:'grin'}),
        duneSay('har','Бүх аянчин цугларвал хамтдаа хооллоё. Нэг ширээнд.','Once every traveller is here, we eat together. At one table.',{mouth:'smile',lid:.3})]);
    };
    q.fan=()=>{q.heat=Math.min(100,q.heat+11);Snd.hit(.09,.18,0,900);};
    q.tick(0);s.append(track,status,btn(t('🪭 Дэвэх','🪭 Fan'),'go',q.fan));
  },
  supper(){
    talk([
      duneSay('mice','Бууз бэлэн! Зургаан аяга… үгүй, долоо!','Buns are ready! Six bowls… no, seven!'),
      duneSay('snail','Би энэ буудалд өчигдөр захиалга өгсөн юм. 900 жилийн өмнөх өчигдөр.','I booked a room here yesterday. A yesterday 900 years ago.'),
      duneSay('camel','Сонсогчид минь, цөлд амьдардаг амьтны хувьд хэлье: би элсэнд ДУРГҮЙ.','Dear listeners, as an animal of the desert let me say it: I do NOT like sand.'),
      duneSay('har','Долоо дахь аягыг хэнд тавьсан юм?','Who is the seventh bowl for?',{mouth:'flat',lid:.2}),
      duneSay('hero','Эмээд. Маргааш болоход бэлэн байг гээд.','For Grandma. So it is ready when tomorrow comes.',{mouth:'smile',lid:.1}),
      duneSay('har','…Сайхан аяга байна, хүү минь.','…It is a fine bowl, little one.',{mouth:'sad',lid:.4}),
      duneSay('snail','Цагийг хэн зогсоосныг мэдэх нэгэн бий. Янгир багш. 900 настай. Гэхдээ үргэлж унтчихдаг.','One person knows who stopped time. Master Ibex. He is 900. But he keeps falling asleep.'),
      duneSay('guuba','Хррр… Та нар сонсож байна уу? Энэ хурхираа түүнийх!','Hrrr… Do you hear it? That snore is his!',{mouth:'open'})
    ],()=>{
      const first=!S.duneReward;
      if(first){S.duneReward=1;S.coat=Math.max(1,S.coat);S.fish+=15;}
      gain({food:100,hp:30,en:40});S.water=100;this.advance();
      const s=sheet(t('2-р бүлэг дууслаа','Chapter 2 complete'),()=>layer());
      s.append(el('p','lead',(first?t('🧥 Элсэн дээл: сүүдэргүй газар ус 35%-иар удаан багасна. +15 🐟','🧥 Sand coat: you lose water 35% slower in the sun. +15 🐟')+'\n':'')+t('Дараагийн бүлэг: Унтаж буй багш. Хурхирааг нь дага!','Next chapter: The sleeping master. Follow the snoring!')),
        btn(t('Үргэлжлүүлэх','Continue'),'go',()=>{layer();this.chapter3();}),btn(t('Гутлын хот руу буцах','Return to Boot Town'),'alt',()=>this.leave()));
      layer(s);Snd.win();
    });
  },
  // ---------- the sleeping master ----------
  // The den is drawn on its own small stage so the master can be seen up close.
  den(q){
    const v=el('canvas','cabinView'),c=v.getContext('2d');v.id='duneDen';v.width=760;v.height=340;
    q.paint=dt=>{
      const T=G.t;c.setTransform(1,0,0,1,0,0);
      const g=c.createRadialGradient(500,150,20,430,190,470);g.addColorStop(0,'#c9764e');g.addColorStop(.55,'#8a4636');g.addColorStop(1,'#3d1f2e');c.fillStyle=g;c.fillRect(0,0,760,340);
      c.fillStyle='#e6b273';c.beginPath();c.moveTo(0,292);c.quadraticCurveTo(250,262,500,284);c.quadraticCurveTo(660,296,760,276);c.lineTo(760,340);c.lineTo(0,340);c.fill();
      for(const [x,y,r,a] of [[58,78,30,.4],[150,46,20,-1.2],[676,70,34,2.1],[722,160,20,.9],[330,58,24,-.5]]){ // clocks that all stopped at three
        disc(c,x,y,r,r,'#7a4a34',4);disc(c,x,y,r*.78,r*.78,'#f2d9a6',2);c.save();c.translate(x,y);c.rotate(a*.12);line(c,[[0,0],[0,-r*.58]],1,OUT);line(c,[[0,0],[r*.42,0]],1.6,OUT);c.restore();}
      if(q.scene)q.scene(c,T,dt);
    };
    return v;
  },
  meetMaster(){talk([
    duneSay('hero','Энэ хурхираа… амьтан биш, уул хурхирч байгаа юм шиг!','That snore… it is like a whole mountain snoring!',{mouth:'open'}),
    duneSay('guuba','Уул биш. Янгир багш. Сахлаа дэрлээд унтчихаж.','Not a mountain. Master Ibex. He uses his own beard as a pillow.',{mouth:'smile'}),
    duneSay('hero','Багш аа! Сэрээрэй!','Master! Wake up!',{mouth:'open'}),
    duneSay('ibex','Хррр… таван минут… хррр…','Hrrr… five minutes… hrrr…'),
    duneSay('har','Тэр таван минут 900 жил үргэлжилж байна.','Those five minutes have lasted 900 years.',{mouth:'flat',lid:.3}),
    duneSay('guuba','Чанга дуу хэрэгтэй. Дэн буудлын хонх!','We need something loud. The bell at the inn!',{mouth:'open'})
  ],()=>this.advance());},
  ringBell(){
    const s=this.panel(t('Багшийн чихэнд','Right by his ear'),t('Хамрын бөмбөлөг ТЭСРЭХЭД хонхоо цохь. Гурван удаа.','Ring the bell the moment the bubble POPS. Three times.'));
    const q=this.mini={panel:s,n:0,size:0,dur:1.7,open:0,peek:0},status=el('p','lead');q.view=this.den(q);
    const say=m=>{status.textContent=q.n+'/3 · '+m;};
    q.scene=(c,T)=>{ibex(c,470,312,1.42,{t:T,mode:q.peek>0?'peek':'sleep',bubble:q.open>0?0:q.size});if(q.open>0)text(c,'💥',540,190,40);text(c,'🔔',250+(q.shake>0?Math.sin(T*50)*8:0),220,92);drawCat(c,'hero',150,312,.86,{t:T,act:'sit'});};
    q.tick=dt=>{
      q.peek-=dt;q.shake-=dt;
      if(q.open>0){q.open-=dt;if(q.open<=0){q.size=0;say(t('Оройтлоо. Дахиад хүлээ…','Too late. Wait again…'));}}
      else if(q.peek<=0){q.size+=dt/q.dur;if(q.size>=1){q.size=1;q.open=.95;Snd.hit(.05,.4,0,2400);say(t('ОДОО!','NOW!'));}}
      q.paint(dt);
    };
    q.ring=()=>{
      if(q.peek>0)return;q.shake=.4;Snd.tone(1180,.7,'sine',.2);Snd.tone(1770,.5,'sine',.1,.01);
      if(q.open<=0){q.size=0;say(t('Эрт байна. Чихээ хөдөлгөөд л өнгөрлөө.','Too early. Only his ear moved.'));return;}
      q.open=0;q.size=0;q.dur=1.1+Math.random()*1.5;q.n++;q.peek=1.5;
      say([t('«Өглөө юү?» …Хррр.','“Is it morning?” …Hrrr.'),t('«Дахиад таван минут…» Хррр.','“Five more minutes…” Hrrr.'),t('Сарвуу сунгаж байна…','He is reaching out…')][q.n-1]);
      if(q.n<3)return;
      setTimeout(()=>{if(!s.isConnected)return;layer();talk([
        duneSay('ibex','Аа… сайхан хонх. Баярлалаа.','Ah… a lovely bell. Thank you.'),
        duneSay('hero','Тэр хонхыг… ЭВЭР дээрээ өлгөчихлөө!','He hung the bell… on his HORN!',{mouth:'open'}),
        duneSay('har','Одоо хурхирах болгонд нь жингэнэнэ.','Now it jingles every time he snores.',{mouth:'flat',lid:.2}),
        duneSay('ibex','Хррр… шөл… ганга, сонгинотой… хррр…','Hrrr… soup… with thyme and onion… hrrr…'),
        duneSay('guuba','Зүүдэндээ шөл үнэрлэж байна! Жинхэнэ шөл үнэртвэл сэрэх байх.','He smells soup in his dream! Real soup might wake him.',{mouth:'open'}),
        duneSay('hero','Давс, сонгино, ганга. Явцгаая!','Salt, onion, thyme. Let’s go!',{mouth:'smile'})
      ],()=>this.advance());},1200);
    };
    s.append(q.view,status,btn(t('🔔 Хонх цохих','🔔 Ring the bell'),'go',q.ring));say(t('Хүлээ…','Wait…'));q.tick(0);
  },
  pickFood(i){
    if(i===1&&++this.tug<3){Snd.hit(.08,.2,0,500);this.pop([t('Ыыы!','Hnng!'),t('Хөдөлж байна!','It moved!')][this.tug-1],duneFood[1].x,duneFood[1].y-70);return;}
    const lines=[[
      duneSay('hero','Сүүдэртэй! Энэ бол жинхэнэ давс.','It has a shadow! This salt is real.',{mouth:'smile'}),
      duneSay('har','Сүүдэр хэзээ ч худлаа хэлдэггүй.','A shadow never lies.',{mouth:'smile',lid:.3})
    ],[
      duneSay('hero','Гарчихлаа! …Нүд минь яагаад нулимстай байна?','Got it! …Why are my eyes full of tears?',{mouth:'sad',lid:.2}),
      duneSay('har','Сонгино.','The onion.',{mouth:'flat',lid:.5}),
      duneSay('guuba','Чи ч бас уйлж байна, Хар аа.','You are crying too, Har.',{mouth:'smirk'}),
      duneSay('har','СОНГИНО гэсэн.','I said it is the ONION.',{mouth:'flat',lid:.6})
    ],[
      duneSay('hero','Ганга! Эмээгийн шүүгээ яг ийм үнэртэй байсан.','Thyme! Grandma’s cupboard smelled just like this.',{mouth:'smile'}),
      duneSay('har','Жаахныг нь халаасандаа хий.','Put a little in your pocket.',{mouth:'smile',lid:.3})
    ]][i];
    Snd.good();talk(lines,()=>{
      S.soup=(S.soup||0)|1<<i;this.pop(duneFood[i].icon,this.p.x,this.p.y-105);
      if(S.soup===7)this.advance();else{Save.now(1);this.refresh();toast($('goal').textContent);}
    });
  },
  cook(){
    const s=this.panel(t('Багшийн шөл','The master’s soup'),t('Орц бүрээс 1–3 чимх. Хулганаар амсуулж зөв амтыг ол.','Use 1 to 3 pinches of each. Let the mouse taste it until it is right.'));
    const q=this.mini={panel:s,mix:[1,1,1],want:null},status=el('p','lead',t('Хэр их хийх вэ?','How much of each?')),rows=el('div','duneSoup');
    do q.want=[0,0,0].map(()=>1+(Math.random()*3|0));while(q.want.every((n,i)=>n===q.mix[i]));
    const pads=duneFood.map((f,i)=>{const b=btn('','',()=>q.turn(i));b.setAttribute('aria-label',t(f.mn,f.en));rows.append(b);return b;});
    const show=()=>pads.forEach((b,i)=>{b.textContent=duneFood[i].icon+' '+t(duneFood[i].mn,duneFood[i].en)+'\n'+'●'.repeat(q.mix[i])+'○'.repeat(3-q.mix[i]);});
    q.turn=i=>{q.mix[i]=q.mix[i]%3+1;Snd.tone(420+q.mix[i]*90,.12,'triangle',.18);show();};
    q.taste=()=>{
      const bad=q.mix.findIndex((n,i)=>n!==q.want[i]),good=q.mix.filter((n,i)=>n===q.want[i]).length;
      if(bad>=0){Snd.bad();const f=duneFood[bad],more=q.mix[bad]<q.want[bad];status.textContent=`🐭 ${good}/3 · `+t(f.mn+(more?' бага байна.':' их байна.'),(more?'Not enough: ':'Too much: ')+f.en.toLowerCase()+'.');return;}
      this.mini=null;Snd.win();layer();talk([
        duneSay('mice','МММ! Эмээгийн шөл яг ийм байсан!','MMM! Grandma’s soup was just like this!'),
        duneSay('hero','Эмээ үргэлж нэг чимх илүү хийдэг байсан. «Чамд зориулж» гээд.','Grandma always added one more pinch. “This one is for you”, she said.',{mouth:'smile',lid:.1}),
        duneSay('guuba','Амьсгал гаргахад нь зогсоорой. Тэгэхгүй бол бүгд асгарна.','Stop when he breathes out, or you will spill it all.')
      ],()=>{this.advance();this.start('soup');});
    };
    show();s.append(rows,status,btn(t('🥄 Амсуулах','🥄 Taste'),'go',q.taste));
  },
  feed(){talk([
    duneSay('hero','Багш аа, халуун шөл!','Master, hot soup!',{mouth:'open'}),
    duneSay('ibex','Хлүрп… хлүрп… хррр…','Slurp… slurp… hrrr…'),
    duneSay('hero','…Унтаж байгаад бүгдийг нь уучихлаа.','…He drank it all in his sleep.',{mouth:'flat'}),
    duneSay('guuba','Аягыг нь ч бас долоочихлоо.','He even licked the bowl.',{mouth:'open'}),
    duneSay('har','Хонх болсонгүй. Шөл болсонгүй. Тэгвэл… миний ээлж.','The bell failed. The soup failed. Then… it is my turn.',{mouth:'smirk',lid:.2}),
    duneSay('hero','ТАШИЛТ УУ?!','THE CLAP?!',{mouth:'grin'}),
    duneSay('har','Чи надтай хамт ташна. Нэг алга таших нь чимээ, хоёр нь дуу.','You clap with me. One of us is noise. Two of us are a song.',{mouth:'smile',lid:.3})
  ],()=>{if(S.dune===14)this.advance();});},
  clapAlong(){
    const s=this.panel(t('Харын ташилт','Har’s clap'),t('Харын ташилтыг сонс. Дараа нь яг адилхан таш.','Listen to Har. Then clap exactly the same way.'));
    const q=this.mini={panel:s,n:0,phase:'call',time:-.7,hits:[],har:9,me:9},status=el('p','lead');q.view=this.den(q);
    const beats=()=>DUNE_CLAPS[Math.min(2,q.n)].map(b=>b*DUNE_BEAT),say=m=>{status.textContent=Math.min(3,q.n+1)+'/3 · '+m;};
    const call=()=>{q.phase='call';q.time=-.7;q.hits=[];q.made=0;say(t('Сонс…','Listen…'));};
    const miss=m=>{Snd.bad();q.phase='rest';q.time=0;say(m);};
    q.scene=(c,T)=>{
      const at=HAR_CLAPS[2];ibex(c,560,312,1.36,{t:T,mode:q.n>2?'awake':q.n>1||q.har<.3&&q.n?'peek':'sleep',bell:1,nod:Math.min(q.har,q.me)<.15?-.12:0});
      drawCat(c,'har',330,312,.9,{t:T,pose:harDance(at+Math.min(.2,q.har))});
      drawCat(c,'hero',130,312,.86,{t:T,act:'sit',sq:q.me<.16?1.4:0});if(q.me<.2)text(c,'👏',130,130-q.me*90,54);
      const d=DUNE_CLAPS[Math.min(2,q.n)],w=60,x0=380-d.at(-1)*w/2;
      rr(c,x0-34,10,d.at(-1)*w+68,38,19,'#1d1236cc',0);d.forEach((b,i)=>disc(c,x0+b*w,29,11,11,i<(q.phase==='turn'?q.hits.length:q.phase==='call'?q.made:q.phase==='won'?9:0)?q.phase==='call'?'#8fd8ff':'#ffd358':'#6d5a86',3));
    };
    q.tick=dt=>{
      const was=q.time;q.time+=dt;q.har+=dt;q.me+=dt;
      if(q.phase==='call'){
        for(const b of beats())if(b>was&&b<=q.time||b===0&&was<0&&q.time>=0){Snd.clap();q.har=0;q.made++;}
        if(q.time>beats().at(-1)+.45){q.phase='turn';q.time=0;say(t('Чиний ээлж! Таш!','Your turn! Clap!'));}
      }else if(q.phase==='turn'&&q.hits.length&&q.time>beats()[q.hits.length]+.24)miss(t('Хоцорчихлоо. Дахиад сонс.','Too late. Listen again.'));
      else if(q.phase==='rest'&&q.time>1.1)call();
      q.paint(dt);
    };
    q.clap=()=>{
      if(q.phase!=='turn')return;
      if(!q.hits.length)q.time=0;
      const want=beats()[q.hits.length];Snd.clap();q.me=0;
      if(Math.abs(q.time-want)>.24)return miss(t('Эрт байна. Дахиад сонс.','Too early. Listen again.'));
      q.hits.push(q.time);if(q.hits.length<beats().length)return;
      if(q.n<2){q.n++;q.phase='rest';q.time=0;Snd.good();say(q.n===1?t('Чих нь хөдөллөө!','His ear moved!'):t('Нэг нүдээ нээлээ!','One eye is open!'));return;}
      q.n=3;q.phase='won';q.har=0;Snd.clap();Snd.win();status.textContent=t('СЭРЛЭЭ!','HE IS AWAKE!');
      setTimeout(()=>s.isConnected&&this.wake(),1500);
    };
    // Rhythm is judged on the press, not the release. A keyboard press arrives as a click without a pointer.
    const b=btn(t('👏 Таших','👏 Clap'),'go big');b.onpointerdown=e=>{e.preventDefault();Snd.unlock();q.clap();};b.onclick=e=>{if(!e.detail)q.clap();};
    s.append(q.view,status,b);call();q.tick(0);
  },
  wake(){
    this.mini=null;layer();talk([
      duneSay('ibex','ХЭН ТАШВ?! …Аа. Өглөө болсон уу?','WHO CLAPPED?! …Ah. Is it morning?'),
      duneSay('har','Гурван цаг.','Three o’clock.',{mouth:'flat',lid:.3}),
      duneSay('ibex','Тэгвэл би хоцроогүй байна. Сайн.','Then I am not late. Good.'),
      duneSay('hero','Багш аа, маргааш яагаад ирдэггүй юм бэ?','Master, why does tomorrow never come?',{mouth:'flat'}),
      duneSay('ibex','Цагийн нүүрэн дээр арван хоёр цаг багтдаг. Нэг нь гадаа үлджээ. Тэр гомдоод нарыг барьчихсан юм.','A clock face has room for twelve hours. One was left outside. It was hurt, so it caught the sun and held on.'),
      duneSay('ibex','Арван гурав дахь цаг.','The Thirteenth Hour.'),
      duneSay('hero','Би түүнийг ялна! Маргааш болбол Эмээ ирнэ!','I will beat it! When tomorrow comes, Grandma will come!',{mouth:'grin'}),
      duneSay('ibex','…Чи хэнийг хүлээж байгаагаа мэдэх үү, хүү минь?','…Do you know what you are waiting for, child?'),
      duneSay('hero','Мэднэ. Эмээг.','I do. Grandma.',{mouth:'smile'}),
      duneSay('har','…','…',{mouth:'sad',lid:.5}),
      duneSay('ibex','Тийм бол гурван шалгуур: Тэвчээр. Санах. Тавьж явуулах. Сүүлийнх нь хамгийн хүнд.','Then there are three trials: Patience. Memory. Letting go. The last is the heaviest.'),
      duneSay('hero','Би бэлэн! Эхнийх нь хэзээ вэ?','I am ready! When is the first?',{mouth:'open'}),
      duneSay('ibex','Одоохон. Эхлээд нэг хичээл: цохилтыг бүү зугт. Түүнийг өнгөрөөж… өнгө… хррр…','Right away. First, a lesson: do not run from a blow. Let it pass… let it… hrrr…'),
      duneSay('guuba','Босоогоороо унтчихлаа.','He fell asleep mid-sentence.',{mouth:'open'})
    ],()=>{
      const first=!S.ibex;if(first){S.ibex=1;S.fish+=15;S.sand+=10;}
      this.advance();const s=sheet(t('3-р бүлэг дууслаа','Chapter 3 complete'),()=>layer());
      s.append(el('p','lead',(first?t('🐐 Багшийн 1-р хичээл: тулаанд бултах хугацаа чинь уртаслаа. +15 🐟 +10 ⏳','🐐 The master’s first lesson: your dodge lasts longer in fights. +15 🐟 +10 ⏳')+'\n':'')+t('Дараагийн бүлэг: Тэвчээрийн шалгуур. Багштай дахин ярь.','Next chapter: The Trial of Patience. Talk to the master again.')),
        btn(t('Үргэлжлүүлэх','Continue'),'go',()=>{layer();this.chapter4();}),btn(t('Гутлын хот руу буцах','Return to Boot Town'),'alt',()=>this.leave()));
      layer(s);Snd.win();
    });
  },
  // ---------- the trial of patience ----------
  startTrial(){talk([
    duneSay('hero','Багш аа! Хичээлээ дуусгаагүй шүү дээ!','Master! You never finished the lesson!',{mouth:'open'}),
    duneSay('ibex','…өнгөрөөж байгаад хариул. Аа, чи хараахан энд байна уу?','…let it pass, then answer. Ah, are you still here?'),
    duneSay('ibex','Эхний шалгуур: Тэвчээр. Хойд талбайд элсэн цагчид нарыг манадаг.','The first trial: Patience. In the north field the sand watchmen guard the sun.'),
    duneSay('hero','Би гүйгээд л очъё!','I’ll run there right now!',{mouth:'grin'}),
    duneSay('ibex','Яг тэгж болохгүй. Яарсан хүнийг элс иддэг.','That is exactly what you must not do. Sand eats those who hurry.'),
    duneSay('har','Би яарч үзээгүй. Надад амархан байх.','I have never hurried in my life. This should be easy for me.',{mouth:'smirk',lid:.4})
  ],()=>this.advance());},
  meetWatch(){talk([
    duneSay('watch','ЗОГС. Одоо хэдэн цаг болж байна?','HALT. What time is it?'),
    duneSay('hero','Гурван цаг.','Three o’clock.',{mouth:'flat'}),
    duneSay('watch','Зөв. 900 жил үргэлж зөв хариулт байсан.','Correct. It has been the correct answer for 900 years.'),
    duneSay('hero','Би орой болгомоор байна.','I want to bring the evening back.',{mouth:'smile'}),
    duneSay('watch','Орой болоход гурван хором дутуу. Гурвуулаа энэ талбайд төөрсөн.','Evening is three moments short. All three are lost in this field.'),
    duneSay('guuba','Би барьж чадна! Би маш хурдан!','I can catch them! I am very fast!',{mouth:'open'}),
    duneSay('watch','Хормыг барьдаггүй. ХҮЛЭЭДЭГ. Ойртоод хөдөлгөөнгүй зогс.','You do not catch a moment. You WAIT for it. Get close and stand still.'),
    duneSay('watch','Элс ч мөн адил: алхвал живнэ, зогсвол дээш өргөгдөнө. Чулуун дээр амар.','The sand is the same: walk and you sink, stop and it lifts you. Rest on the stones.')
  ],()=>this.advance());},
  inField(){const [x,y,w,h]=DUNE_FIELD,p=this.p;return S.dune===18&&!this.job&&p.x>x&&p.x<x+w&&p.y>y&&p.y<y+h;},
  guards(){return DUNE_GUARDS.map(([x,y,w],i)=>({x:x+Math.sin(this.wind*.36+i*1.9)*w,y,flip:Math.cos(this.wind*.36+i*1.9)<0}));},
  patience(dt){
    const p=this.p,on=DUNE_STONES.find(q=>((p.x-q[0])/56)**2+((p.y-q[1])/36)**2<1),field=this.inField();
    if(on||!field){this.sink=Math.max(0,this.sink-2.4*dt);if(on)this.safe=on;}
    else if(p.moving){
      const near=this.guards().some(q=>dist(q.x,q.y,p.x,p.y)<105);this.sink+=dt*(near?1.15:.56);
      if(this.sink>=1){this.sink=0;[p.x,p.y]=this.safe;Snd.hit(.3,.4,0,260);toast(t('⏳ Живлээ! Цагчин: «Яаравч хүрэхгүй.» Богино алх, зогс, дахин алх.','⏳ You sank! Watchman: “Hurry, and you will be late.” Take a few steps, stop, then go on.'));}
    }else this.sink=Math.max(0,this.sink-.75*dt);
    this.mo.forEach((q,i)=>{
      if(S.moments>>i&1)return;const d=dist(q.x,q.y,p.x,p.y)||1,[hx,hy]=duneMoments[i];
      let tx=hx+Math.sin(G.t*.9+i)*26,ty=hy+Math.cos(G.t*.7+i)*14,v=60;q.near=d<200;
      if(d<200&&p.moving){q.calm=0;if(d<150){const a=Math.atan2(q.y-p.y,q.x-p.x);tx=q.x+Math.cos(a)*60;ty=q.y+Math.sin(a)*60;v=250;}}
      else if(d<200){q.calm+=dt;if(q.calm>.5){tx=p.x;ty=p.y;v=78;}}else q.calm=0;
      const e=dist(q.x,q.y,tx,ty)||1,k=Math.min(e,v*dt);q.x+=(tx-q.x)/e*k;q.y+=(ty-q.y)/e*k;
      const h=dist(q.x,q.y,hx,hy);if(!q.calm&&h>110){q.x=hx+(q.x-hx)*110/h;q.y=hy+(q.y-hy)*110/h;}
      if(q.calm>.5&&dist(q.x,q.y,p.x,p.y)<14){
        S.moments|=1<<i;Snd.good();Snd.tone(1568,.8,'sine',.12,.1);this.pop(t('✨ Нэг хором','✨ One moment'),p.x,p.y-105);Save.now(1);this.refresh();
        if(S.moments===7)toast(t('Гурван хором бүрдлээ! Ахлах цагчинд үзүүл.','All three moments! Show them to the chief watchman.'));
      }
    });
  },
  chief(){talk([
    duneSay('hero','Аан? Та яаж надаас түрүүлээд энд ирчихсэн юм бэ?','Huh? How did you get here before me?',{mouth:'open'}),
    duneSay('watch','Би яараагүй.','I did not hurry.'),
    duneSay('har','…Би энэ хүнд дуртай болж байна.','…I am starting to like this one.',{mouth:'smile',lid:.4}),
    duneSay('watch','Гурван хором бүрэн байна. Одоо сүүлийн даалгавар. Хамгийн хэцүү нь.','All three moments are here. Now the last task. The hardest one.'),
    duneSay('hero','Би бэлэн! Юу хийх вэ?','I am ready! What do I do?',{mouth:'grin'}),
    duneSay('watch','ЮУ Ч БҮҮ ХИЙ.','NOTHING.')
  ],()=>{this.advance();this.nothing();});},
  nothing(){
    const s=this.panel(t('Юу ч бүү хий','Do nothing'),t('24 секунд юу ч бүү дар.','For 24 seconds, press nothing.'));
    const q=this.mini={panel:s,time:0,tries:0,scold:0},status=el('p','lead'),track=el('div','patience'),bar=el('i');track.append(bar);
    q.press=()=>{
      if(q.done)return;q.time=0;q.scold=2.4;q.tries++;Snd.bad();
      status.textContent='🗿 '+t(...[['Тэр товч юу ч хийдэггүй. Чи л хийсэн.','That button does nothing. You did.'],['Дахиад. Надад цаг байна. 900 жил.','Again. I have time. 900 years.'],['Гарт чинь өөрийн гэсэн бодол байна уу?','Does your paw have a mind of its own?']][(q.tries-1)%3]);
    };
    const b=btn('','go big',q.press);
    q.tick=dt=>{
      if(q.done)return;q.time+=dt;q.scold-=dt;
      const i=Math.min(5,q.time/4|0),label=t(...DUNE_LURES[i]);if(b.textContent!==label){b.textContent=label;if(i)Snd.tone(620+i*70,.12,'triangle',.12,0,120);}
      b.style.transform=i?`rotate(${Math.sin(q.time*(5+i*2))*(.6+i*.35)}deg) scale(${1+.02*i*Math.abs(Math.sin(q.time*4))})`:'';
      bar.style.width=Math.min(100,q.time/24*100)+'%';
      if(q.scold<=0){const m=q.time<8?t('Зүгээр л сууж бай…','Just sit there…'):q.time<16?t('Хар: «Би яг энэ шалгуурт зориулж төрсөн муур.»','Har: “I was born for this trial.”'):t('Гууба: «Дарах уу? Дарахгүй юу? Дарах уу?»','Guuba: “Press it? Don’t? Press it?”');if(status.textContent!==m)status.textContent=m;}
      if(q.time<24)return;
      q.done=true;b.disabled=true;Snd.win();setTimeout(()=>{if(!s.isConnected)return;layer();talk([
        duneSay('watch','…','…'),
        duneSay('hero','…','…',{mouth:'flat'}),
        duneSay('guuba','Дууссан уу? ДУУССАН УУ?','Is it over? IS IT OVER?',{mouth:'open'}),
        duneSay('watch','Дууссан. Хоёр минутын өмнө. Чи хэзээ асуух бол гэж хүлээж байлаа.','It is. It ended two minutes ago. Thank you for not asking.'),
        duneSay('watch','Хормуудыг нарны цагт тавь. Дараа нь нүдээ ань. Ширтсэн цаг хэзээ ч хөдөлдөггүй.','Set the moments on the sundial. Then close your eyes. A clock never moves while you stare at it.')
      ],()=>this.advance());},500);
    };
    s.append(track,b,status);q.tick(0);
  },
  // Close your eyes and wait for the crickets. Opening them too soon scares the shadow back.
  closeEyes(){
    const s=this.panel(t('Ширтэхгүй бол цаг хөдөлнө','Time moves when nobody stares'),t('Товчийг ДАРААД БАРЬ: нүд чинь аниастай байна. Царцаа дуугартал бүү нээ.','PRESS AND HOLD to keep your eyes closed. Do not open them until the crickets sing.'));
    const v=el('canvas','cabinView'),c=v.getContext('2d'),status=el('p','lead'),q=this.mini={panel:s,shut:false,dark:0,lid:0,need:11+Math.random()*4,sang:false};v.id='duneDen';v.width=760;v.height=340;
    const noise=[[2.2,'🐾 '+t('…алхаа?','…footsteps?')],[4.4,t('Гууба: «Хараач! ХАРААЧ!»','Guuba: “Look! LOOK!”')],[6.6,t('Тэмээ: «Энэ шууд дамжуулалт уу?»','Temee: “Is this live?”')],[8.8,'🥟 '+t('…бууз үнэртэж байна…','…you smell buns…')]];
    q.set=on=>{
      if(q.won||q.shut===on)return;q.shut=on;
      if(on){status.textContent=t('Хүлээ…','Wait…');Snd.tone(220,.3,'sine',.12);return;}
      if(q.sang){q.won=true;Snd.win();status.textContent=t('ОРОЙ БОЛЛОО!','IT IS EVENING!');setTimeout(()=>s.isConnected&&this.dusk(),2600);return;}
      if(q.dark>.4){Snd.bad();status.textContent=t('Эрт нээчихлээ! Сүүдэр айгаад буцчихлаа. Дахиад.','Too soon! The shadow got shy and ran back. Try again.');}
      q.dark=Math.min(q.dark*.4,4);
    };
    q.paint=dt=>{
      const T=G.t,k=q.won?1:Math.min(.55,q.dark/q.need*.55),mix=(a,b)=>'rgb('+[0,1,2].map(i=>Math.round(a[i]+(b[i]-a[i])*k))+')';
      const g=c.createLinearGradient(0,0,0,260);g.addColorStop(0,mix([126,206,232],[74,52,110]));g.addColorStop(.6,mix([250,226,170],[214,104,96]));g.addColorStop(1,mix([246,206,140],[255,176,96]));c.fillStyle=g;c.fillRect(0,0,760,340);
      const X=560,Y=70+k*150;if(!q.won)for(let i=0;i<12;i++){c.save();c.translate(X,Y);c.rotate(i*.524+T*.1);blob(c,'M-7 -46 L0 -66 L7 -46Z','#ffd358',0);c.restore();}disc(c,X,Y,36,36,q.won?'#fff0b4':'#ffd358',4);
      disc(c,140,330,330,90,mix([238,185,119],[150,86,96]),0);disc(c,600,344,380,80,mix([244,204,142],[176,102,96]),0);
      c.save();c.translate(410,318);c.scale(1.35,1.35);c.fillStyle='#5b2f4a66';c.beginPath();c.moveTo(-20,0);c.lineTo(20,0);c.lineTo(-60-k*150,16+k*6);c.closePath();c.fill();this.prop(c,'sundial',0,0);for(let i=0;i<3;i++){const a=T*.8+i*2.09;moment(c,Math.cos(a)*70,-84+Math.sin(a)*22,.62,{t:T+i,calm:1});}c.restore();
      drawCat(c,'har',90,318,.74,{t:T,pose:{mouth:'flat',lid:q.shut?1:.3}});drawCat(c,'hero',210,320,.8,{t:T,act:'sit',flip:0});if(S.guuba)drawCat(c,'guuba',680,318,.7,{t:T,flip:1,pose:{mouth:'smile'}});
      q.lid+=((q.shut?1:0)-q.lid)*Math.min(1,dt*9);
      if(q.lid>.02){c.fillStyle='#1c1030';const h=176*q.lid;c.fillRect(0,0,760,h);c.fillRect(0,340-h,760,h);
        if(q.lid>.9){const n=q.sang?'🦗 '+t('чир-чир… чир-чир…','chirp… chirp…'):noise.filter(([a])=>q.dark>a&&q.dark<a+1.6).at(-1)?.[1];if(n)text(c,n,380,178,q.sang?34:26,q.sang?'#ffe07c':'#b9a3e0');}}
    };
    q.tick=dt=>{
      if(q.shut&&!q.won){q.dark+=dt;if(!q.sang&&q.dark>=q.need){q.sang=true;status.textContent=t('🦗 Царцаа! Одоо нүдээ нээ.','🦗 Crickets! Open your eyes now.');}
        if(q.sang&&!(q.chirp>G.t)){q.chirp=G.t+.7;for(let i=0;i<3;i++)Snd.tone(4300,.05,'triangle',.05,i*.07);}}
      q.paint(dt);
    };
    const b=btn(t('😌 Дараад барь','😌 Press and hold'),'go big'),up=()=>q.set(false);
    // Held with a finger or mouse. From a keyboard, one press closes the eyes and the next opens them.
    b.onpointerdown=e=>{e.preventDefault();Snd.unlock();q.set(true);const end=()=>{removeEventListener('pointerup',end);removeEventListener('pointercancel',end);up();};addEventListener('pointerup',end);addEventListener('pointercancel',end);};
    b.onclick=e=>{if(!e.detail)q.set(!q.shut);};b.oncontextmenu=e=>e.preventDefault();b.style.touchAction='none';
    status.textContent=t('Сүүдэр хараахан хөдлөхгүй байна.','The shadow is not moving yet.');s.append(v,status,b);q.tick(0);
  },
  dusk(){
    this.mini=null;layer();talk([
      duneSay('hero','Сүүдэр… ХӨДӨЛЛӨӨ! Тэнгэр улаан болчихжээ!','The shadow… MOVED! The sky has turned red!',{mouth:'open'}),
      duneSay('guuba','Би 900 жил орой гэж юу болохыг таамаглаж байсан. Энэ илүү гоё байна.','For 900 years I have been guessing what evening is. This is better.',{mouth:'smile'}),
      duneSay('har','Орой гэдэг гэр лүүгээ харьдаг цаг.','Evening is when you go home.',{mouth:'smile',lid:.4}),
      duneSay('hero','Эмээ орой болгон цонхондоо дэн асаадаг байсан. Намайг олоосой гэж.','Every evening Grandma lit a lamp in her window. So I could find my way.',{mouth:'smile',lid:.2}),
      duneSay('hero','Маргааш болоход ганц шөнө л үлдлээ!','Now only one night is left before tomorrow!',{mouth:'grin'}),
      duneSay('har','…Дэн буудалд дэн асаая, хүү минь.','…Let’s light a lamp at the inn, little one.',{mouth:'smile',lid:.5})
    ],()=>this.advance());
  },
  eveningMeal(){
    talk([
      duneSay('mice','Дэн буудал анх удаа ДЭН асаалаа! Нэр нь одоо л утгатай боллоо.','The inn has lit its lamps for the first time! At last it feels like an inn.'),
      duneSay('snail','Би өглөө гарсан гэж бодсон. Орой болчихож. Хурдан хүрчихлээ.','I thought I set out this morning. It is evening already. How fast I am.'),
      duneSay('camel','Оройн дугаар! 900 жилийн анхных! …Сүлжээ алга.','The evening episode! The first in 900 years! …No signal.'),
      duneSay('hero','Долоо дахь аяганы дэргэд дэн тавъя. Эмээ холоос харна.','Let’s put a lamp by the seventh bowl. Grandma will see it from far away.',{mouth:'smile',lid:.1}),
      duneSay('har','…Тэгье. Хамгийн тодыг нь.','…Yes. The brightest one.',{mouth:'sad',lid:.4}),
      duneSay('ibex','Хррр… 2-р хичээл: яг цагтаа бултвал… цаг өөрөө чамд зай тавина… хррр…','Hrrr… lesson two: dodge at just the right moment… and time itself will make room for you… hrrr…'),
      duneSay('guuba','Тэр хэзээ ирсэн юм?! Бас унтаж байгаа юм уу?!','When did he get here?! And is he asleep?!',{mouth:'open'})
    ],()=>{
      const first=S.ibex<2;if(first){S.ibex=2;S.fish+=15;S.sand+=12;}
      gain({food:100,hp:30,en:40});S.water=100;this.advance();const s=sheet(t('4-р бүлэг дууслаа','Chapter 4 complete'),()=>layer());
      s.append(el('p','lead',(first?t('🐐 Багшийн 2-р хичээл: цохилт буухын яг өмнө бултвал дайсан удааширна. +15 🐟 +12 ⏳','🐐 The master’s second lesson: dodge just before a blow lands and your enemy slows down. +15 🐟 +12 ⏳')+'\n':'')+t('🌇 Цөлд орой боллоо: ус удаан багасна, самбарт 📻 шинэ ажил гарлаа.\nДараагийн бүлэг: Санах шалгуур. Багш ширээний дэргэд унтчихаж.','🌇 Evening is back: water lasts longer, and there is a new 📻 job on the board.\nNext chapter: The Trial of Memory. The master fell asleep by the table.')),
        btn(t('Үргэлжлүүлэх','Continue'),'go',()=>{layer();this.chapter5();}),btn(t('Гутлын хот руу буцах','Return to Boot Town'),'alt',()=>this.leave()));
      layer(s);Snd.win();
    });
  },
  // ---------- the trial of memory ----------
  startMemory(){talk([
    duneSay('hero','Багш аа. Орой болсон. Одоо сэрж болно.','Master. It is evening. You can wake up now.',{mouth:'smile'}),
    duneSay('ibex','Орой бол унтах цаг. …За. Хоёр дахь шалгуур: Санах.','Evening is bedtime. …Fine. The second trial: Memory.'),
    duneSay('hero','Амархан! Би юу ч мартдаггүй. …Би юу гэж байлаа?','Easy! I never forget anything. …What was I saying?',{mouth:'grin'}),
    duneSay('ibex','Арван гурав дахь цаг чиний гурван өдрийг цамхагтаа аваачсан. Эмээтэйгээ байсан гурван өдрийг.','The Thirteenth Hour has taken three of your days into its tower. The three days with your grandma.'),
    duneSay('hero','Тэр өдрүүд… МИНИЙХ.','Those days… are MINE.',{mouth:'flat',lid:.2}),
    duneSay('har','Ороолтоо хар. Утас нь сул гарч, элсэн дээгүүр явж байна.','Look at your scarf. A thread has come loose and runs off across the sand.',{mouth:'flat',lid:.2}),
    duneSay('hero','Эмээгийн улаан утас! Оёдол нь ийм байсан: хоёр загалмай, нэг зураас. ✕✕ ―','Grandma’s red thread! Her stitch went like this: two crosses, one line. ✕✕ ―',{mouth:'open'}),
    duneSay('ibex','Хуурамч утас бас бий. Нүдээрээ биш, санаж яв… хррр…','There are false threads too. Do not just look. Remember… hrrr…')
  ],()=>this.advance());},
  threadTick(){
    const k=S.thread||0,p=this.p;if(this.job||this.lead||k>3)return;
    const f=DUNE_FORGED[k];
    if(!this.lost[k]&&dist(...f,p.x,p.y)<64){
      this.lost[k]=1;Snd.bad();toast(t(...[
        ['🧦 Утасны үзүүрт Гуубагийн алдсан оймс байна. Энэ эмээгийн оёдол биш.','🧦 At the end is a sock Guuba lost. This is not Grandma’s stitch.'],
        ['📜 «Ойртож байна! — 13» …Хэн нэгэн намайг шоолж байна.','📜 “Getting warmer! — 13” …Somebody is making fun of me.'],
        ['🧵 Хоосон дамар. Гурван загалмай биш, ХОЁР байсан!','🧵 An empty spool. It was TWO crosses, not three!'],
        ['📜 «Нээрээ энүүгээр шүү! — 13» Буцъя.','📜 “It really is this way! — 13” Let’s go back.']][k]));return;
    }
    if(dist(...DUNE_THREAD[k+1],p.x,p.y)>70)return;
    S.thread=k+1;Save.now(1);Snd.good();
    if(k===3)return talk([
      duneSay('hero','Цагтай цамхаг! Утас хаалган доогуур нь ороод явчихаж.','A clock tower! The thread goes in under the door.',{mouth:'open'}),
      duneSay('guuba','Би энд 900 жил амьдарсан. Энэ цамхаг өчигдөр байгаагүй!','I lived here for 900 years. This tower was not here yesterday!',{mouth:'open'}),
      duneSay('har','Чи өөрөө «өчигдөр гэж байхгүй» гэсэн.','You said there is no such thing as yesterday.',{mouth:'smirk',lid:.3})],()=>this.advance());
    talk([[
      duneSay('hero','Энд ороолт минь цоорсон. Эмээ «Нааш ир» гэсэн.','This is where my scarf tore. Grandma said “Come here.”',{mouth:'smile',lid:.2}),
      duneSay('gran','Улаан утсаар нөхөөд өгье. Холоос харагдана.','I will mend it with red thread. So it can be seen from far away.')
    ],[
      duneSay('hero','Зүү нь надад нэг ч удаа хүрээгүй. Би чичирч байсан ч гэсэн.','Her needle never once touched me. Even though I was shivering.',{mouth:'smile',lid:.3}),
      duneSay('har','Намайг бол гурван удаа хатгаж байсан. Би зугтаах гээд л.','She pricked me three times. I kept trying to run away.',{mouth:'smirk',lid:.4})
    ],[
      duneSay('hero','Эмээ оёхдоо дуу аялдаг байсан. Үгийг нь мартчихаж… Аяыг нь санаж байна.','Grandma used to hum as she sewed. I forgot the words… but I remember the tune.',{mouth:'flat',lid:.2}),
      duneSay('har','Үг байгаагүй. Тэр «пүм-пүм» л гэдэг байсан.','There were no words. She just went “pum-pum”.',{mouth:'smile',lid:.4})
    ]][k],()=>this.refresh());
  },
  enterTower(){talk([
    duneSay('hero','Дотор нь… эмээгийн мухлаг үнэртэж байна.','Inside… it smells like Grandma’s shop.',{mouth:'open'}),
    duneSay('har','Зургаан дурсамж. Бүгд холилдчихож.','Six memories. All mixed up.',{mouth:'flat',lid:.3}),
    duneSay('hero','Би дарааллыг нь мэднэ. Би тэнд байсан.','I know the order. I was there.',{mouth:'flat',lid:.1})
  ],()=>this.order());},
  stage(){const v=el('canvas','cabinView');v.id='duneDen';v.width=760;v.height=340;return v;},
  order(){
    const s=this.panel(t('Эмээтэй байсан гурван өдөр','Three days with Grandma'),t('Болсон дарааллаар нь дар. Алдвал сүүлчийнх нь буцаж унана.','Tap them in the order they happened. A mistake knocks the last one loose.'));
    const v=this.stage(),c=v.getContext('2d'),status=el('p','lead'),grid=el('div','duneMemo'),q=this.mini={panel:s,n:0,hand:0,shake:0},cards=[];
    const mixed=[0,1,2,3,4,5].map(i=>[Math.random(),i]).sort((a,b)=>a[0]-b[0]).map(a=>a[1]);if(mixed[0]===0)mixed.push(mixed.shift());
    q.place=i=>{
      if(q.done||i<q.n)return;
      if(i!==q.n){
        const want=duneMemories[q.n];q.n=Math.max(0,q.n-1);q.shake=.5;Snd.bad();Snd.tone(330,.4,'triangle',.15,0,-160);
        status.textContent=t('Хар: «','Har: “')+t(...want.clue)+t('»','”');
      }else{
        q.n++;Snd.tone([523,587,659,784,880,1047][i],.4,'triangle',.18);status.textContent=q.n<6?t(...[['Үлээж идээрэй гэсэн. Би үлээгээгүй. Хэлээ түлсэн.','She told me to blow on it. I did not. I burned my tongue.'],['Урт «оо»-той.','With a long “oo”.'],['Өдөр бүр дүүрэн.','Full, every day.'],['✕✕ ―','✕✕ ―'],['Тэр инээсэн. Бас хадгалсан.','She laughed. And she kept it.']][i]):'';
      }
      cards.forEach((b,k)=>{b.disabled=k<q.n;});
      if(q.n===6){q.done=true;Snd.win();setTimeout(()=>{if(!s.isConnected)return;layer();talk([
        duneSay('hero','Энэ бол миний гурван өдөр. Ганц ч минут нь дутуугүй.','These are my three days. Not a minute is missing.',{mouth:'smile'}),
        duneSay('guuba','Гэхдээ зургууд нь… нэг л биш байна. Хэн нэгэн зурчихсан юм шиг.','But the pictures… something is off. As if somebody drew on them.',{mouth:'flat'}),
        duneSay('hero','Арван гурав дахь цаг! Тэр тэнд байгаагүй болохоор буруу зурчихаж!','The Thirteenth Hour! It was never there, so it drew them wrong!',{mouth:'open'})
      ],()=>{this.advance();this.forged();});},900);}
    };
    q.tick=dt=>{
      const T=G.t;q.shake=Math.max(0,q.shake-dt);q.hand+=(q.n-q.hand)*Math.min(1,dt*6);
      const g=c.createLinearGradient(0,0,0,340);g.addColorStop(0,'#4a2c4e');g.addColorStop(1,'#8a4a40');c.fillStyle=g;c.fillRect(0,0,760,340);
      for(const [x,y,R,a] of [[70,70,52,1],[700,90,64,-1],[640,300,44,1],[120,290,58,-1]]){c.save();c.translate(x,y);c.rotate(a*T*.2);for(let i=0;i<10;i++){const e=i*.628;disc(c,Math.cos(e)*R,Math.sin(e)*R,9,9,'#c98a3c',3);}disc(c,0,0,R,R,'#b8742f',4);disc(c,0,0,R*.45,R*.45,'#5a2f42',4);c.restore();}
      c.save();c.translate(380+Math.sin(T*60)*q.shake*12,172);disc(c,0,0,164,160,'#8a5a3c',7);disc(c,0,0,148,144,'#f6e3b8',4);
      for(let i=0;i<6;i++){
        const a=i*1.047-1.571+.52,X=Math.cos(a)*104,Y=Math.sin(a)*100,on=i<q.n;disc(c,X,Y,31,31,on?'#fff8e4':'#d9bb86',on?4:3);
        if(on)text(c,duneMemories[i].icon,X,Y+2,34);else text(c,'?',X,Y+2,26,'#8a5a3c',null);
      }
      c.save();c.rotate((q.hand-.5)*1.047);blob(c,'M-6 12 L-3 -62 L0 -72 L3 -62 L6 12Z','#5b3350',3);c.restore();disc(c,0,0,10,10,'#ffc93c',4);c.restore();
      drawCat(c,'har',620,326,.62,{t:T,pose:{mouth:q.shake?'smirk':'flat',lid:.35}});drawCat(c,'hero',140,328,.68,{t:T,act:'sit',flip:0});
    };
    for(const i of mixed){const m=duneMemories[i],b=btn(m.icon+' '+t(m.mn,m.en),'',()=>q.place(i));cards[i]=b;grid.append(b);}
    status.textContent=t('Хамгийн түрүүнд юу болсон бэ?','What happened first?');s.append(v,status,grid);q.tick(0);
  },
  shop(c,T,scene,fixed,glow){
    c.drawImage(shopBack(),0,-60,760,407);
    const it=scene.items,bad=k=>k===scene.bad&&!fixed,find=k=>it.find(q=>q[0]===k);
    const moon=find('moon');if(moon){rr(c,moon[1]-46,moon[2]-50,92,100,8,'#7a4a2c',5);rr(c,moon[1]-37,moon[2]-41,74,82,4,'#29285c',3);disc(c,moon[1]+8,moon[2]-8,17,17,'#fff3c8',0);disc(c,moon[1]+15,moon[2]-13,14,14,'#29285c',0);}
    const G_=find('gran');gran(c,G_[1],272,1.28,{t:T,wave:fixed});
    c.drawImage(shopFront(),0,240,760,434);
    for(const [k,x,y] of it){
      if(k==='sign'){rr(c,x-150,y-26,300,48,8,'#a8652f',5);text(c,bad(k)?t('Хар нохой мухлаг','Black Dog Buns'):t('Хар муур мухлаг','Black Cat Buns'),x,y,25,'#ffe9b8');}
      if(k==='plate'){disc(c,x,y+10,64,15,'#dfe9f5',4);for(let i=-1;i<2;i++)bz(c,x+i*32,y-6,1.15);for(let i=0;i<3;i++){const u=(T*.5+i/3)%1;c.globalAlpha=(1-u)*.6;disc(c,x-26+i*26+Math.sin(u*6)*5,y-34-u*42,6+u*8,6+u*7,'#fff',0);}c.globalAlpha=1;}
      if(k==='mice'){mouse(c,x-30,y+18,1.02,{t:T,k:1,bz:1});mouse(c,x+34,y+18,1.12,{t:T+1,hat:1});}
      if(k==='bowl'){if(!bad(k))for(const [a,b] of [[-20,-14],[20,-14],[0,-26]])bz(c,x+a,y+b,.95);blob(c,`M${x-50} ${y-8} Q${x-44} ${y+22} ${x} ${y+22} Q${x+44} ${y+22} ${x+50} ${y-8}Z`,'#5b7fc4',4.5);if(bad(k))disc(c,x,y-8,50,11,'#33487a',4);text(c,t('ХАР','HAR'),x,y+7,17,'#fff');}
      if(k==='scarf'){blob(c,`M${x-46} ${y+18} Q${x-54} ${y-14} ${x-6} ${y-12} Q${x+50} ${y-16} ${x+46} ${y+18} Q${x} ${y+26} ${x-46} ${y+18}Z`,'#1fa39a',4.5);this.stitches(c,'xx-',x-14,y+4,0,'#e2352b');}
      if(k==='jar'){for(let i=0;i<12;i++)disc(c,x-20+i%4*13,y+14-(i/4|0)*12,8,5,'#ffc93c',2.5);c.globalAlpha=.2;rr(c,x-32,y-42,64,64,12,'#d9f4ff',0);c.globalAlpha=1;c.strokeStyle=OUT;c.lineWidth=4;c.beginPath();c.roundRect(x-32,y-42,64,64,12);c.stroke();rr(c,x-34,y-54,68,14,5,'#c98a4a',4);}
      if(k==='bun'){disc(c,x,y+14,46,11,'#dfe9f5',4);c.save();c.translate(x,y-4);if(!bad(k)){c.transform(1,.3,-.45,.86,0,0);c.rotate(-.16);}bz(c,0,0,1.7);c.restore();if(bad(k))for(let i=0;i<3;i++)text(c,'✨',x-44+i*44,y-40+Math.sin(T*3+i)*5,20);}
    }
    if(glow>0){c.globalAlpha=glow;c.fillStyle='#fff3c4';c.fillRect(0,0,760,340);c.globalAlpha=1;}
    const v=c.createRadialGradient(380,170,170,380,170,430);v.addColorStop(0,'#5a2a4000');v.addColorStop(1,'#3a1c3acc');c.fillStyle=v;c.fillRect(0,0,760,340);
  },
  // One run of stitches along a direction: x is a cross, - a line, _ a gap.
  stitches(c,str,x,y,a,col,k=1){
    c.save();c.translate(x,y);c.rotate(a);c.scale(k,k);c.lineCap='round';
    for(const [w,k] of [[6.5,OUT],[3.6,col]]){c.strokeStyle=k;c.lineWidth=w;c.beginPath();[...str].forEach((q,i)=>{const X=i*15;if(q==='x'){c.moveTo(X-5,-5);c.lineTo(X+5,5);c.moveTo(X-5,5);c.lineTo(X+5,-5);}else if(q==='-'){c.moveTo(X-7,0);c.lineTo(X+7,0);}});c.stroke();}
    c.restore();
  },
  forged(){
    const s=this.panel(t('Худлаа дурсамж','False memories'),t('Арван гурав дахь цаг зураг бүрд нэг юм өөрчилжээ. Түүнийг ол.','The Thirteenth Hour changed one thing in every picture. Find it.'));
    const v=this.stage(),c=v.getContext('2d'),status=el('p','lead'),grid=el('div','duneMemo'),q=this.mini={panel:s,i:0,glow:1,fixed:false};
    const names={sign:['🪧 Хаяг','🪧 The sign'],plate:['🥟 Таваг','🥟 The plate'],gran:['👵 Эмээ','👵 Grandma'],mice:['🐭 Хулганууд','🐭 The mice'],bowl:['🥣 Аяга','🥣 The bowl'],scarf:['🧣 Ороолт','🧣 The scarf'],jar:['🫙 Шил','🫙 The jar'],moon:['🌙 Цонх','🌙 The window'],bun:['🌀 Муруй бууз','🌀 The crooked bun']};
    const show=()=>{
      q.fixed=false;q.glow=1;status.textContent=(q.i+1)+t('-р өдөр. Энд юу худлаа вэ?','. What is false on this day?');
      grid.replaceChildren?.(...duneScenes[q.i].items.map(([k])=>btn(t(...names[k]),'',()=>q.tap(k))));
    };
    q.tap=k=>{
      if(q.fixed)return;const m=duneScenes[q.i];
      if(k!==m.bad){Snd.tone(520,.2,'sine',.12);status.textContent='✔️ '+t(...m.ok[k]);return;}
      q.fixed=true;q.glow=.9;Snd.good();status.textContent='💥 '+t(...m.fix);
      setTimeout(()=>{if(!s.isConnected)return;if(++q.i<3)return show();q.i=2;layer();this.lastEvening();},3800);
    };
    v.onclick=e=>{const b=v.getBoundingClientRect(),x=(e.clientX-b.left)/b.width*760,y=(e.clientY-b.top)/b.height*340,h=duneScenes[q.i].items.map(([k,a,d])=>[k,Math.abs(a-x)/(k==='sign'?150:70)+Math.abs(d-y)/(k==='gran'?100:52)]).sort((a,b)=>a[1]-b[1])[0];if(h[1]<1.5)q.tap(h[0]);};
    q.tick=dt=>{q.glow=Math.max(0,q.glow-dt*1.6);this.shop(c,G.t,duneScenes[q.i],q.fixed,q.glow);};
    s.append(v,status,grid);show();q.tick(0);
  },
  lastEvening(){talk([
    duneSay('gran','Ха-ха! Дэлхийн хамгийн муруй бууз. Үүнийг хадгална аа.','Ha-ha! The most crooked bun in the world. I will keep it.'),
    duneSay('hero','…Эмээ. Намайг сонсож байна уу?','…Grandma. Can you hear me?',{mouth:'open',lid:.1}),
    duneSay('gran','…Маргааш уулзъя, Ёондон.','…See you tomorrow, Yoondon.'),
    duneSay('har','Энэ бол дурсамж, хүү минь. Хариулж чадахгүй.','This is a memory, little one. It cannot answer.',{mouth:'sad',lid:.4}),
    duneSay('hero','Мэдэж байна. Гэхдээ би хариулж болно.','I know. But I can answer.',{mouth:'smile',lid:.2}),
    duneSay('hero','Маргааш уулзъя, эмээ.','See you tomorrow, Grandma.',{mouth:'smile',lid:.3})
  ],()=>{if(S.dune===25)this.advance();this.wind24();});},
  // Three full turns take the clock from six to midnight. It slips back a little whenever nobody holds it.
  wind24(){
    const s=this.panel(t('Шөнө дунд хүртэл','Until midnight'),t('Зүүг барьж цагийн зүүний дагуу тойруул. Эсвэл товчийг дар.','Drag the hand clockwise. Or press the button.')),v=this.stage(),c=v.getContext('2d'),status=el('p','lead'),FULL=18.85;
    const q=this.mini={panel:s,a:0,hold:null,said:0},spot=e=>{const b=v.getBoundingClientRect();return Math.atan2((e.clientY-b.top)/b.height*340-172,(e.clientX-b.left)/b.width*760-380);};
    const lines=[['«Ид, ид. Халуун байна, үлээж идээрэй.»','“Eat, eat. It is hot, blow on it.”'],['«Чамайг Ёондон гэж дуудъя.»','“I will call you Yoondon.”'],['«Нааш ир, цоорчихож.»','“Come here, it has a hole.”'],['«Маргааш уулзъя, Ёондон.»','“See you tomorrow, Yoondon.”']];
    q.turn=d=>{
      if(q.won)return;const was=q.a;q.a=clamp(q.a+d,0,FULL);if(Math.floor(was/1.047)<Math.floor(q.a/1.047))Snd.tone(900-q.a*26,.05,'square',.08);
      const k=Math.min(4,Math.floor(q.a/FULL*4.4));if(k>q.said){q.said=k;status.textContent=t(...lines[k-1]);}
      if(q.a>=FULL){q.won=true;q.a=FULL;for(let i=0;i<4;i++)Snd.tone(392,1.4,'sine',.16,i*.7);status.textContent=t('🌙 Арван хоёр цаг.','🌙 Twelve o’clock.');setTimeout(()=>s.isConnected&&this.nightfall(),3200);}
    };
    v.style.touchAction='none';v.onpointerdown=e=>{e.preventDefault();Snd.unlock();q.hold=spot(e);try{v.setPointerCapture(e.pointerId);}catch{}};
    v.onpointermove=e=>{if(q.hold===null)return;const a=spot(e);let d=a-q.hold;if(d>3.1416)d-=6.283;if(d<-3.1416)d+=6.283;q.hold=a;q.turn(clamp(d,-.6,.6));};
    v.onpointerup=v.onpointercancel=()=>{q.hold=null;};
    q.tick=dt=>{
      const T=G.t,k=q.a/FULL;if(!q.won&&q.hold===null)q.a=Math.max(0,q.a-.22*dt);
      const mix=(a,b)=>'rgb('+[0,1,2].map(i=>Math.round(a[i]+(b[i]-a[i])*k))+')',g=c.createLinearGradient(0,0,0,340);g.addColorStop(0,mix([110,66,120],[14,16,52]));g.addColorStop(1,mix([246,140,90],[44,52,112]));c.fillStyle=g;c.fillRect(0,0,760,340);
      for(let i=0;i<70;i++){const u=clamp(k*1.5-i/140,0,1);if(!u)continue;c.globalAlpha=u*(.55+.45*Math.sin(T*2+i*1.7));disc(c,(i*173)%760,(i*97)%250,1.4+i%3*.7,1.4+i%3*.7,'#fff8dc',0);}c.globalAlpha=1;
      if(k>.5){c.globalAlpha=(k-.5)*2;disc(c,660,70,30,30,'#fff3c8',0);disc(c,672,62,26,26,'#1d2150',0);c.globalAlpha=1;}
      disc(c,120,356,300,70,mix([214,134,92],[58,58,112]),0);disc(c,640,360,340,74,mix([226,150,100],[66,64,120]),0);
      disc(c,380,172,160,156,'#8a5a3c',7);disc(c,380,172,144,140,mix([246,227,184],[214,214,236]),4);
      for(let i=1;i<=12;i++){const a=i*.5236-1.571;text(c,String(i),380+Math.cos(a)*118,173+Math.sin(a)*114,i===12?28:21,i===12?'#d8453a':'#5b3350',null);}
      const hour=(18+k*6)%12*.5236;c.save();c.translate(380,172);c.save();c.rotate(hour);blob(c,'M-7 12 L-5 -62 L0 -74 L5 -62 L7 12Z','#5b3350',3);c.restore();c.rotate(q.a);blob(c,'M-5 16 L-3 -96 L0 -106 L3 -96 L5 16Z','#e2483d',3);disc(c,0,-92,13,13,'#ffc93c',4);c.restore();disc(c,380,172,10,10,'#ffc93c',4);
      drawCat(c,'har',90,330,.66,{t:T,pose:{mouth:'smile',lid:.4}});drawCat(c,'hero',210,332,.7,{t:T,act:'sit',flip:0});if(S.guuba)drawCat(c,'guuba',650,330,.62,{t:T,flip:1,pose:{mouth:'open'}});
    };
    status.textContent=t('Цаг эсэргүүцэж байна. Бүү зогс!','The clock is fighting back. Do not stop!');s.append(v,status,btn(t('↻ Мушгих','↻ Wind it'),'go big',()=>q.turn(.62)));q.tick(0);
  },
  nightfall(){
    this.mini=null;layer();talk([
      duneSay('guuba','ХАР! …Чамайг биш ээ. Тэнгэр ХАР болчихлоо!','HAR! …Not you. I mean the sky went BLACK!',{mouth:'open'}),
      duneSay('har','Энэ үгийг шөнөжин сонсох нь дээ.','I will be hearing that joke all night.',{mouth:'flat',lid:.3}),
      duneSay('hero','Од… Би цөлд од байдгийг мэдээгүй.','Stars… I did not know the desert had stars.',{mouth:'open'}),
      duneSay('har','Үргэлж байсан. Зүгээр л нар нуучихсан байсан юм.','They were always there. The sun was just hiding them.',{mouth:'smile',lid:.4}),
      duneSay('hero','Бррр! Сарвуу минь хөрчихлөө!','Brrr! My paws are freezing!',{mouth:'open'}),
      duneSay('watch','Шөнө боллоо. Бид түүдэг гал асаалаа. Дулаацаж яваарай.','Night has come. We have lit campfires. Warm yourselves on the way.')
    ],()=>{S.warm=100;this.advance();});
  },
  nightFire(){
    talk([
      duneSay('camel','Шөнийн дугаар. Шивнэж ярина. …Энэ миний хамгийн сайн дугаар байх нь.','The night episode. I will whisper. …This may be my best one yet.'),
      duneSay('mice','Галын дэргэд бууз шарлаа! Нэгийг нь муруй чимхсэн. Зориуд.','We fried buns by the fire! We pinched one crooked. On purpose.'),
      duneSay('hero','…Яг ийм байсан.','…It was just like this.',{mouth:'smile',lid:.3}),
      duneSay('ibex','Санах гэдэг тэнд үлдэхийн нэр биш. Авч явахын нэр… 3-р хичээл: бултаад ХАРИУЛ… хррр…','To remember is not to stay there. It is to carry it with you… Lesson three: dodge, then ANSWER… hrrr…'),
      duneSay('hero','Хар, чи юу хараад байгаа юм бэ?','Har, what are you looking at?',{mouth:'smile'}),
      duneSay('har','Од. Жаахан дараа хоёулаа тоолъё.','The stars. Let’s count them together in a little while.',{mouth:'smile',lid:.5})
    ],()=>{
      const first=S.ibex<3;if(first){S.ibex=3;S.fish+=15;S.sand+=12;}
      gain({food:100,hp:30,en:40,warm:100});S.water=100;this.advance();const s=sheet(t('5-р бүлэг дууслаа','Chapter 5 complete'),()=>layer());
      s.append(el('p','lead',(first?t('🐐 Багшийн 3-р хичээл: яг цагтаа бултсаны дараах самардалт хоёр дахин хүчтэй. +15 🐟 +12 ⏳','🐐 The master’s third lesson: after a perfect dodge, your next scratch hits twice as hard. +15 🐟 +12 ⏳')+'\n':'')+t('🌙 Цөлд шөнө боллоо: ус хэрэггүй, харин хүйтэн. Түүдэг галд дулаац. Самбарт 🏮 шинэ ажил гарлаа.\nДараагийн бүлэг: Дөрвөн од. …Хар хаачив?','🌙 Night is back: no more thirst, but it is cold. Warm up at campfires. There is a new 🏮 job on the board.\nNext chapter: Four Stars. …Where did Har go?')),
        btn(t('Үргэлжлүүлэх','Continue'),'go',()=>{layer();this.chapter6();}),btn(t('Гутлын хот руу буцах','Return to Boot Town'),'alt',()=>this.leave()));
      layer(s);Snd.win();
    });
  },
  // ---------- four stars ----------
  askGuuba(){talk([
    duneSay('hero','Хар хаана байна? Сая л энд байсан.','Where is Har? He was right here.',{mouth:'open'}),
    duneSay('guuba','Би бүх юмыг хардаг. Тэр алхам тутмыг минь… Хүлээ. Хар АЛГА!','I see everything. Every single step he… Wait. Har is GONE!',{mouth:'open'}),
    duneSay('mice','Хоёр бууз, нэг хөнжил аваад хойшоо явсан. «Хүүд бүү хэл» гэсэн. …Өө.','He took two buns and a blanket and went north. He said “Don’t tell the little one.” …Oops.'),
    duneSay('guuba','Хоёр бууз уу? Гурвыг хагасалж хуваасан гэж бодъё. Би ингэж тооцоолдог.','Two buns? Then let us say three halves for the road. That is how I do sums.',{mouth:'smirk'}),
    duneSay('hero','Элсэн дээр түүний мөр байна. Би олно.','There are his prints in the sand. I will find him.',{mouth:'smile'})
  ],()=>this.advance());},
  trailTick(){
    const k=S.trail||0,p=this.p;if(this.job||this.lead||k>2||dist(...DUNE_TRAIL[k],p.x,p.y)>62)return;
    S.trail=k+1;gain({food:16,warm:10});Snd.good();Save.now(1);this.pop('🥟 +16',p.x,p.y-105);
    talk([[
      duneSay('hero','Хагас бууз! Цаасан дээр нь: «Хоёр байсан. Нэг нь чинийх».','Half a bun! The paper says: “There were two. One is yours.”',{mouth:'open'}),
      duneSay('hero','Тэр намайг дагана гэдгийг мэдсэн байж.','He knew I would follow.',{mouth:'smile',lid:.3})
    ],[
      duneSay('hero','Дахиад хагас! «Гал ойрхон. Эхлээд дулаац. Би хаашаа ч явахгүй».','Another half! “The fire is close. Warm up first. I am not going anywhere.”',{mouth:'smile'})
    ],[
      duneSay('hero','Гурав дахь нь… зөвхөн цаас. «Энэ нь бас хоёр байсан. Замдаа өлссөн. Уучлаарай».','The third one is… only paper. “There were two of these as well. I got hungry. Sorry.”',{mouth:'open'}),
      duneSay('hero','Ха-ха! …Буузны үнэр нь үлджээ. Энэ ч бас тоонд орно.','Ha-ha! …It still smells of bun. That counts too.',{mouth:'grin'})
    ]][k],()=>k===2?this.advance():this.refresh());
  },
  sitWithHar(){talk([
    duneSay('har','Удлаа шүү. Бууз хөрчихлөө.','You took your time. The bun went cold.',{mouth:'flat',lid:.4}),
    duneSay('hero','Чи яагаад ганцаараа гарчихсан юм?','Why did you go off alone?',{mouth:'flat',lid:.1}),
    duneSay('har','Ганцаараа биш. Чамайг хүлээж байсан юм.','Not alone. I was waiting for you.',{mouth:'smile',lid:.4}),
    duneSay('har','Торонд байхдаа би нэг ч од хараагүй. Таазыг л тоолдог байсан. Нэг таазтай.','In the cage I never saw a single star. I counted the ceilings. There was one.',{mouth:'flat',lid:.3}),
    duneSay('hero','Тэгвэл одоо од тоолъё! Би хэзээ ч тоолж үзээгүй.','Then let’s count stars! I have never done it before.',{mouth:'grin'}),
    duneSay('har','Би ч бас. Би хэлье, чи ол.','Neither have I. I will describe them, you find them.',{mouth:'smile',lid:.4})
  ],()=>this.stars());},
  stars(){
    const s=this.panel(t('Од тоолох','Counting stars'),t('Харын хэлсэн одыг олоод дар. Яарах хэрэггүй.','Find the star Har describes and tap it. There is no hurry.'));
    const v=el('canvas','cabinView'),c=v.getContext('2d'),status=el('p','lead'),q=this.mini={panel:s,n:0,cur:-1,glow:[0,0,0,0],fall:0,miss:0};v.id='duneSky';v.width=760;v.height=440;
    let seed=907;const rand=()=>((seed=seed*16807%2147483647)/2147483647),sky=[];
    while(sky.length<58){const m={x:24+rand()*712,y:18+rand()*300,r:1.6+rand()*2.6,b:rand()*6.3,v:.5+rand()*1.1,col:pick(['#dfe8ff','#fff6d8','#cfe0ff'])};if(DUNE_STARS.every(a=>dist(a.x,a.y,m.x,m.y)>48))sky.push(m);}
    const at=i=>{const a=DUNE_STARS[i];return i===2?[a.x+Math.sin(G.t*.7)*52,a.y+Math.sin(G.t*1.1)*16]:[a.x,a.y];};
    const ask=()=>{status.textContent=(q.n===3?t('Ёондон: «','Yoondon: “'):t('Хар: «','Har: “'))+t(...DUNE_STARS[q.n].clue)+t('»','”');};
    q.pick=(x,y)=>{
      if(q.busy||q.n>3)return false;const [X,Y]=at(q.n);
      if(dist(x,y,X,Y)>(q.n===2?46:30)){
        const other=DUNE_STARS.findIndex((_,i)=>i<q.n&&dist(x,y,...at(i))<30);
        if(sky.some(m=>dist(x,y,m.x,m.y)<22)||other>=0){Snd.tone(420,.2,'sine',.08);q.miss++;status.textContent=other>=0?t('Хар: «Түүнийг аль хэдийн тоолсон. Хоёр удаа тоолбол том болчихно.»','Har: “We counted that one already. Count it twice and it gets too big.”'):t(...[['Хар: «Сайхан од. Гэхдээ танихгүй.»','Har: “A nice star. But I do not know it.”'],['Хар: «Тэр бол царцаа.»','Har: “That is a cricket.”'],['Хар: «Тэр хэн нэгний од. Эзэнд нь үлдээе.»','Har: “That one is somebody else’s. Let us leave it for them.”']][q.miss%3]);clearTimeout(q.again);q.again=setTimeout(()=>s.isConnected&&!q.busy&&q.n<4&&ask(),2600);}
        return false;
      }
      clearTimeout(q.again);const k=q.n++;q.busy=true;Snd.tone([523,659,784,1047][k],1.2,'sine',.18);
      status.textContent=['1','2','3','4'][k]+' · '+t(...[
        ['Хар: «Эмээ. Тэр цонхныхоо дэргэд суудаг байсан.»','Har: “Grandma. She always sat by her window.”'],
        ['Хар: «Чи. Анх харахад чи яг ийм чичирч байсан.»','Har: “You. The first time I saw you, you were shivering just like that.”'],
        ['Хар: «Гууба. Одон дээр ч бүжиглэж байна.»','Har: “Guuba. Dancing even up there.”'],
        ['Ёондон: «Энэ бол ЧИ. Жижиг одны хажууд.»','Yoondon: “That one is YOU. Next to the little one.”']][k]);
      setTimeout(()=>{q.busy=false;if(!s.isConnected)return;if(q.n<4)return ask();layer();this.enough();},k===3?3800:3000);return true;
    };
    q.at=at;
    v.onclick=e=>{const b=v.getBoundingClientRect(),k=Math.min(b.width/760,b.height/440);q.pick(380+(e.clientX-b.left-b.width/2)/k,220+(e.clientY-b.top-b.height/2)/k);};
    // Keyboard: the arrows step through the sky, Enter picks.
    v.tabIndex=0;v.setAttribute('aria-label',t('Оддын тэнгэр. Сумаар сонгож, Enter дар.','Night sky. Choose with the arrow keys, then press Enter.'));
    v.onkeydown=e=>{
      const all=[...DUNE_STARS.map((_,i)=>at(i)),...sky.map(m=>[m.x,m.y])].sort((a,b)=>a[0]-b[0]);
      if(e.key==='Enter'||e.key===' '){e.preventDefault();const m=all[q.cur];if(m)q.pick(...m);return;}
      const d=/Right|Down/.test(e.key)?1:/Left|Up/.test(e.key)?-1:0;if(d){e.preventDefault();q.cur=(q.cur+d+all.length)%all.length;q.mark=all[q.cur];}
    };
    q.tick=dt=>{
      const T=G.t;for(let i=0;i<4;i++)q.glow[i]+=((i<q.n?1:0)-q.glow[i])*Math.min(1,dt*3);this.sky(c,T,sky,q,at);
      if(q.mark){c.strokeStyle='#ffe07c';c.lineWidth=3;c.beginPath();c.arc(...q.mark,18,0,7);c.stroke();}
    };
    s.append(v,status);ask();q.tick(0);
  },
  sky(c,T,sky,q,at){
    const g=c.createLinearGradient(0,0,0,440);g.addColorStop(0,'#0c0f33');g.addColorStop(.6,'#26306f');g.addColorStop(1,'#5a4f93');c.fillStyle=g;c.fillRect(0,0,760,440);
    c.save();c.translate(380,150);c.rotate(-.35);for(let i=0;i<5;i++){c.globalAlpha=.09;disc(c,(i-2)*150,Math.sin(i*2)*14,150,34+i%2*16,'#b9b4ff',0);}c.restore();c.globalAlpha=1; // the milky way
    for(const m of sky){c.globalAlpha=.5+.45*Math.sin(T*m.v+m.b);disc(c,m.x,m.y,m.r,m.r,m.col,0);}c.globalAlpha=1;
    c.lineCap='round';c.strokeStyle='#ffe9b0';for(const [a,b] of [[0,1],[1,3],[3,2],[2,0]]){const u=Math.min(q.glow[a],q.glow[b]);if(u<.05)continue;const A=at(a),B=at(b);c.globalAlpha=u*.6;c.lineWidth=2.5;c.setLineDash([3,9]);c.beginPath();c.moveTo(...A);c.lineTo(A[0]+(B[0]-A[0])*u,A[1]+(B[1]-A[1])*u);c.stroke();c.setLineDash([]);}c.globalAlpha=1;
    DUNE_STARS.forEach((m,i)=>{
      const [x,y]=at(i),u=q.glow[i],w=i===0?1:i===1?.55+.45*Math.sin(T*9):i===3?.55+.12*Math.sin(T*1.2)+u*.4:.85+.15*Math.sin(T*3),R=m.r*(1+u*.7);
      c.globalCompositeOperation='lighter';const h=c.createRadialGradient(x,y,1,x,y,R*(3.4+u*3));h.addColorStop(0,m.col);h.addColorStop(1,'#00000000');c.globalAlpha=w*(.45+u*.4);c.fillStyle=h;c.fillRect(x-R*7,y-R*7,R*14,R*14);c.globalCompositeOperation='source-over';
      c.globalAlpha=w;blob(c,`M${x} ${y-R*1.9} L${x+R*.5} ${y-R*.5} L${x+R*1.9} ${y} L${x+R*.5} ${y+R*.5} L${x} ${y+R*1.9} L${x-R*.5} ${y+R*.5} L${x-R*1.9} ${y} L${x-R*.5} ${y-R*.5}Z`,m.col,0);c.globalAlpha=1;
      if(u>.3){c.globalAlpha=u;text(c,t(m.mn,m.en),x+(i===3?34:0),y+(i===3?26:-26),19,'#fff3c8');c.globalAlpha=1;}
    });
    if(q.fall>0){const u=1-q.fall,X=640-u*420,Y=40+u*150;c.globalAlpha=Math.sin(u*3.14);const l=c.createLinearGradient(X,Y,X+130,Y-46);l.addColorStop(0,'#ffffff');l.addColorStop(1,'#ffffff00');c.strokeStyle=l;c.lineWidth=5;c.beginPath();c.moveTo(X,Y);c.lineTo(X+130,Y-46);c.stroke();c.globalAlpha=1;}
    disc(c,380,470,520,96,'#4a4a86',0);disc(c,380,478,470,94,'#626099',0);
    drawCat(c,'har',330,404,.74,{t:T,pose:{mouth:'smile',lid:q.hush&&!q.sleep?1:.45}});drawCat(c,'hero',446,406,.76,{t:T,act:q.sleep?'sleep':'sit',flip:0,pose:{mouth:'smile',lid:q.sleep?1:.1}});
    if(q.sleep)blob(c,'M384 408 Q386 372 424 368 Q464 370 468 408 Q426 418 384 408Z','#b8483c',4);
  },
  enough(){talk([
    duneSay('hero','Дөрөв! Одоо тав! Тэнд, тэнд, ТЭНД ч бас байна!','Four! Now five! There, and there, and THERE!',{mouth:'grin'}),
    duneSay('har','Дөрөв хүрээд боллоо.','Four is enough.',{mouth:'smile',lid:.4}),
    duneSay('hero','Чи цааш тоолж чадахгүй юм уу?','Can’t you count any further?',{mouth:'smirk'}),
    duneSay('har','Чадахгүй. Хэрэг ч гараагүй. Эмээ, чи, Гууба…','No. I never needed to. Grandma, you, Guuba…',{mouth:'smile',lid:.5}),
    duneSay('hero','…бас ЧИ. Чи өөрийгөө үргэлж мартдаг.','…and YOU. You always forget yourself.',{mouth:'smile',lid:.1}),
    duneSay('har','…Тийм байх нь. Дөрөв.','…So I do. Four.',{mouth:'smile',lid:.5}),
    duneSay('hero','Хараач! Од УНАЛАА! Хүсэл хэлэх хэрэгтэй!','Look! A FALLING star! We have to make a wish!',{mouth:'open'})
  ],()=>this.wish());},
  wish(){
    const s=this.panel(t('Хүсэл шивнэх','Whisper a wish'),t('Нэгийг сонго. Зөв, буруу гэж байхгүй.','Choose one. There is no wrong answer.')),v=el('canvas','cabinView'),c=v.getContext('2d'),status=el('p','lead'),row=el('div'),q=this.mini={panel:s,n:4,glow:[1,1,1,1],fall:1,hush:true};v.id='duneSky';v.width=760;v.height=440;
    const sky=Array.from({length:58},(_,i)=>({x:(i*173)%740+10,y:(i*97)%300+14,r:1.6+i%4*.7,b:i,v:.5+i%3*.4,col:'#dfe8ff'})),at=i=>[DUNE_STARS[i].x,DUNE_STARS[i].y];
    q.tick=dt=>{q.fall-=dt*.55;if(q.fall<-1.6)q.fall=1;this.sky(c,G.t,sky,q,at);};
    q.choose=k=>{
      if(q.sleep||q.done)return;q.done=true;S.wish=k;Save.now(1);Snd.tone(1047,1,'sine',.14);Snd.tone(1319,1,'sine',.1,.15);
      row.replaceChildren?.();status.textContent=t(...[
        ['Хар: «Маргааш ирнэ. Би нэг удаа харсан. Сайхан юм байдаг.»','Har: “Tomorrow will come. I saw one once. It was lovely.”'],
        ['Хар: «Муруйг нь надад үлдээгээрэй.»','Har: “Leave the crooked one for me.”'],
        ['Хар: «…Энэ бол миний хүсэл байсан юм. За, хоёр байг. Нэг нь чинийх.»','Har: “…That was my wish. Well, now there are two. One is yours.”']][k-1]);
      setTimeout(()=>{if(!s.isConnected)return;q.sleep=true;status.textContent=t('Ёондон унтчихлаа. Хар хөнжлөө нөмрүүлэв.','Yoondon has fallen asleep. Har tucks his blanket around them.');[330,294,262].forEach((f,i)=>Snd.tone(f,.9,'sine',.12,i*.6));},4200);
      setTimeout(()=>{if(!s.isConnected)return;layer();this.carried();},8600);
    };
    [['🌅 Маргааш болоосой','🌅 I wish for tomorrow'],['🥟 Эмээгийн муруй бууз','🥟 Grandma’s crooked bun'],['⭐ Дөрвүүлээ хамт байя','⭐ The four of us, together']].forEach((m,i)=>row.append(btn(t(...m),'',()=>q.choose(i+1))));
    status.textContent=t('Хар нүдээ аниад чагнаж байна.','Har closes his eyes and listens.');s.append(v,status,row);q.tick(0);
  },
  carried(){talk([
    duneSay('guuba','Тэр чамайг бүх замд үүрч ирсэн. Би туслах гэсэн. «Шшш» гэсэн.','He carried you the whole way back. I offered to help. He said “shhh”.',{mouth:'smile'}),
    duneSay('hero','…Би унтаагүй. Зүгээр л нүдээ удаан аньсан юм.','…I was not asleep. I just blinked for a long time.',{mouth:'smirk',lid:.4}),
    duneSay('har','Мм. Хурхирч байсан.','Mm. You were snoring.',{mouth:'smile',lid:.4}),
    duneSay('hero','Хөнжлөө авахгүй юм уу?','Don’t you want your blanket back?',{mouth:'open'}),
    duneSay('har','Хоёр байсан. Нэг нь чинийх.','There were two. One is yours.',{mouth:'smile',lid:.5}),
    duneSay('hero','…Ганцхан байсан шүү дээ, Хар.','…There was only one, Har.',{mouth:'smile',lid:.3})
  ],()=>{
    const first=!S.quilt;if(first){S.quilt=1;S.fish+=8;S.sand+=8;}
    gain({hp:40,en:100,food:30,warm:100});this.p.x=2960;this.p.y=1400;this.pals=[[2880,1408],[3040,1408]];this.advance();
    const s=sheet(t('6-р бүлэг дууслаа','Chapter 6 complete'),()=>layer());
    s.append(el('p','lead',(first?t('🧶 Харын хөнжил: шөнө хоёр дахин удаан даарна. +8 🐟 +8 ⏳','🧶 Har’s blanket: you get cold half as fast at night. +8 🐟 +8 ⏳')+'\n':'')+t('⭐⭐⭐⭐ Дөрөв. Хангалттай.\nДараагийн бүлэг: Тавьж явуулах шалгуур.','⭐⭐⭐⭐ Four. Enough.\nNext chapter: The Trial of Letting Go.')),
      btn(t('Үргэлжлүүлэх','Continue'),'go',()=>{layer();this.chapter7();}),btn(t('Гутлын хот руу буцах','Return to Boot Town'),'alt',()=>this.leave()));
    layer(s);Snd.win();
  });},
  // ---------- the trial of letting go ----------
  chapter7(){
    if(S.duneSeen>5)return;S.duneSeen=6;
    Card.show(t('3/6 · 7-р бүлэг','3/6 · Chapter 7'),t('Тавьж явуулах шалгуур','The Trial of Letting Go'),t('Дүүрэн сарвуу юу ч авч чадахгүй','A full paw cannot take anything'));
  },
  chapter8(){
    if(S.duneSeen>6)return;S.duneSeen=7;
    Card.show(t('3/6 · 8-р бүлэг','3/6 · Chapter 8'),t('Арван гурав дахь цаг','The Thirteenth Hour'),t('Тик ба таг хоёрын дунд','Between the tick and the tock'));
  },
  chapter9(){
    if(S.duneSeen>7)return;S.duneSeen=8;
    Card.show(t('3/6 · 9-р бүлэг','3/6 · Chapter 9'),t('Анхны өглөө','The First Morning'),t('900 жил хүлээсэн маргааш','The tomorrow that took 900 years'));
  },
  takeGlass(){talk([
    duneSay('ibex','Сүүлчийн шалгуур. Хамгийн хөнгөн нь. Хамгийн хүнд нь.','The last trial. The lightest one. The heaviest one.'),
    duneSay('hero','…Аль нь юм бэ?','…Which is it?',{mouth:'flat'}),
    duneSay('ibex','Энэ элсэн цагийг давааны овоонд хүргээд… тавь. Болоо.','Take this hourglass to the cairn on the pass… and put it down. That is all.'),
    duneSay('guuba','Ердөө тавих уу?! Би өдөрт арван юм тавьдаг! Ихэнхийг нь санамсаргүй!','Just put it DOWN?! I put down ten things a day! Mostly by accident!',{mouth:'grin'}),
    duneSay('hero','Дотор нь хэн нэгэн байна… ЭМЭЭ!','There is somebody inside… GRANDMA!',{mouth:'open'}),
    duneSay('gran','Маргааш уулзъя, Ёондон.','See you tomorrow, Yoondon.'),
    duneSay('hero','Би үүнийг хэзээ ч тавихгүй.','I am never putting this down.',{mouth:'flat',lid:.1}),
    duneSay('ibex','Мм. Тийм учраас л шалгуур болдог юм… хррр…','Mm. That is why it is a trial… hrrr…')
  ],()=>this.advance());},
  // The glass grows heavier with every step. Only the others can make it lighter.
  weigh(dt){
    if(S.dune!==32||this.job||this.lead)return;const p=this.p;
    if(this.help>0){this.help-=dt;this.heavy=Math.max(0,this.heavy-dt*.65);}else if(p.moving)this.heavy=Math.min(1,this.heavy+dt/4);
    if(this.heavy>=1&&!(this.told>G.t)){this.told=G.t+5;toast(t('🐾 Хэтэрхий хүнд. Найзуудаасаа тусламж гуй','🐾 Too heavy. Ask your friends for help'));}
    const k=S.load||0;if(k<3&&dist(...DUNE_LOADS[k],p.x,p.y)<66){S.load=k+1;Save.now(1);Snd.tone(660,.8,'sine',.12);talk([[
      duneSay('gran','Маргааш уулзъя, Ёондон.','See you tomorrow, Yoondon.'),
      duneSay('hero','Сонссон уу?! Тэр ЯРЬЖ БАЙНА! Эмээ, би ирлээ! Би том болсон!','Did you hear?! She is TALKING! Grandma, I am here! I got big!',{mouth:'open'}),
      duneSay('har','…Сонссон, хүү минь.','…I heard, little one.',{mouth:'smile',lid:.5})
    ],[
      duneSay('hero','Эмээ, би од тоолсон. Дөрвийг. Нэг нь чи.','Grandma, I counted the stars. Four of them. One is you.',{mouth:'smile'}),
      duneSay('gran','Маргааш уулзъя, Ёондон.','See you tomorrow, Yoondon.'),
      duneSay('hero','…Бас бууз чимхэж сурсан. Муруй хэвээрээ.','…And I can pinch buns now. Still crooked.',{mouth:'smile',lid:.2}),
      duneSay('gran','Маргааш уулзъя, Ёондон.','See you tomorrow, Yoondon.')
    ],[
      duneSay('hero','Тэр ганцхан үг хэлдэг.','She only says one thing.',{mouth:'flat',lid:.3}),
      duneSay('har','Энэ шил нэг л мөчийг барьдаг. Тэр мөч дотор нь эргэлдээд л байдаг.','This glass holds a single moment. It just goes round and round in there.',{mouth:'flat',lid:.5}),
      duneSay('hero','Жинхэнэ эмээ хоёр дахь удаагаа хэзээ ч яг адилхан хэлдэггүй байсан. Үргэлж нэг бууз нэмдэг байсан.','The real Grandma never said a thing the same way twice. She always added a bun.',{mouth:'smile',lid:.3})
    ]][k],()=>S.load===3?this.advance():this.refresh());}
  },
  shareLoad(){
    this.help=1.1;Snd.good();this.asked=(this.asked||0)+1;
    this.pop(t(...[['Хар: «Би баруун талаас нь.»','Har: “I have the right side.”'],['Гууба: «Би сэтгэлээрээ өргөж байна!»','Guuba: “I am lifting with my heart!”'],['Хар: «Чи ганцаараа өргөх ёсгүй.»','Har: “You were never meant to lift it alone.”'],['Гууба: «Энэ удаа гараараа!»','Guuba: “This time with my paws!”']][(this.asked-1)%4]),this.p.x,this.p.y-150);
  },
  // Press and hold to lower the glass. Letting go of the button lifts it back up: nothing here can be lost or failed.
  letGo(){
    const s=this.panel(t('Давааны овоо','The cairn on the pass'),t('Товчийг ДАРААД БАРЬ: аажуухан тавина. Бэлэн биш бол суллаж болно.','PRESS AND HOLD to lower it slowly. You can let go of the button if you are not ready.'));
    const v=this.stage(),c=v.getContext('2d'),status=el('p','lead'),q=this.mini={panel:s,down:0,hold:false,said:-1,free:0};
    const lines=[['Эмээ: «Маргааш уулзъя, Ёондон.»','Grandma: “See you tomorrow, Yoondon.”'],['Ёондон: «Бууз нь надад бий. Муруй нь.»','Yoondon: “I have her bun. The crooked one.”'],['Ёондон: «Оёдол нь надад бий. ✕✕ ―»','Yoondon: “I have her stitches. ✕✕ ―”'],['Ёондон: «Нэр минь ч түүнийх. Урт оо-той.»','Yoondon: “Even my name is from her. With a long oo.”'],['Хар: «Тэгвэл шилэнд юу үлдсэн юм бэ?»','Har: “Then what is left in the glass?”']];
    q.set=on=>{if(!q.won)q.hold=on;};
    q.tick=dt=>{
      if(!q.won){
        q.down=clamp(q.down+(q.hold?dt/11:-dt*.05),0,1);const k=Math.min(4,Math.floor(q.down*5));
        if(k>q.said){q.said=k;status.textContent=t(...lines[k]);Snd.tone([392,440,523,587,659][k],1,'sine',.1);}
        if(q.down>=1){q.won=true;b.disabled=true;status.textContent=t('Ёондон: «…Элс л байна.»','Yoondon: “…Only sand.”');[523,659,784,1047].forEach((f,i)=>Snd.tone(f,1.6,'sine',.12,1.4+i*.5));setTimeout(()=>s.isConnected&&(status.textContent=t('Ёондон: «Маргааш уулзъя, эмээ.»','Yoondon: “See you tomorrow, Grandma.”')),3600);setTimeout(()=>{if(s.isConnected){this.mini=null;layer();this.lighter();}},8600);}
      }else q.free=Math.min(1,q.free+dt/6);
      this.pass(c,G.t,q);
    };
    const b=btn(t('🐾 Дараад барь','🐾 Press and hold'),'go big');
    b.onpointerdown=e=>{e.preventDefault();Snd.unlock();q.set(true);const end=()=>{removeEventListener('pointerup',end);removeEventListener('pointercancel',end);q.set(false);};addEventListener('pointerup',end);addEventListener('pointercancel',end);};
    b.onclick=e=>{if(!e.detail)q.set(!q.hold);};b.oncontextmenu=e=>e.preventDefault();b.style.touchAction='none';
    s.append(v,status,b);q.tick(0);
  },
  glass(c,x,y,s,T,gone=0){ // the hourglass with Grandma's moment inside
    c.save();c.translate(x,y);c.scale(s,s);if(!window.Oasis?.draw(c,'glass'))dunePaint.glass(c);
    if(gone<1){c.globalAlpha*=1-gone;gran(c,0,-46-gone*20,.24,{t:T,wave:1});}c.restore();
  },
  pass(c,T,q){
    const u=q.free,g=c.createLinearGradient(0,0,0,340);g.addColorStop(0,'#10133c');g.addColorStop(.7,'#3a3f86');g.addColorStop(1,'#7a5f9c');c.fillStyle=g;c.fillRect(0,0,760,340);
    for(let i=0;i<70;i++){c.globalAlpha=.4+.5*Math.sin(T*1.5+i*1.7);disc(c,(i*173)%760,(i*97)%230,1.4+i%3*.7,1.4+i%3*.7,'#fff8dc',0);}c.globalAlpha=1;
    disc(c,120,372,330,86,'#4c4a86',0);disc(c,600,378,380,92,'#5a5796',0);disc(c,380,372,330,66,'#6d68a8',0);
    c.save();c.translate(560,322);c.scale(1.25,1.25);if(!window.Oasis?.draw(c,'ovoo'))dunePaint.ovoo(c);c.restore();
    drawCat(c,'har',88,326,.74,{t:T,pose:{mouth:'smile',lid:.5}});if(S.guuba)drawCat(c,'guuba',186,330,.66,{t:T,pose:{mouth:'flat',lid:.4}});
    drawCat(c,'hero',310,330,.84,{t:T,act:'sit',flip:0});
    if(u>0){c.globalCompositeOperation='lighter';const h=c.createRadialGradient(412,250,4,412,250,190);h.addColorStop(0,`rgba(255,214,120,${.6*Math.sin(Math.min(1,u*1.2)*3.14)})`);h.addColorStop(1,'rgba(255,170,80,0)');c.fillStyle=h;c.fillRect(200,40,440,300);c.globalCompositeOperation='source-over';}
    this.glass(c,412,232+q.down*94,1.55,T,Math.min(1,u*1.6));
    if(u>0)for(let i=0;i<54;i++){const a=(u*2.2-i/54);if(a<=0||a>1.1)continue;c.globalAlpha=Math.min(1,(1.1-a)*2);disc(c,412+Math.sin(i*2.4+a*5)*(18+a*120),250-a*230,2.6,2.6,i%3?'#ffe07c':'#fff6d8',0);}c.globalAlpha=1;
  },
  lighter(){talk([
    duneSay('hero','…Сарвуу минь хөнгөн болчихлоо.','…My paws feel light.',{mouth:'open',lid:.1}),
    duneSay('har','Дүүрэн сарвуу юу ч авч чадахгүй. Одоо чи дахиад авч чадна.','A full paw cannot take anything. Now yours can.',{mouth:'smile',lid:.5}),
    duneSay('hero','Тэгвэл үүнийг авъя.','Then I will take this.',{mouth:'smile'}),
    duneSay('har','…Энэ бол миний сарвуу.','…That is my paw.',{mouth:'flat',lid:.2}),
    duneSay('hero','Мэдэж байна.','I know.',{mouth:'grin'}),
    duneSay('guuba','Та хоёр ТҮР ХҮЛЭЭ. Би уйлаагүй. Нүдэнд минь ЦӨЛ орчихсон.','You two, WAIT a moment. I am not crying. I have a DESERT in my eye.',{mouth:'open'}),
    duneSay('watch','Цамхаг хөдөллөө! Тэр сэрсэн! Арван хоёрын ДАРАА нэг цаг ДУУГАРЛАА!','The tower is moving! He is awake! Something struck AFTER twelve!'),
    duneSay('hero','Арван гурав дахь цаг…','The Thirteenth Hour…',{mouth:'flat',lid:.2})
  ],()=>{
    const first=S.coat<3;if(first){S.coat=3;S.fish+=15;S.sand+=12;}
    gain({food:60,hp:30,en:60,warm:100});this.heavy=0;this.advance();const s=sheet(t('7-р бүлэг дууслаа','Chapter 7 complete'),()=>{layer();this.chapter8();});
    s.append(el('p','lead',(first?t('🧥 Элсэн дээл 3: зөөлөн элс ч, цаг ч чамайг удаашруулж чадахгүй. +15 🐟 +12 ⏳','🧥 Sand coat 3: neither soft sand nor time can slow you down. +15 🐟 +12 ⏳')+'\n':'')+t('Дараагийн бүлэг: Арван гурав дахь цаг. Цамхагт очихын өмнө идэж, амраарай.','Next chapter: The Thirteenth Hour. Eat and rest before you go to the tower.')),
      btn(t('Дэн буудал руу буцах','Go back to the inn'),'go',()=>{layer();this.p.x=2830;this.p.y=1400;this.pals=[[2750,1408],[2910,1408]];this.chapter8();}),btn(t('Гутлын хот руу буцах','Return to Boot Town'),'alt',()=>this.leave()));
    layer(s);Snd.win();
  });},
  // ---------- the thirteenth hour ----------
  summon(){talk([
    duneSay('hour','БИ БОЛ АРВАН ГУРАВ ДАХЬ ЦАГ. МАРГААШ БОЛОХГҮЙ.','I AM THE THIRTEENTH HOUR. THERE WILL BE NO TOMORROW.'),
    duneSay('camel','Уучлаарай, та микрофонд арай ойртоод давтаж болох уу?','Sorry, could you say that again, a little closer to the microphone?'),
    duneSay('hour','…МАРГААШ БОЛОХГҮЙ.','…THERE WILL BE NO TOMORROW.'),
    duneSay('camel','Гайхалтай. Баярлалаа.','Wonderful. Thank you.'),
    duneSay('hero','Чи яагаад цагийг зогсоосон юм бэ?','Why did you stop time?',{mouth:'flat',lid:.2}),
    duneSay('hour','ЦАГ АРВАН ХОЁРЫГ ЦОХИХОД БҮГД ГЭРТЭЭ ХАРЬДАГ. МИНИЙ ЭЭЛЖ ХЭЗЭЭ Ч ИРДЭГГҮЙ.','WHEN THE CLOCK STRIKES TWELVE, EVERYONE GOES HOME. MY TURN NEVER COMES.'),
    duneSay('har','Хүү минь. Тэр том. Гэхдээ цаг бүр тик-таг хийдэг. Дунд нь зай бий.','Little one. He is big. But every clock ticks. And there is a gap in between.',{mouth:'flat',lid:.2})
  ],()=>{this.advance();this.duel();});},
  duel(){
    const s=sheet(t('Арван гурав дахь цагийг яаж ялах вэ','How to beat the Thirteenth Hour'),()=>layer()),g=el('div','legend one');
    for(const b of [['🕰️',t('Цээжний хаалга НЭЭГДЭХЭД «ОДОО!»: САМАРД','When his chest OPENS, “NOW!”: SCRATCH')],['👊',t('Улаан ! гарвал БУЛТ. Яг цагтаа бултвал дараагийн цохилт 2 дахин хүчтэй','Red !: DODGE. A perfect dodge doubles your next scratch')],['✨',t('Секунд хулгайлах гэвэл САМАРДАЖ буцааж ав','When he steals a second, SCRATCH to take it back')],['🧊',t('Мөсөн алганаас БУЛТ. Эс бөгөөс нэг товч царцана','DODGE the icy palm, or one of your buttons freezes')]])g.append(el('div','',b[0]+' '+b[1]));
    s.append(g,btn(t('Тулалдъя!','Fight!'),'go',()=>go(Thirteen)),btn(t('Дараа','Later'),'alt',()=>layer()));layer(s);
  },
  mercy(){talk([
    duneSay('hour','…За. Дуусга. Намайг алга болсныг хэн ч анзаарахгүй.','…Fine. Finish it. Nobody will miss an hour that is on no clock.'),
    duneSay('hero','…','…',{mouth:'flat',lid:.3}),
    duneSay('hour','900 жил би цонхоор нь харсан. Тэд сандлаа өргөөд, гэрлээ унтраадаг. Би ирэхэд хэн ч байдаггүй.','For 900 years I looked in at their window. They stack the chairs and put out the lamp. When I arrive, nobody is there.')
  ],()=>this.choose13());},
  choose13(){
    const s=this.panel(t('Арван гурав дахь цаг өвдөг сөгдлөө','The Thirteenth Hour is on his knees'),t('Чи яах вэ?','What do you do?')),v=this.stage(),c=v.getContext('2d'),status=el('p','lead'),q=this.mini={panel:s,no:0};
    q.tick=()=>{const T=G.t,g=c.createLinearGradient(0,0,0,340);g.addColorStop(0,'#14163f');g.addColorStop(1,'#7a5a92');c.fillStyle=g;c.fillRect(0,0,760,340);for(let i=0;i<50;i++)disc(c,(i*173)%760,(i*97)%220,1.6,1.6,'#fff8dc',0);disc(c,380,372,520,86,'#6b5a98',0);
      hour13(c,500,322,1.02,{t:T,mode:'rec',open:1,hand:0});drawCat(c,'hero',270,326,.8,{t:T,act:'sit',flip:0});drawCat(c,'har',130,324,.72,{t:T,pose:{mouth:'smile',lid:.5}});};
    q.spare=()=>{if(q.done)return;q.done=true;layer();talk([
      duneSay('hero','Бид чамайг хүлээж чадна. Дэн буудал дээр найм дахь аяга гаргая.','We can wait for you. We will put out an eighth bowl at the inn.',{mouth:'smile'}),
      duneSay('hour','…НАДАД? АЯГА?','…FOR ME? A BOWL?'),
      duneSay('guuba','Арван гурван цаг! Энэ чинь ЗУУШНЫ цаг! Надад яг ийм цаг дутагдаж байсан!','Thirteen o’clock! That is SNACK time! It is exactly the hour I was missing!',{mouth:'grin'}),
      duneSay('hour','…Би 900 жил уурласан. Нэг ч удаа ЗУУШ ИДЭЭГҮЙ.','…I have been angry for 900 years. And I never once had a SNACK.'),
      duneSay('har','Хоёр байвал нэг нь чинийх. Дүрэм нь ийм.','If there are two, one is yours. That is the rule.',{mouth:'smile',lid:.5}),
      duneSay('hour','…Тэгвэл би хулгайлсан бүх секундээ буцаая.','…Then I will give back every second I stole.')
    ],()=>{if(S.dune===35){S.hour=2;S.fish+=15;S.sand+=15;this.chapter9();gain({hp:40,en:40,food:40,warm:100});this.p.x=2830;this.p.y=1400;this.pals=[[2750,1408],[2910,1408]];this.advance();}});};
    s.append(v,status,btn(t('🥣 Оройн хоолонд урих','🥣 Invite him to supper'),'go',q.spare),btn(t('🐾 Самардах','🐾 Scratch him'),'alt',()=>{status.textContent=t(...[['Сарвуу чинь өргөгдөхгүй байна.','Your paw will not lift.'],['Хар: «Хүү минь. Тэр аль хэдийн унасан.»','Har: “Little one. He is already down.”']][q.no++%2]);}));q.tick(0);
  },
  // ---------- the first morning ----------
  // Nothing to press here: the sun comes up by itself.
  sunrise(){
    const s=this.panel(t('Анхны өглөө','The first morning'),t('Бүгд галын дэргэд зүүн зүг харж сууна.','Everyone sits by the fire, facing east.')),v=this.stage(),c=v.getContext('2d'),status=el('p','lead'),q=this.mini={panel:s,u:0,n:0,hush:0};
    const lines=[['Хар: «Чимээгүй. Ирж байна.»','Har: “Quiet. It is coming.”'],['Мэргэн хумс: «Би үүнийг өчигдөр захиалсан.»','Wise Snail: “I ordered this yesterday.”'],['13 дахь цаг: «Би үүнийг хэзээ ч харж байгаагүй. Үргэлж эрт явдаг байсан.»','The 13th Hour: “I have never seen this. I always left too early.”'],['Ёондон: «Маргааш…»','Yoondon: “Tomorrow…”']];let said=-1;
    const b=btn(t('👉 Нарыг түлхэх','👉 Push the sun'),'alt',()=>{if(q.won)return;q.hush=2.4;Snd.tone(300,.1,'sine',.08);status.textContent=t(...[['Хар: «Бүү түлх. Өөрөө гарна.»','Har: “Don’t push. It comes up by itself.”'],['Элсэн цагчин: «Чи тэвчээрийн шалгуурыг давсан гэж бодсон.»','Sand watchman: “I thought you passed the trial of patience.”'],['Гууба: «Би бас түлхэж үзье!» Хар: «ҮГҮЙ.»','Guuba: “Let me push too!” Har: “NO.”']][q.n++%3]);});
    q.tick=dt=>{
      q.u=Math.min(1,q.u+dt/15);q.hush-=dt;const k=Math.min(3,Math.floor(q.u*4.4));if(k>said&&q.hush<=0){said=k;status.textContent=t(...lines[k]);Snd.tone([330,392,494,587][k],1.6,'sine',.1);}
      if(q.u>=1&&!q.won){q.won=true;b.disabled=true;status.textContent=t('☀️ ӨНӨӨДӨР БОЛЛОО!','☀️ IT IS TODAY!');[523,659,784,1047,1319].forEach((f,i)=>Snd.tone(f,1.2,'sine',.13,i*.16));setTimeout(()=>{if(s.isConnected){this.mini=null;layer();this.today();}},4200);}
      const T=G.t,e=q.u*q.u*(3-2*q.u),mix=(a,b)=>'rgb('+[0,1,2].map(i=>Math.round(a[i]+(b[i]-a[i])*e))+')',g=c.createLinearGradient(0,0,0,300);g.addColorStop(0,mix([16,19,60],[126,196,232]));g.addColorStop(.6,mix([52,50,111],[255,206,150]));g.addColorStop(1,mix([110,80,140],[255,236,180]));c.fillStyle=g;c.fillRect(0,0,760,340);
      for(let i=0;i<60;i++){c.globalAlpha=(1-e)*(.4+.5*Math.sin(T*1.5+i));disc(c,(i*173)%760,(i*97)%220,1.8,1.8,'#fff8dc',0);}c.globalAlpha=1;
      const X=380,Y=330-e*190;c.globalCompositeOperation='lighter';const h=c.createRadialGradient(X,Y,10,X,Y,300);h.addColorStop(0,`rgba(255,220,120,${.65*e})`);h.addColorStop(1,'rgba(255,170,80,0)');c.fillStyle=h;c.fillRect(0,0,760,340);c.globalCompositeOperation='source-over';
      for(let i=0;i<14;i++){c.save();c.translate(X,Y);c.rotate(i*.449+T*.08);blob(c,'M-8 -58 L0 -80 L8 -58Z','#ffd358',0);c.restore();}disc(c,X,Y,46,46,'#ffe07c',4);
      disc(c,150,356,330,92,mix([76,66,124],[236,184,120]),0);disc(c,620,360,360,96,mix([88,76,138],[246,206,146]),0);disc(c,380,392,520,100,mix([98,84,150],[255,222,164]),0);
      hour13(c,640,330,.62,{t:T,mode:'calm',hand:T*.4});ibex(c,92,326,.62,{t:T,mode:q.u>.7?'peek':'sleep',bell:1,bubble:q.u>.7?0:.4});
      drawCat(c,'har',232,330,.66,{t:T,pose:{mouth:'smile',lid:.5}});drawCat(c,'hero',342,334,.72,{t:T,act:'sit',flip:0});if(S.guuba)drawCat(c,'guuba',452,330,.62,{t:T,pose:{mouth:'open'}});for(let i=0;i<3;i++)mouse(c,520+i*32,332,.62,{t:T+i,k:i,hat:i===1});
    };
    s.append(v,status,b);q.tick(0);
  },
  today(){talk([
    duneSay('snail','Өнөөдөр. …Би энэ үгийг 900 жил хэлээгүй.','Today. …I have not said that word for 900 years.'),
    duneSay('hero','Маргааш БОЛЛОО! Тэгэхээр…','Tomorrow is HERE! So that means…',{mouth:'grin'}),
    duneSay('hero','…Аяга! Эмээгийн аяга!','…The bowl! Grandma’s bowl!',{mouth:'open'})
  ],()=>this.advance());},
  // Her bowl was full last night. Three small clues say who emptied it.
  emptyBowl(){
    const s=this.panel(t('Долоо дахь аяга','The seventh bowl'),t('Өчигдөр дүүрэн байсан. Ойр хавийг нь хар.','It was full last night. Look around it.')),v=this.stage(),c=v.getContext('2d'),status=el('p','lead'),grid=el('div','duneMemo'),q=this.mini={panel:s,got:0},spots=[['bowl',330,236,['🥣 Аяга','🥣 The bowl'],['ХООСОН! Шинийхэн, долоосон юм шиг цэвэрхэн.','EMPTY! And as clean as if somebody licked it.']],['crumbs',480,262,['🥟 Үйрмэг','🥟 Crumbs'],['Буузны үйрмэг. Баруун тийшээ явжээ.','Bun crumbs. They lead off to the right.']],['prints',590,292,['🐾 Мөр','🐾 Prints'],['Урт, туранхай мөр. Их танил…','Long, thin paw prints. Very familiar…']]];
    q.tap=k=>{
      const i=spots.findIndex(m=>m[0]===k);if(q.won||i<0)return;q.got|=1<<i;Snd.tone([523,659,784][i],.4,'triangle',.16);status.textContent=t(...spots[i][4]);
      if(q.got===7){q.won=true;Snd.good();setTimeout(()=>{if(s.isConnected){this.mini=null;layer();this.crumbs();}},3200);}
    };
    grid.append(...spots.map(m=>btn(t(...m[3]),'',()=>q.tap(m[0]))));
    v.onclick=e=>{const b=v.getBoundingClientRect(),k=Math.min(b.width/760,b.height/340),x=380+(e.clientX-b.left-b.width/2)/k,y=170+(e.clientY-b.top-b.height/2)/k,m=spots.map(m=>[m[0],dist(x,y,m[1],m[2])]).sort((a,b)=>a[1]-b[1])[0];if(m[1]<70)q.tap(m[0]);};
    q.tick=()=>{
      const T=G.t,g=c.createLinearGradient(0,0,0,340);g.addColorStop(0,'#9fd6ea');g.addColorStop(.6,'#ffe0b0');g.addColorStop(1,'#f6cf94');c.fillStyle=g;c.fillRect(0,0,760,340);disc(c,120,90,40,40,'#ffe07c',4);disc(c,560,236,380,60,'#eebd80',0);
      blob(c,'M40 262 Q300 222 720 262 L720 340 L40 340Z','#c98a4a',6);for(let i=0;i<4;i++)line(c,[[80+i*170,276],[180+i*170,274]],3,'#9a6238');
      const [,x,y]=spots[0];blob(c,`M${x-62} ${y-10} Q${x-54} ${y+30} ${x} ${y+30} Q${x+54} ${y+30} ${x+62} ${y-10}Z`,'#e2574a',5);disc(c,x,y-10,62,14,'#7a2f34',4);this.stitches(c,'xx-',x-15,y+12,0,'#ffe9b8');text(c,'✨',x+44,y-24+Math.sin(T*3)*3,20);
      for(let i=0;i<9;i++)disc(c,420+i*15,268+Math.sin(i*2.3)*8,3.4+i%3,2.6,'#ffe9c0',2);
      for(let i=0;i<4;i++){const X=560+i*34,Y=292+(i%2?-9:9);disc(c,X,Y,8,6,'#7a4a34',0);for(let f=-1;f<2;f++)disc(c,X+11,Y+f*6,2.6,2.4,'#7a4a34',0);}
      drawCat(c,'hero',170,250,.72,{t:T,act:'sit',flip:0});drawCat(c,'har',690,246,.66,{t:T,flip:1,pose:{mouth:'flat',lid:1}});if(q.got===7)for(const [a,b] of [[-13,-84],[-6,-78],[-18,-77]])disc(c,690+a,246+b,2.8,2.3,'#fff0c8',1.5);
    };
    status.textContent=t('Ёондон: «Эмээ… ирсэн юм болов уу?»','Yoondon: “Did Grandma… come?”');s.append(v,status,grid);q.tick(0);
  },
  crumbs(){talk([
    duneSay('hero','Хар. Сахал дээр чинь…','Har. On your whiskers…',{mouth:'open'}),
    duneSay('har','…Элс.','…Sand.',{mouth:'flat',lid:.8}),
    duneSay('hero','Элс нь буузны үнэртэй байна.','Your sand smells of buns.',{mouth:'smirk'}),
    duneSay('har','…Чи сэрэхдээ хоосон аяга харвал баярлах байх гэж бодсон юм.','…I thought you would be happy to wake up to an empty bowl.',{mouth:'sad',lid:.5}),
    duneSay('hero','Эмээ аяга болгоныг хоосон харах дуртай байсан.','Grandma loved seeing every bowl empty.',{mouth:'smile',lid:.3}),
    duneSay('hero','Баярлалаа, Хар. Түүний өмнөөс идсэнд.','Thank you, Har. For eating it for her.',{mouth:'smile',lid:.3}),
    duneSay('har','…Муруй нь хамгийн амттай нь байсан.','…The crooked one was the best.',{mouth:'smile',lid:.5}),
    duneSay('hour','Уучлаарай. Найм дахь аяга… БҮГД ИНГЭЖ ХООСОРДОГ УУ? ДАХИАД ДҮҮРДЭГ ҮҮ?','Excuse me. The eighth bowl… DO THEY ALL GET EMPTY LIKE THIS? DO THEY FILL UP AGAIN?'),
    duneSay('mice','Өдөр бүр! Тэгж л дэн буудал ажилладаг юм! …Хүлээ. ӨНӨӨДӨР бид НЭЭХ ёстой!','Every day! That is how an inn works! …Wait. TODAY we are supposed to OPEN!')
  ],()=>this.advance());},
  flipSign(){talk([
    duneSay('hero','«Маргааш нээнэ». …Маргааш чинь ӨНӨӨДӨР!','“Open tomorrow.” …And tomorrow is TODAY!',{mouth:'grin'}),
    duneSay('har','Өөрөө эргүүл, хүү минь. 900 жил хүлээсэн самбар.','You flip it, little one. That sign has waited 900 years.',{mouth:'smile',lid:.4})
  ],()=>{S.signOpen=1;Save.now(1);Snd.tone(1180,.6,'sine',.2);Snd.win();this.breakfast();});},
  // The first breakfast: give every guest what they ask for.
  breakfast(){
    const s=this.panel(t('Өнөөдөр нээлттэй!','Open today!'),t('Зочин бүрд хүссэнийг нь өг.','Give every guest what they ask for.')),v=this.stage(),c=v.getContext('2d'),status=el('p','lead'),grid=el('div','duneMemo'),q=this.mini={panel:s,i:0,k:0,hop:0};
    const F={bun:'🥟',soup:'🍲',water:'🥤',fruit:'🌴'},names={bun:['🥟 Бууз','🥟 Buns'],soup:['🍲 Шөл','🍲 Soup'],water:['🥤 Ус','🥤 Water'],fruit:['🌴 Жимс','🌴 Fruit']};
    q.orders=[['mice','bun bun',['«Хоёр! Нэг нь муруй!»','“Two! One crooked!”']],['snail','water',['«Удаан уух ус.»','“Water. For slow drinking.”']],['camel','fruit water',['«Жимс, ус. Элс БИШ.»','“Fruit and water. NO sand.”']],['watch','soup',['«Би 900 жил зогссон. Халуун юм.»','“I stood for 900 years. Something hot.”']],['guuba','bun soup bun',['«Энэ бол ганц захиалга!»','“This is ONE order!”']],['hour','bun soup fruit',['«ЗУУШ. БҮХ ТӨРӨЛ. БОЛОХ УУ?»','“SNACKS. ALL KINDS. IS THAT ALLOWED?”']]].map(([w,o,l])=>({w,o:o.split(' '),l}));
    const say=()=>{status.textContent=t(...q.orders[q.i].l);};
    q.serve=k=>{
      if(q.won)return;const m=q.orders[q.i];
      if(m.o[q.k]!==k){Snd.tone(300,.15,'triangle',.12);status.textContent=t('Хулганууд: «Үгүй ээ, эхлээд ','The mice: “No, first ')+t(...names[m.o[q.k]])+t('!»','!”');return;}
      q.hop=1;Snd.tone(620+q.k*110,.14,'triangle',.18);if(++q.k<m.o.length)return;q.k=0;
      if(++q.i<q.orders.length)return say();q.i=q.orders.length-1;q.won=true;Snd.win();status.textContent=t('Бүх аяга хоосон. Бүгд цадсан!','Every bowl is empty. Everybody is full!');setTimeout(()=>{if(s.isConnected){this.mini=null;layer();this.advance();}},2600);
    };
    grid.append(...Object.keys(F).map(k=>btn(t(...names[k]),'',()=>q.serve(k))));
    q.tick=dt=>{
      const T=G.t,m=q.orders[q.i];q.hop=Math.max(0,q.hop-dt*3);const g=c.createLinearGradient(0,0,0,340);g.addColorStop(0,'#9fd6ea');g.addColorStop(1,'#ffdca6');c.fillStyle=g;c.fillRect(0,0,760,340);disc(c,380,372,520,100,'#eebd80',0);
      c.save();c.translate(160,318);c.scale(1.35,1.35);if(!window.Oasis?.draw(c,'inn'))dunePaint.inn(c);c.restore();rr(c,40,36,240,40,8,'#a8652f',5);text(c,t('Өнөөдөр нээлттэй','Open today'),160,57,22,'#ffe9b8');
      const y=316-Math.sin(q.hop*3.14)*16,x=560;if(m.w==='mice')for(let i=0;i<3;i++)mouse(c,x-44+i*44,y,1,{t:T+i,k:i,hat:i===1});else if(m.w==='snail')snail(c,x,y,1.2,{t:T});else if(m.w==='camel')camel(c,x,y,.95,{t:T,talk:1,mic:1});else if(m.w==='watch')watchman(c,x,y,1.05,{t:T,chief:1});else if(m.w==='guuba')drawCat(c,'guuba',x,y,.95,{t:T,pose:{mouth:'grin'}});else hour13(c,x,y,.84,{t:T,mode:'calm',hand:T*.4});
      drawCat(c,'hero',340,322,.74,{t:T,act:'sit',flip:0});
      rr(c,x-30-m.o.length*22,22,60+m.o.length*44,52,18,'#fff6e4',4);m.o.forEach((k,i)=>{c.globalAlpha=q.won||i<q.k?.3:1;text(c,F[k],x+(i-(m.o.length-1)/2)*46,49,30);});c.globalAlpha=1;
    };
    s.append(v,status,grid);say();q.tick(0);
  },
  starSword(){talk([
    duneSay('ibex','…Өглөө. Би 900 жил өглөөг хүлээсэн. Одоо л жинхэнээсээ сэрлээ.','…Morning. I have waited 900 years for one. Now I am truly awake.'),
    duneSay('hero','Багш аа! Би бүх шалгуурыг давлаа! Одоо Уургачийг ялж чадах уу?','Master! I passed every trial! Can I beat the Heron now?',{mouth:'grin'}),
    duneSay('ibex','Чи хүлээж, санаж, тавьж сурсан. Хумс чинь хурц. Гэхдээ Уургачийн сүүдрийг хумс зүсдэггүй.','You have learned to wait, to remember and to let go. Your claws are sharp. But claws do not cut the Heron’s shadow.'),
    duneSay('ibex','Түүнийг ганцхан зүйл зүснэ. Од сэлэм. Тэнгэрээс унаж, Мөсөн далайн ёроолд хөлдсөн.','Only one thing does. The Star Sword. It fell from the sky and froze at the bottom of the Frozen Sea.'),
    duneSay('guuba','Цөлөөс шууд МӨС рүү? Миний арьс үүнийг ойлгохгүй!','From a desert straight to ICE? My skin will not understand!',{mouth:'open'}),
    duneSay('har','Хөнжил бий. Хоёр.','We have a blanket. Two of them.',{mouth:'smile',lid:.5}),
    duneSay('hour','Миний цагаар эргэж ирээрэй. Хаалга онгорхой байх болно.','Come back at my hour. The door will be open.'),
    duneSay('hero','Маргааш уулзъя!','See you tomorrow!',{mouth:'grin'}),
    duneSay('ibex','Сайхан үг. Одоо бол… үнэн үг… хррр…','A fine thing to say. And now… a true one… hrrr…'),
    duneSay('guuba','Тэр ДАХИАД УНТЧИХЛАА!','He fell asleep AGAIN!',{mouth:'open'})
  ],()=>{
    const first=S.duneReward<2;if(first){S.duneReward=2;S.fish+=25;S.sand+=15;}
    gain({hp:40,en:60,food:60});S.water=100;this.advance();const s=sheet(t('Цагийн цөл дууслаа! · 3/6','Desert of Time complete! · 3/6'),()=>layer());
    s.append(el('p','lead',(first?t('🌅 Чи цөлд маргаашийг буцааж авчирлаа. +25 🐟 +15 ⏳','🌅 You brought tomorrow back to the desert. +25 🐟 +15 ⏳')+'\n':'')+t('⏳ Цаг дахин явна: майханд амарвал өдөр, шөнө солигдоно. Самбарын ажил нээлттэй.\n🗡️ Дараагийн ертөнц: Мөсөн далай · Од сэлэм. Зам нээгдлээ!','⏳ Time moves again: rest in the tent to switch between day and night. The job board stays open.\n🗡️ Next world: the Frozen Sea · the Star Sword. The way is open!')),
      btn(t('🧊 Мөсөн далай руу явах','🧊 Go to the Frozen Sea'),'go',()=>enterSea()),btn(t('Дэн буудалд үлдэх','Stay at the inn'),'',()=>layer()),btn(t('Гутлын хот руу буцах','Return to Boot Town'),'alt',()=>this.leave()));
    layer(s);Snd.win();
  });},
  rest(){
    gain({en:100,hp:35});if(desertDone()){S.duneDark=S.duneDark?0:1;S.warm=Math.max(S.warm,80);}Snd.good();
    toast(desertDone()?S.duneDark?t('🌙 Шөнө боллоо. Самбарт 🏮 ажил нээгдлээ.','🌙 Night has come. The 🏮 job is open.'):t('🌅 Сэрлээ. МАРГААШ болчихжээ!','🌅 You wake up. It is TOMORROW!'):duneMorning()?t('Сэрлээ. Өглөө байна!','You wake up. It is morning!'):duneNight()?t('Сэрлээ. Шөнө хэвээрээ.','You wake up. It is still night.'):duneEvening()?t('Сэрлээ. Орой хэвээрээ.','You wake up. It is still evening.'):t('Сэрлээ. Гурван цаг хэвээрээ.','You wake up. It is still three o’clock.'));Save.now(1);
  },
  // He breathes in for a while, then out. Walking into the breath out throws you back; standing still digs your paws in.
  breath(){
    if(!(S.dune>=9&&S.dune<DUNE_WOKE)||this.lead||this.job&&this.job.k!=='soup')return 0;
    const d=dist(...DUNE_CAVE,this.p.x,this.p.y);return d<110||d>430?0:this.wind%4<2.2?1:2;
  },
  board(){
    const s=sheet('📋 '+t('Дэн буудлын самбар','The inn board'),()=>layer()),need=this.cost();s.classList.add('groveTrial');
    s.append(el('p','lead',`⏳ ${S.sand}`+(need?' · '+t(duneStops[S.dune][2],duneStops[S.dune][3])+`: ⏳ ${need}`:'')));
    for(const k in duneJobs){
      if(duneJobs[k].story)continue;const j=duneJobs[k],day=k==='lamps'&&duneMorning(),on=S.dune>=j.from&&!day,b=btn(on?`${j.icon} ${t(j.mn,j.en)} · +${j.pay} ⏳\n${t(...j.info)}`:'🔒 '+t(j.mn,j.en)+(day?t(' · шөнө нээгдэнэ',' · opens at night'):''),on?'':'alt',()=>this.start(k));
      b.classList.add('duneJob');b.disabled=!on;s.append(b);
    }
    if(S.dune>7&&S.coat===1){
      const b=btn('🧥 '+t('Элсэн дээл 2 · Зөөлөн элсэнд удаашрахгүй','Sand coat 2 · No slowing in soft sand')+' · 14 ⏳','go',()=>{S.sand-=14;S.coat=2;Save.now(1);Snd.win();this.board();});
      b.disabled=S.sand<14;b.classList.add('duneJob');s.append(b);
    }
    layer(s);
  },

  // ---------- jobs ----------
  start(k){
    const j=this.job={k,n:0,time:duneJobs[k].time,items:[],level:100,hit:0};this.lead=null;layer();
    const around=(x,y,a,r)=>({x:clamp(x+Math.cos(a)*r,90,DUNE_W-90),y:clamp(y+Math.sin(a)*r*.62,160,DUNE_H-60)});
    if(k==='parts'){j.need=3;const a=Math.random()*6;for(let i=0;i<5;i++)j.items.push({...around(2700,1200,a+i*1.257,430+Math.random()*330),life:26+i*4});}
    if(k==='scorpions'){j.need=4;for(let i=0;i<4;i++)j.items.push({...around(3000,1230,i*1.571+.5,230),a:i});}
    if(k==='lamps'){j.need=4;j.items=DUNE_LAMPS.map(q=>[Math.random(),q]).sort((a,b)=>a[0]-b[0]).slice(0,4).map(([,[x,y]])=>({x,y}));this.p.x=3080;this.p.y=1410;}
    if(k==='radio'){j.level=0;const p=this.p;do{j.x=500+Math.random()*2500;j.y=300+Math.random()*1200;}while(dist(j.x,j.y,p.x,p.y)<420||dist(j.x,j.y,p.x,p.y)>900);}
    if(k==='water'){this.p.x=2700;this.p.y=1330;}
    this.refresh();toast(duneJobs[k].icon+' '+t(...duneJobs[k].info));
  },
  stop(ok,msg){
    const j=this.job;this.job=null;
    if(ok&&j.k==='soup'){Snd.good();this.refresh();return this.feed();}
    if(ok)this.pay(duneJobs[j.k].pay);else{Snd.bad();toast(msg);}
    this.refresh();
    if(ok&&this.cost()&&S.sand>=this.cost())setTimeout(()=>scene===this&&!this.job&&toast('🔨 '+t('⏳ хүрэлцлээ! ','Enough ⏳! ')+t(duneStops[S.dune][2],duneStops[S.dune][3])),900);
  },
  jobTick(dt){
    const j=this.job,p=this.p;if(!j)return;
    if(j.k==='radio'){
      j.time-=dt;const d=dist(j.x,j.y,p.x,p.y);j.hit-=dt;
      if(d<75&&!p.moving){j.held=(j.held||0)+dt;j.level=Math.min(100,88+j.held*6);}else{j.held=0;j.level=clamp(100-d/9,2,87);}
      if(j.hit<=0){j.hit=.25+(100-j.level)/90;Snd.tone(300+j.level*7,.05,'square',.03+j.level*.0006);}
      if(j.held>=2){this.stop(1);toast(t('📻 Тэмээ: «Сонсож байна уу? СОНСОЖ БАЙНА! Дугаар 413!»','📻 Temee: “Can you hear me? YOU CAN! Episode 413!”'));}
      else if(j.time<=0)this.stop(0,t('Сүлжээ тасарлаа. Дахин оролдоорой.','The signal is gone. Try again.'));
      return;
    }
    if(j.k==='lamps'){
      j.hit-=dt;j.level=nearFire(p.x,p.y)?Math.min(100,j.level+45*dt):j.level-dt*(p.moving?5.4:1.6);
      for(const w of this.weeds)if(j.hit<=0&&dist(w.x,w.y,p.x,p.y)<44){j.hit=1.3;j.level-=18;Snd.bad();this.pop('💨',p.x,p.y-90);}
      for(const q of j.items)if(!q.off&&dist(q.x,q.y,p.x,p.y)<52){q.off=1;j.n++;Snd.tone(600+j.n*110,.3,'triangle',.2);this.pop('🏮',q.x,q.y-90);if(j.n>=4)return this.stop(1);}
      if(j.level<=0)this.stop(0,t('Дөл унтарчихлаа. Галаас дахин ав.','Your flame went out. Fetch a new one from the fire.'));
      return;
    }
    if(j.time){
      j.time-=dt;
      for(const q of j.items){
        if(q.off)continue;const d=dist(q.x,q.y,p.x,p.y);
        if(q.life){q.life-=dt;if(q.life<=0){q.off=1;continue;}}
        if(j.k==='scorpions'&&d<150){
          const a=Math.atan2(q.y-p.y,q.x-p.x)+Math.sin(G.t*3+q.a)*.8;q.x+=Math.cos(a)*140*dt;q.y+=Math.sin(a)*140*dt;q.flip=Math.cos(a)<0;
          const e=dist(q.x,q.y,3000,1230);if(e>360){q.x=3000+(q.x-3000)*360/e;q.y=1230+(q.y-1230)*360/e;}
        }
        if(d<46){q.off=1;j.n++;Snd.tone(700+j.n*90,.12,'triangle',.2);this.pop(duneJobs[j.k].icon,q.x,q.y-50);if(j.n>=j.need)return this.stop(1);}
      }
      if(j.time<=0||j.items.filter(q=>!q.off).length<j.need-j.n)return this.stop(0,t('Амжсангүй. Самбараас дахин оролдоорой.','Too late. Try again from the board.'));
    }else{
      if(j.k!=='water')j.level-=dt*(j.k==='soup'?3:6.5);j.hit-=dt;
      if(j.k==='soup'&&p.moving&&this.breath()===2){j.level-=22*dt;if(j.hit<=0){j.hit=.5;this.pop('💦',p.x,p.y-90);Snd.hit(.05,.15,0,700);}}
      for(const w of this.weeds)if(j.hit<=0&&dist(w.x,w.y,p.x,p.y)<44){j.hit=1.3;j.level-=j.k==='water'?34:18;Snd.bad();this.pop(j.k==='water'?'💦':'😵',p.x,p.y-90);}
      if(j.level<=0)return this.stop(0,j.k==='water'?t('Ус бүгд асгарчихлаа. Дахиад!','All the water spilled. Try again!'):j.k==='soup'?t('Шөл дууслаа. Зуухнаас дахин ав.','The soup is gone. Fetch more from the stove.'):t('Бууз хөрчихлөө. Дахиад!','The buns went cold. Try again!'));
      const [x,y]=this.target();
      if(dist(x,y,p.x,p.y)<72){
        const k=j.k;this.stop(1);if(k==='soup')return;
        if(k==='buns')toast(t('Агуйгаас сарвуу гарч ирээд таваг авлаа… «Хррр, баярлалаа»','A hoof reached out and took the plate… “Hrrr, thanks”'));
        else{S.seedlings=Math.min(5,(S.seedlings||0)+1);Save.now(1);}
      }
    }
  },
  meet(i){
    const g=duneGuests[i],lines=[[
      duneSay('mice','Ёондон! Бид цөлд салбар нээх гэж ирсэн юм. Газрын зураг маань… бууз боодог цаас байж.','Yoondon! We came to open a desert branch. Our map… turned out to be bun paper.'),
      duneSay('hero','Намайг дага. Зуух нь эвдэрсэн ч буудал бий.','Follow me. There is an inn. The stove is broken, but still.')
    ],[
      duneSay('snail','Аа, Ёондон. Би өчигдөр гарсан. Удахгүй хүрнэ.','Ah, Yoondon. I set out yesterday. I am almost there.'),
      duneSay('har','Энэ хурдаар бол дараагийн 900 жилд.','At this speed, in another 900 years.',{mouth:'smirk',lid:.3}),
      duneSay('hero','Би тантай хамт удаан алхъя.','I will walk slowly with you.',{mouth:'smile'})
    ],[
      duneSay('camel','Дугаар 412. «Би төөрсөн үү?» Хариулт: тийм.','Episode 412. “Am I lost?” Answer: yes.'),
      duneSay('hero','Тэмээ гуай, та чинь цөлийн амьтан шүү дээ!','Temee, you are a desert animal!',{mouth:'open'}),
      duneSay('camel','Тэр бол зүгээр л хэвшмэл ойлголт. Намайг гэрт минь хүргээд өг.','That is just a stereotype. Please take me somewhere with a roof.')
    ]][i];
    talk(lines,()=>{this.lead={i,x:g.x,y:g.y};this.refresh();toast('👣 '+this.hint());});
  },
  leadTick(dt){
    const l=this.lead;if(!l)return;const g=duneGuests[l.i],p=this.p,d=dist(l.x,l.y,p.x,p.y);
    l.wait=d>270||l.wait&&d>150;l.moving=!l.wait&&d>74;
    if(l.wait&&!(l.cry>G.t)){l.cry=G.t+3;this.pop(t('Хүлээгээрэй!','Wait for me!'),l.x,l.y-95);}
    if(l.moving){l.x+=(p.x-l.x)/d*g.v*dt;l.y+=(p.y-l.y)/d*g.v*dt;l.flip=p.x<l.x;}
    if(dist(l.x,l.y,2900,1260)<130){
      S.guests|=1<<l.i;this.lead=null;this.pay(5);this.refresh();toast('🎒 '+t(g.mn,g.en)+' · +5 ⏳');
    }
  },

  // ---------- every frame ----------
  storming(){return S.dune===2;},
  gust(){const u=this.wind%5;return u<2.9?0:u<3.6?1:2;},
  sheltered(){const p=this.p;return duneProps.some(([k,x,y])=>k==='stormrock'&&p.x>x-105&&p.x<x+12&&Math.abs(p.y-y-6)<46);},
  body(dt,v){
    const p=this.p,night=duneNight(),sun=!night&&!inShade(p.x,p.y);this.shaded=!sun&&!night;this.cosy=nearFire(p.x,p.y);
    if(p.moving){
      S.food=Math.max(0,S.food-.26*dt);S.en=Math.max(0,S.en-.2*dt);
      if(sun)S.water=Math.max(0,S.water-(S.coat?1.3:2)*(duneEvening()?.5:1)*dt);
    }
    if(!sun&&S.water<60)S.water=Math.min(60,S.water+4*dt);
    S.warm=night&&!this.cosy?Math.max(0,S.warm-(S.coat?.9:1.3)*(S.quilt?.5:1)*dt):Math.min(100,S.warm+(night?14:3)*dt);
    this.tick+=dt;if(this.tick<.4)return;this.tick=0;hud();
    if(this.job){const g=this.goal();if($('goal').textContent!==g)$('goal').textContent=g;}
    const low=Math.min(night?S.warm:S.water,S.food,S.en);
    if(low<25&&!this.warned){this.warned=true;toast(night&&S.warm<25?t('🥶 Хөрч байна! Түүдэг гал ол','🥶 Freezing! Find a campfire'):S.water<25?t('🥤 Цангаж байна! Сүүдэрт ор','🥤 So thirsty! Get into the shade'):S.food<25?t('🍖 Өлсөж байна! 🌴 модны жимс ид','🍖 Starving! Eat fruit from a 🌴'):t('⚡ Ядарлаа! Амар','⚡ Worn out! Rest'));}
    if(low>40)this.warned=false;
  },
  update(dt){
    if($('layer').children.length){setAct(null);if(this.mini?.panel.isConnected)this.mini.tick?.(dt);return;}
    this.mini=null;
    const p=this.p,v=move();this.wind+=dt;
    for(const f of this.fx)f.t+=dt;this.fx=this.fx.filter(f=>f.t<1.3);
    for(const w of this.weeds){w.x-=w.v*dt;w.r-=dt*w.v/22;if(w.x<1500){w.x=3380;w.y=900+Math.random()*640;}}
    let speed=S.en<8?120:205;if(onSoft(p.x,p.y)&&S.coat<2)speed*=.5;
    const zone=this.storming()&&p.x>DUNE_STORM[0]&&p.x<DUNE_STORM[1];if(zone)speed*=.62;if(S.dune===32&&!this.job)speed*=this.heavy>=1?0:.8-.5*this.heavy;
    let vx=v.x*speed,vy=v.y*speed*.88;
    if(zone&&this.gust()===2&&!this.sheltered()){vx=-330;vy=0;S.water=Math.max(1,S.water-5*dt);}
    if(this.sink&&S.dune===18){vx*=1-.6*this.sink;vy*=1-.6*this.sink;}
    const air=this.breath();
    if(air){
      const d=dist(...DUNE_CAVE,p.x,p.y),ux=(p.x-DUNE_CAVE[0])/d,uy=(p.y-DUNE_CAVE[1])/d,f=air===1?-45:v.x||v.y?270:28;vx+=ux*f;vy+=uy*f;
    }
    if(air!==this.air){this.air=air;if(air)Snd.tone(air===1?72:118,air===1?1.6:1.2,'sawtooth',.07,0,air===1?46:-60);}
    p.x=clamp(p.x+vx*dt,50,DUNE_W-50);p.y=clamp(p.y+vy*dt,120,DUNE_H-40);
    if(S.dune<2&&p.x>1250){p.x=1250;if(!(this.told>G.t)){this.told=G.t+4;toast(t('🌪️ Шуурга замыг хаажээ. Эхлээд ус ол','🌪️ A storm blocks the way. Find water first'));}}
    p.moving=!!(v.x||v.y);if(v.x)p.flip=v.x<0;
    this.pals.forEach((q,i)=>{const s=i?1:-1,near=S.dune===32&&this.help>0?.46:1,x=p.x+s*(p.flip?-82:82)*near,y=p.y+9,k=1-Math.exp(-dt*5);q[0]+=(x-q[0])*k;q[1]+=(y-q[1])*k;});
    this.body(dt,v);if(depleted())return;
    this.jobTick(dt);this.leadTick(dt);
    if(S.dune===3)this.listen(dt);if(S.dune===18)this.patience(dt);if(S.dune===23)this.threadTick();if(S.dune===29)this.trailTick();this.weigh(dt);
    if(duneEvening()&&!duneMorning()&&!(this.chirp>G.t)){this.chirp=G.t+5+Math.random()*6;for(let i=0;i<3;i++)Snd.tone(4300,.04,'triangle',.016,i*.08);}
    const a=this.near();a?setAct(a[0],a[1]):setAct(null);
  },
  listen(dt){
    const d=dist(...this.bell,this.p.x,this.p.y);this.warmth=clamp(1-d/1000,0,1);
    this.ding-=dt;if(this.ding>0)return;this.ding=.28+Math.min(2.2,d/480);this.ring=G.t;
    Snd.tone(1180,.5,'sine',.05+.2*this.warmth);Snd.tone(1770,.35,'sine',.03+.1*this.warmth,.01);
  },
  near(){
    const p=this.p,o=[],add=(x,y,r,l,f,w=0)=>{const d=dist(p.x,p.y,x,y);if(d<r)o.push([l,f,d/r+w]);};
    if(this.job)return null;
    const q=duneStops[S.dune],n=S.dune;
    if(n===0)add(q[0],q[1],92,t('Нарны цаг','Sundial'),()=>this.sundial());
    if(n===1)add(q[0],q[1],92,t('Ус ухах','Dig for water'),()=>this.digWater());
    if(n===2&&dist(p.x,p.y,q[0],q[1])<105){
      setTimeout(()=>scene===this&&S.dune===2&&!$('layer').children.length&&talk([
        duneSay('hero','Гарчихлаа! Чихэнд минь элс, элсэнд минь чих…','We made it! Sand in my ears, ears in my sand…',{mouth:'open'}),
        duneSay('har','Чимээгүй. Хонх дуугараад байна.','Quiet. A bell is ringing.',{mouth:'flat',lid:.2}),
        duneSay('guuba','Дэн буудлын хонх! Элсэнд булагдсан байх. Дууг нь дага.','The inn’s bell! The sand must have buried it. Follow the sound.')],()=>this.advance()),0);
      return null;
    }
    if(n===3)add(...this.bell,64,t('🔔 Хонхыг ухах','🔔 Dig up the bell'),()=>talk([
      duneSay('hero','Хонх! Дээр нь «ДЭН БУУДАЛ» гэж бичсэн байна.','The bell! It says “INN” on it.',{mouth:'open'}),
      duneSay('har','Хонх байвал хаалга нь ойрхон.','Where there is a bell, a door is near.',{mouth:'smile',lid:.3})],()=>this.advance()));
    if(n===4)add(q[0],q[1],95,t('Тогших','Knock'),()=>this.innDoor());
    if(n>4){
      add(...DUNE_BOARD,78,t('📋 Самбар','📋 Job board'),()=>this.board());
      const mend=()=>this.repair();
      if(n===5)add(2700,1290,84,t('🔨 Худаг','🔨 Well')+' · ⏳'+DUNE_COST[n],mend);else add(2700,1290,84,t('💧 Ус уух','💧 Drink'),()=>{S.water=100;hud();Snd.good();this.pop('🥤 100',p.x,p.y-100);Save.now();});
      if(n===6)add(3190,1050,90,t('🔨 Майхан','🔨 Tent')+' · ⏳'+DUNE_COST[n],mend);if(n>6)add(3190,1050,90,t('🛏️ Амрах','🛏️ Rest'),()=>this.rest());
      if(n===7)add(2950,1150,84,t('🔨 Зуух','🔨 Stove')+' · ⏳'+DUNE_COST[n],mend);if(n>7)add(2950,1150,84,t('🥟 Хооллох','🥟 Eat'),()=>{gain({food:100});Snd.good();this.pop('🥟',p.x,p.y-100);Save.now(1);});
      if(n===8&&S.guests===7)add(q[0],q[1],80,t('🍽️ Хамтдаа суух','🍽️ Sit together'),()=>this.supper(),-1);
      if(!this.lead)duneGuests.forEach((g,i)=>{if(n>=5+i&&!(S.guests>>i&1))add(g.x,g.y,84,t('Ярих','Talk'),()=>this.meet(i));});
    }
    if(n===9)add(...DUNE_CAVE,96,t('Ойртож харах','Take a closer look'),()=>this.meetMaster(),-1);
    if(n===10)add(q[0],q[1],95,t('🔔 Хонх авах','🔔 Take the bell'),()=>{Snd.tone(1180,.5,'sine',.2);this.advance();},-1);
    if(n===11)add(...DUNE_CAVE,96,t('🔔 Сэрээх','🔔 Wake him'),()=>this.ringBell(),-1);
    if(n===12){
      const got=i=>(S.soup||0)>>i&1;
      if(!got(0))DUNE_SALT.forEach(([x,y],i)=>{
        if(i===this.real)add(x,y,80,t('🧂 Давс авах','🧂 Take the salt'),()=>this.pickFood(0),-1);
        else if(!this.fake[i]&&dist(p.x,p.y,x,y)<78){this.fake[i]=1;Snd.bad();toast(t('🌫️ Зэрэглээ байжээ! Сүүдэр нь алга.','🌫️ A mirage! It has no shadow.'));}
      });
      for(const i of [1,2])if(!got(i))add(duneFood[i].x,duneFood[i].y,80,i===1?t('🧅 Татах','🧅 Pull'):t('🌿 Түүх','🌿 Pick'),()=>this.pickFood(i),-1);
    }
    if(n===13)add(2950,1150,84,t('🍲 Шөл чанах','🍲 Cook soup'),()=>this.cook(),-1);
    if(n===14)add(2950,1150,84,t('🍲 Шөл авах','🍲 Take the soup'),()=>this.start('soup'),-1);
    if(n===15)add(...DUNE_CAVE,96,t('👏 Таших','👏 Clap'),()=>this.clapAlong(),-1);
    if(n===16)add(...DUNE_CAVE,96,t('🐐 Шалгуур','🐐 The trial'),()=>this.startTrial(),-1);
    if(n===17)add(q[0],q[1],100,t('Ярих','Talk'),()=>this.meetWatch(),-1);
    if(n===18)add(1230,330,96,t('Ярих','Talk'),()=>S.moments===7?this.chief():toast(t('🗿 «Хором дутуу байна. Би хүлээж чадна.»','🗿 “Some moments are missing. I can wait.”')),-1);
    if(n===19)add(1230,330,96,t('Шалгуур','The test'),()=>this.nothing(),-1);
    if(n===20)add(q[0],q[1],96,t('✨ Хором тавих','✨ Set the moments'),()=>this.closeEyes(),-1);
    if(n===21)add(q[0],q[1],90,t('🏮 Оройн хоол','🏮 Supper'),()=>this.eveningMeal(),-1);
    if(n===22)add(q[0],q[1],96,t('🐐 Сэрээх','🐐 Wake him'),()=>this.startMemory(),-1);
    if(n===24)add(q[0],q[1],100,t('🕰️ Цамхагт орох','🕰️ Enter the tower'),()=>this.enterTower(),-1);
    if(n===25)add(q[0],q[1],100,t('🕰️ Цамхагт орох','🕰️ Enter the tower'),()=>this.forged(),-1);
    if(n===26)add(q[0],q[1],100,t('🕰️ Цаг мушгих','🕰️ Wind the clock'),()=>this.wind24(),-1);
    if(n===27)add(q[0],q[1],100,t('🔥 Галын дэргэд суух','🔥 Sit by the fire'),()=>this.nightFire(),-1);
    if(n===28)add(q[0],q[1],100,t('Ярих','Talk'),()=>this.askGuuba(),-1);
    if(n===30)add(q[0],q[1],110,t('⭐ Хажууд нь суух','⭐ Sit beside him'),()=>this.sitWithHar(),-1);
    if(n===31)add(q[0],q[1],100,t('🐐 Шалгуур','🐐 The trial'),()=>this.takeGlass(),-1);
    if(n===32&&this.heavy>.35&&!(this.help>0))return [t('🐾 Хамтдаа өргөе','🐾 Lift it together'),()=>this.shareLoad()];
    if(n===33)add(q[0],q[1],110,t('⏳ Овоонд очих','⏳ Go to the cairn'),()=>this.letGo(),-1);
    if(n===34)add(q[0],q[1],120,t('🕰️ Түүнтэй ярих','🕰️ Face him'),()=>this.summon(),-1);
    if(n===35)add(q[0],q[1],120,S.hour?t('Ярих','Talk'):t('⚔️ Тулалдах','⚔️ Fight'),()=>S.hour?this.mercy():this.duel(),-1);
    if(n===36)add(q[0],q[1],100,t('🌅 Хамт суух','🌅 Sit together'),()=>this.sunrise(),-1);
    if(n===37)add(q[0],q[1],100,t('🥣 Аягыг харах','🥣 Look at the bowl'),()=>this.emptyBowl(),-1);
    if(n===38)add(q[0],q[1],100,t('🪧 Самбарыг эргүүлэх','🪧 Flip the sign'),()=>S.signOpen?this.breakfast():this.flipSign(),-1);
    if(n===39)add(q[0],q[1],96,t('🐐 Ярих','🐐 Talk'),()=>this.starSword(),-1);
    if(n>35)add(...DUNE_THIRTEEN,96,t('Ярих','Talk'),()=>talk([pick([duneSay('hour','Одоо хэдэн цаг вэ? …Миний цаг болоогүй ч гэсэн суусан байж болно гэсэн.','What time is it? …They said I may sit here even when it is not my hour.'),duneSay('hour','Өнөөдөр би ГУРВАН удаа зууш идсэн. Хэн ч уурлаагүй.','I had THREE snacks today. Nobody was angry.'),duneSay('hour','Тик. …Таг. Дуулахад гоё сонсогддог юм билээ.','Tick. …Tock. It sounds nice when you are not in a hurry.')])]),.2);
    if(n>19)add(1230,330,96,t('Ярих','Talk'),()=>talk([pick([duneSay('watch','Одоо хэдэн цаг болж байна? …Би анх удаа мэдэхгүй байна. Сайхан юм.','What time is it? …For the first time I do not know. How lovely.'),duneSay('watch','Чи надаас юу ч асуугаагүй. Энэ бол зөв асуулт.','You asked me nothing. That is the right question.')])]));
    if(n>16&&n!==21&&n!==22&&n!==39)add(...DUNE_CAVE,96,t('Ярих','Talk'),()=>talk([pick([
      duneSay('ibex','Хүлээнэ гэдэг юу ч хийхгүй байхын нэр биш. Итгэхийн нэр… хррр.','Waiting is not doing nothing. It is trusting… hrrr.'),
      duneSay('ibex','Арван гурав дахь цаг муу биш. Зүгээр л түүнийг хэн ч дуудаагүй юм.','The Thirteenth Hour is not evil. It is just that nobody ever called for it.'),
      duneSay('ibex','Шөл сайхан байсан. Би унтаж байсан ч мэдсэн.','The soup was good. I knew it even in my sleep.')])]));
    if(n>6&&n<DUNE_WOKE)add(...DUNE_CAVE,84,t('Чагнах','Listen'),()=>toast(t('Хррр… маргааш… хррр…','Hrrr… tomorrow… hrrr…')),1);
    if(S.food<70||S.water<55&&!duneNight())for(const [k,x,y] of duneProps)if(k==='palm')add(x,y,70,t('🌴 Жимс идэх','🌴 Eat fruit'),()=>{S.water=Math.max(S.water,65);gain({food:Math.max(0,75-S.food)});Snd.good();this.pop('🌴 🍖 🥤',p.x,p.y-100);},.6);
    return o.sort((a,b)=>a[2]-b[2])[0];
  },

  // ---------- picture ----------
  terrain(){
    if(this.land)return this.land;
    const k=.6,art=el0((DUNE_W+400)*k,(DUNE_H+400)*k),c=art.getContext('2d');c.scale(k,k);
    const g=c.createLinearGradient(0,0,DUNE_W,DUNE_H);g.addColorStop(0,'#eeb977');g.addColorStop(.5,'#f3c98a');g.addColorStop(1,'#e5a468');
    c.fillStyle=g;c.fillRect(0,0,DUNE_W+400,DUNE_H+400);c.translate(200,200);
    let seed=4127;const rand=()=>((seed=seed*16807%2147483647)/2147483647);c.lineCap='round';
    // Dune ridges: a lit face, a shaded face and an ink crest.
    for(let i=0;i<64;i++){
      const x=rand()*(DUNE_W+300)-150,y=(i+.5)/64*(DUNE_H+300)-150,w=260+rand()*380,h=34+rand()*44,b=(rand()-.5)*80;
      const crest=`M${x-w/2} ${y+h*.5} Q${x-w*.2+b} ${y-h} ${x+w*.1} ${y-h*.45} Q${x+w*.34} ${y} ${x+w/2} ${y+h*.42}`;
      const f=c.createLinearGradient(0,y-h,0,y+h*1.5);f.addColorStop(0,'#c9784a99');f.addColorStop(1,'#d98f5a00');
      c.fillStyle=f;c.fill(new Path2D(`${crest} Q${x+w*.1} ${y+h*1.7} ${x-w/2} ${y+h*.5}Z`));
      c.strokeStyle='#fff0c4aa';c.lineWidth=7;c.save();c.translate(0,-5);c.stroke(new Path2D(crest));c.restore();
      c.strokeStyle='#8f4f3c77';c.lineWidth=3;c.stroke(new Path2D(crest));
    }
    for(let i=0;i<330;i++){
      const x=rand()*DUNE_W,y=rand()*DUNE_H,l=26+rand()*50;c.strokeStyle=i%3?'#c07a4e44':'#fff1c866';c.lineWidth=2.4;
      c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+l*.3,y-8,x+l*.55,y);c.quadraticCurveTo(x+l*.8,y+7,x+l,y-1);c.stroke();
    }
    for(let i=0;i<520;i++)disc(c,rand()*(DUNE_W+300)-150,rand()*(DUNE_H+300)-150,1.5+rand()*4,1.2+rand()*2,i%2?'#a9684566':'#fff3d0aa',0);
    for(const [x,y,w,h] of softSand){
      disc(c,x,y,w,h,'#c9814e88',0);c.strokeStyle='#9c5a3c88';c.lineWidth=3;
      for(const q of [.86,.62,.38,.16]){c.beginPath();c.ellipse(x,y,w*q,h*q,0,0,7);c.stroke();}
    }
    // The old caravan road, half covered.
    const road=new Path2D('M140 1480 Q360 1420 560 1300 T980 860 Q1120 640 1290 580 L2230 560 Q2520 640 2620 940 T2900 1230');
    c.setLineDash([46,30]);c.strokeStyle='#fbe3ae88';c.lineWidth=46;c.stroke(road);c.setLineDash([]);
    disc(c,2950,1240,430,205,'#d99a6266',0);disc(c,2950,1240,370,170,'#f6d79c77',0);
    for(let i=0;i<46;i++){const a=i/46*6.283;disc(c,2950+Math.cos(a)*404,1240+Math.sin(a)*190,13+i%3*3,9,'#b98263',2.5);}
    return this.land=art;
  },
  // One prop, standing on 0,0. The painted version stays until the solid one is ready.
  // Half width and height that can hide the cat. Those props turn see-through while the cat is behind them.
  cover:{rock:[70,95],arch:[110,160],boot:[95,180],palm:[60,190],saxaul:[75,140],clock:[70,110],cactus:[36,95],innOld:[115,130],inn:[115,170],well:[58,140],tentOld:[85,90],tent:[95,150],board:[52,95],cave:[125,130],tower:[70,270],ovoo:[62,120]},
  prop(c,key,x,y,o={}){
    c.save();const q=this.cover[key],p=this.p;if(q&&p&&p.y<y&&p.y>y-q[1]&&Math.abs(p.x-x)<q[0])c.globalAlpha*=.42;c.translate(x,y);if(o.turn){c.translate(0,-22);c.rotate(o.turn);c.translate(0,22);}if(o.scale)c.scale(o.scale,o.scale);if(o.flip)c.scale(-1,1);
    if(!window.Oasis?.draw(c,key))dunePaint[key](c);c.restore();
  },
  shadow(c,k,x,y){const s=DUNE_SHADE[k]||[26,4,40,13];c.fillStyle='#7c3f4a55';c.beginPath();c.ellipse(x+s[0],y+s[1],s[2],s[3],0,0,7);c.fill();},
  flame(c,x,y,s,T){
    c.save();c.translate(x,y);c.scale(s,s);const a=Math.sin(T*9)*4,b=Math.sin(T*13+1)*3;
    blob(c,`M-19 6 Q-27 -18 ${-9+a} -34 Q${-7+b} -20 ${a} -58 Q${16+b} -36 13 -22 Q${24+a*.5} -22 19 6 Q0 14 -19 6Z`,'#ff7a2f',4);blob(c,`M-10 5 Q-13 -12 ${a*.6} -32 Q${11+b*.5} -14 10 5 Q0 9 -10 5Z`,'#ffd358',0);c.restore();
  },
  guest(c,i,x,y,T,m,flip){
    if(i===0)for(let k=0;k<3;k++)mouse(c,x+(k-1)*34,y+(k%2)*9-Math.abs(Math.sin(m+k))*(m?6:0),.62,{t:T+k,k,hat:k===1,scarf:k!==1,flip});
    if(i===1)snail(c,x,y,.8,{t:T,flip});
    if(i===2)camel(c,x,y,.66,{t:T,m,amt:m?1:0,talk:1,mic:1,flip});
  },
  draw(){
    const c=cx,p=this.p,T=G.t,z=clamp(Math.min(W/490,H/760),.58,1.45),posing=PhotoMode.active(),n=S.dune;
    c.fillStyle='#e9b476';c.fillRect(0,0,W,H);c.save();
    if(posing)PhotoMode.frame(c,W/2,H*.55-51*z);
    c.translate(W/2,H*.55);c.scale(z,z);c.translate(-p.x,-p.y);
    const land=this.terrain(),lw=DUNE_W+400,lh=DUNE_H+400,x0=p.x-W/(2*z),x1=p.x+W/(2*z),y0=p.y-H*.55/z,y1=y0+H/z;
    const tiles=f=>{for(let a=Math.floor((x0+200)/lw);a<=Math.floor((x1+200)/lw);a++)for(let b=Math.floor((y0+200)/lh);b<=Math.floor((y1+200)/lh);b++)f(a,b);};
    const solid=window.meshGame?.ground(c,x0,y0,x1-x0,y1-y0,tile=>tiles((a,b)=>tile('dune'+a+','+b,land,a*lw-200,b*lh-200,lw,lh,a%2,b%2)));
    if(!solid)tiles((a,b)=>{c.save();c.translate((a+(a%2?1:0))*lw-200,(b+(b%2?1:0))*lh-200);c.scale(a%2?-1:1,b%2?-1:1);c.drawImage(land,0,0,lw,lh);c.restore();});
    if(n>15&&n<20){
      const [X,Y,w,h]=DUNE_FIELD;rr(c,X,Y,w,h,70,'#a9603a40',0);c.lineCap='round';c.lineWidth=3;
      for(let j=0;j<7;j++)for(let i=0;i<14;i++){const a=X+50+i*80+j%2*36,b=Y+28+j*41,u=Math.sin(T*1.2+i*.8+j)*5;if(a+60<x0||a>x1||a>X+w-50)continue;c.strokeStyle=(i+j)%2?'#8f4f3c66':'#fff0c488';c.beginPath();c.moveTo(a,b);c.quadraticCurveTo(a+20,b-9+u,a+44,b);c.stroke();}
      for(const [a,b] of DUNE_STONES){disc(c,a,b+7,58,37,'#7c3f4a66',0);disc(c,a,b+3,54,33,'#a97a5c',4);disc(c,a,b-2,52,31,'#e9cfa0',3);for(let i=0;i<12;i++){const q=i*.524;disc(c,a+Math.cos(q)*40,b-2+Math.sin(q)*23,2.4,1.8,'#7a4a34',0);}line(c,[[a,b-2],[a,b-18]],-2.5,OUT);line(c,[[a,b-2],[a+22,b-2]],-2.5,OUT);}
      if(n===18)for(const q of this.guards()){c.strokeStyle='#ffd35899';c.lineWidth=3;c.setLineDash([10,10]);c.lineDashOffset=-T*14;c.beginPath();c.ellipse(q.x,q.y,105,68,0,0,7);c.stroke();c.setLineDash([]);}
    }
    if(n===23&&!this.job&&!this.lead){
      const k=Math.min(3,S.thread||0),near=300;c.lineCap='round';
      for(const [j,fake] of k?[[k-1,0],[k,0],[k,1]]:[[0,0],[0,1]]){
        const q=fake?DUNE_FORGED[j]:DUNE_THREAD[j+1],a=DUNE_THREAD[j],str=fake?DUNE_FAKE[j]:DUNE_STITCH,steps=Math.round(Math.hypot(q[0]-a[0],q[1]-a[1])/25);
        // The thread first, then the stitches on top of it, so every line and cross can be read.
        for(const pass of [0,1])for(let i=0;i<=steps;i++){
          const m=duneThread(j,fake,i/steps),d=dist(...m,p.x,p.y),old=duneThread(j,fake,Math.max(0,i-1)/steps);if(d>=near)continue;
          c.globalAlpha=Math.min(1,(near-d)/110);const h=str[i%str.length];
          if(!pass){c.strokeStyle='#fff0c4';c.lineWidth=5;c.beginPath();c.moveTo(...old);c.lineTo(...m);c.stroke();}
          else if(h!=='_'&&i)this.stitches(c,h,m[0],m[1],Math.atan2(m[1]-old[1],m[0]-old[0]),'#ff4a3a',1.25);
        }
      }
      c.globalAlpha=1;
    }
    const night=duneNight(),vis=(x,y,w=190,h=240)=>x+w>x0&&x-w<x1&&y+60>y0&&y-h<y1,L=[],put=(y,f)=>L.push([y,f]);
    for(const [k,x,y] of duneProps)if(vis(x,y)){const key=k==='stormrock'?'rock':k;this.shadow(c,key,x,y);put(y,()=>this.prop(c,key,x,y));}
    const at=(key,x,y,o)=>{if(vis(x,y)){this.shadow(c,'',x,y);put(y,()=>this.prop(c,key,x,y,o));}};
    if(n===29&&!this.job&&!this.lead){ // Har's paw prints, from fire to fire
      const path=[[2990,1420],...DUNE_TRAIL,[DUNE_HILL[0]+30,DUNE_HILL[1]+30]],k=S.trail||0;
      for(let i=k;i<Math.min(path.length-1,k+2);i++){const [a,b]=path[i],[d,e]=path[i+1],l=Math.hypot(d-a,e-b),m=Math.floor(l/34);for(let j=1;j<m;j++){const u=j/m,w=Math.sin(u*6.283)*36+(j%2?9:-9),X=a+(d-a)*u-(e-b)/l*w,Y=b+(e-b)*u+(d-a)/l*w;if(!vis(X,Y,20,20))continue;disc(c,X,Y,7,5.4,'#5a3048aa',0);for(let f=-1;f<2;f++){const g=Math.atan2(e-b,d-a)+f*.6;disc(c,X+Math.cos(g)*10,Y+Math.sin(g)*8,2.6,2.2,'#5a3048aa',0);}}}
    }
    if(n>25){at('hill',...DUNE_HILL);if(n>27&&n<31&&vis(...DUNE_HILL))put(DUNE_HILL[1]+1,()=>drawCat(c,'har',DUNE_HILL[0]-14,DUNE_HILL[1]-44,.42,{t:T,pose:{mouth:'smile',lid:.4}}));}
    if(n===29)DUNE_TRAIL.forEach(([x,y],i)=>{if(i>=(S.trail||0)&&vis(x,y))put(y,()=>{disc(c,x,y,30,11,'#fff6e4',3.5);if(i<2){c.save();c.beginPath();c.rect(x-34,y-60,34,70);c.clip();bz(c,x,y-14,1.05);c.restore();line(c,[[x,y-30],[x+2,y-14],[x-1,y-4]],2,'#c98a5a');}else text(c,'📜',x,y-12,26);text(c,'❗',x,y-62+Math.sin(T*4)*5,26);});});
    at('sundial',560,1262);at('tower',2960,430);if(n>30)at('ovoo',450,212);if(n>33&&vis(500,240))put(238,()=>this.glass(c,506,238,.62,T,1));
    if((n===34||n===35)&&vis(3090,440,190,320))put(429,()=>hour13(c,3080,428,S.hour?.8:.95,{t:T,mode:S.hour?'rec':'idle',open:T%1.25>.3}));
    if(n>35&&vis(...DUNE_THIRTEEN))put(DUNE_THIRTEEN[1],()=>hour13(c,...DUNE_THIRTEEN,.4,{t:T,mode:'calm',hand:T*.4}));
    if(n>26){DUNE_FIRES.forEach(([x,y],i)=>{at('fire',x,y);if(night&&vis(x,y))put(y+1,()=>this.flame(c,x,y-14,1,T+i));});}
    if(this.job?.k==='lamps')this.job.items.forEach((q,i)=>{at('lantern',q.x,q.y);if(q.off&&vis(q.x,q.y))put(q.y+1,()=>this.flame(c,q.x,q.y-62,.42,T+i));});
    at(n>7?'inn':'innOld',2950,1120);at(n>5?'well':'wellOld',2700,1262);at(n>6?'tent':'tentOld',3190,1015);at('board',2820,1300);
    if(n>6){at('cave',1750,1510);if(vis(...DUNE_CAVE)&&n>8&&n!==21&&n!==22&&n!==39)put(1530,()=>ibex(c,1754,1528,.62,{t:T,mode:n<DUNE_WOKE?'sleep':T%9>6?'sleep':'awake',bell:n>11,bubble:n<DUNE_WOKE?(this.wind%4<2.2?.3+this.wind%4*.12:.56-(this.wind%4-2.2)*.28):0}));if(vis(...DUNE_CAVE)&&n<DUNE_WOKE)put(1531,()=>{for(let i=0;i<3;i++){const u=(T*.35+i/3)%1;c.globalAlpha=1-u;text(c,'z',1770+u*40+i*5,1430-u*80,18+u*18,'#fff8e0');}c.globalAlpha=1;});}
    if(n>15)this.guards().forEach((q,i)=>vis(q.x,q.y)&&put(q.y,()=>{c.save();if(q.y>p.y&&q.y<p.y+120&&Math.abs(q.x-p.x)<62)c.globalAlpha=.4;watchman(c,q.x,q.y,.66,{t:T+i,m:T*4+i,flip:q.flip,look:.4});c.restore();}));
    if(n>16){const [x,y]=n<18?[2480,300]:[1230,300];if(vis(x,y))put(y,()=>watchman(c,x,y,.8,{t:T,chief:1,flip:p.x<x,look:.4}));}
    if(n===18)this.mo.forEach((q,i)=>!(S.moments>>i&1)&&vis(q.x,q.y)&&put(q.y+30,()=>moment(c,q.x,q.y-52+Math.sin(T*3+i)*5,.78,{t:T+i,calm:q.calm>.3})));
    if((n===21||n===22||n===39)&&vis(3140,1310))put(1310,()=>ibex(c,3140,1310,.62,{t:T,mode:n===39?'awake':'sleep',bell:1,bubble:n===39?0:.35+.3*Math.sin(T*1.4)})); // nobody saw him arrive
    if(n===12)duneFood.forEach((f,i)=>{
      if((S.soup||0)>>i&1)return;if(i)return at(f.k,f.x,f.y,i===1?{turn:this.tug?Math.sin(T*8)*.06*this.tug:0}:{});
      DUNE_SALT.forEach(([x,y],k)=>{if(k===this.real)at('salt',x,y);else if(!this.fake[k]&&vis(x,y))put(y,()=>{c.globalAlpha=.78+.16*Math.sin(T*3+k);this.prop(c,'salt',x+Math.sin(T*2.2+k)*3,y);c.globalAlpha=1;});});
    });
    for(let i=0;i<(S.seedlings||0);i++)at('sprout',2070+i*32,980+i%2*20);
    if(n===8||n>8){at('table',3030,1305);if(vis(3030,1305))put(1306,()=>text(c,'🥟',3030,1252,24));}
    if(n>7&&vis(2950,1120,60,320))put(1121,()=>{for(let i=0;i<4;i++){const u=(T*.3+i/4)%1;c.globalAlpha=.45*(1-u);disc(c,3018+12*Math.sin(u*5),955-u*75,8+15*u,7+13*u,'#fff6e3',0);}c.globalAlpha=1;});
    if(n===3&&vis(...this.bell)&&this.warmth>.86)at('bell',...this.bell,{turn:Math.sin(T*16)*.09*this.warmth});
    if(n>3)put(1121.5,()=>text(c,S.signOpen?t('Өнөөдөр нээлттэй','Open today'):n>7?t('Хар муур мухлаг','Black Cat Buns'):t('Маргааш нээнэ','Open tomorrow'),2950,905,18,'#fff6d7'));
    duneGuests.forEach((g,i)=>{
      if(S.guests>>i&1){if(vis(...g.home))put(g.home[1],()=>this.guest(c,i,...g.home,T+i,0,i>1));}
      else if(this.lead?.i===i){const l=this.lead;put(l.y,()=>this.guest(c,i,l.x,l.y,T,l.moving?T*9:0,l.flip));}
      else if(n>=5+i&&vis(g.x,g.y))put(g.y,()=>{this.guest(c,i,g.x,g.y,T,0,false);text(c,'❗',g.x,g.y-(i>1?165:100)+Math.sin(T*4)*5,30);});
    });
    const rolling=n>4;
    if(rolling)this.weeds.forEach(w=>vis(w.x,w.y,50,60)&&(this.shadow(c,'',w.x,w.y),put(w.y,()=>this.prop(c,'weed',w.x,w.y-Math.abs(Math.sin(w.r*1.5))*9,{turn:w.r}))));
    if(this.job?.k!=='lamps')this.job?.items.forEach(q=>{if(!q.off&&vis(q.x,q.y))put(q.y,()=>this.job?.k==='parts'?this.prop(c,'gear',q.x,q.y+(q.life<6?Math.min(14,(6-q.life)*2.4):0),{turn:Math.sin(T*2+q.x)*.12}):this.prop(c,'scorpion',q.x,q.y+Math.abs(Math.sin(T*13+q.a))*-4,{flip:q.flip}));});
    if(!posing){
      if(!harAway()&&(n<28||n>30))put(this.pals[0][1],()=>drawCat(c,'har',...this.pals[0],.39,{t:T,flip:p.flip,act:p.moving?'walk':undefined,m:T*13,amt:p.moving?1:0,pose:{mouth:'smile'}}));
      if(S.guuba)put(this.pals[1][1],()=>drawCat(c,'guuba',...this.pals[1],.39,{t:T,flip:p.flip,pose:{mouth:'smile'}}));
      put(p.y,()=>{
        const deep=n===18?this.sink:0;
        if(deep>.02){c.save();c.beginPath();c.rect(p.x-90,p.y-200,180,204);c.clip();}
        drawCat(c,'hero',p.x,p.y+deep*42,.53,{t:T,act:p.moving?'walk':'sit',flip:p.flip,m:T*13});
        if(n===32&&!this.job)this.glass(c,p.x+(p.flip?-6:6),p.y-90+this.heavy*8+Math.sin(T*5)*(1+this.heavy*2),.62,T);
        if(deep>.02){c.restore();for(const k of [1,.7]){disc(c,p.x,p.y+3,(26+deep*22)*k,(8+deep*7)*k,k===1?'#c98553':'#e2ab6d',0);}}
        if(n===18)for(let i=0;i<3;i++)if(S.moments>>i&1){const a=T*1.6+i*2.09;moment(c,p.x+Math.cos(a)*44,p.y-78+Math.sin(a)*12,.42,{t:T+i,calm:1});}
        const j=this.job;if(j?.k==='lamps')this.flame(c,p.x+(p.flip?-34:34),p.y-58,.3+j.level*.005,T);const held=j?j.items.length?'':{water:'🪣',buns:'🥟',soup:'🍲'}[j.k]:n===11?'🔔':'';if(held)text(c,held,p.x,p.y-116+Math.sin(T*6)*3,30);
      });
    }else put(p.y,()=>PhotoMode.group(c,p.x,p.y,.53,T));
    const [x,y]=this.target(),d=dist(x,y,p.x,p.y),search=n===3&&!this.job&&!this.lead||n===23&&!this.job&&!this.lead||this.job?.k==='radio';
    if(!posing&&!search){disc(c,x,y+8,52,24,'#ffe25a40',0);c.strokeStyle='#fff0a0';c.lineWidth=4;c.beginPath();c.ellipse(x,y+8,52,24,0,0,7);c.stroke();}
    L.sort((a,b)=>a[0]-b[0]);for(const q of L)q[1]();
    for(const f of this.fx){c.globalAlpha=Math.min(1,(1.3-f.t)*2);text(c,f.s,f.x,f.y-f.t*38,23,'#fff6c8');}c.globalAlpha=1;
    // Drifting grains, and the storm on its own beat.
    const zone=this.storming()&&p.x>DUNE_STORM[0]-260&&p.x<DUNE_STORM[1]+60,g=zone?this.gust():0,blow=g===2?900:zone?210:46,vw=x1-x0,vh=y1-y0;
    this.drift=(this.drift||0)+G.dt*blow;c.strokeStyle=zone?'#fff0c8':'#fff8df';c.lineCap='round';
    for(let i=0;i<(zone?90:34);i++){
      const X=x0+((i*271-this.drift*(1+i%4*.16)-x0)%vw+vw)%vw,Y=y0+((i*157+Math.sin(T+i)*16-y0)%vh+vh)%vh,l=g===2?90:zone?26:5;
      c.globalAlpha=zone?.6:.55;c.lineWidth=2+i%3;c.beginPath();c.moveTo(X,Y);c.lineTo(X+l,Y+l*.05);c.stroke();
    }
    const air=this.breath();
    if(air&&!posing){ // his breath, drawn as streams toward or away from the cave
      const [X,Y]=DUNE_CAVE;c.strokeStyle='#fff8df';for(let i=0;i<26;i++){const a=i*2.4,u=(T*(air===1?.55:1.25)+i*.37)%1,r=110+(air===1?1-u:u)*320,l=air===1?18:44;c.globalAlpha=.7*Math.sin(u*3.14);c.lineWidth=3;c.beginPath();c.moveTo(X+Math.cos(a)*r,Y+Math.sin(a)*r);c.lineTo(X+Math.cos(a)*(r+l),Y+Math.sin(a)*(r+l));c.stroke();}
    }
    c.globalAlpha=1;if(zone){c.fillStyle=['#d98f4f33','#c9703d55','#b4582f77'][g];c.fillRect(x0,y0,vw,vh);}
    if(duneEvening()){ // the first evening in 900 years: a red sky's light over everything, then the lamps
      const dawn=duneMorning();c.globalCompositeOperation='multiply';const g=c.createLinearGradient(x0,y0,x1,y1);g.addColorStop(0,dawn?'#fff0cc':night?'#7484cc':'#ffb07e');g.addColorStop(.5,dawn?'#ffdcc4':night?'#5a66b0':'#cf8a9c');g.addColorStop(1,dawn?'#f3cfd8':night?'#474f98':'#8f77b4');c.fillStyle=g;c.fillRect(x0,y0,vw,vh);
      c.globalCompositeOperation='lighter';
      if(!dawn)for(const [x,y,r,a] of [[2890,1070,120,.5],[3010,1070,120,.5],[2950,1090,230,.34],[3190,960,150,.42],[3030,1262,150,.5],[2700,1190,100,.25],[1754,1480,130,.4],[p.x,p.y-40,night?190:150,night?.3:.2],...(night?DUNE_FIRES.map(([x,y])=>[x,y-24,190,.62]):[]),...(n>21&&n<27?[[2960,300,90,.5]]:[]),...(this.job?.k==='lamps'?this.job.items.filter(q=>q.off).map(q=>[q.x,q.y-70,130,.6]):[])]){
        if(!vis(x,y+r,r,r*2))continue;const q=a+Math.sin(T*5+x)*.03,h=c.createRadialGradient(x,y,2,x,y,r);h.addColorStop(0,`rgba(255,196,96,${q})`);h.addColorStop(1,'rgba(255,150,60,0)');c.fillStyle=h;c.fillRect(x-r,y-r,r*2,r*2);}
      if(night)for(let i=0;i<46;i++){const X=x0+((i*311-x0)%vw+vw)%vw,Y=y0+((i*197-y0)%vh+vh)%vh;c.globalAlpha=.25+.6*Math.max(0,Math.sin(T*1.6+i*2.3));disc(c,X,Y,1.7,1.7,'#dfe8ff',0);}c.globalAlpha=1; // starlight caught in the sand
      c.globalCompositeOperation='source-over';
    }
    c.restore();
    if(posing)return;
    const edge=c.createRadialGradient(W/2,H*.5,Math.min(W,H)*.35,W/2,H*.5,Math.max(W,H)*.72);edge.addColorStop(0,duneNight()?'#20245a00':'#ff9a3c00');edge.addColorStop(1,duneNight()?S.warm<25?'#9fdcffaa':'#171a4a88':S.water<25?'#d8402f77':'#e0702c44');c.fillStyle=edge;c.fillRect(0,0,W,H);
    if($('layer').children.length)return;
    const top=H*.55-142*z;
    if(zone)text(c,this.sheltered()&&g?t('🪨 Хамгаалагдлаа','🪨 Sheltered'):[t('🟢 Гүй →','🟢 Run →'),t('🟡 Нуугд!','🟡 Take cover!'),t('🔴 Салхи!','🔴 Gust!')][g],W/2,top,22,['#d9ffc0','#ffe07c','#ff9c84'][g]);
    else if(this.job?.k==='radio'){const q=this.job.level;text(c,'📶 '+'▮'.repeat(Math.ceil(q/20))+'▯'.repeat(5-Math.ceil(q/20))+(q>=88?t(' Бүү хөдөл!',' Hold still!'):''),W/2,top,24,q>87?'#d9ffc0':q>60?'#ffe07c':'#ffc0a0');}
    else if(n===18&&this.inField()){
      const u=this.sink,calm=this.mo.some((q,i)=>!(S.moments>>i&1)&&q.near);
      rr(c,W/2-64,top-7,128,14,7,'#1d1236cc',0);if(u>.02)rr(c,W/2-61,top-4,Math.max(8,122*u),8,4,u>.7?'#ff5b4a':u>.4?'#ffc93c':'#7fd6a4',0);
      text(c,u>.6?t('🔴 Зогс!','🔴 Stop!'):calm?t('✨ Бүү хөдөл. Ирж байна…','✨ Keep still. It is coming…'):t('👣 Богино алх','👣 A few steps at a time'),W/2,top-24,19,u>.6?'#ff9c84':'#fff6c8');
    }
    else if(n===23&&!this.job&&!this.lead)text(c,t('🧵 Эмээгийн оёдол: ✕✕ ―','🧵 Grandma’s stitch: ✕✕ ―'),W/2,top,19,'#fff6c8');
    else if(n===32&&!this.job)text(c,this.help>0?t('🐾 Гурвуулаа өргөж байна','🐾 Lifting it together'):this.heavy>.8?t('⏳ Маш хүнд… тусламж гуй','⏳ So heavy… ask for help'):this.heavy>.35?t('⏳ Хүндэрч байна','⏳ Getting heavier'):t('⏳ «Маргааш уулзъя…»','⏳ “See you tomorrow…”'),W/2,H*.55-190*z,18,this.heavy>.8&&!(this.help>0)?'#ffb08a':'#fff6c8');
    else if(duneNight()&&(this.cosy?S.warm<99:S.warm<40))text(c,this.cosy?t('🔥 Дулаацаж байна','🔥 Warming up'):t('🥶 Гал хайгаарай','🥶 Look for a fire'),W/2,top,18,this.cosy?'#ffe07c':'#cfeaff');
    else if(air)text(c,air===1?t('🟢 Амьсгал татлаа. Яв!','🟢 Breathing in. Walk!'):t('🔴 Амьсгал гаргалаа. Зогс!','🔴 Breathing out. Stop!'),W/2,top,21,air===1?'#d9ffc0':'#ff9c84');
    else if(search&&n===3){
      const u=(T-(this.ring||0))*1.5,q=this.warmth||0;
      if(u<1){c.globalAlpha=1-u;c.strokeStyle=q>.75?'#ff5b4a':q>.45?'#ffc93c':'#8fd8ff';c.lineWidth=6;c.beginPath();c.ellipse(W/2,H*.55,(50+u*90)*z,(24+u*44)*z,0,0,7);c.stroke();c.globalAlpha=1;}
      text(c,'🔔 '+(q>.86?t('Энд байна!','Right here!'):q>.7?t('Халуун','Hot'):q>.45?t('Дулаан','Warm'):t('Хүйтэн','Cold')),W/2,top,21,q>.7?'#ffb08a':'#fff6c8');
    }else if(this.shaded&&S.water<60)text(c,t('🌴 Сүүдэр','🌴 Shade'),W/2,top,17,'#d9f7ff');
    if(!search&&d>84){
      const a=Math.atan2(y-p.y,x-p.x),r=Math.min(d*z,W*.34,H*.23,147),X=W/2+Math.cos(a)*r,Y=H*.55+Math.sin(a)*r;
      c.save();c.translate(X,Y);c.rotate(a);blob(c,'M18 0 L-12 -13 L-6 0 L-12 13Z','#ffd358',4);c.restore();text(c,Math.ceil(d/10)+' м',X,Y+29,15);
    }
    drawJoy();
  }
};

const DUNE_THIRTEEN=[3060,1490];
const DUNE_GATE=[1612,1272];
function duneGate(c,x,y,T){
  c.save();c.translate(x,y);disc(c,0,2,52,12,'#1a173366',0);
  if(!window.Oasis?.draw(c,'gate')){blob(c,'M-34 0 L-34 -14 L-8 -58 L-34 -102 L-34 -116 L34 -116 L34 -102 L8 -58 L34 -14 L34 0Z','#ffe3a8',5);blob(c,'M-28 -14 L0 -44 L28 -14Z','#e0a050',0);for(const q of [-8,-110])rr(c,-42,q-6,84,14,5,'#b8602f',4);}
  for(let i=0;i<5;i++){const u=(T*.5+i/5)%1;disc(c,Math.sin(i*9)*2,-58+u*36,2,2.6,'#ffd873',0);}
  text(c,t('Цагийн цөл','Desert of Time'),6,-160,21,'#ffe9b8');c.restore();
}

// Painted versions, used while the models load and whenever 3D is unavailable.
const dunePaint={
  rock(c){blob(c,'M-62 4 Q-72 -40 -40 -62 Q-18 -96 16 -84 Q50 -78 58 -40 Q72 -14 60 4Z','#c07a58',5);blob(c,'M-38 -58 Q-16 -88 14 -78 Q2 -60 -38 -58Z','#e8ab7e',0);line(c,[[8,-76],[18,-46],[8,-20]],3,'#7e4436');},
  arch(c){blob(c,'M-112 4 Q-126 -96 -58 -142 Q6 -176 72 -138 Q128 -96 112 4 L58 4 Q66 -66 24 -88 Q-22 -102 -46 -66 Q-58 -36 -50 4Z','#c67f57',6);line(c,[[-96,-60],[-66,-64]],4,'#8a4a38');line(c,[[76,-70],[106,-66]],4,'#8a4a38');line(c,[[-30,-136],[30,-142]],6,'#efb585');},
  boot(c){blob(c,'M-92 6 Q-104 -52 -56 -58 Q-22 -60 -8 -92 L-14 -172 Q28 -188 72 -172 L78 6Z','#a9553c',6);blob(c,'M-20 -166 Q28 -186 78 -166 L78 -144 Q28 -162 -18 -144Z','#e8c79c',5);for(let i=0;i<4;i++)line(c,[[-4,-70-i*20],[30,-76-i*20]],4,'#ffe2b0');blob(c,'M-108 8 Q-60 -16 0 -4 Q60 -20 98 8Z','#f0c284',0);},
  palm(c){blob(c,'M-12 2 Q0 -80 14 -146 L28 -142 Q18 -70 14 2Z','#9c6238',5);for(const [x,y,r] of [[-60,-120,-.4],[-46,-172,.3],[14,-196,.9],[74,-172,1.6],[88,-118,2.2]]){c.save();c.translate(20,-146);blob(c,`M0 0 Q${(x-20)*.5} ${(y+146)*.5-34} ${x-20} ${y+146} Q${(x-20)*.5} ${(y+146)*.5-4} 0 0Z`,'#5f9a56',4);c.restore();}for(const x of [8,20,32])disc(c,x,-134,7,8,'#c8582f',3);},
  saxaul(c){for(const q of [[[0,2],[-6,-40],[-40,-82],[-62,-90]],[[0,2],[-4,-46],[4,-104],[-14,-128]],[[0,2],[4,-38],[40,-70],[58,-104]]]){line(c,q,15,OUT);line(c,q,8,'#a58468');}for(const [x,y,r] of [[-60,-96,26],[-26,-122,27],[14,-128,26],[52,-108,26],[0,-96,24]])disc(c,x,y,r,r*.66,'#8faa68',4);},
  cactus(c){for(const q of [[[0,2],[0,-84]],[[0,-34],[-30,-38],[-30,-62]],[[0,-46],[28,-50],[28,-74]]]){line(c,q,30,OUT);line(c,q,20,'#5f9f68');}disc(c,0,-98,8,7,'#ff7f9d',3);},
  clock(c){c.save();c.rotate(-.22);disc(c,0,-34,66,60,'#8a5a3c',6);disc(c,0,-34,53,48,'#f6e3b8',4);for(let i=0;i<12;i++){const a=i/12*6.283;disc(c,Math.cos(a)*43,-34+Math.sin(a)*38,2.6,2.6,OUT,0);}line(c,[[0,-34],[0,-70]],5,OUT);line(c,[[0,-34],[26,-34]],6,OUT);c.restore();blob(c,'M-86 12 Q-40 -20 6 -6 Q52 -22 84 12Z','#f0c284',0);},
  sundial(c){blob(c,'M-34 4 L-24 -40 L24 -40 L34 4Z','#b98263',5);disc(c,0,-46,58,26,'#f2d39c',5);disc(c,0,-46,44,18,'#ffe9bd',2);blob(c,'M-8 -46 L22 -88 L16 -44Z','#d9803f',4);line(c,[[8,-45],[42,-42]],5,'#6a3a52');},
  wellOld(c){blob(c,'M-52 4 L-48 -34 Q0 -46 46 -26 L54 4Z','#a78a80',5);disc(c,0,-32,44,14,'#4a3038',4);line(c,[[-40,-30],[-52,-104]],9,'#8a5a3a');line(c,[[40,0],[92,-18]],9,'#8a5a3a');},
  well(c){blob(c,'M-54 4 L-50 -36 L50 -36 L54 4Z','#c3a596',5);disc(c,0,-36,49,16,'#3f9fc0',5);for(const x of [-42,42])line(c,[[x,-34],[x,-116]],9,'#a5683c');blob(c,'M-66 -108 L0 -152 L66 -108Z','#d8524a',5);line(c,[[0,-112],[0,-66]],3,'#f3e0b8');blob(c,'M-13 -68 L13 -68 L10 -46 L-10 -46Z','#c98a4a',4);},
  tentOld(c){line(c,[[-60,2],[8,-110]],9,'#8a5a3a');line(c,[[60,2],[20,-60]],9,'#8a5a3a');blob(c,'M-96 6 Q-50 -52 -8 -46 Q38 -30 84 6Z','#b77a62',5);},
  tent(c){blob(c,'M-108 4 L0 -146 L108 4Z','#e0604e',6);blob(c,'M-70 4 L0 -146 L-28 4Z','#fff0d0',0);blob(c,'M28 4 L0 -146 L70 4Z','#fff0d0',0);blob(c,'M-26 4 Q0 -110 26 4Z','#5a2f42',4);line(c,[[0,-146],[0,-172]],5,'#8a5a3a');blob(c,'M2 -172 L32 -164 L2 -154Z','#ffc93c',3);},
  innOld(c){blob(c,'M-116 4 L-108 -108 Q-60 -150 -8 -128 L20 -112 L96 -126 L112 4Z','#c98d62',6);rr(c,-26,-74,48,78,8,'#7a4a34',5);line(c,[[-28,-66],[24,-20]],8,'#a5683c');rr(c,-84,-82,34,32,4,'#4a3038',4);rr(c,52,-82,34,32,4,'#4a3038',4);line(c,[[64,-40],[82,-12]],3,'#8a4a38');},
  inn(c){rr(c,54,-196,28,74,5,'#a8684c',5);blob(c,'M-116 4 L-108 -112 Q-104 -156 0 -168 Q104 -156 108 -112 L116 4Z','#eab67c',6);rr(c,-26,-74,48,78,18,'#8a4f34',5);for(const x of [-84,50]){rr(c,x,-86,36,36,10,'#ffdc87',4);line(c,[[x+18,-86],[x+18,-50]],3,'#7a4a34');}for(let i=0;i<8;i++)blob(c,`M${-112+i*28} -112 L${-84+i*28} -112 L${-86+i*28} -90 Q${-98+i*28} -80 ${-110+i*28} -90Z`,i%2?'#fff0d0':'#e0604e',3);},
  board(c){for(const x of [-30,30])line(c,[[x,4],[x,-84]],9,'#8a5a3a');rr(c,-48,-96,96,60,6,'#b8783f',5);for(const [x,y,q] of [[-36,-86,'#fff3cf'],[-6,-88,'#ffd98a'],[20,-84,'#d9f0ff']])rr(c,x,y,24,32,2,q,2.5);},
  table(c){for(const x of [-52,52])line(c,[[x,4],[x,-28]],9,'#7a4a34');blob(c,'M-78 -30 L-60 -52 L60 -52 L78 -30Z','#c98a4a',5);for(let i=0;i<4;i++)disc(c,-42+i*28,-42,9,5,'#fff6e4',2.5);},
  cave(c){blob(c,'M-128 6 Q-140 -84 -70 -116 Q-10 -156 62 -122 Q134 -92 126 6Z','#b26c50',6);blob(c,'M-48 6 Q-52 -74 4 -78 Q58 -72 54 6Z','#3a2030',5);line(c,[[-104,-52],[-76,-60]],4,'#83443a');},
  bell(c){blob(c,'M-28 -8 Q-24 -58 0 -60 Q24 -58 28 -8Z','#ffc93c',5);disc(c,0,-6,9,7,'#b8782a',3);disc(c,0,-64,6,6,'#ffc93c',4);},
  gear(c){for(let i=0;i<8;i++){const a=i*.785;disc(c,Math.cos(a)*21,-24+Math.sin(a)*21,7,7,'#d9a13c',3);}disc(c,0,-24,21,21,'#ffc93c',4);disc(c,0,-24,8,8,'#8a5a3c',3);},
  weed(c){disc(c,0,-22,23,22,'#c79a5c',4);for(let i=0;i<6;i++){c.save();c.translate(0,-22);c.rotate(i*.52);c.strokeStyle='#7e5434';c.lineWidth=2.5;c.beginPath();c.ellipse(0,0,21,8,0,0,7);c.stroke();c.restore();}},
  scorpion(c){disc(c,0,-13,20,11,'#a8443a',4);line(c,[[-18,-14],[-34,-26],[-30,-46],[-16,-50]],7,'#a8443a');disc(c,-14,-50,5,5,'#ffc93c',3);for(const y of [-20,-6]){line(c,[[16,-12],[32,y]],5,'#a8443a');disc(c,36,y,8,6,'#c9584a',3);}disc(c,13,-17,2.4,2.4,'#fff',0);},
  tower(c){blob(c,'M-62 4 L-50 -196 L50 -196 L62 4Z','#c39a7a',6);blob(c,'M-70 -188 L0 -280 L70 -188Z','#a8443a',6);disc(c,0,-142,42,42,'#8a5a3c',5);disc(c,0,-142,34,34,'#f6e3b8',3);line(c,[[0,-142],[0,-168]],2,OUT);line(c,[[0,-142],[18,-142]],2,OUT);blob(c,'M-22 4 L-22 -48 Q0 -74 22 -48 L22 4Z','#5a2f42',5);blob(c,'M-104 10 Q-50 -16 0 0 Q54 -16 104 10Z','#f0c284',0);},
  fire(c){for(const q of [-1,1])line(c,[[q*24,2],[-q*20,-12]],8,'#8a5a3a');for(let i=0;i<7;i++)disc(c,-30+i*10,5-Math.sin(i*.52)*-4,8,6,'#a8877a',3);},
  lantern(c){line(c,[[0,2],[0,-52]],6,'#8a5a3a');rr(c,-13,-84,26,34,6,'#ffe9b8',4);rr(c,-17,-90,34,9,4,'#c2402f',4);rr(c,-17,-54,34,8,4,'#c2402f',4);},
  hill(c){blob(c,'M-190 8 Q-110 -14 -62 -42 Q-8 -66 44 -42 Q110 -10 196 8 Q0 26 -190 8Z','#eab67c',5);c.strokeStyle='#b9784e';c.lineWidth=3;c.beginPath();c.moveTo(-6,-52);c.quadraticCurveTo(30,-24,-20,6);c.stroke();},
  onion(c){for(const x of [-14,2,15])line(c,[[0,-22],[x*.5,-42],[x,-58]],4,'#6fae58');blob(c,'M0 -34 Q-20 -22 -17 -6 Q0 6 17 -6 Q20 -22 0 -34Z','#e8d2dc',4);line(c,[[-6,-22],[-8,-8]],1,'#b878a0');blob(c,'M-28 4 Q0 -10 28 4Z','#f0c284',0);},
  salt(c){for(const [x,w,h] of [[-16,9,30],[16,10,34],[0,12,50]])blob(c,`M${x-w} 0 L${x-w*.7} ${-h*.7} L${x} ${-h} L${x+w*.7} ${-h*.7} L${x+w} 0Z`,x?'#f6e9f2':'#ffffff',4);blob(c,'M-34 4 Q0 -8 34 4Z','#fff3df',0);},
  herb(c){for(const [x,h] of [[-20,34],[-9,46],[3,52],[14,42],[24,32]]){line(c,[[0,0],[x*.7,-h*.6],[x,-h]],3,'#5d8f5a');disc(c,x*.6-6,-h*.5,6,3,'#8fc07a',2);disc(c,x*.8+5,-h*.72,6,3,'#74ac6a',2);disc(c,x,-h-2,4,4,'#c79bff',2);}},
  glass(c){blob(c,'M-24 -8 Q-26 -30 -4 -46 Q-26 -62 -24 -86 L24 -86 Q26 -62 4 -46 Q26 -30 24 -8Z','#dff4ffcc',4);blob(c,'M-20 -9 Q-14 -24 0 -26 Q14 -24 20 -9Z','#ffb84a',0);for(const y of [-92,-8])rr(c,-32,y-4,64,11,5,'#ffc93c',4);for(const x of [-28,28])line(c,[[x,-84],[x,-10]],3,'#b8602f');},
  ovoo(c){for(const [x,y,w,q] of [[-40,-8,26,'#a48a90'],[2,-8,30,'#b79c98'],[42,-8,24,'#94808c'],[-22,-32,25,'#c0a59c'],[22,-32,25,'#a48a90'],[0,-54,23,'#b79c98']])disc(c,x,y,w,16,q,4);line(c,[[0,-64],[0,-146]],6,'#8a5a3a');for(const [y,q] of [[-140,'#4f9fe0'],[-124,'#fff6e4'],[-108,'#4f9fe0']])blob(c,`M0 ${y} Q30 ${y-12} 56 ${y+8} Q34 ${y+4} 40 ${y+20} Q18 ${y+4} 0 ${y+12}Z`,q,3);},
  sprout(c){line(c,[[0,2],[0,-20]],4,'#4f8a48');blob(c,'M0 -16 Q-20 -32 -22 -12 Q-10 -8 0 -16Z','#74b45c',3);blob(c,'M0 -20 Q18 -40 24 -18 Q10 -10 0 -20Z','#74b45c',3);}
};
