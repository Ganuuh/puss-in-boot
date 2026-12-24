// Арван гурав дахь цаг, the Thirteenth Hour: a giant of night sand with a clock in his chest. Painted first, then the solid figure, then the fight.
// o.mode: idle, wind, hit, rec, rewind or calm. o.kind: slam, steal or freeze. o.w: how far the wind-up has come (0-1). o.open: the shutters over his clock are open.
function hourFists(o){
  const t=o.t||0,m=o.mode||'idle',w=Math.min(1,(o.w||0)*1.6),mix=(a,b)=>a.map((v,i)=>v+(b[i]-v)*w),L=[-74,-66+Math.sin(t*2)*4],R=[76,-68-Math.sin(t*2)*4];
  if(m==='calm')return [[-46,-38],[46,-38]];
  if(m==='rec')return [[-80,-14],[72,-22]];
  if(m==='rewind')return [[-86*Math.cos(t*9),-110-70*Math.sin(t*9)],[86*Math.cos(t*9),-110+70*Math.sin(t*9)]];
  if(o.kind==='slam')return m==='hit'?[[-132,-12],[70,-60]]:[mix(L,[-58,-248]),R];
  if(o.kind==='steal')return m==='hit'?[[-134,-86],R]:[mix(L,[-104,-134]),R];
  if(o.kind==='freeze')return m==='hit'?[[-124,-104],[60,-170]]:[mix(L,[-78,-176]),mix(R,[66,-214])];
  return [L,R];
}
function hour13(c,x,y,s,o={}){
  const t=o.t||0,b=Math.sin(t*1.6)*3,[L,R]=hourFists(o),calm=o.mode==='calm';
  c.save();c.translate(x,y);c.scale(s*(o.flip?-1:1),s);disc(c,0,0,96,17,'#1a143266',0);
  blob(c,`M-96 6 Q-78 -34 -52 -52 Q-74 ${-150+b} 0 ${-172+b} Q74 ${-150+b} 52 -52 Q78 -34 96 6Z`,'#7d6490',6);
  line(c,[[-46,-78],[-46,-52]],3,'#4b3a63');line(c,[[50,-70],[46,-46]],3,'#4b3a63');
  c.save();c.translate(0,b);
  disc(c,0,-106,43,43,'#ffc93c',5);disc(c,0,-106,34,34,o.open?'#d9ffc0':'#fff1cc',3);
  for(let i=0;i<13;i++){const a=i/13*6.283;disc(c,Math.sin(a)*27,-106-Math.cos(a)*27,i?1.8:3.4,i?1.8:3.4,i?OUT:'#e2483d',0);}
  c.save();c.translate(0,-106);c.rotate(o.hand??t);line(c,[[0,4],[0,-23]],-4,'#5b3350');c.restore();
  if(!o.open&&!calm)for(const q of [-1,1])blob(c,`M${q*3} -140 Q${q*36} -136 ${q*35} -106 Q${q*36} -76 ${q*3} -72Z`,'#8a5a3c',4);
  blob(c,'M-34 -166 Q-40 -216 0 -220 Q40 -216 34 -166 Q0 -152 -34 -166Z','#a88cc0',6);
  for(const q of [-15,15]){if(calm)line(c,[[q-7,-188],[q,-193],[q+7,-188]],-4,OUT);else{disc(c,q,-190,8,9,'#2a1c3c',0);disc(c,q-2,-190,4.4,5.6,o.open?'#a8ff9a':'#ffb03a',0);}}
  if(calm)line(c,[[-7,-174],[0,-171],[7,-174]],-3,OUT);else blob(c,'M-12 -176 Q0 -184 12 -176 L9 -168 Q0 -173 -9 -168Z','#2a1c3c',0);
  blob(c,'M-34 -208 L-30 -238 L-15 -220 L0 -248 L15 -220 L30 -238 L34 -208 Q0 -222 -34 -208Z','#ffc93c',5);
  if(calm)blob(c,'M-37 -166 Q0 -148 37 -166 L35 -152 Q0 -134 -35 -152Z','#e2483d',4);
  c.restore();
  for(const [q,[X,Y]] of [[-1,L],[1,R]]){line(c,[[q*46,-140+b],[(q*46+X)/2+q*20,(-140+Y)/2],[X,Y]],20,'#7d6490');disc(c,X,Y,23,20,'#a88cc0',5);line(c,[[X-9,Y-7],[X-10,Y+7]],-3,'#4b3a63');line(c,[[X+2,Y-9],[X+2,Y+8]],-3,'#4b3a63');}
  c.restore();
}
FACES.hour=port(g=>hour13(g,30,138,.58,{t:.6,open:1}));

window.Hour=(()=>{
  const F=window.Forms,K=window.Sculpt;if(!F||!K)return null;
  const {T,cap,egg,carve}=K,{ball,cord,v,Figure,INKC}=F,painted=hour13,sand='#7d6490',pale='#a88cc0',dark='#4b3a63',gold='#ffc93c';
  function* make(){
    const f=new Figure({l:-190,r:150,t:300,b:30},{yaw:-.16,pitch:.16});
    f.joint('base');f.joint('body','base',0,-50);f.joint('head','body',0,-160);f.joint('hand','body',0,-106);
    f.skin('base',null,b=>{ // the dune he rises from
      b.add(carve([cap('',[0,4,0],[0,60,0],78,44,16),egg('',[-62,4,18],[42,16,34],10),egg('',[62,4,14],[44,18,36],10),egg('',[6,4,48],[48,13,26],10),egg('',[0,-22,0],[260,22,200],2,{cut:true})],3),sand);
      for(const [y,a,k] of [[-16,68,60],[-32,56,52]])cord(b,dark,Array.from({length:8},(_,i)=>{const q=-1.15+i*.33;return [Math.sin(q)*a,y+Math.sin(i*2)*2.5,Math.cos(q)*k];}),2.6,{plain:true});
    });yield;
    f.skin('body',null,b=>{
      b.add(carve([egg('',v(0,-112,-6),[62,54,44],14),egg('',v(-44,-140,-4),[28,24,28],10),egg('',v(44,-140,-4),[28,24,28],10),egg('',v(0,-66,0),[48,30,40],14)],2.8),sand);
      for(const q of [-1,1])for(const y of [-84,-68])cord(b,dark,[[q*52,y,16],[q*42,y+7,29],[q*30,y+5,37]],2.4,{plain:true});
    });yield;
    f.skin('body',null,b=>{ // the clock in his chest: thirteen marks
      const Z=38,flat={turn:[Math.PI/2,0,0]};b.add(new T.CylinderGeometry(42,45,14,40),'#8a5a3c',{at:v(0,-106,Z-6),...flat});b.add(new T.TorusGeometry(41,5,12,44),gold,{at:v(0,-106,Z)});
      b.add(new T.CylinderGeometry(37,37,5,40),'#fff1cc',{at:v(0,-106,Z),...flat,plain:true});
      for(let i=0;i<13;i++){const a=i/13*6.283;ball(b,i?INKC:'#e2483d',Math.sin(a)*29,-106-Math.cos(a)*29,Z+3,i?2:4,i?2:4,1.4,{plain:true});}
    });
    f.skin('body','open',b=>b.add(new T.CylinderGeometry(22,22,3,32),'#b8ff9a',{at:v(0,-106,41),turn:[Math.PI/2,0,0],glow:true,plain:true}));
    f.skin('body','shut',b=>{for(const q of [-1,1]){b.add(new T.CylinderGeometry(37,37,5,24,1,false,q>0?0:Math.PI,Math.PI),'#9a6238',{at:v(q*1.4,-106,47),turn:[Math.PI/2,0,0]});for(const y of [-124,-106,-88])b.add(new T.BoxGeometry(24,3,2),'#6b3f28',{at:v(q*16,y,50),plain:true});ball(b,gold,q*6,-106,51,3.4);}});yield;
    f.skin('hand','tell',b=>{b.add(new T.BoxGeometry(4.4,30,2.4),'#5b3350',{at:v(0,-119,44),plain:true});ball(b,gold,0,-106,44,4.4);});
    f.rope('body','armL',sand,24);f.rope('body','armR',sand,24);f.joint('fistL','body');f.joint('fistR','body');
    for(const n of ['fistL','fistR'])f.skin(n,null,b=>{b.add(carve([egg('',[0,0,0],[24,20,21],8),...[-13,-4,5,14].map(x=>egg('',[x,-3,16],[6.6,11,8],4))],2.2),pale);b.add(new T.TorusGeometry(16,4,8,24),gold,{at:[0,14,-4],turn:[Math.PI/2,0,0]});});yield;
    f.skin('head',null,b=>{
      b.add(carve([egg('',v(0,-188,2),[36,31,30],10),egg('',v(0,-168,4),[29,14,24],9)],2.4),pale);
      b.add(new T.CylinderGeometry(33,34,11,32),gold,{at:v(0,-210,0)});for(let i=0;i<7;i++){const a=i/7*6.283;b.add(new T.CylinderGeometry(.6,7,i?20:30,10),gold,{at:v(Math.sin(a)*28,i?-224:-229,Math.cos(a)*28)});}ball(b,'#e2483d',0,-210,34,5);
      for(const [x,y] of [[-22,-172],[20,-174],[26,-190]])ball(b,'#8a6fa6',x,y,22,2.4,2,2,{plain:true});
    });yield;
    f.skin('head','fierce',b=>{for(const q of [-1,1]){ball(b,'#2a1c3c',q*14,-188,27,8,9,5,{plain:true});ball(b,'#ffb03a',q*14-1,-188,31,4.6,6,3,{plain:true,glow:true});cord(b,INKC,[[q*24,-203,25],[q*6,-196,32]],4,{plain:true});}ball(b,'#2a1c3c',0,-172,28,9,4,4,{plain:true});});
    f.skin('head','calm',b=>{for(const q of [-1,1])cord(b,INKC,[[q*21,-186,27],[q*14,-191,31],[q*7,-186,32]],3.2,{plain:true});cord(b,INKC,[[-7,-174,30],[0,-171,31],[7,-174,30]],2.6,{plain:true});b.add(new T.TorusGeometry(31,7,10,30),'#e2483d',{at:v(0,-158,2),turn:[Math.PI/2,0,0]});});
    return f;
  }
  function draw(f,c,x,y,s,o={}){
    const t=o.t||0,b=Math.sin(t*1.6)*2.4,calm=o.mode==='calm',[L,R]=hourFists(o),lean=o.mode==='hit'?.14:o.mode==='rec'?.1:o.mode==='wind'?-.05*(o.w||0):0;
    f.move('body',0,b*.5,lean);f.move('head',0,b,Math.sin(t*.9)*.04+lean*.4,o.mode==='rec'?.2:0);f.move('hand',0,0,-(o.hand??t));
    for(const [q,n,[X,Y]] of [[-1,'L',L],[1,'R',R]]){f.r['arm'+n].set([[q*46,-140,4],[(q*46+X)/2+q*22,(Y-140)/2+6,24],[X,Y,32]]);f.move('fist'+n,X,Y);f.j['fist'+n].position.z=36;}
    f.show({open:!!o.open&&!calm,shut:!o.open&&!calm,tell:!!o.open||calm,fierce:!calm,calm});
    c.save();c.fillStyle='rgba(20,14,50,.32)';c.beginPath();c.ellipse(x,y,98*s,17*s,0,0,7);c.fill();c.restore();f.draw(c,x,y,s,o.flip);
  }
  F.load('hour13',make);hour13=F.hook('hour13',painted,draw);return {painted};
})();

// ---------- the fight ----------
// His clock ticks. The shutters slam shut on every tick, so he can only be hurt between them.
const Thirteen={hud:false,
  enter(){
    const power=(6+S.claw*2)*(1+gearN('atk')),ease=1-Math.min(.4,(S.hourTry||0)*.1);
    Object.assign(this,{power,emax:Math.round((power*42+240)*ease),mhp:100,hp:clamp(58+S.hp*.42,50,100),est:'idle',kind:'',tm:2.8,wd:1,beat:0,lap:-1,dodge:0,cdD:0,atk:0,cdA:0,ch:[0,.35,0],stun:0,slow:0,answer:0,shake:0,ehit:0,phit:0,frozen:null,back:0,twice:0,rage:false,saved:false,over:0,pops:[],show:null,taught:0});
    this.ehp=this.emax;Card.show(t('3/6 ертөнцийн эзэн','Boss of world 3 of 6'),t('АРВАН ГУРАВ ДАХЬ ЦАГ','THE THIRTEENTH HOUR'),t('Хэн ч дуудаагүй цаг','The hour nobody called for'));
    this.ui();onTap=x=>{x<W/2?this.doDodge():this.doAtk();return true;};
    this.kd=e=>{if(e.repeat)return;const q=e.key.toLowerCase();if(q==='a'||q==='arrowleft')this.doDodge();if(q==='d'||q==='arrowright')this.doAtk();if(q>='1'&&q<='3')this.skill(q-1);};addEventListener('keydown',this.kd);
  },
  exit(){removeEventListener('keydown',this.kd);},
  ui(){
    const p=el('div','pad'),r=el('div','row'),k=el('div','row'),mk=(l,c,f)=>{const b=el('button','btn big '+c,l);b.onpointerdown=e=>{e.preventDefault();Snd.unlock();f();};b.onclick=e=>{if(!e.detail)f();};return b;};this.sk=[];
    [['camel',t('🎙️ Подкаст','🎙️ Podcast')],['guuba',t('🕺 Эмчлэх бүжиг','🕺 Heal dance')],['har',t('🐟 Харын тус','🐟 Har helps')]].forEach(([n,l],i)=>{if(!S[n])return;const b=mk(l,'skill alt',()=>this.skill(i)),m=el('i');b.classList.remove('big');b.append(m);this.sk[i]=[b,m];k.append(b);});
    this.b={dodge:mk(t('Бултах','Dodge'),'alt',()=>this.doDodge()),atk:mk(t('Самардах','Scratch'),'',()=>this.doAtk())};r.append(this.b.dodge,this.b.atk);p.append(k,r);layer(p);
  },
  pop(s,x,y,c){this.pops.push({s,x,y,c,t:0});},
  period(){return this.rage?1.05:1.25;},
  open(){const u=this.beat%this.period();return this.stun>0||this.est==='rec'||this.est==='idle'&&u>.26&&u<this.period()-.14;},
  stuck(k){if(this.frozen?.k!==k)return false;this.pop('🧊',-90,-150,'#cfeaff');Snd.tone(1500,.06,'square',.05);return true;},
  doDodge(){if(this.over||this.cdD>0||this.atk>0||this.stuck('dodge'))return;this.dodge=S.ibex?.58:.46;this.cdD=.62;Snd.tone(420,.12,'sine',.15,0,260);},
  doAtk(){
    if(this.over||this.cdA>0||this.dodge>0||this.stuck('atk'))return;this.atk=.24;this.cdA=.3;
    if(this.kind==='steal'&&this.est==='wind'&&!this.stun){this.pop(t('✨ СЕКУНДЭЭ АВЛАА!','✨ GOT IT BACK!'),20,-230,'#5fd6a4');Snd.good();this.recover(1.5);return;}
    const reply=this.answer>0,open=reply||this.open();if(reply)this.answer=0;
    if(!open||this.est==='rewind'){this.cdA=.5;this.pop(t('ТАГ! Хаалттай','CLANG! Shut'),60,-170,'#fff');Snd.tone(260,.07,'square',.1);return;}
    this.hurt(Math.round(this.power*(reply?2:this.est==='rec'||this.stun>0?1.5:1)*rnd(.92,1.1)));if(reply)this.pop(t('⚡ ХАРИУ ЦОХИЛТ!','⚡ COUNTER!'),10,-262,'#ffc93c');
  },
  charge(n){this.ch=this.ch.map(c=>Math.min(1,c+n));},
  recover(s){this.est='rec';this.tm=s;this.charge(.17);},
  hurt(d){
    this.ehp-=d;this.ehit=.16;this.shake=7;this.pop('💥'+d,90+rnd(-14,14),-200,'#ffc93c');Snd.hit(.09,.4,0,500);this.charge(.03);
    if(!this.rage&&this.ehp<this.emax*.4){this.ehp=Math.max(1,this.ehp);this.from=this.ehp;this.rage=true;this.est='rewind';this.kind='';this.tm=2.8;this.stun=0;this.frozen=null;this.pop(t('↺ ЦАГИЙГ БУЦААЛАА!','↺ TIME RUNS BACK!'),0,-270,'#c3a6ff');Snd.tone(300,2.4,'triangle',.16,0,700);return;}
    if(this.ehp<=0){this.ehp=0;this.over=1;this.tm=2.4;layer();Snd.win();}
  },
  skill(i){
    if(this.over||this.est==='rewind'||!this.sk[i]||this.ch[i]<1)return;this.ch[i]=0;this.show={n:['camel','guuba','har'][i],t:0};
    if(i===1){this.hp=Math.min(this.mhp,this.hp+38);this.slow=5;this.pop('+38 ❤️',-90,-200,'#5fd6a4');Snd.good();return;}
    this.stun=i?1.6:2.6;this.est='idle';this.kind='';this.tm=.7;if(i){this.shake=14;this.hurt(Math.round(this.power*3));}else this.pop(t('«13 дахь цагийн тусгай дугаар…»','“A special 13th hour episode…”'),0,-250,'#fff');
  },
  next(){
    const f=this.frozen?.k; // he never throws a blow that the frozen paw would have needed to answer
    this.kind=f==='dodge'?'steal':f==='atk'?'slam':!this.taught?'slam':this.taught===1?'steal':this.taught===2?'freeze':pick(this.rage?['slam','slam','steal','freeze']:['slam','steal','freeze']);
    if(!f)this.taught++;this.twice=this.rage&&this.kind==='slam'&&!f&&Math.random()<.55?1:0;
    this.est='wind';this.wd=this.tm={slam:1.05,steal:1.3,freeze:1.1}[this.kind]*(this.rage?.82:1);Snd.tone(this.kind==='steal'?620:this.kind==='freeze'?900:170,.14,'square',.08);
  },
  land(){
    this.est='hit';this.tm=.26;if(this.kind==='slam')this.shake=14;
    if(this.dodge>0&&this.kind!=='steal'){
      const sharp=S.ibex>1&&this.dodge>.4;if(sharp){if(S.ibex>2)this.answer=2.6;this.slow=Math.max(this.slow,2.6);Snd.tone(880,.5,'sine',.14,0,-440);}
      this.pop(sharp?t('⏳ ЯГ ЦАГТАА!','⏳ PERFECT!'):t('Бултлаа!','Dodged!'),-90,-210,sharp?'#ffc93c':'#5fd6a4');this.charge(.14);return;
    }
    if(this.kind==='freeze'){const k=Math.random()<.5?'dodge':'atk';this.frozen={k,t:S.coat>2?1.9:3.4};this.pop(k==='dodge'?t('🧊 БУЛТАХ царцлаа!','🧊 DODGE is frozen!'):t('🧊 САМАРДАХ царцлаа!','🧊 SCRATCH is frozen!'),-60,-235,'#cfeaff');Snd.tone(1800,.4,'triangle',.14,0,-1200);return;}
    const d=(this.kind==='steal'?9:13)*(this.rage?1.15:1)*(1-gearN('def'));this.hp-=d;this.phit=.2;this.shake=10;this.pop('-'+Math.round(d),-90,-200,'#ff5b5b');Snd.hit(.14,.5,0,300);
    if(this.kind==='steal'){this.ehp=Math.min(this.emax,this.ehp+this.power);this.pop(t('⏱️ Секунд хулгайллаа','⏱️ He stole a second'),40,-250,'#ffc93c');}
    if(this.hp<24&&S.har&&!S.gone&&!this.saved){this.saved=true;this.hp=Math.max(this.hp,0)+30;this.stun=1;this.pop('🐟 «БАРЬ!»',0,-262,'#ffc93c');this.pop('+30 ❤️',-90,-225,'#5fd6a4');Snd.good();}
    if(this.hp<=0){this.hp=0;this.over=2;this.tm=1.5;layer();Snd.bad();}
  },
  update(dt){
    for(const k of ['dodge','cdD','answer','atk','cdA','stun','slow','shake','ehit','phit'])this[k]=Math.max(0,this[k]-dt*(k==='shake'?22:1));
    this.pops=this.pops.filter(p=>(p.t+=dt)<1.2);if(this.show&&(this.show.t+=dt)>1.7)this.show=null;
    if(this.frozen&&(this.frozen.t-=dt)<=0)this.frozen=null;
    if(!this.over){this.sk.forEach((q,i)=>{if(q){q[1].style.transform=`scaleX(${1-this.ch[i]})`;q[0].classList.toggle('go',this.ch[i]>=1);}});for(const k in this.b){const on=this.frozen?.k===k;this.b[k].style.filter=on?'grayscale(1) brightness(1.25)':'';this.b[k].style.opacity=on?.55:1;}}
    const v=dt*(this.slow>0&&!this.over?.55:1);this.tm-=v;
    if(this.over){if(this.tm<=0&&this.over<3){const won=this.over===1;this.over=3;won?this.won():this.lost();}return;}
    this.beat+=v;const lap=Math.floor(this.beat/this.period());if(lap!==this.lap){this.lap=lap;if(this.est==='idle')Snd.tone(lap%2?760:900,.05,'square',.07);}
    if(this.est==='rewind'){this.ehp=this.from+(this.emax*.75-this.from)*clamp(1-this.tm/2.8,0,1);if(this.tm<=0){this.est='idle';this.tm=1.6;this.pop(t('Хар: «Тэр ингэж ганц л удаа чадна!»','Har: “He can only do that once!”'),-20,-262,'#fff');}return;}
    if(this.stun>0||this.tm>0)return;
    if(this.est==='idle')return this.next();
    if(this.est==='wind')return this.land();
    if(this.est==='hit'){if(this.twice){this.twice=0;this.est='wind';this.wd=this.tm=.72;return;}if(this.frozen&&this.kind==='freeze'){this.est='idle';this.tm=.25;return;}this.est='rec';this.tm=this.rage?.9:1.15;return;}
    this.est='idle';this.kind='';this.tm=this.period()*(this.rage?1.6:2.1);
  },
  won(){S.hour=1;Save.now(1);go(Desert);Desert.mercy();},
  lost(){
    S.hourTry=(S.hourTry||0)+1;Save.now(1);const s=sheet(t('Цаг дууслаа…','Out of time…'));
    s.append(facePic('sad'),el('p','',t('Хар: «Амьсгал ав. Тэр «тик», «таг» хоёрын ЗАВСАРТ суларна.» Дараагийн удаа тэр арай ядруу байна.','Har: “Breathe. He is weak BETWEEN the ticks.” He will be a little more tired next time.')),
      lifeLost(s),btn(t('Дахин','Again'),'go',()=>go(Thirteen)),btn(t('Цөл рүү буцах','Back to the desert'),'alt',()=>go(Desert)));layer(s);
  },
  draw(){
    const c=cx,T=G.t,Z=Math.min(W/400,H/740),fy=H*.6,g=c.createLinearGradient(0,0,0,fy);g.addColorStop(0,'#10133c');g.addColorStop(.65,this.rage?'#5a2f6e':'#34326f');g.addColorStop(1,'#7a5a92');c.fillStyle=g;c.fillRect(0,0,W,H);
    for(let i=0;i<60;i++){c.globalAlpha=.35+.5*Math.abs(Math.sin(T*1.3+i));disc(c,(i*173)%W,(i*97)%(fy*.8),1.6+i%3*.5,1.6+i%3*.5,'#fff8dc',0);}c.globalAlpha=1;
    c.save();c.translate(W/2+rnd(-1,1)*this.shake,fy+rnd(-1,1)*this.shake);c.scale(Z,Z);const L=-W/2/Z-20,w0=-2*L;
    c.save();c.translate(-60,-6);c.globalAlpha=.75;if(!window.Oasis?.draw(c,'tower'))dunePaint.tower(c);c.restore();
    disc(c,-170,34,300,60,'#5d4f8c',0);disc(c,210,38,330,66,'#6b5a98',0);c.fillStyle='#7f6a9e';c.fillRect(L,26,w0,H/Z);for(let i=0;i<9;i++){c.strokeStyle='#57477f88';c.lineWidth=3;c.beginPath();const y=96+i*38;c.moveTo(L,y);c.quadraticCurveTo(-60+i*20,y-26,-L,y);c.stroke();}
    const w=this.est==='wind'&&!this.stun?1-this.tm/this.wd:0,open=this.open(),P=this.period(),fall=this.over===1||this.over===3&&this.ehp<=0,dead=this.over===2||this.over===3&&!fall,ex=108+(this.ehit>0?8:0);
    if(this.slow>0){c.globalAlpha=.16;disc(c,ex,-70,190,190,'#9fdcff',0);c.globalAlpha=1;}
    drawCat(c,'har',-176,14,.5,{t:T,pose:{mouth:'angry',lid:.3}});if(S.guuba)drawCat(c,'guuba',-128,0,.44,{t:T,pose:{mouth:'open'}});
    const mode=fall||this.stun>0?'rec':this.est;hour13(c,ex,60,fall?1.2-.25*Math.min(1,2.4-Math.max(0,this.tm)):1.2,{t:T,mode,kind:this.kind,w,open,hand:this.est==='rewind'?-T*14:this.beat/P*6.283});
    if(w){
      const [X,Y]=hourFists({t:T,mode:'wind',kind:this.kind,w})[0],q={slam:['!','#ff5b5b'],steal:[t('САМАРД!','SCRATCH!'),'#5fd6ff'],freeze:['🧊','#cfeaff']}[this.kind],ix=this.kind==='steal'?ex-20:-70;
      if(this.kind==='steal')moment(c,ex+X*1.2,62+Y*1.2-26,1.1,{t:T});if(this.kind==='freeze')for(let i=0;i<8;i++){const a=i*.785+T*3,r=60*(1-w)+16;disc(c,ex-70+Math.cos(a)*r,-130+Math.sin(a)*r,4,4,'#dff4ff',1.5);}
      if(this.kind==='slam'){c.globalAlpha=.4;disc(c,-82,58,58,14,'#d8344e',0);c.globalAlpha=1;}
      if(this.kind!=='steal')disc(c,ix,-232,42,42,'#17122bdd',0);text(c,q[0],ix,this.kind==='steal'?-268:-232,this.kind==='steal'?30:46,q[1]);c.strokeStyle=q[1];c.lineWidth=6;c.beginPath();c.arc(ix,-232,this.kind==='steal'?0.1:34,-Math.PI/2,-Math.PI/2+Math.PI*2*(1-w));if(this.kind!=='steal')c.stroke();
    }else if(!this.over&&this.est!=='rewind'&&this.est!=='hit'){text(c,open?t('ОДОО!','NOW!'):t('ТАГ','SHUT'),ex,-262,open?30:22,open?'#b8ff9a':'#d9b9a0');}
    if(this.stun>0)for(let i=0;i<4;i++)text(c,'⭐',ex+Math.cos(T*5+i*1.57)*46,-176+Math.sin(T*5+i*1.57)*12,20,'#fff',null);
    const d=this.dodge>0,a=this.atk>0,px=-84+(a?62:0)-(d?30:0),k=.62+.38*growth();
    drawCat(c,'hero',px,60,k,{act:dead?'out':d?'duck':a?'hit':'fight',m:0,amt:0,t:T,boss:isBoss(),pose:dead?{mouth:'sad',lid:1}:a?{mouth:'angry',brow:.6,lid:.3}:{look:.8,brow:.45,lid:.28,mouth:this.phit>0?'open':'flat'}});
    if(a&&swordOn()){c.save();c.translate(px+38+30*growth(),-30-40*growth());c.rotate(-1.1+(1-this.atk/.24)*2.1);sword(c,swordOn(),0,0,1.15);c.restore();}
    if(a){c.strokeStyle='#fff';c.lineWidth=7;c.lineCap='round';for(let i=-1;i<2;i++){c.beginPath();c.moveTo(48+i*15,-140);c.quadraticCurveTo(82+i*15,-100,56+i*15,-50);c.stroke();}}
    if(this.answer>0)text(c,'⚡',px,-150+Math.sin(T*9)*4,28);
    if(this.show){const q=this.show,u=Math.min(1,q.t*6)*Math.min(1,(1.7-q.t)*6);c.save();c.translate(0,150);c.scale(u,u);q.n==='camel'?camel(c,-20,0,1.1,{t:T,talk:1,mic:1}):drawCat(c,q.n,0,0,1.25,{t:T,pose:q.n==='har'?harDance(T%2):guubaDance(T,.2)});c.restore();}
    this.pops.forEach(p=>{c.globalAlpha=clamp((1.2-p.t)*3,0,1);text(c,p.s,clamp(p.x,L+110,-L-110),p.y-p.t*40,24,p.c);c.globalAlpha=1;});c.restore();
    const bw=Math.min(W,560)/2-22,x0=W/2-bw-8,y=24,hb=(x,v,m,col,l)=>{rr(c,x,y+22,bw,24,10,'#17122b',4);const k=clamp(v/m,0,1);if(k>.03)rr(c,x+3,y+25,(bw-6)*k,18,7,col,0);text(c,l,x+bw/2,y+8,15);};
    hb(x0,this.hp,this.mhp,'#5fd6a4',heroName());hb(W/2+8,this.ehp,this.emax,this.est==='rewind'?'#c3a6ff':'#ff5b5b',t('13 дахь цаг','The 13th Hour')+(this.rage?' ↺':''));
  }
};
