// Keep the first five-stop release's checkpoints and paid-out reward intact.
const groveStops=[
  [350,1010,'Цасан доорх мөрийг ол','Uncover the tracks'],
  [620,630,'Толины алтан тойрогт зогс','Stand on the gold mirror seal'],
  [880,915,'Гэрэлт цохыг чөлөөл','Free the firefly'],
  [1060,1120,'Харуулын гүүрийг гатал','Cross the sentry bridge'],
  [1510,925,'Сүүдрийн довтолгоог няцаа','Deflect the shadow'],
  [1490,510,'Жинхэнэ С.Гуубаг ол','Find the real Guuba'],
  [1130,350,'Галын дэргэд үлгэр ярь','Tell a fireside story'],
  [1130,350,'Гутлын хот руу буц','Return to Boot Town']
];
const groveCount=groveStops.length-1;
function upgradeGrove(v){
  if(!v||v.groveVersion===2)return v;
  return {...v,groveVersion:2,grove:[0,1,2,5,6,7][v.grove||0]??0,groveReward:v.grove===5};
}
const forestDone=()=>S.grove===groveCount;
const groveHints=[
 ['Цасыг арчиж, мөрийг ил гарга.','Brush the snow off the prints.'],
 ['Алтан тойрог дээр хөдөлгөөнгүй зогсоход тусгал чинь цэнхэр тамгыг дарна.','Stay still on gold to let your reflection hold the blue seal.'],
 ['Гурван толийг эргүүлж, гэрлийг торонд хүргэ.','Turn three mirrors to direct the light into the cage.'],
 ['Гүүрний эхэнд оч. Нүд анихад хөдөлж, нээгдэхэд зогс.','Start at the bridge. Move when the eye closes and freeze when it opens.'],
 ['Гэрлийн бөмбөлөг бамбайд хүрэхэд цохилтыг буцаа.','Reflect the orb when it reaches your shield.'],
 ['Явж үз. Тусгалууд чамайг дуурайна. Жинхэнэ муур мөр үлдээнэ.','Walk around. Reflections copy you. Only the real cat leaves tracks.'],
 ['Гууба, Хар хоёртой галын дэргэд уулз.','Meet Guuba and Har at the campfire.'],
 ['Хот руу буцах эсвэл ойн замыг дахин туулж болно.','Return to town or replay the forest.']
];
const forestUnlocked=()=>S.step===ST.END;
function enterGrove(){
  if(!forestUnlocked()||scene===Forest)return;

  S.inForest=1; go(Forest); Save.now(1);
}
function forestButton(){
  return btn('🌿 '+t(S.grove?'Толин ой руу буцах':'Толин ойд орох',S.grove?'Return to Mirror Forest':'Enter Mirror Forest'),'go',enterGrove);
}
// The camp uses the same survival meters and calendar as Boot Town.
const forestHouses=[
  [925,620,'Ойн байшин','Forest cabin','🏠'],
  [380,430,'Түлээний саравч','Woodshed','🪵'],
  [1660,775,'Талхны мухлаг','Bakery','🥖']
];
const twinSeal=[800,295,'Тусгалтайгаа нэг тойрогт зогс','Stand in one circle with your reflection'];
const camp={
  init(){
    // Existing saves resume on the day associated with their current chapter.
    S.groveNights??=S.grove>=5?2:S.grove>=2?1:0;
    this.tick=0;this.warned=false;
  },
  evening(){return S.groveNights<2&&S.grove>=[2,5][S.groveNights];},
  twins(){return S.grove===6&&!S.sharedSeal&&!this.evening();},
  target(){
    if(this.evening()){
      if(S.groveSupply)return [...forestHouses[0].slice(0,2),'Байшиндаа очиж хоногло','Spend the night in the cabin'];
      return S.groveNights===0?[380,430,'Саравчнаас түлээ ав','Get wood from the shed']:[1660,775,'Мухлагаас талх ав','Pick up bread at the bakery'];
    }
    return this.twins()?twinSeal:groveStops[S.grove];
  },
  hint(){
    if(this.evening())return S.groveSupply?t('Байшиндаа очоод гал түлж, хооллоод унтаарай.','Light the stove, eat and sleep in the cabin.'):
      t('Шөнө болж байна. Заасан газраас хэрэгтэй зүйлээ аваад байшиндаа харь.','Night is falling. Grab your supplies and head to the cabin.');
    if(this.twins())return t('Тойргийн голд ойрт. Хоёр муур хоёулаа дотор нь ороход түр зогс.','Move to the center. Hold still with both cats inside the ring.');
    return t(...groveHints[S.grove]);
  },
  clock(){
    if(this.evening()){
      S.clock=Math.max(19,S.clock);
    }
  },
  walk(dt){
    if(forestDone())return;
    S.clock=Math.min(23.9,S.clock+dt*.11);
    S.food=Math.max(0,S.food-.48*dt);
    S.warm=Math.max(0,S.warm-(this.evening()?.84:.32)*dt);
    S.en=Math.max(0,S.en-.28*dt);
    this.tick+=dt;
    if(this.tick>.5){
      this.tick=0;hud();
      const low=Math.min(S.food,S.warm,S.en);
      if(low<25&&!this.warned){
        toast(t('Хүч суларлаа! 🗺️ Ойн зам → Байшиндаа харих','Running low! Open the forest map to return to the cabin.'));
        this.warned=true;
      }
    }
  },
  visit(i){
    setAct(null);
    if(!i)return this.inside();
    const supply=this.evening()&&i===S.groveNights+1&&!S.groveSupply;
    if(supply)S.groveSupply=true;
    if(i===1)gain({warm:24});else gain({food:26});
    Forest.refresh();Save.now(1);
    const msg=i===1?
      ['har','Хуурай түлээ энд байна! Би урт гараараа үүрээд явъя. Чи замаа заагаарай.','Dry firewood! I’ll carry it in my long arms. You lead.']:
      ['hero','Гурван жижиг талх байна. Нэгийг нь Гуубад хадгалъя. Төөрсөн хүн өлсдөг юм.','Three little loaves. Let’s keep one for Guuba. Getting lost makes you hungry.'];
    if(supply)talk([msg],()=>toast($('goal').textContent));
    else toast(i===1?'🪵 +24 🔥':'🥖 +26 🍖');
  },
  travel(){
    Forest.p={x:forestHouses[0][0],y:forestHouses[0][1]+28};
    Forest.refresh();this.inside();
  },
  inside(){
    const night=this.evening(),panel=Forest.panel(t('Ойн байшин','Forest cabin'),
      night&&!S.groveSupply?this.hint():t('Зуухны дэргэд дулаацаж, халуун шөл уугаарай.','Warm up by the stove and have some hot soup.'));
    const room=el('canvas','cabinView');room.width=760;room.height=268;
    this.room(room.getContext('2d'));panel.append(room);
    const care=(kind)=>{
      if(kind==='heat'){S.warm=100;S.groveHeat=true;}
      else{S.food=100;S.groveMeal=true;}
      if(Math.min(S.food,S.warm,S.en)>=25)this.warned=false;
      hud();Save.now(1);this.inside();
    };
    const row=el('div','cabinRow');
    row.append(btn((S.groveHeat?'✓ ':'')+t('🔥 Гал түлэх','🔥 Light stove'),'',()=>care('heat')),
      btn((S.groveMeal?'✓ ':'')+t('🍲 Хооллох','🍲 Eat soup'),'',()=>care('meal')));
    panel.append(row);
    if(night&&S.groveSupply){
      const sleep=btn(t('🌙 Өглөө болтол унтах','🌙 Sleep until morning'),'go',()=>this.sleep());
      sleep.disabled=!S.groveHeat||!S.groveMeal;
      panel.append(sleep);
    }else panel.append(btn(t('🛏 Түр амрах','🛏 Take a nap'),'go',()=>{gain({en:70,hp:12});layer();}));
    panel.append(btn(t('Ой руу гарах','Go outside'),'alt',()=>layer()));
  },
  sleep(){
    if(!this.evening()||!S.groveSupply||!S.groveHeat||!S.groveMeal)return;
    S.groveNights++; S.groveSupply=S.groveHeat=S.groveMeal=false;
    morning();S.groveAtHome=true;this.warned=false;
    gain({food:75,warm:85,en:100,hp:25,cl:25});
    Forest.refresh();Save.now(1);
    const lines=S.groveNights===1?[
      ['har','Шөнө зуухан дээр нэг жижиг гэрэл анивчсан. Гадаа гарахад шилэн тор руу нисээд орчихлоо.','A little light blinked above the stove last night. It flew into a glass cage outside.'],
      ['hero','Гэрэлт цох байж! Түүнийг суллая.','A firefly! Let’s get it out.']
    ]:[
      ['hero','Хар аа, Гуубад үлдээсэн талх алга!','Har, the bread we saved for Guuba is gone!'],
      ['har','Цонхны доор үйрмэг байна. Бас… одтой мөр!','Crumbs beneath the window. And… the star print!']
    ];
    talk(lines,()=>toast($('goal').textContent));
  },
  room(c){
    c.scale(2,2);c.fillStyle='#513551';c.fillRect(0,0,380,134);
    for(let y=0;y<98;y+=17)rr(c,0,y,380,16,3,'#855039',1);
    rr(c,0,97,380,37,2,'#ad6947',2);
    rr(c,142,10,88,60,6,'#253955',4);
    disc(c,207,29,10,10,'#fff4b2',0);
    for(let i=0;i<14;i++)disc(c,150+i*5,17+i*17%45,1,1,'#fafaff',0);
    rr(c,183,10,5,60,1,'#553947',0);
    rr(c,42,-5,16,57,2,'#424053',3);rr(c,16,40,72,68,10,'#534856',4);
    rr(c,25,53,54,44,6,'#231f36',3);
    if(S.groveHeat){
      c.shadowColor='#ff9832';c.shadowBlur=25;
      for(let i=0;i<3;i++)disc(c,39+i*13,81,9,i===1?16:10,i===1?'#ffdc58':'#fc6c39',0);
      c.shadowBlur=0;
    }
    disc(c,190,115,94,14,'#bb4954',2);
    drawCat(c,'hero',149,112,.42,{act:'sit',t:0});
    drawCat(c,'har',232,113,.4,{t:0,flip:true,pose:{mouth:'smile'}});
    rr(c,287,84,73,29,8,'#643b37',3);rr(c,278,76,91,13,3,'#df9763',3);
    text(c,S.groveMeal?'🥣':'🍲',322,60,32);
  },
  cottageDetails(c,i,T){
    // The metal bracket stays fixed while the sign pivots in the wind.
    if(!window.meshGame?.ownSign?.(i)){
    c.save();
    c.lineCap='round';c.lineJoin='round';
    line(c,[[32,-117],[62,-132],[100,-132]],4,'#955334');
    disc(c,101,-132,5,5,'#ffcf71',2);
    c.translate(82,-132);
    c.rotate(.07*Math.sin(T*1.7+i)+.035*Math.sin(T*3.1));
    for(const x of [-12,12]){
      c.beginPath();c.moveTo(x,0);c.lineTo(x,15);c.lineWidth=3;c.strokeStyle='#322234';c.stroke();
    }
    rr(c,-24,12,48,32,10,'#7d4030',3);
    rr(c,-21,15,42,26,8,'#ffda8b',1);
    if(i===0){
      disc(c,0,32,8,5,'#77383b',0);
      for(let k=-1;k<=1;k++)disc(c,k*8,22+Math.abs(k)*2,3,3,'#77383b',0);
    }else if(i===1){
      for(const [x,y] of [[-6,32],[6,32],[0,23]]){
        disc(c,x,y,6,6,'#97482d',1.5);disc(c,x,y,3,3,'#ffd697',0);
      }
    }else{
      disc(c,0,29,15,8,'#d67735',2);
      for(let j=-1;j<=1;j++)lineMark(j*7);
    }
    function lineMark(x){
      c.strokeStyle='#ffe69a';c.lineWidth=3;c.beginPath();
      c.moveTo(x+1,23);c.lineTo(x-2,29);c.stroke();
    }
    c.restore();
    }
    c.save();
    c.globalCompositeOperation='lighter';
    for(const [x,y] of [[-51,-86],[64,-36]]){
      const glow=c.createRadialGradient(x,y,2,x,y,42);
      glow.addColorStop(0,'#ffac3c');glow.addColorStop(1,'#ff821200');
      c.globalAlpha=.29+.045*Math.sin(T*4+i)+.025*Math.sin(T*9);
      c.fillStyle=glow;c.fillRect(x-42,y-42,84,84);
    }
    for(let j=0;j<7;j++){
      const u=(T*.16+j*.37)%1;
      c.globalAlpha=Math.sin(u*Math.PI)**2*.83;
      const x=118*Math.sin(i*7+j*17+u*.48),y=-25-u*130;
      disc(c,x,y,2,2,'#fff5a8',0);
    }
    c.restore();
  },
  houses(c,T){
    forestHouses.forEach(([x,y,mn,en,icon],i)=>{
      c.save();c.translate(x,y-27);
      const wall=['#985839','#5c7764','#b96553'][i],roof=['#346a72','#664a69','#924557'][i];
      disc(c,0,0,110,23,'#10163165',0);
      if(!window.meshGame)rr(c,42,-170,26,71,4,'#84554a',5);
      if(i!==1)for(let j=0;j<4;j++){
        const k=(T*.32+j/4)%1;
        c.globalAlpha=.35*(1-k);disc(c,55+14*Math.sin(k*4),-178-k*65,7+15*k,7+13*k,'#fff6e3',0);
      }
      c.globalAlpha=1;
      if(window.meshGame){
        c.drawImage(meshGame.house(i),-137,-225,274,257);
        this.cottageDetails(c,i,T);
        text(c,t(mn,en),0,-236,18,'#fff6d7');
        c.restore();return;
      }
      rr(c,-86,-105,172,108,8,wall,6);
      for(let j=1;j<7;j++)rr(c,-82,-103+j*15,164,3,1,'#361f3544',0);
      blob(c,'M-108 -92 L-4 -185 L107 -92 Z',roof,6);
      line(c,[[-107,-96],[-4,-188],[106,-96]],10,'#deedff');
      rr(c,-24,-76,48,77,13,'#38263a',5);
      rr(c,-17,-69,34,67,10,'#d98d4e',2);
      disc(c,9,-32,4,4,'#ffe995',1);
      for(const side of [-1,1]){
        const X=side*54;
        c.save();c.shadowColor='#ffac3e';c.shadowBlur=19;
        rr(c,X-17,-74,34,41,6,'#ffdc87',4);c.restore();
        rr(c,X-2,-74,4,41,0,'#7c4736',0);rr(c,X-17,-55,34,4,0,'#7c4736',0);
      }
      if(i===1)for(let j=0;j<3;j++)disc(c,-70+j*16,-5,11,11,'#db985d',3);
      if(i===2)for(let j=0;j<9;j++)rr(c,-90+j*20,-98,20,20,5,j%2?'#fff0c6':'#e45948',2);
      text(c,icon,0,-126,30);text(c,t(mn,en),0,-214,18,'#fff6d7');
      c.restore();
    });
  }
};

const Forest={
  hud:true,
  enter(){
    S.grove=S.grove||0;camp.init();
    const [x,y]=S.grove===4?[1450,1120]:groveStops[Math.max(0,S.grove-1)];
    this.p={x:S.grove?x:125,y:S.grove?y+48:1190};
    if(S.groveAtHome){this.p={x:925,y:650};}
    this.refresh();
    $('menu').style.display='';
    if(!S.grove)talk([
      ['har','Ёондон, Шөнийн Уургачийн нутгаас амьд буцсан нь ганцхан С.Гууба. Гэхдээ энэ ойд нэг муур мянга болж харагддаг.','Only Guuba came back alive from the Night Heron’s land. But here, one cat looks like a thousand.'],
      ['hero','Тэгвэл мөрийг нь дагая. Тусгал цасан дээр мөр үлдээхгүй шүү дээ.','Then let’s follow his tracks. Reflections leave no footprints.']
    ]);
  },
  refresh(){
    const q=camp.target();
    const day=t('Ой · '+(S.groveNights+1)+'-р өдөр','Forest day '+(S.groveNights+1));
    $('goal').textContent=day+' · '+Math.min(S.grove+(camp.evening()?0:1),groveCount)+'/7 · '+t(q[2],q[3]);
    this.hold=0;this.crossing=false;this.duel=null;setAct(null);hud();
  },
  leave(){S.inForest=0; go(World); Save.now(1);},
  route(){
    const panel=sheet(t('Толин ой · 2/6','Mirror Forest · 2/6'),()=>layer());
    panel.classList.add("tall","groveTrial");
    const map=el('canvas','groveMap'); map.width=720; map.height=460;
    const c=map.getContext('2d'); c.scale(.4,.32);
    c.lineWidth=12; c.strokeStyle='#7bcfc3'; c.setLineDash([18,14]);
    c.beginPath(); c.moveTo(125,1190);
    for(const [i,[x,y]] of groveStops.entries()){
      c.lineTo(x,y);if(i===3)c.lineTo(1450,1120);
    }
    c.stroke(); c.setLineDash([]);
    groveStops.slice(0,groveCount).forEach(([x,y],i)=>{
      disc(c,x,y,46,56,i===S.grove&&!camp.evening()&&!camp.twins()?'#ffd054':i<S.grove?'#67e8bb':'#998bc8',6);
      text(c,String(i+1),x,y,48,'#15192c',null);
    });
    for(const [x,y,,,icon] of forestHouses)text(c,icon,x,y-56,66);
    const [tx,ty]=camp.target();
    c.strokeStyle='#ffe07c';c.lineWidth=9;c.beginPath();c.arc(tx,ty,68,0,7);c.stroke();
    disc(c,this.p.x,this.p.y,23,28,'#ff6d63',6);
    panel.append(map,el('p','lead',t('🔴 Чи · 🟡 Дараагийн цэг','🔴 You · 🟡 Next stop')+'\n'+$('goal').textContent+'\n'+camp.hint()),
      btn(t('Үргэлжлүүлэх','Continue'),'go',()=>layer()),
      btn(t('🏠 Байшиндаа харих','🏠 Return to cabin'),'alt',()=>camp.travel()),
      btn(t('Хот руу буцах · Ахиц хадгалагдана','Return to town · Progress saved'),'alt',()=>this.leave()));
    if(forestDone())panel.append(btn(t('Дахин тоглох · шагналгүй','Replay · no extra reward'),'alt',()=>{
      Object.assign(S,{grove:0,groveNights:0,groveAtHome:false,groveSupply:false,groveHeat:false,groveMeal:false,sharedSeal:false});
      Save.now(1);go(Forest);
    }));
    layer(panel);
  },
  advance(){
    if(forestDone())return;
    S.grove++; S.groveAtHome=false;
    if(camp.evening()){
      S.groveHeat=S.groveMeal=false;
      camp.clock();
    }
    const reward=forestDone()&&!S.groveReward;
    if(reward){
      S.groveReward=true;S.guuba=1; S.fish+=25; syncLevel();
    }
    Save.now(1); this.refresh();
    if(forestDone()){
      const panel=sheet(t('Толин ой · 2/6 дууслаа','Mirror Forest · 2/6 complete'),()=>layer());
      panel.append(el('p','lead',!reward?t('Ойн замыг дахин тууллаа!','You completed the forest again!'):t('С.Гууба багт нэгдлээ! Навчин титэм, 25 🐟 авлаа. Дараагийн зорилго бол Цагийн цөлд Янгир багшийг олох. Зам нээгдлээ!','Guuba joined your team! You earned a leaf crown and 25 fish. Your next goal is to find Master Ibex in the Desert of Time. The way is open!')),
        ...(typeof desertUnlocked==='function'&&desertUnlocked()?[btn('🏜️ '+t('Цагийн цөл рүү явах','Go to the Desert of Time'),'go',enterDesert)]:[]),
        btn(t('Гутлын хот руу буцах','Return to Boot Town'),'alt',()=>this.leave()),
        btn(t('Ойд үлдэх','Stay in the forest'),'alt',()=>layer()));
      layer(panel);
    }else if(camp.evening()){
      const line=S.groveNights===0?
        ['har','Харанхуй болж байна. Ойн байшинд хоноглоё. Зууханд түлэх модоо саравчнаас авъя.','It’s getting dark. Let’s stay at the forest cabin. We need wood from the shed.']:
        ['hero','Одоо сүүдэр минь хүртэл ядарчээ. Мухлагаас талх аваад байшиндаа харья.','Even my shadow is tired. Let’s get bread from the bakery and head home.'];
      talk([line],()=>toast($('goal').textContent));
    }else toast($('goal').textContent);
  },
  // Each encounter owns its panel. Closing a panel leaves the checkpoint unchanged.
  panel(title,instructions){
    const panel=sheet(title,()=>layer());
    panel.classList.add('tall','groveTrial');
    panel.append(el('p','lead',instructions));
    layer(panel);
    return panel;
  },
  snow(){
    const panel=this.panel(t('Мөнгөн мөр','Silver tracks'),t('Цасыг хуруугаараа арч. Доор нь юу байна вэ?','Brush the snow aside. What’s underneath?'));
    const snow=el('div','snowPrints'), cells=[];
    const brush=i=>{
      if(!cells[i]||cells[i].disabled||!panel.isConnected)return;
      cells[i].disabled=true;
      if(cells.filter(b=>b.disabled).length>=12){
        layer();
        talk([
          ['hero','Энэ мөрийг хар даа. Нэг сарвууных нь хажууд жижигхэн од байна!','Look! One paw leaves a little star beside it!'],
          ['har','Гуубагийн зүүлт газар шүргэдэг юм. Одтой мөрийг санаарай. Тэр толины цаана гарсан байна.','Guuba’s charm drags on the ground. Remember the star. He got past the mirror.'],
          ['hero','Би алтан тамган дээр зогсъё. Тусгал минь нөгөө тамгыг дарна.','I’ll stand on gold. My reflection can press the other seal.']
        ],()=>this.advance());
      }
    };
    for(let i=0;i<18;i++){
      const b=btn([2,7,10,15].includes(i)?'🐾':i===11?'⭐':'·','',()=>brush(i));
      b.setAttribute('aria-label',t('Цас арчих','Brush snow')+' '+(i+1));
      cells.push(b);snow.append(b);
    }
    const sweep=e=>{
      const r=snow.getBoundingClientRect(),a=Math.floor(6*(e.clientX-r.left)/r.width),b=Math.floor(3*(e.clientY-r.top)/r.height);
      if(a>=0&&a<6&&b>=0&&b<3)brush(b*6+a);
    };
    snow.onpointerdown=e=>{e.preventDefault();snow.setPointerCapture(e.pointerId);sweep(e);};
    snow.onpointermove=e=>{if(snow.hasPointerCapture(e.pointerId))sweep(e);};
    panel.append(snow,btn(t('Цас шүүрдэх','Sweep a row'),'alt',()=>{
      const i=cells.findIndex(b=>!b.disabled);
      for(let j=i;j<i+6;j++)brush(j);
    }));
  },
  light(){
    const panel=this.panel(t('Шилэн тор','Glass cage'),t('Цохны гэрлийг торны цоож руу чиглүүл. Толин дээр дарж эргүүлээрэй.','Tap the mirrors to bend the firefly’s beam into the lock.'));
    const board=el('div','lightGrid'),mirrors=[11,1,3],turn=[false,false,true];
    const tiles=[];
    for(let i=0;i<15;i++){
      const k=mirrors.indexOf(i),b=k<0?el('span','',i===10?'✨':i===13?'🔒':''):btn('','',()=>{turn[k]=!turn[k];trace();});
      if(k>=0)b.setAttribute('aria-label',t('Толь','Mirror')+' '+(k+1));
      tiles.push(b);board.append(b);
    }
    panel.append(board);
    const trace=()=>{
      tiles.forEach(b=>b.classList.remove('lit'));
      mirrors.forEach((i,k)=>tiles[i].textContent=turn[k]?'╱':'╲');
      let x=0,y=2,dx=1,dy=0;
      for(let step=0;step<24&&x>=0&&x<5&&y>=0&&y<3;step++){
        const i=y*5+x,k=mirrors.indexOf(i);
        tiles[i].classList.add('lit');
        if(i===13){
          layer();return talk([['hero','Гарлаа! Гэрэлт цох гүүр рүү нисэж байна.','Free! It’s flying toward the bridge.'],
            ['har','Гүүрний харуул хөдөлгөөн л хардаг. Цох ногоон гэрэл асаахад гүй. Улаан болоход хөшөөрэй!','The sentry sees movement. Run on green. Freeze on red!']],()=>this.advance());
        }
        if(k>=0)[dx,dy]=turn[k]?[-dy,-dx]:[dy,dx];
        x+=dx;y+=dy;
      }
    };
    trace();
  },
  startBridge(){
    this.crossing=true;this.watching=false;this.p.x=1060;this.p.y=1120;this.watch=0;
    this.bridgeGuide();
  },
  bridgeGuide(){
    const phase=this.watch%3.8;
    this.watching=phase>=2.4;
    $('goal').textContent='4/7 · '+(this.watching?t('🔴 Зогс!','🔴 Freeze!'):phase>=1.9?t('🟡 Зогсоход бэлд','🟡 Slow down'):t('🟢 Баруун тийш гүй →','🟢 Run right →'));
  },
  cross(dt,v){
    this.watch+=dt;this.bridgeGuide();
    const p=this.p;
    p.moving=!!v.x;
    if(this.watching&&Math.abs(v.x)>.05){
      p.x=Math.max(1060,p.x-110);this.watch=0;
      toast(t('Харуул харчихлаа! Дахин оролдоорой.','Spotted! Try again.'));return;
    }
    p.x=clamp(p.x+v.x*dt*130,1060,1450);
    if(p.x>=1450){
      this.crossing=false;
      talk([['har','Тэр хар сүүдэр чинь чамайг дагахаа больчихлоо… Ёондон, наашаа хар!','Your shadow stopped following you… Yoondon, turn around!'],
        ['hero','Толь гэрлийг буцаадаг. Энэ хэлтэрхийгээр цохилтыг нь өөрт нь буцаая!','Mirrors reflect light. I’ll use this shard to turn its attacks back!']],()=>this.advance());
    }
  },
  shadow(){
    const panel=this.panel(t('Сүүдрийн тулаан','Shadow duel'),t('Бөмбөлөг ногоон зурваст ороход бамбайгаа өргө. Гурван цохилтыг буцаа.','Raise the shield when the orb enters green. Deflect three attacks.'));
    const track=el('div','orbTrack'),orb=el('span','','✦'),status=el('p','lead');
    track.append(orb);
    this.duel={panel,orb,status,time:0,hits:0};
    panel.append(track,status,btn(t('🛡 Бамбай өргөх','🛡 Raise shield'),'go',()=>this.block()));
    this.orbTick(0);
  },
  orbTick(dt){
    const q=this.duel;
    q.time+=dt;
    const progress=q.time/(2.3-.28*q.hits);
    q.orb.style.left=Math.min(100,100*progress)+'%';
    q.ready=progress>=.66&&progress<=.92;
    if(progress>1){q.time=0;q.miss=true;}
    q.status.textContent=q.hits+'/3 · '+(q.ready?t('Одоо!','Now!'):q.miss?t('Алдлаа. Дахиад!','Missed. Again!'):t('Хүлээ…','Wait…'));
  },
  block(){
    const q=this.duel;
    if(!q.ready){q.miss=true;q.time=0;return;}
    q.ready=false;q.miss=false;q.time=0;
    if(++q.hits===3){
      this.duel=null;layer();
      talk([['hero','Сүүдэр буцаад минийх болчихлоо. Харин яагаад гурван Гууба байна аа?','I’ve got my shadow back. Why are there three Guubas?'],
        ['har','Эхэнд олсон мөрөө сана. Зүүлт нь ямар дүрс үлдээсэн билээ?','Remember the tracks. What shape did his charm leave?']],()=>this.advance());
    }
  },
  story(){
    const panel=this.panel(t('Хамгийн муу үлгэр','Worst story wins'),t('Хар, Гууба хоёр үлгэрийн уралдаан зарлажээ. Чи яаж эхлэх вэ?','Har and Guuba have called a storytelling contest. How will you start?'));
    const choices=[
      ['Нэг гутал төөрчээ…','A boot got lost…','Нэг гутал төөрчээ. Хайхаар гарсан эзэн нь нөгөө хөлөөрөө л тойроод байж гэнэ.','A boot got lost. Its owner hopped in circles looking for it.'],
      ['Эмээ нэг удаа…','Once, Grandma…','Эмээ нэг удаа надаас илүү муруй бууз чимхсэн. Намайг ганцаараа бүү ичээсэй гэж тэгсэн юм.','Once Grandma made a dumpling even more crooked than mine. She didn’t want me to feel embarrassed.']
    ];
    choices.forEach(([mn,en,line,english],i)=>panel.append(btn(t(mn,en),i?'alt':'go',()=>this.camp(i,line,english))));
  },
  camp(i,line,english){
    talk([
      ['hero',line,english],
      i?['har','Тэр буузыг би санаж байна. Хоёуланг нь тавиур дээр зэрэгцүүлээд тавьсан байсан.','I remember. She put the two dumplings side by side on the shelf.']:['guuba','Тэгээд гутлаа олсон уу? …Өө, миний өөдөөс хараад сууж байгаа юм байна!','Did he find it? Oh… he’s sitting right across from me!'],
      ['har','Миний ээлж. Эрт урьд нэг загас байжээ. Би идчихжээ. Дууслаа.','My turn. Once there was a fish. I ate it. The end.'],
      ['guuba','Хар түрүүллээ! Шагнал нь загас байсан юм. Өөрөө идчихсэн бололтой.','Har wins! The prize was a fish. I think he already ate it.'],
      ['guuba','Ёондон, эмээ чинь энэ ороолтыг нөхсөн үү? Оёдол бүр нь чамайг гэртээ эсэн мэнд ирээсэй гэсэн хүсэл шүү.','Yoondon, did Grandma mend your scarf? Each stitch was a wish for you to come home safe.'],
      ['guuba','Шөнийн Уургачтай тулгарахаасаа өмнө Цагийн цөлд Янгир багшийг ол. Би замыг нь зааж өгье.','Before facing the Night Heron, seek Master Ibex in the Desert of Time. I’ll show you the way.']
    ],()=>this.advance());
  },
  interact(){
    setAct(null);
    if(forestDone())return this.leave();
    if(!S.grove)return this.snow();
    if(S.grove===2)return this.light();
    if(S.grove===3)return this.startBridge();
    if(S.grove===4)return this.shadow();
    if(S.grove===6&&!camp.twins())return this.story();
    const done=()=>this.advance();
    if(S.grove===5)return talk([
      ['guuba','Ашгүй, та хоёр миний хөдөлгөөнийг дуурайхгүй байна! Өдөржин өөртэйгөө мэндэллээ.','Finally, someone who doesn’t copy me! I’ve spent all day saying hello to myself.'],
      ['hero','С.Гууба та мөн үү? Эмээг минь Шөнийн Уургач аваад явчихсан. Би түүнийг яаж олох вэ?','Are you Guuba? The Night Heron took my grandma. How do I find him?'],
      ['guuba','Замыг нь би мэднэ. Гэхдээ галын зүг явахаасаа өмнө тусгалтайгаа эвлэр. Хоёулаа нэг алтан тойрог дотор зэрэг зогсоорой.','I know the way. Before we reach the fire, make peace with your reflection. Stand together in one gold circle.']
    ],done);
  },
  update(dt){
    if($('layer').children.length){
      setAct(null);
      if(this.duel?.panel.isConnected)this.orbTick(dt);
      return;
    }
    const p=this.p,v=move(),[x,y]=camp.target();
    if(this.crossing)return this.cross(dt,v);
    p.x=clamp(p.x+v.x*dt*210,40,1760);p.y=clamp(p.y+v.y*dt*210,90,1280);
    p.moving=!!(v.x||v.y);if(v.x)p.flip=v.x<0;
    const d=dist(x,y,p.x,p.y);
    if(p.moving){
      camp.walk(dt);
      if(dist(p.x,p.y,925,620)>110)S.groveAtHome=false;
    }
    const house=forestHouses.findIndex(([a,b])=>dist(p.x,p.y,a,b)<78);
    if(house>=0){
      const q=forestHouses[house];setAct(t(q[2],q[3]),()=>camp.visit(house));return;
    }
    if(camp.evening()){setAct(null);return;}
    if(S.grove===1||camp.twins()){
      const mirror=this.mirror();
      const radius=camp.twins()?65:36;
      const aligned=d<radius&&dist(mirror.x,mirror.y,mirror.tx,mirror.ty)<radius;
      this.hold=aligned&&!p.moving?this.hold+dt:0;
      if(this.hold>=1.15){
        if(camp.twins()){
          S.sharedSeal=true;Save.now(1);this.refresh();
          talk([['hero','Энэ удаа бид хоёрын хооронд толь байсангүй.','This time there was no glass between us.'],
            ['guuba','Чи өөрөөсөө зугтахаа больжээ. Одоо галын дэргэд сууя.','You stopped running from yourself. Let’s sit by the fire.']]);
        }else this.advance();
      }
    }else if(S.grove===5&&Math.min(dist(p.x,p.y,1337,510),dist(p.x,p.y,1643,510))<59){
      setAct(t('С.Гууба?','Guuba?'),()=>toast(t('Энэ бол тусгал. Мөр үлдээсэн муурыг ол!','A reflection! Look for the cat with footprints.')));
    }else if(d<78){
      const verbs=[['Цас арчих','Brush snow'],null,['Толь эргүүлэх','Turn mirrors'],['Гүүрээр гарах','Cross bridge'],['Тулалдах','Duel'],['Ярих','Talk'],['Үлгэр ярих','Tell story'],['Буцах','Return']];
      setAct(t(...verbs[S.grove]),()=>this.interact());
    }
    else setAct(null);
  },
  mirror(){
    const [x,y]=camp.target(),p=this.p;
    if(camp.twins())return {x:2*x-p.x,y:p.y,tx:x,ty:y};
    return {x:2*(x+95)-p.x,y:p.y,tx:x+190,ty:y};
  },
  landmarks(c,T){
    // Moon cage, wooden crossing and the sentry's eye.
    const solid=window.Scenery,caged=solid?.moon(c);
    c.save();c.translate(880,915);
    if(!caged)disc(c,0,-50,42,52,'#183557',4);
    if(!caged)for(const x of [-22,0,22])rr(c,x-3,-94,6,88,3,'#95bdcf',2);
    if(S.grove<=2)text(c,'✨',0,-52+5*Math.sin(T*3),32);
    c.restore();
    const planks=solid?.bridge(c);
    if(!planks)disc(c,1255,1120,191,116,'#172849',0);
    if(!planks)for(let i=0;i<18;i++){
      const x=1057+i*23;
      rr(c,x,1078+Math.sin(i)*3,23,82,5,i%2?'#ab7352':'#ca9169',3);
      for(const y of [1086,1153])disc(c,x+10,y,3,3,'#573b44',0);
    }
    if(this.crossing){
      const X=this.p.x,Y=977;
      if(!solid?.eye(c,X,Y,this.watching)){
      disc(c,X,Y,48,31,'#15203a',4);
      disc(c,X,Y,39,this.watching?22:4,this.watching?'#ff666b':'#71ffc6',0);
      if(this.watching)disc(c,X,Y,8,19,'#261332',0);
      }
      text(c,'✨',X+65,1060+Math.sin(T*5)*6,27);
    }
    if(S.grove===4){
      c.save();c.globalAlpha=.84;
      drawCat(c,'har',1510,925,.65,{t:T,pose:{mouth:'flat',brow:.8}});
      c.restore();text(c,'✦',1510,790,30,'#ef8dff');
    }
  },
  terrain(){
    if(this.land)return this.land;
    const art=el0(2200,1740),c=art.getContext('2d');
    const g=c.createLinearGradient(0,0,1850,1740);
    g.addColorStop(0,'#182349');g.addColorStop(.55,'#195463');g.addColorStop(1,'#352557');
    c.fillStyle=g;c.fillRect(0,0,2200,1740);c.translate(200,200);
    let seed=791;
    const rand=()=>((seed=seed*16807%2147483647)/2147483647);
    for(let i=0;i<2700;i++){
      const x=rand()*2200-200,y=rand()*1740-200;
      disc(c,x,y,rand()*38,rand()*12,i%2?'#7fdcb311':'#11153820',0);
    }
    const path=new Path2D('M110 1200 Q190 1040 350 1010 C610 980 388 660 620 630 Q920 655 880 915 Q900 1100 1060 1120 L1450 1120 Q1540 1100 1510 925 L1490 510 Q1470 225 1130 350');
    c.lineCap='round';
    for(const [w,col] of [[158,'#162f4755'],[123,'#78d4b322'],[96,'#a0dbbf22'],[65,'#d7e1bc12']]){
      c.strokeStyle=col;c.lineWidth=w;c.stroke(path);
    }
    c.lineWidth=44;c.strokeStyle='#b6dbcd24';
    c.stroke(new Path2D('M620 630 Q470 590 380 430 Q740 400 925 620 L880 915 M1510 925 L1660 775 Q1300 540 925 620 L800 295 L1130 350'));
    for(let i=0;i<550;i++){
      const x=rand()*2100-150,y=rand()*1640-150;
      for(let j=0;j<4;j++)disc(c,x+rand()*17,y+rand()*12,2,3,i%3?'#78c9b8':'#cd9ddd',0);
    }
    for(let i=0;i<215;i++){
      const x=rand()*2110-155,y=rand()*1610-145;
      c.lineWidth=240;
      if(c.isPointInStroke(path,x+200,y+200)||[...groveStops,...forestHouses,twinSeal].some(([a,b])=>dist(x,y,a,b)<175))continue;
      const h=80+rand()*145;
      disc(c,x,y,54,19,'#11153380',0);
      c.save(); c.translate(x,y); c.scale(h/220,h/220);
      c.drawImage(World.tree([i,0,i%3===0?3:1]),-95,-222,TREEW,TREEH);
      c.restore();
    }
    // A translucent canopy tint keeps the moonlit route readable.
    c.fillStyle='#17335a44';c.fillRect(-200,-200,2200,1740);
    for(let i=0;i<66;i++){
      const x=rand()*2100-150,y=rand()*1600-150,r=rand()*65+28;
      const mist=c.createRadialGradient(x,y,0,x,y,r);
      mist.addColorStop(0,i%2?'#63efdb32':'#9992ff26');mist.addColorStop(1,'#84ceff00');
      c.fillStyle=mist;c.fillRect(x-r,y-r,r*2,r*2);
    }
    return this.land=art;
  },
  draw(){
    const c=cx,p=this.p,T=G.t,z=clamp(Math.min(W/490,H/760),.58,1.45);
    const [x,y]=this.crossing?[1450,1120]:camp.target(),d=dist(x,y,p.x,p.y),posing=PhotoMode.active();
    const search=S.grove===5&&!camp.evening()&&d<235;
    c.fillStyle='#192849'; c.fillRect(0,0,W,H);
    c.save();
    if(posing)PhotoMode.frame(c,W/2,H*.55-51*z);
    c.translate(W/2,H*.55);c.scale(z,z);c.translate(-p.x,-p.y);
    // Reflect the woods across the east and west edges on wide displays.
    const land=this.terrain(), left=Math.floor((p.x-W/(2*z)+200)/land.width);
    const right=Math.floor((p.x+W/(2*z)+200)/land.width);
    const top=p.y-H*.55/z,bottom=top+H/z;
    const projected=window.meshGame?.ground(c,p.x-W/(2*z),top,W/z,H/z,tile=>{
      for(let n=left;n<=right;n++){
        for(let j=Math.floor((top+200)/land.height);j<=Math.floor((bottom+200)/land.height);j++)
          tile('forest'+n+','+j,land,n*land.width-200,j*land.height-200,land.width,land.height,n%2,j%2);
      }
    });
    if(!projected)for(let n=left;n<=right;n++){
      c.save();c.translate(-200+n*land.width,-200);
      if(n%2){c.translate(land.width,0);c.scale(-1,1);}
      c.drawImage(land,0,0);
      // Extend the treeline beyond the playable north and south boundaries.
      for(const edge of [0,land.height]){
        c.save(); c.translate(0,edge); c.scale(1,-1);
        c.drawImage(land,0,-edge);
        c.restore();
      }
      c.restore();
    }
    if(camp.evening()){
      c.fillStyle='#12103964';c.fillRect(p.x-W/z,p.y-H/z,2*W/z,2*H/z);
    }
    camp.houses(c,T);
    this.landmarks(c,T);
    for(let i=0;i<2;i++){
      const [a,b]=groveStops[i];
      if(i===0)for(let j=0;j<6;j++)text(c,'🐾',a-j*14,b+j*10,21,'#d3feff',null);
      if(i===1){
        const X=a+95,Y=b;
        disc(c,X,Y,158,130,'#5de2ff30',0);
        disc(c,X,Y,148,120,'#173757',0);
        c.strokeStyle='#97f7fd';c.lineWidth=3;c.setLineDash([7,8]);c.beginPath();
        c.moveTo(X,Y-119);c.lineTo(X,Y+119);c.stroke();c.setLineDash([]);
        if(i<S.grove)text(c,'✦',X,Y,48,'#6affa7');
      }
    }
    const fire=c.createRadialGradient(1130,220,0,1130,220,170);
    fire.addColorStop(0,'#ffc060b0');fire.addColorStop(1,'#ff780000');
    c.fillStyle=fire;c.fillRect(960,50,340,340);
    if(!window.Scenery?.fire(c,1130,256,T)){
    for(let j=0;j<9;j++)disc(c,1130+Math.sin(j*.7)*38,245+Math.cos(j*.7)*16,12,9,'#696687',3);
    for(let j=0;j<5;j++)disc(c,1108+j*11,225,12,16+11*Math.sin(T*6+j),j%2?'#ffcc57':'#ff8044',0);
    }
    if(S.grove===5&&!camp.evening()){
      // The real Guuba leaves tracks. His mirror doubles copy the player.
      for(const side of [-1,1]){
        c.save();c.globalAlpha=.52;
        drawCat(c,'guuba',1490+side*153,510,.48,{t:T,act:p.moving?'walk':'sit',m:T*13,flip:!p.flip});
        c.restore();
      }
      for(let i=0;i<6;i++)text(c,'🐾',1470-14*i,545+14*i,18,'#b8ece5',null);
    }
    if(S.grove===5&&!camp.evening())text(c,'⭐',1448,564,20);
    if(S.grove>=5&&!camp.evening()&&!forestDone())drawCat(c,'guuba',S.grove===5?1490:1210,S.grove===5?510:300,.51,{t:T,flip:true,pose:{mouth:'smile'}});
    const together=camp.twins(),puzzle=S.grove===1||together, radius=together?65:36;
    if(puzzle){
      const m=this.mirror();
      if(!together)disc(c,m.tx,m.ty,37,30,'#47cde995',0);
      c.save();c.globalAlpha=.66;
      drawCat(c,'hero',together&&Math.abs(m.x-p.x)<60?x+(p.x<=x?31:-31):m.x,m.y,.53,{t:T,act:p.moving?'walk':'sit',flip:!p.flip,m:T*13});
      c.restore();
    }
    if(!posing){
      if(!search){
      disc(c,x,y,puzzle?radius:47,puzzle?radius:28,'#ffe25a40',0);
      c.strokeStyle='#ffd358';c.lineWidth=4;c.beginPath();c.ellipse(x,y,puzzle?radius:47,puzzle?radius:28,0,0,7);c.stroke();
      }
      if(!S.gone)drawCat(c,'har',p.x+(p.flip?86:-86),p.y+10,.39,{t:T,flip:p.flip,pose:{mouth:'smile'}});
      if(forestDone())drawCat(c,'guuba',p.x+(p.flip?-86:86),p.y+10,.39,{t:T,flip:!p.flip});
      drawCat(c,'hero',together&&Math.abs(p.x-x)<30?x+(p.x<=x?-30:30):p.x,p.y,.53,{t:T,act:p.moving?'walk':'sit',flip:p.flip,m:T*13});
    }else PhotoMode.group(c,p.x,p.y,.53,T);
    for(let i=0;i<76;i++){
      c.globalAlpha=.45+.32*Math.sin(i+T*2);
      disc(c,p.x+((i*271-p.x%1200+2400)%1200)-600+Math.sin(i+T)*12,p.y+((i*157-p.y%1100+2200)%1100)-550+Math.cos(T+i)*9,2.4,2.4,'#fff3a1',0);
    }
    c.restore();
    if($('layer').children.length)return;
    const a=Math.atan2(y-p.y,x-p.x),r=Math.min(d*z,Math.min(W*.34,H*.23,147));
    const X=W/2+Math.cos(a)*r,Y=H*.55+Math.sin(a)*r;
    if(search)text(c,t('Одтой мөрийг хай','Find the star print'),W/2,H*.55-135*z,17,'#ffe270');
    else if(d>(puzzle?radius:78)){
      c.save();c.translate(X,Y);c.rotate(a);
      blob(c,'M18 0 L-12 -13 L-6 0 L-12 13Z','#ffd358',4);c.restore();
      text(c,Math.ceil(d/10)+' м',X,Y+29,15);
    }else if(puzzle)text(c,t('Зогс','Hold still')+' · '+Math.floor(this.hold/1.15*100)+'%',W/2,H*.55-138*z,19,'#ffdb62');
    drawJoy();
  }
};

const GROVE_GATE=[1503,1266];
$('grove').onclick=()=>scene===Forest?Forest.route():scene===Desert?Desert.route():scene===Sea?Sea.route():scene===Fire?Fire.route():scene===Steppe?Steppe.route():talUnlocked()?enterSteppe():volUnlocked()?enterFire():seaUnlocked()?enterSea():desertUnlocked()?enterDesert():enterGrove();
function forestGate(c,x,y,T){
  c.save();c.translate(x,y-10);
  disc(c,0,-57,46,67,'#292348',6);
  disc(c,0,-57,37,59,'#308789',3);
  for(let i=0;i<10;i++){
    const a=T*.45+i*.628;
    disc(c,29*Math.sin(a),-57+47*Math.cos(a),3,4,'#92ffe1',0);
  }
  text(c,'✦',0,-55,42,'#ffd56a');
  text(c,t('Толин ой','Mirror Forest'),0,-143,21);
  c.restore();
}
