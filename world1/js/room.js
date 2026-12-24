// Interiors: the three homes and their furniture, and the cabin in the forest.
window.Room=(()=>{
  const F=window.Forms,K=window.Sculpt,W3=window.Town;
  if(!F||!W3||!window.Props)return null;
  const {T,cap,egg,carve,Batch,slab,tube}=K,{puff,decal,trace,ball,cord,block,v,INKC,arc,Figure}=F,{mixed,still,LEAF}=W3;
  const drum=(r,h,n=20,r2=r)=>new T.CylinderGeometry(r2,r,h,n),add=(b,d,col,depth,o={})=>{const q=puff(d,depth,o);b.add(q.g,col,o);return q;},GOLD='#ffc93c',TILT=.3,deep=y=>y/Math.sin(TILT);
  const plate=(w,h,s,draw,depth=4,edge='#fffbe8')=>{const c=el0(w*s,h*s),g=c.getContext('2d');g.scale(s,s);g.translate(w/2,h/2);draw(g);const map=new T.CanvasTexture(c);map.anisotropy=8;return new Batch().add(slab([[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]],depth),edge).build({map});};

  // ---------- furniture ----------
  function* box(){const f=new Figure({l:-100,r:100,t:70,b:36},{pitch:.24,yaw:-.12});f.joint('b');f.skin('b',null,b=>{
      for(const z of [30,-26])block(b,'#c98f56',0,-16,z,124,34,4);for(const x of [-61,61])block(b,'#b87f48',x,-16,2,4,34,58);block(b,'#8a5a3a',0,-6,2,118,8,52,{plain:true});
      b.add(carve([egg('',v(-18,-14,2),[40,11,24],10),egg('',v(24,-13,4),[34,10,22],10)],3),'#e8c79c');b.add(slab([[-62,0],[62,0],[56,17],[-56,17]],3),'#d9a468',{at:v(0,-1,33),turn:[1.15,0,0]});for(const s of [-1,1])b.add(slab([[-28,0],[28,0],[24,24],[-24,24]],3),'#e8b98a',{at:v(s*63,-32,2),turn:[0,s*1.571,0],order:'YXZ'});for(let i=0;i<9;i++)block(b,'#a86f3c',-52+i*13,-17,32.4,1.6,26,.6,{plain:true});
    });const m=plate(46,20,5,g=>{g.fillStyle='#e8c79c';g.fillRect(-23,-10,46,20);text(g,'№ 42',0,0,15,'#8a5a3a',null);},2,'#e8c79c');m.position.set(0,17,33.4);f.j.b.add(m);return f;}
  function* cushion(){const f=new Figure({l:-100,r:100,t:70,b:36},{pitch:.24,yaw:-.1});f.joint('b');f.skin('b',null,b=>{const V=[cap('',v(-36,-19),v(36,-19),18,18,14,{flat:[[0,0,1],.55]}),egg('',v(0,-24,0),[44,16,24],12)];b.add(carve(V,2.6),'#ff7a90');b.add(tube(arc(0,0,1,0,6.283,30).map(([x,y])=>[x*66,19+Math.sin(x*9)*1,y*32]),2.2,60),'#d9536f');for(const x of [-1,1])for(const z of [-1,1]){ball(b,'#ffd23f',x*58,-19,z*22,6.5,6.5,6.5);for(let i=-1;i<2;i++)cord(b,'#ffd23f',[[x*60,-18,z*24],[x*66,-8+i,z*26+i*4]],2.2);}ball(b,'#d9536f',0,-26,8,5,3,5);});return f;}
  function* sofa(){const f=new Figure({l:-130,r:130,t:135,b:44},{pitch:.24,yaw:-.12});f.joint('b');f.skin('b',null,b=>{
      b.add(carve([cap('',v(-72,-62,-22),v(72,-62,-22),40,40,14,{flat:[[0,0,1],2.6]}),cap('',v(-70,-34,-20),v(70,-34,-20),30,30,14,{flat:[[0,0,1],2]})],3.4),'#3aa58f');});yield;f.skin('b',null,b=>{
      block(b,'#33937f',0,-20,6,170,26,58);for(const s of [-1,1]){b.add(carve([cap('',v(s*92,-52,-22),v(s*92,-52,34),16,17,8),cap('',v(s*92,-24,-22),v(s*92,-24,34),15,16,10)],3),'#33937f');b.add(drum(12,3,20),'#54c4ac',{at:v(s*92,-52,52),turn:[Math.PI/2,0,0]});b.add(carve([cap('',v(s*37-22,-41,6),v(s*37+22,-41,6),13,13,8,{flat:[[0,0,1],.42]})],2.6),'#54c4ac');for(const z of [-24,28])b.add(drum(5,10,12,7),'#6b3a1c',{at:v(s*80,-4,z)});}
      const p=carve([egg('',[0,0,0],[19,17,9],6)],2);b.add(p,GOLD,{at:v(-46,-70,20),turn:[-.25,.2,.2]});b.add(p,'#ff7a90',{at:v(48,-68,20),turn:[-.25,-.2,-.25],size:.9});for(const x of [-46,0,46])ball(b,'#26796a',x,-78,-6,3.6,3.6,2.4);});return f;}
  function* royal(){const f=new Figure({l:-125,r:125,t:178,b:50},{pitch:.24,yaw:-.12});f.joint('b');f.skin('b',null,b=>{
      const q=add(b,'M-92 -6 L-92 -84 Q-90 -128 -46 -128 Q0 -146 46 -128 Q90 -128 92 -84 L92 -6Z','#8b2f6b',11,{round:.25,z:-34});add(b,'M-76 -44 L-76 -82 Q-72 -112 -42 -113 Q0 -126 42 -113 Q72 -112 76 -82 L76 -44Z','#c24d95',12,{round:.35,z:-28});for(let i=0;i<9;i++){const x=(i%5-2)*28+(i>4?14:0),y=i>4?-88:-64;ball(b,GOLD,x,y,-15,3.6,3.6,2.4);}
      b.add(tube([[-91,84,-30],[-88,108,-29],[-70,126,-28],[-46,130,-28],[0,146,-28],[46,130,-28],[70,126,-28],[88,108,-29],[91,84,-30]],3.6,50),GOLD);});yield;f.skin('b',null,b=>{
      block(b,'#a83a63',0,-16,14,184,26,84);b.add(carve([cap('',v(-74,-32,14),v(74,-32,14),18,18,10,{flat:[[0,0,1],.4]})],3.4),'#ffe6f3');b.add(carve([cap('',v(-70,-27,34),v(74,-27,34),19,19,10,{flat:[[0,0,1],.62]})],3.4),'#e0567a');b.add(tube([[-88,34,24],[-30,45,22],[30,45,22],[92,34,24]],4,30),'#ffe6f3');
      for(const s of [-1,1]){b.add(carve([egg('',v(s*42,-54,-8),[32,14,15],7)],2.4),'#fff6fb');for(const z of [-30,56]){b.add(drum(6.4,z<0?72:58,14),GOLD,{at:v(s*90,z<0?-36:-29,z)});ball(b,'#ffe58a',s*90,z<0?-76:-62,z,9,9,9);}}
      const cr=puff('M-20 -2 L-24 -24 L-11 -13 L0 -30 L11 -13 L24 -24 L20 -2Z',7,{round:.3});b.add(cr.g,GOLD,{at:v(0,-138,-28)});for(const [x,y] of [[-24,-26],[0,-32],[24,-26]])ball(b,'#ff7a90',x,y-138,-28,4,4,4);for(const x of [-10,0,10])ball(b,x?'#5fd0e8':'#e2314f',x,-146,-20.6,3,3,2);for(let i=0;i<4;i++)ball(b,GOLD,-60+i*40,-20,60,4,4,3);});return f;}
  function* stove(){const f=new Figure({l:-60,r:60,t:215,b:26},{pitch:.22,yaw:-.3});f.joint('b');f.joint('fire','b',0,-30);f.skin('b',null,b=>{
      b.add(drum(8,116,18),'#4b4764',{at:v(0,-132,-6)});for(const y of [-92,-134,-176])b.add(new T.TorusGeometry(8.4,2.2,7,20),'#6d6a86',{at:v(0,y,-6),turn:[Math.PI/2,0,0]});b.add(carve([cap('',v(0,-24,0),v(0,-58,0),30,30,8,{flat:[[1,0,0],1.05]}),egg('',v(0,-40,0),[33,31,27],10)],2.6),'#5d5a78');
      b.add(drum(35,6,28),'#4b4764',{at:v(0,-76,0),size:[1,1,.86]});b.add(drum(12,2,20),'#2b2643',{at:v(8,-80,6)});block(b,'#2b2643',0,-42,25,52,40,8);block(b,'#ff8a2e',0,-41,28.4,42,30,3,{glow:true,plain:true});for(const s of [-1,1]){for(const z of [16,-16])b.add(drum(3.4,12,10,5),'#2b2643',{at:v(s*23,-3,z)});}ball(b,GOLD,31,-42,30,4,4,4);
      b.add(carve([egg('',v(-14,-88,2),[12,9,11],4),cap('',v(-4,-90,4),v(5,-96,7),3.4,2.2,3)],1.6),'#d8344e');b.add(new T.TorusGeometry(9,1.6,7,20,3.14),'#2b2643',{at:v(-14,-94,2)});});
    f.skin('fire',null,b=>{for(const [x,h,c] of [[-9,17,'#ff5b2e'],[9,15,'#ff5b2e'],[0,24,'#ffd23f'],[1,13,'#fff3b0']])b.add(puff(`M-8 0 Q-9 ${-h*.5} 0 ${-h} Q9 ${-h*.5} 8 0Z`,2).g,c,{at:v(x,-28,31+(c==='#fff3b0'?1.6:c==='#ffd23f'?.8:0)),glow:true,plain:true});for(const x of [-13,-1,12])cord(b,'#2b2643',[[x,-28,33],[x,-55,33]],2,{plain:true});});return f;}
  function* tv(){const f=new Figure({l:-75,r:75,t:130,b:26},{pitch:.2,yaw:0});f.joint('b');f.skin('b',null,b=>{
      block(b,'#8a5a3a',0,-14,0,96,15,44);for(const s of [-1,1])for(const z of [15,-15])b.add(drum(3.4,9,10,4.4),'#6b3a1c',{at:v(s*38,-3,z)});b.add(carve([cap('',v(-22,-52),v(22,-52),29,29,8,{flat:[[0,0,1],1.35]}),egg('',v(0,-52,-12),[33,24,18],8)],2.4),'#d8344e');
      add(b,'M-32 -73 Q-6 -78 20 -73 Q23 -52 20 -31 Q-6 -27 -32 -31 Q-35 -52 -32 -73Z','#2b2643',5,{z:18,round:.3});for(const y of [-66,-52])b.add(drum(4.6,5,14),GOLD,{at:v(31,y,20),turn:[Math.PI/2,0,0]});for(let i=0;i<3;i++)block(b,'#7a1f35',31,-40+i*4,21,10,1.6,1.6,{plain:true});
      cord(b,INKC,[[0,-80,-4],[-18,-106,-8]],3);cord(b,INKC,[[0,-80,-4],[20,-104,-8]],3);ball(b,GOLD,-18,-107,-8,3.4);ball(b,GOLD,20,-105,-8,3.4);b.add(drum(9,5,16,6),'#2b2643',{at:v(0,-80,-4)});});return f;}
  const wave=x=>6+Math.abs(Math.sin((x+190)/190*Math.PI))*18;
  function* lamp(){const f=new Figure({l:-205,r:205,t:24,b:58},{pitch:.05,yaw:0,ink:1.9});f.joint('b');f.skin('b',null,b=>cord(b,INKC,Array.from({length:27},(_,i)=>{const x=-190+i*14.6;return [x,wave(x)-3,0];}),2.6));
    for(const s of [0,1])for(const on of [0,1])f.skin('b',(on?'on':'off')+s,b=>{for(let i=s;i<13;i+=2){const x=-180+i*30,y=wave(x);b.add(drum(3.6,6,10),'#2b2643',{at:v(x,y,2)});ball(b,on?['#ff7b72','#ffdc62','#7fecc0','#7accff'][i%4]:['#b54a4c','#b8923a','#4a9c7c','#3f88b8'][i%4],x,y+9,2,6.4,8.4,6.4,{glow:on});}});return f;}
  function* disco(){const f=new Figure({l:-45,r:45,t:75,b:70},{pitch:.05,yaw:0});f.joint('b');f.joint('s','b',0,26);f.skin('b',null,b=>{cord(b,INKC,[[0,-62,0],[0,-2,0]],3.4);b.add(drum(7,6,14),'#8f8aa0',{at:v(0,-3,0)});});
    f.skin('s',null,b=>{ball(b,'#8f9ac8',0,26,0,27,27,27);const g=new T.BoxGeometry(1,1,1);for(let r=0;r<9;r++){const e=(r-4)*.36,c=Math.cos(e),n=Math.max(5,Math.round(c*17));for(let i=0;i<n;i++){const a=i/n*6.283;b.add(g,['#ffffff','#9fb4ff','#ff9fd0','#8fe3cf','#cfd8f7'][(i*3+r*2)%5],{at:v(Math.sin(a)*c*27.4,26-Math.sin(e)*27.4,Math.cos(a)*c*27.4),turn:[-e,a,0],order:'YXZ',size:[8.2,8,1.4],plain:true});}}});return f;}
  function* poster(){const f=new Figure({l:-55,r:55,t:112,b:16},{pitch:0,yaw:0,ink:2});f.joint('b');const m=plate(72,96,5,g=>{g.fillStyle='#ffd86b';g.fillRect(-36,-48,72,96);g.translate(0,48);drawCat(g,'guuba',0,-12,.38,{noShadow:true,pose:guubaDance(.13)});text(g,'ШУМБА',0,-86,13,'#ff5b5b',null);},2.5,'#e8bb4a');m.position.set(0,48,0);f.j.b.add(m);f.skin('b',null,b=>{for(const [x,y] of [[-31,-91],[31,-91],[-31,-5],[31,-5]])ball(b,'#e2483d',x,y,3,3,3,2.4);});return f;}
  const items={box,cushion,sofa_rug:sofa,royal,stove,tv,lamp,disco,poster};for(const k in items)F.load('item:'+k,items[k]);
  const pose={
    stove(f,t){f.j.fire.scale.set(1,1+.16*Math.sin(t*9)+.07*Math.sin(t*17),1);},
    lamp(f,t){const q=(t*2|0)%2;f.show({on0:!q,off0:q,on1:q,off1:!q});},
    disco(f,t){f.j.s.rotation.y=t*.8;}
  };
  const paintedItem=drawItem;
  drawItem=(c,id,t=0)=>{
    const key='item:'+id,thumb=c!==cx;if(!items[id]||(thumb?(Models.want(key),!Models.ready[key]||K.gl.isContextLost()):!Models.use(key,c,1)))return paintedItem(c,id,t);
    Models.attempt(()=>{const f=F.figures[key];pose[id]?.(f,t);f.draw(c,0,0,1);
      if(id==='tv'){c.save();c.beginPath();c.roundRect(-31,-75,51,43,7);c.fillStyle=(t*2|0)%2?'#8fd8ff':'#b9f0d2';c.fill();c.clip();drawCat(c,'har',-6,-33,.19,{noShadow:true,pose:harDance(t)});c.globalAlpha*=.3;c.fillStyle='#fff';c.beginPath();c.moveTo(-31,-60);c.lineTo(-14,-76);c.lineTo(-4,-76);c.lineTo(-31,-48);c.fill();c.restore();}
      if(id==='stove')F.halo(c,0,-40,64,'#ff8a2e',.35+.08*Math.sin(t*9));
      if(id==='disco')for(let i=0;i<5;i++)F.halo(c,Math.sin(t*.8+i*1.26)*90,40+i*42,16,['#ff9fd0','#9fb4ff','#8fe3cf'][i%3],.5);
    },()=>paintedItem(c,id,t));
  };

  // ---------- the three homes ----------
  const rug=(b,y,rx,ry,cols)=>{const z=deep(y);cols.forEach(([k,col],i)=>b.add(drum(1,4+i*1.4,48),col,{at:[0,2+i*.7,z],size:[rx*k,1,deep(ry)*k],plain:i>0}));for(let i=0;i<44;i++){const a=i/44*6.283,q=b;q.add(new T.BoxGeometry(3,1.6,9),'#ffe3a3',{at:[Math.sin(a)*(rx+3),1.4,z+Math.cos(a)*(deep(ry)+3)],turn:[0,a,0],plain:true});}};
  function* room(o){
    const {home,L,R,Top,lv,nest,sofa,night}=o,h=HOMES[home],g=new T.Group(),b=new Batch(),signs=[],w=R-L,N=12,hi=Top/Math.cos(TILT)+40;
    const hole=home===2,band=(y0,y1,x0,x1,col)=>block(b,col,(x0+x1)/2,-(y0+y1)/2,-8,x1-x0,y1-y0+.4,12,{plain:true});
    const tint=u=>'#'+mixc(hex(h.wall),hex(h.wall2),u).map(n=>Math.round(n).toString(16).padStart(2,'0')).join('');
    if(!hole)for(let i=0;i<N;i++)band(hi*i/N,hi*(i+1)/N,L-10,R+10,tint(i/N));
    if(home===0){ // quilted lining, a button for a window
      for(let y=-26,i=0;y>-hi+6;y-=34,i++){for(let x=L-40+(i%2)*22;x<R+30;x+=44)b.add(PAD,i%2?'#ffd3d3':'#ffe2dc',{at:v(x,y,-1),size:[25,19,11],plain:false});yield;}
      for(const x of [-140,140])for(let i=0;i<hi/17;i++){const q=y=>x*(1+.15*Math.sin(Math.min(1,y/hi)*3.14)),y=i*17;b.add(tube([[q(y),y+4,12],[q(y+10),y+13,12]],2.3,3),'#ffffff',{plain:true});}
      const Y=-262;b.add(new T.TorusGeometry(45,9,12,48),'#ffe9b0',{at:v(0,Y,10)});b.add(drum(40,4,40),night?'#4a3f8f':'#8fd0ff',{at:v(0,Y,7),turn:[Math.PI/2,0,0],plain:true,glow:true});if(night){ball(b,'#fff2b8',14,Y-16,10,8,8,1,{plain:true,glow:true});for(const [x,y] of [[-20,-14],[-8,20],[22,12],[-26,8]])ball(b,'#ffffff',x,Y+y,10,1.7,1.7,1,{plain:true,glow:true});}else for(const [x,y,r] of [[-14,6,9],[-4,3,11],[8,7,8]])ball(b,'#ffffff',x,Y+y,10,r,r*.7,1,{plain:true,glow:true});
      for(const [x,y] of [[-14,-14],[14,-14],[-14,14],[14,14]])b.add(drum(6,5,16),'#ffe9b0',{at:v(x,Y+y,13),turn:[Math.PI/2,0,0]});for(const [p,q] of [[[-14,-14],[14,14]],[[14,-14],[-14,14]]])cord(b,'#f7f3e6',[[p[0],Y+p[1],17],[0,Y,19],[q[0],Y+q[1],17]],3.4);b.add(carve([egg('',v(0,Y+50,14),[34,5,9],4)],2),'#ffffff');
    }else if(home===1){ // the inside of a shoebox
      for(let x=Math.ceil(L/22)*22,i=0;x<R;x+=22,i++){b.add(new T.CylinderGeometry(8,8,hi,8,1),i%2?'#cf9850':'#d9a45c',{at:v(x,-hi/2,-6),size:[1,1,.6],plain:true});if(i%12===11)yield;}
      const m=plate(150,84,5,g=>{g.fillStyle='#fff';g.fillRect(-75,-42,150,84);text(g,'ТҮРЭЭС',0,-18,24,'#d8344e',null);text(g,'№ 42',0,14,26,OUT,null);g.strokeStyle='#d8344e';g.lineWidth=8;g.beginPath();g.moveTo(-70,36);g.lineTo(70,-36);g.stroke();},3,'#ffffff');m.position.set(-75,258,4);m.rotation.z=.03;signs.push(m);for(const x of [-142,-8])ball(b,'#8f8aa0',x,-292,8,4,4,3);
      const k={b};W3.win(k,60,-290,84,84,{z:()=>2},1,1);block(b,'#b87f48',0,-hi*.985,4,w+20,20,20);for(const x of [L+30,R-46])b.add(new T.BoxGeometry(18,hi,2),'#ecd6a4',{at:v(x,-hi/2,2),plain:true});
    }else{ // a panorama over the town, panelled walls
      const x0=-178,x1=178,y0=104,y1=336;for(let i=0;i<N;i++){const a=hi*i/N,e=hi*(i+1)/N;if(e<=y0||a>=y1)band(a,e,L-10,R+10,tint(i/N));else{band(a,e,L-10,x0,tint(i/N));band(a,e,x1,R+10,tint(i/N));if(a<y0)band(a,y0,x0,x1,tint(i/N));if(e>y1)band(y1,e,x0,x1,tint(i/N));}}
      for(const [x,y,W_,H_] of [[0,y0,372,12],[0,y1,372,12],[x0,(y0+y1)/2,12,y1-y0],[x1,(y0+y1)/2,12,y1-y0],[0,(y0+y1)/2,8,y1-y0]])block(b,'#ffd23f',x,-y,2,W_,H_,14);for(const x of [x0,x1])for(const y of [y0,y1])ball(b,'#fff0b0',x,-y,8,10,10,8);block(b,'#ffe58a',0,-y0+6,10,390,8,24);
      for(let x=Math.ceil(L/64)*64;x<R;x+=64){block(b,'#ffb0b8',x,-46,0,50,64,6);block(b,'#ff8a96',x,-46,3,38,52,5);}block(b,'#ffd23f',0,-88,2,w+20,5,8);
      for(const s of [-1,1]){const x=s*186;b.add(puff(`M-22 -250 Q-26 -120 -14 0 Q4 6 22 0 Q12 -110 24 -250Z`,12,{round:.4,step:7}).g,'#8b2f6b',{at:v(x,-y0+14,14)});b.add(new T.TorusGeometry(17,3.4,8,24),'#ffd23f',{at:v(x,-y0-70,16),turn:[Math.PI/2,0,0]});}b.add(drum(5,430,14),'#ffd23f',{at:v(0,-y1-18,16),turn:[0,0,Math.PI/2]});
    }
    yield;block(b,mixed(h.wall2,-.15),0,-7,2,w+20,14,12);
    // floorboards run toward the viewer
    const D=1150;for(let x=L-10,i=0;x<R+10;x+=38,i++){const col=[h.floor,mixed(h.floor,-.07),mixed(h.floor,.12)][(i*7)%3];b.add(new T.BoxGeometry(37,4,D),col,{at:[x+19,-2,D/2],plain:true});block(b,mixed(h.floor,-.35),x+38,1,D/2,1.6,1,D,{plain:true});for(const z of [40+(i*97)%160,420+(i*61)%200]){block(b,mixed(h.floor,-.35),x+19,.4,z,37,1,3,{plain:true});}}yield;
    if(nest&&home===0){for(const [x,y,W_] of [[62,-30,46],[-74,4,56],[84,6,60]]){const z=y<0?24:deep(y)+34;block(b,'#c98f56',x,-17,z,W_,34,36);block(b,'#e8c79c',x,-17,z,8,35,37,{plain:true});b.add(slab([[-W_/2,0],[W_/2,0],[W_/2-4,13],[-W_/2+4,13]],2),'#e8b98a',{at:[x,34,z+18],turn:[.9,0,0]});}
      b.add(carve([cap('',v(-94,-40,46),v(-72,-37,50),9,8,6),cap('',v(-72,-37,50),v(-54,-36,58),8,9,6)],2),'#d8344e');b.add(drum(9.5,9,16),'#fff',{at:v(-103,-40,45),turn:[0,0,1.45]});}
    if(sofa)rug(b,62,176,34,[[1,'#d8344e'],[.84,'#ffd23f'],[.78,'#d8344e'],[.4,'#ffd23f'],[.34,'#b52a43']]);else if(lv>=2){rug(b,48,158,36,[[1,'#8d3751'],[.92,'#f5b869'],[.87,'#bb4b5e'],[.5,'#f5b869'],[.45,'#a23f58']]);}
    if(lv>=3){const p=[];for(let i=0;i<=16;i++){const x=-196+i*24.5;p.push([x,317-43*(1-(x/196)**2)+36,20]);}b.add(tube(p,1.8,60),'#57334a');for(let i=-7;i<=7;i++){const x=i*26,y=353-43*(1-(x/196)**2);b.add(drum(3,6,10),'#57334a',{at:[x,y-3,20]});ball(b,i%2?'#ffe594':'#fff6c6',x,-y+12,20,5.6,8.6,5.6,{glow:true});}}
    if(lv>=4)for(const s of [-1,1]){const at=v(s*55,-20,38),turn=[-.22,s*-.15,s*-.05];b.add(CUSH(),'#367d83',{at,turn});b.add(puff('M-26 -16 Q0 -22 26 -16 Q30 0 26 16 Q0 22 -26 16 Q-30 0 -26 -16Z',3).g,'#65b7ae',{at:[at[0],at[1],at[2]+11],turn,plain:true});if(lv>=6)ball(b,'#ffda77',s*55,-20,53,6,6,4);}
    if(lv>=7)for(const s of [-1,1]){const x=s*110,z=70;b.add(drum(13,27,20,16),'#c56846',{at:[x,14,z]});b.add(new T.TorusGeometry(15.6,3.4,8,24),'#d97a54',{at:[x,27,z],turn:[Math.PI/2,0,0]});for(let i=0;i<11;i++){const a=i*2.4,e=.35+(i%4)*.16;b.add(LEAF,i%3?'#56a883':'#74c79c',{at:[x+Math.sin(a)*12*e*1.6,38+(i%4)*6,z+Math.cos(a)*10*e*1.6],turn:[Math.cos(a)*.5,0,1.57-Math.sin(a)*e*1.4],size:[17,6.4,2.6]});}if(lv>=8){ball(b,GOLD,x,-62,z,9,9,9);ball(b,'#fff3b0',x-3,-65,z+6.6,2.4,2.4,2,{plain:true,glow:true});}}
    yield;g.add(b.build({rough:.5}),...signs);
    const bottom=o.bottom,q=still(g,{l:L,r:R,t:Top,b:bottom},Math.min(2,o.px),TILT,2.2);kept.unshift([o.key,q]);if(kept.length>4){kept.pop()[1].width=0;}
  }
  const PAD=new T.SphereGeometry(1,14,9);let cush;const CUSH=()=>cush||(cush=carve([cap('',[-22,0,0],[22,0,0],23,23,10,{flat:[[0,0,1],1.7]}),egg('',[0,0,0],[33,25,13],8)],2.6));
  const kept=[],asked=new Set();
  function back(c,o){
    const lv=level(),L=-Math.ceil(-o.L/40)*40,R=Math.ceil(o.R/40)*40,Top=Math.ceil(-o.Tp/40)*40,bottom=Math.ceil((H/o.Z+o.Tp)/40)*40,night=skyGlow()>.5,nest=S.home===0&&!!S.nest,sofa=!!has('sofa_rug'),px=Math.round(Math.min(2,o.Z*DPR)*4)/4;
    const key=['room',S.home,L,R,Top,bottom,lv,night,nest,sofa,px].join(),m=kept.find(q=>q[0]===key);
    if(!m){if(!Models.ready[key]||asked.has(key)){asked.add(key);if(Models.ready[key]){delete Models.ready[key];}Models.plan(key,()=>room({key,home:S.home,L,R,Top,bottom,lv,night,nest,sofa,px}));}Models.use(key,c,1);
      const near=kept.find(q=>q[0].split(',').slice(0,6).join()===key.split(',').slice(0,6).join());if(!near)return false;return paint(c,near[1],o,L,R,Top,bottom,lv);} // keep the old room up while a new cushion or lamp is being built
    if(!Models.use(key,c,1))return false;return paint(c,m[1],o,L,R,Top,bottom,lv);
  }
  function paint(c,img,o,L,R,Top,bottom,lv){
    const t=o.T;
    if(S.home===2){c.fillStyle='#2e2766';c.fillRect(-178,-324,356,226);c.fillStyle='#fff';for(let i=0;i<20;i++){c.globalAlpha=.6+.4*Math.sin(t*2+i);c.beginPath();c.arc(-170+(i*71)%340,-314+(i*31)%90,1.7,0,7);c.fill();}c.globalAlpha=1;
      Home.bt=Home.bt||[['#b5654a','#8a4433'],['#4f9f83','#35735f'],['#c98bb0','#9a5f86'],['#6f86c4','#4c5f97']].map(k=>sprite(110,150,g=>{g.translate(0,4);PAINT.boot(g,110,142,{c:k[0],d:k[1]});}));c.save();c.beginPath();c.rect(-176,-322,352,222);c.clip();disc(c,0,-60,240,66,'#dfe9f8',0);Home.bt.forEach((q,i)=>c.drawImage(q,-172+i*88,-228+(i%2)*18,96,131));c.restore();}
    c.drawImage(img,L,-Top,R-L,Top+bottom);
    const g=c.createLinearGradient(0,0,0,240);g.addColorStop(0,'#2a1e4400');g.addColorStop(1,'#2a1e44e6');c.fillStyle=g;c.fillRect(L,0,R-L,bottom);
    if(lv>=3)for(let i=-7;i<=7;i++){const x=i*26,y=337-43*(1-(x/196)**2);F.halo(c,x,-y+4,22,'#ffb641',.38+.14*Math.sin(t*2+i));}
    if(lv>=5){const q=c.createRadialGradient(0,-10,10,0,-10,230);q.addColorStop(0,'#ffcf6a4d');q.addColorStop(1,'#ffb03700');c.fillStyle=q;c.fillRect(-230,-240,460,460);}
    return true;
  }

  // ---------- the forest cabin's room ----------
  function* cabin(hot){
    const g=new T.Group(),b=new Batch(),P=.16,X=x=>x-190;
    for(let i=0;i<7;i++){b.add(drum(9.4,392,14),i%2?'#855039':'#925a40',{at:[0,120-i*17,-9],turn:[0,0,Math.PI/2]});}for(let i=0;i<24;i++)b.add(new T.BoxGeometry(16,4,260),['#ad6947','#a3613f','#b87350'][i*5%3],{at:[-196+i*17,-2,120],plain:true});yield;
    const wx=-4,wy=76;block(b,'#253955',wx,-wy,1,84,56,3,{plain:true});for(const [x,y,w,h] of [[0,30,98,8],[0,-30,98,8],[-46,0,8,66],[46,0,8,66]])block(b,'#553947',wx+x,-wy-y,4,w,h,10);block(b,'#553947',wx,-wy,4,4.4,56,6);ball(b,'#fff4b2',wx+22,-wy-9,3,10,10,1,{plain:true,glow:true});for(let i=0;i<14;i++)ball(b,'#fafaff',wx-36+i*5.4,-wy-20+i*17%42,3,1.2,1.2,.6,{plain:true,glow:true});b.add(carve([egg('',[wx,wy-24,7],[38,4,5],4)],2),'#f5f8ff');
    for(const s of [-1,1])b.add(puff('M-10 -34 Q-14 0 -6 34 L10 34 Q6 0 12 -34Z',4,{step:3}).g,'#bb4954',{at:[wx+s*42,wy,9]});yield;
    const sx=-138;b.add(drum(8,74,16),'#424053',{at:[sx+8,102,14]});b.add(carve([cap('',[sx-16,38,24],[sx+16,38,24],33,33,8,{flat:[[0,0,1],1.4]}),egg('',[sx,36,24],[38,32,25],8)],2.6),'#534856');block(b,'#231f36',sx,-32,46,54,36,8);for(const x of [-26,26])b.add(drum(4,10,10,5),'#2b2643',{at:[sx+x,4,30]});b.add(drum(37,5,26),'#645868',{at:[sx,70,24],size:[1,1,.7]});
    if(hot)for(const [x,h,c,z] of [[-14,20,'#fc6c39',50.6],[14,19,'#fc6c39',50.6],[0,28,'#ffdc58',51.4],[1,15,'#fff3b0',52.4]])b.add(puff(`M-10 0 Q-11 ${-h*.5} 0 ${-h} Q11 ${-h*.5} 10 0Z`,2).g,c,{at:[sx+x,18,z],glow:true,plain:true});else for(const x of [-9,5])b.add(drum(4.6,30,10),'#7d4030',{at:[sx+x,21,51],turn:[0,0,1.4]});
    const z=112;for(const [k,c,h] of [[1,'#8d3751',3],[.88,'#f5b869',4],[.8,'#bb4954',5],[.42,'#f5b869',6],[.36,'#a23f58',7]])b.add(drum(1,h,44),c,{at:[0,h/2,z],size:[96*k,1,74*k],plain:k<1});yield;
    const tx=133;block(b,'#df9763',tx,-39,40,92,7,54);for(const x of [-36,36])for(const q of [18,60])b.add(drum(4,38,12),'#643b37',{at:[tx+x,18,q]});b.add(drum(17,5,24,20),'#8fc4d8',{at:[tx,45,42]});b.add(drum(12,2,20),'#fff3e2',{at:[tx,48,42],plain:true});
    g.add(b.build());cabins[hot]=still(g,{l:-190,r:190,t:109,b:46},2.4,P,2);
  }
  const cabins={};for(const k of [0,1])Models.plan('cabin'+k,()=>cabin(k));
  const enterForest=Forest.enter;Forest.enter=function(...a){for(const k of [0,1])Models.want('cabin'+k);return enterForest.apply(this,a);};
  const paintedCabin=camp.room;camp.room=function(c){const k=S.groveHeat?1:0;if(!cabins[k]||K.gl.isContextLost()){Models.want('cabin'+k,true);return paintedCabin.call(this,c);}
    c.scale(2,2);c.drawImage(cabins[k],0,-11,380,155);if(k)F.halo(c,52,82,70,'#ff9832',.55);drawCat(c,'hero',149,112,.42,{act:'sit',t:0});drawCat(c,'har',232,113,.4,{t:0,flip:true,pose:{mouth:'smile'}});text(c,S.groveMeal?'🥣':'🍲',322,60,32);};
  return {back,painted:paintedItem,kept,items};
})();
