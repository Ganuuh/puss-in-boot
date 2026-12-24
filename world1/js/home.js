const HOMES=[{mn:'Хуучин шаахай',en:'Old slipper',wall:'#e58a94',wall2:'#b95a72',floor:'#f3dcc4',need:0},{mn:'Хураагчийн хайрцаг',en:'Collector’s shoebox',wall:'#d9a45c',wall2:'#a8713f',floor:'#c98f56',need:3},{mn:'Өсгийт цамхаг',en:'The High Heel',wall:'#ff8a96',wall2:'#a01f45',floor:'#8b4a5c',need:4}];
const DECOR={cushion:{mn:'Зөөлөн дэвсгэр',en:'Soft cushion',fish:40,up:8},lamp:{mn:'Өнгөт гэрэл',en:'Fairy lights',fish:60,up:5},poster:{mn:'Шумбагчийн зураг',en:'Scuba poster',fish:80,up:5},stove:{mn:'Халуун зуух',en:'Hot stove',fish:120,up:8},tv:{mn:'Хуучин зурагт',en:'Old TV',fish:150,up:9}};
// Paid bundles. The price shown is always the one in the Usions commerce catalog; `ask` is only our suggestion.
const BUNDLES={sofa_rug:{mn:'Буйдан + Хивс',en:'Sofa + rug',ask:1500,up:25},disco:{mn:'Диско багц',en:'Disco bundle',ask:2500,up:20},royal:{mn:'Хааны ор',en:'Royal bed',ask:3500,up:40}};
const has=id=>S.decor[id]||S.owned[id];
const comfort=()=>2*(level()-1)+Object.entries(Object.assign({},DECOR,BUNDLES)).reduce((n,[k,v])=>n+(has(k)?v.up:0),(S.oroo===3?15:0)+(S.nest?5:0));
function drawItem(c,id,T=0){ // origin = floor contact point
  if(id==='box'){ rr(c,-62,-34,124,36,5,'#c98f56'); rr(c,-52,-42,104,20,5,'#8a5a3a',3.5); c.fillStyle='#e8b98a'; c.beginPath(); c.moveTo(-62,-34);c.lineTo(-86,-18);c.lineTo(-80,-10);c.lineTo(-60,-22);c.closePath();c.fill();c.strokeStyle=OUT;c.lineWidth=3.5;c.stroke(); text(c,'№ 42',0,-14,17,'#8a5a3a',null); }
  if(id==='cushion'){ shape(c,new Path2D('M-70 -6 Q-78 -34 -52 -34 Q0 -44 52 -34 Q78 -34 70 -6 Q0 8 -70 -6Z'),'#ff7a90','#d9536f','#ffc0cb'); c.fillStyle='#ffd23f'; for(const x of[-68,68]){c.beginPath();c.arc(x,-20,7,0,7);c.fill();c.strokeStyle=OUT;c.lineWidth=3;c.stroke();} }
  if(id==='sofa_rug'){ shape(c,new Path2D('M-96 -26 L-96 -84 Q-96 -104 -72 -104 L72 -104 Q96 -104 96 -84 L96 -26Z'),'#3aa58f','#26796a','#8fe3cf'); for(const q of[-1,1])rr(c,q*92-18,-66,36,62,14,'#33937f'); rr(c,-74,-50,73,34,10,'#54c4ac'); rr(c,1,-50,73,34,10,'#54c4ac'); rr(c,-52,-82,34,30,8,'#ffc93c'); }
  if(id==='royal'){ rr(c,-92,-128,184,124,[50,50,8,8],'#8b2f6b'); rr(c,-76,-112,152,70,[38,38,4,4],'#c24d95',3); rr(c,-96,-46,192,40,12,'#ffe6f3'); rr(c,-96,-30,192,26,10,'#e0567a'); text(c,'👑',0,-130,38,'#fff',null); for(const x of[-88,88])rr(c,x-7,-66,14,64,5,'#ffd23f'); }
  if(id==='poster'){ rr(c,-36,-96,72,96,5,'#ffd86b'); drawCat(c,'guuba',0,-12,.38,{noShadow:true,pose:guubaDance(.13)}); text(c,'ШУМБА',0,-86,13,'#ff5b5b',null); }
  if(id==='stove'){ rr(c,-8,-190,16,120,3,'#4b4764'); rr(c,-34,-76,68,70,9,'#5d5a78'); rr(c,-22,-60,44,32,7,'#ff8a2e'); c.fillStyle='#ffd23f'; c.beginPath(); c.ellipse(0,-38,11,12+Math.sin(T*9)*3,0,0,7); c.fill(); for(const x of[-26,20])rr(c,x,-8,8,10,2,'#2b2643',3); }
  if(id==='tv'){ rr(c,-46,-22,92,22,5,'#8a5a3a'); rr(c,-40,-82,80,60,9,'#d8344e'); rr(c,-32,-75,52,45,7,(T*2|0)%2?'#8fd8ff':'#b9f0d2',3); drawCat(c,'har',-6,-33,.19,{noShadow:true,pose:harDance(T)}); c.strokeStyle=OUT;c.lineWidth=3.5;c.beginPath();c.moveTo(0,-82);c.lineTo(-18,-106);c.moveTo(0,-82);c.lineTo(20,-104);c.stroke(); }
  if(id==='lamp'){ c.strokeStyle=OUT;c.lineWidth=3;c.beginPath();c.moveTo(-190,0);c.quadraticCurveTo(-95,46,0,10);c.quadraticCurveTo(95,46,190,0);c.stroke(); for(let i=0;i<13;i++){const x=-180+i*30,y=6+Math.abs(Math.sin((x+190)/190*Math.PI))*18; c.fillStyle=['#ff5b5b','#ffc93c','#5fd6a4','#4db8ff'][i%4]; c.globalAlpha=(T*2+i|0)%2?1:.6; c.beginPath();c.ellipse(x,y+8,6,8,0,0,7);c.fill();c.globalAlpha=1;c.lineWidth=2.5;c.stroke();} }
  if(id==='disco'){ c.strokeStyle=OUT;c.lineWidth=4;c.beginPath();c.moveTo(0,-60);c.lineTo(0,0);c.stroke(); c.save(); c.beginPath();c.arc(0,26,28,0,7);c.fillStyle='#cfd8f7';c.fill();c.clip(); for(let i=-3;i<4;i++)for(let j=-3;j<4;j++){c.fillStyle=['#fff','#9fb4ff','#ff9fd0','#8fe3cf'][Math.abs(i*3+j+(T*3|0))%4];c.fillRect(i*10-4,26+j*10-4,8,8);} c.restore(); c.beginPath();c.arc(0,26,28,0,7);c.lineWidth=4.5;c.stroke(); }
}
// While waiting to free Хар, a nap ends at nightfall instead of skipping the night.
const duskNap=()=>hunting()&&S.hunt===5&&S.clock>=6&&S.clock<20;
function drawCozyRoom(c,lv,T){
  if(lv<2)return;
  c.save();
  if(!has('sofa_rug')){
    disc(c,0,48,158,36,'#8d3751',4);
    disc(c,0,48,145,29,'#f5b869',0);
    disc(c,0,48,138,25,'#bb4b5e',0);
    for(let i=-5;i<=5;i++)disc(c,i*22,60,4,2,'#ffe3a3',0);
  }
  if(lv>=3){
    c.strokeStyle='#57334a'; c.lineWidth=3;
    c.stroke(new Path2D('M-196 -360 Q0 -274 196 -360'));
    for(let i=-7;i<=7;i++){
      const x=i*26, y=-310+43*(x/196)**2;
      c.shadowColor='#ffb641'; c.shadowBlur=12+3*Math.sin(T+i);
      disc(c,x,y,5,8,i%2?'#ffe594':'#fff6c6',1);
    }
    c.shadowBlur=0;
  }
  if(lv>=4){
    for(const x of [-55,55]){
      c.save(); c.translate(x,-7); c.rotate(x*.004);
      rr(c,-36,-46,72,56,16,'#367d83',4);
      rr(c,-29,-39,58,42,11,'#65b7ae',2);
      if(lv>=6)disc(c,0,-18,7,7,'#ffda77',2);
      c.restore();
    }
  }
  if(lv>=5){
    const glow=c.createRadialGradient(0,-10,10,0,-10,230);
    glow.addColorStop(0,'#ffcf6a66'); glow.addColorStop(1,'#ffb03700');
    c.fillStyle=glow; c.fillRect(-230,-240,460,460);
  }
  if(lv>=7){
    for(const x of [-110,110]){
      rr(c,x-14,3,28,26,6,'#c56846',3);
      for(const i of [-1,0,1])disc(c,x+i*11,-9-Math.abs(i)*5,8,15,'#56a883',2);
      if(lv>=8)disc(c,x,-28,9,9,'#ffcc4d',2);
    }
  }
  c.restore();
}
const Home={
  enter(){ this.z=0; this.lick=0; this.p=0; this.ui(); hud(); $('goal').textContent=goalText(); onTap=(x,y)=>{ const q=(this.spots||[]).find(s=>dist(x,y,s[0],s[1])<52); if(q){go(Meme,q[2],{replay:1});return true;} return true; }; },
  ui(){ const p=el('div','pad'), a=el('div','row'), b=el('div','row'); const c=clawCost();
    p.classList.add('home'); a.append(btn(duskNap()?'🌙 '+t('20:00 хүртэл','Until 20:00'):'😴 '+t('Унтах','Sleep'),'go',()=>this.sleep()),btn('👅 '+t('Долоох','Wash'),'alt',()=>{ if(this.lick>0||this.z>0)return; this.lick=WASH; this.wet=0; [0,1,2,3,4].forEach(i=>{ Snd.tone(520,.09,'sine',.16,.45+i*.33,260); Snd.hit(.05,.08,.45+i*.33,2600); }); }));
    a.append(btn('🍽️ '+t('Идэх','Eat')+' 3🐟','',()=>{ if(S.fish<3)return toast(t('3 🐟 хэрэгтэй','You need 3 🐟')); if(S.food>92)return toast(t('Цадсан байна!','You are full!')); gain({fish:-3,food:17,hp:6}); Snd.good(); toast('🍖 +17 · ❤️ +6'); })); if(S.step===3&&!S.nest)b.append(btn('🛏️ '+t('Үүр','Nest'),nestReady()?'go':'alt',nestSheet));
    b.append(btn('🛋️ '+t('Тавилга','Decor'),'',()=>this.shop('decor')),btn(`🐾 ${t('Хумс','Claws')}${S.step===3&&!S.nest?'':' '+S.claw} · ${c}🐟`,'alt',()=>{ if(S.fish<c)return toast(t('Загас хүрэхгүй байна','Not enough fish')); S.fish-=c; S.claw++; Snd.good(); hud(); Save.now(1); this.ui(); }));
    if(S.har&&!S.gone)b.append(btn(Har.story()?'🐈‍⬛ Хар ❗':'🐈‍⬛ Хар',Har.story()?'go':'alt',()=>Har.sheet()));
    const mt=['meal','tea'].filter(k=>S[k]>0); if(mt.length){ const r=el('div','row'); mt.forEach(k=>r.append(btn(itemIcon[k]+' '+itemName(k)+' ×'+S[k],'',()=>{ refill(k); this.ui(); }))); this.mr_=r; } p.append(a,b,...(mt.length?[this.mr_]:[]),btn('🚪 '+t('Гадаа гарах','Go outside'),'alt',()=>Har.canShare(60)?Har.share(()=>go(World)):go(World))); layer(p); },
  sleep(confirmed=false){ if(this.z>0||this.lick>0)return;
    const full=!duskNap()&&(S.step===2||storyNightReady()||S.clock>=18||S.clock<6);
    if(!confirmed&&S.food<=(full?38*hard():15)){
      const s=sheet(t('Хоол хүрэлцэхгүй байна','Too hungry to sleep'),()=>this.ui());
      s.append(el('p','lead',t('Унтвал хоолны нөөц 0 болж нэг амиа алдана. Эхлээд хооллоорой.','Sleeping will drain your food to zero and cost a life. Eat first.')),
        btn(t('Буцах','Go back'),'go',()=>this.ui()),btn(t('Унтах · −1 амь','Sleep · −1 life'),'alt',()=>this.sleep(true)));
      return layer(s);
    }
    layer(); this.z=2.6; const up=comfort(); [392,330,262].forEach((f,i)=>Snd.tone(f,.5,'sine',.2,i*.4)); const dusk=duskNap(), all=!dusk&&(S.step===2||storyNightReady()||S.clock>=18||S.clock<6); setTimeout(()=>{ if(scene!==this)return; let msg; if(dusk){ S.clock=20; gain({en:30,hp:15,food:-15}); msg='🌙 20:00 · '+t('Харанхуй боллоо. Одоо яв!','It is dark. Time to go!'); } else if(!all){ S.clock+=3; gain({en:26,hp:15,food:-15}); msg='⚡ +26 · 🍖 −15 · '+t('3 цаг өнгөрлөө','3 hours passed'); if(S.clock>=20)msg+=' 🌙'; } else { const cold=S.home===0&&!has('stove'), coal=cold&&S.mc>0, fed=S.food>=12, warm=!cold||coal||S.nest, h=hard(), knit=warm&&S.food>=60&&S.lives<9; if(coal)S.mc--; morning(); S.warm=!cold||coal?100:S.nest?72:30; gain({en:55+up,food:-38*h,hp:fed&&warm?22+up/3:warm?4:-14}); msg=!warm?t('🥶 Шөнөжин даарлаа! Үүр засах хэрэгтэй','🥶 You froze all night! Build a nest'):!fed?t('🍖 Өлсгөлөн унтсан тул эдгэрсэнгүй','🍖 You slept hungry and did not heal'):'☀️ '+D()+t('-р өдөр · ⚡ +',' day · ⚡ +')+(55+up)+' · 🍖 −'+Math.round(38*h); if(depleted())return; if(knit){ S.lives++; msg+=' · 🐱 '+t('+1 амь: цатгалан, дулаан унтлаа','+1 life: slept warm and full'); } if(S.step===3)S.nights++; if(storyNightReady()){ hud(); Save.now(1); return scene===Home&&go(Night); } if(S.step===2){ next(3); S.tday=0; jobsToday(); setTimeout(()=>{ if(scene!==Home)return; talk([['hero','Шөнөжин хэн нэгэн холоос «Эхлээд хоол, дараа нь бодол» гэж давтаад унтуулсангүй. Хэн шөнө дунд зөвлөгөө өгдөг юм бэ?','',{mouth:'flat',lid:.45}],['hero','Бррр! Шаахайн ул мөс шиг хүйтэн. Хайрцаг, оймс олж үүр засъя.','Brrr! This slipper is cold as ice. I need boxes and socks for a nest.',{mouth:'open'}],['hero','📦 Хайрцагны хороонд, 🧦 Оймсны тариаланд элбэг. 🗺️ Зургаа харъя!','📦 are in the Shoebox Quarter and 🧦 in the Sock Fields. 🗺️ Check the map!',{mouth:'smile'}]],()=>Home.ui()); },700); } else nestCheck(); } hud(); toast(msg); Save.now(1); if(scene===this){this.ui();$('goal').textContent=goalText();} },2500); },
  async shop(tab){ const s=sheet(t('Гэр тохижуулах','Decorate'),()=>this.ui()), tabs=el('div','tabs'), list=el('div','scroll'); [['decor',t('Тавилга','Decor')],['vip',t('Багц','Bundles')],['homes',t('Гэр','Homes')]].forEach(q=>tabs.append(btn(q[1],tab===q[0]?'on':'',()=>this.shop(q[0])))); s.append(tabs,list); layer(s);
    const row=(id,name,sub,b,vip)=>{ const r=el('div','item'+(vip?' vip':'')),d=el('div','',name); d.append(el('small','',sub)); if(id){ const c=el('canvas');c.width=c.height=140;c.style.width=c.style.height='70px';const g=c.getContext('2d');const wide=id==='lamp'?.17:id==='royal'||id==='sofa_rug'?.32:id==='stove'?.33:.5;g.scale(2,2);g.translate(35,id==='lamp'?28:id==='disco'?22:62);g.scale(wide,wide);drawItem(g,id,1);r.append(c);} r.append(d,b); list.append(r); };
    if(tab==='decor')for(const id in DECOR){ const q=DECOR[id],own=has(id),b=btn(own?'✓':q.fish+' 🐟',own?'go':'',()=>{ if(S.fish<q.fish)return toast(t('Загас хүрэхгүй байна','Not enough fish')); S.fish-=q.fish; S.decor[id]=1; Snd.good(); hud(); Save.now(1); this.shop(tab); }); b.disabled=!!own; row(id,t(q.mn,q.en),t('Унтахад','Sleep')+' ⚡ +'+q.up,b); }
    if(tab==='homes')HOMES.map((h,i)=>[h,i]).sort((a,b)=>a[0].need-b[0].need).forEach(([h,i])=>{ const open=S.wins>=h.need,b=btn(S.home===i?'✓':open?t('Нүүх','Move in'):'🔒',S.home===i?'go':'',()=>{S.home=i;Save.now(1);Snd.good();this.shop(tab);}); b.disabled=!open||S.home===i; row(null,t(h.mn,h.en),open?t('Чинийх','Yours'):t('Эзнийг нь ялж ав','Beat its owner to take it'),b); });
    if(tab==='vip'){ const cat=await Shop.state(); if(!list.isConnected)return; for(const id in BUNDLES){ const q=BUNDLES[id],own=has(id),pr=cat&&cat[id],b=btn(own?'✓':pr?pr+' '+t('кредит','credits'):t('Удахгүй','Soon'),own?'go':'',()=>Shop.buy(id,()=>this.shop(tab))); b.disabled=!!own||!pr; row(id,t(q.mn,q.en),t('Унтахад','Sleep')+' ⚡ +'+q.up+' · '+t('үүрд чинийх','yours forever'),b,1); } } },
  update(dt){ this.z=Math.max(0,this.z-dt); S.warm=clamp(S.warm+dt*5,0,Math.max(S.warm,S.home||S.nest||has('stove')?100:70)); if((this.hh=(this.hh||0)+dt)>1){ this.hh=0; hud(); } if(this.lick>0){ this.lick-=dt; if(this.lick<.8&&!this.wet){ this.wet=1; gain({cl:22,en:-2}); toast('💧 +22'); Snd.good(); if(S.cl>=80)did('clean'); } } },
  draw(){ const c=cx,h=HOMES[S.home],T=G.t,Z=Math.min(W/400,H/740),fy=H*.585,X=W/2,posing=PhotoMode.active(); if(posing){ c.save(); PhotoMode.frame(c,X+8*Z,fy-40*Z); } const g=c.createLinearGradient(0,0,0,fy); g.addColorStop(0,h.wall2); g.addColorStop(1,h.wall); c.fillStyle=g; c.fillRect(0,0,W,fy); c.save(); c.translate(X,fy); c.scale(Z,Z); const L=-W/2/Z,R=W/2/Z,Tp=-fy/Z;
    if(!window.Room?.back(c,{L,R,Tp,Z,T})){
    if(S.home===0){ for(let y=-26,i=0;y>Tp-30;y-=34,i++)for(let x=L-40+(i%2)*22;x<R+30;x+=44)disc(c,x,y,27,21,i%2?'#ffd3d3':'#ffe2dc',0); c.strokeStyle='#fff'; c.lineWidth=5; c.setLineDash([16,12]); for(const x of[-140,140]){ c.beginPath(); c.moveTo(x,0); c.quadraticCurveTo(x*1.15,-160,x*.9,Tp); c.stroke(); } c.setLineDash([]); disc(c,0,-250,52,52,'#ffe9b0',5); disc(c,0,-250,38,38,skyGlow()>.5?'#4a3f8f':'#8fd0ff',4); for(const[a,b]of[[-14,-14],[14,-14],[-14,14],[14,14]])disc(c,a,-250+b,6,6,'#ffe9b0',3); }
    if(S.home===1){ c.strokeStyle='#0002';c.lineWidth=5;for(let x=Math.ceil(L/22)*22;x<R;x+=22){c.beginPath();c.moveTo(x,0);c.lineTo(x,Tp);c.stroke();} rr(c,-150,-290,150,84,6,'#fff',4.5); text(c,'ТҮРЭЭС',-75,-266,24,'#d8344e',null); text(c,'№ 42',-75,-234,26,OUT,null); c.strokeStyle='#d8344e'; c.lineWidth=8; c.beginPath(); c.moveTo(-146,-212); c.lineTo(-6,-284); c.stroke(); win(c,56,-290,92,84,1); }
    if(S.home===2){ rr(c,-178,-320,356,220,10,'#2e2766'); c.fillStyle='#fff'; for(let i=0;i<20;i++){c.beginPath();c.arc(-170+(i*71)%340,-314+(i*31)%90,1.7,0,7);c.fill();} this.bt=this.bt||[['#b5654a','#8a4433'],['#4f9f83','#35735f'],['#c98bb0','#9a5f86'],['#6f86c4','#4c5f97']].map(k=>sprite(110,150,g=>{ g.translate(0,4); PAINT.boot(g,110,142,{c:k[0],d:k[1]}); })); c.save(); c.beginPath(); c.roundRect(-176,-318,352,218,9); c.clip(); disc(c,0,-60,240,66,'#5d8a5e',0); this.bt.forEach((q,i)=>c.drawImage(q,-172+i*88,-228+(i%2)*18,96,131)); c.restore(); c.strokeStyle='#ffd23f';c.lineWidth=7;c.beginPath();c.moveTo(0,-320);c.lineTo(0,-100);c.stroke();c.strokeRect(-178,-320,356,220); }
    if(S.nest&&S.home===0){ for(const[x,y,w]of[[-74,4,56],[84,6,60],[62,-30,46]])rr(c,x-w/2,y-34,w,34,4,'#c98f56',4); c.fillStyle='#d8344e'; c.beginPath(); c.ellipse(-78,-30,30,9,.1,0,7); c.fill(); c.strokeStyle=OUT; c.lineWidth=3.5; c.stroke(); }
    const fg=c.createLinearGradient(0,0,0,220); fg.addColorStop(0,h.floor); fg.addColorStop(1,'#2a1e44'); c.fillStyle=fg; c.fillRect(L,0,R-L,H/Z); c.strokeStyle=OUT;c.lineWidth=5;c.beginPath();c.moveTo(L,0);c.lineTo(R,0);c.stroke();
    drawCozyRoom(c,level(),T);
    if(has('sofa_rug')){ c.beginPath();c.ellipse(0,62,176,34,0,0,7);c.fillStyle='#d8344e';c.fill();c.lineWidth=4;c.stroke();c.beginPath();c.ellipse(0,62,142,24,0,0,7);c.strokeStyle='#ffd23f';c.lineWidth=5;c.stroke(); }
    }
    const at=(id,x,y,s=1)=>{ if(!has(id))return; c.save();c.translate(x,y);c.scale(s,s);drawItem(c,id,T);c.restore(); };
    at('poster',-126,-90); at('stove',156,8); at('tv',-142,22,.95); at('disco',0,-300);
    c.save(); c.translate(0,-238); if(has('lamp'))drawItem(c,'lamp',T); c.restore();
    const bed=has('royal')?'royal':has('sofa_rug')?'sofa_rug':has('cushion')?'cushion':'box'; c.save(); c.translate(8,26); drawItem(c,bed,T); c.restore();
    const by={royal:-14,sofa_rug:-18,cushion:0,box:-2}[bed];
    if(posing)PhotoMode.group(c,8,by+26,.34+.26*growth(),T);
    else if(this.z>0){ drawCat(c,'hero',8,by+26,.62,{act:'sleep',noShadow:true,t:T,boss:0,pose:{lid:1,mouth:'smile',hy:22+Math.sin(T*2)*2,sq:1.6,hr:.22,lx:-20,ly:-48,rx:20,ry:-48}}); for(let i=0;i<3;i++){const q=(T*.5+i/3)%1;c.globalAlpha=1-q;text(c,'z',62+q*34,-86-q*70,16+q*18);c.globalAlpha=1;} }
    else if(this.lick>0&&heroReady)drawWash(c,8,by+26,(.42+.26*growth()),WASH-this.lick);
    else drawCat(c,'hero',8,by+26,(.34+.26*growth()),{act:'sit',tilt:this.lick>0?Math.sin(T*16)*.05:0,sq:this.lick>0?Math.sin(T*8)*.4:0,noShadow:true,t:T,boss:isBoss(),pose:this.lick>0?{lx:-6,ly:-104,lex:-46,ley:-78,mouth:'open',lid:.6,hr:Math.sin(T*14)*.08}:{hy:Math.sin(T*2.2)}});
    const cr=posing?[]:crew(); this.spots=[]; if(!posing&&S.camel)camel(c,-128,120,.62,{t:T,talk:Math.sin(T*.5)>-.2,mic:1}); cr.forEach((n,j)=>{ const i=j+(S.camel?1:0),x=i===2?0:i?132:-132,y=i===2?98:112; drawCat(c,n,x,y,.5,{t:T+i,pose:n==='har'?HarMood.pose(T):guubaDance(T)}); this.spots.push([X+x*Z,fy+(y-60)*Z,n]); });
    if(S.oroo===3){ c.save(); c.translate(0,104); family(c,T); c.restore(); }
    c.restore(); if(posing)c.restore(); if(this.z>0){ c.fillStyle=`rgba(16,10,40,${Math.min(.68,this.z,(2.6-this.z)*1.2)})`; c.fillRect(0,0,W,H); } }
};
// Decor sold for credits goes through Usions' own catalog, so no game server is needed.
const Shop={async state(){ try{ if(!HOST||!Usion.commerce)return null; const s=await Usion.commerce.getState(); if(!s||!s.ready)return null; this.own(s.owned); const o=this.prices={}; ((s.catalog&&s.catalog.products)||[]).forEach(p=>o[p.id||p.product_id]=p.price!=null?p.price:p.amount); return o; }catch(e){return null;} },
  own(l){ const ids=Array.isArray(l)?l.map(x=>typeof x==='string'?x:(x.productId||x.product_id||x.id)):Object.keys(l||{}).filter(k=>l[k]); S.owned=Object.assign({},S.mine); ids.forEach(i=>{ if(BUNDLES[i]||CUTE[i]||GEAR[i]||i==='horse')S.owned[i]=1; }); },
  async buy(id,done){ if(this.busy)return; this.busy=1; try{ const r=await Usion.commerce.purchase(id); if(r&&r.owned){ this.own(r.owned===true?Object.keys(Object.assign({},S.owned,{[id]:1})):r.owned); Snd.win(); toast('🎁 Шинэ юм чинь ирлээ!'); Save.now(1);} }catch(e){ if(!e||e.code!=='CANCELLED')toast(t('Худалдан авалт амжилтгүй','Purchase failed')); } this.busy=0; done(); } };
