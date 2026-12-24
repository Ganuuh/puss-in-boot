// Янгир багш, the 900-year-old ibex who keeps falling asleep. First the painted version, then the solid one over it.
// o.mode: sleep, peek (one eye) or awake. o.talk moves the mouth, o.bell hangs the inn bell on a horn, o.bubble (0-1) is the sleep bubble.
function ibexBubble(c,x,y,s,q){
  if(!(q>.03))return;const r=(4+q*20)*s,X=x+12*s+r*.8,Y=y-84*s-r*.3;
  c.save();disc(c,X,Y,r,r,'#bfeaffaa',Math.max(1.5,2.4*s));disc(c,X-r*.35,Y-r*.4,r*.2,r*.14,'#ffffff',0);c.restore();
}
function ibex(c,x,y,s,o={}){
  const t=o.t||0,m=o.mode||'sleep',down=m==='sleep'?1:0,b=Math.sin(t*(down?1.6:2.4))*2;
  c.save();c.translate(x,y);c.scale(s*(o.flip?-1:1),s);disc(c,0,0,60,11,'#1a173344',0);
  blob(c,`M-56 2 Q-66 -20 -40 -34 Q-38 ${-78+b} 0 ${-84+b} Q38 ${-78+b} 40 -34 Q66 -20 56 2Z`,'#8f3f3a',5);
  blob(c,`M-12 ${-80+b} Q26 -50 34 -4 L16 0 Q12 -46 -20 ${-70+b}Z`,'#e0a03c',3);
  c.translate(0,-88+b+down*8);c.rotate(down*.1+Math.sin(t*1.6)*.03);
  for(const q of [-1,1]){
    line(c,[[q*9,-28],[q*18,-62],[q*40,-84],[q*62,-70],[q*66,-46]],11,'#9b7a58');
    for(const [a,e] of [[12,-42],[18,-60],[30,-76],[46,-80],[60,-68]])disc(c,q*a,e,6.4,3.4,'#c7a67c',2);
    blob(c,`M${q*17} -14 Q${q*44} -22 ${q*46} -6 Q${q*32} 0 ${q*17} -6Z`,'#b98f66',4);
  }
  blob(c,'M-21 -26 Q0 -40 21 -26 Q24 -2 12 14 Q0 22 -12 14 Q-24 -2 -21 -26Z','#c69c72',5);
  blob(c,'M-13 4 Q0 -4 13 4 Q12 18 0 19 Q-12 18 -13 4Z','#ecd3ae',3);
  for(const q of [-1,1]){
    if(m==='awake'||m==='peek'&&q>0){disc(c,q*10,-9,5.6,6,'#fff',2);disc(c,q*10+1,-8,2.6,3.2,OUT,0);}
    else line(c,[[q*15,-9],[q*10,-6],[q*5,-9]],-3,OUT);
    blob(c,`M${q*3} -15 Q${q*12} -25 ${q*24} -13 Q${q*14} -14 ${q*3} -15Z`,'#fff7e6',3);
  }
  blob(c,`M-13 13 Q0 22 13 13 Q18 40 ${4+Math.sin(t)*3} 68 Q-16 44 -13 13Z`,'#fff7e6',4);
  disc(c,0,5,5,3.4,'#4a2c26',0);if(o.talk&&Math.sin(t*15)>0)disc(c,0,14,5,3.4,'#7a1f35',2);
  if(o.bell){blob(c,'M54 -28 Q56 -46 66 -47 Q76 -46 78 -28Z','#ffc93c',3);disc(c,66,-26,3,3,'#b8782a',2);}
  c.restore();ibexBubble(c,x,y,s,o.bubble);
}
FACES.ibex=port(g=>ibex(g,30,92,.62,{t:.4,mode:'awake',talk:1}));

// Элсэн цагчин, a watchman made of sand with an hourglass for a chest. o.chief wears the tall helmet, o.m walks, o.look turns the eyes.
function watchman(c,x,y,s,o={}){
  const t=o.t||0,b=Math.sin(t*2)*2;
  c.save();c.translate(x,y);c.scale(s*(o.flip?-1:1),s);disc(c,0,0,46,10,'#7c3f4a55',0);
  line(c,[[44,2],[44,-118]],5,'#8a5a3a');disc(c,44,-124,13,13,'#ffc93c',4);disc(c,44,-124,8,8,'#fff6dc',2);line(c,[[44,-124],[44,-130]],1,OUT);line(c,[[44,-124],[48,-124]],1,OUT);
  blob(c,`M-42 4 Q-30 -26 -20 ${-34+b} L20 ${-34+b} Q30 -26 42 4Z`,'#d9a05e',5);
  c.translate(0,b);for(const q of [-1,1])line(c,[[q*20,-80],[q*36,-62],[q*(q>0?44:30),-46]],10,'#d9a05e');
  blob(c,'M-22 -36 L-22 -42 L-5 -62 L-22 -82 L-22 -88 L22 -88 L22 -82 L5 -62 L22 -42 L22 -36Z','#fff1cc',4);blob(c,'M-17 -40 L0 -56 L17 -40Z','#e09a4a',0);
  for(const q of [-90,-36])rr(c,-27,q-4,54,8,4,'#ffc93c',4);
  blob(c,'M-20 -96 Q-24 -122 0 -124 Q24 -122 20 -96Z','#e6b273',5);for(const q of [-8,8]){disc(c,q+(o.look||0)*3,-106,4.4,5.4,OUT,0);disc(c,q+(o.look||0)*3,-106,2.4,3.2,'#ffe07c',0);}
  blob(c,o.chief?'M-26 -112 Q-18 -132 0 -160 Q18 -132 26 -112 Q0 -122 -26 -112Z':'M-24 -112 Q-18 -132 0 -138 Q18 -132 24 -112 Q0 -122 -24 -112Z',o.chief?'#d8524a':'#b8602f',5);
  if(o.chief)blob(c,'M-15 -96 Q0 -104 15 -96 Q8 -88 0 -94 Q-8 -88 -15 -96Z','#fff7e6',3);
  c.restore();
}
// Хором, one stray moment: a small light with clock faces for wings.
function moment(c,x,y,s,o={}){
  const t=o.t||0,f=.35+.65*Math.abs(Math.sin(t*(o.calm?5:13)));
  c.save();c.translate(x,y);c.globalCompositeOperation='lighter';const g=c.createRadialGradient(0,0,2,0,0,46*s);g.addColorStop(0,'#ffe9a0aa');g.addColorStop(1,'#ffb84a00');c.fillStyle=g;c.fillRect(-46*s,-46*s,92*s,92*s);c.globalCompositeOperation='source-over';
  c.scale(s,s);for(const q of [-1,1]){c.save();c.scale(q*f,1);disc(c,13,-4,12,13,'#fff3c8',3);line(c,[[13,-4],[13,-11]],-3.5,OUT);line(c,[[13,-4],[18,-4]],-3.5,OUT);c.restore();}
  disc(c,0,0,4.6,9,'#ffb53c',3);disc(c,-1.6,-4,1,1.4,OUT,0);disc(c,1.6,-4,1,1.4,OUT,0);c.restore();
}
FACES.watch=port(g=>watchman(g,28,132,.98,{t:.4,chief:1}));

window.Elder=(()=>{
  const F=window.Forms,K=window.Sculpt;
  if(!F||!K)return null;
  const {T,cap,egg,carve}=K,{puff,decal,trace,ball,cord,eye,v,Figure,INKC}=F,painted=ibex;
  const add=(b,d,col,depth,o={})=>{const q=puff(d,depth,o);b.add(q.g,col,o);return q;};
  function* make(){
    const f=new Figure({l:-95,r:95,t:215,b:24},{yaw:-.18,pitch:.18}),fur='#c69c72',robe='#8f3f3a',gold='#e0a03c',snow='#fff7e6';
    f.joint('body');f.joint('head','body',0,-90);f.joint('beard','head',0,-76);
    f.skin('body',null,b=>{ // folded legs under the robe
      b.add(carve([egg('',[-30,13,16],[32,15,26],10),egg('',[30,13,16],[32,15,26],10),egg('',[0,16,-6],[44,20,28],10),egg('',[0,-20,0],[160,20,120],2,{cut:true})],2.6),robe);
      for(const q of [-1,1]){b.add(carve([egg('',[q*17,7,42],[10,7,9],3),egg('',[q*17,-9,42],[30,9,30],1,{cut:true})],1.6),'#4a2c26');cord(b,'#6b2a2c',[[q*56,-12,24],[q*36,-22,38],[q*14,-15,41]],2.4,{plain:true});}
    });yield;
    f.skin('body',null,b=>{
      const q=add(b,'M-24 -82 Q-44 -46 -38 -10 Q0 0 38 -10 Q44 -46 24 -82 Q0 -92 -24 -82Z',robe,30,{round:.42});
      decal(b,q,'M-22 -80 Q-8 -86 4 -84 Q30 -50 33 -12 L15 -8 Q12 -48 -22 -80Z',gold,{off:2});
      for(const [x,y] of [[2,-68],[13,-49],[20,-28]]){b.add(new T.TorusGeometry(4,1.2,6,18),'#8f3f3a',{at:v(x,y,q.z(x,y)+2.6),plain:true});}
      for(const p of ['M-30 -58 Q-34 -34 -28 -14','M-18 -50 Q-22 -30 -16 -10'])trace(b,q,p,'#6b2a2c',2,.5);
      for(let i=0;i<15;i++){const a=i/15*6.283;ball(b,i%5?'#7a4a34':'#5fd6a4',Math.sin(a)*25,-74+Math.cos(a)*9,Math.cos(a)*22+4,4.4);}
    });yield;
    f.rope('body','armL',robe,17);f.rope('body','armR',robe,17);
    f.joint('hands','body');f.skin('hands',null,b=>{for(const q of [-1,1])b.add(carve([egg('',[q*8,30,38],[9,7,7],3)],1.4),'#4a2c26');});
    f.skin('head',null,b=>{ // great ringed horns
      for(const q of [-1,1]){
        const h=[[9,-118,-2],[17,-148,-8],[38,-172,-14],[60,-162,-14],[69,-138,-8]].map(([x,y,z])=>[q*x,y,z]);
        cord(b,'#9b7a58',h,15);ball(b,'#7d5f43',q*69,-137,-8,6.4,8,6.4);
        for(let i=0;i<10;i++){const u=i/9*3.7,j=u|0,k=u-j,A=h[j],B=h[j+1],P=A.map((a,n)=>a+(B[n]-a)*k);const bow=Math.sin(k*3.14)*3;ball(b,'#c7a67c',P[0]+q*(j<2?-bow*.6:bow*.4),P[1]-(j>0?bow:0),P[2],9.6,4.4,9.2);}
        add(b,`M${q*16} -102 Q${q*46} -114 ${q*49} -96 Q${q*34} -88 ${q*16} -94Z`,'#b98f66',5,{z:-3});add(b,`M${q*23} -101 Q${q*41} -107 ${q*44} -97 Q${q*33} -93 ${q*23} -97Z`,'#e9b9a0',2.6,{z:1});
      }
    });yield;
    f.skin('head',null,b=>{
      const h=add(b,'M-21 -114 Q0 -129 21 -114 Q25 -92 13 -76 Q0 -68 -13 -76 Q-25 -92 -21 -114Z',fur,21,{round:.44});
      b.add(carve([egg('',v(0,-104,-8),[21,19,17],8)],2.4),fur);
      const m=add(b,'M-14 -86 Q0 -95 14 -86 Q14 -72 0 -70 Q-14 -72 -14 -86Z','#ecd3ae',13,{z:14,round:.45});
      ball(b,'#4a2c26',0,-86,m.z(0,-85)+.6,5.4,3.6,3);for(const q of [-1,1]){trace(b,h,`M${q*15} -88 Q${q*19} -90 ${q*20} -94`,'#8d6647',1.6);trace(b,h,`M${q*5} -118 Q${q*3} -112 ${q*6} -108`,'#8d6647',1.6);}
      for(const q of [-1,1])b.add(carve([cap('',v(q*3,-104,21),v(q*13,-110,20),4,5,4),cap('',v(q*13,-110,20),v(q*27,-100,15),5,1.6,4)],1.5),snow);
      ball(b,snow,0,-124,8,8,5,8);
    });yield;
    const closed=(b,q)=>cord(b,INKC,[[q*15,-98,20],[q*10,-95,23],[q*5,-98,22.6]],2.6,{plain:true}),open=(b,q)=>eye(b,q*10,-98,19,6,6.6,{pupil:[.4,.6,2.8,3.8]});
    f.skin('head','shutL',b=>closed(b,-1));f.skin('head','shutR',b=>closed(b,1));f.skin('head','openL',b=>open(b,-1));f.skin('head','openR',b=>open(b,1));
    f.skin('head','say',b=>ball(b,'#7a1f35',0,-76,25,5.4,4,4));
    f.skin('head','bell',b=>{b.add(new T.CylinderGeometry(4,11,17,20),'#ffc93c',{at:v(69,-119,-8)});b.add(new T.TorusGeometry(11,2,8,22),'#e8a52a',{at:v(69,-111,-8),turn:[Math.PI/2,0,0]});ball(b,'#b8782a',69,-107,-8,3.6);});
    f.skin('beard',null,b=>{b.add(carve([cap('',v(-8,-77,17),v(-3,-46,29),8,6,8),cap('',v(8,-77,17),v(4,-44,30),8,6,8),cap('',v(0,-74,21),v(1,-24,34),10,2.2,9)],2.2),snow);for(const q of [-6,1,7])cord(b,'#cdbfa8',[[q,-70,30],[q*.8,-54,36],[q*.4,-40,37]],1.4,{plain:true});});
    return f;
  }
  function draw(f,c,x,y,s,o={}){
    const t=o.t||0,m=o.mode||'sleep',down=m==='sleep'?1:0,b=Math.sin(t*(down?1.6:2.4))*1.8;
    f.move('body',0,b*.5);f.move('head',0,b+down*5,down*.1+Math.sin(t*1.1)*.025,down*.1+(o.nod||0));f.move('beard',0,0,Math.sin(t*1.3)*.04,-down*.12);f.j.head.position.z=down*9;
    f.r.armL.set([[-25,-70,4],[-41,-50,14],[-13,-31,36]]);f.r.armR.set([[25,-70,4],[41,-50,14],[13,-31,36]]);
    const R=m!=='sleep',L=m==='awake',say=o.talk&&Math.sin(t*15)>0;f.show({openL:L,openR:R,shutL:!L,shutR:!R,say,bell:o.bell});
    c.save();c.fillStyle='rgba(20,14,50,.24)';c.beginPath();c.ellipse(x,y,60*s,11*s,0,0,7);c.fill();c.restore();
    f.draw(c,x,y,s,o.flip);ibexBubble(c,x,y,s,o.bubble);
  }
  // ---------- the sand watchmen ----------
  function* makeWatch(chief){
    const f=new Figure({l:-62,r:74,t:chief?182:160,b:22},{yaw:-.2,pitch:.2}),sand='#d9a05e',pale='#e9bb7e',brass='#ffc93c';
    f.joint('base');f.joint('body','base',0,-34);f.joint('head','body',0,-94);f.joint('grain','body',0,-60);
    f.skin('base',null,b=>{ // he has no legs: the dune itself carries him
      b.add(carve([cap('',[0,2,0],[0,34,0],36,17,10),egg('',[-26,3,12],[24,9,20],8),egg('',[25,3,8],[26,10,22],8),egg('',[4,3,26],[24,8,16],8),egg('',[0,-20,0],[130,20,110],2,{cut:true})],2.4),sand);
      for(const [y,a,k] of [[-14,33,28],[-24,26,22]])cord(b,'#a8683c',Array.from({length:7},(_,i)=>{const q=-1.1+i*.36;return [Math.sin(q)*a,y+Math.sin(i*2)*1.5,Math.cos(q)*k];}),2,{plain:true});
    });yield;
    f.skin('body',null,b=>{ // the hourglass he guards
      for(const y of [-37,-90]){b.add(new T.CylinderGeometry(25,25,7,30),brass,{at:v(0,y,0)});b.add(new T.TorusGeometry(25,2.4,8,30),'#d98f2a',{at:v(0,y,0),turn:[Math.PI/2,0,0]});}
      b.add(new T.CylinderGeometry(4,20,24,26),'#fff1cc',{at:v(0,-52,0)});b.add(new T.CylinderGeometry(20,4,23,26),'#fff1cc',{at:v(0,-75.5,0)});
      b.add(new T.CylinderGeometry(9,20.6,12,26),'#e09a4a',{at:v(0,-46,0),glow:true,plain:true});b.add(new T.CylinderGeometry(15.6,8.6,9,26),'#e09a4a',{at:v(0,-75,.4),glow:true,plain:true});
      for(const q of [-1,1])for(const z of [-13,13])b.add(new T.CylinderGeometry(2,2,50,10),'#b8602f',{at:v(q*20,-63,z)});
    });yield;
    f.rope('body','armL',sand,12);f.rope('body','armR',sand,12);f.joint('handL','body');f.joint('handR','body');
    for(const n of ['handL','handR'])f.skin(n,null,b=>b.add(carve([egg('',[0,0,0],[8,7.4,7.4],4),egg('',[4,-4,4],[4.6,4,4],3)],1.5),pale));
    f.joint('staff','base',44,0);f.skin('staff',null,b=>{
      b.add(new T.CylinderGeometry(2.6,3.2,118,12),'#8a5a3a',{at:v(44,-59,6)});b.add(new T.CylinderGeometry(13,13,6,28),brass,{at:v(44,-124,6),turn:[Math.PI/2,0,0]});b.add(new T.CylinderGeometry(10,10,7,28),'#fff6dc',{at:v(44,-124,6.4),turn:[Math.PI/2,0,0],plain:true});
      cord(b,INKC,[[44,-124,11],[44,-131,11]],2,{plain:true});cord(b,INKC,[[44,-124,11],[49,-124,11]],2.2,{plain:true});ball(b,'#d8524a',44,-139,6,3.6);
    });yield;
    f.skin('head',null,b=>{
      b.add(carve([egg('',v(0,-107,0),[20,17,17],9),egg('',v(0,-97,2),[16,8,14],7)],2),pale);
      const cap_=chief?'#d8524a':'#b8602f';b.add(carve([egg('',v(0,-118,-1),[23,9,20],7),cap('',v(0,-118,-2),v(chief?3:0,chief?-164:-134,-3),17,chief?3:9,10)],2),cap_);
      b.add(new T.TorusGeometry(22,2.6,8,30),brass,{at:v(0,-116,-1),turn:[Math.PI/2,0,0],size:[1,.9,1]});ball(b,brass,chief?3:0,chief?-168:-146,-3,4.4);
      if(chief)for(const q of [-1,1])b.add(carve([cap('',v(q*2,-97,17),v(q*12,-95,15),4.4,4,4),cap('',v(q*12,-95,15),v(q*21,-101,10),4,1.4,4)],1.5),'#fff7e6');
      for(const [x,y] of [[-13,-98],[12,-114],[15,-104]])ball(b,'#b9783f',x,y,Math.sqrt(Math.max(0,1-(x/20)**2))*15,1.6,1.3,1.2,{plain:true});
    });
    f.joint('eyes','head',0,-106);f.skin('eyes',null,b=>{for(const q of [-1,1]){ball(b,'#3a2030',q*8,-106,15,5,6,3.4,{plain:true});ball(b,'#ffe07c',q*8,-106,17.4,2.8,3.8,2,{plain:true,glow:true});}});
    f.skin('grain',null,b=>b.add(new T.CylinderGeometry(1.4,1.4,20,8),'#e09a4a',{at:v(0,-56,3),glow:true,plain:true}));
    return f;
  }
  function drawWatch(f,c,x,y,s,o={}){
    const t=o.t||0,b=Math.sin(t*2)*1.6,m=o.m||0,blink=t%4.3<.13;
    f.move('base',0,0,0);f.move('body',0,b*.5,Math.sin(m||t*1.1)*(m?.05:.02));f.move('head',0,b,Math.sin(t*.9)*.05,0,(o.look||0)*.5);f.j.eyes.scale.y=blink?.12:1;f.move('eyes',(o.look||0)*3,0);
    f.r.armL.set([[-21,-82,4],[-37,-66,10],[-27,-48,22]]);f.move('handL',-25,-46);f.j.handL.position.z=24;
    f.r.armR.set([[21,-82,4],[36,-76,10],[44,-60+b,10]]);f.move('handR',44,-60+b);f.j.handR.position.z=10;f.move('staff',0,m?-Math.max(0,Math.sin(m))*5:0);
    c.save();c.fillStyle='#7c3f4a55';c.beginPath();c.ellipse(x,y+2,48*s,11*s,0,0,7);c.fill();c.restore();f.draw(c,x,y,s,o.flip);
  }
  function* makeMoment(){
    const f=new Figure({l:-34,r:34,t:30,b:26},{yaw:0,pitch:.1,ink:1.8});f.joint('body');
    f.skin('body',null,b=>{b.add(carve([egg('',[0,0,0],[4.6,9,4.6],3),egg('',[0,6,0],[5.4,5,5],3)],1.2),'#ffb53c');for(const q of [-1,1]){ball(b,INKC,q*2,-6.6,4.6,1.1,1.6,.8,{plain:true});cord(b,'#7a4a34',[[q*1.4,-10,1],[q*4,-17,2],[q*7,-18,2]],1.2);}});yield;
    for(const [n,q] of [['wl',-1],['wr',1]]){f.joint(n,'body');f.skin(n,null,b=>{
      b.add(new T.CylinderGeometry(12,12,2.4,26),'#ffc93c',{at:v(q*14,4*-1,0),turn:[Math.PI/2,0,0]});b.add(new T.CylinderGeometry(9.6,9.6,3,26),'#fff6dc',{at:v(q*14,-4,.3),turn:[Math.PI/2,0,0],plain:true,glow:true});
      cord(b,INKC,[[q*14,-4,2.4],[q*14,-10.5,2.4]],1.6,{plain:true});cord(b,INKC,[[q*14,-4,2.4],[q*14+4.6,-4,2.4]],1.8,{plain:true});});}
    return f;
  }
  function drawMoment(f,c,x,y,s,o={}){
    const t=o.t||0,a=Math.abs(Math.sin(t*(o.calm?5:13)))*1.15;f.move('body',0,0,Math.sin(t*2)*.12);f.move('wl',0,0,0,0,-a);f.move('wr',0,0,0,0,a);
    F.halo(c,x,y,46*s,'#ffe9a0aa',1);f.draw(c,x,y,s);
  }
  const plain=watchman,firefly=moment;F.load('watch0',()=>makeWatch(false));F.load('watch1',()=>makeWatch(true));F.load('moment',makeMoment);
  const guards=[0,1].map(i=>F.hook('watch'+i,plain,drawWatch));watchman=(c,x,y,s,o={})=>guards[o.chief?1:0](c,x,y,s,o);moment=F.hook('moment',firefly,drawMoment);
  F.load('ibex',make);ibex=F.hook('ibex',painted,draw);
  return {painted,plain,firefly};
})();
