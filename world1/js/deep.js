// Мөсөн далай, chapters 3 to 9: the market of lost things, the slide, one fish, the dive, the sword that will not move, the Tusk Lord, the Star Sword.
// S.loot: things taken from the market (bits). S.gave: things returned (bits). S.hole: empty holes tried in the storm (bits). S.star: the Star Sword is his.
const MARKET=[1450,1000],CAVE=[1450,390],SEA_STALLS=[[1290,930,40],[1610,930,40],[1370,1090,40],[1530,1090,40],[1190,1090,40],[1710,1090,40],[1450,880,40],[1450,310,62]];
const SEA_LAMPS=[[2060,1060],[2300,760],[2700,960],[3060,1200],[2440,1580]];
const lostThings=[[1230,820,'🧤'],[1450,760,'🎵'],[1670,820,'👓']],lostHomes=[[2990,1000,0],[2140,560,1],[500,480,2]];
const harHurt=()=>S.sea>16&&S.sea<20&&!!S.inSea;
const lostNext=()=>{const p=Sea.p;return lostThings.map((q,i)=>[lostHomes[i][0],lostHomes[i][1],q[2],i]).filter(q=>!(S.gave>>q[3]&1)).sort((a,b)=>dist(a[0],a[1],p.x,p.y)-dist(b[0],b[1],p.x,p.y))[0];};
const seaLight=n=>n===17||n===18?['#8f9fcc','#a9b2d6','#b7b6d2']:n===19?['#7683c2','#8f93cb','#b99fc0']:n>24?['#fff0dc','#ffeedd','#ffd8c0']:['#c9d4ff','#e9dcf6','#ffdccf'];
const seaHints=[
  ['Зах баруун зүгт, хуучин нимгэн мөсний голд. Мөс одоо зузаарсан.','The market is to the west, in the middle of the old thin ice. It has thickened since.'],
  ['Дэнлүүний гэрэлд бүү ор. Лангууны ард нуугд.','Keep out of the lantern light. Hide behind the stalls.'],
  ['Юм бүр өөрийн эзэнтэй. Шар сумыг дага.','Every thing has an owner. Follow the yellow arrow.'],
  ['Үнэгний ахлагч захын үүдэнд ганцаараа сууж байна.','The fox chief is sitting alone at the market gate.'],
  ['Бүгд том мөсөн хаалганы дэргэд хүлээж байна.','Everyone is waiting by the big ice arch.'],
  ['Завин дээр шөл буцалж байна.','Soup is boiling on the boat.'],
  ['Хар баруун зүгт, хуучин нүхээ мэднэ гэсэн.','Har says he knows an old fishing spot to the west.'],
  ['Мөргөвөл Хар даарна. Замдаа галын дэргэд зогсож дулаацуул.','Bumps make Har colder. Stop at a fire on the way to warm him.'],
  ['Загастай нүх бүлтэлзэж дуугардаг. Ойртох тусам чанга.','The hole with the fish goes blup. The closer, the louder.'],
  ['Гал, хөнжил, шөл. Аль нь ч дуусаж болохгүй.','Fire, blanket, soup. None of them may run out.'],
  ['Агаар дуусахаас өмнө дараагийн нүхэнд хүр.','Reach the next hole before your air runs out.'],
  ['Мөсөн агуй хойд зүгт гэрэлтэж байна.','The ice cave is glowing in the north.'],
  ['Гурван цагираг. Одны гэрэл голд нь хүрэх ёстой.','Three rings. The starlight must reach the middle.'],
  ['Түүний шидсэн юмыг буцааж шид.','Throw back what he throws at you.'],
  ['Тэр живж байна!','He is sinking!'],
  ['Өглөө болж байна. Бүгд завин дээр.','Morning is coming. Everyone is on the boat.'],
  ['Далай тайван байна. Самбараас ажил хийж, дахин гулгаж болно.','The sea is calm. Do jobs from the board, or race again.']
];
const seaChapters=[[10,3,'Гээсэн юмсын зах','The market of lost things','Бүх юм эзэнтэй','Everything belongs to someone'],[14,4,'Их гулгалт','The great slide','Хэнд ч тоормос байхгүй','Nobody has brakes'],[16,5,'Нэг загас','One fish','Шуурга ойртож байна','A storm is coming'],[20,6,'Мөсөн доогуур','Under the ice','Амьсгалаа ав','Take a deep breath'],[21,7,'Хөдөлдөггүй сэлэм','The sword that will not move','Нэг, хоёр, гурав…','One, two, three…'],[23,8,'Соёот ноён','The Tusk Lord','Юу ч буцааж өгөөгүй нэгэн','He never gave anything back'],[24,9,'Од сэлэм','The Star Sword','Өгөх гэж ирсэн нэгэн','The one who came to give']];

Object.assign(Sea,{
  deepEnter(){
    const n=S.sea;this.seen=0;this.catches=0;this.heat=100;this.quip=3;this.hot=null;this.hold=0;this.fromDive=0;
    for(const [from,ch,mn,en,a,b] of seaChapters)if(n===from&&S.seaSeen<ch){S.seaSeen=ch;Card.show(t(`4/6 · ${ch}-р бүлэг`,`4/6 · Chapter ${ch}`),t(mn,en),t(a,b));Save.now(1);}
  },
  step(n){if(S.sea>=n)return;S.sea=n;Save.now(1);this.refresh();this.deepEnter();toast($('goal').textContent);},
  reward(fish,pearl){gain({fish,food:30,warm:30,en:30});this.pay(pearl);Snd.win();toast(`+${fish} 🐟 · +${pearl} 🫧`);},
  sealAway(){return S.sea===14||S.sea>20&&S.sea<25;},
  deepCount(){const n=S.sea,b=v=>(v&1)+(v>>1&1)+(v>>2&1);return n===11?` · ${b(S.loot)}/3`:n===12?` · ${b(S.gave)}/3`:n===17?` · 🔥${Math.ceil(this.heat??100)}%`:'';},
  deepTarget(){
    const n=S.sea,p=this.p,q=seaStops[n],near=l=>l.sort((a,b)=>dist(a[0],a[1],p.x,p.y)-dist(b[0],b[1],p.x,p.y))[0];let a=null;
    if(n===11)a=near(lostThings.filter((_,i)=>!(S.loot>>i&1)));if(n===12)a=lostNext();if(n===18)a=near(SEA_HOLES.filter((_,i)=>!(S.hole>>i&1)));
    return a?[a[0],a[1],q[2],q[3]]:q;
  },
  // A told scene: a painted stage and one line at a time. The last button closes it.
  story(title,lead,lines,paint,last,done){
    const s=this.panel(title,lead),v=this.stage(),c=v.getContext('2d'),status=el('p','lead'),q=this.mini={panel:s,i:0,u:0,n:lines.length};
    const b=btn(t('Цааш','Next'),'go',()=>q.next());const show=()=>{status.textContent=t(...lines[q.i]);if(q.i===lines.length-1)b.textContent=last;};
    q.next=()=>{if(q.i<lines.length-1){q.i++;q.u=0;show();Snd.tone([392,440,494,523,587,659,698,784][q.i%8],.9,'sine',.08);}else{this.mini=null;layer();done();}};
    q.tick=dt=>{q.u=Math.min(1,q.u+dt);paint(c,q,G.t);};show();s.append(v,status,b);q.tick(0);
  },
  sky(c,a,b,snow='#eef9ff'){const g=c.createLinearGradient(0,0,0,300);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(0,0,560,300);if(snow)blob(c,'M-10 236 Q140 214 292 232 Q430 216 570 236 L570 310 L-10 310Z',snow,4);},

  // ---------- chapter 3: the market ----------
  foxAt(i,T=G.t){
    if(i===2){const a=T*.6;return {x:1450,y:1060+Math.sin(a)*110,dx:0,dy:Math.sign(Math.cos(a))};}
    const a=T*(i?.5:.58)+i*2.1;return {x:1450+Math.sin(a)*235,y:i?795:1010,dx:Math.sign(Math.cos(a)),dy:0};
  },
  foxes(){const b=S.loot;return (b&1)+(b>>1&1)+(b>>2&1)>1?3:2;},
  // Lit by the lantern: in front, close enough, and no stall in between.
  lit(f,x,y){
    const ax=x-f.x,ay=(y-f.y)*1.3,d=Math.hypot(ax,ay);if(d>205||d>1&&(ax*f.dx+ay*f.dy)/d<.86)return d<34;
    return !SEA_STALLS.some(([a,b])=>{const u=clamp(((a-f.x)*(x-f.x)+(b-f.y)*(y-f.y))/((x-f.x)**2+(y-f.y)**2||1),0,1);return u>.08&&u<.95&&Math.hypot(f.x+(x-f.x)*u-a,(f.y+(y-f.y)*u-b)*1.3)<38;});
  },
  market(){talk([
    seaSay('fox','Гээсэн юмсын зах! Бээлий, түлхүүр, хүүхэд насны дурсамж! Бүгд хямд. Бүгд таных байсан.','The market of lost things! Mittens, keys, childhood memories! All cheap. All used to be yours.'),
    seaSay('hero','Хэрэв манайх юм бол яагаад төлөх ёстой юм?','If it is ours, why should we pay?',{mouth:'angry'}),
    seaSay('fox','Учир нь чи гээсэн. Бид олсон. Ингэж л зах ажилладаг.','Because you lost it. We found it. That is how a market works.'),
    seaSay('har','Би энд дуршлаа олсонгүй. Гэхдээ нэг хагас бууз харлаа.','I did not find my appetite here. But I did see half a bun.',{mouth:'flat',lid:.3}),
    seaSay('seal','Гурван зүйл сонсоод өг. Дэгдээхэйн бээлий. Аавын бүүвэйн дуу. Цамхагчийн нүдний шил. Эзэд нь одоо ч хайж байгаа.','Three things, listen. A chick’s mitten. A father’s lullaby. The lighthouse keeper’s glasses. Their owners are still looking.'),
    seaSay('hero','Тэгвэл бид хулгайлахгүй. Бид БУЦААНА.','Then we are not stealing. We are RETURNING.')
  ],()=>this.step(11));},
  sneakTick(dt){
    const p=this.p,inside=onSnow(p.x,p.y)&&dist(p.x,p.y,...MARKET)<380;let lit=false;
    if(inside)for(let i=0;i<this.foxes();i++)if(this.lit(this.foxAt(i),p.x,p.y))lit=true;
    this.seen=clamp(this.seen+(lit?dt:-dt*.8),0,1);
    if(lit&&!this.alarm)Snd.tone(880,.12,'square',.07);this.alarm=lit;
    if(this.seen>.5){
      this.seen=0;this.catches++;p.x=1450;p.y=1370;this.v=[0,0];this.trail=[];Snd.bad();
      return toast('🦊 '+t(...pick([['Хөөе! Дараалал тэнд байна!','Hey! The queue is over there!'],['Барих бол төл! Төлөхгүй бол гар!','You touch it, you buy it! Out!'],['Би чамайг харсан. Сүүлийг чинь ч бас.','I saw you. And your tail.']])));
    }
    lostThings.forEach(([x,y,e],i)=>{if(S.loot>>i&1||dist(x,y,p.x,p.y)>46)return;S.loot|=1<<i;Save.now(1);Snd.good();this.pop(e+' ✓',x,y-90);this.refresh();});
    if(S.loot===7&&!inside)talk([
      seaSay('hero','Гурвуулаа! Хэн ч хараагүй.','All three! And nobody saw.',{mouth:'open'}),
      seaSay('har','Би лангууны ард унтаад өнгөрлөө. Хамгийн сайн нуугдах арга.','I hid by falling asleep behind a stall. Best way there is.',{mouth:'smirk',lid:.5}),
      seaSay('seal','Одоо хамгийн сайхан хэсэг нь. Би үүнийг 211 удаа хийсэн.','Now the best part. I have done it 211 times.')],()=>this.step(12));
  },
  giveBack(i){
    const L=[
      [seaSay('penguin','Энэ чинь… манай дэгдээхэйн анхны бээлий! Тэр одоо надаас өндөр болчихсон.','This is… my chick’s very first mitten! He is taller than me now.'),seaSay('penguin','Хуруу нь багтахгүй. Гэхдээ би хадгална. Тэр өдрийг.','It will not fit him. But I will keep it. That day.')],
      [seaSay('penguin','Аавын минь бүүвэйн дуу… Би аяыг нь санадаг байсан ч үгийг нь мартсан байсан.','My father’s lullaby… I remembered the tune, but I had lost the words.'),seaSay('penguin','«Унт даа, унт. Далай ч бас унтдаг.» …Баярлалаа.','“Sleep, little one. Even the sea sleeps.” …Thank you.')],
      [seaSay('penguin','Харагдаж байна! Чи… муур юм уу? Би холоос чамайг том жүрж гэж бодсон.','I can see! You are… a cat? From far away I took you for a big orange.'),seaSay('penguin','Арван жил цамхагаа таамгаар асаасан. Зарим нь зуух байсан байх.','Ten years I have been lighting this lamp by guessing. Some nights it was the stove.')]
    ][i];
    if(i===1)[523,494,440,392].forEach((f,k)=>Snd.tone(f,.7,'sine',.13,k*.45));
    talk(L,()=>{S.gave|=1<<i;this.pay(2);this.refresh();if(S.gave===7)talk([
      seaSay('hero','Тэд надад юу ч төлөөгүй. Гэтэл би баяжсан юм шиг байна.','They paid me nothing. So why do I feel rich?',{mouth:'smile'}),
      seaSay('seal','Тийм ээ. Яг тэр. Би үүнийг тайлбарлах гэж гурван жил болсон.','Yes. That. I have been trying to explain it for three years.'),
      seaSay('guuba','Үнэгний ахлагч захын үүдэнд ганцаараа сууж байна. Уйлж байх шиг…','The fox chief is sitting alone at the gate. I think she is crying…')],()=>this.step(13));});
  },
  chief(){talk([
    seaSay('fox','Та нар миний барааг авчихсан. Одоо тэд бүгд инээж байна. Би цонхоор харлаа.','You took my goods. And now they are all smiling. I saw it through the window.'),
    seaSay('hero','Чи өөрөө юу гээсэн юм бэ?','What did YOU lose?'),
    seaSay('fox','…Ээжийн минь дээлний улаан товч. Энэ бүх овоолгыг би түүнийг хайж цуглуулсан. Нэг ч удаа олоогүй.','…The red button from my mother’s coat. I gathered this whole pile looking for it. I never found it.'),
    seaSay('har','Том овоолго байна. Сайн унтаж болох.','That is a big pile. You could sleep well in it.',{mouth:'flat',lid:.4}),
    seaSay('hero','Хамтдаа хайя.','Let us look together.')],()=>this.heap());},
  // Hot and cold: every thing you lift says how near the button is.
  heap(){
    const s=this.panel(t('Том овоолго','The big pile'),t('Юм өргөж хар. 🔥 халуун бол товч ойрхон, ❄️ хүйтэн бол хол.','Lift something. 🔥 hot means the button is near, ❄️ cold means far.')),grid=el('div','seaPipes'),status=el('p','lead'),E=['🧤','🧦','🔔','🎩','🪁','🧸','☂️','👢','🎻','✉️','🧣','🎈','🕯️','🥄','🧢','🗝️'];
    const q=this.mini={panel:s,round:0,at:0,left:6};let cells=[];
    const deal=()=>{q.at=Math.random()*16|0;q.left=6;const mix=[...E].sort(()=>Math.random()-.5);cells=mix.map((e,i)=>{const b=btn(e,'heapCell',()=>q.dig(i));b.setAttribute('aria-label',t('Юм ','Thing ')+(i+1));return b;});grid.replaceChildren?.(...cells);status.textContent=(q.round?t('🪡 Одоо зүү хэрэгтэй. Оёхын тулд.','🪡 Now a needle. To sew it on.'):t('🔴 Улаан товч хаана байна?','🔴 Where is the red button?'))+` · ${q.left}`;};
    q.dig=i=>{
      if(q.won||cells[i].disabled)return;const d=Math.max(Math.abs(i%4-q.at%4),Math.abs((i/4|0)-(q.at/4|0)));cells[i].disabled=true;q.left--;
      if(!d){cells[i].textContent=q.round?'🪡':'🔴';Snd.good();q.round++;q.won=true;status.textContent=t('ОЛДЛОО!','FOUND IT!');setTimeout(()=>{if(!s.isConnected)return;q.won=false;if(q.round<2)return deal();this.mini=null;layer();this.sewn();},1100);return;}
      cells[i].textContent=['','🔥','🌤️','❄️'][d];Snd.tone([0,700,480,300][d],.15,'triangle',.13);
      if(q.left<=0){status.textContent=t('Овоолго нурчихлаа! Дахиад.','The pile fell over! Again.');q.won=true;setTimeout(()=>{if(s.isConnected){q.won=false;deal();}},1100);}else status.textContent=[ '',t('🔥 Халуун! Яг хажууд нь','🔥 Hot! Right beside it'),t('🌤️ Бүлээн','🌤️ Warm'),t('❄️ Хүйтэн','❄️ Cold')][d]+` · ${q.left}`;
    };
    s.append(grid,status);deal();
  },
  sewn(){this.story(t('Улаан товч','The red button'),t('Захын дэнлүүнүүд нэг нэгээрээ унтарч байна.','One by one, the market lanterns burn low.'),[
    ['Ахлагч товчийг атгаад удаан дуугарсангүй.','The chief held the button and said nothing for a long time.'],
    ['Үнэг: «Ээж минь хүйтэнд намайг дээлэндээ оруулдаг байсан. Энэ товчоор хаадаг байсан.»','Fox: “When it was cold, my mother buttoned me inside her coat. With this one.”'],
    ['Ёондон товчийг хүзүүвчинд нь оёж өглөө. Эмээ шигээ, ✕✕ ―','Yoondon sewed it to her scarf. The way Grandma did it: ✕✕ ―'],
    ['Үнэг: «Маргаашаас энд үнэ байхгүй. Зөвхөн нэр байна. „Энэ хэнийх вэ?“»','Fox: “From tomorrow there are no prices here. Only names. ‘Whose is this?’”'],
    ['Хар: «Тэгвэл тэр хагас бууз… минийх.»','Har: “In that case, that half bun… is mine.”']
  ],(c,q,T)=>{
    this.sky(c,'#2c2f66','#8a6a9c','#d9e6f7');for(const x of [70,210,350,490])for(const y of [54]){line(c,[[x,0],[x,y-14]],3,'#3b2a4a');disc(c,x,y,14,17,q.i>2?'#ffe07c':'#ffb35c',4);const g=c.createRadialGradient(x,y,4,x,y,70);g.addColorStop(0,'rgba(255,200,110,.4)');g.addColorStop(1,'rgba(255,170,80,0)');c.fillStyle=g;c.fillRect(x-70,y-70,140,140);}
    Floats.draw(c,'stall',470,246,.9);fox(c,300,280,.86,{t:T,k:3,sad:q.i<3,button:q.i>1,talk:q.i===1||q.i===3});drawCat(c,'hero',180,284,.5,{t:T,act:'sit',pose:{mouth:q.i>1?'smile':'flat'}});drawCat(c,'har',80,286,.42,{t:T,pose:{mouth:'flat',lid:.3}});
    if(q.i<2)disc(c,300,196+Math.sin(T*2)*3,9,9,'#e2483d',4);if(q.i>3)bz(c,112,280,.8);
  },t('Найзууд болъё','Friends, then'),()=>{this.reward(10,8);this.step(14);});},

  // ---------- chapter 4: the slide ----------
  startLine(){talk([
    seaSay('fox','Жилд нэг удаа бид ууланаас далай хүртэл гулгадаг. Дүрэм ганц: чаргаар болохгүй. ГЭЭСЭН юмаар.','Once a year we slide from the mountain to the sea. One rule: no sleds. Only LOST things.'),
    seaSay('hero','Надад хайруулын таваг оногдлоо.','I got a frying pan.',{mouth:'open'}),
    seaSay('guuba','Надад том малгай.','I got a big hat.'),
    seaSay('seal','Надад миний гэдэс.','I have my belly.'),
    seaSay('har','Би оролцохгүй. Би энд хэвтэнэ. Налуу газар.','I am not racing. I will lie down here. On the slope.',{mouth:'flat',lid:.5}),
    seaSay('hero','Хар аа, чи хөдөлж байна.','Har, you are moving.')],()=>go(Slide));},
  supper(){this.story(t('Дөрвүүлээ','The four of them'),t('Гулгалтын дараах орой. Хэн ч яарахгүй.','The evening after the slide. Nobody is in a hurry.'),[
    ['Хар бүтэн замыг унтаж туулжээ. Тэр үүнийг ялалт гэж үзэж байна.','Har slept the whole way down. He calls it a win.'],
    ['Гууба малгайгаа тайлсангүй. «Энэ малгай бид хоёр одоо салахгүй.»','Guuba would not take off the hat. “This is between the two of us now.”'],
    ['Хав анх удаа юмаа тоолохоо мартжээ.','For the first time, the seal forgot to count his things.'],
    ['Ёондон: «Би өнөөдрийг гээхгүй.»','Yoondon: “I am not going to lose today.”'],
    ['Хар: «Гээвэл яах вэ. Энд урсаад ирнэ.»','Har: “And if you do? It will drift back here.”']
  ],(c,q,T)=>{
    this.sky(c,'#1b2458','#7f5f9c','#dfeaf8');for(let i=0;i<4;i++){c.save();c.globalAlpha=.32;c.globalCompositeOperation='lighter';c.fillStyle=['#4affb5','#6ab8ff','#ff8adf','#8affe0'][i];c.beginPath();c.moveTo(0,40+i*16);for(let x=0;x<=560;x+=40)c.lineTo(x,40+i*16+Math.sin(x*.012+T*.6+i)*22);for(let x=560;x>=0;x-=40)c.lineTo(x,64+i*16+Math.sin(x*.012+T*.6+i)*22);c.fill();c.restore();}
    Floats.draw(c,'boat',440,246,.62);Floats.draw(c,'fire',280,272,.9);Desert.flame(c,280,260,.9,T);
    drawCat(c,'har',130,280,.44,{t:T,act:q.i<1?'sleep':undefined,pose:{mouth:'smile',lid:.3}});drawCat(c,'hero',206,286,.5,{t:T,act:'sit',pose:{mouth:'smile'}});drawCat(c,'guuba',356,286,.42,{t:T,pose:{mouth:'smile'}});blob(c,'M330 226 L384 226 L376 196 L340 196Z','#5b3350',4);seal(c,450,290,.62,{t:T,flip:1,talk:q.i===2});
    if(q.i>2)for(let i=0;i<8;i++)disc(c,(i*83+T*12)%560,30+i*37%90,2.4,2.4,'#fff8dc',0);
  },t('Сайхан унтаарай','Sleep well'),()=>{gain({food:100,en:100,warm:100});this.pay(6);this.step(16);});},

  // ---------- chapter 5: one fish ----------
  crack(){this.story(t('Загасчид','The fishermen'),t('Өглөө эрт. Мөс сонин чимээгүй.','Early morning. The ice is strangely quiet.'),[
    ['Хар: «Би загастай ярьж чаддаг. Тэд хариулдаггүй. Гомдсон байх.»','Har: “I can talk to fish. They never answer. I think they are offended.”'],
    ['Ёондон: «Чи тэдний тавыг идсэн шүү дээ.»  Хар: «Тэгвэл мэдээж.»','Yoondon: “You ate five of them.”  Har: “That would explain it.”'],
    ['Тэгтэл мөс дуулж эхэллээ. Маш чанга.','Then the ice began to sing. Very loud.'],
    ['Хар: «Хүү минь. БҮҮ ХӨДӨЛ.»','Har: “My boy. DO NOT MOVE.”'],
    ['Урт хар гар түүнийг түлхэв. Ёондон цасан дээр хүртэл гулгалаа. Мөс Харын доор цөмөрлөө.','A long black arm pushed him. Yoondon slid all the way to the snow. The ice broke under Har.'],
    ['Ёондон Эмээгийн ороолтыг шидэв. «БАРЬ!» Хар барилаа.','Yoondon threw him Grandma’s scarf. “GRAB IT!” Har did.'],
    ['Хар: «Ус дулаан байна.»  «Худлаа.»  «Тийм ээ. Худлаа.» Гар нь чичирч байв.','Har: “The water is warm.”  “Liar.”  “Yes. Liar.” His hand was shaking.']
  ],(c,q,T)=>{
    const i=q.i,sh=i===2||i===3?Math.sin(T*50)*2:0;c.save();c.translate(sh,0);this.sky(c,i<2?'#a8c8ea':'#6f86b8',i<2?'#f2e6f0':'#c3cfe6','#dff0fb');
    disc(c,330,262,i>3?104:44,i>3?34:18,'#1f5f8f',5);if(i>1)for(let k=0;k<9;k++){const a=k*.7,r=i>3?150:90+q.u*60;line(c,[[330+Math.cos(a)*50,262+Math.sin(a)*18],[330+Math.cos(a+.1)*r*.7,262+Math.sin(a+.1)*r*.22],[330+Math.cos(a)*r,262+Math.sin(a)*r*.3]],3,'#4a86b0');}
    const hx=i<4?250:i===4?250-q.u*160:90;drawCat(c,'hero',hx,284,.52,{t:T,flip:0,act:i===4?'duck':i>4?'fight':'sit',pose:{mouth:i>2?'open':'smile'}});
    if(i<4)drawCat(c,'har',420,284,.48,{t:T,flip:1,pose:{mouth:i>2?'open':'flat',lid:i>2?0:.3}});else{const y=i===4?300-q.u*20:i===5?290:276,x=i>5?200:330;c.save();if(i<6){c.beginPath();c.rect(0,0,560,268);c.clip();}drawCat(c,'har',x,i<6?y+52:284,.48,{t:T,flip:1,pose:{mouth:i>5?'flat':'open',lid:i>5?.5:0}});c.restore();if(i===5){c.strokeStyle=OUT;c.lineWidth=12;c.beginPath();c.moveTo(118,236);c.quadraticCurveTo(210,200+Math.sin(T*9)*5,308,240);c.stroke();c.strokeStyle='#e2483d';c.lineWidth=7;c.stroke();}if(i>5)for(let k=0;k<4;k++){const u=(T*1.4+k/4)%1;disc(c,176+k*16,200+u*76,3,5,'#6fc6f0',1.5);}}
    c.restore();
  },t('Би чамайг завь хүргэнэ','I will get you to the boat'),()=>{this.step(17);this.p.x=560;this.p.y=1040;this.v=[0,0];this.trail=[];});},
  haulTick(dt){
    const p=this.p;this.heat=clamp(this.heat+(nearSeaFire(p.x,p.y)?22:-3.6)*dt,0,100);this.quip-=dt;
    if(this.quip<=0){this.quip=7;this.pop('«'+t(...pick([['Зүүн тийш. Үгүй, нөгөө зүүн.','Left. No, the other left.'],['Би хүнд биш. Би гүн гүнзгий.','I am not heavy. I am deep.'],['Чи сайн чирдэг юм байна.','You are good at pulling.'],['Тэр үүл бууз шиг байна.','That cloud looks like a bun.'],['Унтаагүй ээ. Нүдээ амрааж байна.','Not asleep. Resting my eyes.']]))+'»',p.x-60,p.y-120);}
    if(this.heat<=0){this.heat=100;p.x=560;p.y=1040;this.v=[0,0];this.trail=[];Snd.bad();toast(t('🥶 Хар хэт даарлаа. Галын дэргэд дулаацуулаад дахин эхэл.','🥶 Har got too cold. Start again, and warm him by a fire.'));}
  },
  boatHar(){talk([
    seaSay('har','Би нэг загас идчихвэл зүгээр болно. Эсвэл хоёр.','I will be fine after one fish. Or two.',{mouth:'flat',lid:.6}),
    seaSay('seal','Агуулах хоосон. Шуурга нүхнүүдийг хөлдөөчихсөн.','The larder is empty. The storm froze the holes shut.'),
    seaSay('guuba','Би галыг харъя. Чи загас ол. Нэг ч хамаагүй.','I will mind the fire. You find fish. Even one will do.'),
    seaSay('hero','Чи намайг өдөр бүр хооллодог байсан. Өнөөдөр миний ээлж.','You used to feed me every day. Today it is my turn.')],()=>{S.hole=0;this.step(18);});},
  stormTick(dt){
    const p=this.p;this.hot??=SEA_HOLES.map((q,i)=>[dist(...q,p.x,p.y),i]).filter(q=>!(S.hole>>q[1]&1)).sort((a,b)=>b[0]-a[0])[Math.random()*2|0]?.[1]??SEA_HOLES.findIndex((_,i)=>!(S.hole>>i&1));
    const d=dist(...SEA_HOLES[this.hot],p.x,p.y);this.near_=clamp(1-d/900,0,1);this.tune-=dt;if(this.tune<=0){this.tune=1.5-.9*this.near_;Snd.tone(170+this.near_*130,.16,'sine',.04+.2*this.near_,0,190);}
    const i=SEA_HOLES.findIndex((q,i)=>!(S.hole>>i&1)&&dist(...q,p.x,p.y)<66),still=i>=0&&Math.hypot(...this.v)<40;this.hold=still?this.hold+dt:0;if(this.hold<1.1)return;this.hold=0;
    if(i!==this.hot){S.hole|=1<<i;Save.now(1);Snd.tone(260,.3,'triangle',.12,0,-90);this.pop(['🥾','🧦','🪣','🧊','📯'][i],p.x,p.y-110);return toast(t(...[['Гутал. Зүүн хөлийнх. Хар идэхгүй байх.','A boot. For the left foot. Har would not eat it. Probably.'],['Оймс. Загасны үнэртэй. Зөвхөн үнэр.','A sock. It smells of fish. Only smells.'],['Хувин. Дотор нь жижиг хувин.','A bucket. With a smaller bucket in it.'],['Мөс. Мөсөн доор мөс.','Ice. Under the ice, more ice.'],['Хэн нэгний бүрээ. Загас хөгжимд дургүй.','Someone’s trumpet. Fish do not care for music.']][i]));}
    Snd.good();talk([
      seaSay('hero','Загас! Ганцхан. Жижигхэн.','A fish! Just one. A small one.',{mouth:'open'}),
      seaSay('hero','…Гэдэс минь дуугарлаа. Чимээгүй бай.','…My stomach is growling. Be quiet, you.',{mouth:'flat'}),
      seaSay('hero','Би түүнд «Би идчихсэн» гэж хэлнэ. Тэр надад үргэлж ингэж хэлдэг байсан.','I will tell him I already ate. That is what he always told me.')],()=>this.step(19));
  },
  // The long night: three things that must not run out. The clock only moves while all three are kept.
  night(){
    const s=this.panel(t('Урт шөнө','The long night'),t('Дуусахаас нь өмнө нэм. Хэт их нэмбэл асгарна.','Top each one up before it runs out. Too much and it spills.')),v=this.stage(),c=v.getContext('2d'),status=el('p','lead'),row=el('div','duneMemo');row.style.gridTemplateColumns='1fr 1fr 1fr';
    const q=this.mini={panel:s,v:[.6,.7,.5],rate:[.075,.055,.065],clock:0,bad:0,said:0,cd:0},names=[['🪵 Түлээ','🪵 Wood'],['🧣 Хөнжил','🧣 Blanket'],['🥣 Шөл','🥣 Soup']];
    q.add=i=>{if(q.won||q.cd>0)return;q.cd=.25;q.v[i]+=.34;if(q.v[i]>1.06){q.v[i]=.45;Snd.bad();status.textContent=t(...[['Утаа! Хэт их түлээ.','Smoke! Too much wood.'],['Хар: «Би бууз биш. Битгий боо.»','Har: “I am not a bun. Stop wrapping me.”'],['Шөл асгарлаа. Гууба долоолоо.','The soup boiled over. Guuba licked it up.']][i]);}else Snd.tone([220,330,440][i],.14,'triangle',.12);};
    q.tick=dt=>{
      q.cd-=dt;const low=Math.min(...q.v);
      if(!q.won){
        q.v=q.v.map((n,i)=>Math.max(0,n-q.rate[i]*(1+.45*Math.sin(G.t*.5+i*2.1))*dt));if(low>.08)q.clock+=dt/46;
        [[.22,'Хар: «Унтаагүй биз?» «Унтаагүй.» «Би ч бас. Худлаа, би унтсан.»','Har: “You awake?” “Yes.” “Me too. No, that is a lie, I was asleep.”'],[.48,'Хар: «Гар минь дулаан боллоо. Нөгөө нь атаархаж байна.»','Har: “My hand is warm now. The other one is jealous.”'],[.74,'Хар хурхирч эхэллээ. Хамгийн сайхан чимээ.','Har began to snore. The best sound there is.']].forEach(([a,m,e],i)=>{if(q.clock>a&&q.said<=i){q.said=i+1;status.textContent=t(m,e);}});
        if(low<=.08&&q.bad<=0){q.bad=3;status.textContent=t('🥶 Хар чичирч байна! Цаг зогслоо.','🥶 Har is shivering! The night stands still.');Snd.tone(200,.3,'triangle',.1);}q.bad-=dt;
        if(q.clock>=1){q.won=true;Snd.win();setTimeout(()=>{if(s.isConnected){this.mini=null;layer();this.dawn();}},900);}
      }
      const T=G.t,k=clamp(q.clock,0,1),g=c.createLinearGradient(0,0,0,300);g.addColorStop(0,'#4a3040');g.addColorStop(1,'#8a5a3c');c.fillStyle=g;c.fillRect(0,0,560,300);for(let i=0;i<5;i++)line(c,[[0,40+i*52],[560,40+i*52]],3,'#6a4038');
      disc(c,430,86,44,44,k<.8?'#1b2458':'#f7b98c',6);if(k<.8)for(let i=0;i<6;i++)disc(c,404+i*11,66+i*23%44,1.8,1.8,'#fff',0);line(c,[[430,42],[430,130]],4,'#6f4029');line(c,[[386,86],[474,86]],4,'#6f4029');
      const f=clamp(q.v[0],.05,1),w=c.createRadialGradient(90,220,10,90,220,260);w.addColorStop(0,`rgba(255,196,110,${.25+f*.45})`);w.addColorStop(1,'rgba(255,160,80,0)');c.fillStyle=w;c.fillRect(0,0,560,300);rr(c,44,176,92,96,12,'#4a5566',6);rr(c,58,206,64,46,8,'#2a1c24',4);if(f>.06)Desert.flame(c,90,250,.35+f*.6,T);rr(c,64,150,52,26,8,'#6b7d92',5);if(q.v[2]>.1)for(let i=0;i<3;i++){const u=(T*.5+i/3)%1;c.globalAlpha=.5*(1-u);disc(c,82+i*9,146-u*44,5+u*5,5+u*4,'#fff',0);}c.globalAlpha=1;
      rr(c,220,232,230,40,10,'#7a4a34',5);c.save();const sh=low<=.08?Math.sin(T*40)*2:0;c.translate(330+sh,250);drawCat(c,'har',0,0,.52,{t:T,act:'sleep',noShadow:true,pose:{mouth:'flat',lid:1}});c.restore();const bl=clamp(q.v[1],0,1);blob(c,`M${430-170*bl} 262 Q${430-160*bl} 214 380 212 Q440 212 444 262Z`,'#5f7fc8',5);
      drawCat(c,'hero',190,288,.5,{t:T,act:'sit',pose:{mouth:'smile',lid:k>.6?.45:.1}});if(S.guuba)drawCat(c,'guuba',508,290,.42,{t:T,act:k>.5?'sleep':undefined,pose:{mouth:'smile'}});
      rr(c,150,14,200,18,8,'#1d1236cc',0);rr(c,153,17,Math.max(6,194*k),12,6,'#ffc93c',0);text(c,['21:00','00:00','03:00','06:00'][Math.min(3,k*3|0)],250,48,16);
      btns.forEach((b,i)=>{const n=q.v[i];b.style.boxShadow=`inset 0 -${Math.round(clamp(n,0,1)*46)}px 0 ${n<.2?'#ff8a7a':n>.75?'#ffc93c':'#7fd6a4'}`;});
    };
    const btns=names.map((n,i)=>{const b=btn(t(...n),'alt nightCell',()=>q.add(i));return b;});row.append(...btns);status.textContent=t('Гууба зуухны дэргэд нойрмоглож байна.','Guuba is dozing by the stove.');s.append(v,status,row);q.tick(0);
  },
  dawn(){this.story(t('Нэг загас','One fish'),t('Шуурга намжлаа. Цонхонд ягаан гэрэл тусав.','The storm has passed. Pink light in the window.'),[
    ['Хар нүдээ нээлээ. «Загасны шөл үнэртэж байна. Би зүүдэлж байна уу?»','Har opened his eyes. “I smell fish soup. Am I dreaming?”'],
    ['Ёондон: «Ид. Би идчихсэн.»','Yoondon: “Eat. I have already eaten.”'],
    ['Хар түүнийг удаан харлаа. «Энэ чинь МИНИЙ худал үг.»','Har looked at him for a long while. “That is MY lie.”'],
    ['Тэгээд загасыг хоёр хуваав. «Хоёр байсан. Нэг нь чинийх.»','And he broke the fish in two. “There were two. One is yours.”'],
    ['«Нэг л байсан. Би өөрөө барьсан.»  «Тийм. Одоо хоёр.»','“There was only one. I caught it myself.”  “Yes. Now there are two.”'],
    ['Хар босоод сунайлаа. Гар нь бүрэн эдгэрчээ. «За. Хэн сэлэм хайж байсан бэ?»','Har got up and stretched. His hand was completely well. “Right. Who was looking for a sword?”']
  ],(c,q,T)=>{
    const g=c.createLinearGradient(0,0,0,300);g.addColorStop(0,'#c98a7a');g.addColorStop(1,'#e8b07a');c.fillStyle=g;c.fillRect(0,0,560,300);for(let i=0;i<5;i++)line(c,[[0,40+i*52],[560,40+i*52]],3,'#a5665c');disc(c,280,84,52,52,'#ffd9b8',6);line(c,[[280,32],[280,136]],4,'#8a5232');line(c,[[228,84],[332,84]],4,'#8a5232');blob(c,'M120 238 L160 214 L400 214 L440 238Z','#b8763f',5);rr(c,130,238,300,14,4,'#8a5232',5);
    drawCat(c,'hero',170,294,.54,{t:T,act:'sit',pose:{mouth:q.i>2?'smile':'flat'}});const up=q.i>4;drawCat(c,'har',400,294,.54,{t:T,flip:1,act:undefined,pose:up?harDance(T%2):{mouth:q.i>2?'smile':'flat',lid:q.i<1?.7:.3}});
    if(q.i<3)text(c,'🐟',280,204,40);else{text(c,'🐟',230,206,28);text(c,'🐟',334,206,28);}if(q.i>3)text(c,'💙',280,160-q.u*14,24);
  },t('Од сэлэм рүү!','To the Star Sword!'),()=>{S.mail=Math.max(2,S.mail);gain({food:100,en:100,warm:100});this.reward(8,8);this.step(20);toast(t('🛡️ Мөсөн хуяг 2: тулаанд бага өвдөнө','🛡️ Ice armor 2: blows hurt less'));});},

  // ---------- chapters 6 and 7 ----------
  dive(){talk([
    seaSay('seal','Сэлэм доор, тэр одны гэрлийн доор байна. Нүхнээс нүхэнд хүрч амьсгална.','The sword is down there, under that starlight. We breathe from hole to hole.'),
    seaSay('hero','Муурнууд усанд дургүй гэдгийг чи мэднэ биз?','You do know that cats hate water?',{mouth:'sad'}),
    seaSay('har','Би саяхан орж үзсэн. Зөвлөхгүй.','I tried it recently. I do not recommend it.',{mouth:'flat',lid:.3}),
    seaSay('seal','Ядарвал сэрвээнээс минь барь. Би хурдан.','If you get tired, hold on to my flipper. I am fast.')],()=>go(Dive));},
  // Everyone pulls. It never comes.
  pullAll(){
    const s=this.panel(t('Нэг, хоёр, гурав!','One, two, three!'),t('ДАРААД БАРЬЖ сэлмийг тат.','PRESS AND HOLD to pull the sword.')),v=this.stage(),c=v.getContext('2d'),status=el('p','lead'),q=this.mini={panel:s,round:0,up:0,hold:false,rest:0,say:0};q.set=on=>{q.hold=on;};
    const L=[['Ёондон ганцаараа татаж байна.','Yoondon pulls alone.'],['Хар, Гууба нэмэгдлээ!','Har and Guuba join in!'],['Хав, хулганууд нэмэгдлээ!','The seal and the mice join in!'],['Үнэгнүүд, пингвинүүд… БҮГДЭЭРЭЭ!','The foxes, the penguins… EVERYONE!']];status.textContent=t(...L[0]);
    q.tick=dt=>{
      q.rest-=dt;q.say-=dt;
      if(!q.won&&q.rest<=0){q.up=clamp(q.up+(q.hold?.3:-.35)*dt,0,1);if(q.hold&&q.say<=0){q.say=.45;Snd.tone(100+q.round*30+q.up*140,.2,'sawtooth',.05);}
        if(q.up>=1){q.up=0;q.round++;q.rest=1.1;q.fall=1;Snd.hit(.2,.4,0,400);if(q.round>3){q.won=true;status.textContent=t('БҮГД УНАЛАА. Сэлэм хөдөлсөнгүй.','EVERYONE FELL OVER. The sword did not move.');setTimeout(()=>{if(s.isConnected){this.mini=null;layer();this.stuck();}},1900);}else status.textContent=t(...L[q.round]);}}
      q.fall=Math.max(0,(q.fall||0)-dt*(q.won?0:1));
      const T=G.t,sh=q.hold?Math.sin(T*40)*1.5:0,g=c.createLinearGradient(0,0,0,300);g.addColorStop(0,'#1e4a86');g.addColorStop(1,'#8fd0ea');c.fillStyle=g;c.fillRect(0,0,560,300);for(let i=0;i<9;i++)blob(c,`M${i*70-20} 0 L${i*70+14} ${50+i*37%50} L${i*70+46} 0Z`,'#5fa8d4',3);blob(c,'M-10 244 Q200 228 570 246 L570 310 L-10 310Z','#d6effb',4);
      const w=c.createRadialGradient(476,150,8,476,150,130);w.addColorStop(0,'#eafcffcc');w.addColorStop(1,'#eafcff00');c.fillStyle=w;c.fillRect(340,20,220,260);Floats.draw(c,'sword',476+sh,262,1);
      const down=q.fall>0,who=[['hero'],['har','guuba'],['seal','mouse'],['fox','penguin']].slice(0,Math.min(4,q.round+1)).flat();c.strokeStyle='#c98a4a';c.lineWidth=5;c.beginPath();c.moveTo(456,196);c.lineTo(Math.max(20,410-who.length*52),222);c.stroke();
      who.forEach((n,i)=>{const x=404-i*52,y=282;c.save();c.translate(x,y);c.rotate(down?-.9:q.hold?-.13:0);if(n==='seal')seal(c,0,0,.44,{t:T});else if(n==='mouse')mouse(c,0,0,.62,{t:T,k:1,hat:1});else if(n==='fox')fox(c,0,0,.5,{t:T,k:3,button:1});else if(n==='penguin')penguin(c,0,0,.5,{t:T,k:1});else drawCat(c,n,0,0,n==='hero'?.44:.38,{t:T,act:!down&&q.hold&&n==='hero'?'fight':undefined,pose:{mouth:q.hold?'angry':down?'open':'smile'}});c.restore();});
      rr(c,30,18,250,20,9,'#1d1236cc',0);rr(c,34,22,Math.max(8,242*q.up*.99),12,6,'#7fd6ff',0);text(c,Math.round(q.up*99)+'%',310,34,18);
    };
    s.append(v,status,this.holdBtn(t('💪 Дараад тат','💪 Hold to pull'),q));q.tick(0);
  },
  stuck(){talk([
    seaSay('hero','Арван хоёулаа татлаа. Нэг ч миллиметр хөдөлсөнгүй!','All of us pulled. It did not move a hair!',{mouth:'open'}),
    seaSay('mice','Манай нэг нь татаагүй. Тэр халаасандаа бууз барьж байсан.','One of us was not pulling. He was holding the buns.'),
    seaSay('har','Би татаагүй. Би түшиж байсан.','I was not pulling. I was leaning.',{mouth:'smirk',lid:.4}),
    seaSay('guuba','Хүлээгээрэй. Мөсөн дээр бичиг байна. Одны гэрлээр л уншигдана.','Wait. There is writing in the ice. It can only be read by starlight.')],()=>this.step(22));},
  // Three rings of ice. Each button turns its own ring and the next one in.
  runes(){
    const s=this.panel(t('Одны гурван цагираг','Three rings of starlight'),t('Цоорхойнуудыг ДЭЭШ нь эгнүүл. Гадна товч дунд цагиргийг, дунд товч дотор цагиргийг бас эргүүлнэ.','Line all the gaps up at the TOP. The outer button also turns the middle ring; the middle button also turns the inner one.')),v=this.stage(),c=v.getContext('2d'),status=el('p','lead'),row=el('div','duneMemo');row.style.gridTemplateColumns='1fr 1fr 1fr';
    const q=this.mini={panel:s,at:[0,0,0],show:[0,0,0],moves:0};do q.at=[0,1,2].map(()=>Math.random()*8|0);while(q.at.filter(a=>a).length<3);q.show=[...q.at];
    q.turn=i=>{if(q.won)return;for(const k of [i,i+1])if(k<3){q.at[k]=(q.at[k]+1)%8;q.show[k]-=0;}q.moves++;Snd.tone([300,400,520][i],.16,'triangle',.13);if(q.at.every(a=>!a)){q.won=true;Snd.win();status.textContent=t('«Авах гэж ирсэн нь хоосон буцна. Өгөх гэж ирсэн нь өргөнө.»','“Who comes to take leaves empty. Who comes to give shall lift it.”');setTimeout(()=>{if(s.isConnected){this.mini=null;layer();this.quake();}},3200);}};
    q.tick=dt=>{
      const T=G.t,g=c.createLinearGradient(0,0,0,300);g.addColorStop(0,'#14265a');g.addColorStop(1,'#3f86b8');c.fillStyle=g;c.fillRect(0,0,560,300);for(let i=0;i<24;i++)disc(c,i*97%560,i*53%300,1.5+i%2,1.5+i%2,'#dff4ff',0);
      let open=true;[126,92,58].forEach((r,i)=>{const d=((q.at[i]-q.show[i])%8+8)%8;q.show[i]+=(d>4?d-8:d)*Math.min(1,dt*12);const a=q.show[i]*.7854-1.5708;c.lineCap='butt';for(const [w,col] of [[27,OUT],[20,['#7fc4e8','#a9dcf2','#d3f0fb'][i]]]){c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.arc(280,150,r,a+.34,a+6.283-.34);c.stroke();}for(let k=1;k<8;k++){const b=a+k*.7854;text(c,'✦✧◇○△□☾'[k-1],280+Math.cos(b)*r,150+Math.sin(b)*r+5,14,'#2f5f98',null);}
        if(open){open=q.at[i]===0;const y1=open?150-r+14:150-r-12;c.globalAlpha=.75;rr(c,268,0,24,Math.max(4,y1),2,'#fff6c8',0);c.globalAlpha=1;}});
      disc(c,280,150,30,30,q.won?'#fff6c8':'#2f5f98',5);text(c,'⭐',280,152,q.won?40+Math.sin(T*6)*4:24);
    };
    ['Гадна,Outer','Дунд,Middle','Дотор,Inner'].forEach((n,i)=>row.append(btn('↻ '+t(...n.split(',')),'',()=>q.turn(i))));status.textContent=t('Гууба: «Гаднаас нь эхэл. Дараа нь дунд, эцэст нь дотор.»','Guuba: “Start with the outer ring. Then the middle, and the inner one last.”');s.append(v,status,row);q.tick(0);
  },
  quake(){Snd.hit(.8,.5,0,160);talk([
    seaSay('hero','Би сэлэм АВАХ гэж ирсэн. Тийм болохоор…','I came to TAKE a sword. So that is why…'),
    seaSay('har','Мөс чичирч байна. Би биш.','The ice is shaking. It is not me.',{mouth:'open'}),
    seaSay('tusk','ХЭН МИНИЙ МӨСӨН ДЭЭР ЗОГСОЖ БАЙНА?','WHO IS STANDING ON MY ICE?'),
    seaSay('seal','Соёот ноён! Далайн ёроолын бүх юмыг цуглуулдаг. Нэгийг ч буцааж өгөөгүй.','The Tusk Lord! He hoards everything on the sea floor. He has never given one thing back.'),
    seaSay('tusk','Хөлдсөн бүхэн минийх. Сэлэм минийх. Завь чинь минийх. Одоо та нар ч бас.','All that is frozen is mine. The sword is mine. Your boat is mine. And now, so are you.'),
    seaSay('hero','Эхлээд биднийг хөлдөөх хэрэгтэй болно шүү.','You will have to freeze us first.',{mouth:'angry'})],()=>this.step(23));},

  // ---------- chapter 9: the Star Sword ----------
  sinking(){talk([
    seaSay('tusk','Мөс… хагарлаа. Миний эрдэнэс… хүнд байна…','The ice… is breaking. My treasure… is heavy…'),
    seaSay('seal','Тэр олсоор бүх юмаа өөртөө уячихсан! Живж байна!','He has tied it all to himself! He is going under!'),
    seaSay('hero','Олсыг нь таслах юм хэрэгтэй. Хурц юм. ОДОО!','I need something to cut the ropes. Something sharp. NOW!',{mouth:'open'})],()=>this.rescue());},
  rescue(){
    const s=this.panel(t('Өгөх гэж ирсэн нэгэн','The one who came to give'),t('Ёондон бодсонгүй. Зүгээр л сэлмийг барилаа.','Yoondon did not think. He simply took hold of the sword.')),v=this.stage(),c=v.getContext('2d'),status=el('p','lead'),q=this.mini={panel:s,phase:0,cut:[0,0,0,0,0],a:0,u:0,miss:0};
    const b=btn('⭐ '+t('Сэлмийг ав','Take the sword'),'go big',()=>q.hit());status.textContent=t('Энэ удаа тэр татсангүй.','This time he did not pull.');
    q.hit=()=>{
      if(q.won)return;if(!q.phase){q.phase=1;q.u=0;Snd.win();Snd.tone(1047,1.6,'sine',.16);status.textContent=t('Сэлэм цас шиг хөнгөн гарч ирлээ. Гэрэл олсон дээр байхад ЗҮС!','The sword came out as light as snow. CUT when the light is on a rope!');b.textContent=t('⚔️ Зүс!','⚔️ Cut!');return;}
      const x=q.x(),i=q.cut.findIndex((n,k)=>!n&&Math.abs(110+k*85-x)<24);if(i<0){q.miss++;Snd.tone(280,.12,'triangle',.1);status.textContent=t('Хоосон зүслээ. Тайван. Дахиад.','A miss. Easy. Again.');return;}
      q.cut[i]=1;q.u=0;Snd.hit(.08,.3,0,2600);Snd.tone([523,587,659,784,1047][q.cut.filter(Boolean).length-1],.7,'sine',.16);status.textContent=`✂️ ${q.cut.filter(Boolean).length}/5`;
      if(q.cut.every(Boolean)){q.won=true;Snd.win();status.textContent=t('Чөлөөтэй!','Free!');setTimeout(()=>{if(s.isConnected){this.mini=null;layer();this.thaw();}},1500);}
    };
    q.x=()=>280+Math.sin(q.a)*215;
    q.tick=dt=>{
      q.u+=dt;q.a+=dt*1.5;const T=G.t,n=q.cut.filter(Boolean).length,y=q.won?-24:12-n*7+Math.sin(T*2)*4;this.sky(c,'#24346e','#7fa8d4',0);blob(c,'M-10 178 L570 178 L570 310 L-10 310Z','#2f6f9e',0);
      tusk(c,280,218+y,.92,{t:T,mode:q.won?'calm':'sink',sad:!q.won});c.fillStyle='#2f6f9ecc';c.fillRect(0,214,560,90);blob(c,'M-10 214 L130 206 L160 224 L100 250 L-10 246Z','#e6f6ff',4);blob(c,'M570 210 L440 204 L404 226 L470 250 L570 246Z','#e6f6ff',4);
      q.cut.forEach((k,i)=>{const x=110+i*85,e=['🔔','🗝️','👢','🎻','🧸'][i];if(k)text(c,e,x,250-Math.min(1,q.phase?q.u:0)*0-((T*20+i*30)%60),24);else{line(c,[[x,204],[x+Math.sin(T*2+i)*4,268]],9,OUT);line(c,[[x,204],[x+Math.sin(T*2+i)*4,268]],-5,'#d8b26a');text(c,e,x,280,26);}});
      if(q.phase&&!q.won){const x=q.x();c.save();c.globalAlpha=.55;rr(c,x-15,30,30,190,10,'#dffcff',0);c.restore();c.save();c.translate(x,120);c.rotate(1.57);sword(c,'star',-40,0,.9);c.restore();}
      if(!q.phase){const g=c.createRadialGradient(90,150,6,90,150,110);g.addColorStop(0,'#eafcffdd');g.addColorStop(1,'#eafcff00');c.fillStyle=g;c.fillRect(0,40,210,220);Floats.draw(c,'sword',90,214,.8);}
      drawCat(c,'hero',q.phase?460:160,q.phase?232:226,.44,{t:T,act:q.phase?'fight':'sit',flip:q.phase?1:0,pose:{mouth:q.won?'smile':'open'}});
    };
    s.append(v,status,b);q.tick(0);
  },
  thaw(){this.story(t('Гээсэн бүхэн','Everything lost'),t('Олс тасархад мөс дуулж эхэллээ. Энэ удаа зөөлөн.','When the ropes fell, the ice began to sing. Softly, this time.'),[
    ['Соёот ноён: «Чи сэлмээр намайг зүсэж болох байсан. Яагаад олсыг зүссэн юм бэ?»','Tusk Lord: “You could have cut me down. Why did you cut the ropes?”'],
    ['Ёондон: «Чи ч бас гээгдсэн юм шиг харагдсан.»','Yoondon: “You looked like something lost, too.”'],
    ['«…Намайг нэрээр минь дуудалгүй маш удсан. Намайг Бөмбөг гэдэг.»','“…It is a very long time since anyone called me by my name. My name is Ball.”'],
    ['Хар: «Сайн нэр байна.» Хэн ч инээсэнгүй. Хар ганцаараа инээлээ.','Har: “Good name.” Nobody laughed. Har laughed all by himself.'],
    ['Бөмбөг сарвуугаа нээв. Хөлдсөн бүхэн гэрэл болж, эздийнхээ зүг нислээ.','Ball opened his flippers. Everything frozen turned to light and flew home to its owners.']
  ],(c,q,T)=>{
    this.sky(c,'#1b2b66','#9a7fc0','#dcecfa');if(q.i>3)for(let i=0;i<22;i++){const u=(T*.22+i/22)%1,x=280+Math.sin(i*2.4)*250*u,y=210-u*210;c.globalAlpha=Math.sin(u*3.14);disc(c,x,y,13,13,'#fff6c855',0);text(c,['🧤','🔑','👢','🧸','🔔','✉️','🎻','🪁'][i%8],x,y,18);c.globalAlpha=1;}
    tusk(c,300,286,1,{t:T,mode:'calm',sad:q.i<3,talk:q.i===0||q.i===2});drawCat(c,'hero',130,286,.52,{t:T,act:'sit',pose:{mouth:'smile'}});c.save();c.translate(170,250);c.rotate(-1.2);sword(c,'star',0,0,.8);c.restore();drawCat(c,'har',56,288,.42,{t:T,pose:{mouth:q.i===3?'open':'smile',lid:.3}});seal(c,480,290,.6,{t:T,flip:1});
  },t('Од сэлэм чамайг сонголоо','The Star Sword has chosen you'),()=>{
    if(S.sea>24)return;S.star=1;S.mine=Object.assign({},S.mine,{star:1});S.owned=Object.assign({},S.owned,{star:1});S.off=Object.assign({},S.off,{star:0});S.mail=3;gain({hp:100,food:60,warm:100,en:60});this.reward(15,10);this.step(25);
    const p=sheet(t('⭐ Од сэлэм','⭐ The Star Sword'),()=>layer());p.append(gearPic('star'),el('p','lead',t('Ертөнцийн ганц жинхэнэ сэлэм. Цохилт +60%.\nҮүнийг худалдаж авч болдоггүй.\n\n🛡️ Мөсөн хуяг 3: норсон ч хурдан даарахгүй','The one true sword in the world. Damage +60%.\nIt cannot be bought.\n\n🛡️ Ice armor 3: getting wet no longer chills you')),btn(t('Завь руу','To the boat'),'go',()=>layer()));layer(p);Save.now(1);
  });},
  farewell(){this.story(t('Далай хөдөллөө','The sea moves'),t('Мөсөн дунд урт хар усан зам нээгджээ.','A long dark road of water has opened in the ice.'),[
    ['Хулганууд өглөөний цай чанав. Пингвин, үнэг, морин соёот нэг ширээнд.','The mice made breakfast. Penguins, foxes and a walrus at one table.'],
    ['Үнэгний захын шинэ самбар: «Энэ хэнийх вэ? Үнэгүй. Зүгээр л асуу.»','A new sign at the foxes’ market: “Whose is this? Free. Just ask.”'],
    ['Хав: «Би өнөөдөр юмаа тоолсонгүй. Найзуудаа тоолсон.»','Seal: “I did not count my things today. I counted my friends.”'],
    ['Бөмбөг өмнө зүг заав. «Тэнд уул галаар амьсгалдаг. Сэлэмтэй хүнийг тэнд хүлээж байдаг.»','Ball pointed south. “There, a mountain breathes fire. They wait there for whoever carries a sword.”'],
    ['Гууба: «Галт уулын арена. Хамгийн сайн тулаанчид тэнд цуглардаг.»','Guuba: “The volcano arena. The best fighters of all gather there.”'],
    ['Хар: «Эцэст нь дулаан газар.»','Har: “Somewhere warm, at last.”']
  ],(c,q,T)=>{
    this.sky(c,'#ffb98a','#ffe9cf',0);disc(c,280,150,60,60,'#fff1c0',0);blob(c,'M-10 150 L570 150 L570 310 L-10 310Z','#6fb4d8',0);blob(c,'M-10 176 L190 160 L238 310 L-10 310Z','#f1f9ff',4);blob(c,'M570 170 L390 158 L326 310 L570 310Z','#f1f9ff',4);for(let i=0;i<5;i++)line(c,[[250+Math.sin(T+i)*8,170+i*26],[306+Math.sin(T+i)*8,170+i*26]],-3,'#d6f2ff');
    if(q.i>2){blob(c,'M250 152 L274 108 L292 108 L318 152Z','#7a4a5a',3);const w=c.createRadialGradient(283,104,2,283,104,34);w.addColorStop(0,'rgba(255,140,60,.9)');w.addColorStop(1,'rgba(255,120,60,0)');c.fillStyle=w;c.fillRect(240,60,90,80);}
    Floats.draw(c,'boat',462,250,.6);tusk(c,440,298,.5,{t:T,mode:'calm',flip:1,talk:q.i===3});seal(c,524,298,.5,{t:T,flip:1,talk:q.i===2});fox(c,366,298,.5,{t:T,k:3,button:1,flip:1});drawCat(c,'har',60,292,.44,{t:T,pose:{mouth:'smile',lid:.3}});drawCat(c,'hero',128,296,.52,{t:T,act:'sit',pose:{mouth:'smile'}});if(S.guuba)drawCat(c,'guuba',192,294,.42,{t:T,pose:{mouth:'smile'}});
  },t('Дараагийн зам руу','To the road ahead'),()=>{
    if(S.sea>=SEA_END)return;S.sea=SEA_END;gain({food:100,en:100,warm:100,hp:100});this.reward(25,12);this.refresh();
    const p=sheet(t('🧊 Мөсөн далай · Дууслаа!','🧊 The Frozen Sea · Complete!'),()=>layer());p.append(el('p','lead',t('+25 🐟 · +12 🫧\n⭐ Од сэлэм\n🛡️ Мөсөн хуяг 3\n🥄 Эмээгийн халбага\n\nСамбарын ажил, их гулгалт нээлттэй хэвээр.\n\n5/6 · Галт уулын арена нээгдлээ!','+25 🐟 · +12 🫧\n⭐ The Star Sword\n🛡️ Ice armor 3\n🥄 Grandma’s spoon\n\nThe job board and the great slide stay open.\n\n5/6 · The Volcano Arena is open!')),fireButton(),btn(t('Далайд үлдэх','Stay at sea'),'',()=>layer()));layer(p);Save.now(1);
  });},

  // ---------- one more job: chip out a treasure ----------
  dig(){
    const s=this.panel('⛏️ '+t('Хөлдсөн эрдэнэс','Frozen treasure'),t('Сум НОГООН дээр байхад цохи. 2 удаа алдвал хагарна.','Strike while the marker is on GREEN. Two misses and it cracks.')),v=this.stage(),c=v.getContext('2d'),status=el('p','lead'),q=this.mini={panel:s,n:0,miss:0,a:0,zone:.5,w:.17,fx:0},E=pick(['🏺','👑','📿','🎻','🔮']);
    q.x=()=>.5+Math.sin(q.a)*.46;
    q.hit=()=>{
      if(q.won)return;q.fx=.3;if(Math.abs(q.x()-q.zone)<q.w/2+.015){q.n++;Snd.hit(.1,.35,0,1600);Snd.tone(500+q.n*90,.2,'triangle',.14);q.zone=.15+Math.random()*.7;q.w=.17-q.n*.014;}else{q.miss++;Snd.bad();}
      status.textContent=`⛏️ ${q.n}/5 · 💔 ${q.miss}/2`;if(q.n>=5||q.miss>=2){q.won=true;const ok=q.n>=5;setTimeout(()=>{if(!s.isConnected)return;this.mini=null;layer();if(ok){this.pay(seaJobs.dig.pay);toast(E+' '+t('Бүтэн гарлаа! Захад эзнээ хүлээнэ.','Out in one piece! It will wait for its owner at the market.'));}else toast(t('Хагарчихлаа. Самбараас дахин оролдоорой.','It cracked. Try again from the board.'));this.refresh();},900);}
    };
    q.tick=dt=>{
      if(!q.won)q.a+=dt*(2+q.n*.28);q.fx=Math.max(0,q.fx-dt);this.sky(c,'#7fb6dc','#dff2fc');const sh=q.fx>0?Math.sin(q.fx*80)*3:0,k=1-q.n*.12;c.save();c.translate(280+sh,226);text(c,E,0,-46,58);c.globalAlpha=q.n>=5?0:.72;c.scale(k,k);Floats.draw(c,'cube',0,0,1.9);c.restore();if(q.miss)line(c,[[262,120],[284,150],[270,180],[292,206]],5,'#2f6f9e');
      drawCat(c,'hero',130,276,.5,{t:G.t,act:q.fx>0?'hit':'sit',pose:{mouth:'smile'}});seal(c,440,280,.62,{t:G.t,flip:1});rr(c,80,22,400,24,10,'#1d1236cc',0);rr(c,80+400*(q.zone-q.w/2),24,400*q.w,20,6,'#7fd6a4',0);const x=80+400*q.x();blob(c,`M${x} 44 L${x-11} 64 L${x+11} 64Z`,'#ffd358',4);line(c,[[x,20],[x,46]],-4,'#ffffff');
    };
    status.textContent='⛏️ 0/5 · 💔 0/2';s.append(v,status,btn(t('⛏️ Цохих','⛏️ Strike'),'go big',()=>q.hit()));q.tick(0);
  },

  // ---------- every frame ----------
  deepTick(dt){
    const n=S.sea;if(n===11)this.sneakTick(dt);if(n===17)this.haulTick(dt);if(n===18)this.stormTick(dt);
    if((n===17||n===18)&&!onSnow(this.p.x,this.p.y)){const g=Math.sin(G.t*.5)+Math.sin(G.t*1.3)*.5;this.v[0]+=g*34*dt;this.v[1]+=Math.cos(G.t*.7)*20*dt;}
  },
  deepNear(add){
    const n=S.sea,B=[SEA_BOAT[0],SEA_BOAT[1]+60];
    if(n===10)add(1450,1300,110,t('🦊 Ярих','🦊 Talk'),()=>this.market(),-1);
    if(n===12)for(const [x,y,i] of lostHomes)if(!(S.gave>>i&1))add(x,y,105,lostThings[i][2]+' '+t('Буцааж өгөх','Give back'),()=>this.giveBack(i),-1);
    if(n===13)add(1450,1300,110,t('🦊 Ярих','🦊 Talk'),()=>this.chief(),-1);
    if(n===14)add(2130,1130,110,t('🏁 Гулгах','🏁 Slide'),()=>this.startLine(),-1);
    if(n===15)add(...B,120,t('🔥 Галын дэргэд суух','🔥 Sit by the fire'),()=>this.supper(),-1);
    if(n===16)add(500,960,110,t('🎣 Загасчлах','🎣 Go fishing'),()=>this.crack(),-1);
    if(n===17)add(...B,130,t('⛵ Харыг оруулах','⛵ Bring Har inside'),()=>this.boatHar(),-1);
    if(n===19)add(...B,120,t('🌙 Харын дэргэд хонох','🌙 Stay with Har'),()=>this.night(),-1);
    if(n===20)add(...SEA_HOLE,120,t('🤿 Шумбах','🤿 Dive'),()=>this.dive(),-1);
    if(n===21)add(...CAVE,120,t('💪 Сэлмийг татах','💪 Pull the sword'),()=>this.pullAll(),-1);
    if(n===22)add(...CAVE,120,t('✨ Бичгийг унших','✨ Read the writing'),()=>this.runes(),-1);
    if(n===23)add(...CAVE,120,t('⚔️ Соёот ноён','⚔️ Tusk Lord'),()=>go(Tusk),-1);
    if(n===24)add(...CAVE,120,t('🆘 Аврах','🆘 Save him'),()=>this.sinking(),-1);
    if(n===25)add(...B,120,t('🥟 Өглөөний цай','🥟 Breakfast'),()=>this.farewell(),-1);
    if(n>13&&n!==17&&n!==18)add(1450,1290,80,t('🦊 Ярих','🦊 Talk'),()=>talk([pick([seaSay('fox','Энэ хэнийх вэ? Зүгээр л асуудаг болсон чинь бүгд өөрсдөө ирдэг болчихлоо.','Whose is this? Now that we simply ask, everyone comes by themselves.'),seaSay('fox','Товч минь бүтэн байна. Өдөр бүр хардаг.','My button is still there. I check every day.')])]),.4);
    if(n===SEA_END)add(2830,1210,80,t('🦭 Бөмбөг','🦭 Ball'),()=>talk([pick([seaSay('tusk','Би өнөөдөр нэг юм өгсөн. Инээмсэглэл. Соёо саад болсон.','I gave something away today. A smile. The tusks got in the way.'),seaSay('tusk','Намайг Бөмбөг гэж дууд. Дахиад нэг удаа. …Баярлалаа.','Call me Ball. Once more. …Thank you.')])]),.3);
  },
  haulAt(){const a=this.trail[Math.max(0,this.trail.length-13)]||[this.p.x-80,this.p.y];return dist(a[0],a[1],this.p.x,this.p.y)<50?[this.p.x+(this.p.flip?74:-74),this.p.y+2]:a;},
  deepDraw(c,{put,at,vis,T,p,n,j}){
    if(vis(...MARKET,420,420)){ // trampled snow, a worn carpet and the lantern strings
      for(const [k,col] of [[1.03,'#8fb9d2'],[1,'#eff7fd']]){c.fillStyle=col;c.beginPath();for(let i=0;i<=60;i++){const a=i*.10472,q=k*(1+.03*Math.sin(i*1.9)+.02*Math.sin(i*.73));c.lineTo(1450+Math.cos(a)*326*q,1000+Math.sin(a)*284*q);}c.fill();}blob(c,'M1410 1270 Q1450 1280 1492 1270 L1488 780 L1412 780Z','#c2566a',4);for(const x of [1422,1478])line(c,[[x,790],[x,1264]],-3,'#ffd9a0');for(let y=820;y<1260;y+=62)blob(c,`M1450 ${y-15} L1464 ${y} L1450 ${y+15} L1436 ${y}Z`,'#ffd9a0',0);for(let i=0;i<34;i++)disc(c,1450+Math.sin(i*2.4)*(90+i*5),1000+Math.cos(i*2.4)*(70+i*5),7,3.4,'#cfe2ef',0);
      SEA_STALLS.slice(0,7).forEach(([x,y],i)=>at('stall',x,y,{flip:i%2}));lostThings.forEach(([x,y,e],i)=>{if(n===11&&!(S.loot>>i&1))put(y,()=>{Floats.draw(c,'cubelet',x,y,1.15);text(c,e,x,y-28+Math.sin(T*3+i)*3,30,'#fff',null);});});
    }
    if(n===11&&!j)for(let i=0;i<this.foxes();i++){const f=this.foxAt(i);if(!vis(f.x,f.y))continue;c.save();c.translate(f.x,f.y);c.scale(1,1/1.3);const a=Math.atan2(f.dy,f.dx),g=c.createRadialGradient(0,0,10,0,0,205);g.addColorStop(0,this.seen>0?'#ff6d4aee':'#ffc94aee');g.addColorStop(.8,this.seen>0?'#ff8a5a88':'#ffd86a77');g.addColorStop(1,'#ffd86a22');c.fillStyle=g;c.beginPath();c.moveTo(0,0);c.arc(0,0,205,a-.54,a+.54);c.fill();c.restore();put(f.y,()=>fox(c,f.x,f.y,.62,{t:T+i,k:i,m:T*8,lamp:1,flip:f.dx<0}));}
    if(n!==14&&vis(1450,1290))put(1270,()=>fox(c,1535,1270,.68,{t:T,k:3,sad:n===13,button:n>13,flip:p.x<1535}));
    if(n>13&&vis(...MARKET,420,420))[[1260,1010,0],[1640,1010,1],[1450,960,2]].forEach(([x,y,k])=>put(y,()=>fox(c,x,y,.6,{t:T+k,k,flip:k===1})));
    if(n===12)lostHomes.forEach(([x,y,i])=>vis(x,y)&&put(y-6,()=>{penguin(c,x,y-6,.66,{t:T+i,k:i,flip:p.x<x});if(S.gave>>i&1)text(c,'💙',x,y-100+Math.sin(T*2)*4,24);}));
    if(n===14&&vis(2130,1100)){put(1128,()=>seal(c,2060,1128,.66,{t:T}));put(1126,()=>fox(c,2206,1126,.68,{t:T,k:3,button:1,flip:1}));put(1090,()=>text(c,t('🏁 ИХ ГУЛГАЛТ 🏁','🏁 THE GREAT SLIDE 🏁'),2130,934,20,'#fff6d7'));}
    if(n===16&&vis(500,960)){disc(c,500,963,52,31,'#ffffffcc',0);disc(c,500,960,44,26,'#1f5f8f',4);}
    if(n===17){const [x,y]=this.haulAt();put(y,()=>{line(c,[[x,y-18],[p.x,p.y-24]],-4,'#e2483d');Floats.draw(c,'sled',x,y+4,1.05,{flip:p.flip});drawCat(c,'har',x,y-15,.4,{t:T,act:'sleep',noShadow:true,flip:p.flip,pose:{mouth:'flat',lid:.7}});});}
    if(n===18&&!j)SEA_HOLES.forEach(([x,y],i)=>{if(!vis(x,y))return;if(S.hole>>i&1){text(c,'✕',x,y,30,'#dff4ff');return;}const h=i===this.hot;for(let k=0;k<(h?4:1);k++){const u=(T*(h?.9:.35)+k/4+i*.3)%1;c.globalAlpha=1-u;disc(c,x+Math.sin(k*4+i)*18,y-u*40,3+u*6,3+u*5,'#e9fbff',2);}c.globalAlpha=1;if(this.hold>0&&dist(x,y,p.x,p.y)<66){c.strokeStyle='#ffc93c';c.lineWidth=7;c.beginPath();c.ellipse(x,y,56,35,0,-1.57,-1.57+this.hold/1.1*6.283);c.stroke();}});
    if(vis(1450,330,260,360)){at('cave',1450,330);put(331,()=>{const g=c.createRadialGradient(1450,280,4,1450,280,n>20&&n<25?120:60);g.addColorStop(0,'#dffcffbb');g.addColorStop(1,'#dffcff00');c.fillStyle=g;c.fillRect(1330,160,240,240);if(n<25)text(c,'⭐',1450,276+Math.sin(T*2)*3,n>20?26:16);});}
    if(n>20&&n<25&&vis(...CAVE)){put(404,()=>seal(c,1350,404,.62,{t:T}));if(n===24)put(406,()=>tusk(c,1580,440,.8,{t:T,mode:'sink',sad:1}));}
    if(j?.k==='lamps')j.items.forEach((q,i)=>vis(q.x,q.y)&&put(q.y,()=>{Floats.draw(c,'cubelet',q.x,q.y,1.5);if(q.lit>0){const g=c.createRadialGradient(q.x,q.y-24,4,q.x,q.y-24,110);g.addColorStop(0,'rgba(255,206,120,.75)');g.addColorStop(1,'rgba(255,170,80,0)');c.fillStyle=g;c.fillRect(q.x-110,q.y-134,220,220);Desert.flame(c,q.x,q.y-16,.4+.3*Math.min(1,q.lit/10),T+i);}else text(c,'🕯️',q.x,q.y-34,24);}));
    if(n===SEA_END&&vis(2830,1200))put(1200,()=>tusk(c,2830,1200,.72,{t:T,mode:'calm',flip:p.x<2830}));
  },
  deepSky(c,z){
    const n=S.sea,T=G.t,top=H*.55-142*z;
    if(n===17||n===18){c.save();c.lineCap='round';for(let i=0;i<54;i++){const x=(i*97+T*620)%(W+260)-130,y=(i*61+T*(150+i%4*30))%(H+80)-40;c.strokeStyle='#ffffff'+['55','88','aa'][i%3];c.lineWidth=1.5+i%3;c.beginPath();c.moveTo(x,y);c.lineTo(x-34,y-9);c.stroke();}c.restore();}
    if(this.job)return;
    if(n===11&&this.seen>.02){rr(c,W/2-56,top-8,112,15,7,'#17122bcc',0);rr(c,W/2-53,top-5,Math.max(6,106*this.seen/.5),9,4,'#ff6d63',0);text(c,t('👀 Нуугд!','👀 Hide!'),W/2,top-22,20,'#ffb0a0');}
    if(n===17&&!this.cosy)text(c,this.heat<35?t('🥶 Харыг дулаацуул!','🥶 Warm Har up!'):t('🛷 Зөөлөн, мөргөлгүй','🛷 Gently, no bumps'),W/2,top,18,this.heat<35?'#ffb0a0':'#fff6c8');
    if(n===18)text(c,this.near_>.75?t('🐟 БЛҮП! Маш ойрхон','🐟 BLUP! Very close'):this.near_>.45?t('🫧 Блүп… ойртож байна','🫧 Blup… getting closer'):t('🌬️ Чагна. Хол байна','🌬️ Listen. Far away'),W/2,top,19,this.near_>.75?'#b8ff9a':'#dff6ff');
  }
});

// ---------- painted characters ----------
// Мөсөн үнэг, an ice fox. o.k: 0-2 traders, 3 the chief with her top hat. o.lamp carries a lantern; o.button sews the red button on her scarf.
function fox(c,x,y,s,o={}){
  const t=o.t||0,k=o.k||0,b=o.m?Math.abs(Math.sin(o.m))*4:Math.sin(t*2)*1.5,w=o.m?Math.sin(o.m)*9:0,col=['#d8524a','#5f9f68','#ffc93c','#7a4fc0'][k];
  c.save();c.translate(x,y);c.scale(s*(o.flip?-1:1),s);disc(c,0,0,42,9,'#2f6f9e44',0);
  blob(c,`M-20 -22 Q-70 ${-20+Math.sin(t*2.4)*5} -76 -66 Q-56 -60 -46 -50 Q-34 -38 -14 -40Z`,'#eaf3fb',5);blob(c,'M-76 -66 Q-60 -62 -53 -53 Q-62 -46 -72 -50Z','#9db4d6',0);
  for(const q of [-1,1])blob(c,`M${q*12-9+w*q} 2 L${q*12-7} -24 L${q*12+8} -24 L${q*12+9+w*q} 2Z`,'#6f83ac',4);
  c.translate(0,-b);blob(c,'M-26 -16 Q-32 -60 -8 -70 L14 -70 Q34 -58 28 -16 Q0 -6 -26 -16Z','#eaf3fb',5);blob(c,'M-8 -18 Q-14 -48 4 -62 Q22 -48 16 -18Z','#ffffff',0);
  blob(c,'M-34 -92 L-38 -132 L-12 -114Z','#eaf3fb',5);blob(c,'M34 -92 L40 -132 L16 -114Z','#eaf3fb',5);blob(c,'M-31 -104 L-33 -122 L-20 -112Z','#6f83ac',0);blob(c,'M32 -104 L36 -122 L22 -112Z','#6f83ac',0);
  blob(c,'M-36 -92 Q-32 -120 2 -120 Q36 -120 38 -92 Q30 -74 8 -64 Q-20 -72 -36 -92Z','#eaf3fb',5);blob(c,'M-34 -96 Q-20 -106 4 -98 Q26 -106 36 -96 Q30 -84 18 -84 Q8 -86 4 -90 Q-2 -84 -14 -84 Q-28 -86 -34 -96Z','#5a6f9e',0);
  for(const X of [-14,19]){if(o.sad)line(c,[[X-6,-92],[X,-90],[X+6,-93]],-3.4,'#ffffff');else{disc(c,X,-93,6,5,'#ffe9a0',0);disc(c,X+1.4,-93,2.4,4.4,OUT,0);}}disc(c,8,-72,5,4,OUT,0);if(o.talk&&Math.sin(t*14)>0)disc(c,6,-65,5,3.6,'#7a1f35',2.5);
  blob(c,'M-26 -66 Q2 -52 30 -66 L31 -54 Q2 -40 -28 -54Z',col,4);blob(c,'M14 -56 L26 -58 L30 -30 L16 -30Z',col,4);if(o.button)disc(c,22,-46,5.4,5.4,'#e2483d',3);
  if(k===3){blob(c,'M-30 -112 Q2 -128 34 -112 L33 -119 Q2 -134 -29 -119Z','#3b2a5a',4);blob(c,'M-18 -120 L-20 -154 Q2 -162 24 -154 L22 -120 Q2 -128 -18 -120Z','#3b2a5a',5);blob(c,'M-18 -124 Q2 -132 22 -124 L22 -132 Q2 -140 -19 -132Z','#ffc93c',0);}
  if(o.lamp){line(c,[[22,-44],[46,-48]],7,'#eaf3fb');line(c,[[46,-48],[46,-36]],3,OUT);rr(c,37,-37,18,22,5,'#ffe07c',4);}
  c.restore();
}
FACES.fox=port(g=>fox(g,34,142,.98,{t:.4,k:3}));FACES.penguin=port(g=>penguin(g,34,146,1.1,{t:.4,k:1}));
// Соёот ноён, the Tusk Lord. o.mode: idle, wind, hit, stun, sink or calm. o.kind: throw, slam or roar. o.w: wind-up 0-1.
function tusk(c,x,y,s,o={}){
  const t=o.t||0,m=o.mode||'idle',calm=m==='calm',b=Math.sin(t*1.7)*3,w=Math.min(1,(o.w||0)*1.5),up=m==='wind'?w:0,head=m==='hit'&&o.kind==='slam'?26:m==='stun'?14+Math.sin(t*6)*4:-up*(o.kind==='roar'?20:o.kind==='slam'?26:6)+b;
  c.save();c.translate(x,y);c.scale(s*(o.flip?-1:1),s);if(m!=='sink')disc(c,0,2,118,17,'#1f4f7a55',0);
  blob(c,`M-108 6 Q-132 -60 -78 -118 Q-40 ${-158+b} 0 ${-158+b} Q44 ${-158+b} 80 -118 Q134 -60 108 6 Q0 20 -108 6Z`,'#9a6f63',7);blob(c,'M-60 4 Q-70 -62 0 -84 Q70 -62 60 4 Q0 14 -60 4Z','#c79a86',0);
  if(!calm){for(const [X,Y,e] of [[-74,-52,'🗝️'],[-62,-22,'🔔'],[74,-50,'👢'],[64,-20,'🧸']]){line(c,[[X*1.25,Y-16],[X*.6,Y-10]],-5,'#d8b26a');text(c,e,X,Y,22);}}
  const F=(q,X,Y,a)=>{c.save();c.translate(q*X,Y);c.rotate(q*a);blob(c,'M-20 -10 Q-30 34 -14 58 Q4 66 20 54 Q28 22 18 -10Z','#7f574e',6);c.restore();};
  if(m==='wind'&&o.kind==='throw'){F(-1,92,-74,.5+w*1.9);F(1,96,-62,-.5);}else if(m==='wind'&&o.kind==='slam'){F(-1,92,-84,.4+w*2.2);F(1,92,-84,.4+w*2.2);}else if(m==='stun'){F(-1,98,-54,-.9);F(1,98,-54,-.9);}else{F(-1,96,-62,-.5+b*.02);F(1,96,-62,-.5-b*.02);}
  c.translate(0,head);blob(c,'M-62 -120 Q-70 -196 0 -200 Q70 -196 62 -120 Q40 -92 0 -92 Q-40 -92 -62 -120Z','#a87a6c',6);
  for(const q of [-1,1]){blob(c,`M${q*14} -112 Q${q*18} -66 ${q*24} -40 Q${q*36} -66 ${q*36} -112Z`,'#fff4d8',5);if(calm)line(c,[[q*28-9,-158],[q*28,-163],[q*28+9,-158]],-4,OUT);else if(m==='stun')text(c,'✕',q*28,-158,20,OUT,null);else{disc(c,q*28,-160,8,9,'#fff',0);disc(c,q*26,-159,4.6,6,OUT,0);if(!o.sad)line(c,[[q*16,-168],[q*42,-178]],-6,'#5d3a34');}}
  if(o.sad&&!calm)for(const q of [-1,1])line(c,[[q*16,-176],[q*40,-168]],-5,'#5d3a34');
  blob(c,'M-44 -124 Q-46 -148 -14 -146 Q0 -140 14 -146 Q46 -148 44 -124 Q36 -104 14 -108 Q0 -112 -14 -108 Q-36 -104 -44 -124Z','#d9b09c',5);disc(c,0,-144,12,8,OUT,0);for(const q of [-1,1])for(let i=0;i<4;i++)disc(c,q*(16+i*7),-126+i%2*7,1.9,1.9,'#7a4a40',0);
  if(m==='wind'&&o.kind==='roar'||m==='hit'&&o.kind==='roar'||o.talk&&Math.sin(t*12)>0)disc(c,0,-104,11,m==='hit'?12:8,'#7a1f35',4);
  blob(c,'M-46 -190 L-50 -226 L-26 -210 L0 -236 L26 -210 L50 -226 L46 -190 Q0 -206 -46 -190Z',calm?'#bfe8f7':'#8fd6f2',5);disc(c,0,-212,6,6,'#ffc93c',3);c.restore();
}
FACES.tusk=port(g=>tusk(g,64,152,.72,{t:.6}));
Object.assign(floatPaint,{
  stall(c){for(const x of [-46,46])line(c,[[x,0],[x,-92]],9,OUT),line(c,[[x,0],[x,-92]],-5,'#a5683c');rr(c,-52,-44,104,40,5,'#a5683c',5);line(c,[[-50,-24],[50,-24]],3,'#6f4029');blob(c,'M-62 -80 L-50 -116 L50 -116 L62 -80 Q46 -68 31 -80 Q15 -68 0 -80 Q-15 -68 -31 -80 Q-46 -68 -62 -80Z','#c2566a',5);for(const x of [-31,31])blob(c,`M${x-14} -80 L${x*.8-9} -114 L${x*.8+9} -114 L${x+14} -80 Q${x} -70 ${x-14} -80Z`,'#fff1d8',0);for(const [e,x] of [['🗝️',-28],['🧣',2],['🎩',30]])text(c,e,x,-54,22);},
  cave(c){blob(c,'M-124 6 L-112 -70 L-78 -96 L-54 -150 L-14 -124 L20 -168 L56 -112 L92 -92 L122 6 L52 6 Q60 -78 0 -88 Q-60 -78 -52 6Z','#8fcdea',6);blob(c,'M-52 6 Q-60 -78 0 -88 Q60 -78 52 6Z','#1e4a86',4);blob(c,'M-50 -144 L-14 -122 L18 -162 L8 -120 L-40 -112Z','#f4fcff',0);},
  sword(c){c.save();c.translate(0,-20);c.rotate(-1.571);sword(c,'star',20,0,1.25);c.restore();c.save();c.translate(0,-118);c.rotate(1.571);c.restore();blob(c,'M-46 4 L-38 -34 L-16 -48 L4 -36 L26 -52 L42 -28 L48 4Z','#a9dcf2',5);blob(c,'M-34 -32 L-16 -46 L4 -34 L-8 -22Z','#f4fcff',0);}
});
