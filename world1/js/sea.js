// World 4/6: Мөсөн далай, the Frozen Sea. This file: the map, sliding, the jobs, and chapters 1 and 2. Chapters 3 to 9 are in deep.js.
// S.sea: checkpoint 0-26. S.rings: landing circles done. S.pearl: ice pearls. S.beads: pearls found in the ice (bits). S.grips: claw grips level. S.mail: ice armor level.
const SEA_W=3200, SEA_H=1700, SEA_END=26;
const seaStops=[
  [0,0,'Цагираг дотор зогс','Stop inside the ring'],
  [1990,880,'Дуулдаг мөсийг гатал','Cross the singing ice'],
  [1990,880,'Галын дэргэд дулаац','Warm up by the fire'],
  [0,0,'Мөсөн доорх сүүдрийг дага','Follow the shadow under the ice'],
  [2640,400,'Далайн хавтай ярь','Talk to the seal'],
  [2560,1180,'Живсэн завийг үз','Look at the sunken boat'],
  [2560,1180,'Завийг мөснөөс татаж гарга','Pull the boat out of the ice'],
  [2560,1180,'Завины зуухыг угсар','Fit the boat’s stove'],
  [2560,1180,'Дарвуулыг нөх','Patch the sail'],
  [2560,1180,'Мухлагаа нээ','Open the bun shop'],
  [1450,1300,'Гээсэн юмсын захыг ол','Find the market of lost things'],
  [1450,800,'Гээсэн юмсыг нууцаар ав','Sneak the lost things out'],
  [0,0,'Гээсэн юмсыг эзэнд нь өг','Return the lost things'],
  [1450,1300,'Үнэгний ахлагчтай ярь','Talk to the fox chief'],
  [2130,1130,'Их гулгалтын эхлэл рүү оч','Go to the start of the great slide'],
  [2560,1180,'Завин дээрх галд цугла','Gather by the fire at the boat'],
  [500,960,'Хартай загасанд яв','Go fishing with Har'],
  [2560,1180,'Харыг завь руу хүргэ','Get Har to the boat'],
  [0,0,'Шуурганд ганц загас ол','Find one fish in the storm'],
  [2560,1180,'Харын дэргэд хоно','Stay with Har through the night'],
  [2640,400,'Хавтай мөсөн доогуур шумба','Dive under the ice with the seal'],
  [1450,390,'Од сэлмийг суга','Pull out the Star Sword'],
  [1450,390,'Мөсөн дээрх бичгийг унш','Read the writing in the ice'],
  [1450,390,'Соёот ноёнтой тулалд','Face the Tusk Lord'],
  [1450,390,'Соёот ноёныг авар','Save the Tusk Lord'],
  [2560,1180,'Завь руу буц','Go back to the boat'],
  [2360,1310,'Самбараас ажил сонго','Pick a job from the board']
];
const SEA_RINGS=[[500,1330],[860,1490],[700,1020]], SEA_SWIM=[[2150,760],[2290,560],[2480,640],[2640,400]];
const SEA_FIRES=[[840,1230],[1990,880],[2790,1290]], SEA_BOARD=[2360,1310], SEA_BOAT=[2560,1180], SEA_HOLE=[2640,400], SEA_LIGHT=[430,420], SEA_IGLOO=[2960,600];
const SEA_HOLES=[[2200,1220],[2420,1500],[2840,1500],[2980,1010],[2360,860]];
const SEA_BEADS=[[250,900],[1010,300],[1440,190],[1900,1540],[2130,300],[3080,1330]];
const SEA_COST={6:6,7:10,8:14}, SEA_STRAIT=[1040,1860];
// kind, x, y. SEA_SOLID gives the radius of what you bump into.
const SEA_SOLID={berg:66,spike:32,cube:36,snowman:26,barrel:22,arch:0,anchor:30};
const seaProps=[
  ['berg',330,1130],['berg',980,770],['berg',2060,1360],['berg',2820,790],['berg',1950,470],['berg',3090,1560],['berg',640,640],['berg',1180,60],
  ['spike',560,1560],['spike',960,1290],['spike',2300,1040],['spike',2760,560],['spike',3060,880],['spike',220,660],['spike',1950,1180],['spike',2480,240],
  ['cube',400,1510],['cube',930,1100],['cube',2210,1560],['cube',2880,1160],['cube',2420,440],['cube',820,360],['snowman',2210,860],['snowman',250,1300],
  ['barrel',2880,1380],['barrel',2916,1402],['anchor',2310,1190],['arch',2130,1100],['arch',700,860]
];
const seaSnow=[[180,1430,220,110],[840,1240,150,80],[1990,890,170,92],[2560,1250,390,185],[2960,630,210,105],[430,450,160,84],[2640,430,120,58]];
const seaOwners=[[2230,1420,'🧤',0],[2990,1000,'🔑',1],[2140,560,'🎩',2]];
const onSnow=(x,y)=>S.sea>9&&((x-1450)/330)**2+((y-1000)/290)**2<1||seaSnow.some(([a,b,w,h])=>((x-a)/w)**2+((y-b)/h)**2<1);
const nearSeaFire=(x,y)=>SEA_FIRES.some(([a,b])=>dist(x,y,a,b)<120)||S.sea>7&&dist(x,y,...SEA_BOAT)<130;
const seaUnlocked=()=>S.step===ST.END&&!!S.groveReward&&desertDone();
const seaDone=()=>S.sea>=SEA_END;
function enterSea(){
  if(!seaUnlocked()||scene===Sea)return;
  S.inForest=S.inDesert=0;S.inSea=1;go(Sea);Save.now(1);
}
const seaButton=()=>btn('🧊 '+t(S.sea?'Мөсөн далай руу буцах':'Мөсөн далайд орох',S.sea?'Return to the Frozen Sea':'Enter the Frozen Sea'),'go',enterSea);
const seaSay=(who,mn,en,pose)=>[who,mn,en,pose];

const seaJobs={
  fish:{from:5,pay:3,time:46,icon:'🎣',mn:'Мөсний загас',en:'Ice fishing',info:['Нүх хөлдөхөөс өмнө очоод ХӨДӨЛГӨӨНГҮЙ зогс. 3 загас.','Reach a hole before it freezes, then stand STILL. 3 fish.']},
  lost:{from:6,pay:4,time:60,icon:'🧤',mn:'Гээсэн юмыг буцаа',en:'Return a lost thing',info:['Мөсөн дээрх юмыг авч, хайж байгаа эзэнд нь өг','Pick it up from the ice and give it to whoever misses it']},
  sled:{from:7,pay:5,icon:'🛷',mn:'Бууз чаргаар хүргэ',en:'Deliver buns by sled',info:['Гэрэлт цамхагт халуунаар нь хүргэ. Мөс, гулгаж яваа пингвинээс зайл!','Reach the lighthouse while they are hot. Steer clear of ice and sliding penguins!']},
  chicks:{from:8,pay:5,time:75,icon:'🐧',mn:'Дэгдээхэйг гэрт нь хүргэ',en:'Lead the chicks home',info:['3 дэгдээхэйг цуглуулж мөсөн гэрт хүргэ. Хэт хурдлахад хоцорно.','Gather 3 chicks and lead them to the igloo. Go too fast and they fall behind.']},
  dig:{from:12,pay:4,icon:'⛏️',mn:'Хөлдсөн эрдэнэс ух',en:'Dig out frozen treasure',info:['Сум НОГООН дээр байхад цохи. 2 удаа алдвал хагарна.','Strike while the marker is on GREEN. Two misses and it cracks.']},
  lamps:{from:15,pay:5,time:58,icon:'🔦',mn:'Мөсөн дэнлүү асаа',en:'Light the ice lanterns',info:['5 дэнлүүг асаа. Салхи хуучныг нь унтраахаас өмнө амжаарай.','Light 5 lanterns before the wind blows the first ones out.']},
  race:{from:15,pay:0,icon:'🏁',mn:'Их гулгалт',en:'The great slide',info:['Дахин уралд: 1-р байр 7 🫧, 2-р 5, 3-р 4, 4-р 3','Race again: 1st 7 🫧, 2nd 5, 3rd 4, 4th 3']}
};

const Sea={
  hud:true,
  enter(){
    for(const k of ['sea','rings','pearl','beads','grips','mail','loot','gave','cold','hole','tuskTry','star'])S[k]=S[k]||0;
    const n=S.sea,spot=n<1?[180,1430]:n===1?[860,1200]:n<4?[1990,960]:n===4?[2600,480]:n===11||n===13?[1450,1380]:n===17?[560,1040]:n===21&&this.fromDive||n>21&&n<25?[1450,460]:[2470,1330];
    this.p={x:spot[0],y:spot[1],moving:false};this.v=[0,0];this.pals=[[spot[0]-80,spot[1]+8],[spot[0]+80,spot[1]+8]];
    this.job=this.mini=null;this.fx=[];this.trail=[];this.tick=this.still=this.wet=this.tune=0;this.warned=false;this.safe=[...spot];
    this.swim={i:0,x:2040,y:830};
    this.gliders=Array.from({length:5},(_,i)=>({x:500+i*520,y:640+i*337%760,v:(i%2?1:-1)*(120+i*23),r:i}));
    this.makeThin();S.warm=Math.max(S.warm,60);this.refresh();$('menu').style.display='';
    if(!n&&!S.seaSeen){
      S.seaSeen=1;Card.show(t('4/6 · 1-р бүлэг','4/6 · Chapter 1'),t('Дуулдаг мөс','The ice that sings'),t('Мөсөн далай','The Frozen Sea'));
      this.wait=setTimeout(()=>scene===this&&!S.sea&&!$('layer').children.length&&this.arrive(),3000);
    }
    if(n===5)this.chapter2();if(n>9)this.deepEnter();
  },
  exit(){clearTimeout(this.wait);},
  chapter2(){
    if(S.seaSeen>1)return;S.seaSeen=2;
    Card.show(t('4/6 · 2-р бүлэг','4/6 · Chapter 2'),t('Хулгайгаа больсон хав','The seal who stopped stealing'),t('Гээсэн бүхэн энд ирдэг','Everything lost ends up here'));
  },
  arrive(){talk([
    seaSay('hero','Далай… бүхэлдээ хөлдчихөж!','The sea… the whole sea is frozen!',{mouth:'open'}),
    seaSay('har','Би нэг удаа далайг идэж үзсэн. Давстай.','I tried eating the sea once. Salty.',{mouth:'flat',lid:.3}),
    seaSay('guuba','Од сэлэм энэ мөсөн доор бий. Гэхдээ эхлээд нэг чухал юм сурах хэрэгтэй. Яаж зогсохыг.','The Star Sword lies under this ice. But first there is one important thing to learn. How to stop.',{mouth:'smile'}),
    seaSay('hero','Зогсоо л биз дээ. Амархан шүү де-е-е-е…','You just stop. How hard can it be-e-e-e…',{mouth:'open'}),
    seaSay('har','Сарвуу нь түүнийг сонсохоо больсон.','His paws have stopped listening to him.',{mouth:'smirk',lid:.3})
  ],()=>toast(this.hint()));},

  // One gap in every column, never far from the last one.
  makeThin(){
    this.thin=[];let gap=4+Math.random()*7|0;
    for(let k=0;k<5;k++){
      gap=clamp(gap+(Math.random()*7|0)-3,2,13);
      for(let j=0;j<17;j++)if(j!==gap)this.thin.push({x:SEA_STRAIT[0]+k*190,y:70+j*100,a:j+k*3,hurt:0});
      (this.gaps??=[])[k]=[SEA_STRAIT[0]+k*190,70+gap*100];
    }
  },
  cost(){return SEA_COST[S.sea]||0;},
  target(){
    const j=this.job,p=this.p;
    if(j){
      const m=seaJobs[j.k],first=a=>a.sort((a,b)=>dist(a.x,a.y,p.x,p.y)-dist(b.x,b.y,p.x,p.y))[0];
      if(j.k==='sled')return [SEA_LIGHT[0],SEA_LIGHT[1]+20,'Гэрэлт цамхагт хүргэ','Deliver to the lighthouse'];
      if(j.k==='lost')return j.held?[...seaOwners[j.who],'Эзнийг нь ол','Find the owner']:[j.items[0].x,j.items[0].y,'Гээсэн юмыг ав','Pick up the lost thing'];
      if(j.k==='chicks'){const q=first(j.items.filter(q=>!q.got));return q?[q.x,q.y,'Дэгдээхэйг цуглуул','Gather the chicks']:[SEA_IGLOO[0],SEA_IGLOO[1]+50,'Мөсөн гэрт хүргэ','Lead them to the igloo'];}
      const q=first(j.items.filter(q=>!q.off&&!(q.lit>0)));return [q?.x??p.x,q?.y??p.y,m.mn,m.en];
    }
    if(S.sea===0)return [...SEA_RINGS[Math.min(2,S.rings)],seaStops[0][2],seaStops[0][3]];
    if(S.sea>9&&S.sea<SEA_END)return this.deepTarget();
    if(S.sea===3)return [this.swim.x,this.swim.y,seaStops[3][2],seaStops[3][3]];
    if(this.cost()&&S.pearl<this.cost())return [...SEA_BOARD,'Самбараас ажил сонгож 🫧 цуглуул','Earn 🫧 from the job board'];
    return seaStops[S.sea];
  },
  goal(){
    const j=this.job,q=this.target(),need=this.cost();
    if(j){const m=seaJobs[j.k];return m.icon+' '+t(m.mn,m.en)+' · '+(j.k==='sled'?'♨️'+Math.ceil(j.level)+'%':(j.need?j.n+'/'+j.need+' · ':'')+Math.ceil(j.time)+t('с','s'));}
    return '🧊 '+t(q[2],q[3])+(S.sea===0?` · ${S.rings}/3`:S.sea>9?this.deepCount():'')+(need?` · 🫧${Math.min(S.pearl,need)}/${need}`:'');
  },
  refresh(){const g=this.goal();if($('goal').textContent!==g)$('goal').textContent=g;setAct(null);hud();},
  pop(s,x,y){this.fx.push({s,x,y,t:0});},
  pay(n){S.pearl+=n;Snd.good();this.pop('+'+n+' 🫧',this.p.x,this.p.y-105);Save.now(1);},
  advance(){S.sea++;Save.now(1);this.refresh();toast($('goal').textContent);},
  leave(){if(harHurt())return toast(t('Би Харыг ингэж орхихгүй.','I will not leave Har like this.'));S.inSea=0;S.warm=Math.max(S.warm,45);go(World);Save.now(1);},
  panel(title,info){const s=sheet(title,()=>layer());s.classList.add('tall','groveTrial');s.append(el('p','lead',info));layer(s);return s;},
  stage(h=300){const v=el('canvas','cabinView');v.id='duneDen';v.width=560;v.height=h;return v;},
  hint(){
    if(this.job)return t(...seaJobs[this.job.k].info);
    if(S.sea>5&&S.sea<9)return t('Ажил хийгээд 🫧 цуглуул. Мөсөн дунд нуугдсан сувд ч бий.','Do jobs to earn 🫧. There are pearls hidden in the ice, too.');
    return t(...[
      ['Чиглүүлэхээ ЭРТ боль: муур чинь гулгаж байгаад зогсоно. Эсрэг тийш нь чиглүүлбэл хурдан зогсоно.','Let go EARLY: you keep sliding. Steer the other way to stop faster.'],
      ['Хагарал ойртоход мөс чанга дуулна. Хагаралгүй завсраар нь гулга.','The ice sings louder near a crack. Slide through the gaps.'],
      ['Норсон бол гал л аварна.','When you are wet, only a fire helps.'],
      ['Сүүдэр чамайг хүлээнэ. Ойртоход цааш сэлнэ.','The shadow waits for you, then swims on.'],
      ['Мөсөн нүхнээс нэг хамар цухуйж байна.','A nose is poking out of the hole in the ice.'],
      ['Завь өмнө зүгт, цасан дээр хазайж хэвтэнэ.','The boat lies tilted in the snow to the south.'],[],[],[],
      ['Бүгд завин дээр хүлээж байна.','Everyone is waiting on the boat.'],
      ...seaHints
    ][Math.min(S.sea,SEA_END)]);
  },
  route(){
    const s=this.panel(t('Мөсөн далай · 4/6','The Frozen Sea · 4/6'),'🔴 '+t('Чи','You')+' · 🟡 '+t('Дараагийн цэг','Next stop')+' · 🔥 '+t('Гал','Fire')+'\n'+this.goal()+'\n'+this.hint());
    const map=el('canvas','groveMap duneMap');map.width=720;map.height=383;map.style.background='#a9d8ec';const c=map.getContext('2d');c.scale(720/SEA_W,383/SEA_H);
    for(const [x,y,w,h] of seaSnow)disc(c,x,y,w,h,'#ffffffaa',0);
    for(const [k,x,y] of seaProps)if(SEA_SOLID[k]>30)disc(c,x,y,SEA_SOLID[k]*.8,SEA_SOLID[k]*.6,'#5f9dc4aa',0);
    if(S.sea<2)rr(c,SEA_STRAIT[0]-60,30,SEA_STRAIT[1]-SEA_STRAIT[0]+60,SEA_H-60,50,'#3f7fae44',8);
    for(const [x,y] of SEA_FIRES)text(c,'🔥',x,y,90);if(S.sea>3)text(c,'🦭',...SEA_HOLE,110);if(S.sea>9)text(c,'🦊',1450,1000,120);if(S.sea>20)text(c,'⭐',1450,330,110);text(c,'🐧',...SEA_IGLOO,110);text(c,'🗼',...SEA_LIGHT,110);text(c,'⛵',...SEA_BOAT,130);
    const [x,y]=this.target();c.strokeStyle='#ffc93c';c.lineWidth=22;c.beginPath();c.arc(x,y,95,0,7);c.stroke();disc(c,this.p.x,this.p.y,44,44,'#ff6d63',10);
    s.append(map,btn(t('Үргэлжлүүлэх','Continue'),'go',()=>layer()));
    if(S.sea>4&&S.sea!==17)s.append(btn('⛵ '+t('Завь руу буцах','Return to the boat'),'alt',()=>{this.job=null;this.p.x=2470;this.p.y=1330;this.v=[0,0];layer();this.refresh();}));
    s.append(btn(t('Хот руу буцах · Ахиц хадгалагдана','Return to town · Progress saved'),'alt',()=>this.leave()));
  },

  // ---------- chapter 1 ----------
  ringTick(dt){
    const [x,y]=SEA_RINGS[Math.min(2,S.rings)],p=this.p,inside=dist(x,y,p.x,p.y)<62,slow=Math.hypot(...this.v)<26;
    this.still=inside&&slow&&!p.moving?this.still+dt:0;
    if(inside&&!this.inRing)Snd.tone(520,.12,'triangle',.12);if(!inside&&this.inRing&&!slow){this.pop(t('Өнгөрчихлөө!','Overshot!'),p.x,p.y-95);Snd.tone(300,.2,'triangle',.12,0,-90);}this.inRing=inside;
    if(this.still<.45)return;this.still=0;S.rings++;Snd.good();this.pop('⭐ '+S.rings+'/3',p.x,p.y-100);Save.now(1);
    if(S.rings<3)return this.refresh();
    talk([
      seaSay('hero','Зогслоо! Ингэхэд… мөсөн дотор бээлий байна. Түлхүүр. Нэг гутал…','I stopped! But look… there is a mitten in the ice. A key. One boot…',{mouth:'open'}),
      seaSay('guuba','Дэлхий дээр гээсэн бүхэн энэ далайд урсаж ирдэг юм. Тэгээд хөлддөг.','Everything anyone ever loses drifts to this sea. And freezes.'),
      seaSay('har','Миний хоолны дуршил энд байхгүй биз?','My appetite is not in there, is it?',{mouth:'flat',lid:.3}),
      seaSay('hero','Чимээгүй! Мөс… дуулж байна уу?','Quiet! Is the ice… singing?'),
      seaSay('guuba','Нимгэн газраа дуулдаг юм. Чанга дуулбал, өөр замаар яв.','It sings where it is thin. When it sings loud, go another way.')
    ],()=>this.advance());
  },
  thinNear(){let b=null,d=1e9;for(const q of this.thin){const e=Math.hypot((q.x-this.p.x)/62,(q.y-this.p.y)/47);if(e<d){d=e;b=q;}}return [b,d];},
  thinTick(dt){
    if(S.sea!==1)return;const p=this.p;
    for(const q of this.thin)q.hurt=Math.max(0,q.hurt-dt*.12);
    const [q,d]=this.thinNear();this.loud=clamp(1-(d-.9)/2.1,0,1);
    this.tune-=dt;if(this.loud>.05&&this.tune<=0){this.tune=.75-.52*this.loud;Snd.tone(420+620*this.loud,.55,'sine',.03+.1*this.loud,0,60);Snd.tone(630+930*this.loud,.4,'sine',.02+.05*this.loud,.03);}
    if(d>1.25&&(p.x<SEA_STRAIT[0]-80||this.gaps.some(([x,y])=>Math.abs(x+95-p.x)<26)))this.safe=[p.x,p.y];
    if(d<1&&!this.job){q.hurt+=dt;if(!q.cry){q.cry=1;Snd.hit(.09,.2,0,1800);}if(q.hurt>.36)return this.splash(q);}
    if(p.x>SEA_STRAIT[1]+10){
      this.v=[this.v[0]*.3,0];const wet=this.wet>0;
      talk([
        seaSay('hero',wet?'Гарлаа! Би н-н-норсон ч гэсэн гарлаа!':'Гарлаа! Мөс надад дуу дуулж өглөө.',wet?'We made it! S-s-soaked, but we made it!':'We made it! The ice sang me a song.',{mouth:'open'}),
        seaSay('har','Би чиний ард яг мөрөөр чинь алхсан. Залхуудаа биш. Ухаандаа.','I walked exactly in your steps. Not from laziness. From wisdom.',{mouth:'smirk',lid:.3}),
        seaSay('guuba','Гал! Тэнд түүдэг гал байна. Хэн нэгэн саяхан энд байжээ…','A fire! Someone was here not long ago…')
      ],()=>this.advance());
    }
  },
  splash(q){
    q.hurt=0;this.wet=14;S.warm=Math.max(6,S.warm-20);Snd.hit(.3,.35,0,420);Snd.bad();this.pop('💦',q.x,q.y-40);
    this.p.x=this.safe[0];this.p.y=this.safe[1];this.v=[0,0];this.pals=this.pals.map((_,i)=>[this.p.x+(i?70:-70),this.p.y+8]);hud();
    toast(t('💦 Хага цөмөрлөө! Хар шүүрч гаргалаа.','💦 Crack! You fell in. Har pulled you out.'));
  },
  swimTick(dt){
    const q=this.swim,p=this.p,[x,y]=SEA_SWIM[q.i],d=dist(q.x,q.y,x,y);
    if(d>8){q.x+=(x-q.x)/d*Math.min(d,250*dt);q.y+=(y-q.y)/d*Math.min(d,250*dt);q.a=Math.atan2(y-q.y,x-q.x);return;}
    if(dist(p.x,p.y,q.x,q.y)<115){
      if(q.i<SEA_SWIM.length-1){q.i++;Snd.tone(260,.35,'sine',.14,0,120);this.pop('🫧',q.x,q.y-20);}
      else talk([
        seaSay('hero','Сүүдэр алга боллоо. Энд зөвхөн нүх… Хар, загас чинь хаана байна?','The shadow is gone. There is only a hole… Har, where is your fish?'),
        seaSay('har','Гарт минь.','In my hand.',{mouth:'flat',lid:.2}),
        seaSay('har','…Байсан.','…It was.',{mouth:'open'}),
        seaSay('seal','Уучлаарай! Уучлаарай. Зуршил. Май, загас чинь. Бас цүнх чинь. Бас… энэ хэний ороолт вэ?','Sorry! Sorry. Old habit. Here, your fish. And your bag. And… whose scarf is this?'),
        seaSay('hero','МИНИЙХ!','MINE!',{mouth:'angry'})
      ],()=>this.advance());
    }
  },
  meetSeal(){talk([
    seaSay('seal','Би Далайн хав. Хулгайч асан. Гурван жил болж байна. Миний сарвуу харин хоёр л хоног.','I am the Seal. A former thief. Three years clean. My flippers, only two days.'),
    seaSay('hero','Чи биднийг дагуулж явсан сүүдэр үү?','Were you the shadow we followed?'),
    seaSay('seal','Та нар галаа хараад ирнэ гэж бодсон юм. Би хүнтэй ярилцаагүй удлаа.','I hoped you would see my fire and come. It is a long time since I talked to anyone.'),
    seaSay('guuba','Бид Од сэлмийг хайж байна.','We are looking for the Star Sword.'),
    seaSay('seal','…Тэгвэл эхлээд надад итгэж болох эсэхээ шалга. Нэг тоглоом. Би шударга тоглоно. Хичээнэ ээ.','…Then first find out if you can trust me. One game. I will play fair. I will try.')
  ],()=>this.cups());},
  // A pearl under one of three cups. The seal swaps them faster every round.
  cups(){
    const s=this.panel(t('Гурван аяга','Three cups'),t('Сувд аль аяганд байгааг хараад, холилтын дараа сонго.','Watch which cup hides the pearl, then pick it after the shuffle.')),v=this.stage(),c=v.getContext('2d'),status=el('p','lead'),row=el('div','duneMemo');
    const q=this.mini={panel:s,at:[0,1,2],pearl:Math.random()*3|0,round:0,phase:'show',tm:1.5,left:0,open:1};
    const say=()=>{status.textContent=`${Math.min(3,q.round+1)}/3 · `+({show:t('Сувдыг хар!','Watch the pearl!'),swap:t('Бүү анивч!','Do not blink!'),pick:t('Аль нь вэ?','Which one?')}[q.phase]||'');row.childNodes.forEach?.(b=>b.disabled=q.phase!=='pick');};
    q.pick=slot=>{
      if(q.phase!=='pick')return;const ok=q.at[q.pearl]===slot;q.phase='open';q.hit=slot;
      if(ok){q.round++;Snd.good();status.textContent=t('Оллоо! Хав алга ташлаа.','You found it! The seal claps his flippers.');}else{Snd.bad();status.textContent=t('Хоосон. Хав: «Дахиад? Би удаан хийе.»','Empty. Seal: “Again? I will go slower.”');q.slow=1;}
      setTimeout(()=>{if(!s.isConnected)return;if(q.round>=3){this.mini=null;layer();return this.trust();}q.phase='show';q.tm=1.2;say();},1300);
    };
    q.tick=dt=>{
      q.open+=((q.phase==='show'||q.phase==='open'?1:0)-q.open)*Math.min(1,dt*10);q.tm-=dt;
      if(q.phase==='show'&&q.tm<=0){q.phase='swap';q.left=3+q.round*2;q.tm=.35;say();}
      else if(q.phase==='swap'&&q.tm<=0){
        if(q.mv){const [a,b]=q.mv;[q.at[a],q.at[b]]=[q.at[b],q.at[a]];q.mv=null;}
        if(q.left-->0){const a=Math.random()*3|0,b=(a+1+(Math.random()*2|0))%3;q.mv=[a,b];q.tm=q.dur=[.62,.5,.4][q.round]*(q.slow?1.25:1);Snd.hit(.05,.08,0,900);}else{q.phase='pick';say();}
      }
      const T=G.t,X=i=>{let x=130+q.at[i]*150;if(q.mv&&q.mv.includes(i)){const o=q.mv[0]===i?q.mv[1]:q.mv[0],u=1-clamp(q.tm/q.dur,0,1),e=u*u*(3-2*u);x+=(q.at[o]-q.at[i])*150*e;}return x;},Y=i=>q.mv&&q.mv.includes(i)?Math.sin((1-clamp(q.tm/q.dur,0,1))*3.14)*(q.mv[0]===i?26:-26):0;
      const g=c.createLinearGradient(0,0,0,300);g.addColorStop(0,'#8fc4e6');g.addColorStop(1,'#e8f6ff');c.fillStyle=g;c.fillRect(0,0,560,300);
      seal(c,280,176,1.02,{t:T,talk:q.phase==='show'});blob(c,'M30 200 Q280 178 530 200 L560 300 L0 300Z','#cfeaf8',5);
      for(const i of [0,1,2].sort((a,b)=>Y(a)-Y(b))){
        const x=X(i),y=262+Y(i),lift=(q.phase==='open'?q.at[i]===q.hit||i===q.pearl:i===q.pearl)?q.open*52:0;disc(c,x,y+4,44,11,'#4a7ba055',0);
        if(i===q.pearl&&lift>4){disc(c,x,y-9,14,14,'#fff4fb',4);disc(c,x-4,y-14,4,3,'#ffffff',0);}
        c.save();c.translate(x,y-lift);blob(c,'M-40 2 L-30 -62 Q0 -76 30 -62 L40 2 Q0 14 -40 2Z','#c98a4a',5);blob(c,'M-38 -12 L-36 -24 Q0 -14 36 -24 L38 -12 Q0 0 -38 -12Z','#ffe2b0',0);disc(c,0,-68,9,6,'#a5683c',4);c.restore();
      }
    };
    for(let i=0;i<3;i++)row.append(btn([t('◀ Зүүн','◀ Left'),t('Дунд','Middle'),t('Баруун ▶','Right ▶')][i],'',()=>q.pick(i)));row.style.gridTemplateColumns='1fr 1fr 1fr';
    v.onclick=e=>{const r=v.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*560;q.pick(clamp(Math.round((x-130)/150),0,2));};
    s.append(v,status,row);say();q.tick(0);
  },
  trust(){Snd.win();talk([
    seaSay('seal','Гурван удаа! Би нэг ч удаа ханцуйндаа нуугаагүй. Ханцуй ч байхгүй л дээ.','Three times! And I never once hid it up my sleeve. I have no sleeves, but still.'),
    seaSay('seal','Би Од сэлмийн хаана байгааг мэднэ. Гэхдээ доошоо шумбахад халуун зуух, хуурай ор хэрэгтэй. Надад завь бий.','I know where the Star Sword lies. But to dive we need a hot stove and dry beds. I have a boat.'),
    seaSay('hero','Завь! Хаана?','A boat! Where?',{mouth:'open'}),
    seaSay('seal','…Ихэнх нь мөсөн доор.','…Mostly under the ice.')
  ],()=>{gain({fish:6});S.sea=5;this.pay(3);this.refresh();this.chapter2();toast('+6 🐟 · +3 🫧');});},

  // ---------- chapter 2 ----------
  seeBoat(){talk([
    seaSay('hero','Энэ чинь… хошуу нь л байна шүү дээ.','But this is… only the front half.'),
    seaSay('seal','Нөгөө хагас нь доор бий. Би хулгайлсан юмаа бүгдийг нь ачсан юм. 212 зүйл. Тэгээд завь минь живсэн.','The other half is below. I had loaded everything I ever stole. 212 things. And my boat sank.'),
    seaSay('har','Хэт их ачсан байна.','Overloaded.',{mouth:'flat',lid:.3}),
    seaSay('seal','Тийм. Завь ч, би ч.','Yes. The boat, and me too.'),
    seaSay('guuba','Засчихвал энд мухлагийн салбар болгож болно. Хулганууд баярлах байх!','If we fix it, it could be a bun shop. The mice would be thrilled!'),
    seaSay('seal','Ажлын самбар байна. Далайн сувдаар 🫧 олс, хадаас, модоо авна.','There is a job board. Sea pearls 🫧 buy us rope, nails and wood.')
  ],()=>this.advance());},
  repair(){
    const n=S.sea,need=this.cost();if(S.pearl<need){Snd.bad();return toast(t(`🫧 ${need} хэрэгтэй. Самбараас ажил сонго`,`You need 🫧 ${need}. Pick a job from the board`));}
    [()=>this.tug(),()=>this.pipes(),()=>this.sail()][n-6]();
  },
  fixed(lines){S.pearl=Math.max(0,S.pearl-this.cost());this.mini=null;layer();Snd.win();S.sea++;Save.now(1);this.refresh();talk(lines,()=>toast($('goal').textContent));},
  holdBtn(label,q){
    const b=btn(label,'go big');b.onpointerdown=e=>{e.preventDefault();Snd.unlock();q.set(true);const end=()=>{removeEventListener('pointerup',end);removeEventListener('pointercancel',end);q.set(false);};addEventListener('pointerup',end);addEventListener('pointercancel',end);};
    b.onclick=e=>{if(!e.detail)q.set(!q.hold);};b.oncontextmenu=e=>e.preventDefault();b.style.touchAction='none';return b;
  },
  // Pull while the rope can take it. Yellow is strongest; red and it slips.
  tug(){
    const s=this.panel(t('Нэг, хоёр, тат!','One, two, pull!'),t('ДАРААД БАРЬ: татна. Олс улайхад СУЛЛА. Шар дээр хамгийн хүчтэй.','PRESS AND HOLD to pull. LET GO when the rope turns red. Yellow pulls hardest.')),v=this.stage(),c=v.getContext('2d'),status=el('p','lead');
    const q=this.mini={panel:s,up:0,pull:0,hold:false,slips:0,say:0};q.set=on=>{if(!q.won)q.hold=on;};
    q.tick=dt=>{
      if(!q.won){
        q.pull=clamp(q.pull+(q.hold?.52:-.8)*dt,0,1);if(q.hold)q.up+=dt*(q.pull>.5?.15:.05);else q.up=Math.max(0,q.up-dt*.008);
        q.say-=dt;if(q.hold&&q.say<=0){q.say=.5;Snd.tone(110+q.pull*150,.2,'sawtooth',.05);}
        if(q.pull>=1){q.pull=0;q.hold=false;q.slips++;q.up=Math.max(0,q.up-.12);Snd.bad();status.textContent=t('Олс мултарлаа! Хар: «Би тавиагүй. Гар минь тавьсан.»','The rope slipped! Har: “I did not let go. My hands did.”');}
        if(q.up>=1){q.won=true;q.up=1;Snd.win();status.textContent=t('Гарлаа!','It is out!');setTimeout(()=>s.isConnected&&this.fixed([
          seaSay('seal','Завь минь! Бүтэн гарч ирлээ! Нэг нүхтэй. Гурван нүхтэй. Гэхдээ бүтэн!','My boat! All of it! With a hole. Three holes. But all of it!'),
          seaSay('har','Нүхээр нь агаар орно. Сайн тал нь.','The holes let the air in. Look on the bright side.',{mouth:'smirk',lid:.3})]),1500);}
      }
      const T=G.t,g=c.createLinearGradient(0,0,0,300);g.addColorStop(0,'#7fb6dc');g.addColorStop(.6,'#dff2fc');g.addColorStop(1,'#a9d4ea');c.fillStyle=g;c.fillRect(0,0,560,300);
      const col=q.pull>.82?'#ff5b4a':q.pull>.5?'#ffc93c':'#c98a4a',sh=q.pull>.82?Math.sin(T*50)*2:0;
      c.save();c.beginPath();c.rect(0,0,560,236);c.clip();Floats.draw(c,'boat',420,232+(1-q.up)*120+sh,.72,{turn:(1-q.up)*-.32});c.restore();
      disc(c,420,238,128,20,'#5fa3cc88',0);blob(c,'M0 236 Q140 224 292 240 L292 300 L0 300Z','#eef9ff',4);
      c.strokeStyle=OUT;c.lineWidth=10;c.beginPath();c.moveTo(60,212);c.quadraticCurveTo(210,214+(1-q.pull)*34,344,196+(1-q.up)*40);c.stroke();c.strokeStyle=col;c.lineWidth=5;c.stroke();
      const lean=q.hold?-.14:0;['guuba','har','hero'].forEach((w,i)=>{c.save();c.translate(74+i*76,250);c.rotate(lean);drawCat(c,w,0,0,i===2?.46:.4,{t:T,act:q.hold?'fight':'sit',m:T*8,amt:q.hold?.4:0,pose:{mouth:q.hold?'angry':'smile'}});c.restore();});
      rr(c,30,18,240,20,9,'#1d1236cc',0);rr(c,34,22,Math.max(8,232*q.pull),12,6,col,0);rr(c,290,18,240,20,9,'#1d1236cc',0);rr(c,294,22,Math.max(8,232*q.up),12,6,'#7fd6a4',0);text(c,t('Олс','Rope'),60,56,17);text(c,t('Завь','Boat'),322,56,17);
    };
    s.append(v,status,this.holdBtn(t('🪢 Дараад тат','🪢 Hold to pull'),q));q.tick(0);
  },
  // Turn the pipes until smoke finds its way from the stove to the chimney.
  pipes(){
    const s=this.panel(t('Зуухны яндан','The stove pipe'),t('Яндан дээр дарж эргүүл. Утаа доод ЗҮҮН булангаас дээд БАРУУН булан хүрэх ёстой.','Tap a pipe to turn it. Smoke must get from the bottom LEFT to the top RIGHT.')),grid=el('div','seaPipes');
    const w=4,h=4,dir=[[0,-1],[1,0],[0,1],[-1,0]];let x=0,y=h-1,from=2;const need={},path=[];
    while(true){const out=[];if(x<w-1)out.push(1);if(y>0)out.push(0);let d=out.length?pick(out):0;if(x===w-1&&y===0)d=0;need[x+y*w]=[from,d];path.push(x+y*w);if(x===w-1&&y===0)break;x+=dir[d][0];y+=dir[d][1];from=(d+2)%4;}
    const cells=Array.from({length:w*h},(_,i)=>{const n=need[i],bend=n?(n[0]+n[1])%2===1:Math.random()<.6;return {base:bend?[0,1]:[0,2],r:Math.random()*4|0};});
    const opens=i=>cells[i].base.map(d=>(d+cells[i].r)%4);
    const flow=()=>{const lit=[];let i=(h-1)*w,f=2;while(true){const o=opens(i);if(!o.includes(f))return [lit,false];lit.push(i);const d=o[0]===f?o[1]:o[0],X=i%w+dir[d][0],Y=(i/w|0)+dir[d][1];if(i===w-1&&d===0)return [lit,true];if(X<0||Y<0||X>=w||Y>=h||lit.length>20)return [lit,false];i=X+Y*w;f=(d+2)%4;}};
    while(flow()[1])cells[path[0]].r=(cells[path[0]].r+1)%4;
    const q=this.mini={panel:s,cells,path,need,opens,flow},views=[];
    const paint=()=>{const [lit,done]=flow();cells.forEach((_,i)=>{const c=views[i].getContext('2d'),on=lit.includes(i);c.clearRect(0,0,80,80);c.lineCap='butt';for(const [lw,col] of [[34,OUT],[24,on?'#ffb14a':'#8fa3b5'],[8,on?'#ffe9a0':'#c3d2de']]){c.strokeStyle=col;c.lineWidth=lw;c.lineJoin='round';const [a,b]=opens(i),E=d=>[40+dir[d][0]*42,40+dir[d][1]*42];c.beginPath();c.moveTo(...E(a));c.quadraticCurveTo(40,40,...E(b));c.stroke();}});return done;};
    q.turn=i=>{
      if(q.won)return;cells[i].r=(cells[i].r+1)%4;Snd.hit(.05,.12,0,1500);
      if(paint()){q.won=true;Snd.good();status.textContent=t('🔥 Утаа гарлаа!','🔥 The smoke is out!');setTimeout(()=>s.isConnected&&this.fixed([
        seaSay('hero','Дулаахан… Сарвуу минь эргээд ирлээ.','So warm… My paws came back.',{mouth:'smile'}),
        seaSay('seal','Энэ янданг би гэрэлт цамхагаас хулгайлсан юм. Буцааж өгөхөд нь «Чамд илүү хэрэгтэй» гэсэн.','I stole this pipe from the lighthouse. When I gave it back, they said: “You need it more.”'),
        seaSay('har','Сайн цамхаг байна.','Good lighthouse.',{mouth:'smile',lid:.3})]),1500);}
    };
    cells.forEach((_,i)=>{const v=el('canvas');v.width=v.height=80;views.push(v);const b=btn('','',()=>q.turn(i));b.setAttribute('aria-label',t('Яндан ','Pipe ')+(i+1));b.append(v);grid.append(b);});
    const status=el('p','lead',t('🔥 Зуух доор · 💨 Яндан дээр','🔥 Stove below · 💨 Chimney above'));s.append(grid,status);paint();
  },
  shape(c,k,x,y,r,col,mark){
    const P={star:()=>Array.from({length:10},(_,i)=>{const a=-1.571+i*.628,q=i%2?r*.45:r;return [x+Math.cos(a)*q,y+Math.sin(a)*q];}),heart:()=>Array.from({length:26},(_,i)=>{const a=i/26*6.283;return [x+r*.062*16*Math.sin(a)**3,y-r*.062*(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))];}),moon:()=>[...Array.from({length:14},(_,i)=>{const a=.9+i/13*4.48;return [x+Math.cos(a)*r,y+Math.sin(a)*r];}),...Array.from({length:12},(_,i)=>{const a=5-i/11*3.7;return [x+r*.42+Math.cos(a)*r*.76,y+Math.sin(a)*r*.78];})],drop:()=>Array.from({length:22},(_,i)=>{const a=i/22*6.283;return [x+r*.78*Math.sin(a)*Math.sin(a/2),y-r*Math.cos(a)];})}[k](),d=new Path2D('M'+P.map(q=>q.map(n=>n.toFixed(1)).join(' ')).join('L')+'Z');
    c.save();c.fillStyle=col;c.fill(d);c.clip(d);if(mark===1)for(let i=-6;i<7;i++){c.fillStyle='#ffffff99';c.fillRect(x+i*13,y-r,6,r*2);}if(mark===2)for(let i=0;i<40;i++){c.fillStyle='#ffffffbb';c.beginPath();c.arc(x-r+i%7*r/3+(i/7|0)%2*6,y-r+(i/7|0)*r/2.6,3.4,0,7);c.fill();}c.restore();c.strokeStyle=OUT;c.lineWidth=4;c.lineJoin='round';c.stroke(d);
  },
  sail(){
    const s=this.panel(t('Дарвуул нөхөх','Patch the sail'),t('Нүхний ХЭЛБЭР, ХЭЭ хоёрт таарах нөхөөсийг сонго.','Pick the patch that matches both the SHAPE and the PATTERN.')),v=this.stage(),c=v.getContext('2d'),row=el('div','seaPatch'),status=el('p','lead');
    const kinds=['star','heart','moon','drop'].sort(()=>Math.random()-.5),holes=kinds.map((k,i)=>({k,m:Math.random()*3|0,x:130+i%2*150+(i>1?40:0),y:78+(i>1?104:0)}));
    const q=this.mini={panel:s,holes,i:0};
    const deal=()=>{
      const h=holes[q.i],o=[[h.k,h.m],[h.k,(h.m+1)%3],[pick(kinds.filter(k=>k!==h.k)),h.m],[pick(kinds.filter(k=>k!==h.k)),(h.m+2)%3]].sort(()=>Math.random()-.5);q.opts=o;status.textContent=`${q.i+1}/4`;
      row.replaceChildren?.(...o.map((p,i)=>{const d=el('canvas');d.width=d.height=96;const b=btn('','',()=>q.pick(i));b.setAttribute('aria-label',t('Нөхөөс ','Patch ')+(i+1));const g=d.getContext('2d');this.shape(g,p[0],48,48,38,'#d8524a',p[1]);b.append(d);return b;}));
    };
    q.pick=i=>{
      if(q.won)return;const h=holes[q.i];if(q.opts[i][0]!==h.k||q.opts[i][1]!==h.m){Snd.bad();status.textContent=t('Хав: «Салхи орно. Өөр нөхөөс?»','Seal: “The wind gets in. Another one?”');return;}
      h.done=1;q.i++;Snd.good();if(q.i<4)return deal();
      q.won=true;status.textContent=t('⛵ Дарвуул бүтэн боллоо!','⛵ The sail is whole!');setTimeout(()=>s.isConnected&&this.fixed([
        seaSay('guuba','Орнууд ч бэлэн. Дөрвөн ор, нэг хөнжил. Хэн нэгэн аль хэдийн унтчихаж.','The beds are ready too. Four beds, one blanket. Someone is already asleep.'),
        seaSay('har','Би туршиж үзэж байна.','I am testing it.',{mouth:'flat',lid:.7}),
        seaSay('seal','Самбар минь хуучин. Дээр нь юу гэж бичих вэ, Ёондон?','The sign is old. What should it say, Yoondon?')]),1500);
    };
    q.tick=()=>{
      const T=G.t,g=c.createLinearGradient(0,0,0,300);g.addColorStop(0,'#6fa8d6');g.addColorStop(1,'#e6f5fd');c.fillStyle=g;c.fillRect(0,0,560,300);
      line(c,[[60,8],[60,296]],16,OUT);line(c,[[60,8],[60,296]],9,'#a5683c');const b=Math.sin(T*1.3)*8;blob(c,`M70 18 Q${330+b} 30 ${400+b} 250 L70 262Z`,'#fff3dc',5);for(const y of [96,172])line(c,[[72,y],[330+b,y+14]],2,'#d8c09a');
      holes.forEach((h,i)=>{if(h.done)this.shape(c,h.k,h.x,h.y,38,'#d8524a',h.m);else{this.shape(c,h.k,h.x,h.y,38,'#5f94bf',h.m);if(i===q.i){c.strokeStyle='#ffc93c';c.lineWidth=5;c.setLineDash([9,8]);c.lineDashOffset=-T*20;c.beginPath();c.arc(h.x,h.y,50,0,7);c.stroke();c.setLineDash([]);}}});
      seal(c,480,286,.72,{t:T,talk:!q.won&&T%4<1});
    };
    s.append(v,status,row);deal();q.tick();
  },
  open(){
    const s=this.panel(t('212 дахь зүйл','The 212th thing'),t('Хав хуучин жагсаалтаа дэлгэлээ. 211 мөр зурагдсан байна.','The seal unrolls an old list. 211 lines are crossed out.')),v=this.stage(),c=v.getContext('2d'),status=el('p','lead');
    const lines=[
      ['Хав: «Би хулгайлсан бүхнээ буцаасан. Нэгийг л чадаагүй.»','Seal: “I gave back everything I stole. All but one.”'],
      ['Хав: «Нэг хүйтэн шөнө би Гутлын хотод бууз хулгайлсан. Хар муур мухлагаас.»','Seal: “One cold night, in Boot Town, I stole a bun. From the Black Cat shop.”'],
      ['Хав: «Эмээ намайг барьсан. Уурлаагүй. Надад халбага өгөөд хэлсэн юм…»','Seal: “The old lady caught me. She was not angry. She handed me a spoon and said…”'],
      ['«Хоёр байсан юм. Нэг нь чинийх. Дараа хаалгаар ороорой.»','“There were two. One is yours. Next time, use the door.”'],
      ['Хав: «Би тэр шөнө хулгайгаа больсон. Халбагыг нь буцааж өгөөрэй. Уучлаарай гэж хэлээрэй.»','Seal: “That night I stopped stealing. Please give her spoon back. Tell her I am sorry.”'],
      ['Ёондон: «…Эмээ одоо холхон байгаа. Гэхдээ бид очно. Би өөрөө аваачиж өгье.»','Yoondon: “…Grandma is far away right now. But we are going to her. I will take it myself.”'],
      ['Хар: «Хоёр байсан гэнэ ээ.» …Тэгээд нэг буузаа хавд өглөө.','Har: “There were two, she said.” …And he gives one of his buns to the seal.']
    ],q=this.mini={panel:s,i:0,u:0};
    q.next=()=>{if(q.i<lines.length-1){q.i++;q.u=0;status.textContent=t(...lines[q.i]);Snd.tone([392,440,494,523,587,659,784][q.i],1.1,'sine',.1);if(q.i===lines.length-1)b.textContent=t('Мухлагаа нээе!','Open the shop!');}else{this.mini=null;layer();this.opened();}};
    q.tick=dt=>{
      q.u=Math.min(1,q.u+dt);const T=G.t,g=c.createLinearGradient(0,0,0,300);g.addColorStop(0,'#3a2740');g.addColorStop(1,'#8a5236');c.fillStyle=g;c.fillRect(0,0,560,300);
      for(let i=0;i<5;i++)line(c,[[0,40+i*52],[560,40+i*52]],3,'#5d3630');const w=c.createRadialGradient(280,170,10,280,170,280);w.addColorStop(0,`rgba(255,206,120,${.5+Math.sin(T*6)*.03})`);w.addColorStop(1,'rgba(255,160,80,0)');c.fillStyle=w;c.fillRect(0,0,560,300);
      if(q.i>0&&q.i<4){c.save();c.globalAlpha=q.i===1?q.u*.9:q.i===3?.95:.9;disc(c,280,96,150,82,'#fff2d8',5);c.beginPath();c.ellipse(280,96,147,79,0,0,7);c.clip();gran(c,232,180,.62,{t:T,wave:q.i===3});seal(c,340,164,.5,{t:T,sad:q.i<3});if(q.i>1)this.spoon(c,288,120,.7);c.restore();}
      blob(c,'M70 236 L118 206 L442 206 L490 236Z','#b8763f',5);rr(c,82,236,396,16,4,'#8a5232',5);
      drawCat(c,'hero',150,292,.5,{t:T,act:'sit',pose:{mouth:q.i>3?'smile':'flat'}});drawCat(c,'har',420,290,.44,{t:T,flip:1,pose:{mouth:q.i>5?'smile':'flat',lid:.3}});seal(c,500,286,.6,{t:T,flip:1,sad:q.i<6,talk:q.i<5});
      if(q.i>3)this.spoon(c,280,216,1);else{blob(c,'M250 188 L312 184 L316 222 L248 224Z','#fff3cf',4);for(let i=0;i<4;i++)line(c,[[257,195+i*7],[305,193+i*7]],-2,'#8a6a5a');}
      if(q.i>5)for(const x of [340,462])bz(c,x,x>400?250:214,.8);
    };
    const b=btn(t('Цааш','Next'),'go',()=>q.next());status.textContent=t(...lines[0]);s.append(v,status,b);q.tick(0);
  },
  spoon(c,x,y,s){c.save();c.translate(x,y);c.rotate(-.5);c.scale(s,s);line(c,[[-6,0],[40,0]],11,OUT);line(c,[[-6,0],[40,0]],5,'#d8b26a');disc(c,-18,0,17,11,'#e8c67c',4);disc(c,-20,-2,9,5,'#fff0c4',0);c.restore();},
  opened(){
    if(S.sea>9)return;S.sea=10;S.mail=Math.max(1,S.mail);S.spoon=1;gain({fish:15,food:100,warm:100,en:100});this.pay(8);Snd.win();this.refresh();
    talk([
      seaSay('mice','Дөрөв дэх салбар! Хоёр өдөр гулгаж ирлээ. Зогсож чадаагүй.','Our fourth branch! It took two days to slide here. We could not stop.'),
      seaSay('seal','Энэ хуягийг ав. Мөсөн хайрс. Хулгайлаагүй, ӨӨРӨӨ хийсэн.','Take this armor. Ice scales. Not stolen. I MADE it.'),
      seaSay('guuba','Ёондон… хаалганд нэг зар хадаастай байна.','Yoondon… there is a notice nailed to the door.'),
      seaSay('hero','«Та юм гээсэн үү? Бид олсон. Та төлнө. — Мөсөн хулгайчид»','“Lost something? We found it. You pay. — The Ice Thieves”'),
      seaSay('seal','…Миний хуучин найзууд.','…My old friends.')
    ],()=>{
      const p=sheet(t('⛵ Хар муур мухлаг · Далайн салбар','⛵ Black Cat Buns · Sea branch'),()=>layer());
      p.append(el('p','lead',t('1, 2-р бүлэг дууслаа!\n\n+15 🐟 · +8 🫧\n🛡️ Мөсөн хуяг 1: удаан даарна\n🥄 Эмээгийн халбага: түүнд хүргэж өгнө\n\nДараагийнх: Гээсэн юмсын зах','Chapters 1 and 2 complete!\n\n+15 🐟 · +8 🫧\n🛡️ Ice armor 1: you get cold more slowly\n🥄 Grandma’s spoon: to be returned to her\n\nNext: The market of lost things')),btn(t('3-р бүлэг рүү','On to chapter 3'),'go',()=>{layer();this.deepEnter();}));layer(p);Save.now(1);
    });
  },
  board(){
    const s=sheet('📋 '+t('Завины самбар','The boat’s board'),()=>layer()),need=this.cost();s.classList.add('groveTrial');
    s.append(el('p','lead',`🫧 ${S.pearl}`+(need?' · '+t(seaStops[S.sea][2],seaStops[S.sea][3])+`: 🫧 ${need}`:'')));
    for(const k in seaJobs){const j=seaJobs[k],on=S.sea>j.from,b=btn(on?`${j.icon} ${t(j.mn,j.en)}${j.pay?` · +${j.pay} 🫧`:''}\n${t(...j.info)}`:'🔒 '+t(j.mn,j.en),on?'':'alt',()=>this.start(k));b.classList.add('duneJob');b.disabled=!on;s.append(b);}
    if(S.sea>7&&S.grips<(S.sea>15?3:2)){
      const n=[8,12,16][S.grips],b=btn('🐾 '+[t('Мөсний тах 1 · Илүү сайн эргэнэ','Claw grips 1 · Turn better'),t('Мөсний тах 2 · Хурдан зогсоно','Claw grips 2 · Stop faster'),t('Мөсний тах 3 · 💨 Түлхэлт','Claw grips 3 · 💨 Dash')][S.grips]+` · ${n} 🫧`,'go',()=>{if(S.pearl<n)return;S.pearl-=n;S.grips++;Save.now(1);Snd.win();this.board();});b.disabled=S.pearl<n;b.classList.add('duneJob');s.append(b);
    }
    layer(s);
  },

  // ---------- jobs ----------
  start(k){
    if(k==='race')return go(Slide);if(k==='dig')return this.dig();
    const j=this.job={k,n:0,time:seaJobs[k].time,items:[],level:100,hit:0};layer();const p=this.p;
    if(k==='fish'){j.need=3;j.items=SEA_HOLES.map((q,i)=>({x:q[0],y:q[1],life:24+(i*7%5)*6,hold:0}));}
    if(k==='lost'){j.who=Math.random()*3|0;let x,y;do{x=1980+Math.random()*1100;y=300+Math.random()*1250;}while(dist(x,y,p.x,p.y)<420||this.hits(x,y,40)||seaOwners.some(q=>dist(x,y,q[0],q[1])<150));j.items=[{x,y}];}
    if(k==='sled'){p.x=2380;p.y=1390;this.v=[0,0];}
    if(k==='chicks'){j.need=3;j.items=[[2060,1060],[3080,1440],[2250,270],[2900,250],[2060,1590]].sort(()=>Math.random()-.5).slice(0,3).map(([x,y],i)=>({x,y,i}));}
    if(k==='lamps'){j.need=5;j.items=SEA_LAMPS.map(([x,y])=>({x,y,lit:0}));}
    this.trail=[];this.refresh();toast(seaJobs[k].icon+' '+t(...seaJobs[k].info));
  },
  stop(ok,msg){
    const j=this.job;this.job=null;if(ok)this.pay(seaJobs[j.k].pay);else{Snd.bad();toast(msg);}
    this.refresh();if(ok&&this.cost()&&S.pearl>=this.cost())setTimeout(()=>scene===this&&!this.job&&toast('🔨 '+t('🫧 хүрэлцлээ! ','Enough 🫧! ')+t(seaStops[S.sea][2],seaStops[S.sea][3])),900);
  },
  jobTick(dt){
    const j=this.job;if(!j)return;const p=this.p,speed=Math.hypot(...this.v);j.hit-=dt;
    if(j.time){j.time-=dt;if(j.time<=0)return this.stop(0,t('Амжсангүй. Самбараас дахин оролдоорой.','Too late. Try again from the board.'));}
    if(j.k==='fish'){
      for(const q of j.items){if(q.off)continue;q.life-=dt;if(q.life<=0){q.off=2;continue;}const on=dist(q.x,q.y,p.x,p.y)<66&&speed<40;q.hold=on?q.hold+dt:0;if(q.hold>.8){q.off=1;j.n++;Snd.good();gain({food:4});this.pop('🐟',q.x,q.y-70);if(j.n>=3)return this.stop(1);}}
      if(j.items.filter(q=>!q.off).length<3-j.n)return this.stop(0,t('Нүхнүүд хөлдчихлөө. Дахиад!','The holes froze over. Try again!'));
    }
    if(j.k==='lost'){
      const q=j.items[0];if(!j.held){if(dist(q.x,q.y,p.x,p.y)<56){j.held=1;Snd.tone(740,.2,'triangle',.2);this.pop(seaOwners[j.who][2],p.x,p.y-110);}return;}
      seaOwners.forEach(([x,y,e],i)=>{if(dist(x,y,p.x,p.y)>78||j.hit>0)return;if(i===j.who){this.pop('💙 '+t('Баярлалаа!','Thank you!'),x,y-100);this.stop(1);}else{j.hit=3;Snd.tone(300,.2,'triangle',.14);this.pop(t('Минийх биш','Not mine'),x,y-100);}});
    }
    if(j.k==='lamps'){
      for(const q of j.items){if(q.lit>0&&(q.lit-=dt)<=0){j.n--;Snd.bad();this.pop('💨',q.x,q.y-80);}if(q.lit<=0&&dist(q.x,q.y,p.x,p.y)<70){q.lit=30;j.n++;Snd.tone(620+j.n*90,.3,'triangle',.16);this.pop('🔥 '+j.n+'/5',q.x,q.y-90);if(j.n>=5)return this.stop(1);}}
    }
    if(j.k==='sled'){
      j.level-=dt*4.2;if(j.level<=0)return this.stop(0,t('Бууз хөрчихлөө. Дахиад!','The buns went cold. Try again!'));
      if(dist(...SEA_LIGHT,p.x,p.y)<105){this.pop('🥟 '+t('Халуун байна!','Still hot!'),p.x,p.y-120);this.stop(1);}
    }
    if(j.k==='chicks'){
      const got=j.items.filter(q=>q.got);
      for(const q of j.items){
        if(!q.got){if(dist(q.x,q.y,p.x,p.y)<64){q.got=j.n+1;j.n++;Snd.tone(1300+j.n*150,.1,'triangle',.16,0,300);this.pop(t('Пиип!','Peep!'),q.x,q.y-60);}continue;}
        const a=this.trail[Math.max(0,this.trail.length-1-q.got*9)]||[p.x,p.y],d=dist(q.x,q.y,a[0],a[1]);
        if(d>330){q.got=0;j.n--;got.forEach(o=>{if(o!==q&&o.got>j.n)o.got--;});this.pop(t('Хүлээгээрэй!','Wait!'),q.x,q.y-60);Snd.bad();continue;}
        q.moving=d>16;if(q.moving){const s=Math.min(d,225*dt);q.x+=(a[0]-q.x)/d*s;q.y+=(a[1]-q.y)/d*s;q.flip=a[0]<q.x;}
      }
      if(j.n===3&&dist(SEA_IGLOO[0],SEA_IGLOO[1]+50,p.x,p.y)<100)this.stop(1);
    }
  },

  // ---------- every frame ----------
  hits(x,y,pad=20){
    if(S.sea>9)for(const [a,b,r] of SEA_STALLS){const dx=x-a,dy=(y-b)*1.4,d=Math.hypot(dx,dy);if(d<r+pad)return [dx/(d||1),dy/(d||1)/1.4,r+pad-d];}
    for(const [k,a,b] of seaProps){const r=SEA_SOLID[k];if(!r)continue;const dx=x-a,dy=(y-b)*1.5,d=Math.hypot(dx,dy);if(d<r+pad)return [dx/(d||1),dy/(d||1)/1.5,r+pad-d];}
    for(const [a,b,r] of [[SEA_IGLOO[0],SEA_IGLOO[1]-26,84],[SEA_LIGHT[0],SEA_LIGHT[1]-34,46],[SEA_BOAT[0],SEA_BOAT[1]-48,118]]){const dx=x-a,dy=(y-b)*1.7,d=Math.hypot(dx,dy);if(d<r+pad)return [dx/(d||1),dy/(d||1)/1.7,r+pad-d];}
    return null;
  },
  body(dt){
    const p=this.p;this.cosy=nearSeaFire(p.x,p.y);this.wet=this.cosy?0:Math.max(0,this.wet-dt);
    if(p.moving){S.food=Math.max(0,S.food-.26*dt);S.en=Math.max(0,S.en-.2*dt);}
    S.warm=clamp(S.warm+(this.cosy?15:-(S.mail?.6:.9)*(this.wet>0&&S.mail<3?2.2:1)*(S.sea===17||S.sea===18?1.25:1))*dt,0,100);
    this.tick+=dt;if(this.tick<.35)return;this.tick=0;hud();const g=this.goal();if($('goal').textContent!==g)$('goal').textContent=g;
    const low=Math.min(S.warm,S.food,S.en);
    if(low<25&&!this.warned){this.warned=true;toast(S.warm<25?t('🥶 Хөрч байна! Гал руу яв','🥶 Freezing! Get to a fire'):S.food<25?t('🍖 Өлсөж байна! Мөсөн нүхнээс загас ав','🍖 Starving! Take a fish from an ice hole'):t('⚡ Ядарлаа! Галын дэргэд амар','⚡ Worn out! Rest by a fire'));}
    if(low>40)this.warned=false;
  },
  glide(dt,m){ // the sea keeps you moving; snow and claws are what hold you
    const p=this.p,v=this.v,snow=onSnow(p.x,p.y),sled=this.job?.k==='sled',top=(S.en<8?130:snow?205:sled?390:285)*(this.wet>0?.85:1);
    const turn=snow?11:sled?1.5:[1.75,2.6,3,3.2][S.grips],stop=snow?11:sled?.5:[.85,.95,2.4,2.4][S.grips],on=m.x||m.y,brake=on&&m.x*v[0]+m.y*v[1]<0?1.7:1,k=1-Math.exp(-dt*(on?turn*brake:stop));
    v[0]+=(m.x*top-v[0])*k;v[1]+=(m.y*top*.88-v[1])*k;if(!on&&Math.hypot(...v)<7)v[0]=v[1]=0;
    p.x+=v[0]*dt;p.y+=v[1]*dt;
    for(const [i,lo,hi] of [['x',50,SEA_W-50],['y',120,SEA_H-40]])if(p[i]<lo||p[i]>hi){p[i]=clamp(p[i],lo,hi);v[i==='x'?0:1]*=-.4;}
    const h=this.hits(p.x,p.y);
    if(h){
      const [nx,ny,d]=h;p.x+=nx*(d+.5);p.y+=ny*(d+.5);const into=v[0]*nx+v[1]*ny;
      if(into<0){v[0]-=nx*into*1.45;v[1]-=ny*into*1.45;if(on){const s=(Math.sign(v[0]*-ny+v[1]*nx)||1)*46;v[0]+=-ny*s;v[1]+=nx*s;}if(into<-120&&!(this.bump>G.t)){this.bump=G.t+.7;Snd.hit(.12,.22,0,260);this.pop('💫',p.x,p.y-95);if(sled){this.job.level-=14;this.pop('−14%',p.x+30,p.y-120);}}}
    }
    if(Math.hypot(...v)>150&&!snow&&!(this.scrape>G.t)){this.scrape=G.t+.28;Snd.hit(.1,.025,0,3400);}
  },
  update(dt){
    if($('layer').children.length){setAct(null);if(this.mini?.panel.isConnected)this.mini.tick?.(dt);return;}
    this.mini=null;const p=this.p,m=move();for(const f of this.fx)f.t+=dt;this.fx=this.fx.filter(f=>f.t<1.3);
    // Nobody wanders past the strait before the ice has been crossed.
    this.glide(dt,m);if(S.sea<1&&p.x>SEA_STRAIT[0]-90){p.x=SEA_STRAIT[0]-90;this.v[0]=Math.min(0,-this.v[0]*.4);if(!(this.told>G.t)){this.told=G.t+4;toast(t('🧊 Цаашаа мөс нимгэн. Эхлээд зогсож сур!','🧊 The ice is thin ahead. Learn to stop first!'));}}
    p.moving=!!(m.x||m.y);if(m.x)p.flip=m.x<0;
    const l=this.trail[this.trail.length-1];if(!l||dist(...l,p.x,p.y)>7){this.trail.push([p.x,p.y]);if(this.trail.length>90)this.trail.shift();}
    this.pals.forEach((q,i)=>{const s=i?1:-1,x=p.x+s*(p.flip?-82:82),y=p.y+9,k=1-Math.exp(-dt*3.2);q[0]+=(x-q[0])*k;q[1]+=(y-q[1])*k;});
    for(const g of this.gliders){
      g.x+=g.v*dt;g.r+=dt*3;if(g.x<-80||g.x>SEA_W+80){g.v*=-1;g.x=clamp(g.x,-79,SEA_W+79);g.y=300+Math.random()*1250;}
      if(!(g.hit>G.t)&&dist(g.x,g.y,p.x,p.y)<46){g.hit=G.t+2;this.v[0]+=g.v*.9;Snd.tone(900,.12,'square',.05,0,-300);this.pop(t('Квак!','Honk!'),g.x,g.y-50);if(this.job?.k==='sled'){this.job.level-=16;this.pop('−16%',p.x,p.y-120);}}
    }
    SEA_BEADS.forEach(([x,y],i)=>{if(!(S.beads>>i&1)&&dist(x,y,p.x,p.y)<52){S.beads|=1<<i;this.pay(1);}});
    this.body(dt);if(depleted())return;this.jobTick(dt);if(scene!==this||$('layer').children.length)return;
    if(!this.job){if(S.sea===0)this.ringTick(dt);if(S.sea===3)this.swimTick(dt);}this.thinTick(dt);if(S.sea>9&&!this.job)this.deepTick(dt);
    if(scene!==this||$('layer').children.length)return;
    if(S.sea===2&&this.cosy&&S.warm>94)return talk([
      seaSay('hero','Галын дэргэд загасны яс. Нарийн эгнүүлсэн. Томоос нь жижиг рүү.','Fish bones by the fire. Neatly lined up. From big to small.'),
      seaSay('guuba','Эмх цэгцтэй хүн байжээ. Эсвэл… хулгайч. Тэд юмаа тоолдог.','Someone tidy. Or… a thief. They count their things.'),
      seaSay('har','Мөсөн доор нэг юм хөдөллөө.','Something moved under the ice.',{mouth:'open'})],()=>this.advance());
    const a=this.near();a?setAct(a[0],a[1]):S.grips>2&&!(this.puff>G.t)&&Math.hypot(...this.v)>60&&!onSnow(p.x,p.y)?setAct(t('💨 Түлхэлт','💨 Dash'),()=>this.dash()):setAct(null);
  },
  dash(){const v=this.v,m=move(),d=Math.hypot(...v)||1,x=m.x||m.y?m.x:v[0]/d,y=m.x||m.y?m.y:v[1]/d;this.puff=G.t+1.6;v[0]=x*560;v[1]=y*480;Snd.hit(.12,.2,0,1400);Snd.tone(300,.25,'triangle',.12,0,500);setAct(null);},
  near(){
    const p=this.p,o=[],n=S.sea,add=(x,y,r,l,f,w=0)=>{const d=dist(p.x,p.y,x,y);if(d<r)o.push([l,f,d/r+w]);};if(this.job)return null;if(n>9)this.deepNear(add);
    if(n===4)add(...SEA_HOLE,120,t('🦭 Ярих','🦭 Talk'),()=>this.meetSeal(),-1);
    const B=[SEA_BOAT[0],SEA_BOAT[1]+60];
    if(n===5)add(...B,120,t('⛵ Завийг үзэх','⛵ Look at the boat'),()=>this.seeBoat(),-1);
    if(n>5&&n<9)add(...B,120,'🔨 '+[t('Завь татах','Pull it out'),t('Зуух','Stove'),t('Дарвуул','Sail')][n-6]+' · 🫧'+this.cost(),()=>this.repair(),-.5);
    if(n===9)add(...B,120,t('🥟 Мухлагаа нээх','🥟 Open the shop'),()=>this.open(),-1);
    if(n>9&&n!==17)add(...B,120,t('🥟 Хооллож амрах','🥟 Eat and rest'),()=>{gain({food:100,en:100,warm:100});Snd.good();this.pop('🥟 🛏️',p.x,p.y-100);Save.now(1);},.5);
    if(n>5&&!harHurt())add(...SEA_BOARD,78,t('📋 Самбар','📋 Job board'),()=>this.board());
    if(S.food<70&&n!==18)for(const [x,y] of [...SEA_HOLES,[930,1500],[600,1180]])add(x,y,72,t('🐟 Загас идэх','🐟 Eat a fish'),()=>{gain({food:Math.max(0,78-S.food)});Snd.good();this.pop('🐟 🍖',p.x,p.y-100);});
    if(S.en<45)for(const [x,y] of SEA_FIRES)add(x,y,110,t('💤 Галын дэргэд амрах','💤 Rest by the fire'),()=>{gain({en:Math.max(0,70-S.en)});Snd.good();this.pop('💤',p.x,p.y-100);},.4);
    if(n>4&&!this.sealAway())add(2700,1290,90,t('Ярих','Talk'),()=>talk([pick([
      seaSay('seal','Би өнөөдөр юу ч хулгайлаагүй. Одоо өглөөний есөн цаг л байна л даа.','I have not stolen a thing today. Mind you, it is only nine in the morning.'),
      seaSay('seal','Гээсэн юм эзнээ хайдаг. Би зүгээр л зам зааж өгдөг.','Lost things look for their owners. I only show them the way.'),
      seaSay('seal','Хар, чи загасаа хоёр хуваадаг уу? …Би чамаас суралцаж байна.','Har, you share your fish in two? …I am learning from you.')])]),.3);
    return o.sort((a,b)=>a[2]-b[2])[0];
  },

  // ---------- picture ----------
  terrain(){
    if(this.land)return this.land;
    const k=.6,art=el0((SEA_W+400)*k,(SEA_H+400)*k),c=art.getContext('2d');c.scale(k,k);
    const g=c.createLinearGradient(0,0,SEA_W,SEA_H);g.addColorStop(0,'#8cc9e4');g.addColorStop(.5,'#a6dbee');g.addColorStop(1,'#7dbbdd');c.fillStyle=g;c.fillRect(0,0,SEA_W+400,SEA_H+400);c.translate(200,200);
    let seed=7711;const rand=()=>((seed=seed*16807%2147483647)/2147483647);c.lineCap='round';c.lineJoin='round';
    // Deep water showing through, then the plates of ice with their lit edges.
    for(let i=0;i<46;i++){const x=rand()*SEA_W,y=rand()*SEA_H,r=90+rand()*170,q=c.createRadialGradient(x,y,4,x,y,r);q.addColorStop(0,i%3?'#3f8fbe66':'#5fc4c855');q.addColorStop(1,'#3f8fbe00');c.fillStyle=q;c.fillRect(x-r,y-r,r*2,r*2);}
    for(let i=0;i<58;i++){
      let x=rand()*SEA_W,y=rand()*SEA_H,a=rand()*6.28;const pts=[[x,y]];for(let j=0;j<6;j++){a+=(rand()-.5)*1.1;x+=Math.cos(a)*(40+rand()*60);y+=Math.sin(a)*(26+rand()*40);pts.push([x,y]);}
      for(const [w,col,o] of [[6,'#ffffff77',-3],[3,'#3f7fae88',0]]){c.strokeStyle=col;c.lineWidth=w;c.beginPath();pts.forEach((q,j)=>j?c.lineTo(q[0],q[1]+o):c.moveTo(q[0],q[1]+o));c.stroke();}
      const b=pts[3];c.strokeStyle='#3f7fae66';c.lineWidth=2;c.beginPath();c.moveTo(...b);c.lineTo(b[0]+(rand()-.5)*110,b[1]+(rand()-.5)*70);c.stroke();
    }
    for(let i=0;i<260;i++){const x=rand()*SEA_W,y=rand()*SEA_H,l=30+rand()*80;c.strokeStyle='#ffffff55';c.lineWidth=2+rand()*3;c.beginPath();c.moveTo(x,y);c.lineTo(x+l,y-l*.18);c.stroke();}
    for(let i=0;i<300;i++){const r=2+rand()*6;disc(c,rand()*SEA_W,rand()*SEA_H,r,r*.7,'#ffffff44',0);}
    // Things the world has lost, deep in the ice.
    const lost=['🧤','🔑','👢','🧦','☂️','🎈','🪁','🧸','🔔','✉️','👓','🎻'];for(let i=0;i<54;i++){const x=120+rand()*(SEA_W-240),y=140+rand()*(SEA_H-220);if(onSnow(x,y))continue;c.save();c.globalAlpha=.42;c.translate(x,y);c.rotate((rand()-.5)*1.6);c.scale(1,.8);text(c,lost[i%lost.length],0,0,30+rand()*18,'#fff',null);c.restore();c.fillStyle='#8fd0ea55';c.beginPath();c.ellipse(x,y,38,28,0,0,7);c.fill();c.strokeStyle='#ffffff66';c.lineWidth=2;c.stroke();}
    for(const [x,y,w,h] of seaSnow){
      const edge=(e,o)=>{const d=new Path2D();for(let i=0;i<=40;i++){const a=i/40*6.283,q=e+.045*Math.sin(a*7+x)+.03*Math.sin(a*11);d.lineTo(x+Math.cos(a)*w*q,y+o+Math.sin(a)*h*q);}d.closePath();return d;};
      c.fillStyle='#4f8fb866';c.fill(edge(1.03,9));c.fillStyle='#d6ebf7';c.fill(edge(1.02,3));c.fillStyle='#f7fcff';c.fill(edge(.98,-2));c.strokeStyle='#8fb9d2';c.lineWidth=2.5;c.stroke(edge(1.02,3));
      for(let i=0;i<w*h/900;i++){const a=rand()*6.28,r=Math.sqrt(rand())*.86;c.strokeStyle='#c3dcec';c.lineWidth=2.4;const X=x+Math.cos(a)*w*r,Y=y+Math.sin(a)*h*r;c.beginPath();c.moveTo(X,Y);c.quadraticCurveTo(X+9,Y-5,X+20,Y);c.stroke();}
    }
    return this.land=art;
  },
  cover:{berg:[84,130],arch:[104,150],boat:[130,250],igloo:[96,110],light:[56,290],cube:[42,70],stall:[78,120],cave:[120,150]},
  prop(c,key,x,y,o={}){c.save();const q=this.cover[key],p=this.p;if(q&&p&&p.y<y&&p.y>y-q[1]&&Math.abs(p.x-x)<q[0])c.globalAlpha*=.42;Floats.draw(c,key,x,y,o.scale||1,o);c.restore();},
  draw(){
    const c=cx,p=this.p,T=G.t,z=clamp(Math.min(W/490,H/760),.58,1.45),posing=PhotoMode.active(),n=S.sea,j=this.job;
    c.fillStyle='#8cc9e4';c.fillRect(0,0,W,H);c.save();if(posing)PhotoMode.frame(c,W/2,H*.55-51*z);
    c.translate(W/2,H*.55);c.scale(z,z);c.translate(-p.x,-p.y);
    const land=this.terrain(),lw=SEA_W+400,lh=SEA_H+400,x0=p.x-W/(2*z),x1=p.x+W/(2*z),y0=p.y-H*.55/z,y1=y0+H/z,vw=x1-x0,vh=y1-y0;
    const tiles=f=>{for(let a=Math.floor((x0+200)/lw);a<=Math.floor((x1+200)/lw);a++)for(let b=Math.floor((y0+200)/lh);b<=Math.floor((y1+200)/lh);b++)f(a,b);};
    if(!window.meshGame?.ground(c,x0,y0,vw,vh,tile=>tiles((a,b)=>tile('sea'+a+','+b,land,a*lw-200,b*lh-200,lw,lh,a%2,b%2))))tiles((a,b)=>{c.save();c.translate((a+(a%2?1:0))*lw-200,(b+(b%2?1:0))*lh-200);c.scale(a%2?-1:1,b%2?-1:1);c.drawImage(land,0,0,lw,lh);c.restore();});
    const vis=(x,y,w=170,h=300)=>x>x0-w&&x<x1+w&&y>y0-40&&y<y1+h,L=[],put=(y,f)=>L.push([y,f]),at=(k,x,y,o)=>vis(x,y)&&put(y,()=>{disc(c,x+10,y+3,(SEA_SOLID[k]||60)*1.05,(SEA_SOLID[k]||60)*.3,'#2f6f9e44',0);this.prop(c,k,x,y,o);});
    // The sky's lights, moving in the ice.
    c.save();c.globalCompositeOperation='lighter';for(let i=0;i<4;i++){const X=x0+((i*430+T*14-x0)%(vw+500)+vw+500)%(vw+500)-250,Y=y0+vh*(.2+.2*i)+Math.sin(T*.4+i)*40,g=c.createRadialGradient(X,Y,5,X,Y,240);g.addColorStop(0,['#4affb522','#ff8adf1c','#6ab8ff22','#8affe022'][i]);g.addColorStop(1,'#00000000');c.fillStyle=g;c.fillRect(X-240,Y-240,480,480);}c.restore();
    // Skate marks.
    if(this.trail.length>2){c.strokeStyle='#ffffffaa';c.lineCap='round';c.lineWidth=2.5;for(const s of [-7,7]){c.beginPath();this.trail.forEach((q,i)=>i?c.lineTo(q[0]+s,q[1]+3):c.moveTo(q[0]+s,q[1]+3));c.stroke();}}
    if(n===0){const i=Math.min(2,S.rings),[x,y]=SEA_RINGS[i];SEA_RINGS.forEach(([a,b],k)=>{for(const [r,col] of [[62,k===i?'#ff6d63':'#7fb0ce'],[42,'#ffffff'],[22,k===i?'#ffc93c':'#9fc6dc']]){disc(c,a,b,r,r*.62,col+(k===i?'dd':'88'),k===i?3:0);}if(k<i)text(c,'⭐',a,b-4,30);});if(this.still>0){c.strokeStyle='#7fd6a4';c.lineWidth=9;c.beginPath();c.ellipse(x,y,72,45,0,-1.57,-1.57+this.still/.45*6.283);c.stroke();}}
    if(n===1)for(const q of this.thin){
      const d=dist(q.x,q.y,p.x,p.y);if(d>330)continue;const a=clamp((330-d)/150,0,1);c.save();c.globalAlpha=a;c.translate(q.x,q.y);disc(c,0,0,62,47,q.hurt?'#12557fcc':'#2f86b877',0);c.strokeStyle='#eafaff';c.lineWidth=2.6+q.hurt*8;
      for(let i=0;i<6;i++){const b=q.a+i*1.047;c.beginPath();c.moveTo(0,0);c.lineTo(Math.cos(b)*24,Math.sin(b)*18);c.lineTo(Math.cos(b+.22)*42,Math.sin(b+.22)*31);c.lineTo(Math.cos(b+.05)*60,Math.sin(b+.05)*45);c.stroke();}
      if((q.a|0)%3===Math.floor(T*2)%3&&d<260)text(c,'♪',Math.sin(T*2+q.a)*12,-34-T*24%26,20,'#ffffff',null);c.restore();
    }
    for(const [x,y] of [...SEA_HOLES,[930,1500],[600,1180],SEA_HOLE]){if(!vis(x,y))continue;const q=j?.k==='fish'&&j.items.find(q=>q.x===x&&q.y===y),f=q?q.off===2?.25:clamp(q.life/14,.35,1):1;disc(c,x,y+3,50,30,'#ffffffcc',0);disc(c,x,y,46*f,27*f,'#1f5f8f',4);disc(c,x-8*f,y-5*f,22*f,10*f,'#4f9fcf88',0);if(q&&!q.off){text(c,'🐟',x+Math.sin(T*2+x)*12,y,20);if(q.hold>0){c.strokeStyle='#ffc93c';c.lineWidth=7;c.beginPath();c.ellipse(x,y,56,35,0,-1.57,-1.57+q.hold/.8*6.283);c.stroke();}}}
    if(n===3){const q=this.swim;c.save();c.translate(q.x,q.y);c.rotate(q.a||0);c.fillStyle='#123f66aa';c.beginPath();c.ellipse(0,0,58,20+Math.sin(T*6)*2,0,0,7);c.fill();c.beginPath();c.moveTo(-50,0);c.lineTo(-84,-20+Math.sin(T*8)*9);c.lineTo(-74,0);c.lineTo(-84,20+Math.sin(T*8)*9);c.fill();c.restore();for(let i=0;i<4;i++){const u=(T*.7+i/4)%1;c.globalAlpha=1-u;disc(c,q.x+Math.sin(i*5)*30,q.y-u*30,4+u*4,3+u*3,'#e9fbff',2);}c.globalAlpha=1;}
    SEA_BEADS.forEach(([x,y],i)=>{if(S.beads>>i&1||!vis(x,y))return;put(y,()=>{const b=Math.sin(T*2+i)*4;disc(c,x,y+4,18,7,'#2f6f9e55',0);disc(c,x,y-16+b,13,13,'#fff2fb',4);disc(c,x-4,y-20+b,4,3,'#ffffff',0);text(c,'✨',x+16,y-32+b,16);});});
    if(n>9)this.deepDraw(c,{put,at,vis,T,p,n,j});
    for(const [k,x,y] of seaProps)at(k,x,y);at('igloo',...SEA_IGLOO);at('light',...SEA_LIGHT);at(n>6?'boat':'wreck',...SEA_BOAT);if(n>4)at('board',SEA_BOARD[0],SEA_BOARD[1]-26);
    if(n>8&&vis(...SEA_BOAT))put(SEA_BOAT[1]+1,()=>text(c,t('Хар муур мухлаг','Black Cat Buns'),2560,1116,17,'#fff6d7'));
    if(n>7&&vis(...SEA_BOAT))put(SEA_BOAT[1]+.5,()=>{for(let i=0;i<4;i++){const u=(T*.3+i/4)%1;c.globalAlpha=.5*(1-u);disc(c,2636+12*Math.sin(u*5),1028-u*70,8+14*u,7+12*u,'#f4fbff',0);}c.globalAlpha=1;});
    for(const [x,y] of SEA_FIRES){at('fire',x,y);if(vis(x,y))put(y+1,()=>Desert.flame(c,x,y-14,1,T+x));}
    if(vis(...SEA_IGLOO))[[2880,650,0],[3050,650,1]].forEach(([x,y,k])=>put(y,()=>penguin(c,x,y,.62,{t:T+k,k,flip:p.x<x})));
    if(j?.k==='lost')seaOwners.forEach(([x,y,e,k])=>vis(x,y)&&put(y,()=>{penguin(c,x,y,.66,{t:T+k,k,flip:p.x<x});disc(c,x+30,y-104,25,21,'#ffffff',4);disc(c,x+14,y-82,5,4,'#ffffff',3);text(c,e,x+30,y-104,24,'#fff',null);}));
    if(j?.k==='lost'&&!j.held){const q=j.items[0];if(vis(q.x,q.y))put(q.y,()=>{Floats.draw(c,'cubelet',q.x,q.y,1);text(c,seaOwners[j.who][2],q.x,q.y-24+Math.sin(T*3)*3,28,'#fff',null);});}
    if(j?.k==='chicks')j.items.forEach(q=>vis(q.x,q.y)&&put(q.y,()=>penguin(c,q.x,q.y,.42,{t:T+q.i,k:3,m:q.moving?T*12:0,flip:q.flip})));
    this.gliders.forEach((g,i)=>vis(g.x,g.y,60,80)&&put(g.y,()=>penguin(c,g.x,g.y,.56,{t:T+i,k:i%3,slide:1,flip:g.v<0})));
    if(n===4||n===3&&this.swim.i>2&&dist(this.swim.x,this.swim.y,...SEA_HOLE)<12)put(SEA_HOLE[1]+4,()=>{c.save();c.beginPath();c.rect(SEA_HOLE[0]-90,SEA_HOLE[1]-190,180,202);c.clip();seal(c,SEA_HOLE[0],SEA_HOLE[1]+34+Math.sin(T*2)*3,.74,{t:T,flip:p.x<SEA_HOLE[0]});c.restore();});
    if(n>4&&!this.sealAway()&&vis(2700,1280))put(1280,()=>seal(c,2700,1280,.7,{t:T,flip:p.x<2700}));
    if(n>9&&vis(2450,1230))for(let k=0;k<3;k++)put(1236+k,()=>mouse(c,2408+k*34,1236+k%2*8,.62,{t:T+k,k,hat:k===1,scarf:k!==1}));
    const speed=Math.hypot(...this.v),coast=!p.moving&&speed>55;
    if(!posing){
      const pal=(q,w,o)=>put(q[1],()=>{c.save();c.translate(q[0],q[1]);if(coast)c.rotate((p.flip?-1:1)*-.1);drawCat(c,w,0,0,.39,{t:T,flip:p.flip,pose:{mouth:coast?'open':'smile'},...o});c.restore();});
      if(!harAway())pal(this.pals[0],'har',{act:p.moving?'walk':undefined,m:T*13,amt:p.moving?1:0});if(S.guuba)pal(this.pals[1],'guuba',{});
      put(p.y,()=>{
        if(j?.k==='sled')Floats.draw(c,'sled',p.x,p.y+6,1,{flip:p.flip});
        c.save();c.translate(p.x,p.y-(j?.k==='sled'?16:0));if(coast)c.rotate(clamp(this.v[0]/285,-1,1)*-.12);drawCat(c,'hero',0,0,.53,{t:T,act:j?.k==='sled'?'sit':p.moving?'walk':coast?'duck':'sit',flip:p.flip,m:T*(9+speed/50)});c.restore();
        if(this.wet>0)for(let i=0;i<4;i++){const u=(T*1.4+i/4)%1;disc(c,p.x-26+i*17,p.y-70+u*66,2.6,4.4,'#6fc6f0',1.5);}
        const held=j?.held?seaOwners[j.who][2]:!j&&n===12?lostNext()?.[2]||'':j?.k==='sled'?'🥟':'';if(held)text(c,held,p.x,p.y-122+Math.sin(T*6)*3,30);
        if(speed>170)for(let i=0;i<5;i++)disc(c,p.x-this.v[0]*.12-i*this.v[0]*.03+Math.sin(T*30+i)*8,p.y+4-this.v[1]*.1+Math.cos(T*27+i*2)*4,3,2.4,'#ffffffcc',0);
      });
    }else put(p.y,()=>PhotoMode.group(c,p.x,p.y,.53,T));
    const [x,y]=this.target(),d=dist(x,y,p.x,p.y),search=j?.k==='lost'&&j.held;
    if(!posing&&!search&&n!==0){disc(c,x,y+8,52,24,'#ffe25a40',0);c.strokeStyle='#ffb52e';c.lineWidth=4;c.beginPath();c.ellipse(x,y+8,52,24,0,0,7);c.stroke();}
    L.sort((a,b)=>a[0]-b[0]);for(const q of L)q[1]();
    for(const f of this.fx){c.globalAlpha=Math.min(1,(1.3-f.t)*2);text(c,f.s,f.x,f.y-f.t*38,23,'#ffffff');}c.globalAlpha=1;
    // Dusk over the ice, warm where there is fire, and a little snow.
    c.globalCompositeOperation='multiply';const g=c.createLinearGradient(x0,y0,x1,y1);seaLight(n).forEach((q,i)=>g.addColorStop([0,.6,1][i],q));c.fillStyle=g;c.fillRect(x0,y0,vw,vh);c.globalCompositeOperation='lighter';
    for(const [X,Y,r,a] of [...SEA_FIRES.map(q=>[q[0],q[1]-24,170,.2]),[SEA_LIGHT[0],SEA_LIGHT[1]-232,120,.45],...(n>7?[[2560,1110,200,.2]]:[]),[SEA_IGLOO[0],SEA_IGLOO[1]-20,80,.3]]){if(!vis(X,Y+r,r,r*2))continue;const h=c.createRadialGradient(X,Y,2,X,Y,r);h.addColorStop(0,`rgba(255,190,96,${a+Math.sin(T*5+X)*.03})`);h.addColorStop(1,'rgba(255,150,60,0)');c.fillStyle=h;c.fillRect(X-r,Y-r,r*2,r*2);}
    c.globalCompositeOperation='source-over';
    for(let i=0;i<46;i++){const X=x0+((i*271+T*(26+i%5*9)-x0)%vw+vw)%vw,Y=y0+((i*157+T*(40+i%4*12)-y0)%vh+vh)%vh;c.globalAlpha=.8;disc(c,X,Y,1.6+i%3,1.6+i%3,'#ffffff',0);}c.globalAlpha=1;c.restore();
    if(posing)return;
    const edge=c.createRadialGradient(W/2,H*.5,Math.min(W,H)*.35,W/2,H*.5,Math.max(W,H)*.72);edge.addColorStop(0,'#bfe8ff00');edge.addColorStop(1,S.warm<25?'#e6f8ffdd':'#3f6fae55');c.fillStyle=edge;c.fillRect(0,0,W,H);
    if($('layer').children.length)return;
    const top=H*.55-142*z;
    if(this.cosy&&S.warm<99)text(c,t('🔥 Дулаацаж байна','🔥 Warming up'),W/2,top,18,'#ffe07c');
    else if(n===1&&!j&&this.loud>.12)text(c,this.loud>.88?t('🔴 Хагарч байна!','🔴 Cracking!'):this.loud>.5?t('🟡 ♪♪ Чанга дуулж байна','🟡 ♪♪ Singing loud'):t('🟢 ♪ Аяархан дуулж байна','🟢 ♪ Singing softly'),W/2,top,20,this.loud>.88?'#ffb0a0':this.loud>.5?'#ffe07c':'#dcffe0');
    else if(n===0)text(c,dist(x,y,p.x,p.y)<62?speed<26?t('⭐ Бүү хөдөл','⭐ Hold still'):t('🖐️ Зогс!','🖐️ Stop!'):t('🎯 Цагираг дотор зогс','🎯 Stop inside the ring'),W/2,top,19,'#fff6c8');
    else if(search)text(c,seaOwners[j.who][2]+' '+t('Хэн үүнийг хайж байна?','Who is looking for this?'),W/2,top,19,'#fff6c8');
    else if(this.wet>0)text(c,t('💦 Норсон! Гал хай','💦 Soaked! Find a fire'),W/2,top,18,'#dff6ff');
    if(!search&&d>84){const a=Math.atan2(y-p.y,x-p.x),r=Math.min(d*z,W*.34,H*.23,147),X=W/2+Math.cos(a)*r,Y=H*.55+Math.sin(a)*r;c.save();c.translate(X,Y);c.rotate(a);blob(c,'M18 0 L-12 -13 L-6 0 L-12 13Z','#ffd358',4);c.restore();text(c,Math.ceil(d/10)+' м',X,Y+29,15);}
    if(n>9)this.deepSky(c,z);drawJoy();
  }
};

const SEA_GATE=[1862,1300];
function seaGate(c,x,y,T){
  c.save();c.translate(x,y);disc(c,0,2,56,13,'#1a173366',0);Floats.draw(c,'gate',0,0,1);
  for(let i=0;i<6;i++){const u=(T*.4+i/6)%1;c.globalAlpha=Math.sin(u*3.14);disc(c,Math.sin(i*9+T)*24,-24-u*70,2.6,2.6,'#ffffff',0);}c.globalAlpha=1;
  text(c,t('Мөсөн далай','Frozen Sea'),0,-154,21,'#dff6ff');c.restore();
}

// ---------- painted characters ----------
// Далайн хав. His dark eye mask is his own fur. o.talk opens the mouth, o.sad lowers the brows.
function seal(c,x,y,s,o={}){
  const t=o.t||0,b=Math.sin(t*2)*2;c.save();c.translate(x,y);c.scale(s*(o.flip?-1:1),s);disc(c,0,0,60,11,'#2f6f9e44',0);
  blob(c,'M-40 -4 Q-78 -2 -84 -20 Q-66 -24 -52 -16 Q-70 -34 -60 -40 Q-44 -34 -34 -14Z','#6f8296',5);
  blob(c,`M-46 0 Q-58 -50 -30 -88 Q-26 ${-146+b} 6 ${-148+b} Q40 ${-146+b} 40 ${-108+b} Q42 -80 46 -44 Q50 -10 40 0 Q0 8 -46 0Z`,'#8195aa',6);blob(c,'M-14 -4 Q-24 -52 2 -80 Q30 -74 36 -42 Q38 -12 30 -4 Q8 2 -14 -4Z','#dfe8ef',0);
  for(const [X,Y] of [[-32,-52],[-36,-34],[-24,-70],[-30,-18]])disc(c,X,Y,4,3.4,'#5f7288',0);
  blob(c,`M-30 -62 Q-50 -40 ${-46+b} -18 Q-28 -22 -18 -50Z`,'#6f8296',5);blob(c,`M38 -62 Q58 -42 ${56-b} -20 Q38 -22 30 -48Z`,'#6f8296',5);
  c.translate(0,b);blob(c,'M-16 -122 Q-4 -132 10 -122 Q24 -132 36 -120 Q38 -104 24 -102 Q12 -104 10 -110 Q4 -100 -8 -102 Q-18 -106 -16 -122Z','#3f4d60',0);
  for(const X of [-3,25]){disc(c,X,-114,6,7.4,'#ffffff',0);disc(c,X+1.4,-113,4.2,5.6,OUT,0);disc(c,X+2.6,-116,1.6,1.9,'#fff',0);}
  if(o.sad)for(const q of [[[-10,-124],[2,-128]],[[20,-128],[32,-124]]])line(c,q,3,OUT);
  blob(c,'M-4 -98 Q10 -108 26 -98 Q32 -84 12 -84 Q-10 -84 -4 -98Z','#eef4f8',4);disc(c,11,-100,6.4,4.4,OUT,0);if(o.talk&&Math.sin(t*14)>0)disc(c,11,-86,6,5,'#7a1f35',3);else line(c,[[4,-91],[11,-88],[18,-91]],-3,OUT);
  for(const q of [-1,1])for(const Y of [-95,-90])line(c,[[11+q*14,Y],[11+q*34,Y-3+(Y+92)*1.4]],-2.4,'#dfe8ef');
  blob(c,'M-28 -128 Q-26 -164 8 -164 Q38 -162 36 -128 Q4 -142 -28 -128Z','#d8524a',5);blob(c,'M-31 -124 Q4 -142 39 -124 L37 -134 Q4 -150 -30 -134Z','#fff1d8',4);disc(c,6,-168,9,9,'#fff1d8',4);c.restore();
}
FACES.seal=port(g=>seal(g,28,140,.96,{t:.4}));
// o.k: 0-2 grown, each with a scarf of its own; 3 a grey chick. o.slide lies on the belly.
function penguin(c,x,y,s,o={}){
  const t=o.t||0,k=o.k||0,chick=k===3,w=o.m?Math.sin(o.m)*.12:Math.sin(t*2)*.02,col=['#d8524a','#ffc93c','#5f9f68','#7fb4d8'][k];
  c.save();c.translate(x,y);c.scale(s*(o.flip?-1:1),s);disc(c,0,0,o.slide?52:32,8,'#2f6f9e44',0);if(o.slide){c.translate(-34,-26+Math.sin(t*9)*2);c.rotate(1.38);}else c.rotate(w);
  if(!o.slide)for(const X of [-13,13])blob(c,`M${X-11} 2 Q${X} -10 ${X+13} 2Z`,'#ff9d3c',4);
  blob(c,'M-32 -6 Q-42 -60 -26 -92 Q0 -118 26 -92 Q42 -60 32 -6 Q0 8 -32 -6Z',chick?'#a9b7c6':'#2c3550',5);blob(c,'M-20 -8 Q-28 -46 -12 -68 Q4 -74 20 -66 Q32 -44 24 -8 Q2 2 -20 -8Z',chick?'#e6edf3':'#ffffff',0);
  blob(c,'M-16 -78 Q-18 -100 2 -98 Q8 -90 12 -98 Q32 -98 28 -76 Q8 -62 -16 -78Z','#ffffff',0);for(const X of [-2,18]){disc(c,X,-84,4,5,OUT,0);disc(c,X+1.4,-86,1.4,1.6,'#fff',0);}blob(c,'M2 -78 L18 -78 L10 -68Z','#ff9d3c',4);
  blob(c,`M-31 -62 Q${-54-w*50} -40 -40 -24 Q-30 -34 -28 -50Z`,chick?'#93a3b4':'#1f2740',4);blob(c,`M31 -62 Q${54-w*50} -40 40 -24 Q30 -34 28 -50Z`,chick?'#93a3b4':'#1f2740',4);
  if(!chick){blob(c,'M-30 -68 Q0 -54 30 -68 L31 -58 Q0 -44 -31 -58Z',col,4);blob(c,'M-18 -58 L-6 -54 L-10 -30 L-24 -34Z',col,4);}c.restore();
}

// Painted props, used while the models load and whenever 3D is unavailable.
const floatPaint={
  berg(c){blob(c,'M-78 4 L-60 -58 L-30 -72 L-10 -122 L22 -96 L40 -58 L64 -42 L80 4Z','#a9dcf2',6);blob(c,'M-10 -118 L22 -94 L38 -56 L8 -66 L-26 -70Z','#f4fcff',0);line(c,[[-10,-116],[-4,-60],[-20,0]],3,'#5fa3cc');line(c,[[38,-56],[30,-20]],3,'#5fa3cc');},
  spike(c){blob(c,'M-34 4 L-18 -72 L-6 -26 L6 -104 L20 -30 L32 -52 L40 4Z','#b9e6f7',5);line(c,[[6,-96],[2,-10]],3,'#ffffff');},
  cube(c){blob(c,'M-38 0 L-34 -54 L6 -66 L42 -52 L38 0 Q0 12 -38 0Z','#a4dcf4',5);blob(c,'M-34 -54 L6 -66 L42 -52 L4 -42Z','#eefaff',3);blob(c,'M-12 -34 L4 -34 L4 -18 L18 -14 L18 -6 L-12 -6Z','#8a4fd0',3);},
  cubelet(c){blob(c,'M-26 2 L-24 -30 L4 -40 L28 -30 L26 2 Q0 9 -26 2Z','#c3ecfa',4);},
  arch(c){blob(c,'M-96 4 Q-110 -110 -8 -142 Q104 -122 98 4 L58 4 Q58 -84 0 -94 Q-58 -84 -56 4Z','#a2daf2',6);blob(c,'M-70 -98 Q-20 -148 56 -112 Q10 -122 -70 -98Z','#f4fcff',0);},
  snowman(c){disc(c,0,-22,32,27,'#f7fcff',5);disc(c,0,-62,23,21,'#f7fcff',5);for(const x of [-8,8])disc(c,x,-67,3,3.4,OUT,0);blob(c,'M0 -61 L26 -56 L0 -53Z','#ff9d3c',3);rr(c,-24,-50,48,10,5,'#5f9f68',4);blob(c,'M-26 -78 L26 -78 L16 -104 L-16 -104Z','#5b3350',4);line(c,[[-28,-30],[-54,-48]],5,'#7a4a34');line(c,[[28,-30],[54,-50]],5,'#7a4a34');},
  barrel(c){blob(c,'M-22 2 Q-30 -26 -22 -54 L22 -54 Q30 -26 22 2 Q0 9 -22 2Z','#a5683c',5);for(const y of [-14,-42])line(c,[[-25,y],[25,y]],5,'#5b6b80');disc(c,0,-54,22,8,'#f4fbff',4);},
  anchor(c){line(c,[[0,-84],[0,-6]],14,OUT);line(c,[[0,-84],[0,-6]],7,'#6b7d92');line(c,[[-24,-68],[24,-68]],7,'#6b7d92');blob(c,'M-42 -34 Q-34 0 0 2 Q34 0 42 -34 L30 -28 Q24 -12 0 -10 Q-24 -12 -30 -28Z','#6b7d92',5);disc(c,0,-92,10,10,'#a9dcf2',5);},
  igloo(c){blob(c,'M-92 4 Q-94 -92 0 -98 Q94 -92 92 4Z','#eaf6fd',6);for(const y of [-26,-54,-78])line(c,[[-84+Math.max(0,-y-40)*.7,y],[84-Math.max(0,-y-40)*.7,y]],3,'#a3c8de');blob(c,'M-34 6 Q-36 -52 0 -54 Q36 -52 34 6Z','#d3e9f5',5);blob(c,'M-22 6 Q-24 -38 0 -40 Q24 -38 22 6Z','#ffb35c',4);},
  light(c){blob(c,'M-46 4 L-32 -190 L32 -190 L46 4Z','#fff6ea',6);for(const y of [-30,-92,-154])blob(c,`M${-44+(-y)*.07} ${y} L${44+y*.07} ${y} L${42+y*.07} ${y-28} L${-42-y*.07} ${y-28}Z`,'#d8524a',0);rr(c,-40,-200,80,12,4,'#5b6b80',5);rr(c,-24,-244,48,44,6,'#ffe07c',5);blob(c,'M-34 -242 L0 -282 L34 -242Z','#d8524a',5);blob(c,'M-14 4 L-14 -30 Q0 -44 14 -30 L14 4Z','#7a4a34',4);},
  wreck(c){c.save();c.rotate(-.34);blob(c,'M-110 20 Q-116 -40 -140 -70 Q-40 -44 60 -60 L70 20Z','#8a5a3c',6);for(const y of [-30,-8])line(c,[[-112,y],[62,y-8]],3,'#5d3a2a');line(c,[[-30,-50],[-22,-170]],13,OUT);line(c,[[-30,-50],[-22,-170]],7,'#a5683c');blob(c,'M-20 -160 Q30 -140 24 -90 L-22 -96Z','#d9cdb4',4);c.restore();blob(c,'M-130 14 Q-80 -28 -30 -6 Q20 -30 70 -4 Q110 -14 130 14Z','#eef9ff',5);},
  boat(c){line(c,[[-6,-70],[-6,-238]],14,OUT);line(c,[[-6,-70],[-6,-238]],8,'#a5683c');blob(c,'M4 -232 Q96 -196 104 -104 L4 -98Z','#fff3dc',5);blob(c,'M-16 -224 L-74 -106 L-16 -102Z','#ffe2b0',5);blob(c,'M-140 -76 Q-70 -58 0 -58 Q80 -58 142 -84 Q134 -10 92 6 L-86 6 Q-128 -14 -140 -76Z','#a9683f',6);blob(c,'M-140 -76 Q-70 -58 0 -58 Q80 -58 142 -84 L140 -68 Q70 -42 0 -42 Q-80 -42 -138 -62Z','#d8524a',4);rr(c,-52,-96,94,42,6,'#c98a4a',5);for(const x of [-38,6])rr(c,x,-88,26,22,5,'#ffdc87',4);rr(c,64,-150,18,74,4,'#5b6b80',5);},
  sled(c){blob(c,'M-48 -14 L44 -14 L50 -24 L-44 -24Z','#c98a4a',4);line(c,[[-50,0],[44,0],[60,-14]],5,'#a5683c');for(const x of [-30,26])line(c,[[x,-14],[x,0]],5,'#7a4a34');},
  gate(c){blob(c,'M-56 4 Q-66 -96 0 -132 Q66 -96 56 4 L34 4 Q38 -70 0 -92 Q-38 -70 -34 4Z','#a9e2f6',6);blob(c,'M-34 4 Q-38 -70 0 -92 Q38 -70 34 4Z','#2f7fb0',4);disc(c,0,-128,9,9,'#fff2fb',4);},
  fire(c){dunePaint.fire(c);},board(c){dunePaint.board(c);}
};
// Every prop of the sea is drawn from its base: the solid model if it is ready, the painting if not.
const Floats={draw(c,key,x,y,s=1,o={}){c.save();c.translate(x,y);if(o.turn)c.rotate(o.turn);c.scale(s*(o.flip?-1:1),s);if(!window.Floe?.draw(c,key)&&!((key==='fire'||key==='board')&&window.Oasis?.draw(c,key)))floatPaint[key](c);c.restore();}};
