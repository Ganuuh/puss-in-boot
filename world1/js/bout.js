// The Volcano Arena's big scenes: Bout (wrestling), Champion (the final), Escape (the falling arena) and Farewell.
const fireExit=()=>{const b=btn('✕','alt runExit',()=>go(Fire));b.setAttribute('aria-label',t('Гарах','Leave'));layer(b);return b;};
const padBtn=(l,c,down,up)=>{const b=el('button','btn big '+c,l);b.onpointerdown=e=>{e.preventDefault();Snd.unlock();down();};if(up)b.onpointerup=b.onpointercancel=b.onpointerleave=up;b.onclick=e=>{if(!e.detail){down();up?.();}};return b;};
// The stands, painted once: rows of faces in the firelight.
let standsArt=null;
function stands(){
  if(standsArt)return standsArt;const v=el0(900,420),c=v.getContext('2d');c.lineCap=c.lineJoin='round';const g=c.createLinearGradient(0,0,0,420);g.addColorStop(0,'#2a1430');g.addColorStop(1,'#8a3f3c');c.fillStyle=g;c.fillRect(0,0,900,420);let n=71;const r=()=>((n=n*16807%2147483647)/2147483647);
  for(let k=0;k<5;k++){const y=110+k*62;c.fillStyle=['#3a1f3a','#48263e','#562e42','#643746','#73404a'][k];c.fillRect(0,y,900,80);c.fillStyle='#00000033';c.fillRect(0,y,900,6);for(let i=0;i<24;i++){const x=i*39+(k%2?18:0)+r()*8,q=.72+k*.09,col=['#c9743c','#8f8aa0','#efe0c8','#5b4a6a','#d8a05a','#7fa0a8'][r()*6|0];c.save();c.globalAlpha=.62+k*.08;c.translate(x,y+8);c.scale(q,q);blob(c,'M-15 24 Q-19 -2 -13 -10 L-15 -27 L-4 -17 L5 -17 L15 -27 L14 -9 Q20 0 15 24Z',col,3);for(const X of [-5,6])disc(c,X,-5,1.9,2.4,OUT,0);if(r()<.3)line(c,[[13,-2],[23,-22-r()*8]],-6,col);c.restore();}}
  return standsArt=v;
}
function arenaBack(c,T,L,Z,cheer=0){
  c.save();const w=Math.max(900,-2*L),k=w/900;c.drawImage(stands(),-w/2,-400+Math.sin(T*(4+cheer*6))*(1.5+cheer*4),w,420*k*.86);c.restore();for(const x of [-190,190]){line(c,[[x,-20],[x,-104]],9,'#6b4a42');blob(c,`M${x-18} -104 L${x+18} -104 L${x+12} -88 L${x-12} -88Z`,'#4a3642',4);Desert.flame(c,x,-104,.8,T+x);}
  c.fillStyle='#9a5f4c';c.fillRect(L,-22,-2*L,700);disc(c,0,140,250,116,'#7a4640',0);disc(c,0,132,244,108,'#e0b080',7);disc(c,0,132,208,88,'#edc493',0);c.strokeStyle='#c2563c';c.lineWidth=7;c.beginPath();c.ellipse(0,132,222,96,0,0,7);c.stroke();
}
const eagle=T=>{const f=Math.sin(T*4);return {lx:-58,ly:-78-f*22,lex:-40,ley:-78-f*8,rx:58,ry:-78-f*22,rex:40,rey:-78-f*8,mouth:'smile'};};

// ---------- wrestling ----------
// Lean against his pull, sink your weight when he lifts, stay still when he bluffs. Push while he is open. Fill his bar, then throw. First to two falls.
const Bout={hud:false,
  enter(n=0){
    this.n=n;this.k=n===3?Math.random()*2|0:n;this.spar=n===3;const ease=1-Math.min(.35,(S.boutTry||0)*.07);
    Object.assign(this,{me:0,op:0,win:0,loss:0,est:'open',tm:2.2,wd:1,kind:'',shown:'',ans:null,lock:0,push:0,lean:0,ol:0,pops:[],over:0,shake:0,taught:0,thr:0,fall:null,ease,name:[t('Дөл','Döl'),t('Оч','Och'),t('Цог','Tsog')][this.k]});
    Card.show([t('1-р даваа','Round 1'),t('2-р даваа','Round 2'),t('Хагас шигшээ','Semi-final'),t('Бэлтгэл','Practice')][n],this.name,[t('Хаалгач, бүртгэгч, бөх','Gatekeeper, clerk, wrestler'),t('Хуурамч дайралтын мастер','Master of the bluff'),t('Найман жил хүлээсэн нэгэн','The one who waited eight years')][this.k]);
    this.ui();this.kd=e=>{const q=e.key.toLowerCase();if(e.repeat)return;if(q==='a'||q==='arrowleft')this.act('l');if(q==='d'||q==='arrowright')this.act('r');if(q===' '||q==='s'||q==='arrowdown'||q==='enter'){e.preventDefault();this.act('d');}};addEventListener('keydown',this.kd);
  },
  exit(){removeEventListener('keydown',this.kd);},
  ui(){
    const p=el('div','pad'),r=el('div','row'),L=padBtn('◀','alt',()=>this.act('l')),R=padBtn('▶','alt',()=>this.act('r'));L.setAttribute('aria-label',t('Зүүн','Left'));R.setAttribute('aria-label',t('Баруун','Right'));this.bt=padBtn(t('Түлх!','Push!'),'',()=>this.act('d'));this.bt.style.flex='1.7';r.append(L,this.bt,R);p.append(r);const x=btn('✕','alt runExit',()=>go(Fire));x.setAttribute('aria-label',t('Гарах','Leave'));layer(p);$('layer').append(x);
  },
  pop(s,x,y,c='#fff'){this.pops.push({s,x,y,c,t:0});},
  act(a){
    if(this.over||this.fall||this.lock>0)return;
    if(this.est==='throw'){if(a==='d'){this.thr=1;this.throwHim();}return;}
    if(this.est==='wind'){if(this.ans===null){this.ans=a;this.lean=a==='l'?-1:a==='r'?1:0;Snd.hit(.06,.12,0,1200);}return;}
    if(a==='d'){if(this.push>0)return;this.push=.17;if(this.est==='open'){this.op+=(2.1+S.hold*.55)/this.ease**.5;Snd.hit(.05,.14,0,300);this.shake=2;}else this.me+=1.5;}
    else{this.lean=a==='l'?-1:1;}
  },
  next(){
    const k=this.k,pool=k===0?['l','r','l','r','d']:k===1?['l','r','d','no','no']:['l','r','l','r','d','no'];this.kind=k<2&&this.taught<2?['l','r'][this.taught]:pick(pool);if(k===1&&this.taught===2)this.kind='no';if(k===0&&this.taught===2)this.kind='d';this.taught++;
    this.est='wind';const late=this.win+this.loss;this.wd=this.tm=(this.taught<4?1.45:[1.15,1.02,.98][k]-late*.05)/this.ease**.4;this.shown=this.kind;this.feint=k===2&&this.taught>2&&(this.kind==='l'||this.kind==='r')&&Math.random()<.5;if(this.feint){this.shown=this.kind==='l'?'r':'l';this.tm=this.wd+=.3;}
    this.ans=null;Snd.tone(this.kind==='no'?700:220,.12,'square',.07);
  },
  // He pulls left: lean right.
  good(){return this.kind==='no'?this.ans===null:this.kind==='d'?this.ans==='d':this.ans===(this.kind==='l'?'r':'l');},
  throwHim(){this.win++;this.fall={who:'op',t:0};this.pop(t('⭐ МЭХ!','⭐ THROW!'),0,-190,'#ffc93c');Snd.hit(.5,.6,0,140);Snd.good();this.shake=12;},
  drop(){this.loss++;this.fall={who:'me',t:0};this.pop(t('Унчихлаа!','Down!'),0,-190,'#ffb0a0');Snd.hit(.5,.5,0,160);Snd.bad();this.shake=12;},
  update(dt){
    for(const k of ['lock','push','shake'])this[k]=Math.max(0,this[k]-dt*(k==='shake'?22:1));this.pops=this.pops.filter(p=>(p.t+=dt)<1.2);this.ol+=((this.est==='wind'?{l:-1,r:1}[this.shown]||0:0)-this.ol)*Math.min(1,dt*9);if(this.est!=='wind')this.lean*=1-Math.min(1,dt*5);
    const l=this.est==='throw'?t('МЭХ!','THROW!'):this.est==='wind'?t('ДАР!','SINK!'):t('Түлх!','Push!');if(this.bt.textContent!==l){this.bt.textContent=l;this.bt.classList.toggle('go',this.est==='throw');}
    if(this.over){this.over+=dt;if(this.over>2.6&&this.over<9){this.over=9;this.finish();}return;}
    if(this.fall){this.fall.t+=dt;if(this.fall.t>1.7){this.fall=null;this.me=this.op=0;this.est='open';this.tm=1.6;this.thr=0;if(this.win>1||this.loss>1){this.over=.01;this.win>1?Snd.win():Snd.bad();}}return;}
    this.me=Math.max(0,this.me-dt*1.6);this.tm-=dt;
    if(this.op>=100&&this.est!=='throw'&&this.est!=='wind'){this.est='throw';this.tm=1.7;Snd.tone(880,.3,'triangle',.2,0,440);}
    if(this.est==='wind'&&this.feint&&this.tm<this.wd*.58){this.feint=false;this.shown=this.kind;if(this.ans!==null)this.ans=this.ans==='d'?'d':this.ans;Snd.tone(520,.1,'square',.08);this.pop('👀',90,-170);}
    if(this.tm>0)return;
    if(this.est==='throw'){this.op=62;this.est='guard';this.tm=.6;this.pop(t('Хожимдлоо','Too slow'),0,-190);return;}
    if(this.est==='open'||this.est==='guard'){if(this.est==='open'){this.est='guard';this.tm=.45;return;}return this.next();}
    if(this.est==='wind'){
      if(this.good()){this.op+=(19+S.hold*3)/this.ease;this.est='open';this.tm=this.kind==='no'?1.6:1.35;this.pop(this.kind==='no'?t('Хуурагдсангүй!','Not fooled!'):t('Тогтлоо!','Held!'),-90,-160,'#7fe0a4');Snd.tone(620,.16,'triangle',.16,0,200);}
      else{this.me+=[23,25,27][this.k]*this.ease*(1-S.hold*.07);this.est='guard';this.tm=.8;this.shake=8;this.lock=.25;this.pop(this.ans===null?t('Хариу алга!','No answer!'):this.kind==='no'?t('Хуурамч байсан!','It was a bluff!'):t('Буруу тийш!','Wrong way!'),-90,-160,'#ffb0a0');Snd.hit(.2,.35,0,240);}
      this.ans=null;this.shown='';if(this.me>=100)this.drop();
    }
  },
  finish(){
    const won=this.win>1;if(won){S.boutTry=0;if(this.spar){go(Fire);Fire.pay(fireJobs.spar.pay);return;}const from=[9,11,14][this.n];go(Fire);
      const L=[[fireSay('dol','Ха-ха! Сайхан унагалаа! Хүүхдүүддээ ярина!','Ha-ha! What a lovely throw! I will tell my kids!'),fireSay('hero','(Тэр миний сугаар орлоо. Би… бүргэд шиг дэвэх ёстой юу?)','(He walked under my arm. Am I supposed to… flap like an eagle?)'),fireSay('har','Дэв. Энэ бол хамгийн сайхан хэсэг нь.','Flap. It is the best part.',{mouth:'smile',lid:.4})],[fireSay('och','Чи ганц ч хуурагдсангүй! …Бараг.','You never fell for one bluff! …Almost.'),fireSay('guuba','Газар дахиад чичирлээ. Энэ удаа үзэгчид биш.','The ground shook again. And this time it was not the crowd.')],[fireSay('tsog','…Ингэж унах ямар байдгийг мартчихсан байж. Зөөлөн.','…I had forgotten what it is like to fall this way. So gently.'),fireSay('tsog','Бөмбөр дээр ирээрэй. Нэг юм ярья.','Come to the drum. I want to tell you something.')]][this.n];
      if(S.vol===from)talk(L,()=>{Fire.reward([8,10,12][this.n],[6,8,8][this.n]);Fire.step(from+1);});return;}
    S.boutTry=(S.boutTry||0)+1;Save.now(1);const s=sheet(t('Энэ удаа чи унасан','You fell this time'));s.append(facePic('sad'),el('p','',S.gone?t('Цог: «Унасан ч яах вэ. Босч байгаа нь чухал.»','Tsog: “So you fell. What matters is that you are getting up.”'):this.k===1?t('Хар: «Тэр мөрөө хөдөлгөхгүй байвал худлаа. Зүгээр зогс.»','Har: “If his shoulders do not move, it is a lie. Just stand there.”'):t('Хар: «Тэр зүүн тийш татвал чи баруун тийш. Мод шиг бай. Өлссөн мод.»','Har: “If he pulls left, you go right. Be a tree. A hungry tree.”')),btn(t('Дахин','Again'),'go',()=>go(Bout,this.n)),btn(t('Буцах','Back'),'alt',()=>go(Fire)));layer(s);
  },
  draw(){
    const c=cx,T=G.t,Z=Math.min(W/430,H/760),L=-W/2/Z-30;c.fillStyle='#2a1430';c.fillRect(0,0,W,H);c.save();c.translate(W/2+rnd(-1,1)*this.shake,H*.44+rnd(-1,1)*this.shake);c.scale(Z,Z);arenaBack(c,T,L,Z,this.fall||this.over?1:0);
    if(!S.gone)drawCat(c,'har',-176,46,.4,{t:T,act:'sit',pose:{mouth:'smile',lid:.5}});if(S.guuba)drawCat(c,'guuba',-134,34,.36,{t:T,pose:{mouth:'open'}});if(this.k!==2)drawCat(c,'tsog',172,46,.42,{t:T,flip:1,pose:{mouth:'flat'}});
    const f=this.fall,u=f?Math.min(1,f.t/.55):0,wd=this.est==='wind',w=wd?clamp(1.3-this.tm/this.wd,.3,1):0,x0=this.op*.35-this.me*.35,ps=this.push>0?8:0,won=this.over&&this.win>1,lost=this.over&&!won;
    const foe=()=>{const x=62+x0+this.ol*26+ps*.5+(f?.who==='op'?u*46:0),y=184-(f?.who==='op'?Math.sin(u*3.14)*96:0),m=f?.who==='op'&&u>.6||won?'down':this.est==='throw'?'stun':wd?this.shown==='d'?'lift':this.shown==='no'?'high':'grab':'grab',r=(f?.who==='op'?-u*1.5:0)+this.ol*.2+(this.est==='throw'?Math.sin(T*9)*.08:0);if(won){this.k===2?drawCat(c,'tsog',118,196,.86,{t:T,flip:1,act:'sit',pose:{mouth:'smile'}}):wrestler(c,122,196,.92,{t:T,k:this.k,flip:1,mode:'bow',w:1});return;}
      c.save();c.translate(x,y);c.rotate(r);this.k===2?drawCat(c,'tsog',0,0,.94,{t:T,flip:1,pose:{lx:-52,ly:-88+(wd&&this.shown==='d'?26:0),rx:-40,ry:-70,mouth:wd?'angry':'flat',brow:.5,look:-1}}):wrestler(c,0,0,1.04,{t:T,k:this.k,flip:1,mode:m,w,talk:wd&&this.shown==='no'});c.restore();};
    const me=()=>{const x=-66+x0+this.lean*22+ps+(f?.who==='me'?-u*40:0),y=190-(f?.who==='me'?Math.sin(u*3.14)*80:0),r=(f?.who==='me'?-u*1.45:0)+this.lean*.2+(this.me>70?Math.sin(T*12)*.05:0);if(won){const h=Math.abs(Math.sin(T*3));c.save();c.translate(-34+Math.sin(T*1.5)*26,196-h*22);c.rotate(Math.sin(T*3)*.16);drawCat(c,'hero',0,0,.8,{t:T,boss:isBoss(),act:'sit',noShadow:true,pose:eagle(T)});c.restore();return;}if(lost)return drawCat(c,'hero',-60,196,.74,{t:T,act:'out',pose:{mouth:'sad',lid:1}});
      c.save();c.translate(x,y);c.rotate(r);drawCat(c,'hero',0,0,.72+.16*growth(),{t:T,boss:isBoss(),act:ps?'hit':'fight',pose:{lx:36,ly:-74,rx:54,ry:-92+(wd&&this.ans==='d'?20:0),mouth:this.me>70?'open':'angry',brow:.45,look:1}});c.restore();};foe();me();
    if(wd&&!f){const s=this.shown,k=1-this.tm/this.wd,q=s==='d'?t('🏋️ Өргөх гэж байна! ДАР','🏋️ He is lifting! SINK'):s==='no'?t('🤥 ХУУРАМЧ! Бүү хөдөл','🤥 A BLUFF! Stay still'):s==='l'?t('Зүүн тийш татаж байна!','He pulls LEFT!'):t('Баруун тийш татаж байна!','He pulls RIGHT!');text(c,q,0,-158,21,s==='no'?'#c9d8ff':'#ffe07c');if(s==='l'||s==='r'){const d=s==='l'?-1:1;for(let i=0;i<3;i++){c.globalAlpha=.4+.6*((T*3+i/3)%1);blob(c,`M${d*(40+i*34)} -128 l${d*22} 14 l${-d*22} 14 l${d*6} -14Z`,'#ff6d63',4);}c.globalAlpha=1;if(this.taught<4)text(c,s==='l'?'▶ ▶':'◀ ◀',s==='l'?96:-96,250,34,'#7fe0a4');}rr(c,-80,-96,160,12,6,'#17122b',3);rr(c,-78,-94,156*(1-k),8,4,this.ans!==null?'#7fe0a4':'#ffc93c',0);}
    else if(this.est==='open'&&!f&&!this.over)text(c,t('💪 Одоо түлх! Түлх!','💪 Now push! Push!'),0,-158,20,'#b8ff9a');else if(this.est==='throw'&&!f)text(c,t('🌀 МЭХ ХИЙ!','🌀 THROW HIM!'),0,-158,28+Math.sin(T*14)*3,'#ffc93c');
    this.pops.forEach(p=>{c.globalAlpha=clamp((1.2-p.t)*3,0,1);text(c,p.s,p.x,p.y-p.t*36,24,p.c);c.globalAlpha=1;});if(won)text(c,t('🦅 Дэвээ!','🦅 The eagle dance!'),0,-160,26,'#ffc93c');c.restore();
    const bw=Math.min(W-60,560)/2-22,hb=(x,v,col,l,n)=>{rr(c,x,46,bw,24,10,'#17122b',4);const k=clamp(v/100,0,1);if(k>.03)rr(c,x+3,49,(bw-6)*k,18,7,col,0);text(c,l,x+bw/2,32,15);for(let i=0;i<2;i++)disc(c,x+bw/2-10+i*20,84,7,7,i<n?'#ffc93c':'#17122b88',3);};hb(W/2-bw-30,this.me,'#ff8a5a',heroName()+' 😵',this.win);hb(W/2-14,this.op,'#ffd23f',this.name+' 😵',this.loss);
  }
};

// ---------- the final ----------
// Khürmen burns: hitting him while he is hot hurts the hero. Every dodge cools him, and cold he turns to stone. Then strike.
const Champion={hud:false,
  enter(){
    const power=(6+S.claw*2)*(1+gearN('atk')),ease=1-Math.min(.4,(S.boutTry||0)*.1);Object.assign(this,{power,ease,emax:Math.round(power*44*ease),mhp:100,hp:clamp(62+S.hp*.38,55,100),heat:100,est:'idle',tm:2.4,wd:1,kind:'',q:[],y:0,vy:0,duck:0,stone:0,atk:0,cdA:0,ch:[0,.4,0],shake:0,ehit:0,phit:0,slow:0,saved:false,rage:false,over:0,pops:[],show:null,taught:0,wave:null});this.ehp=this.emax;
    Card.show(t('5/6 ертөнцийн эзэн','Boss of world 5 of 6'),t('ГАЛТ АВАРГА ХҮРМЭН','KHÜRMEN, CHAMPION OF FIRE'),t('300 жил унаагүй','Not one fall in 300 years'));this.ui();
    this.kd=e=>{if(e.repeat)return;const q=e.key.toLowerCase();if(q==='w'||q==='arrowup')this.jump();if(q==='s'||q==='arrowdown')this.down();if(q===' '||q==='enter'||q==='d'){e.preventDefault();this.strike();}if(q>='1'&&q<='3')this.skill(q-1);};addEventListener('keydown',this.kd);
  },
  exit(){removeEventListener('keydown',this.kd);},
  ui(){
    const p=el('div','pad'),r=el('div','row'),k=el('div','row');this.sk=[];
    [['camel',t('🎙️ Подкаст','🎙️ Podcast')],['guuba',t('🕺 Эмчлэх бүжиг','🕺 Heal dance')],['har',t('🐟 Харын тус','🐟 Har helps')]].forEach(([n,l],i)=>{if(!S[n]||n==='har'&&S.gone)return;const b=padBtn(l,'skill alt',()=>this.skill(i)),m=el('i');b.classList.remove('big');b.append(m);this.sk[i]=[b,m];k.append(b);});
    this.bt=padBtn(t('Цохих!','Strike!'),'',()=>this.strike());this.bt.style.flex='1.4';r.append(padBtn('⤒ '+t('Үсэр','Jump'),'alt',()=>this.jump()),this.bt,padBtn('⤓ '+t('Бөхий','Duck'),'alt',()=>this.down()));p.append(k,r);layer(p);
  },
  pop(s,x,y,c='#fff'){this.pops.push({s,x,y,c,t:0});},
  jump(){if(this.over||this.y>0||this.duck>.15)return;this.vy=520;this.y=1;Snd.tone(420,.2,'sine',.12,0,300);},
  down(){if(this.over||this.y>0)return;this.duck=.62;Snd.hit(.06,.12,0,900);},
  strike(){
    if(this.over||this.cdA>0)return;this.atk=.24;this.cdA=.28;
    if(this.stone>0)return this.hurt(Math.round(this.power*rnd(.95,1.15)));
    this.cdA=.6;if(this.heat>0){this.hp-=4;this.phit=.2;this.pop(t('🔥 Халуун! −4','🔥 Too hot! −4'),-40,20,'#ffb0a0');Snd.hit(.1,.2,0,1800);if(this.hp<=0)this.ouch(0);}
  },
  charge(n){this.ch=this.ch.map(c=>Math.min(1,c+n));},
  hurt(d){this.ehp-=d;this.ehit=.16;this.shake=7;this.pop('💥'+d,rnd(40,110),-150,'#ffc93c');Snd.hit(.09,.4,0,500);this.charge(.022);if(!this.rage&&this.ehp<this.emax*.5){this.rage=true;this.stone=Math.min(this.stone,.4);this.pop(t('УУЛ ЧИЧИРЛЭЭ!','THE MOUNTAIN SHAKES!'),0,-230,'#ffb45a');this.shake=20;Snd.hit(.8,.5,0,120);}if(this.ehp<=0){this.ehp=0;this.over=1;this.tm=3.2;layer();Snd.win();}},
  cool(n){this.heat=Math.max(0,this.heat-n);if(this.heat<=0&&this.stone<=0){this.stone=this.rage?2.7:3.1;this.q=[];this.wave=null;this.est='idle';this.tm=.9;this.pop(t('🪨 ХӨРЛӨӨ! ЦОХЬ!','🪨 HE IS COLD! STRIKE!'),40,-225,'#b8ff9a');Snd.hit(.4,.4,0,2600);Snd.good();}},
  skill(i){
    if(this.over||!this.sk[i]||this.ch[i]<1)return;this.ch[i]=0;this.show={n:['camel','guuba','har'][i],t:0};
    if(i===1){this.hp=Math.min(this.mhp,this.hp+38);this.pop('+38 ❤️',-60,10,'#5fd6a4');Snd.good();return;}
    if(i===0){this.pop(t('«300 жил нэг ч амраагүй гэнэ ээ?»','“Not one day off in 300 years?”'),0,-240);this.cool(100);return;}
    this.pop('🐟 «БАРЬ!»',0,-240,'#ffc93c');this.wave=null;this.q=[];this.est='idle';this.tm=1;this.cool(50);this.hurt(Math.round(this.power*3));
  },
  ouch(d){d*=(this.rage?1.12:1)*(1-gearN('def'))*[1,.92,.82,.75][S.plate]*this.ease**.5;this.hp-=d;this.phit=.25;this.shake=11;if(d)this.pop('-'+Math.round(d),-60,20,'#ff5b5b');Snd.hit(.14,.5,0,300);if(this.hp<24&&S.har&&!S.gone&&!this.saved&&this.hp+30>0){this.saved=true;this.hp=Math.max(0,this.hp)+30;this.pop('🐟 «БАРЬ!» +30 ❤️',0,-240,'#ffc93c');Snd.good();}if(this.hp<=0){this.hp=0;this.over=2;this.tm=1.5;layer();Snd.bad();}},
  update(dt){
    for(const k of ['atk','cdA','ehit','phit','duck'])this[k]=Math.max(0,this[k]-dt);this.shake=Math.max(0,this.shake-dt*22);this.pops=this.pops.filter(p=>(p.t+=dt)<1.3);if(this.show&&(this.show.t+=dt)>1.7)this.show=null;
    if(this.y>0){this.y+=this.vy*dt;this.vy-=1420*dt;if(this.y<=0)this.y=0;}
    if(!this.over)this.sk.forEach((q,i)=>{if(q){q[1].style.transform=`scaleX(${1-this.ch[i]})`;q[0].classList.toggle('go',this.ch[i]>=1);}});this.bt.classList.toggle('go',this.stone>0);this.tm-=dt;
    if(this.over){if(this.tm<=0&&this.over<3){const won=this.over===1;this.over=3;won?this.won():this.lost();}return;}
    if(this.stone>0){this.stone-=dt;if(this.stone<=0){this.heat=100;this.est='idle';this.tm=1.1;this.pop(t('🔥 Дахин асаж байна!','🔥 Burning again!'),40,-225,'#ffb45a');}return;}
    if(this.wave){const w=this.wave;w.u+=dt*(this.rage?1.75:1.5);if(!w.done&&w.u>=.74){w.done=1;const ok=w.k==='low'?this.y>16:this.duck>0&&this.y<=0;if(ok){this.pop(t('Зайллаа!','Dodged!'),-70,0,'#7fe0a4');this.charge(.1);this.cool(this.rage?26:34);if(this.stone>0)return;}else this.ouch(13);}if(w.u>=1.15)this.wave=null;return;}
    if(this.tm>0)return;
    if(this.est==='idle'){const n=this.taught<2?1:this.rage?2+(Math.random()*2|0):1+(Math.random()*2|0);this.q=Array.from({length:n},()=>pick(['low','high']));if(this.taught<2)this.q=[['low'],['high']][this.taught];this.taught++;this.est='wind';}
    else if(this.est==='wind'){this.wave={k:this.kind,u:0};this.est=this.q.length?'more':'rest';this.tm=.12;Snd.hit(.3,.35,0,this.kind==='low'?220:1100);return;}
    else if(this.est==='rest'){this.est='idle';this.tm=this.rage?.45:.8;return;}
    if(this.est==='more')this.est='wind';this.kind=this.q.shift();this.wd=this.tm=(this.taught<3?1.2:this.rage?.62:.82)/this.ease**.5;Snd.tone(this.kind==='low'?170:520,.14,'square',.08);
  },
  won(){
    S.vol=Math.max(S.vol,19);S.boutTry=0;Save.now(1);talk([
      fireSay('khurmen','…Би унасан. Сэрүүхэн юм байна.','…I fell. It is cool down here.'),fireSay('hero','Босоорой. Туслах уу?','Get up. Shall I help?'),fireSay('khurmen','Үгүй, хүү минь. Гүй. Уул… сэрлээ.','No, little one. Run. The mountain… is awake.'),fireSay('dol','Тасалбарын мөнгийг буцаахгүй! БҮГД ГАРААРАЙ!','No refunds! EVERYBODY OUT!')],()=>go(Escape));
  },
  lost(){S.boutTry=(S.boutTry||0)+1;Save.now(1);const s=sheet(t('Халуун байлаа…','That was hot…'));s.append(facePic('sad'),el('p','',t('Цог: «Доогуур бол үсэр, дээгүүр бол бөхий. Хөрөхөөс нь өмнө бүү хүр!» Дараагийн удаа тэр арай ядруу байна.','Tsog: “Low: jump. High: duck. Do not touch him until he cools!” He will be a little more tired next time.')),lifeLost(s),btn(t('Дахин','Again'),'go',()=>go(Champion)),btn(t('Буцах','Back'),'alt',()=>go(Fire)));layer(s);},
  draw(){
    const c=cx,T=G.t,Z=Math.min(W/430,H/770),L=-W/2/Z-30;c.fillStyle='#2a1430';c.fillRect(0,0,W,H);c.save();c.translate(W/2+rnd(-1,1)*this.shake,H*.45+rnd(-1,1)*this.shake);c.scale(Z,Z);arenaBack(c,T,L,Z,this.stone>0?1:.2);
    if(!S.gone)drawCat(c,'har',-184,40,.38,{t:T,pose:{mouth:'angry',lid:.3}});if(S.guuba)drawCat(c,'guuba',-148,28,.34,{t:T,pose:{mouth:'open'}});drawCat(c,'tsog',186,40,.4,{t:T,flip:1,pose:{mouth:'open'}});
    const fall=this.over===1||this.over===3&&this.ehp<=0,dead=this.over===2||this.over===3&&!fall,cold=this.stone>0||fall,wind=this.est==='wind'&&!this.wave&&!cold,w=wind?clamp(1-this.tm/this.wd,0,1):0,wv=this.wave;
    if(!cold){const g=c.createRadialGradient(74,60,10,74,60,210);g.addColorStop(0,`rgba(255,140,50,${.2+this.heat/300})`);g.addColorStop(1,'rgba(255,90,30,0)');c.fillStyle=g;c.fillRect(-140,-160,430,430);}
    wrestler(c,84+(this.ehit>0?7:0),172,1.62,{t:T,k:2,flip:1,cold,mode:fall?'rest':cold?'stun':wind?this.kind:wv?wv.k:'idle',w:wind?w:1,talk:wv?.k==='high'});
    if(wv&&wv.u<1.1){const x=60-wv.u*200;if(wv.k==='low'){disc(c,x,196,40,13,'#ff6a3c',4);for(let i=0;i<5;i++)Desert.flame(c,x-30+i*15,200,.5+Math.sin(T*20+i)*.1,T+i);}else for(let i=0;i<9;i++)disc(c,x+i*16,92+Math.sin(T*18+i)*8,20-i,18-i,['#fff0a0','#ffb040','#ff6a3c'][i%3],0);}
    const px=-96,grown=.6+.2*growth();disc(c,px,196,40,10,'#7a464088',0);drawCat(c,'hero',px,194-this.y,grown,{t:T,boss:isBoss(),noShadow:true,act:dead?'out':this.duck>0||this.y>0?'duck':this.atk>0?'hit':'fight',pose:dead?{mouth:'sad',lid:1}:{mouth:this.phit>0?'open':'flat',brow:.45,lid:.25}});
    if(this.atk>0&&swordOn()){c.save();c.translate(px+34,118-this.y);c.rotate(-2+(1-this.atk/.24)*2.3);sword(c,swordOn(),0,0,1.15);c.restore();}
    if(wind)text(c,this.kind==='low'?t('🌊 Доогуур! ҮСЭР','🌊 Low! JUMP'):t('🔥 Дээгүүр! БӨХИЙ','🔥 High! DUCK'),0,-196,26,this.kind==='low'?'#ffe07c':'#ffb0a0');if(this.stone>0)text(c,t('ЦОХЬ! ЦОХЬ!','STRIKE! STRIKE!'),0,-196,28+Math.sin(T*14)*2,'#b8ff9a');
    rr(c,14,214,140,15,7,'#17122b',3);if(this.heat>3)rr(c,16,216,136*this.heat/100,11,5,this.heat>50?'#ff6a3c':'#ffb45a',0);text(c,'🌡️',2,221,18);
    if(this.show){const q=this.show,u=Math.min(1,q.t*6)*Math.min(1,(1.7-q.t)*6);c.save();c.translate(0,120);c.scale(u,u);q.n==='camel'?camel(c,-20,0,1.1,{t:T,talk:1,mic:1}):drawCat(c,q.n,0,0,1.15,{t:T,pose:q.n==='har'?harDance(T%2):guubaDance(T,.2)});c.restore();}
    this.pops.forEach(p=>{c.globalAlpha=clamp((1.3-p.t)*3,0,1);text(c,p.s,clamp(p.x,L+130,-L-130),p.y-p.t*38,23,p.c);c.globalAlpha=1;});c.restore();
    const bw=Math.min(W,560)/2-22,hb=(x,v,m,col,l)=>{rr(c,x,46,bw,24,10,'#17122b',4);const k=clamp(v/m,0,1);if(k>.03)rr(c,x+3,49,(bw-6)*k,18,7,col,0);text(c,l,x+bw/2,32,15);};hb(W/2-bw-8,this.hp,this.mhp,'#5fd6a4',heroName());hb(W/2+8,this.ehp,this.emax,'#ff5b5b',t('Хүрмэн','Khürmen'));
  }
};

// ---------- the falling arena ----------
const ESC_LEN=13200;
const Escape={hud:false,
  enter(){
    if(S.volSeen<8){S.volSeen=8;Card.show(t('5/6 · 8-р бүлэг','5/6 · Chapter 8'),t('Нурж буй арена','The falling arena'),t('Гүй!','Run!'));Save.now(1);}
    Object.assign(this,{x:0,y:0,vy:0,duck:0,gap:100,hit:0,safe:0,pops:[],over:0,shake:3,line:null,said:0,go_:-2.2,tries:0});this.obs=[];let x=900,last='';while(x<ESC_LEN-900){let k=pick(['rock','crack','beam','rock','beam']);if(k===last&&Math.random()<.5)k=k==='beam'?'crack':'beam';last=k;this.obs.push({k,x});x+=440+Math.random()*190-Math.min(90,x/160);}
    const p=el('div','pad'),r=el('div','row');r.append(padBtn('⤒ '+t('Үсэр','Jump'),'go',()=>this.jump()),padBtn('⤓ '+t('Гулга','Slide'),'',()=>this.down()));p.append(r);layer(p);
    onTap=(X,Y)=>{Y<H*.5?this.jump():this.down();return true;};this.kd=e=>{if(e.repeat)return;const q=e.key.toLowerCase();if(q==='w'||q===' '||q==='arrowup'){e.preventDefault();this.jump();}if(q==='s'||q==='arrowdown')this.down();};addEventListener('keydown',this.kd);
  },
  exit(){removeEventListener('keydown',this.kd);},
  jump(){if(this.y>0||this.over)return;this.y=1;this.vy=640;this.duck=0;Snd.tone(400,.2,'sine',.12,0,300);},
  down(){if(this.over)return;if(this.y>0){this.vy=Math.min(this.vy,-700);return;}this.duck=.7;Snd.hit(.1,.12,0,900);},
  update(dt){
    this.pops=this.pops.filter(p=>(p.t+=dt)<1.2);if(this.go_<0){this.go_+=dt;return;}if(this.over){this.over+=dt;if(this.over>2.4&&this.over<9){this.over=9;S.vol=Math.max(S.vol,20);Save.now(1);go(Farewell);}return;}
    this.hit=Math.max(0,this.hit-dt);this.safe=Math.max(0,this.safe-dt);this.duck=Math.max(0,this.duck-dt);if(this.y>0){this.y+=this.vy*dt;this.vy-=1750*dt;if(this.y<=0)this.y=0;}
    this.x+=(this.hit>0?190:345)*dt;this.gap=Math.min(100,this.gap+dt*(this.hit>0?0:2.6));if(!(this.rum>G.t)){this.rum=G.t+.5;Snd.hit(.35,.1,0,140);}
    for(const o of this.obs){if(o.off||Math.abs(o.x-this.x)>(o.k==='crack'?42:30))continue;const ok=o.k==='beam'?this.duck>0&&this.y<=0:this.y>(o.k==='rock'?26:8);if(ok||this.safe>0)continue;o.off=1;this.hit=.6;this.safe=1.1;this.gap-=27;this.shake=9;Snd.hit(.2,.45,0,300);this.pops.push({s:o.k==='beam'?t('Гулга!','Slide!'):t('Үсэр!','Jump!'),t:0});}
    this.shake=Math.max(2,this.shake-dt*14);
    if(this.gap<=0){this.tries++;this.gap=100;this.x=Math.max(0,this.x-1500);this.safe=1.6;for(const o of this.obs)if(o.x>this.x)o.off=0;Snd.bad();toast(t('Цог чамайг лаавын амнаас татаж гаргалаа!','Tsog pulled you out of the lava’s mouth!'));}
    const L=[['Дөл: «Гарах хаалга ТЭР ЗҮГТ! Санал хүсэлтийн хайрцаг ч бас!»','Döl: “The exit is THAT WAY! So is the suggestion box!”'],['Гууба: «Би ийм ХУРДАН гүйж чаддагаа мэдээгүй!»','Guuba: “I did not know I could run this FAST!”'],['Хар: «Би буузаа мартчихлаа.» Гууба: «БУЦАЖ БОЛОХГҮЙ!»','Har: “I forgot my buns.” Guuba: “YOU CANNOT GO BACK!”'],['Цог: «Гэрэл харагдаж байна! Бараг боллоо!»','Tsog: “I can see daylight! Nearly there!”']];if(this.said<4&&this.x>ESC_LEN*(.08+this.said*.23)){this.line=[t(...L[this.said]),4];this.said++;}if(this.line&&(this.line[1]-=dt)<=0)this.line=null;
    if(this.x>=ESC_LEN){this.over=.01;this.shake=22;Snd.hit(1.6,.7,0,110);layer();}
  },
  draw(){
    const c=cx,T=G.t,Z=Math.min(W/470,H/720),L=-W*.34/Z-20,R=W*.66/Z+20,gy=170,cam=this.x;const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#2a1024');g.addColorStop(.6,'#a8402c');g.addColorStop(1,'#4a1f28');c.fillStyle=g;c.fillRect(0,0,W,H);c.save();c.translate(W*.34+rnd(-1,1)*this.shake*.5,H*.46+rnd(-1,1)*this.shake*.5);c.scale(Z,Z);
    for(let i=Math.floor((cam*.35+L)/170);i<(cam*.35+R)/170+1;i++){const x=i*170-cam*.35,h=250+(i*53%5)*22;rr(c,x,gy-h,56,h,4,'#5a2c38',5);rr(c,x-8,gy-h-16,72,20,4,'#6f3a42',5);if(i%3===0)line(c,[[x+10,gy-h+20],[x+34,gy-h+80],[x+18,gy-h+130]],4,'#ff8a3c');}
    for(let i=0;i<16;i++){const u=(T*.7+i*.137)%1,x=L+((i*97-cam*.6)%(R-L)+(R-L))%(R-L);c.save();c.translate(x,-330+u*u*500);c.rotate(T*3+i);blob(c,'M-12 -8 L8 -13 L14 6 L-6 13Z','#8a5a56',4);c.restore();}
    c.fillStyle='#6b4048';c.fillRect(L,gy,R-L,500);c.fillStyle='#8f5f58';c.fillRect(L,gy,R-L,16);for(let i=Math.floor((cam+L)/90);i<(cam+R)/90+1;i++)line(c,[[i*90-cam,gy+18],[i*90-cam-14,gy+70]],-4,'#4a2a34');
    for(const o of this.obs){const x=o.x-cam;if(x<L-90||x>R+90)continue;if(o.k==='rock'){blob(c,`M${x-30} ${gy+4} L${x-24} ${gy-26} L${x+2} ${gy-42} L${x+26} ${gy-24} L${x+32} ${gy+4}Z`,o.off?'#5b4652':'#94707a',5);}else if(o.k==='crack'){blob(c,`M${x-44} ${gy-2} L${x+44} ${gy-2} L${x+24} ${gy+150} L${x-20} ${gy+150}Z`,'#ff7a2c',5);Desert.flame(c,x,gy+22,.6,T+x);}else{rr(c,x-14,gy-330,28,232,4,'#7a4a34',5);rr(c,x-34,gy-108,68,30,5,'#a5683c',5);for(const q of [-20,0,20])Desert.flame(c,x+q,gy-104,.3,T+q);}if(!o.off&&x>40&&x<330)text(c,o.k==='beam'?'⤓':'⤒',x,gy-(o.k==='beam'?46:86),28,'#ffe07c');}
    // Everyone runs ahead of him, or right behind.
    const run=(n,x,s,k)=>drawCat(c,n,x,gy+6,s,{t:T,act:'walk',m:T*15+k,amt:1,pose:{mouth:'open'}}),ex=this.over?this.over*150:0;wrestler(c,300+ex,gy+4,.6,{t:T,k:0,m:T*12,mode:'l',w:-.4});if(S.guuba)run('guuba',168+ex,.44,1);if(!S.gone)run('har',102+ex,.5,2);run('tsog',-78,.56,3);
    const y=gy+6-this.y;c.save();c.translate(0,y);if(this.hit>0)c.rotate(Math.sin(T*30)*.15);if(!(this.safe>0&&(T*14|0)%2))drawCat(c,'hero',0,0,.62,{t:T,act:this.over?'out':this.duck>0?'duck':'walk',m:T*16,amt:1,noShadow:this.y>0,pose:{mouth:'open'}});c.restore();
    const lx=-90-this.gap*1.5;for(let i=0;i<9;i++){const X=lx-i*34,h=170+Math.sin(T*5+i)*26;c.fillStyle=['#ffb040','#ff7a2c','#d8402c'][i%3];c.beginPath();c.moveTo(X-60,gy+330);c.quadraticCurveTo(X-20,gy-h,X+42+Math.sin(T*7+i)*8,gy+330);c.fill();}
    this.pops.forEach(p=>{c.globalAlpha=clamp((1.2-p.t)*3,0,1);text(c,p.s,0,-10-p.t*30,28,'#ffb0a0');c.globalAlpha=1;});if(this.over){c.fillStyle='#8a5a56';for(let i=0;i<9;i++){const u=clamp(this.over*1.2-i*.07,0,1);c.save();c.translate(-60+i*18,-320+u*(470-i%3*20));c.rotate(i);blob(c,'M-34 -22 L20 -34 L38 12 L-12 32Z','#7a5058',6);c.restore();}}c.restore();
    if(this.over){c.fillStyle=`rgba(10,6,18,${clamp(this.over/2.2,0,1)})`;c.fillRect(0,0,W,H);return;}
    const bw=Math.min(W-60,420),x0=W/2-bw/2;rr(c,x0,24,bw,18,8,'#17122b',4);rr(c,x0+3,27,Math.max(10,(bw-6)*this.x/ESC_LEN),12,5,'#ffc93c',0);text(c,'🚪',x0+bw,32,24);text(c,this.gap<45?t('🌋 Лаав ойртлоо!','🌋 The lava is close!'):t('🏃 Гүй!','🏃 Run!'),W/2,62,18,this.gap<45?'#ffb0a0':'#fff');if(this.line)text(c,this.line[0],W/2,96,Math.min(16,W/26),'#fff1d8');
  }
};

// ---------- the last lesson ----------
// Quiet, slow, and played in full. Nothing here can be skipped by accident, bought, or lost.
const farewellLines=[
  ['','Чулуу. Утаа. Тэгээд юу ч үгүй.','Stone. Smoke. Then nothing.',3],
  ['','Гуталт муурын сүүлчийн гэрэл унтарлаа.','The Booted Cat’s last light goes out.',3.4],
  ['♪','…Удаан исгэрэх чимээ.','…A long, slow whistle.',4],
  ['Уургач','Есөн уяа. Бүгд тайлагдлаа.','Nine knots. All of them untied.',3],
  ['Хар','Хүлээ. Тэр өнөөдөр юу ч идээгүй.','Wait. He has not eaten anything today.',3],
  ['Уургач','Хар… Чамд ганцхан гэрэл бий.','Har… You have only one light.',3.2],
  ['Хар','Мэднэ. Би дөрөв хүртэл тоолж чадна. Нэг гэдэг амархан.','I know. I can count to four. One is easy.',3.6],
  ['Гуталт муур','Битгий! Хоёр байвал гэсэн шүү дээ!','Don’t! You said if there are two!',3],
  ['Хар','Дүрмийн нөгөө хагасыг мартчихаж. Нэг байвал… тэр ч чинийх.','You forgot the other half of the rule. If there is one… that is yours too.',4.4],
  ['','Ганц гэрлээ загас өгдөг шигээ хоёр гараараа өгнө. Гэдэс нь дуугарна.','He holds out his one light in both hands, the way he always gives fish. His stomach rumbles.',4.4],
  ['Гуталт муур','…Гэдэс чинь дуугарлаа.','…Your stomach rumbled.',3.2],
  ['Хар','Эмээгийн бууз санагдаж байна. …Сүүлчийн хичээл дууслаа, Гуталт муур минь.','I miss Grandma’s buns. …The last lesson is over, my Booted Cat.',5.2],
  ['','','',5]
];
const Farewell={hud:false,
  enter(){this.i=-1;this.u=0;this.T=0;this.end=0;layer();onTap=()=>{this.next();return true;};this.kd=e=>{if(!e.repeat&&(e.key===' '||e.key==='Enter'))this.next();};addEventListener('keydown',this.kd);this.step();},
  exit(){removeEventListener('keydown',this.kd);},
  ready(){return this.i<farewellLines.length&&this.u>=farewellLines[this.i][3];},
  next(){if(this.ready()&&!this.end)this.step();},
  step(){
    this.i++;this.u=0;const i=this.i;if(i===2)Snd.whistle(.3);if(i===9)Snd.tone(523,2.4,'sine',.1);if(i===11)for(const [k,f] of [392,494,587].entries())Snd.tone(f,3,'sine',.06,k*.5);if(i===12)Snd.tone(262,4,'sine',.08);
    if(i>=farewellLines.length)this.tally();
  },
  tally(){
    this.end=1;S.vol=Math.max(S.vol,21);S.gone=1;S.lives=Math.min(9,(S.lives||0)+1);S.hp=S.food=S.en=S.warm=Math.max(60,S.food);Save.now(1);
    setTimeout(()=>{if(scene!==this)return;const s=el('div','sheet farewell');s.append(el('p','lead',t(`Хар чамд ${S.hgave} загас өгсөн.`,`Har gave you ${S.hgave} fish.`)),el('p','lead',t(`Чи түүнд ${S.hfed} удаа хоол өгсөн.`,`You fed him ${S.hfed} ${S.hfed===1?'time':'times'}.`)),btn(t('Босох','Get up'),'',()=>go(Fire)));layer(s);},2600);
  },
  update(dt){this.u+=dt;this.T+=dt;},
  draw(){
    const c=cx,T=G.t,i=this.i,Z=Math.min(W/420,H/760),u=clamp(this.u/1.2,0,1),L=-W/2/Z-20;c.fillStyle='#0b0a18';c.fillRect(0,0,W,H);c.save();c.translate(W/2,H*.5);c.scale(Z,Z);
    if(i>1){const g=c.createRadialGradient(0,40,20,0,40,330);g.addColorStop(0,'#2f2a52');g.addColorStop(1,'#0b0a18');c.fillStyle=g;c.fillRect(L,-460,-2*L,920);
      for(let k=0;k<34;k++)disc(c,L+((k*83+Math.sin(T*.4+k)*14)%(-2*L)),-360+((k*61+T*12)%560),2,2,'#8f88a8',0);blob(c,`M${L} 150 L-170 128 L-110 146 L-30 134 L60 146 L130 124 L${-L} 150 L${-L} 480 L${L} 480Z`,'#1d1a38',0);
      for(const [x,s] of [[-168,1],[170,1.2],[118,.6]])blob(c,`M${x-40*s} 160 L${x-28*s} ${160-44*s} L${x+8*s} ${160-58*s} L${x+38*s} ${160-20*s} L${x+44*s} 160Z`,'#2a2546',4);
      const a=i===2?u*.7:1;if(i<12||this.u<2.6){c.save();c.globalAlpha=i===12?clamp(1-this.u/2.4,0,1):a;heron(c,120,178,1.12,{t:T,flip:1});c.restore();}
      // One light, passed from one pair of paws to another.
      const pass=i<9?0:i===9?clamp((this.u-1)/2.4,0,1):1,lx=lerp(-6,-84,soft(pass)),ly=lerp(104,150,soft(pass))-Math.sin(pass*3.14)*34;
      if(i>3&&!this.end){const fade=i===12?clamp(1-this.u/3.4,0,1):1;c.save();c.globalAlpha=fade;drawCat(c,'har',14,188,.74,{t:T,flip:1,noShadow:i===12,pose:{lx:-26,ly:-64,rx:-14,ry:-62,mouth:i===11||i===9?'smile':'flat',lid:i>10?.55:.35}});c.restore();}
      drawCat(c,'hero',-104,196,.7,{t:T,act:i<10?'out':'sit',pose:{mouth:'sad',lid:i<10?.6:.15}});
      if(i>5){const r=58+Math.sin(T*2.4)*5+(i>10?16:0),q=c.createRadialGradient(lx,ly,2,lx,ly,r);q.addColorStop(0,'#fff6d0');q.addColorStop(.2,'#ffd86acc');q.addColorStop(1,'#ffb04000');c.fillStyle=q;c.fillRect(lx-r,ly-r,r*2,r*2);disc(c,lx,ly,7,7,'#fffbe8',0);}
      if(i===12)for(let k=0;k<12;k++){const q=clamp(this.u/4-k*.03,0,1);c.globalAlpha=(1-q)*.9;disc(c,14+Math.sin(k*2+T)*26,150-q*(170+k*18),3,3,'#ffe9b0',0);}c.globalAlpha=1;
    }else if(i===1){for(let k=0;k<9;k++){const on=k===8?1-u:0,x=-128+k*32;disc(c,x,-20,8,8,'#2a2546',2);if(on>0){const q=c.createRadialGradient(x,-20,1,x,-20,30);q.addColorStop(0,`rgba(255,220,120,${on})`);q.addColorStop(1,'rgba(255,180,80,0)');c.fillStyle=q;c.fillRect(x-30,-50,60,60);}}}
    c.restore();const l=farewellLines[i];if(l&&l[1]){c.globalAlpha=u;const y=H*(i<2?.58:.81),mw=Math.min(W-44,560);c.font='800 19px system-ui';const words=t(l[1],l[2]).split(' '),rows=[''];for(const w of words){const q=rows[rows.length-1]+(rows[rows.length-1]?' ':'')+w;if(c.measureText(q).width>mw*.94&&rows[rows.length-1])rows.push(w);else rows[rows.length-1]=q;}if(l[0])text(c,t(l[0],{'Уургач':'The Night Lassoer','Хар':'Har','Гуталт муур':'The Booted Cat','♪':'♪'}[l[0]]),W/2,y-30,15,'#ffc93c');rows.forEach((r,k)=>text(c,r,W/2,y+k*27,19,'#fff6e6'));c.globalAlpha=1;}
    if(this.ready()&&!this.end&&l&&l[1]){c.globalAlpha=.5+Math.sin(T*3)*.3;text(c,'▼',W/2,H-34,18,'#fff');c.globalAlpha=1;}
  }
};
