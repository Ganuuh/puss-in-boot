const PAGES=[
 {bg:['#5b3fa8','#ff9d8a'],h:['Гутлын хот','Boot Town'],p:['Энэ хотод бүгд аварга гуталд амьдардаг. Гадаа хахир өвөл. Гуталгүй нь ганцхан чи. Нэргүй, гэргүй, өлссөн, даарсан жижигхэн муур.','']},
 {bg:['#5b2b6f','#7fb04c'],h:['Хулгайчаас Баатар!','From Thief to Hero!'],p:['Нэгэн цагт ГУТАЛТ МУУР хотыг хамгаалдаг байв. Тэр алга болсноос хойш Мэлхий ноён бүгдийг дарлаж байна. Домогт хос гутал эзнээ хүлээсээр… 6 ертөнц, 6 дайсан. Сүүлчийнхийг нь хэн ч нэрээр нь дууддаггүй.','']},
 {bg:['#1f3f5c','#6a5aa8'],h:['9 амь','9 lives'],bars:1,p:['Өвөл хоол, эрч хүч, дулаан маш хурдан дуусна! Ухаан алдах бүрд нэг амь хасагдана. Шөнө исгэрэх чимээ сонсвол… бүү эргэж хар.','Hunger and cold are your worst enemies! Each time you faint you lose a life, and Death drops by with his watch.']},
 {bg:['#d8604a','#ffc93c'],h:['Найзууд… гэх үү дээ','Friends… sort of'],p:['Тэмээ: бүхнийг подкаст болгодог. Мэргэн хумс: бүгдийг мэддэг ч сүлжээ нь муу. Далжгар Хар: Гуталт муур болох замыг мэддэг ганц багш… гэхдээ тэр АЛГА БОЛСОН.','']},
 {bg:['#33427f','#8fb0ff'],h:['Яаж тоглох вэ','How to play'],p:['Дэлгэц дээр чирж алхана. Шар сум дагаж яв. Баруун доор шар товч гарвал дар. Баруун дээд буланд хотын зураг бий. 📋 дээр өдрийн ажил бий.','Drag on the screen to walk. Follow the yellow arrow. When a yellow button appears at the bottom right, tap it. The map is in the top right corner. 📋 shows your daily jobs.']}
];
const Intro={hud:false,
  enter(i=0,help=0){ this.i=i; this.help=help; onTap=()=>true; this.ui(); },
  ui(){ const q=PAGES[this.i],end=this.i===PAGES.length-1,s=sheet(t(...q.h)); s.append(el('p','lead',t(...q.p))); if(q.bars){ const g=el('div','legend'); [['❤️',t('Эрүүл мэнд','Health')],['🍖',t('Хоол','Food')],['⚡',t('Эрч хүч','Energy')],['🔥',t('Дулаан','Warmth')],['💧',t('Цэвэр байдал','Cleanliness')]].forEach(b=>g.append(el('div','',b[0]+' '+b[1]))); s.append(g); }
    const d=el('div','dots'); PAGES.forEach((_,i)=>d.append(el('i',i===this.i?'on':''))); s.append(d,btn(end?(this.help?t('Ойлголоо','Got it'):t('Эхэлье!','Let’s go!')):t('Цааш','Next'),end?'go':'',()=>end?this.done():(this.i++,this.ui()))); if(!end){ const k=el('button','skip',t('Алгасах','Skip')); k.onclick=()=>{Snd.unlock();Snd.tap();this.done();}; s.append(k); } layer(s); },
  done(){ S.intro=1; Save.now(1); go(World); hello(); }, update(){},
  draw(){ const c=cx,T=G.t,q=PAGES[this.i],i=this.i; stage(c,W,H,T*(i===1?1:.25),...q.bg); const Z=Math.min(W/400,H/780); c.save(); c.translate(W/2,H*.5); c.scale(Z,Z);
    const bt=this.bt||(this.bt=[['#b5654a','#8a4433'],['#5f8f8a','#41696b'],['#8f6fb8','#68498f']].map(k=>sprite(190,268,g=>{ g.translate(0,4); PAINT.boot(g,190,260,{c:k[0],d:k[1]}); })));
    if(i===0){ bt.forEach((b,k)=>c.drawImage(b,-215+k*122,-262+(k%2)*26,190,268)); for(let x=-600;x<600;x+=600)c.drawImage(lawn(600,420,34,100),x,-8,601,420); drawCat(c,'hero',10,44,.92,{t:T,act:'sit',pose:{mouth:'smirk'}}); text(c,'💰',96,18,46,'#fff',null); }
    if(i===1){ toad(c,86,20,1.12,{t:T,st:'wind',kind:'bill'}); drawCat(c,'hero',-92,34,.86,{t:T,act:'fight'}); firstBoot(c,-112,-150+Math.sin(T*2)*7,.72,T); }
    if(i===2){ c.translate(0,-78); heron(c,96,30,.92,{t:T,flip:1}); drawCat(c,'hero',-70,34,.8,{t:T,act:'sit',pose:{mouth:'open'}}); for(let k=0;k<9;k++)text(c,k<8?'🐱':'👻',-150+k*37,-272+Math.sin(T*3+k)*5,24,'#fff',null); }
    if(i===3){ poster(c,108,-100,1.15,T); camel(c,-70,20,1,{t:T,talk:1,mic:1}); snail(c,104,38,1.02,{t:T}); text(c,'⏳ '+(17+(T*9|0)%80)+'%',104,-42,20,'#fff'); }
    if(i===4){ const k=(Math.sin(T*1.6)+1)/2; drawCat(c,'hero',-70+k*110,-30,.6,{t:T,act:'walk',m:T*13,flip:Math.cos(T*1.6)<0}); c.globalAlpha=.75; c.beginPath(); c.arc(-108,44,42,0,7); c.fillStyle='#17122b88'; c.fill(); c.strokeStyle='#fff'; c.lineWidth=3; c.stroke(); c.globalAlpha=1; c.beginPath(); c.arc(-108+Math.cos(T*1.6)*26,44,19,0,7); c.fillStyle='#fff'; c.fill(); text(c,'👆',-100+Math.cos(T*1.6)*26,68,36,'#fff',null); c.beginPath(); c.arc(122,44,36,0,7); c.fillStyle='#ffc93c'; c.fill(); c.strokeStyle=OUT; c.lineWidth=4; c.stroke(); text(c,t('Авах','Take'),122,44,18,OUT,null); }
    c.restore(); }
};
function drawItem2(c,id,x,y){ c.save(); c.translate(x,y); drawItem(c,id,G.t); c.restore(); }
function hello(){ if(S.step===0&&!S.hello){ S.hello=1; talk([['hero','Гэдэс дуугараад болохгүй нь. Авдраас ганц загас ч болов олдоосой.','',{mouth:'smirk'}]]); } }
function play(){ if(S.inTal&&talUnlocked())return go(Steppe); if(S.inFire&&volUnlocked())return go(Fire); if(S.inSea&&seaUnlocked())return go(Sea); if(S.inDesert&&desertUnlocked())return go(Desert); if(S.inForest&&forestUnlocked())return go(Forest); if(!S.intro)return go(Intro); go(World); hello(); }
// The whole road on one page, opened from the menu.
function journey(){ const back=()=>scene===Home?Home.ui():layer(), s=sheet('👢 '+t('Хулгайч муураас Гуталт муур','From Thief Cat to Cat in Boots'),back), l=el('div','scroll'), rows=[[S.step>3,'Эмээтэй уулзаж, үүрээ засаад унт'],[S.step>ST.PAWN,t('Тэмээний микрофоныг буцааж ав','Get Temee’s microphone')],[!!S.har,t('Эмээгийн муурыг ол: Далжгар Харыг авар','Find and free Daljgar Har')],[kidN()===6,'1-р хичээл: эмээгийн 6 айлд тусал '+` ${kidN()}/6`],[S.wins>=3,'Мухлагаа хамгаал: хураагчдыг ял '+Math.min(3,S.wins)+'/3'],[S.wins>=4,t('Мэлхий ноёныг ял, эхний гутлаа ав','Beat the Toad Lord, win the first boot')]], now=rows.findIndex(r=>!r[0]); l.append(el('p','lead','1/6 · '+t('Гутлын хот: Хулгайчаас Баатар','Boot Town: From Thief to Hero')));
  rows.forEach((r,i)=>{ const d=el('div','rec'+(i===now?' me':'')); d.append(el('b','',r[0]?'✅':i===now?'👉':'⬜'),el('span','',r[1])); l.append(d); }); s.append(l,el('p','lead',t('Одоо: ','Now: ')+goalText()));
  if(S.step===ST.END&&scene===World)s.append(btn('📋 '+t('Өнөөдрийн ажил','Today’s jobs'),'go',jobsSheet)); if(talUnlocked())s.append(steppeButton()); if(volUnlocked())s.append(fireButton()); if(seaUnlocked())s.append(seaButton()); if(desertUnlocked())s.append(desertButton()); if(forestUnlocked())s.append(forestButton());
  SOON.forEach((q,i)=>{ if(i===0&&forestUnlocked()){
    const row=el('div','rec me'); row.append(el('b','',forestDone()?'✅':'🌿'),el('span','wrap','2/6 · '+t('Толин ой','Mirror Forest')+' · '+(S.grove||0)+'/7')); l.append(row); return;
  }
  if(i===1&&desertUnlocked()){
    const row=el('div','rec me'); row.append(el('b','',desertDone()?'✅':'🏜️'),el('span','wrap','3/6 · '+t('Цагийн цөл','Desert of Time')+' · '+t('Бүлэг 1-9: ','Chapters 1-9: ')+(S.dune||0)+'/'+DUNE_END)); l.append(row); return;
  }
  if(i===2&&seaUnlocked()){
    const row=el('div','rec me'); row.append(el('b','',seaDone()?'✅':'🧊'),el('span','wrap','4/6 · '+t('Мөсөн далай','Frozen Sea')+' · '+t('Бүлэг 1-9: ','Chapters 1-9: ')+(S.sea||0)+'/'+SEA_END)); l.append(row); return;
  } if(i===3&&volUnlocked()){
    const row=el('div','rec me'); row.append(el('b','',volDone()?'✅':'🌋'),el('span','wrap','5/6 · '+t('Галт уулын арена','The Volcano Arena')+' · '+t('Бүлэг 1-9: ','Chapters 1-9: ')+(S.vol||0)+'/'+VOL_END)); l.append(row); return;
  } if(i===4&&talUnlocked()){
    const row=el('div','rec me'); row.append(el('b','',talDone()?'✅':'🌙'),el('span','wrap','6/6 · '+t('Шөнийн тал','The Night Steppe')+' · '+t('Бүлэг 1-9: ','Chapters 1-9: ')+(S.tal||0)+'/'+TAL_END)); l.append(row); return;
  } const d=el('div','rec'); d.style.opacity=.6; d.append(el('b','','🔒'),el('span','wrap',(i+2)+'/6 · '+t(q[0],q[1]))); l.append(d); }); layer(s); }
// Shown once, before the very first fight.
function fightHelp(go_){ S.fh=1; const s=sheet(t('Анхны тулаан!','Your first fight!')),g=el('div','legend one'); [['❗',t('Улаан ! гарвал «БУЛТ» товчийг дар','Red ! appears: tap DODGE')],['💥',t('«ОДОО!» гарвал «САМАРД» товчийг дар. Хоёр дахин хүчтэй!','“NOW!” appears: tap SCRATCH. Double damage!')],['🛡️',t('Бусад үед цохивол ихэнхийг нь хаана','Attack any other time and it is often blocked')]].forEach(b=>g.append(el('div','',b[0]+' '+b[1]))); s.append(g,btn(t('Тулалдъя!','Fight!'),'go',go_)); layer(s); }
