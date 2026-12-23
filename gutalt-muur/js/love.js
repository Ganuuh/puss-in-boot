// ---------- ороо: the grown cat falls for Сарнай on the balcony. Kept PG: songs, gifts, a heart, kittens. ----------
// S.oroo: 0 not yet, 1 needs a gift, 2 needs a song, 3 family
const BALCONY=[300,206], SARNAI=[285,424]; // where she sits, and where he stands under her window
const inLove=()=>S.oroo===1||S.oroo===2, sideText=()=>huntSide()?huntSide():S.oroo===1?t('💘 Сарнайд бэлэг өг','💘 Bring Sarnai a gift'):S.oroo===2?t('💘 Сарнайд дуул','💘 Sing for Sarnai'):'';
function sideHud(){ const e=$('side'), s=scene===World?sideText():''; if(e.textContent!==s)e.textContent=s; e.hidden=!s; }
function startOroo(){ S.oroo=1; Save.now(1); sideHud(); Snd.meow(.7); talk([
  ['hero','Яагаад ч юм… дуу гараад болохгүй байна. МЯЯЯЯУУУУ!','I cannot stop yowling… MEEEOOOW!',{mouth:'sad'}],
  ['guuba','Ах аа, ороо чинь орж! Санаа зоволтгүй, би энэ талаар мэргэжилтэн.','Bro, it is mating season! Relax, I am an expert.',{mouth:'open'}],
  ['har','Түүнээс зөвлөгөө бүү ав. Тэр 6 зулзагатай.','Do not take his advice. He has 6 kittens.',{mouth:'flat',lid:.45,brow:.3}],
  ['guuba','Цонхон дээр Сарнай гэж хөөрхөн муур суудаг. Бэлэг аваад оч!','A pretty cat called Sarnai sits up at her window. Bring a gift!',{mouth:'smile'}]]); }
function meetSarnai(){
  if(S.cl<45)return talk([['sarnai','Фүү… Чи хогийн савны үнэртэй байна. Угаачихаад ир!','Phew… you smell like a trash bin. Go wash first!',{mouth:'flat',lid:.45,brow:.4}]],()=>toast(t('👅 Гэртээ очоод долоо','👅 Wash at home')));
  if(S.oroo===2)return go(Serenade);
  const s=sheet(t('Сарнайд юу өгөх вэ?','What will you give her?'),()=>layer());
  s.append(btn('🧦 '+t('Олсон оймс','A sock you found'),'alt',()=>talk([['sarnai','Ганц оймс уу? Угаагаагүй юм байна…','One sock? And it is not even washed…',{mouth:'flat',lid:.5,brow:.3}]],meetSarnai)),
    btn('💐 '+t('Хатсан цэцэг','Dried flowers'),'alt',()=>talk([['sarnai','Ням ням… Амтгүй юм байна. Өөр юм бий юу?','Nom nom… Tasteless. Got anything else?',{mouth:'open'}]],meetSarnai)),
    btn('🐟 '+t('Том загас · 20 🐟','A big fish · 20 🐟'),'',()=>{ if(S.fish<20)return toast(t('Загас хүрэхгүй байна. Хог ух, тулалд!','Not enough fish. Dig and fight for more!')); gain({fish:-20}); S.oroo=2; Save.now(1); sideHud(); Snd.good();
      talk([['sarnai','Ммм, загас! Чи дажгүй юм байна шүү.','Mmm, fish! You are not bad.',{mouth:'smile'}],['dorj','ЗОГС! Би бол Дуучин Дорж. Сарнайд зөвхөн би дуулдаг!','STOP! I am Dorj the Singer. Only I sing for Sarnai!',{mouth:'open',brow:.5}],['sarnai','Тэгвэл хэн нь илүү орилдгийг сонсъё.','Then let us hear who yowls better.',{mouth:'smirk',lid:.3}]],()=>go(Serenade)); }));
  layer(s); }
// Hold to raise the note, let go to lower it, stay inside the heart ribbon.
const Serenade={hud:false,
  enter(){ Snd.unlock(); Object.assign(this,{y:.4,vy:0,T:0,love:0,foe:0,over:0,hold:0,out:0,sl:[],hs:[],fade:0,good:0}); const p=el('div','pad'),b=el('button','btn big',t('Дарж байгаад дуул!','Hold to sing!')); b.onpointerdown=()=>{Snd.unlock();this.hold=1;}; p.append(b,btn(t('Болих','Leave'),'alt',()=>go(World))); layer(p); onTap=()=>{this.hold=1;return true;}; this.up=()=>this.hold=0; addEventListener('pointerup',this.up); addEventListener('pointercancel',this.up); this.voice(); },
  exit(){ removeEventListener('pointerup',this.up); removeEventListener('pointercancel',this.up); this.mute(); },
  voice(){ if(this.o||!Snd.on())return; const c=Snd.ctx,o=c.createOscillator(),f=c.createBiquadFilter(),g=c.createGain(); o.type='sawtooth'; f.type='bandpass'; f.frequency.value=1100; f.Q.value=1.1; g.gain.value=0; o.connect(f).connect(g).connect(Snd.out); o.start(); this.o=o; this.g=g; },
  mute(){ if(this.o){ try{this.o.stop();}catch(e){} this.o=this.g=null; } },
  band(T){ return .5+(.24*Math.sin(T*1.05)+.13*Math.sin(T*2.3+1))*Math.min(1,T/3); },
  update(dt){ this.T+=dt; this.sl=this.sl.filter(q=>(q.t+=dt)<1.1); this.hs=this.hs.filter(q=>(q.t+=dt)<1.6); if(this.fade){ this.fade+=dt; if(this.fade>4.6){ this.fade=-1e9; go(Meme,'love'); } return; } if(this.over)return; if(this.T<1.2)return;
    const h=this.hold||keys[' ']||keys.arrowup||keys.w; this.vy+=(h?3.1:-2.7)*dt; this.vy*=Math.pow(.12,dt); this.y+=this.vy*dt; if(this.y<0||this.y>1){this.y=clamp(this.y,0,1);this.vy=0;}
    const ok=Math.abs(this.y-this.band(this.T))<.17; this.good=ok; if(!this.o)this.voice(); if(this.o){ const n=Snd.ctx.currentTime; this.o.frequency.setTargetAtTime(330+this.y*520+Math.sin(this.T*34)*(ok?9:34),n,.03); this.g.gain.setTargetAtTime(ok?.34:.18,n,.05); }
    this.love=clamp(this.love+(ok?9.5:-2)*dt,0,100); this.foe+=dt*3.1; if(ok&&Math.random()<dt*5)this.hs.push({t:0,x:rnd(-30,30)}); if(!ok){ this.out+=dt; if(this.out>.75){ this.out=0; this.sl.push({t:0,e:pick(['🥿','👟','🩴','🥾']),x:rnd(-150,150)}); setTimeout(()=>Snd.hit(.08,.3,0,400),650); } } else this.out=0;
    if(this.love>=100){ this.over=1; this.mute(); Snd.win(); layer(); onTap=()=>true; S.oroo=3; S.claw++; S.day+=60; Save.now(1); this.fade=.01; } else if(this.foe>=100){ this.over=1; this.mute(); Snd.bad(); const s=sheet(t('Дорж илүү чанга орилчихлоо…','Dorj yowled louder…')); s.append(el('p','',t('Зүрхэн замаас бүү гараарай. Дарвал дуу өндөрсөнө, тавивал намсана.','Stay on the heart ribbon. Hold to go higher, let go to go lower.')),btn(t('Дахин','Again'),'',()=>go(Serenade)),btn(t('Гарах','Leave'),'alt',()=>go(World))); layer(s); } },
  draw(){ const c=cx,T=G.t,Z=Math.min(W/400,H/760); const g=c.createLinearGradient(0,0,0,H); g.addColorStop(0,'#1b1547'); g.addColorStop(1,'#5a3f8f'); c.fillStyle=g; c.fillRect(0,0,W,H); c.save(); c.translate(W/2,H*.5); c.scale(Z,Z); const L=-W/2/Z-10,R=-L,Tp=-H*.5/Z;
    c.fillStyle='#fff'; for(let i=0;i<26;i++){ c.globalAlpha=.35+.5*Math.abs(Math.sin(T+i)); c.beginPath(); c.arc(L+(i*83)%(R-L),Tp+20+(i*47)%260,1.7,0,7); c.fill(); } c.globalAlpha=1; c.beginPath(); c.arc(-130,Tp+122,30,0,7); c.fillStyle='#fff0b8'; c.fill();
    wall(c,20,Tp+70,R+40,-Tp+90,'#a8748f','#7d5170'); for(let r=0;r<3;r++)for(const x of[46,142])if(r!==1||x!==46)win(c,x,Tp+100+r*92,56,58,(r+x)%3); snowCap(c,12,Tp+52,R+60,26);
    rr(c,40,Tp+186,68,72,6,'#ffd98a'); const by=Tp+262; drawCat(c,'sarnai',76,by,.4,{t:T,noShadow:true,flip:1,pose:{mouth:this.good?'smile':'flat',lid:this.good?.1:.45,lx:-26,ly:-52,rx:26,ry:-52,sway:Math.sin(T*3)*3}}); rr(c,22,by-24,112,30,5,'#6b4fa8'); for(let i=0;i<7;i++)rr(c,29+i*15,by-20,7,22,2,'#b79ae8',2); snowCap(c,20,by-30,116,8,.4); this.hs.forEach(q=>{ c.globalAlpha=1-q.t/1.6; text(c,'💖',76+q.x,by-70-q.t*60,22,'#fff',null); }); c.globalAlpha=1;
    // the note lane
    const y0=60,hh=190,Y=v=>y0-v*hh, sp=95; c.save(); c.beginPath(); c.roundRect(-186,y0-hh-26,372,hh+52,18); c.fillStyle='#17122bb0'; c.fill(); c.clip(); c.lineJoin='round'; c.beginPath(); for(let x=-190;x<=190;x+=8){ const v=Y(this.band(this.T+(x+90)/sp)); x>-190?c.lineTo(x,v):c.moveTo(x,v); } c.strokeStyle='#ff7fa866'; c.lineWidth=hh*.34; c.stroke(); c.strokeStyle='#ffd0dd'; c.lineWidth=3; c.setLineDash([3,11]); c.stroke(); c.setLineDash([]); for(let i=0;i<8;i++){ const x=((i*56-(this.T*sp)%56)+56*9)%448-200; text(c,'♥',x,Y(this.band(this.T+(x+90)/sp)),15,'#fff',null); } c.restore();
    c.beginPath(); c.arc(-90,Y(this.y),17,0,7); c.fillStyle=this.good?'#5fd6a4':'#ff5b5b'; c.fill(); c.strokeStyle=OUT; c.lineWidth=4; c.stroke(); text(c,'♪',-90,Y(this.y),21,'#fff',null);
    // street
    c.fillStyle='#dfe5fb'; c.fillRect(L,160,R-L,H); c.strokeStyle=OUT; c.lineWidth=5; c.beginPath(); c.moveTo(L,160); c.lineTo(R,160); c.stroke(); const sing=this.T>1.2&&!this.over; drawCat(c,'hero',-104,214,.6,{t:T,act:this.over&&!this.fade?'duck':sing?'hit':'sit',tilt:sing?-.1-this.y*.16:0,boss:S.wins>=9}); drawCat(c,'dorj',112,214,.62,{t:T,flip:1,pose:{mouth:'open',lid:.6,hr:-.12+Math.sin(T*7)*.05,lx:-74,ly:-124,lex:-60,ley:-84,rx:20,ry:-60,sway:Math.sin(T*3.5)*5}});
    this.sl.forEach(q=>{ const k=q.t/1.1; c.save(); c.translate(q.x+(-100-q.x)*k,Tp+160+(190-Tp-160)*k*k); c.rotate(q.t*9); text(c,q.e,0,0,34,'#fff',null); c.restore(); });
    const bar=(x,v,col,l)=>{ rr(c,x,Tp+30,170,20,9,'#17122b',4); if(v>4)rr(c,x+3,Tp+33,164*v/100,14,6,col,0); text(c,l,x+85,Tp+17,15); }; bar(-180,this.love,'#ff7fa8',t('💖 Сарнай','💖 Sarnai')); bar(10,this.foe,'#ffc93c',t('🎤 Дорж','🎤 Dorj')); if(this.T<1.2)text(c,t('Зүрхэн замаар дуул!','Sing along the hearts!'),0,-36,26,'#ffc93c'); c.restore();
    if(this.fade>0){ const k=clamp((this.fade-.5)/1.5,0,1), r=(1-k)*(1-k)*Math.hypot(W,H)*.9; c.save(); c.translate(W/2,H*.46); c.fillStyle='#ff5b8a'; c.beginPath(); c.rect(-W,-H,W*2,H*2); const q=r/16; if(q>.2){ c.moveTo(0,15*q); c.bezierCurveTo(-28*q,-3*q,-15*q,-21*q,0,-8*q); c.bezierCurveTo(15*q,-21*q,28*q,-3*q,0,15*q); } c.fill('evenodd'); c.restore(); if(this.fade>2.2){ text(c,'💞',W/2,H*.4,64,'#fff',null); text(c,t('60 хоногийн дараа…','60 days later…'),W/2,H*.52,28); } } }
};
const KIDS=['kid1','kid2','kid3'];
function family(c,T,s=1){ drawCat4(c,'sarnai',-62*s,0,.52*s,{t:T,m:0,amt:0,pose:{mouth:'smile',lid:.15}}); KIDS.forEach((k,i)=>{ const j=Math.abs(Math.sin(T*5+i*1.3)); drawCat4(c,k,(-8+i*40)*s,10*s-j*7*s,(.24+i*.015)*s,{t:T+i,m:0,amt:0,tilt:Math.sin(T*5+i)*.08,flip:i===2,pose:{mouth:'open',lid:.05}}); }); }
