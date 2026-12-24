// The Tusk Lord. Three floes to stand on; he breaks them. What he throws in gold can be thrown back, and three of those knock him open.
const TUSK_LANES=[-128,0,128];
const Tusk={hud:false,
  enter(){
    const power=(6+S.claw*2)*(1+gearN('atk')),ease=1-Math.min(.4,(S.tuskTry||0)*.1);
    Object.assign(this,{power,emax:Math.round((power*36+210)*ease),mhp:100,hp:clamp(58+S.hp*.42,50,100),lane:1,x:0,est:'idle',kind:'',tm:2.6,wd:1,br:[0,0,0],red:[],shot:null,left:0,back:0,stun:0,atk:0,cdA:0,cdM:0,ch:[0,.35,0],shake:0,ehit:0,phit:0,rage:false,saved:false,over:0,pops:[],show:null,taught:0,slow:0});
    this.ehp=this.emax;Card.show(t('4/6 ертөнцийн эзэн','Boss of world 4 of 6'),t('СОЁОТ НОЁН','THE TUSK LORD'),t('Юу ч буцааж өгөөгүй нэгэн','He never gave anything back'));this.ui();
    onTap=x=>{x<W*.33?this.step(-1):x>W*.67?this.step(1):this.hit();return true;};
    this.kd=e=>{if(e.repeat)return;const q=e.key.toLowerCase();if(q==='a'||q==='arrowleft')this.step(-1);if(q==='d'||q==='arrowright')this.step(1);if(q===' '||q==='w'||q==='arrowup'||q==='enter'){e.preventDefault();this.hit();}if(q>='1'&&q<='3')this.skill(q-1);};addEventListener('keydown',this.kd);
  },
  exit(){removeEventListener('keydown',this.kd);},
  ui(){
    const p=el('div','pad'),r=el('div','row'),k=el('div','row'),mk=(l,c,f)=>{const b=el('button','btn big '+c,l);b.onpointerdown=e=>{e.preventDefault();Snd.unlock();f();};b.onclick=e=>{if(!e.detail)f();};return b;};this.sk=[];
    [['camel',t('🎙️ Подкаст','🎙️ Podcast')],['guuba',t('🕺 Эмчлэх бүжиг','🕺 Heal dance')],['har',t('🐟 Харын тус','🐟 Har helps')]].forEach(([n,l],i)=>{if(!S[n])return;const b=mk(l,'skill alt',()=>this.skill(i)),m=el('i');b.classList.remove('big');b.append(m);this.sk[i]=[b,m];k.append(b);});
    const L=mk('◀','alt',()=>this.step(-1)),R=mk('▶','alt',()=>this.step(1));L.setAttribute('aria-label',t('Зүүн','Left'));R.setAttribute('aria-label',t('Баруун','Right'));this.bt=mk(t('Буцаах!','Return!'),'',()=>this.hit());this.bt.style.flex='1.7';r.append(L,this.bt,R);p.append(k,r);layer(p);
  },
  pop(s,x,y,c){this.pops.push({s,x,y,c,t:0});},
  step(d){
    if(this.over||this.cdM>0)return;let n=this.lane+d;if(this.br[n]>0)n+=d;if(n<0||n>2||this.br[n]>0){Snd.tone(220,.07,'square',.06);return;}
    this.lane=n;this.cdM=.13;Snd.hit(.06,.12,0,2400);
  },
  hit(){
    if(this.over||this.cdA>0)return;this.atk=.24;this.cdA=.27;
    if(this.stun>0)return this.hurt(Math.round(this.power*rnd(.92,1.1)));
    const q=this.shot;if(q&&q.lane===this.lane&&q.u>.62&&q.u<1.04&&!q.home){
      if(!q.gold){this.pop(t('Хэт хүнд!','Too heavy!'),this.x,60,'#ffb0a0');return;}
      q.home=1;q.u=0;Snd.tone(760,.2,'triangle',.2,0,500);this.pop(q.u0>.86?t('⭐ ЯГ ЦАГТАА!','⭐ PERFECT!'):t('БУЦААЛАА!','RETURNED!'),this.x,40,'#ffc93c');this.charge(.16);return;
    }
    this.cdA=.42;Snd.tone(280,.06,'square',.06);
  },
  charge(n){this.ch=this.ch.map(c=>Math.min(1,c+n));},
  hurt(d){
    this.ehp-=d;this.ehit=.16;this.shake=7;this.pop('💥'+d,rnd(-40,40),-190,'#ffc93c');Snd.hit(.09,.4,0,500);this.charge(.025);
    if(!this.rage&&this.ehp<this.emax*.45){this.rage=true;this.stun=0;this.est='idle';this.kind='';this.shot=null;this.left=0;this.tm=1.9;this.shake=20;this.br[(this.lane+1)%3]=7;Snd.hit(.7,.5,0,150);this.pop(t('МӨС ЦӨМӨРЛӨӨ!','THE FLOOR BREAKS!'),0,-250,'#cfeaff');}
    if(this.ehp<=0){this.ehp=0;this.over=1;this.tm=2.6;layer();Snd.win();}
  },
  skill(i){
    if(this.over||!this.sk[i]||this.ch[i]<1)return;this.ch[i]=0;this.show={n:['camel','guuba','har'][i],t:0};
    if(i===1){this.hp=Math.min(this.mhp,this.hp+38);this.slow=5;this.pop('+38 ❤️',this.x,30,'#5fd6a4');Snd.good();return;}
    this.shot=null;this.left=0;this.red=[];this.est='idle';this.kind='';this.tm=.8;if(i){this.shake=14;this.stun=1;this.hurt(Math.round(this.power*3));}else{this.stun=2.4;this.pop(t('«Соёогоо хэрхэн угаадаг вэ?»','“So how do you brush those tusks?”'),0,-250,'#fff');}
  },
  ouch(d,m){
    d*=(this.rage?1.12:1)*(1-gearN('def'))*(S.mail>1?.82:1);this.hp-=d;this.phit=.2;this.shake=10;this.pop('-'+Math.round(d)+(m||''),this.x,40,'#ff5b5b');Snd.hit(.14,.5,0,300);
    if(this.hp<24&&S.har&&!S.gone&&!this.saved){this.saved=true;this.hp=Math.max(0,this.hp)+30;this.stun=Math.max(this.stun,1.2);this.pop('🐟 «БАРЬ!»',0,-262,'#ffc93c');this.pop('+30 ❤️',this.x,10,'#5fd6a4');Snd.good();}
    if(this.hp<=0){this.hp=0;this.over=2;this.tm=1.5;this.shot=null;layer();Snd.bad();}
  },
  next(){
    const k=this.kind=this.taught<2?'throw':this.taught===2?'slam':this.taught===4?'roar':pick(['throw','throw','throw','slam','roar']);this.taught++;const F=this.rage?.82:1,ok=[0,1,2].filter(i=>this.br[i]<=0);
    this.est='wind';this.wd=this.tm={throw:.85,slam:1.1,roar:1.25}[k]*F;this.red=[];Snd.tone({throw:500,slam:170,roar:110}[k],.16,'square',.08);
    if(k==='throw')this.left=this.rage?1+(Math.random()*2|0):this.taught>4&&Math.random()<.4?1:0;
    if(k==='slam')this.red=[this.lane,...(this.rage&&ok.length>2?[ok.filter(i=>i!==this.lane)[Math.random()*(ok.length-1)|0]]:[])].slice(0,Math.max(1,ok.length-1));
    if(k==='roar'){const safe=pick(ok.filter(i=>i!==this.lane).length?ok.filter(i=>i!==this.lane):ok);this.red=[0,1,2].filter(i=>i!==safe);}
  },
  fling(){const gold=this.taught<3||Math.random()<.72;this.shot={lane:this.lane,u:0,gold,e:gold?pick(['🔔','🧸','🎻','👢','🗝️']):'⚓',spd:(this.rage?1.32:1.12)};this.est='fly';Snd.tone(620,.3,'sine',.12,0,-300);},
  update(dt){
    for(const k of ['atk','cdA','cdM','stun','slow','ehit','phit'])this[k]=Math.max(0,this[k]-dt);this.shake=Math.max(0,this.shake-dt*22);this.pops=this.pops.filter(p=>(p.t+=dt)<1.2);if(this.show&&(this.show.t+=dt)>1.7)this.show=null;
    this.x+=(TUSK_LANES[this.lane]-this.x)*Math.min(1,dt*17);this.br=this.br.map(n=>Math.max(0,n-dt));
    if(!this.over){this.sk.forEach((q,i)=>{if(q){q[1].style.transform=`scaleX(${1-this.ch[i]})`;q[0].classList.toggle('go',this.ch[i]>=1);}});const l=this.stun>0?t('Самардах!','Scratch!'):t('Буцаах!','Return!');if(this.bt.textContent!==l)this.bt.textContent=l;}
    const v=dt*(this.slow>0?.62:1);this.tm-=v;
    if(this.over){if(this.tm<=0&&this.over<3){const won=this.over===1;this.over=3;won?this.won():this.lost();}return;}
    const q=this.shot;if(q){
      q.u+=v*(q.home?2.4:q.spd);q.u0=q.u;
      if(q.home&&q.u>=1){this.shot=null;this.back++;this.hurt(Math.round(this.power*2.2));if(this.over)return;if(this.back>=3&&this.stun<=0){this.back=0;this.stun=this.rage?2.3:2.7;this.left=0;this.est='idle';this.tm=.9;this.pop(t('😵 УНАЛАА! САМАРД!','😵 HE IS DOWN! SCRATCH!'),0,-255,'#b8ff9a');Snd.good();return;}}
      else if(!q.home&&q.u>=1.06){this.shot=null;if(q.lane===this.lane)this.ouch(q.gold?11:14);else this.pop('💦',TUSK_LANES[q.lane],120);}
      if(this.shot)return;if(this.stun<=0&&this.est==='fly'){if(this.left-->0){this.est='wind';this.kind='throw';this.wd=this.tm=.42;}else{this.est='rest';this.tm=this.rage?.55:.85;}}return;
    }
    if(this.stun>0||this.tm>0)return;
    if(this.est==='idle'||this.est==='rest'){this.est='idle';return this.next();}
    if(this.est==='wind'){
      if(this.kind==='throw')return this.fling();
      const hit=this.red.includes(this.lane);this.shake=16;Snd.hit(this.kind==='slam'?.4:.25,.5,0,this.kind==='slam'?160:700);
      if(this.kind==='slam')for(const i of this.red)this.br[i]=this.rage?6:4.6;
      if(hit)this.ouch(this.kind==='slam'?14:11,this.kind==='slam'?' 💦':' 🥶');else{this.pop(t('Зайллаа!','Dodged!'),this.x,30,'#5fd6a4');this.charge(.12);}
      if(this.over)return;if(this.br[this.lane]>0){const n=[0,1,2].filter(i=>this.br[i]<=0).sort((a,b)=>Math.abs(a-this.lane)-Math.abs(b-this.lane))[0];if(n!==undefined)this.lane=n;}
      this.est='hit';this.tm=.4;return;
    }
    this.red=[];this.est='rest';this.tm=this.rage?.6:.95;
  },
  won(){S.sea=Math.max(S.sea,24);Save.now(1);go(Sea);Sea.sinking();},
  lost(){
    S.tuskTry=(S.tuskTry||0)+1;Save.now(1);const s=sheet(t('Хүйтэн ус…','Cold water…'));
    s.append(facePic('sad'),el('p','',t('Хав: «Алтан гэрэлтэйг нь буцааж шид. Зангууг нь биш!» Дараагийн удаа тэр арай ядруу байна.','Seal: “Throw back the ones that glow gold. Not the anchor!” He will be a little more tired next time.')),lifeLost(s),btn(t('Дахин','Again'),'go',()=>go(Tusk)),btn(t('Далай руу буцах','Back to the sea'),'alt',()=>go(Sea)));layer(s);
  },
  draw(){
    const c=cx,T=G.t,Z=Math.min(W/420,H/760),g=c.createLinearGradient(0,0,0,H*.5);g.addColorStop(0,'#101d4e');g.addColorStop(1,this.rage?'#8a4f86':'#3f86b8');c.fillStyle=g;c.fillRect(0,0,W,H);
    c.save();c.translate(W/2+rnd(-1,1)*this.shake,H*.46+rnd(-1,1)*this.shake);c.scale(Z,Z);const L=-W/2/Z-30,w0=-2*L;
    for(let i=0;i<4;i++){c.save();c.globalAlpha=.22;c.globalCompositeOperation='lighter';c.fillStyle=['#4affb5','#6ab8ff','#ff8adf','#8affe0'][i];c.beginPath();for(let x=L;x<=-L;x+=40)c.lineTo(x,-300+i*26+Math.sin(x*.012+T*.6+i)*24);for(let x=-L;x>=L;x-=40)c.lineTo(x,-262+i*26+Math.sin(x*.012+T*.6+i)*24);c.fill();c.restore();}
    for(const [k,x,s] of [['berg',-190,1.25],['berg',196,1.35],['cave',0,1.5]]){c.save();c.globalAlpha=.8;Floats.draw(c,k,x,-66,s);c.restore();}
    c.fillStyle='#1f5f8f';c.fillRect(L,-76,w0,H/Z+200);for(let i=0;i<16;i++){c.strokeStyle='#5fa3cc66';c.lineWidth=3;c.beginPath();const y=-50+i*26,x=L+(i*97)%w0;c.moveTo(x,y);c.quadraticCurveTo(x+30,y-6+Math.sin(T*2+i)*3,x+62,y);c.stroke();}
    blob(c,`M-168 -34 Q-150 -72 0 -76 Q150 -72 168 -34 Q120 -8 0 -6 Q-120 -8 -168 -34Z`,'#dff3fc',5);
    const fall=this.over===1||this.over===3&&this.ehp<=0,dead=this.over===2||this.over===3&&!fall,w=this.est==='wind'&&this.stun<=0?clamp(1-this.tm/this.wd,0,1):0,mode=fall?'sink':this.stun>0?'stun':this.est==='wind'?'wind':this.est==='hit'?'hit':'idle';
    drawCat(c,'har',-172,20,.38,{t:T,pose:{mouth:'angry',lid:.3}});if(S.guuba)drawCat(c,'guuba',-134,8,.34,{t:T,pose:{mouth:'open'}});seal(c,168,20,.52,{t:T,flip:1,talk:w>0});
    c.save();if(fall){c.beginPath();c.rect(L,-400,w0,372);c.clip();c.translate(0,Math.min(110,(2.6-Math.max(0,this.tm))*46));}tusk(c,this.ehit>0?6:0,-26,1.04,{t:T,mode,kind:this.kind,w,sad:fall||this.stun>0});c.restore();
    TUSK_LANES.forEach((x,i)=>{
      const b=this.br[i]>0,y=168+Math.sin(T*1.6+i*2)*3;disc(c,x,y+9,62,25,'#12406a',0);if(b){for(let k=0;k<4;k++)blob(c,`M${x-46+k*24} ${y+Math.sin(T*2+k)*5} l14 -9 l10 8 l-9 9Z`,'#bfe6f6',3);if(this.br[i]<1.2)text(c,'❄️',x,y-4,26);return;}
      const red=this.red.includes(i)&&(this.est==='wind'||this.est==='hit');disc(c,x,y,60,24,red?(w*8|0)%2?'#ff9a8a':'#ff6d63':'#e9f7fd',5);if(!red)disc(c,x-12,y-6,30,9,'#ffffff',0);else text(c,'!',x,y-2,30);if(this.kind==='roar'&&this.red.length&&!red)text(c,'✓',x,y-2,28,'#7fe0a4');
    });
    if(this.est==='hit'&&this.kind==='roar')for(const i of this.red){c.save();c.globalAlpha=.6;blob(c,`M-10 -120 L10 -120 L${TUSK_LANES[i]+58} 190 L${TUSK_LANES[i]-58} 190Z`,'#cfeeff',0);c.restore();}
    const px=this.x,a=this.atk>0;drawCat(c,'hero',px,172+(this.lane!=null?Math.sin(T*1.6+this.lane*2)*3:0),.5+.24*growth(),{act:dead?'out':this.cdM>0?'duck':a?'hit':'fight',t:T,m:0,amt:0,boss:isBoss(),pose:dead?{mouth:'sad',lid:1}:a?{mouth:'angry',brow:.6,lid:.3}:{look:0,brow:.45,lid:.28,mouth:this.phit>0?'open':'flat'}});
    if(a&&swordOn()){c.save();c.translate(px+30,104);c.rotate(-2+(1-this.atk/.24)*2.1);sword(c,swordOn(),0,0,1);c.restore();}
    const q=this.shot;if(q){
      const u=clamp(q.u,0,1.05),X=TUSK_LANES[q.lane],x=q.home?X*(1-u):X*u,y=q.home?104-u*190:-96+u*206-Math.sin(u*3.14)*54,r=(q.home?1.2-u*.5:.55+u*.75)*30,on=!q.home&&q.u>.62;disc(c,X,166,40*u,14*u,'#17122b55',0);
      if(q.gold){const h=c.createRadialGradient(x,y,2,x,y,r*2.1);h.addColorStop(0,'#ffe07ccc');h.addColorStop(1,'#ffe07c00');c.fillStyle=h;c.fillRect(x-r*2.1,y-r*2.1,r*4.2,r*4.2);}
      c.save();c.translate(x,y);c.rotate(T*7);text(c,q.e,0,0,r*1.5);c.restore();if(!q.home&&q.lane===this.lane){c.strokeStyle=q.gold?on?'#b8ff9a':'#ffc93c':'#ff6d63';c.lineWidth=6;c.beginPath();c.arc(X,104,34+Math.max(0,1-q.u)*70,0,7);c.stroke();text(c,q.gold?on?t('ОДОО!','NOW!'):'':t('ЗАЙЛ!','MOVE!'),X,26,24,q.gold?'#b8ff9a':'#ffb0a0');}
    }
    if(w&&this.kind!=='throw')text(c,this.kind==='slam'?t('🔨 Улаанаас зайл!','🔨 Off the red!'):t('🌬️ Ногоон ✓ дээр зогс!','🌬️ Stand on the ✓!'),0,-252,22,'#ffe07c');if(this.stun>0&&!this.over){for(let i=0;i<4;i++)text(c,'⭐',Math.cos(T*5+i*1.57)*60,-240+Math.sin(T*5+i*1.57)*13,20,'#fff',null);text(c,t('САМАРД!','SCRATCH!'),0,-6,26,'#b8ff9a');}
    if(!this.over)for(let i=0;i<3;i++)disc(c,-24+i*24,214,8,8,i<this.back?'#ffc93c':'#17122b88',3);
    if(this.show){const q=this.show,u=Math.min(1,q.t*6)*Math.min(1,(1.7-q.t)*6);c.save();c.translate(0,120);c.scale(u,u);q.n==='camel'?camel(c,-20,0,1.1,{t:T,talk:1,mic:1}):drawCat(c,q.n,0,0,1.15,{t:T,pose:q.n==='har'?harDance(T%2):guubaDance(T,.2)});c.restore();}
    this.pops.forEach(p=>{c.globalAlpha=clamp((1.2-p.t)*3,0,1);text(c,p.s,clamp(p.x,L+120,-L-120),p.y-p.t*40,24,p.c);c.globalAlpha=1;});c.restore();
    const bw=Math.min(W,560)/2-22,x0=W/2-bw-8,y=24,hb=(x,v,m,col,l)=>{rr(c,x,y+22,bw,24,10,'#17122b',4);const k=clamp(v/m,0,1);if(k>.03)rr(c,x+3,y+25,(bw-6)*k,18,7,col,0);text(c,l,x+bw/2,y+8,15);};hb(x0,this.hp,this.mhp,'#5fd6a4',heroName());hb(W/2+8,this.ehp,this.emax,'#ff5b5b',t('Соёот ноён','Tusk Lord'));
  }
};
