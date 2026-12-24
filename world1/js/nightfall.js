// The Night Steppe's big scenes: Watch (guard the fire), Lassoer (the last fight), Untying (the nine knots) and Thaw (going home).
const talExit=()=>{const b=btn('✕','alt runExit',()=>go(Steppe));b.setAttribute('aria-label',t('Гарах','Leave'));return b;};
function nightBack(c,T,L,a='#0d0c22',b='#3a2f5c'){const g=c.createLinearGradient(0,-420,0,240);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(L,-520,-2*L,1100);blob(c,`M${L} 60 Q-160 20 -40 52 Q90 14 ${-L} 56 L${-L} 620 L${L} 620Z`,'#2f2c58',0);blob(c,`M${L} 150 Q-120 118 20 144 Q160 120 ${-L} 150 L${-L} 620 L${L} 620Z`,'#423e70',0);}

// ---------- the night watch ----------
// Shadows come from four sides. The lantern shines one way at a time. mode 0 is the story, 1 is a short job.
const Watch={hud:false,
  DIR:[[0,-1],[1,0],[0,1],[-1,0]],
  enter(mode=0){
    this.mode=mode;this.ease=1-Math.min(.45,(mode?0:S.watchTry||0)*.12);this.len=mode?26:48;this.u=0;this.fire=100;this.face=1;this.l=[];this.next=1.2;this.over=0;this.pops=[];this.say=null;this.shake=0;this.kills=0;
    const p=el('div','pad'),r=el('div','row');['▲','▶','▼','◀'].forEach((a,i)=>{const b=padBtn(a,'alt',()=>this.turn(i));b.setAttribute('aria-label',t(...[['Дээш','Up'],['Баруун','Right'],['Доош','Down'],['Зүүн','Left']][i]));r.append(b);});p.append(r);layer(talExit());$('layer').append(p);
    this.kd=e=>{const i={arrowup:0,w:0,arrowright:1,d:1,arrowdown:2,s:2,arrowleft:3,a:3}[e.key.toLowerCase()];if(i!==undefined){e.preventDefault?.();this.turn(i);}};addEventListener('keydown',this.kd);
  },
  exit(){removeEventListener('keydown',this.kd);},
  turn(i){if(this.over||this.face===i)return;this.face=i;Snd.tone(420+i*60,.06,'sine',.08);},
  call(i){const n=[['Гууба','Guuba'],['Тэмээ','Temee'],['Цог','Tsog'],['Хулганууд','Mice']][Math.random()*4|0];this.say=[t(...n)+': '+t(...[['АР ТАЛД! ▲','BEHIND! ▲'],['БАРУУН ТАЛД! ▶','RIGHT! ▶'],['УРД ТАЛД! ▼','IN FRONT! ▼'],['ЗҮҮН ТАЛД! ◀','LEFT! ◀']][i]),1.1];},
  update(dt){
    this.pops=this.pops.filter(p=>(p.t+=dt)<1.2);this.shake=Math.max(0,this.shake-dt*20);if(this.say&&(this.say[1]-=dt)<=0)this.say=null;
    if(this.over){this.over+=dt;if(this.over>2&&this.over<50){this.over=99;this.done();}return;}
    this.u+=dt;const k=Math.min(1,this.u/this.len);this.next-=dt;
    if(this.next<=0&&this.u<this.len-2.4){let i=Math.random()*4|0;if(this.l.length&&Math.random()<.5)i=this.l[this.l.length-1].i;this.l.push({i,d:1,hp:.42,v:(.2+k*.1)*this.ease,a:Math.random()*9});this.call(i);this.next=(1.75-k*.7)/this.ease;}
    for(const q of this.l){if(q.i===this.face&&q.d<.86){q.hp-=dt;q.burn=1;}else q.burn=0;if(!q.burn)q.d-=q.v*dt;else q.d+=dt*.06;if(q.hp<=0){q.off=1;this.kills++;Snd.tone(760,.14,'triangle',.14,0,300);this.pops.push({s:'✨',x:this.DIR[q.i][0]*q.d*190,y:this.DIR[q.i][1]*q.d*190,t:0});}else if(q.d<=.16){q.off=1;this.fire-=17*this.ease;this.shake=9;Snd.hit(.25,.4,0,260);this.pops.push({s:t('Гал суларлаа!','The fire dims!'),x:0,y:-70,t:0});}}
    this.l=this.l.filter(q=>!q.off);
    if(this.fire<=0){this.fire=0;this.won=false;this.over=.01;layer();Snd.bad();}else if(this.u>=this.len&&!this.l.length){this.won=true;this.over=.01;layer();Snd.win();}
  },
  done(){
    if(this.mode){go(Steppe);if(this.won){Steppe.pay(talJobs.watch.pay);}else toast(t('Самбараас дахин оролдоорой.','Try again from the board.'));return;}
    if(!this.won){S.watchTry=(S.watchTry||0)+1;Save.now(1);const s=sheet(t('Гал унтарлаа…','The fire went out…'));s.append(facePic('sad'),el('p','',t('Гууба: «Би чиний араас харж чадна. Дуу сонсоод тэр зүг рүү эргээрэй.» Бүгд галаа дахин түллээ.','Guuba: “I can watch behind you. Listen for the call, then turn that way.” Everyone lights the fire again.')),btn(t('Дахин','Again'),'go',()=>go(Watch,0)),btn(t('Буцах','Back'),'alt',()=>go(Steppe)));return layer(s);}
    if(S.tal<13){S.tal=13;S.watchTry=0;gain({fish:12,food:40,en:40,hp:40});S.glow+=6;Save.now(1);}
    talk([talSay('toad','Би нэгийг нь ИДЧИХЛЭЭ! …Амтгүй юм.','I ATE one of them! …No flavor.'),talSay('hood','Сүүдрүүд зугтлаа. Одоо үүр нь хамгаалалтгүй үлдсэн.','The shadows have fled. His nest has no guard now.'),talSay('guuba','Энэ удаа би чамтай хамт явна.','This time I am going with you.',{mouth:'flat'}),talSay('hero','Чи айж байна уу?','Are you scared?'),talSay('guuba','Маш их. Явъя.','Terribly. Let us go.',{mouth:'smile'})],()=>go(Steppe));
  },
  draw(){
    const c=cx,T=G.t,Z=Math.min(W/430,H/770),L=-W/2/Z-30;c.fillStyle='#0d0c22';c.fillRect(0,0,W,H);c.save();c.translate(W/2+rnd(-1,1)*this.shake,H*.43+rnd(-1,1)*this.shake);c.scale(Z,Z);const g=c.createRadialGradient(0,20,10,0,20,360);g.addColorStop(0,'#6a5a8c');g.addColorStop(.5,'#38346a');g.addColorStop(1,'#12112e');c.fillStyle=g;c.fillRect(L,-H/Z,-2*L,2*H/Z);
    const [fx,fy]=this.DIR[this.face],a=Math.atan2(fy,fx);c.save();c.rotate(a);const b=c.createLinearGradient(0,0,215,0);b.addColorStop(0,'rgba(255,224,130,.75)');b.addColorStop(1,'rgba(255,190,90,0)');c.fillStyle=b;c.beginPath();c.moveTo(0,-14);c.lineTo(215,-76);c.lineTo(215,76);c.lineTo(0,14);c.fill();c.restore();
    const items=[[26,()=>{Dusk.draw(c,'hearth',0,26,.9);Desert.flame(c,0,16,.2+this.fire/110,T);}],[12,()=>S.guuba&&drawCat(c,'guuba',-52,8,.34,{t:T,flip:1,pose:{mouth:'open'}})],[10,()=>camel(c,58,8,.4,{t:T,talk:1,mic:1})],[58,()=>drawCat(c,'tsog',-60,58,.36,{t:T,flip:1,pose:{mouth:'open'}})],[50,()=>drawCat(c,'hero',fx*30,54+fy*10,.46,{t:T,flip:fx<0,pose:{rx:46,ry:-70,mouth:'angry',brow:.3}})]];
    for(const q of this.l){const [dx,dy]=this.DIR[q.i],x=dx*q.d*205,y=dy*q.d*215+30;items.push([y,()=>{c.save();c.globalAlpha=q.burn?.55+.4*Math.sin(T*40):1;Steppe.shade(c,x,y,.95,T+q.a,q.d<.4?1:0,x>0);c.restore();}]);}
    items.sort((a,b)=>a[0]-b[0]).forEach(q=>q[1]());Dusk.draw(c,'lamp',fx*52,22+fy*34,.6);
    this.pops.forEach(p=>{c.globalAlpha=clamp((1.2-p.t)*3,0,1);text(c,p.s,p.x,p.y-p.t*34,24,'#ffe07c');});c.globalAlpha=1;c.restore();
    const bw=Math.min(W-60,420),x0=W/2-bw/2;rr(c,x0,24,bw,18,8,'#17122b',4);if(this.fire>3)rr(c,x0+3,27,(bw-6)*this.fire/100,12,5,this.fire<35?'#ff6d63':'#ff9d3c',0);text(c,'🔥',x0-2,32,24);rr(c,x0,50,bw,10,5,'#17122b',3);rr(c,x0+2,52,Math.max(6,(bw-4)*Math.min(1,this.u/this.len)),6,3,'#8fe0ff',0);
    if(this.say)text(c,this.say[0],W/2,86,22,'#ffe07c');else if(this.u<4)text(c,t('🏮 Сүүдэр ирэх зүг рүү эргэ','🏮 Turn toward the shadows'),W/2,86,19);if(this.over)text(c,this.won?t('Гал хэвээрээ!','The fire still burns!'):t('Харанхуй боллоо…','Darkness falls…'),W/2,H*.2,28,'#fff');
  }
};

// ---------- the Night Lassoer ----------
// Nine knots, one cut each. Three lanes: leave the ones where a noose will land, then cut the rope while it is tight.
const Lassoer={hud:false,
  enter(){
    this.ease=1-Math.min(.45,(S.heronTry||0)*.11);Object.assign(this,{n:9,hp:100,lane:0,x:0,est:'idle',tm:2.2,wd:1,hot:[],cut:0,fake:null,ch:[.3,.3],atk:0,phit:0,ehit:0,shake:0,pops:[],over:0,show:null,help:0,said:0,dark:0,saved:false,line:null});
    Card.show(t('6/6 ертөнцийн эзэн','Boss of world 6 of 6'),t('ШӨНИЙН УУРГАЧ','THE NIGHT LASSOER'),t('Есөн уяа, есөн гэрэл','Nine knots, nine lights'));Snd.whistle(.3);this.ui();
    this.kd=e=>{if(e.repeat)return;const q=e.key.toLowerCase();if(q==='arrowleft'||q==='a')this.go(-1);if(q==='arrowright'||q==='d')this.go(1);if(q===' '||q==='enter'||q==='arrowup'||q==='w'){e.preventDefault();this.strike();}if(q==='1'||q==='2')this.skill(q-1);};addEventListener('keydown',this.kd);
  },
  exit(){removeEventListener('keydown',this.kd);},
  ui(){
    const p=el('div','pad'),r=el('div','row'),k=el('div','row');this.sk=[];
    [['camel',t('🎙️ Шууд дамжуулалт','🎙️ Live broadcast')],['guuba',t('🕺 Эмчлэх бүжиг','🕺 Heal dance')]].forEach(([n,l],i)=>{if(!S[n])return;const b=padBtn(l,'skill alt',()=>this.skill(i)),m=el('i');b.classList.remove('big');b.append(m);this.sk[i]=[b,m];k.append(b);});
    this.bt=padBtn('⭐ '+t('Огтол!','Cut!'),'',()=>this.strike());this.bt.style.flex='1.4';r.append(padBtn('◀','alt',()=>this.go(-1)),this.bt,padBtn('▶','alt',()=>this.go(1)));p.append(k,r);layer(p);
  },
  pop(s,x,y,c='#fff'){this.pops.push({s,x,y,c,t:0});},
  go(d){if(this.over||this.est==='last')return;this.lane=clamp(this.lane+d,-1,1);Snd.tone(380,.08,'sine',.08,0,160);},
  open(){return this.cut>0;},
  strike(){
    if(this.over||this.atk>0)return;this.atk=.26;
    if(this.est==='last'){if(this.help<6){this.help++;Snd.tone([392,440,494,587,659,784][this.help-1],.7,'sine',.2);this.hp=Math.min(100,this.hp+16);this.pop(t(...[['Тэмээ гэрлээ өглөө','Temee gives a light'],['Гууба гэрлээ өглөө','Guuba gives a light'],['Цог гэрлээ өглөө','Tsog gives a light'],['Хулганууд нэг жижигхнийг өглөө','The mice give a tiny one'],['Мэлхий ноён… хуваалцлаа','The Toad Lord… shares'],['Юүдэнтэй: «Ганцаараа биш.»','Stranger: “Not alone.”']][this.help-1]),0,-40-this.help*8,'#ffe07c');if(this.help===6){this.est='final';this.cut=99;this.dark=0;Snd.win();this.line=[t('⭐ СҮҮЛЧИЙН УЯАГ ОГТОЛ!','⭐ CUT THE LAST KNOT!'),9];}}return;}
    if(this.est==='pick'){if(this.lane===this.fake.k)return this.knot();this.fake=null;this.est='idle';this.tm=1;return this.ouch(15,t('Сүүдэр байлаа!','Only a shadow!'));}
    if(this.cut>0)return this.knot();this.pop(t('Олс чангарахыг хүлээ','Wait until the rope is tight'),0,40,'#b8c4ff');
  },
  charge(n){this.ch=this.ch.map(c=>Math.min(1,c+n));},
  knot(){
    this.n--;this.cut=0;this.fake=null;this.ehit=.4;this.shake=10;this.hot=[];this.est='idle';this.tm=1.35;this.charge(.16);Snd.hit(.1,.4,0,3000);Snd.tone(523+(9-this.n)*70,1.1,'sine',.2);this.pop('🪢 '+this.n,60,-190,'#ffe07c');
    const talk_={8:['«…Нэг уяа тайлагдлаа.»','“…One knot is undone.”'],6:['Сүүдрүүд нь түүний дүрд хувирав. Гэрлийг нь ТООЛ!','His shadows take his shape. COUNT the lights!'],3:['«Чи яагаад зугтахгүй байгаа юм бэ?»','“Why do you not run?”'],1:['«Тэгвэл чиний гэрлийг авъя.»','“Then I will take your light.”']}[this.n];if(talk_)this.line=[t(...talk_),3];
    if(this.n===1){this.est='last';this.dark=1;this.help=0;this.hp=Math.min(this.hp,8);this.tm=0;Snd.whistle(.3);}if(this.n<=0){this.n=0;this.over=1;this.tm=3;layer();Snd.win();}
  },
  skill(i){if(this.over||this.est==='last'||this.est==='final'||!this.sk[i]||this.ch[i]<1)return;this.ch[i]=0;this.show={n:['camel','guuba'][i],t:0};if(i){this.hp=Math.min(100,this.hp+38);this.pop('+38 ❤️',-60,10,'#5fd6a4');Snd.good();return;}this.pop(t('«900 жил ажиллахад амралтын өдөр байсан уу?»','“Any days off in 900 years?”'),0,-240);this.hot=[];this.fake=null;this.est='open';this.cut=2.2;},
  ouch(d,s){d*=this.ease*(1-gearN('def')*.6);this.hp-=d;this.phit=.4;this.shake=12;this.pop(s||'🪢 -'+Math.round(d),this.lane*96,70,'#ff9a90');Snd.hit(.16,.5,0,300);if(this.hp<=0){this.hp=0;this.over=2;this.tm=1.5;layer();Snd.bad();}},
  update(dt){
    for(const k of ['atk','phit','ehit'])this[k]=Math.max(0,this[k]-dt);this.shake=Math.max(0,this.shake-dt*22);this.x+=(this.lane-this.x)*Math.min(1,dt*13);this.pops=this.pops.filter(p=>(p.t+=dt)<1.4);if(this.show&&(this.show.t+=dt)>1.7)this.show=null;if(this.line&&(this.line[1]-=dt)<=0)this.line=null;
    if(!this.over)this.sk.forEach((q,i)=>{if(q){q[1].style.transform=`scaleX(${1-this.ch[i]})`;q[0].classList.toggle('go',this.ch[i]>=1);}});this.bt.classList.toggle('go',this.cut>0||this.est==='pick'||this.est==='last');
    if(this.over){this.tm-=dt;if(this.tm<=0&&this.over<3){const w=this.over===1;this.over=3;w?this.won():this.lost();}return;}
    if(this.est==='last'||this.est==='final')return;this.tm-=dt;
    if(this.cut>0){this.cut-=dt;if(this.cut<=0){this.est='idle';this.tm=.7;this.hot=[];}return;}if(this.tm>0)return;
    const ph=this.n>6?0:this.n>3?1:2;
    if(this.est==='idle'){
      if(ph===1&&this.last!=='fake'){this.last='fake';const k=(Math.random()*3|0)-1,l=[-1,0,1].map(i=>i===k?this.n:this.n+(Math.random()<.5&&this.n>3?-1:1)*(1+(Math.random()*2|0)));this.fake={k,l};this.est='pick';this.tm=this.wd=4.4/this.ease**.5;return;}
      this.last='noose';const two=ph===2||ph===1&&Math.random()<.5;this.hot=[this.lane];if(two)this.hot.push(pick([-1,0,1].filter(i=>i!==this.lane)));this.est='wind';this.tm=this.wd=[1.35,1.15,.98][ph]/this.ease**.5;Snd.whistle(.1);return;
    }
    if(this.est==='wind'){Snd.hit(.12,.35,0,900);if(this.hot.includes(this.lane)){this.ouch(16);this.est='idle';this.tm=1.1;this.hot=[];return;}this.charge(.08);this.pop(t('Зайллаа!','Dodged!'),this.x*96,60,'#7fe0a4');if(ph===2&&!this.again){this.again=1;this.hot=[this.lane];this.tm=this.wd=.95/this.ease**.5;return;}this.again=0;this.est='open';this.cut=[1.6,1.4,1.25][ph]/this.ease**.5;return;}
    if(this.est==='pick'){this.fake=null;this.est='idle';this.tm=.8;this.ouch(12,t('Хэтэрхий удаан!','Too slow!'));}
  },
  won(){S.tal=Math.max(S.tal,15);S.heronTry=0;S.hp=Math.max(60,S.hp);Save.now(1);talk([
    talSay('heron','…Уяанууд суларчээ. Чи намайг цохих гэсэнгүй.','…The knots are loose. You did not try to strike me.'),
    talSay('hero','Би чамайг цохих гэж ирсэн байсан. Замдаа мартчихсан.','I set out to strike you. I forgot along the way.',{mouth:'flat',lid:.2}),
    talSay('heron','…','…'),
    talSay('hero','Гэдэс чинь дуугарлаа.','Your stomach rumbled.',{mouth:'open'}),
    talSay('heron','900 жил юу ч идээгүй. Хэн ч асууж байгаагүй.','I have eaten nothing for 900 years. Nobody ever asked.'),
    talSay('hero','Хоёр загас байна. Хоёр байвал нэг нь чинийх. Дүрэм нь тийм.','I have two fish. If there are two, one is yours. That is the rule.',{mouth:'smile',lid:.3}),
    talSay('heron','…Давстай юу?','…Is it salted?'),
    talSay('hero','…Тийм. Давстай.','…Yes. It is salted.',{mouth:'smile'})],()=>go(Untying));},
  lost(){S.heronTry=(S.heronTry||0)+1;Save.now(1);const s=sheet(t('Уургад орлоо…','Caught in the noose…'));s.append(facePic('sad'),el('p','',t('Юүдэнтэй: «Эхлээд эгнээнээс нь зайл. Дараа нь олс чангарахад огтол. Яарах хэрэггүй.» Найзууд чинь чамайг гал руу аваачлаа. Дараагийн удаа тэр арай удаан байна.','Stranger: “First leave the lane. Then cut when the rope is tight. No need to rush.” Your friends carried you to the fire. He will be a little slower next time.')),btn(t('Дахин','Again'),'go',()=>go(Lassoer)),btn(t('Буцах','Back'),'alt',()=>go(Steppe)));layer(s);},
  draw(){
    const c=cx,T=G.t,Z=Math.min(W/430,H/770),L=-W/2/Z-30;c.fillStyle='#0d0c22';c.fillRect(0,0,W,H);c.save();c.translate(W/2+rnd(-1,1)*this.shake,H*.45+rnd(-1,1)*this.shake);c.scale(Z,Z);nightBack(c,T,L);
    for(const [n,x,y,s,f] of [['camel',-176,86,.42,0],['tsog',178,84,.38,1],['guuba',-128,72,.32,0]]){if(n==='camel')camel(c,x,y,s,{t:T,mic:1,talk:1});else if(n!=='guuba'||S.guuba)drawCat(c,n,x,y,s,{t:T,flip:f,pose:{mouth:'open'}});if(this.est==='last'||this.est==='final')Forms?.halo?.(c,x,y-40,50,'#ffd27a',.8);}
    const won=this.over===1||this.over===3&&this.n===0,dead=this.over===2||this.over===3&&!won,f=this.fake;
    [-1,0,1].forEach(i=>{const hot=this.est==='wind'&&this.hot.includes(i),u=hot?1-this.tm/this.wd:0;disc(c,i*96,196,42,15,hot?(T*10|0)%2?'#7fe9ff':'#3f7fa8':'#57528a',4);if(hot){c.strokeStyle='#d6f8ff';c.lineWidth=5;c.beginPath();c.ellipse(i*96,196-(1-u)*230,34,12+(1-u)*10,0,0,7);c.stroke();line(c,[[i*96,190-(1-u)*230],[70,-150]],-3,'#d6f8ff');}});
    if(f)[-1,0,1].forEach(i=>{const real=i===f.k;c.save();c.globalAlpha=.96;heron(c,i*122-6,60,.62,{t:T+(real?0:i),flip:i>0,n:clamp(f.l[i+1],0,9)});c.restore();text(c,'💡'+f.l[i+1],i*122,-128,24,'#ffe07c');});
    else{c.save();if(won)c.globalAlpha=.95;heron(c,46+(this.ehit>0?Math.sin(T*50)*7:0),96,1.02,{t:T,flip:1,n:this.n});c.restore();}
    if(this.cut>0&&this.est!=='final'){const q=this.hot.find(i=>i!==this.lane)??-this.lane;line(c,[[q*96,190],[20,-20],[58,-150]],-6,(T*12|0)%2?'#fff':'#7fe9ff');}
    if(this.dark){c.fillStyle='rgba(6,5,20,.62)';c.fillRect(L,-600,-2*L,1300);for(let i=0;i<this.help;i++){const a=i/6*6.28+T*.5;Steppe.lost(c,this.x*96+Math.cos(a)*62,120+Math.sin(a)*42,.7,['#ffd27a','#ffb0d0','#ff9a6a','#fff1a8','#a8e08a','#8fe0ff'][i],T,1);}}
    const px=this.x*96,grown=.56+.18*growth();if(this.est==='final')Forms?.halo?.(c,px,130,150,'#fff0b0',1);drawCat(c,'hero',px,200,grown,{t:T,act:dead?'out':this.atk>0?'hit':'fight',pose:dead?{mouth:'sad',lid:1}:{mouth:this.phit>0?'open':'flat',brow:.4,lid:.2}});
    if(this.atk>0&&this.est!=='last'){c.save();c.translate(px+34,122);c.rotate(-2+(1-this.atk/.26)*2.4);sword(c,'star',0,0,1.25);c.restore();}
    if(this.est==='wind')text(c,t('🪢 Гэрэлтсэн эгнээнээс ЗАЙЛ!','🪢 LEAVE the glowing lane!'),0,-262,21,'#9fe8ff');else if(this.est==='open')text(c,t('⭐ ОГТОЛ!','⭐ CUT!'),0,-262,28+Math.sin(T*14)*2,'#b8ff9a');else if(this.est==='pick')text(c,t(`${this.n} гэрэлтэйг нь олоод ОГТОЛ`,`Find the one with ${this.n} lights and CUT`),0,-262,19,'#ffe07c');else if(this.est==='last')text(c,t('🏮 Найзуудынхаа гэрлийг АВ! ','🏮 TAKE your friends’ light! ')+this.help+'/6',0,-262,21,'#ffe07c');
    if(this.show){const q=this.show,u=Math.min(1,q.t*6)*Math.min(1,(1.7-q.t)*6);c.save();c.translate(0,120);c.scale(u,u);q.n==='camel'?camel(c,-20,0,1.1,{t:T,talk:1,mic:1}):drawCat(c,q.n,0,0,1.15,{t:T,pose:guubaDance(T,.2)});c.restore();}
    this.pops.forEach(p=>{c.globalAlpha=clamp((1.4-p.t)*3,0,1);c.font='800 21px system-ui';text(c,p.s,clamp(p.x,L+130,-L-130),p.y-p.t*36,21,p.c);c.globalAlpha=1;});c.restore();
    const bw=Math.min(W,560)/2-22;rr(c,W/2-bw-8,46,bw,24,10,'#17122b',4);if(this.hp>3)rr(c,W/2-bw-5,49,(bw-6)*this.hp/100,18,7,'#5fd6a4',0);text(c,heroName(),W/2-bw/2-8,32,15);text(c,t('Уяа','Knots'),W/2+8+bw/2,32,15);for(let i=0;i<9;i++)disc(c,W/2+18+i*(bw-16)/8.4,58,8,8,i<this.n?'#ffd27a':'#2c2545',3);
    if(this.line)text(c,this.line[0],W/2,96,Math.min(18,W/24),'#fff1d8');
  }
};

// ---------- the nine knots ----------
// Untied by hand, one after another, as slowly as he likes. Nothing here can be bought, hurried or lost.
const untieLines=[
  ['Нэгдүгээр уяа. Донгодой азарган тахиа шууд дуугарав.','The first knot. Dongodoi the rooster crows at once.'],
  ['Хоёр дахь. Загасчин Бааз гараа хоёр тийш дэлгэв. «Ийм том байсан!»','The second. Baaz the fisherman spreads his arms. “It was THIS big!”'],
  ['Гурав дахь. Нэгэн ээж. Дээшээ хөөрөхийн өмнө Ёондонгийн ороолтыг засав.','The third. Somebody’s mother. Before she rises she straightens Yoondon’s scarf.'],
  ['Дөрөв, тав дахь. Хоёр хөгшин. Хөтлөлцөөд, маргалдсаар хөөрлөө.','The fourth and fifth. An old couple. They rise hand in hand, still arguing.'],
  ['Зургаа дахь. Гол руу унасан зулзагыг аварсан хүн.','The sixth. Someone who once pulled a kitten out of a river.'],
  ['Долоо дахь. Юүдэнтэй муурын алдсан нэр. Тэр нэрээ сонсоод, анх удаа юүдэнгээ бүрэн тайлав.','The seventh. The name the stranger had lost. The stranger hears it, and takes the hood all the way off.'],
  ['Хоёр уяа үлдлээ.','Two knots are left.'],
  ['Наймдугаар уяа. Бууз, гурил, дулаан гал тогооны үнэр.','The eighth knot. The smell of dough, steam and a warm kitchen.'],
  ['Есдүгээр уяа.','The ninth knot.']
];
const untieEnd=[
  ['','Бүх гэрэл тэнгэр өөд хөөрлөө. Хоёр нь хором зогсов.','All the lights rise into the sky. Two of them stop for a moment.',4.6],
  ['','Нэгнийх нь гэдэс дуугарлаа.','One of them has a rumbling stomach.',4.6],
  ['Ёондон','…Аяга чинь тавиур дээр байгаа. Дүүрэн.','…Your bowl is on the shelf. It is full.',4.4],
  ['Ёондон','Эмээ. Би гуталтай болсон. Хосоороо.','Grandma. I have my boots now. Both of them.',4.4],
  ['','Нэг гэрэл нөгөөгөө хүлээж байгаад, хамтдаа хөөрөв.','One light waits for the other, and they go up together.',4.8],
  ['Ёондон','Маргааш уулзъя.','See you tomorrow.',4.6],
  ['','Шөнийн талын тэнгэрт анх удаа од түгэв. Дөрөв нь зэрэгцэн гэрэлтэнэ.','For the first time, there are stars above the Night Steppe. Four of them shine side by side.',5.4]
];
const Untying={hud:false,
  enter(){this.n=0;this.k=0;this.u=9;this.T=0;this.i=-1;this.end=0;this.up=[];this.b=btn('🪢 '+t('Уяаг тайлах','Untie the knot'),'',()=>this.untie());this.kd=e=>{if(e.repeat)return;if(e.key===' '||e.key==='Enter'){e.preventDefault?.();this.i<0?this.untie():this.next();}};addEventListener('keydown',this.kd);this.show();},
  exit(){removeEventListener('keydown',this.kd);},
  show(){const p=el('div','pad');p.append(this.b);layer(p);},
  ready(){return this.i<0?this.u>=(this.n?2.6:0):this.u>=untieEnd[this.i][3];},
  untie(){if(this.i>=0||this.n>8||!this.ready())return;const two=this.n===3?2:1;for(let j=0;j<two;j++)this.up.push({i:this.n+j,t:-j*.5});this.n+=two;this.k++;this.u=0;Snd.tone([392,440,494,523,587,659,698,784,880][this.n-1],2.2,'sine',.14);if(this.n>=9){layer();onTap=()=>{this.next();return true;};}},
  next(){if(this.end||this.i<0&&this.n<9||!this.ready())return;this.i++;this.u=0;const i=this.i;if(i===1)Snd.tone(120,.5,'triangle',.08,0,-30);if(i===4)for(const [k,f] of [523,659,784].entries())Snd.tone(f,3,'sine',.07,k*.4);if(i>=untieEnd.length){this.i=untieEnd.length-1;this.end=1;S.tal=Math.max(S.tal,16);gain({food:100,en:100,hp:100});Save.now(1);setTimeout(()=>scene===this&&go(Steppe),900);}},
  update(dt){this.u+=dt;this.T+=dt;this.up.forEach(q=>q.t+=dt);this.b.classList.toggle('go',this.ready());},
  draw(){
    const c=cx,T=G.t,Z=Math.min(W/420,H/760),L=-W/2/Z-20,i=this.i,stars=i>=6?clamp(this.u/3,0,1):0;c.fillStyle='#0b0a20';c.fillRect(0,0,W,H);c.save();c.translate(W/2,H*.5);c.scale(Z,Z);nightBack(c,T,L,i>3?'#1a2050':'#0b0a20',i>3?'#6a4a80':'#2f2a58');
    if(stars){c.globalAlpha=stars;for(let k=0;k<70;k++){const x=L+((k*97)%(-2*L)),y=-370+(k*53)%330;disc(c,x,y,1.4+k%3*.6+Math.sin(T*2+k)*.5,1.4+k%3*.6,'#fff',0);}[[-66,-250],[-20,-268],[26,-256],[70,-274]].forEach(([x,y],k)=>{Forms?.halo?.(c,x,y,34,'#ffe6a0',1);disc(c,x,y,5+Math.sin(T*2+k),5+Math.sin(T*2+k),'#fffbe8',0);});c.globalAlpha=1;}
    if(S.guuba)drawCat(c,'guuba',-168,150,.42,{t:T,act:'sit',pose:{mouth:'smile',lid:.2}});heron(c,74,178,1.04,{t:T,flip:1,n:9-this.n});drawCat(c,'hero',-74,196,.7,{t:T,act:'sit',pose:{mouth:i>=5?'smile':i>=0?'sad':'flat',lid:i>=5?.3:.15}});
    const two=q=>q.i>6;for(const q of this.up){if(q.t<0)continue;const hold=two(q)&&(i<4),u=hold?Math.min(q.t/2.6,1)*.55:two(q)?.55+clamp((i===4?this.u:9)/4,0,1)*.6:q.t/3.4;if(u>1.12)continue;const w=q.i===8?-84:-146,x=two(q)?lerp(60+(q.i-4)*10,w,Math.min(1,u*1.8)):60+(q.i-4)*14+Math.sin(q.t*2+q.i)*24*u,y=100-u*(two(q)?340:470)+(hold?Math.sin(T*2+q.i)*6:0),rum=i===1&&q.i===8?Math.sin(T*34)*2.4:0;Steppe.lost(c,x+rum,y,two(q)?1.15:.8,two(q)?q.i===7?'#ffb98a':'#ffe07c':['#ffd27a','#8fe0ff','#ffb0d0','#c9b8ff','#c9b8ff','#a8e0c0','#b8d8ff'][q.i],T,1);}
    c.restore();const l=i>=0?untieEnd[i]:this.k?['',...untieLines[this.k-1]]:['','Уургач бүсээ сарвуун дээр чинь тавив. Уяанууд нь чанга, хүйтэн.','The Lassoer lays the sash across your paws. The knots are tight and cold.'];
    c.globalAlpha=clamp(this.u/.8,0,1);const mw=Math.min(W-44,560);c.font='800 19px system-ui';const rows=[''];for(const w of t(l[1],l[2]).split(' ')){const q=rows[rows.length-1]+(rows[rows.length-1]?' ':'')+w;if(c.measureText(q).width>mw*.94&&rows[rows.length-1])rows.push(w);else rows[rows.length-1]=q;}const y=H*(i<0?.74:.8);if(l[0])text(c,t(l[0],'Yoondon'),W/2,y-30,15,'#ffc93c');rows.forEach((r,k)=>text(c,r,W/2,y+k*26,19,'#fff6e6'));c.globalAlpha=1;
    if(this.ready()&&!this.end&&(i>=0||this.n>8)){c.globalAlpha=.5+Math.sin(T*3)*.3;text(c,'▼',W/2,H-34,18,'#fff');c.globalAlpha=1;}
  }
};

// ---------- home ----------
const thawLines=[
  ['','Гутлын хотод цас хайлж байна.','In Boot Town, the snow is melting.',4],
  ['','Гутал бүрийн үзүүрээс ус дусална. Хүүхдүүд шалбаагаар харайж байна.','Water drips from the toe of every boot. Children are jumping in the puddles.',4.4],
  ['','Ёондон мухлагийн лангууны ард зогсоно. Хормогч нь жаахан том.','Yoondon stands behind the shop counter. The apron is a little too big.',4.4],
  ['','Тавиур дээр хоёр аяга. Хоёулаа дүүрэн.','There are two bowls on the shelf. Both are full.',4.2],
  ['','Буланд хэн нэгэн харж байна. Жижигхэн. Гуталгүй.','Someone is watching from the corner. Someone small, with no boots.',4.6],
  ['Зулзага','Би зүгээр л хажуугаар өнгөрч явна.','I am only passing by.',3.8],
  ['Гуталт муур','Гэдэс чинь өөр юм хэлээд байна шүү дээ.','Your stomach says otherwise.',4.4],
  ['Гуталт муур','…Чи хулгана барьж чадах уу?','…Can you catch a mouse?',5]
];
const Thaw={hud:false,
  enter(){this.i=-1;this.u=0;this.end=0;layer();onTap=()=>{this.next();return true;};this.kd=e=>{if(!e.repeat&&(e.key===' '||e.key==='Enter'))this.next();};addEventListener('keydown',this.kd);this.i=0;},
  exit(){removeEventListener('keydown',this.kd);},
  ready(){return this.u>=thawLines[this.i][3];},
  next(){if(this.end||!this.ready())return;if(this.i<thawLines.length-1){this.i++;this.u=0;Snd.tone([392,440,494,523,587,659,784,880][this.i],1.4,'sine',.08);return;}this.finish();},
  finish(){
    this.end=.01;const first=S.tal<TAL_END;S.tal=TAL_END;S.thaw=1;S.inTal=0;S.px=TAL_GATE[0];S.py=TAL_GATE[1]+80;World.p=null;if(first)gain({fish:30,food:100,en:100,hp:100});S.warm=100;Save.now(1);Snd.win();
    setTimeout(()=>{if(scene!==this)return;const s=el('div','sheet farewell');s.append(el('h2','',t('ТӨГСӨВ','THE END')),el('p','lead',t('Хулгайч муураас Гуталт муур','From Thief Cat to Cat in Boots')),el('p','lead',t(`${D()} өдөр · 6 ертөнц\nХар чамд ${S.hgave} загас өгсөн.\nЧи түүнд ${S.hfed} удаа хоол өгсөн.\n\nЭмээд. Харад. Дараагийн жижигхэн мууранд.`,`${D()} days · 6 worlds\nHar gave you ${S.hgave} fish.\nYou fed him ${S.hfed} ${S.hfed===1?'time':'times'}.\n\nFor Grandma. For Har. For the next little cat.`)),btn(t('Хаврын хотоор алхах','Walk through the spring town'),'go',()=>{go(World);toast('🌱 '+t('Хавар ирлээ','Spring has come'));}));layer(s);},2600);
  },
  update(dt){this.u+=dt;if(this.end)this.end+=dt;},
  draw(){
    const c=cx,T=G.t,i=this.i,Z=Math.min(W/420,H/760),L=-W/2/Z-20;c.fillStyle='#bfe6f2';c.fillRect(0,0,W,H);c.save();c.translate(W/2,H*.5);c.scale(Z,Z);
    const g=c.createLinearGradient(0,-400,0,260);g.addColorStop(0,'#8fd0f0');g.addColorStop(1,'#ffe9c4');c.fillStyle=g;c.fillRect(L,-560,-2*L,1200);Forms?.halo?.(c,120,-250,150,'#fff0b0',1);disc(c,120,-250,34,34,'#ffe07c',0);
    if(i<2){
      blob(c,`M${L} 40 Q-60 10 ${-L} 34 L${-L} 700 L${L} 700Z`,'#8fc06a',0);blob(c,`M${L} 40 Q-120 60 -30 44 Q30 80 ${-L} 34 L${-L} 20 Q-20 4 ${L} 28Z`,'#f4fbff',0);const b=['stall','love','gangM'].map(id=>BLD.find(b=>b.id===id)).filter(Boolean);b.forEach((q,k)=>{const im=World.house(q),s=170/Math.max(im.width,im.height),x=[-130,10,140][k];c.drawImage(im,x-im.width*s/2,96-im.height*s+k%2*10,im.width*s,im.height*s);for(let n=0;n<3;n++){const u=(T*.8+n/3+k*.2)%1;disc(c,x-30+n*30,40+u*70,2.6,4.2,'#bfeaff',1.5);}});
      for(const [x,y,w] of [[-120,170,64],[70,150,80],[150,210,50]]){disc(c,x,y,w,w*.3,'#a8dcf0',4);const u=(T*.7+x*.01)%1;c.globalAlpha=1-u;c.strokeStyle='#fff';c.lineWidth=3;c.beginPath();c.ellipse(x,y,w*u,w*.3*u,0,0,7);c.stroke();c.globalAlpha=1;}if(i===1)for(const [n,x,k] of [['kid1',-116,0],['zul',74,1.4]])drawCat(c,n,x,176-Math.abs(Math.sin(T*3.4+k))*34,.42,{t:T,pose:{ly:-90,ry:-90,mouth:'open'}});
    }else{
      const w=c.createLinearGradient(0,-300,0,200);w.addColorStop(0,'#a8653f');w.addColorStop(1,'#c98a55');c.fillStyle=w;c.fillRect(L,-560,-2*L,1200);for(let k=0;k<8;k++)line(c,[[L,-300+k*62],[-L,-300+k*62]],-2,'#8a5030');rr(c,60,-230,112,120,8,'#bfe6f2',7);disc(c,116,-150,30,12,'#8fc06a',0);line(c,[[116,-230],[116,-110]],5,'#7a4a34');rr(c,-176,-128,170,13,4,'#7a4a34',4);for(const x of [-134,-52]){blob(c,`M${x-24} -152 L${x+24} -152 Q${x+18} -130 ${x} -130 Q${x-18} -130 ${x-24} -152Z`,x<-90?'#7fb4d8':'#e8a0aa',4);for(let k=0;k<3;k++)bz(c,x-12+k*12,-152,.42);const u=(T*.4)%1;c.globalAlpha=.5*(1-u);disc(c,x,-172-u*34,6+u*9,5+u*7,'#fff',0);c.globalAlpha=1;}
      Forms?.halo?.(c,116,-150,230,'#fff0c0',.5);const kid=i>3;drawCat(c,'hero',-60,96,.86,{t:T,flip:0,pose:{mouth:i>5?'smile':'flat',look:kid?.9:0,lid:i>5?.2:.1}});for(let k=0;k<2;k++)mouse(c,48+k*44,66,.8,{t:T+k,k,hat:1});
      rr(c,L,64,-2*L,190,6,'#a5683c',6);rr(c,L,58,-2*L,22,6,'#d99a4e',5);for(let k=0;k<4;k++)bz(c,-160+k*34,54,.8);firstBoot(c,L*.0-6,58,.0001,T,false);if(kid){const q=clamp((i===4?this.u:9)/1.4,0,1);drawCat(c,'zul',148+(1-q)*70,238,.62,{t:T,flip:1,act:i>5?'sit':undefined,pose:{mouth:i===5?'smirk':i>6?'open':'flat',look:.8}});}
    }
    c.restore();const l=thawLines[i];if(!this.end){const y=H*.84,mw=Math.min(W-44,560);c.font='800 19px system-ui';const rows=[''];for(const w of t(l[1],l[2]).split(' ')){const q=rows[rows.length-1]+(rows[rows.length-1]?' ':'')+w;if(c.measureText(q).width>mw*.9&&rows[rows.length-1])rows.push(w);else rows[rows.length-1]=q;}c.globalAlpha=clamp(this.u/.7,0,1);rr(c,W/2-mw/2-6,y-46,mw+12,rows.length*27+48,16,'#241a3acc',0);if(l[0])text(c,t(l[0],{'Зулзага':'Kitten','Гуталт муур':'The Booted Cat'}[l[0]]),W/2,y-26,15,'#ffc93c');rows.forEach((r,k)=>text(c,r,W/2,y+k*27,19,'#fff6e6'));if(this.ready())text(c,'▼',W/2,H-24,16,'#fff');c.globalAlpha=1;}
    else{c.fillStyle=`rgba(20,14,36,${clamp((this.end-.4)/2,0,1)})`;c.fillRect(0,0,W,H);}
  }
};
// Spring in Boot Town: puddles, grass and flowers where the snow has gone. Drawn just over the ground.
const springSpots=[];{let n=4211;const r=()=>((n=n*16807%2147483647)/2147483647);for(let i=0;i<420;i++)springSpots.push([X0+r()*(X1-X0),Y0+r()*(Y1-Y0),r()*3|0,r()]);}
function springGround(c,T,vis){if(!S.thaw)return;for(const [x,y,k,r] of springSpots){if(!vis(x,y,90,60)||BLD.some(b=>Math.abs(b.x-x)<b.w*.56&&y<b.y+26&&y>b.y-b.h*.7))continue;if(k===0){disc(c,x,y,34+r*30,11+r*9,'#9fd4ea',3);disc(c,x-6,y-2,16+r*12,4,'#e6fbff',0);}else{disc(c,x,y,40+r*26,14+r*8,'#8fc06acc',0);for(let i=0;i<5;i++){const X=x-26+i*13,b=Math.sin(T*1.6+x+i)*2;line(c,[[X,y+3],[X+b,y-10-i%2*5]],-3,'#5f9f4a');if(k===2&&i%2===0)disc(c,X+b,y-13-i%2*5,4.6,4.6,['#ffc93c','#ff9ab8','#fff'][i/2],2);}}}}
// The kitten who stayed: by the shop door in spring.
const ZUL=(()=>{const b=BLD.find(b=>b.id==='stall');return [b.x+b.w*.5+34,b.y+44];})();
function meetZul(){talk([pick([
  talSay('zul','Би өнөөдөр хулгана барьсан. Тэр надад бууз өгсөн.','I caught a mouse today. It gave me a bun.'),
  talSay('zul','Гутал чинь яагаад дуугардаг юм бэ?','Why do your boots make that sound?'),
  talSay('zul','Би өлсөөгүй. …Жаахан.','I am not hungry. …A little.')]),
  talSay('hero','Нэг бууз ав. Тэгээд нэгийг нь хуваалц.','Take a bun. Then share one.',{mouth:'smile',lid:.2})]);}
