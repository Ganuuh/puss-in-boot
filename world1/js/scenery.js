// Places seen up close: Grandma's bun counter, the night stall, Har's cage and the landmarks of Mirror Forest.
// Each piece is modelled at the size and spot of its painting, and the painting stays until the model is ready.
window.Scenery=(()=>{
  const F=window.Forms,K=window.Sculpt,W3=window.Town,P=window.Props;
  if(!F||!W3||!P)return null;
  const {T,cap,egg,carve,Batch,slab}=K,{puff,ball,cord,block,v,Figure,INKC}=F,{mixed,still}=W3,ready=P.ready;
  const drum=(r,h,n=20,r2=r)=>new T.CylinderGeometry(r2,r,h,n),flat={turn:[Math.PI/2,0,0]};
  const live=()=>!K.gl.isContextLost();
  const plan=(key,w,h,ox,oy,pitch,yaw,fn,ink)=>Models.plan('p:'+key,function*(){ // built around its own foot, unlike the sprites in props.js
    const b=new Batch(),g=new T.Group();yield* fn(b);g.add(b.build({rough:.8}));g.rotation.y=yaw;yield;ready[key]=still(g,{l:-ox,r:w-ox,t:oy,b:h-oy},2.4,pitch,ink||2.4);});
  const has=(key,c)=>Models.use('p:'+key,c,1)&&ready[key];

  // ---------- Grandma's bun counter: spr() looks these up by name ----------
  plan('shopbg',560,300,0,300,0,0,function*(b){
    for(let i=0;i<10;i++)block(b,['#8a4a2c','#7f4327','#935031'][i%3],-22+i*62+31,-150,-26,60,304,8);yield;
    for(const x of [60,440]){block(b,'#b8713a',x+13,-144,-8,94,11,30);for(const s of [-32,58])b.add(slab([[-5,0],[5,0],[5,-22],[-5,-8]],22),'#8a5227',{at:v(x+s,-138,-10)});
      for(let i=0;i<3;i++){const X=x-13+i*28,c=['#d98a2a','#4f9f83','#c2402f'][i];b.add(carve([cap('',v(0,-9),v(0,-17),11,10,5),cap('',v(0,-25),v(0,-30),7,7,4)],1.8),c,{at:v(X,-150,-6)});b.add(drum(8.4,5,16),'#fff0d4',{at:v(X,-183,-6)});ball(b,'#fff8e8',X-4,-166,4.4,1.8,4.6,1,{plain:true});}}
  });
  plan('shopfg',560,320,0,320,.0,0,function*(b){
    for(const [y,h,c] of [[-265,58,'#a8652f'],[-206,54,'#9c5b29'],[-153,48,'#ad6b34'],[-110,40,'#a06030']])block(b,c,280,y,0,552,h-2,16);yield;
    for(const x of [26,190,370,534])block(b,'#8a5227',x,-196,9,18,206,6);for(const x of [26,190,370,534])for(const y of [-274,-206,-120])ball(b,'#c3c9de',x,y,13,3.6,3.6,2.4);
    b.add(carve([cap('',v(12,-300),v(548,-300),12,12,3,{flat:[[0,0,1],1.2]})],3.4),'#d99a4e');block(b,'#fff0cf',280,-287,15,540,3,1,{plain:true});
  });
  plan('shopaw',560,110,0,110,0,0,function*(b){
    const n=11,A=552/n;for(let i=0;i<n;i++){const x=4+i*A,c=i%2?'#fff0d8':'#e2483d';b.add(puff(`M${x+.6} -106 L${x+A-.6} -106 L${x+A-.6} -40 Q${x+A/2} -4 ${x+.6} -40Z`,7,{round:.3,step:5}).g,c,{at:[0,0,Math.sin(i*2.1)*1.5]});cord(b,mixed(i%2?'#fff0d8':'#e2483d',-.25),[[x+3,-44,8],[x+A/2,-35,9.4],[x+A-3,-44,8]],2,{plain:true});}
    b.add(drum(6,556,14),'#8a5227',{at:v(280,-105,5),turn:[0,0,Math.PI/2]});
  });
  Models.plan('p:mukh',function*(){const b=BLD.find(q=>q.id==='stall'),m=window.Places.stall(b),g=new T.Group(),s=300/b.w;yield;m.move();g.add(m.group);g.scale.set(s,s,s);ready.mukh=still(g,{l:-165,r:165,t:246,b:24},2,.2);});

  // ---------- cage 13 ----------
  plan('bar',24,200,12,200,0,0,function*(b){b.add(drum(5.6,206,18),'#c3cbe8',{at:[0,100,0]});b.add(drum(1.3,206,8),'#ffffff',{at:[-2.4,100,4.6],plain:true});});
  plan('darkbar',24,200,12,200,0,0,function*(b){b.add(drum(5,206,18),'#4a4178',{at:[0,100,0]});});
  plan('lock',60,70,30,40,.05,-.2,function*(b){b.add(new T.TorusGeometry(11,3,10,24,Math.PI),'#c3cbe8',{at:[0,13,0]});for(const s of [-1,1])b.add(drum(3,8,10),'#c3cbe8',{at:[s*11,10,0]});b.add(puff('M-15 -10 Q-15 -13 -12 -13 L12 -13 Q15 -13 15 -10 L15 14 Q15 18 11 18 L-11 18 Q-15 18 -15 14Z',7,{round:.25}).g,'#ffc93c');ball(b,'#17122b',0,0,8,3.4,3.4,2,{plain:true});block(b,'#17122b',0,6,8,3,9,3,{plain:true});});
  const post=(c,key,x,a,z,w=24)=>c.drawImage(ready[key],x-w/2,a,w,z-a);
  const back=cageBack;cageBack=function(c,R,up,dn,t){back.call(this,c,R,up,dn,t);if(!live()||!has('darkbar',c))return;for(let x=30;x<R+30;x+=60)for(const s of [-1,1])post(c,'darkbar',s*x,-up,-46);};
  const front=cageFront;cageFront=function(c,R,up){front.call(this,c,R,up);const ok=[has('bar',c),has('lock',c)];if(!live()||!ok[0]||!ok[1])return;
    for(let x=186;x<R+40;x+=42)for(const s of [-1,1])post(c,'bar',s*x,-up,64,30);
    for(const s of [-1,1]){c.save();c.translate(s*170,64);c.rotate(-s*Math.PI/2);post(c,'bar',0,0,R-140,34);c.restore();}
    c.save();c.translate(186,-86);c.rotate(.3);c.drawImage(ready.lock,-36,-47,72,84);c.restore();sign(c,'ТОР №13',0,-up+178,130,'#d8344e',20);};

  // ---------- the way into Mirror Forest ----------
  plan('mirror',120,160,60,142,.06,-.22,function*(b){
    b.add(new T.TorusGeometry(42,7,12,56),'#3d3568',{at:[0,75,0],size:[1,1.45,1.3]});b.add(new T.TorusGeometry(36.6,2.2,8,56),'#ffd56a',{at:[0,75,6],size:[1,1.5,1]});b.add(drum(37,3,48),'#308789',{at:[0,75,0],turn:[Math.PI/2,0,0],size:[1,1,1.52],plain:true,glow:true});b.add(slab([[-24,6],[-12,2],[13,96],[2,104]],1),'#5fc0b8',{at:[-4,20,2.4],plain:true,glow:true});yield;
    b.add(carve([cap('',[-34,3,0],[34,3,0],9,9,5),egg('',[-26,8,8],[16,9,12],5),egg('',[24,7,9],[17,8,11],5)],2.2),'#6a6590');for(const s of [-1,1])b.add(slab([[-11,0],[11,0],[4*s,24]],7),'#3d3568',{at:[s*24,128,0],turn:[0,0,-s*.35]});b.add(carve([egg('',[-24,16,9],[13,3.6,9],3),egg('',[26,14,10],[13,3.4,8],3)],1.5),'#f2f7ff');
    for(let i=0;i<14;i++){const a=i*.449;b.add(W3.LEAF,i%3?'#4f9f83':'#7fdcb3',{at:[Math.sin(a)*43,75+Math.cos(a)*62,8],turn:[0,0,-a+.6],size:[7,3,1.6]});}
  });
  const gate=forestGate;forestGate=function(c,x,y,t0){if(!live()||!has('mirror',c))return gate(c,x,y,t0);c.save();c.translate(x,y-10);disc(c,0,14,46,10,'#1a173366',0);c.drawImage(ready.mirror,-60,-124,120,160);for(let i=0;i<10;i++){const a=t0*.45+i*.628;F.halo(c,27*Math.sin(a),-57+43*Math.cos(a),8,'#92ffe1',.9);disc(c,27*Math.sin(a),-57+43*Math.cos(a),2.4,3,'#d6fff4',0);}text(c,'✦',0,-55,42,'#ffd56a');text(c,t('Толин ой','Mirror Forest'),0,-143,21);c.restore();};

  // ---------- landmarks on the trail ----------
  plan('moon',120,130,60,112,.24,-.15,function*(b){
    b.add(drum(40,7,32),'#4a5a86',{at:[0,3,0]});b.add(drum(34,3,32),'#2a4a74',{at:[0,8,0],plain:true});for(let i=0;i<10;i++){const a=i*.6283;b.add(K.tube([[Math.sin(a)*35,6,Math.cos(a)*35],[Math.sin(a)*38,42,Math.cos(a)*38],[Math.sin(a)*28,74,Math.cos(a)*28],[0,92,0]],2.1,18),'#95bdcf');}
    b.add(new T.TorusGeometry(38,2.6,8,32),'#b9d8e6',{at:[0,42,0],...flat});ball(b,'#ffd56a',0,-96,0,6);b.add(new T.TorusGeometry(8,2,8,18),'#ffd56a',{at:[0,107,0]});
  });
  plan('bridge',430,130,10,100,.6,0,function*(b){
    const D=145;for(const z of [-D*.36,D*.36])block(b,'#6b4030',205,3,z,414,9,9);for(let i=0;i<18;i++){const c=i%2?'#ab7352':'#ca9169';b.add(new T.BoxGeometry(21,7,D),mixed(c,(i%5-2)*.05),{at:[11.5+i*23,3,Math.sin(i)*4],turn:[0,Math.sin(i*3)*.02,0]});for(const z of [-D*.36,D*.36])b.add(drum(2.6,2,10),'#573b44',{at:[11.5+i*23,7.6,z],plain:true});if(i%6===5)yield;}
    for(const x of [2,140,276,412]){b.add(drum(4.6,34,12),'#7a4a34',{at:[x,16,-D*.52]});ball(b,'#ffd56a',x,-35,-D*.52,5);}for(const x of [2,140,276])cord(b,'#e8d3a8',[[x,-28,-D*.52],[x+68,-17,-D*.52],[x+136,-28,-D*.52]],3.2);
  });
  for(const open of [0,1])plan('eye'+open,120,90,60,45,0,0,function*(b){
    b.add(carve([egg('',[0,0,0],[49,31,20],3)],2.2),'#2c3a66');b.add(carve([egg('',[0,0,10],[40,open?23:5,14],2)],1.4),open?'#ff666b':'#71ffc6',{glow:true,plain:true});if(open){ball(b,'#261332',0,0,22,8,18,4,{plain:true});ball(b,'#ffffff',-9,-9,24,3.6,3.6,2,{plain:true,glow:true});}
    for(const s of [-1,1])for(let i=0;i<3;i++)b.add(new T.CylinderGeometry(.3,4,14,8),'#8a93c8',{at:[s*(14+i*14),30-i*6,4],turn:[0,0,-s*(.2+i*.28)]});
  });
  F.load('campfire',function*(){const f=new Figure({l:-70,r:70,t:90,b:40},{pitch:.42,yaw:0});f.joint('b');f.joint('fire','b',0,-8);f.skin('b',null,b=>{for(let j=0;j<11;j++){const a=j*.571;b.add(carve([egg('',[0,0,0],[13,9,10],4)],2.2),['#8a86a8','#77739a','#9a94b4'][j%3],{at:[Math.sin(a)*42,5,Math.cos(a)*34],turn:[0,a+j,0]});}for(let i=0;i<4;i++){const a=i*.785+.3;b.add(drum(6,58,12),'#8a4f30',{at:[0,9+i*2.4,0],turn:[0,a,1.45],order:'YXZ'});}});
    f.skin('fire',null,b=>{for(const [x,z,h,c] of [[-13,2,34,'#ff5b2e'],[13,0,30,'#ff5b2e'],[0,-4,52,'#ff8044'],[-4,9,34,'#ffcc57'],[8,9,24,'#ffcc57'],[1,13,18,'#fff3b0']])b.add(puff(`M-11 0 Q-14 ${-h*.4} 0 ${-h} Q14 ${-h*.4} 11 0Z`,9).g,c,{at:v(x,-6,z),glow:true,plain:true});});return f;});
  // ---------- the warehouse, the pawnshop and Sarnai's balcony ----------
  plan('crate',120,110,60,92,.42,0,function*(b){
    block(b,'#8f5a30',0,-32,0,100,62,40);for(let i=0;i<3;i++)block(b,['#b0763f','#a8713f','#9c6636'][i],0,-12-i*21,21,104,19,4);for(const x of [-47,47])block(b,'#c98a4a',x,-32,24,10,64,4);
    for(const s of [-1,1])b.add(new T.BoxGeometry(108,8,3),'#c98a4a',{at:[0,32,24],turn:[0,0,s*.55]});for(let i=0;i<4;i++)block(b,i%2?'#d39a5c':'#dca668',-39+i*26,-66,0,25,6,50);for(const x of [-47,47])for(const y of [-8,-56])ball(b,'#c3c9de',x,y,27,2.6,2.6,1.6);
  });
  plan('cell',140,130,70,122,.0,0,function*(b){for(let i=0;i<7;i++)b.add(drum(3.4,116,14),'#c3cbe8',{at:[-60+i*20,58,0]});for(const y of [2,60,114])b.add(drum(4.2,128,14),'#aab3d6',{at:[0,y,1],turn:[0,0,Math.PI/2]});});
  plan('mic',90,110,40,66,.05,-.25,function*(b){
    b.add(drum(8.6,46,20,7),'#2b2643',{at:[0,-13,0]});b.add(new T.SphereGeometry(20,28,20),'#c3c9de',{at:[0,20,0],size:[1,1.12,1]});for(let i=-2;i<3;i++)b.add(new T.TorusGeometry(Math.sqrt(1-(i*.36)**2)*20.4,1.1,6,30),'#8d96bd',{at:[0,20+i*8,0],...flat,plain:true});for(let i=0;i<5;i++)b.add(new T.TorusGeometry(20.6,1.1,6,36),'#8d96bd',{at:[0,20,0],turn:[0,i*.628,0],size:[1,1.12,1],plain:true});b.add(drum(12.6,8,24),'#ffc93c',{at:[0,0,0]});block(b,'#ff5b5b',0,14,8.6,4,8,2);
  });
  plan('pawnshelf',270,40,5,20,.3,0,function*(b){block(b,'#a8713f',125,6,0,250,12,34);for(const x of [22,125,228])b.add(slab([[-4,0],[4,0],[4,-20],[-4,-4]],24),'#8a5227',{at:[x,-10,-2]});});
  plan('pawnbox',100,100,50,84,.25,-.2,function*(b){block(b,'#a8713f',0,-31,0,74,60,50);block(b,'#c08548',0,-63,0,80,7,56);for(const x of [-34,34])block(b,'#8a5227',x,-31,26,8,60,3);block(b,'#ffc93c',0,-48,27,16,14,4);ball(b,INKC,0,-46,30,2.6,2.6,1.4,{plain:true});});
  F.load('pawndog',function*(){const f=new Figure({l:-80,r:90,t:145,b:20},{pitch:.14,yaw:0,ink:2.6}),A='#c98650',D='#7a4526';f.joint('b');f.joint('tail','b',30,-20,-10);f.joint('head','b',-22,-34,22);for(const s of [-1,1])f.joint('ear'+s,'head',-22+s*22,-54,22);
    f.skin('b',null,b=>{b.add(carve([egg('',v(4,-28),[46,31,28],8),cap('',v(-28,-6,20),v(-38,-5,34),9,8,4),cap('',v(2,-6,20),v(-6,-5,34),9,8,4),egg('',v(28,-13,8),[22,14,20],6),egg('',v(0,16,0),[90,16,80],2,{cut:true})],2.4),A);for(const x of [-38,-6])for(const q of [-3,3])cord(b,INKC,[[x+q,-4,42],[x+q,-9,41]],1.4,{plain:true});b.add(new T.TorusGeometry(17,3.6,8,26),'#d8344e',{at:v(-20,-44,14),turn:[1.2,0,0]});});yield;
    f.skin('tail',null,b=>b.add(carve([cap('',v(34,-20,-10),v(56,-34,-8),7,6,4),cap('',v(56,-34,-8),v(54,-58,-6),6,3,4)],2),'#a5683c'));
    f.skin('head',null,b=>{const X=-22,Y=-34;b.add(carve([egg('',v(X,Y,22),[33,30,28],6)],2.2),A);b.add(carve([egg('',v(X,Y+13,42),[20,14,14],4)],1.8),'#f3dcbc');ball(b,INKC,X,Y+5,55,8,6,5,{plain:true});ball(b,'#ffffff',X-2,Y+3,59,2,1.4,1,{plain:true});cord(b,INKC,[[X,Y+11,56],[X,Y+17,56]],1.8,{plain:true});for(const s of [-1,1])cord(b,INKC,[[X,Y+17,56],[X+s*6,Y+20,54],[X+s*11,Y+17,51]],2,{plain:true});});
    f.skin('head','shut',b=>{for(const s of [-1,1])cord(b,INKC,[[-22+s*14-7,-43,46-(s*7*-1>0?0:0)],[-22+s*14,-38,48],[-22+s*14+7,-43,45]],3,{plain:true});});
    f.skin('head','open',b=>{for(const s of [-1,1]){ball(b,INKC,-22+s*14,-45,43,9.6,9.6,6,{plain:true});ball(b,'#ffffff',-22+s*14,-45,45.4,7.6,7.6,5,{plain:true});ball(b,'#d8344e',-22+s*14-2,-44,49.6,3.8,3.8,2,{plain:true});cord(b,'#5e331b',[[-22+s*5,-56,46],[-22+s*20,-62,40]],4.4,{plain:true});}for(const s of [-1,0,1])b.add(new T.CylinderGeometry(.3,3.4,8,8),'#ffffff',{at:v(-22+s*7,-13,53),turn:[Math.PI,0,0]});});
    for(const s of [-1,1])f.skin('ear'+s,null,b=>b.add(carve([cap('',v(-22+s*20,-54,22),v(-22+s*36,-34,24),9,10,4,{flat:[[0,0,1],1.5]}),cap('',v(-22+s*36,-34,24),v(-22+s*34,-18,24),10,6,4,{flat:[[0,0,1],1.5]})],1.9),D));return f;});
  const pawnDog=(c,st,t0)=>{if(!live()||!Models.use('pawndog',c,1))return false;const f=F.figures.pawndog,w=st==='wake',s=st==='sleep';let ok=true;Models.attempt(()=>{
    f.show({shut:!w,open:w});f.move('head',0,w?-44:s?Math.sin(t0*2)*2:-8,s?-.12:w?Math.sin(t0*20)*.04:0);f.move('tail',0,0,Math.sin(t0*(w?18:2))*(w?.3:.12));for(const q of [-1,1])f.move('ear'+q,0,0,st==='warn'?-q*.85:0);f.j.b.scale.set(1,1+(s?.02*Math.sin(t0*2):0),1);f.draw(c,132,34,1);
  },()=>{ok=false;});return ok;};
  plan('balcony',150,70,75,52,.22,0,function*(b){
    b.add(new T.BoxGeometry(118,8,44),'#6b4fa8',{at:[0,-2,0]});b.add(new T.BoxGeometry(118,7,7),'#8a6cc8',{at:[0,29,20]});for(let i=0;i<8;i++){b.add(drum(3.4,28,12,2.6),'#b79ae8',{at:[-52+i*14.9,14,20]});ball(b,'#d3c0f6',-52+i*14.9,-14,20,4.4,3.4,4.4);}b.add(carve([egg('',[-24,34,20],[34,4.4,7],4),egg('',[30,34,20],[24,3.6,6],4),cap('',[-40,33,25],[-41,24,27],3,1.2,3),cap('',[34,33,25],[34,26,27],3,1.2,3)],1.7),'#f2f7ff');
  });
  const paintedMic=speaker;speaker=function(c,x,y,s){if(!live()||!has('mic',c))return paintedMic(c,x,y,s);c.save();c.translate(x,y);c.scale(s,s);c.rotate(.2);c.drawImage(ready.mic,-40,-66,90,110);c.restore();};
  const stone=(c,key,x,y,w,h,ox,oy)=>{if(!has(key,c))return false;c.drawImage(ready[key],x-ox,y-oy,w,h);return true;};
  return {pawnDog,
    crate(c,r){return live()&&has('crate',c)&&(c.save(),c.translate(r[0]+r[2]/2,r[1]+r[3]),c.scale(r[2]/108,r[2]/108),c.drawImage(ready.crate,-60,-88,120,110),c.restore(),true);},
    cell:c=>live()&&stone(c,'cell',200,140,140,130,70,122)&&stone(c,'lock',200,98,50,58,25,30),
    shelf:(c,x,y)=>live()&&stone(c,'pawnshelf',x,y,270,40,5,10),
    box:(c,x,y)=>live()&&stone(c,'pawnbox',x,y,100,100,50,84),
    balcony:(c,x,y)=>live()&&stone(c,'balcony',x,y,150,70,75,52),
    moon:c=>live()&&stone(c,'moon',880,915,120,130,60,112),
    bridge:c=>{if(!live()||!has('bridge',c))return false;disc(c,1255,1130,205,64,'#0d1a30aa',0);return stone(c,'bridge',1057,1119,430,130,10,55);},
    eye(c,x,y,open){const a=has('eye0',c),b=has('eye1',c);if(!live()||!a||!b)return false;c.drawImage(ready[open?'eye1':'eye0'],x-60,y-45,120,90);F.halo(c,x,y,70,open?'#ff666b':'#71ffc6',.4);return true;},
    fire(c,x,y,t0){if(!live()||!Models.use('campfire',c,1))return false;const f=F.figures.campfire;let ok=true;Models.attempt(()=>{f.j.fire.scale.set(1+.05*Math.sin(t0*7),1+.13*Math.sin(t0*9)+.07*Math.sin(t0*15),1);f.j.fire.rotation.z=.05*Math.sin(t0*5);f.draw(c,x,y,1);},()=>{ok=false;});return ok;}
  };
})();
