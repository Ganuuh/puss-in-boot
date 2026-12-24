// ---------- days, cold, jobs and name on the street ----------
const ST={DIG:0,BUUZ:1,SLEEP:2,NEST:3,GUUBA:4,PAWN:5,HAR:6,KIDS:7,G1:8,G2:9,END:10,DANCE:97,G3:99};
const TOP=999, isBoss=()=>false, WINAT=[3,4], GDOOR=['gang1','gangM'], GSTEP=[8,9], NEED=[6,27], NEST={mb:2,mr:1};
// The street day turns over at six in the morning.
const D=()=>Math.floor((S.day*24+S.clock-6)/24), hoursNow=()=>S.day*24+S.clock, isNight=()=>S.clock>=20||S.clock<6, storm=()=>!S.thaw&&D()%5===3;
// The first days are gentle. From the nest on, hunger and cold bite harder.
const hard=()=>S.step>=ST.END?1.1:S.step>=ST.NEST?1.2:1;
const gangNow=()=>GSTEP.indexOf(S.step), known=()=>S.rep>=(NEED[gangNow()]||0), rested=()=>S.fday!==D();
// v2 had no Далжгар Хар in World 1. Older saves go back to his chapter and then skip whatever was already done.
const upSave=v=>{ v=toSt2(v2to3(v)); return v&&v.v===3&&v.map!==2?Object.assign({},v,{map:2,px:DEN[0],py:DEN[1]+60,got:0}):v; }, v2to3=v=>v&&v.v===2?Object.assign({},v,{v:3,ch:v.step>=7?4:0},v.step>=7?{step:7,hunt:0,clue:0,crow:0,bait:0,power:0}:{}):v;
// Saves from before Эмээ: the chapters were in another order. Nobody loses progress.
const toSt2=v=>{ if(!v||v.v!==3||v.st===2)return v; const s=v.step, n=s<4?s:s<6?4:s<9?s-1:s; return Object.assign({},v,{st:2,step:n,gm:n<2?0:n<4?1:4,gd:0,gmd:n>3?1:0,mshop:v.har?1:0,ch:CHAP.filter(q=>q[0]<=n).length}); };
// ---------- needs ----------
const DAMAGE={dog:40,bankhar:48,cart:45};
const depleted=()=>BARS.some(([k])=>S[k]<=0)||inDesert()&&S.water<=0;
function recoverVitals(){
  for(const [k] of BARS)S[k]=Math.max(30,S[k]);
}
const WARN={food:['🍖 Өлсөж байна! Хоол олж ид','🍖 Starving! Find food'],warm:['🔥 Даарч байна! Гэртээ эсвэл галд ойрт','🔥 Freezing! Get home or to a fire'],en:['⚡ Ядарч байна. Гэртээ очиж унт','⚡ Worn out. Go home and sleep'],cl:['💧 Бохирдсон. Хэн ч загас өгөхгүй!','💧 Too dirty. People will not feed you!']};
const lowNow={}; let hAcc=0;
function live(dt){ if($('layer').children.length)return; const d0=D(), h=hard(), n=S.clock; S.clock+=dt*.07; if(S.clock>=24){S.clock-=24;S.day++;} if(D()!==d0)newDay(); if(S.clock>=20&&n<20&&n>12)toast('🌙 '+t('Шөнө боллоо. Хүйтэрнэ шүү!','Night falls. It gets cold!'));
  const p=World.p, fire=BARRELS.some(b=>dist(p.x,p.y,b[0],b[1])<120), steam=dist(p.x,p.y,...SPOTS.manhole)<90; World.fire=fire; if(fire&&S.warm>99)did('fire');
  const late=S.clock>=1&&S.clock<6; S.food=clamp(S.food-dt*.6*h,0,100); S.en=clamp(S.en-dt*(inLove()?.42:.36)*h*(late?2.4:1),0,100); S.cl=clamp(S.cl-dt*.1,0,100);
  S.warm=clamp(S.warm+dt*(fire?9:steam?4:-(isNight()?1:S.clock>=17?.65:.42)*(storm()?1.6:1)*h),0,100);
  if(S.hp>0)S.hp=clamp(S.hp+dt*((S.cl<12?-.15:0)||(S.food>45&&S.warm>30?.22:0)),0,100);
  for(const k in WARN){ const l=S[k]<20; if(l&&!lowNow[k]){ toast(t(...WARN[k])); Snd.tone(330,.14,'triangle',.16,0,-60); } lowNow[k]=l||!!lowNow[k]&&S[k]<26; }
  deathNear(dt); hAcc+=dt; if(hAcc>1){hAcc=0;hud();}  }
function faint(no){ if(no!==1&&canRescue()){ for(const [k] of BARS)if(S[k]<=0)S[k]=1; if(inDesert()&&S.water<=0)S.water=1; return faintAsk(); } if(S.inForest)S.inForest=0; if(S.inSea)S.inSea=0; if(S.inFire)S.inFire=0; if(S.inTal)S.inTal=0; if(S.inDesert){ S.inDesert=0; S.water=70; } const lost=S.lives>1?Math.ceil(S.fish*.25):0; morning(); recoverVitals(); S.hp=45; S.food=Math.max(S.food,30); S.en=Math.max(S.en,45); S.warm=55; S.fish-=lost; S.px=DEN[0]; S.py=DEN[1]+60; S.lives--; Snd.bad(); go(Home); hud(); visit9(); Save.now(1); }
function morning(){ const d0=D(); if(S.clock>=7)S.day++; S.clock=7; if(D()!==d0)newDay(); }
function newDay(){ World.bins.forEach(b=>b.cd=0); S.caught=0; S.sus=0; jobsToday(); if(storm())setTimeout(()=>scene!==Intro&&toast('🌨️ Өнөөдөр цасан шуургатай! Маш хурдан даарна'),1500); }
// ---------- jobs: three a day, each one makes your name bigger ----------
const JOBS={dig:[4,'🧰','Авдар уудал','Search chests'],beg:[2,'🐟','Товчин хүнээс загас гуй','Beg fish from button folk'],buuz:[1,'🥟','Мухлагт хулгана барь','Catch mice at the shop'],loot:[3,'📦','Газраас эд зүйл түү','Pick up useful things'],clean:[1,'💧','Цэвэр байдлаа 80 хүргэ','Get your clean bar to 80'],fire:[1,'🔥','Гал дээр бүрэн дулаац','Warm up fully at a fire'],fish:[3,'🎣','Тосны нуураас загас барь','Catch fish in Polish Lake'],visit:[1,'📍','Очиж үз: ','Visit: '],parcel:[1,'💌','Хүргэлт: ','Delivery: '],duel:[1,'👊','Тэнүүлч муурыг ял: ','Beat a stray cat: ']};
function jobsToday(){ if(S.tday===D()&&S.tasks)return S.tasks; S.tday=D(); if(S.step<3)return S.tasks=[]; const a=[],used=new Set(); const add=k=>{ if(used.has(k))return; used.add(k); const q={k,n:0,g:JOBS[k][0]}; if(k==='visit'){ const un=DIST.map((_,i)=>i).filter(i=>!(S.seen>>i&1)); q.a=un.length?pick(un):1+(Math.random()*6|0); } if(k==='parcel'){ q.a=Math.random()*PLACE.length|0; do q.b=Math.random()*PLACE.length|0; while(dist(...PLACE[q.a],...PLACE[q.b])<900||q.a===q.b); q.s=0; } if(k==='duel'){ q.a=Math.random()*RIVALS.length|0; q.w=pick(['tough','bor','thin','tomor','white']); } a.push(q); };
  add(pick(S.step===3||S.mshop?['dig','beg','buuz','loot']:['dig','beg','loot'])); add(S.seen===ALLSEEN?pick(['parcel','fish']):S.step===3?'visit':pick(['visit','parcel','fish'])); add(S.step>=4?'duel':pick(['clean','loot','fire'])); if(a.length<3)add('clean'); return S.tasks=a; }
const jobText=q=>{ const j=JOBS[q.k],s=t(j[2],j[3]); if(S.step===ST.END&&q.k==='beg'&&S.cl<22)return t('Гэртээ очиж биеэ цэвэрлэ','Wash at home first');
  if(q.k==='visit')return s+t(DIST[q.a][0],DIST[q.a][1]); if(q.k==='parcel'){ const n=i=>t(DIST[PLACE[i][2]][0],DIST[PLACE[i][2]][1]); return q.s?t('Хүргэх газар · ','Deliver to · ')+n(q.b):t('Илгээмж авах · ','Pick up at · ')+n(q.a); } if(q.k==='duel')return s+t(...DIST[distAt(...RIVALS[q.a])]); return s+(q.g>1?` ${q.n}/${q.g}`:''); };
const jobPay=()=>5+Math.min(5,Math.floor(S.wins/3))*2, clawCost=()=>Math.round(8*Math.pow(S.claw,1.45))*5;
function did(k,n=1,f){ const q=(S.tasks||[]).find(q=>q.k===k&&q.n<q.g&&(!f||f(q))); if(!q)return; q.n=Math.min(q.g,q.n+n); if(q.n>=q.g){ const g0=gangNow(),was=known(),all=S.tasks.every(q=>q.n>=q.g); S.rep++; gain({fish:jobPay()+(all?5:0)}); setTimeout(()=>{ Snd.win(); toast((all?t('Өдрийн ажил бүгд дууслаа! ','All jobs done! '):'✅ ')+'+1 👊 · +'+(jobPay()+(all?5:0))+' 🐟'); if(g0>=0&&!was&&known())setTimeout(()=>toast('👊 '+t('Нэр чинь гарлаа! Одоо тулалдаж болно','They know your name now. Go and fight')),2100); },350); } Save.now(1); $('goal').textContent=goalText(); sideHud(); }
// The task label and the gold arrow must refer to the same available job.
function dailyTargets(q){
  switch(q.k){
    case 'dig':return World.chestTargets();
    case 'beg':return S.cl<22?[SPOTS.manhole]:World.peds.filter(p=>p.cd<=0&&Number.isFinite(p.x)).map(p=>[p.x,p.y]);
    case 'buuz':return hoursNow()<S.sus?[]:[World.doorTarget('stall')];
    case 'loot':return LOOT.filter((_,i)=>!(S.got>>i&1)).map(([,x,y])=>[x,y]);
    case 'clean':return [SPOTS.manhole];
    case 'fire':return BARRELS;
    case 'fish':return S.caught>=IceFish.LIM?[]:ICEHOLES.map(([x,y])=>[x,y-20]);
    case 'visit':return PLACE.filter(p=>p[2]===q.a);
    case 'duel':return [RIVALS[q.a]];
    case 'parcel':return [PLACE[q.s?q.b:q.a]];
    default:return [];
  }
}
function nextDailyJob(){
  const pending=(S.tasks||[]).filter(q=>q.n<q.g);
  return pending.find(q=>dailyTargets(q).length)||pending[0];
}
function jobSpots(){ const o=[]; (S.tasks||[]).forEach(q=>{ if(q.n>=q.g)return; if(q.k==='parcel')o.push(PLACE[q.s?q.b:q.a]); if(q.k==='duel')o.push(RIVALS[q.a]); if(q.k==='visit'){ o.push(PLACE.find(z=>z[2]===q.a)); } if(q.k==='fish')o.push(ICEHOLES[0]); }); return o; }
function jobsSheet(){ if(scene!==World)return; const s=sheet('📋 '+t('Өдрийн ажил','Daily jobs'),()=>layer()); if(!S.tasks||!S.tasks.length)s.append(el('p','lead',t('Эхлээд идэж, унтаж ав. Маргаашаас ажил гарна.','Eat and sleep first. Jobs start tomorrow.'))); else [...S.tasks].sort((a,b)=>(a.n>=a.g)-(b.n>=b.g)).forEach(q=>{ const d=el('div','rec'+(q.n>=q.g?' me':'')); d.append(el('b','',q.n>=q.g?'✅':JOBS[q.k][1]),el('span','wrap',jobText(q))); const meter=el('progress'); meter.max=q.g; meter.value=q.n; d.append(meter); s.append(d); });
  const g=gangNow(); s.append(el('p','lead',t('Ажил бүр: ','Each job: ')+`+1 👊 · +${jobPay()} 🐟\n👊 `+t('Нэр хүнд: ','Fame: ')+S.rep+(g>=0?' / '+NEED[g]:''))); s.append(btn('🗺️ '+t('Зураг дээр харах','Show on the map'),'go',()=>MapUI.full())); layer(s); }
$('jobs').onclick=()=>{ Snd.unlock(); Snd.tap(); jobsSheet(); };
function sideHud(){ updateCare(); const w=scene===World, e=$('side'), s=w?sideText():'', j=$('jobs'); if(e.textContent!==s)e.textContent=s; e.hidden=!s; const k=(S.tasks||[]), active=S.step===ST.END?nextDailyJob():k.find(q=>q.n<q.g), js=k.length?`📋 ${t('Өнөөдөр','Today')} ${k.filter(q=>q.n>=q.g).length}/${k.length} · 👊 ${S.rep}\n${active?jobText(active):t("Бүх ажлаа хийлээ ✓","All done ✓")}`:''; if(j.textContent!==js){
    j.textContent=js;
    if(w&&S.step===ST.END)$('goal').textContent=goalText();
  } j.hidden=!w||!js; $('mini').hidden=!w; const c=inSteppe()?`${S.tal>15?"🌅":"🌙"} 🏮 ${Math.round(Steppe.light)}% · 🕯️ ${S.glow||0} · 🐱${S.lives}`:inFire()?`🌋 🌡️ ${Math.round(40+Fire.heat*.6)}° · ✨ ${S.spark||0} · 🐱${S.lives}`:inSea()?`🧊 ❄️ −30° · 🫧 ${S.pearl||0} · 🐱${S.lives}`:inDesert()?`${duneNight()?S.duneDark?'🌙 21:00 ▶':'🌙 00:00 ⏸':duneMorning()?'🌅 07:00 ▶':S.dune>20?'🌇 18:00 ⏸':'☀️ 15:00 ⏸'} · ⏳ ${S.sand||0} · 🐱${S.lives}`:(storm()?'🌨️ ':isNight()?'🌙 ':'☀️ ')+t(D()+'-р өдөр','Day '+D())+` · ${String(Math.floor(S.clock)).padStart(2,'0')}:${S.clock%1<.5?'00':'30'} · 🐱${S.lives}`; if($('time').textContent!==c)$('time').textContent=c; const bg=$('bag'),bt='🎒 🔮'+S.spell; if(bg.textContent!==bt)bg.textContent=bt; bg.hidden=!w&&!(farWorld()&&!noSale()); const qk=quickNeed(),qb=$('quick'); qb.hidden=!w||!qk; if(qk){ const m=ITEM[qk]&&S[qk]>0?itemIcon[qk]+' '+(qk==='meal'?'Идэх':'Уух')+' ×'+S[qk]:itemIcon[qk]+' '+(qk==='meal'?'Өлсөж байна':'Ядарч байна'); if(qb.textContent!==m)qb.textContent=m; } $('ride').hidden=!w||!(S.owned.horse||World.trial>0); }
// ---------- nest: the first real goal ----------
const nestReady=()=>S.mb>=NEST.mb&&S.mr>=NEST.mr;
const storyNightReady=()=>S.step===3&&S.nest&&!Gran.fresh();
function nestGoal(){
  if(Gran.fresh())return t('Эмээтэй уулзахаар мухлагт оч 👵','Visit Granny at the stall 👵');
  if(S.nest)return t('Гэртээ очиж унт 🌙','Go home and sleep 🌙');
  if(nestReady())return t('Гэртээ очиж үүрээ зас 🛏️','Build your nest at home 🛏️');
  return t('Үүрэндээ материал цуглуул','Gather nest materials')+` 📦${Math.min(NEST.mb,S.mb)}/${NEST.mb} 🧦${Math.min(NEST.mr,S.mr)}/${NEST.mr}`;
}
function nestSheet(){ const s=sheet('🛏️ '+t('Дулаан үүр','A warm nest'),()=>Home.ui()); s.append(el('p','lead',t('📦 Хайрцагны хороонд, 🧦 Оймсны тариаланд элбэг. Авдраас ч гарна. Үүртэй бол шөнө даарахгүй. 🪵 түлбэл бүр дулаан.','📦 are in the Shoebox Quarter and 🧦 in the Sock Fields. Chests have them too. With a nest you do not freeze at night. Burning 🪵 makes it warmer still.'))); [['📦',S.mb,NEST.mb,t('Хайрцаг','Boxes')],['🧦',S.mr,NEST.mr,t('Оймс','Socks')]].forEach(q=>{ const d=el('div','rec'+(q[1]>=q[2]?' me':'')); d.append(el('b','',q[0]),el('span','',q[3]),el('b','',q[1]+'/'+q[2])); s.append(d); }); const b=btn(t('Үүрээ засах','Build the nest'),'go',()=>{ S.mb-=NEST.mb; S.mr-=NEST.mr; S.nest=1; Snd.win(); toast('🛏️ '+t('Дулаан үүртэй боллоо!','You have a warm nest!')); nestCheck(); Save.now(1); Home.ui(); }); b.disabled=!nestReady(); s.append(b); layer(s); }
function nestCheck(){ $('goal').textContent=goalText(); }
function giveMat(m,x,y){ const q=MAT[m]; S[q[1]]++; World.pop('+1 '+q[0],x,y); if(S.step===3){ $('goal').textContent=goalText(); if(!S.nest&&nestReady())setTimeout(()=>toast(t('Үүр засахад хангалттай! Гэртээ оч','Enough for a nest! Go home')),1200); } }
// What a bin holds. Many are empty, but never three in a row.
function binLoot(b){ World.dry=World.dry||0; if(S.step===0)return {fish:7,food:12}; if(S.step===ST.HAR&&S.crow===1&&distAt(b.x,b.y)===3)return {spoon:1,fish:2}; const r=Math.random(), dump=distAt(b.x,b.y)===3; if(r<(dump?.28:.42)&&World.dry<2){ World.dry++; return null; } World.dry=0; const q=Math.random(), need=S.step===3&&!S.nest; if(q<(need?.42:.2))return {mat:need?(S.mb<NEST.mb&&(S.mr>=NEST.mr||Math.random()<.55)?'b':'r'):pick(['c','c','b','r'])}; if(q<.52)return {fish:2+(Math.random()*3|0),food:5}; if(q<.78)return {food:14+(Math.random()*8|0)}; if(q<.92)return {food:6,hp:-7,bad:1}; return {fish:9+(Math.random()*5|0),lucky:1}; }
// ---------- Далжгар Хар keeps his clap for special moments ----------
const HarMood={at:-1,next:rnd(45,90), rest:T=>({dance:'har',T,hold:{Lw:[-37,-47],Le:[-47,-76],La:1.75,Lh:'fist',Rw:[37,-47],Re:[47,-76],Ra:1.4,Rh:'fist',mouth:'smile',lid:(T%4.3)<.14?1:.24,hr:Math.sin(T*.7)*.03,hy:Math.sin(T*2)*.8,look:Math.sin(T*.45)*.5}}),
  pose(T){ if(this.next>T+200)this.next=T+90; if(this.at<0&&T>=this.next)this.at=T; if(this.at>=0){ if(T-this.at<HAR_LEN)return harDance(T-this.at); this.stop(T); } return this.rest(T); }, stop(T){ if(this.at>=0||this.next<T+20){ this.at=-1; this.next=T+rnd(80,160); } } };
// ---------- stray dogs: asleep by day, hungry after dark ----------
const Dogs={l:DOGS.map(q=>({x:q[0],y:q[1],hx:q[0],hy:q[1],st:'sleep',t:0,cd:0,m:0,d:-1})),
  update(dt,p){ this.l.forEach(q=>{ q.cd-=dt; const d=dist(q.x,q.y,p.x,p.y); if(q.st==='sleep'){ if(q.cd<=0&&d<(isNight()?210:105)){ q.st='chase'; q.t=isNight()?6:3.6; Snd.tone(150,.2,'sawtooth',.18); Snd.tone(140,.25,'sawtooth',.18,.25); toast(t('ХАВ ХАВ! Зугт!','WOOF! Run!')); } } else { const back=q.st==='back',X=back?q.hx:p.x,Y=back?q.hy:p.y,g=Math.hypot(X-q.x,Y-q.y)||1,v=back?90:166; q.x+=(X-q.x)/g*v*dt; q.y+=(Y-q.y)/g*v*dt; q.m+=dt; if(Math.abs(X-q.x)>4)q.d=Math.sign(X-q.x); q.t-=dt; if(back){ if(g<8){ q.st='sleep'; q.cd=6; } } else { if(d<34&&!World.ride&&!(World.hurt>0)){ World.hurt=1.6; gain({hp:-armor(DAMAGE.dog)}); Snd.bad(); World.pop('-'+armor(DAMAGE.dog)+' ❤️',p.x,p.y-80); q.st='back'; } if(q.t<=0||dist(p.x,p.y,...SPOTS.manhole)<120)q.st='back'; } } }); },
  draw(L,c,T,vis){ this.l.forEach(q=>vis(q.x,q.y,90,100)&&L.push([q.y,()=>{ if(q.st==='sleep')return bankhar(c,q.x,q.y,.6,'sleep',T); c.save(); c.translate(q.x,q.y); c.scale(q.d>0?-1:1,1); c.rotate(Math.sin(q.m*22)*.07); bankhar(c,0,-Math.abs(Math.sin(q.m*16))*7,.6,'wake',T); c.restore(); }])); } };
// ---------- fishing through the ice ----------
const IceFish={hud:true,LIM:6,
  enter(){ this.n=0; this.cast(); $('goal').textContent=t('Хөвүүр живэхэд тат!','Pull when the float dips!'); const p=el('div','pad'); p.append(btn('🎣 '+t('Тат!','Pull!'),'big',()=>this.pull()),btn(t('Явах','Leave'),'alt',()=>go(World))); layer(p); onTap=()=>true; },
  cast(){ this.st='wait'; this.tm=rnd(1.3,3.8); this.fake=Math.random()<.4?this.tm*.5:0; },
  pull(){ if(this.st!=='wait'&&this.st!=='bite')return; if(this.st==='bite'){ S.caught=(S.caught||0)+1; const r=Math.random(); this.got=r<.14?'👢':r<.24?'🐡':'🐟'; const f=r<.14?0:r<.24?7:3; gain({fish:f,food:r<.14?0:3,warm:-3}); Snd.good(); if(f)did('fish'); toast(r<.14?t('Гутал?! Харамсалтай нь ганц…','A boot?! Shame there is only one…'):`+${f} 🐟`); this.st='up'; } else { this.st='miss'; Snd.bad(); gain({warm:-4}); toast(t('Эрт татчихлаа!','Too early!')); } this.tm=1.2; },
  update(dt){ this.tm-=dt; if(this.fake&&this.st==='wait'&&this.tm<this.fake){ this.fake=0; this.bob=.35; Snd.tone(300,.05,'sine',.1); } this.bob=Math.max(0,(this.bob||0)-dt); if(this.tm>0)return; if(this.st==='wait'){ this.st='bite'; this.tm=Math.max(.5,.78-(S.caught||0)*.03); Snd.tone(700,.12,'triangle',.25,0,-300); } else if(this.st==='bite'){ this.st='miss'; this.tm=1; toast(t('Алдчихлаа!','It got away!')); } else { if((S.caught||0)>=this.LIM){ go(World); return toast(t('Өнөөдөр загас дууслаа. Маргааш ир','No more fish today. Come back tomorrow')); } this.cast(); } },
  draw(){ const c=cx,T=G.t,Z=Math.min(W/400,H/740); const g=c.createLinearGradient(0,0,0,H); g.addColorStop(0,'#7f93c9'); g.addColorStop(.42,'#f2d9dc'); g.addColorStop(.43,'#dcedf8'); g.addColorStop(1,'#a4cbe4'); c.fillStyle=g; c.fillRect(0,0,W,H); c.save(); c.translate(W/2,H*.52); c.scale(Z,Z); const L=-W/2/Z; for(let i=0;i<7;i++){ c.fillStyle=i%2?'#c4d2ea':'#e9f0fb'; c.beginPath(); c.moveTo(L+i*90-60,-66); c.lineTo(L+i*90+20,-150-(i*37)%60); c.lineTo(L+i*90+110,-66); c.fill(); }
    disc(c,46,58,86,34,'#f4faff',6); disc(c,46,61,72,26,'#1f4f7a',4); c.strokeStyle='#fff'; c.lineWidth=3; for(const q of[[-150,90,-60,130],[120,-20,190,20],[-40,170,60,150],[150,120,200,170]]){ c.beginPath(); c.moveTo(q[0],q[1]); c.lineTo((q[0]+q[2])/2+8,(q[1]+q[3])/2-9); c.lineTo(q[2],q[3]); c.stroke(); } const b=this.st==='bite',y=50+(b?16+Math.sin(T*40)*4:this.bob?6:Math.sin(T*3)*3); c.strokeStyle='#fff'; c.lineWidth=2.5; c.beginPath(); c.moveTo(-34,-66); c.quadraticCurveTo(20,-60,46,y-14); c.stroke(); c.save(); c.beginPath(); c.rect(-60,-80,220,138); c.clip(); c.beginPath(); c.arc(46,y,11,0,7); c.fillStyle='#ff5b5b'; c.fill(); c.strokeStyle=OUT; c.lineWidth=4; c.stroke(); c.restore(); if(b){ for(let i=0;i<2;i++){ c.globalAlpha=1-((T*2+i/2)%1); c.strokeStyle='#fff'; c.lineWidth=3; c.beginPath(); c.ellipse(46,58,20+((T*2+i/2)%1)*44,8+((T*2+i/2)%1)*16,0,0,7); c.stroke(); } c.globalAlpha=1; text(c,'!',46,-40,60,'#ffc93c'); }
    if(this.st==='up')text(c,this.got,46,-20-Math.sin(clamp(1.2-this.tm,0,1)*3)*60,60,'#fff',null); c.save(); c.translate(-92,96); c.strokeStyle=OUT; c.lineWidth=9; c.lineCap='round'; c.beginPath(); c.moveTo(10,-60); c.lineTo(58,-162); c.stroke(); c.strokeStyle='#c98650'; c.lineWidth=4; c.stroke(); c.restore(); drawCat(c,'hero',-100,100,.86,{act:this.st==='up'?'hit':'sit',t:T,boss:isBoss()}); text(c,'🎣 '+(S.caught||0)+'/'+this.LIM,46,140,24); c.restore(); } };
