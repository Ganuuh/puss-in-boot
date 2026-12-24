// Solid versions of everything that stands in the Desert of Time. Each is modelled once around its own foot at the size of its painting.
// The painted versions in desert.js stay on screen until a model is ready, and come back if WebGL is lost.
window.Oasis=(()=>{
  const F=window.Forms,K=window.Sculpt,W3=window.Town,P=window.Props;
  if(!F||!W3||!P)return null;
  const {T,cap,egg,carve,Batch,slab,tube}=K,{puff,ball,cord,block,v,INKC}=F,{mixed,still,LEAF}=W3,ready=P.ready,SIZE={};
  const drum=(r,h,n=20,r2=r)=>new T.CylinderGeometry(r2,r,h,n),SAND='#f0c284',WOOD='#a5683c';
  // box: left, right, top, bottom around the foot
  const plan=(key,box,pitch,yaw,fn,ink=2.4)=>{SIZE[key]=box;Models.plan('p:d_'+key,function*(){
    const b=new Batch(),g=new T.Group();yield* fn(b);g.add(b.build({rough:.85}));g.rotation.y=yaw;yield;
    ready['d_'+key]=still(g,{l:-box[0],r:box[1],t:box[2],b:box[3]},2.2,pitch,ink);});};
  const drift=(b,w,h=9,d=30,x=0,z=10)=>b.add(carve([egg('',[x-w*.3,0,z],[w*.55,h,d],8),egg('',[x+w*.34,0,z+4],[w*.5,h*.8,d*.9],8),egg('',[x,-20,0],[w*3,20,d*4],1,{cut:true})],3),SAND);
  const strata=(b,list,cols,step=3)=>{b.add(carve(list,step),cols[0]);};

  plan('rock',[116,116,112,24],.24,-.2,function*(b){
    strata(b,[egg('',[-20,28,0],[44,44,36],9),egg('',[24,40,-4],[36,48,32],9),egg('',[44,16,14],[24,24,24],8),egg('',[-46,12,16],[22,18,20],8),egg('',[4,-22,0],[120,22,90],2,{cut:true})],['#c07a58'],2.6);yield;
    b.add(carve([egg('',[22,82,-2],[25,8,22],5),egg('',[-22,67,2],[28,7,23],5)],2),'#eab184');
    for(const [x,y,l,z] of [[-52,30,26,24],[-34,46,30,33],[10,30,34,33],[36,56,22,24]])cord(b,'#8a4a38',[[x,-y,z],[x+l*.5,-y+3,z+4],[x+l,-y-1,z]],2.6,{plain:true});drift(b,120);
  });
  plan('arch',[176,176,190,26],.22,-.16,function*(b){
    strata(b,[cap('',[-88,0,0],[-84,84,0],34,27,12),cap('',[-84,84,0],[-40,132,-4],27,27,14),cap('',[-40,132,-4],[34,136,-4],27,28,14),cap('',[34,136,-4],[84,90,0],28,27,14),cap('',[84,90,0],[90,0,0],27,36,12),egg('',[0,-22,0],[190,22,90],2,{cut:true})],['#c67f57'],3.2);yield;
    b.add(carve([egg('',[-40,158,-2],[34,7,20],6),egg('',[32,163,-2],[36,7,21],6)],2.2),'#f0b98a');
    for(const s of [-1,1])for(let i=0;i<4;i++)cord(b,'#8f4f3a',[[s*112,-22-i*18,14],[s*90,-26-i*18,31],[s*64,-22-i*18,18]],3,{plain:true});drift(b,90,10,30,-88);drift(b,90,10,30,90);
  });
  plan('boot',[156,156,212,26],.2,-.24,function*(b){ // a giant's boot, half swallowed by the dune
    const q=puff('M-96 8 Q-108 -52 -58 -60 Q-22 -62 -8 -94 L-14 -172 Q28 -186 72 -172 L80 8Z',44,{round:.42});b.add(q.g,'#a9553c');yield;
    b.add(puff('M-22 -168 Q28 -188 80 -168 L80 -143 Q28 -160 -20 -143Z',50,{round:.4}).g,'#e8c79c');
    b.add(puff('M-104 8 Q-108 -10 -96 -14 L82 -14 Q90 -8 86 8Z',50,{round:.25}).g,'#6b3a2c');
    for(let i=0;i<5;i++){const y=-66-i*18,x=-6+i;cord(b,'#ffe2b0',[[x-4,y,q.z(x+4,y)*.8+2],[x+16,y-7,q.z(x+16,y-7)+3],[x+38,y-4,q.z(x+38,y-4)+3]],4.4);ball(b,'#ffc93c',x+40,y-4,q.z(x+40,y-4)+2,4.4);}yield;
    for(let i=0;i<9;i++)b.add(new T.BoxGeometry(8,2.4,2),'#ffd9a0',{at:v(-84+i*18,-24,q.z(-84+i*18,-24)+2),plain:true});
    b.add(puff('M46 -120 L68 -124 L70 -100 L48 -98Z',4,{round:.2}).g,'#c98a4a',{at:[0,0,q.z(58,-110)-1]});
    b.add(carve([egg('',[-92,4,24],[52,20,46],10),egg('',[10,0,40],[76,15,36],10),egg('',[92,3,16],[42,22,44],10),egg('',[0,-22,0],[220,22,140],2,{cut:true})],3),SAND);
    b.add(carve([egg('',[28,176,0],[34,6,24],5),cap('',[50,174,18],[54,156,30],6,2,5)],2),SAND);
  });
  plan('palm',[96,126,226,20],.16,-.1,function*(b){
    for(let i=0;i<9;i++){const u=i/8;b.add(drum(12.5-u*4,20,12,14.4-u*4),i%2?'#9c6238':'#b0743f',{at:[Math.sin(u*1.5)*21,8+u*138,0],turn:[0,0,-.13-u*.05]});}yield;
    for(let k=0;k<9;k++){
      const a=k/9*6.283+.2,R=76+k%3*9,X=21,Y=150,C=k%2?'#5f9a56':'#74ae5e',pts=[];
      for(let i=0;i<=6;i++){const u=i/6;pts.push([X+Math.cos(a)*R*u,Y+Math.sin(u*2.5)*34-u*u*32,Math.sin(a)*R*u*.8]);}
      b.add(tube(pts,2.4,16),'#4a7a44');
      for(let i=1;i<=6;i++)for(const s of [-1,1]){const q=pts[i];b.add(LEAF,s>0?C:mixed(C,-.18),{at:[q[0]-Math.sin(a)*s*7,q[1]-3,q[2]+Math.cos(a)*s*7],turn:[s*.5*Math.cos(a),-a,-.3-i*.09],size:[15-i*.9,2,6],plain:i%2>0});}
      if(k%3===2)yield;
    }
    for(const [x,y,z] of [[10,136,11],[24,133,14],[36,138,8],[18,126,13]])ball(b,'#d8622f',x,-y,z,7,8.4,7);drift(b,60,8,24);
  });
  plan('saxaul',[100,100,164,20],.18,-.1,function*(b){
    const L=[[0,0,0,-6,44,2,10],[-6,44,2,-38,82,8,7],[-38,82,8,-60,94,2,4.6],[-6,44,2,6,104,-6,7],[6,104,-6,-14,128,-4,4.4],[0,14,0,42,72,-4,7],[42,72,-4,58,106,2,4.4],[4,90,-4,26,124,6,4]];
    b.add(carve([...L.map(q=>cap('',q.slice(0,3),q.slice(3,6),q[6],q[6]*.7,4)),cap('',[0,6,0],[-20,0,12],6,2,4),cap('',[0,6,0],[22,0,10],6,2,4)],2),'#a58468');yield;
    const C='#8faa68';for(const [x,y,z,r] of [[-60,96,4,24],[-28,122,2,25],[14,130,-4,25],[52,108,2,25],[2,98,12,22],[30,122,8,20]]){
      b.add(carve([egg('',[x,y,z],[r,r*.62,r*.8],6)],2.6),mixed(C,-.16));
      for(let i=0;i<22;i++){const a=i*2.4,e=.25+i%7*.17,X=Math.cos(a)*Math.sin(e+.3),Y=Math.cos(e),Z=Math.abs(Math.sin(a)*Math.sin(e+.3));b.add(LEAF,i%3?C:mixed(C,.36),{at:[x+X*r,y+Y*r*.62,z+Z*r*.8+2],turn:[0,0,X*1.1+1.57],size:[7,1.8,1.8],plain:i%4>0});}
      yield;}
    drift(b,60,9,26,0,22);
  });
  plan('cactus',[50,50,118,20],.18,-.2,function*(b){
    const C='#5f9f68';b.add(carve([cap('',[0,0,0],[0,84,0],15,13,4),cap('',[0,34,0],[-30,38,3],8,8,5),cap('',[-30,38,3],[-30,64,3],8,8,5),cap('',[0,46,0],[28,50,2],8,8,5),cap('',[28,50,2],[28,76,2],8,8,5)],2),C);
    for(const q of [-7,0,7])cord(b,'#3f7a50',[[q,-4,14],[q,-50,15],[q*.7,-90,10]],1.6,{plain:true});for(let i=0;i<14;i++)ball(b,'#fff6d8',(i%3-1)*7,-10-i*5.6,14.5-(i%3===1?-1:0),1.6,1.6,1.6,{plain:true});
    for(let i=0;i<6;i++)ball(b,'#ff7f9d',Math.cos(i*1.047)*6,-99+Math.abs(Math.sin(i))*2,Math.sin(i*1.047)*6,5,4,5);ball(b,'#ffe27a',0,-101,0,4);drift(b,40,9,20,0,24);
  });
  plan('clock',[112,112,146,28],.16,-.18,function*(b){ // a tower clock that fell into the sand
    const tilt=[-.2,0,.22],at=[0,60,-6];b.add(new T.TorusGeometry(58,9,12,44),'#8a5a3c',{at,turn:tilt});b.add(new T.CylinderGeometry(56,56,10,44),'#f6e3b8',{at,turn:[Math.PI/2-.2,-.22,0],order:'XYZ'});yield;
    const on=(x,y,z=7)=>{const c=Math.cos(.22),s=Math.sin(.22),X=x*c-y*s,Y=x*s+y*c;return [at[0]+X,at[1]+Y*.98+z*.2,at[2]+z-Y*.2];};
    for(let i=0;i<12;i++){const a=i*.5236;b.add(new T.BoxGeometry(i%3?3:5,i%3?8:12,2),INKC,{at:on(Math.sin(a)*44,Math.cos(a)*44),turn:[-.2,0,.22-a],plain:true});}
    b.add(new T.BoxGeometry(5,40,3),'#5b3350',{at:on(0,18,9),turn:tilt,plain:true});b.add(new T.BoxGeometry(28,6,3),'#5b3350',{at:on(13,0,9),turn:tilt,plain:true});b.add(new T.SphereGeometry(5,14,10),'#ffc93c',{at:on(0,0,10)});
    b.add(carve([egg('',[-52,0,16],[46,17,34],9),egg('',[44,0,20],[52,14,32],9),egg('',[0,-22,0],[200,22,120],2,{cut:true})],2.6),SAND);
  });
  plan('tower',[126,126,304,30],.16,-.2,function*(b){ // the clock tower the evening uncovered
    b.add(drum(60,16,32,66),'#a8755a',{at:[0,8,0]});b.add(drum(56,180,32,46),'#c39a7a',{at:[0,104,0]});yield;
    for(let r=0;r<8;r++)for(let i=0;i<9;i++){const a=-1.5+i*.375+(r%2)*.18,R=55-r*1.15;if(Math.abs(a)<.42&&(r<3||r>3))continue;b.add(new T.BoxGeometry(17,10,4),['#b38a6c','#d0a988','#a87e62'][(i+r*2)%3],{at:[Math.sin(a)*R,28+r*21,Math.cos(a)*R],turn:[0,a,0],plain:true});}yield;
    b.add(drum(58,10,32),'#8a5a3c',{at:[0,196,0]});b.add(new T.CylinderGeometry(1,70,82,32),'#b8483c',{at:[0,242,0]});b.add(new T.TorusGeometry(68,4,8,36),'#ffc93c',{at:[0,202,0],turn:[Math.PI/2,0,0]});ball(b,'#ffc93c',0,-288,0,7);
    b.add(new T.TorusGeometry(37,7,12,40),'#8a5a3c',{at:[0,142,50]});b.add(drum(36,8,40),'#f6e3b8',{at:[0,142,49],turn:[Math.PI/2,0,0]});
    for(let i=0;i<12;i++){const a=i*.5236;b.add(new T.BoxGeometry(i%3?2.4:4,i%3?5:9,2),INKC,{at:[Math.sin(a)*28,142+Math.cos(a)*28,54],turn:[0,0,-a],plain:true});}
    b.add(new T.BoxGeometry(3.6,25,2.4),'#5b3350',{at:[0,153,55],plain:true});b.add(new T.BoxGeometry(18,4.6,2.4),'#5b3350',{at:[8,142,55],plain:true});ball(b,'#ffc93c',0,-142,56,3.6);yield;
    b.add(puff('M-23 -6 L-23 -54 Q0 -80 23 -54 L23 -6Z',7,{round:.2}).g,'#8a5a3c',{at:[0,0,56]});b.add(puff('M-16 -6 L-16 -50 Q0 -70 16 -50 L16 -6Z',7,{round:.2}).g,'#5a2f42',{at:[0,0,60]});ball(b,'#ffc93c',10,-30,68,3);
    cord(b,'#e2352b',[[-4,-5,70],[8,-3,82],[-10,-2,94],[2,-1,104]],2.4,{plain:true});drift(b,96,12,40,0,22);
  });
  plan('glass',[42,42,110,14],.12,-.2,function*(b){ // the hourglass that holds one moment
    for(const y of [6,92]){b.add(drum(32,9,34),'#ffc93c',{at:[0,y,0]});b.add(new T.TorusGeometry(31,2.6,8,34),'#d98f2a',{at:[0,y,0],turn:[Math.PI/2,0,0]});}
    for(const q of [-1,1])for(const z of [-16,16])b.add(new T.CylinderGeometry(2.6,2.6,78,10),'#b8602f',{at:[q*25,49,z]});
    b.add(new T.CylinderGeometry(24,24,34,30),'#cfeaf6',{at:[0,71,-8]});b.add(new T.CylinderGeometry(24,5,16,30),'#cfeaf6',{at:[0,46,-8]});b.add(new T.CylinderGeometry(5,24,16,30),'#dff4ff',{at:[0,31,-8]});b.add(new T.CylinderGeometry(24,24,12,30),'#ffb84a',{at:[0,17,-8],glow:true,plain:true});
  });
  plan('ovoo',[92,92,166,24],.24,-.2,function*(b){ // a cairn with blue silk
    const cols=['#a48a90','#b79c98','#94808c','#c0a59c'];for(let r=0;r<5;r++){const n=[9,8,6,4,1][r];for(let i=0;i<n;i++){const a=i/n*6.283+r*.5,R=[48,37,26,14,0][r];b.add(carve([egg('',[Math.cos(a)*R,8+r*14,Math.sin(a)*R*.8],[17,11,15],7)],3),cols[(i+r)%4]);}yield;}
    b.add(drum(3.4,92,10),'#8a5a3a',{at:[0,110,0]});ball(b,'#ffc93c',0,-158,0,5);
    for(const [y,q,k] of [[-146,'#4f9fe0',1],[-130,'#fff6e4',-1],[-114,'#4f9fe0',1],[-100,'#ffc93c',-1]])for(const z of [0,5])cord(b,q,[[0,y,3+z],[k*18,y-7+z,8],[k*36,y+4+z,4],[k*54,y+z,10]],4.4,{plain:true});drift(b,70,8,24,0,30);
  });
  plan('hill',[214,214,96,34],.2,0,function*(b){ // the dune where Har watches the sky
    b.add(carve([egg('',[0,2,0],[112,50,70],34),egg('',[-86,0,6],[104,20,56],26),egg('',[92,0,8],[108,18,54],26),egg('',[0,-26,0],[260,26,140],2,{cut:true})],4),'#eab67c');yield;
    cord(b,'#fff0c4',[[-100,-20,40],[-52,-44,36],[-6,-54,34],[40,-46,38],[96,-20,44]],3,{plain:true});for(const y of [0,1,2])cord(b,'#c98a5a',[[-54+y*12,-24+y*7,60+y*5],[0,-30+y*8,66+y*5],[58-y*8,-22+y*6,62+y*5]],1.8,{plain:true});
  });
  plan('fire',[48,48,40,22],.42,0,function*(b){
    for(let i=0;i<10;i++){const a=i*.628;ball(b,i%2?'#a8877a':'#8f7068',Math.cos(a)*30,-6,Math.sin(a)*26,9,7,8);}for(let i=0;i<5;i++){const a=i*1.257;b.add(drum(4.4,38,10),'#8a5a3a',{at:[Math.cos(a)*9,13,Math.sin(a)*9],turn:[Math.sin(a)*.9,0,Math.cos(a)*-.9]});}b.add(drum(20,4,20),'#ff9a3c',{at:[0,3,0],plain:true,glow:true});
  });
  plan('lantern',[34,34,112,16],.18,-.3,function*(b){
    block(b,'#8a5a3a',0,-28,0,7,58,7);b.add(drum(15,6,8),'#c2402f',{at:[0,57,0]});b.add(drum(12,30,8),'#fff0c4',{at:[0,74,0],glow:true});for(let i=0;i<4;i++){const a=i*1.571+.785;b.add(new T.BoxGeometry(3,32,3),'#7a2f2a',{at:[Math.sin(a)*12,74,Math.cos(a)*12]});}b.add(new T.CylinderGeometry(4,19,13,8),'#c2402f',{at:[0,96,0]});ball(b,'#ffc93c',0,-105,0,4);drift(b,24,5,14,0,8);
  });
  plan('sundial',[84,84,116,20],.34,0,function*(b){
    b.add(drum(36,12,28,32),'#a8755a',{at:[0,6,0]});b.add(drum(24,30,24,20),'#b98263',{at:[0,26,0]});for(let i=0;i<8;i++)cord(b,'#8a5a46',[[Math.sin(i*.785)*23,-14,Math.cos(i*.785)*23],[Math.sin(i*.785)*21,-40,Math.cos(i*.785)*21]],2.4,{plain:true});
    b.add(drum(58,9,40),'#e0b57c',{at:[0,46,0]});b.add(drum(49,3,40),'#ffe9bd',{at:[0,51,0]});for(let i=0;i<12;i++){const a=i*.5236;b.add(new T.BoxGeometry(3.4,1.6,i%3?7:12),i===3?'#d8453a':'#7a4a34',{at:[Math.sin(a)*41,53,-Math.cos(a)*41],turn:[0,-a,0],plain:true});}
    b.add(slab([[-20,0],[20,0],[-20,40]],5),'#d9803f',{at:[0,52,0],turn:[0,Math.PI/2,0]});b.add(slab([[0,-6],[38,-2],[38,2],[0,6]],1.4),'#5b3350',{at:[2,53.4,0],turn:[-Math.PI/2,0,0],plain:true});drift(b,70,7,26);
  });
  const ring=(b,h,skip)=>{for(let r=0;r<h;r++)for(let i=0;i<14;i++){if(skip?.(r,i))continue;const a=(i+(r%2)*.5)/14*6.283;b.add(new T.BoxGeometry(21,11.5,11),['#c3a596','#b39384','#cdb1a1'][(i+r)%3],{at:[Math.sin(a)*43,6+r*12.4,Math.cos(a)*43],turn:[0,a,0]});}};
  plan('wellOld',[92,116,122,26],.34,-.1,function*(b){
    ring(b,3,(r,i)=>r===2&&(i>8||i<3)||r===1&&i<2);yield;b.add(drum(40,3,30),'#3a2430',{at:[0,14,0],plain:true});block(b,WOOD,-46,-54,-6,8,92,8);b.add(new T.BoxGeometry(76,8,8),WOOD,{at:[62,9,26],turn:[0,.4,.13]});
    b.add(drum(11,18,16,13),'#8a5a3a',{at:[84,8,-14],turn:[0,0,1.3]});for(const [x,z] of [[56,46],[-20,60],[24,62]])b.add(new T.BoxGeometry(17,10,11),'#b39384',{at:[x,5,z],turn:[.2,x,.2]});drift(b,90,9,30);
  });
  plan('well',[80,80,176,26],.3,-.1,function*(b){
    ring(b,3);yield;b.add(new T.TorusGeometry(44,6,10,34),'#dcc4b4',{at:[0,40,0],turn:[Math.PI/2,0,0]});b.add(drum(40,3,30),'#3fb4d8',{at:[0,30,0],plain:true});b.add(new T.TorusGeometry(22,1.4,6,26),'#c9f6f6',{at:[-4,32,4],turn:[Math.PI/2,0,0],plain:true});
    for(const x of [-44,44])block(b,WOOD,x,-76,0,9,92,9);b.add(drum(4.4,92,12),'#8a5a3a',{at:[0,106,0],turn:[0,0,Math.PI/2]});for(let i=0;i<5;i++)b.add(new T.TorusGeometry(6.4,1.7,6,14),'#f3e0b8',{at:[-8+i*4,106,0],turn:[0,Math.PI/2,0]});
    cord(b,'#f3e0b8',[[0,-100,5],[0,-72,5]],3);b.add(drum(10,22,18,13),'#c98a4a',{at:[0,60,5]});b.add(new T.TorusGeometry(12.4,1.8,6,20),'#6d6f86',{at:[0,64,5],turn:[Math.PI/2,0,0]});yield;
    for(const s of [-1,1])for(let i=0;i<5;i++)b.add(new T.BoxGeometry(13,5,58),i%2?'#d8524a':'#e8695c',{at:[s*(8+i*12),154-i*9.4,0],turn:[0,0,-s*.68]});ball(b,'#ffc93c',0,-162,0,6);drift(b,80,7,28);
  });
  const stripes=['#e0604e','#fff0d0'];
  plan('tentOld',[116,116,126,26],.24,-.16,function*(b){
    cord(b,'#8a5a3a',[[-62,0,0],[-26,-56,0],[8,-110,0]],9);cord(b,'#8a5a3a',[[62,0,-8],[40,-30,-8],[20,-60,-8]],9);
    b.add(carve([egg('',[-40,16,8],[54,26,32],10),egg('',[30,8,14],[56,18,32],10),egg('',[-2,34,2],[24,17,18],10),egg('',[0,-22,0],[220,22,140],2,{cut:true})],2.6),'#c4695a');yield;
    for(const x of [-70,-34,2,38])cord(b,'#f3dcbc',[[x-8,-4,36],[x,-26,34],[x+14,-34,12]],5,{plain:true});cord(b,'#f3e0b8',[[8,-108,0],[-10,-70,16],[-30,-34,32]],2.6);drift(b,120,9,28);
  });
  plan('tent',[130,130,192,26],.24,-.16,function*(b){
    const N=12,top=[0,146,0];for(let i=0;i<N;i++){const a=i/N*6.283,e=(i+1)/N*6.283,m=(a+e)/2;if(Math.abs(Math.sin(m/2))<.2)continue; // the doorway faces the camera
      const g=new K.Geometry(),p=[],R=108,pt=(q,u)=>[Math.sin(q)*R*Math.pow(u,1.25),146*(1-u),Math.cos(q)*R*.72*Math.pow(u,1.25)];const M=6,ix=[];
      for(let r=0;r<=M;r++)for(const q of [a,m,e])p.push(...pt(q,r/M||.02));for(let r=0;r<M;r++)for(let j=0;j<2;j++){const o=r*3+j;ix.push(o,o+3,o+4,o,o+4,o+1);}
      g.setAttribute('position',K.attr(p,3));g.setIndex(ix);g.computeVertexNormals();b.add(g,stripes[i%2]);
      const q=pt(m,1);b.add(slab([[-24,0],[24,0],[18,-12],[0,-17],[-18,-12]],3),stripes[(i+1)%2],{at:[q[0],20,q[2]],turn:[0,m,0]});}yield;
    b.add(drum(92,2,30),'#7a3f4c',{at:[0,1,0],size:[1,1,.7],plain:true});b.add(carve([egg('',[0,12,-6],[42,11,20],5)],2),'#5aa7c9');b.add(carve([egg('',[-26,24,-6],[14,8,15],5)],1.8),'#fff0d8');
    for(const s of [-1,1]){cord(b,'#fff0d0',[[0,-140,6],[s*16,-70,52],[s*36,-2,74]],7);ball(b,'#ffc93c',s*24,-44,64,4.6);cord(b,'#f3e0b8',[[s*98,-22,30],[s*122,0,40]],2.6);b.add(drum(3,14,8),'#8a5a3a',{at:[s*122,5,40],turn:[0,0,s*.3]});}
    b.add(drum(4,40,10),'#8a5a3a',{at:[0,158,0]});b.add(slab([[0,-9],[32,0],[0,9]],2.4),'#ffc93c',{at:[4,170,0]});ball(b,'#e0604e',0,-180,0,5);
    cord(b,INKC,[[0,-118,14],[0,-96,20]],2);b.add(drum(8,14,8,6),'#ffcf4a',{at:[0,88,22],glow:true});
  });
  function* house(b,fixed){
    const wall=fixed?'#eab67c':'#c98d62',H=fixed?112:100;b.add(puff(`M-112 2 L-106 ${-H} Q-100 ${-H-9} -90 ${-H-9} L92 ${fixed?-H-9:-H-2} Q102 ${-H-9} 106 ${-H} L112 2Z`,44,{round:.14}).g,wall);yield;
    const Z=45,rand=seeded(fixed?5:9);for(let i=0;i<20;i++){const x=-92+rand()*184,y=-10-rand()*(H-24);if(Math.abs(x)<36)continue;block(b,mixed(wall,rand()>.5?.2:-.16),x,y,Z-1,19,8,3,{plain:true});}
    b.add(puff('M-30 2 L-30 -66 Q0 -98 30 -66 L30 2Z',9,{round:.2}).g,'#7a4a34',{at:[0,0,Z-2]});b.add(puff('M-22 2 L-22 -62 Q0 -86 22 -62 L22 2Z',5,{round:.2}).g,fixed?'#c9673f':'#8a5a3e',{at:[0,0,Z+4]});ball(b,'#ffc93c',13,-34,Z+10,3.6);for(const x of [-8,6])cord(b,'#6a3626',[[x,-4,Z+9],[x,-68,Z+9]],1.8,{plain:true});
    for(const s of [-1,1]){const x=s*68;b.add(puff(`M${x-20} -46 L${x-20} -74 Q${x} -94 ${x+20} -74 L${x+20} -46Z`,6,{round:.2}).g,'#7a4a34',{at:[0,0,Z-1]});b.add(puff(`M${x-14} -50 L${x-14} -73 Q${x} -87 ${x+14} -73 L${x+14} -50Z`,3,{round:.2}).g,fixed?'#ffdc87':'#3a2430',{at:[0,0,Z+4],glow:fixed,plain:true});cord(b,'#7a4a34',[[x,-50,Z+8],[x,-82,Z+8]],3);block(b,'#8a5a3a',x,-42,Z+5,46,6,12);}yield;
    if(fixed){
      for(let i=0;i<9;i++){const x=-100+i*25;b.add(puff(`M${x-12} -4 L${x+12} -4 L${x+12} 34 Q${x} 46 ${x-12} 34Z`,4,{round:.2}).g,stripes[i%2],{at:[0,104,Z+10],turn:[-.72,0,0]});}
      b.add(drum(4,226,12),'#8a5227',{at:[0,107,Z+6],turn:[0,0,Math.PI/2]});b.add(carve([egg('',[0,H+6,0],[106,24,42],10)],3),'#d99a62');for(let i=-3;i<4;i++)cord(b,'#b8734a',[[i*28,-H-2,40],[i*22,-H-27,10],[i*18,-H-27,-10]],2.4,{plain:true});
      block(b,'#a8684c',68,-166,-8,28,66,28);block(b,'#8a5038',68,-198,-8,36,9,36);for(const x of [-84,-68,-52])b.add(LEAF,'#5f9a56',{at:[x,46,Z+13],size:[8,5,5]});for(const x of [-84,-66,-50])ball(b,'#ff7f9d',x,-51,Z+15,4.4);
      for(const s of [-1,1]){b.add(drum(12,20,16,14),'#b8653f',{at:[s*48,10,Z+22]});ball(b,'#74b45c',s*48,-28,Z+22,12,10,10);for(let i=0;i<3;i++)ball(b,'#ffe27a',s*48-7+i*7,-34+i%2*5,Z+31,3);}
    }else{
      b.add(carve([egg('',[56,H+2,8],[46,20,50],5),egg('',[-20,H+10,20],[20,12,30],5)],3),'#b67a55');for(const [x,a] of [[-60,.3],[-10,-.25],[34,.18]])b.add(new T.BoxGeometry(9,76,8),WOOD,{at:[x,H+6,-10],turn:[.9,0,a]});
      for(const [y,a] of [[-52,.5],[-30,-.42]])b.add(new T.BoxGeometry(74,10,5),WOOD,{at:v(0,y,Z+13),turn:[0,0,a]});cord(b,'#8a4a38',[[78,-34,Z+2],[86,-22,Z+3],[80,-10,Z+3],[92,-2,Z+2]],3,{plain:true});cord(b,'#8a4a38',[[-98,-92,Z],[-88,-80,Z+1],[-94,-70,Z+1]],3,{plain:true});
      b.add(slab([[-15,-10],[15,-11],[14,10],[-14,11]],1.6),'#fff3cf',{at:v(-1,-42,Z+18),turn:[0,0,.06]});b.add(carve([egg('',[-90,0,56],[60,28,34],10),egg('',[86,0,58],[56,19,30],10),egg('',[0,-22,0],[260,22,180],2,{cut:true})],3),SAND);
    }
  }
  plan('innOld',[172,172,164,42],.26,-.16,b=>house(b,false),2.7);plan('inn',[150,150,222,42],.26,-.16,b=>house(b,true),2.7);
  plan('board',[64,64,116,16],.18,-.2,function*(b){
    for(const x of [-34,34])block(b,'#8a5a3a',x,-48,0,9,98,9);for(let i=0;i<3;i++)block(b,['#b8783f','#c08548','#a86a35'][i],0,-46-i*20,4,94,19,7);block(b,'#e0604e',0,-103,3,106,8,22);
    for(const [x,y,c,a] of [[-30,-70,'#fff3cf',.08],[0,-66,'#ffd98a',-.06],[29,-72,'#d9f0ff',.05]]){b.add(slab([[-12,-16],[12,-16],[12,16],[-12,16]],1.4),c,{at:v(x,y,9),turn:[0,0,a]});ball(b,'#e2483d',x,y-13,11,2.6);for(let i=0;i<3;i++)block(b,'#8a6a5a',x,y-4+i*6,10,14-i*3,1.6,1,{plain:true});}drift(b,44,6,18);
  });
  plan('table',[96,96,84,30],.5,0,function*(b){
    for(const x of [-58,58])for(const z of [-18,18])block(b,'#7a4a34',x,-14,z,9,30,9);for(let i=0;i<4;i++)block(b,i%2?'#c98a4a':'#b8783f',0,-31,-24+i*16,150,7,15);block(b,'#e0604e',0,-35.4,0,46,1.6,66,{plain:true});yield;
    for(let i=0;i<7;i++){const x=-60+i*20,z=i%2?17:-14;b.add(drum(6,6,18,9.6),i===6?'#ffc93c':'#fff6e4',{at:[x,39,z]});b.add(drum(8,1.4,18),i===6?'#fff6e4':'#c8713f',{at:[x,42.4,z],plain:true});}
    b.add(drum(17,3,24),'#dfe9f5',{at:[0,37,2]});for(const [x,z] of [[-7,-2],[7,-2],[0,8]])ball(b,'#fff0d4',x,-42,z+2,7,6,7);
  });
  plan('cave',[190,190,176,28],.22,-.14,function*(b){
    b.add(carve([egg('',[-64,40,-8],[66,76,48],16),egg('',[14,54,-14],[74,86,52],16),egg('',[84,32,-6],[48,58,44],14),egg('',[4,28,42],[47,52,44],7,{cut:true}),egg('',[4,-22,0],[220,22,140],2,{cut:true})],3.2),'#b26c50');yield;b.add(puff('M-46 4 Q-50 -78 4 -82 Q58 -76 54 4Z',4,{round:.1}).g,'#2c1828',{at:[0,0,7],plain:true});
    b.add(carve([egg('',[-66,112,-4],[44,8,32],6),egg('',[18,136,-10],[50,9,36],6)],2.4),'#e09c74');for(const [x,y,l,z] of [[-116,50,40,28],[-104,76,40,28],[68,46,50,34],[66,76,44,24]])cord(b,'#83443a',[[x,-y,z],[x+l*.5,-y-3,z+7],[x+l,-y+2,z+3]],3,{plain:true});
    for(const [x,y,a] of [[-28,-62,.1],[4,-72,0],[34,-62,-.1]])b.add(new T.CylinderGeometry(5,.6,18,8),'#c98062',{at:v(x,y,26),turn:[0,0,a]});drift(b,200,9,26,0,34);
  });
  plan('bell',[48,48,84,24],.16,-.2,function*(b){
    const g=new T.CylinderGeometry(9,28,48,28,8);{const p=g.attributes.position;for(let i=0;i<p.count;i++){const u=.5-p.getY(i)/48,k=1+.24*Math.sin(u*3.14)-.1*u;p.setX(i,p.getX(i)*k);p.setZ(i,p.getZ(i)*k);}g.computeVertexNormals();}
    b.add(g,'#ffc93c',{at:[0,34,0]});b.add(new T.TorusGeometry(27,4,10,30),'#e8a52a',{at:[0,11,0],turn:[Math.PI/2,0,0]});b.add(new T.TorusGeometry(22,1.8,8,28),'#b8782a',{at:[0,30,0],turn:[Math.PI/2,0,0],plain:true});ball(b,'#b8782a',0,-58,0,9,5,9);b.add(new T.TorusGeometry(7,2.6,8,18),'#ffc93c',{at:[0,68,0]});ball(b,'#8a5a3c',4,-4,14,7);drift(b,52,8,22);
  });
  plan('gear',[38,38,62,12],.1,-.35,function*(b){
    b.add(drum(20,8,30),'#ffc93c',{at:[0,26,0],turn:[Math.PI/2,0,0]});for(let i=0;i<9;i++){const a=i*.698;b.add(new T.BoxGeometry(8.4,10,8),'#e8a52a',{at:[Math.sin(a)*23,26+Math.cos(a)*23,0],turn:[0,0,-a]});}b.add(new T.TorusGeometry(14,2,8,26),'#d98f2a',{at:[0,26,4.4],plain:true});b.add(drum(7,9.6,18),'#8a5a3c',{at:[0,26,.4],turn:[Math.PI/2,0,0]});
  });
  plan('weed',[34,34,54,8],.1,0,function*(b){
    for(let i=0;i<15;i++)b.add(new T.TorusGeometry(15+i%4*2.2,1.3,5,22,4.6+i%3*.5),['#c79a5c','#a87a44','#dcb478'][i%3],{at:[Math.sin(i*7)*2.4,22+Math.cos(i*5)*2.4,0],turn:[i*.9,i*1.7,i*.6]});
  },1.7);
  plan('scorpion',[52,66,66,14],.3,-.2,function*(b){
    const C='#b8483c',D='#d8644f';b.add(carve([egg('',[4,11,0],[17,9,12],5),egg('',[-12,11,0],[10,8,10],5)],1.6),C);for(const [x,y,r] of [[-24,17,7],[-31,28,6.2],[-30,40,5.6],[-21,48,5]])ball(b,x<-26?D:C,x,-y,0,r);b.add(new T.CylinderGeometry(.4,4.4,13,10),'#ffc93c',{at:[-11,47,0],turn:[0,0,-1.9]});
    for(const z of [-1,1]){cord(b,C,[[14,-11,z*8],[25,-13,z*16],[33,-11,z*15]],5);b.add(carve([egg('',[38,12,z*15],[9,6.4,7],3),cap('',[42,14,z*15],[51,15,z*12],3.6,1.6,2),cap('',[42,10,z*15],[51,9,z*18],3.4,1.4,2)],1.4),D);for(let i=0;i<3;i++)cord(b,'#8f342c',[[-8+i*9,-10,z*9],[-10+i*9,-13,z*17],[-12+i*9,0,z*22]],2.8);
      ball(b,'#ffffff',17,-19,z*5,4.4);ball(b,INKC,19.4,-19,z*5+1.6,2.2,2.6,2.6,{plain:true});}
  });
  plan('sprout',[30,30,44,10],.2,-.1,function*(b){
    b.add(carve([egg('',[0,0,0],[18,6,12],3),egg('',[0,-12,0],[60,12,60],1,{cut:true})],1.6),'#9c6238');cord(b,'#4f8a48',[[0,0,0],[1,-12,0],[0,-24,0]],3.6);for(const [s,y] of [[-1,-20],[1,-26]])b.add(LEAF,'#74b45c',{at:v(s*11,y,1),turn:[0,0,s*.5],size:[12,3,6.4]});
  });
  plan('onion',[36,36,66,12],.22,-.2,function*(b){
    b.add(carve([egg('',[0,10,0],[17,14,16],4),cap('',[0,16,0],[0,30,0],9,3,6)],1.4),'#e8d2dc');for(let i=0;i<5;i++){const a=-1.2+i*.6;cord(b,'#b878a0',[[Math.sin(a)*4,-28,Math.cos(a)*4],[Math.sin(a)*17,-12,Math.cos(a)*17],[Math.sin(a)*15,-3,Math.cos(a)*15]],1.8,{plain:true});}
    for(const [x,h,z] of [[-14,54,0],[2,62,3],[15,50,-2]])cord(b,'#6fae58',[[0,-26,0],[x*.4,-h*.75,z],[x,-h,z]],5);b.add(carve([egg('',[0,1,4],[27,6,19],4),egg('',[0,-12,0],[70,12,70],1,{cut:true})],1.8),SAND);
  });
  plan('salt',[42,42,60,12],.26,-.3,function*(b){
    for(const [x,z,r,h,a] of [[0,0,11,48,.05],[-15,5,8.5,32,.35],[16,4,9,36,-.32],[6,15,7,22,-.2],[-8,-12,8,38,.2]])b.add(new T.CylinderGeometry(1.5,r,h,6),x?'#f6e9f2':'#ffffff',{at:[x-Math.sin(a)*h*.3,h*.42,z],turn:[z*.012,x*.1,a]});
    b.add(carve([egg('',[0,1,4],[34,6,24],4),egg('',[0,-12,0],[90,12,80],1,{cut:true})],1.8),'#fff3df');
  });
  plan('herb',[40,40,64,12],.2,-.2,function*(b){
    for(let k=0;k<7;k++){const a=k*.9,R=10+k%3*7,h=34+k%3*9,X=Math.sin(a)*R,Z=Math.cos(a)*R*.6;cord(b,'#5d8f5a',[[X*.2,0,Z*.2],[X*.7,-h*.6,Z*.7],[X,-h,Z]],2.8);for(let i=1;i<4;i++)for(const q of [-1,1])b.add(LEAF,k%2?'#8fc07a':'#74ac6a',{at:[X*i/4+q*6,h*i/4+4,Z*i/4],turn:[0,0,q*.6],size:[7,2.2,4]});ball(b,'#c79bff',X,-h-2,Z,4);}
    b.add(carve([egg('',[0,1,4],[26,6,18],4),egg('',[0,-12,0],[70,12,70],1,{cut:true})],1.8),SAND);
  });
  plan('gate',[62,62,136,18],.2,-.22,function*(b){ // an hourglass as tall as a door
    for(const y of [8,112]){b.add(drum(42,9,32),'#b8602f',{at:[0,y,0]});b.add(new T.TorusGeometry(40,3,8,32),'#ffc93c',{at:[0,y+(y>60?-6:6),0],turn:[Math.PI/2,0,0]});}
    for(let i=0;i<4;i++){const a=i*1.571+.785;b.add(drum(3.6,98,12),'#d98a4a',{at:[Math.sin(a)*36,60,Math.cos(a)*36]});ball(b,'#ffc93c',Math.sin(a)*36,-60,Math.cos(a)*36,5.4);}yield;
    b.add(new T.CylinderGeometry(5,29,46,28),'#f0b45c',{at:[0,36,0]});b.add(new T.CylinderGeometry(29,5,46,28),'#fbeecb',{at:[0,84,0]});b.add(new T.CylinderGeometry(14,27,16,26),'#e09a4a',{at:[0,21,1.6],glow:true,plain:true});b.add(drum(6,5,18),'#ffc93c',{at:[0,60,0]});
    b.add(slab([[-10,0],[-6,0],[-16,34],[-20,34]],1.4),'#ffffff',{at:[0,68,20],turn:[-.36,0,0],plain:true});drift(b,64,8,28);
  });

  return {
    draw(c,key){
      if(K.gl.isContextLost()||!Models.use('p:d_'+key,c,1)||!ready['d_'+key])return false;
      const [l,r,t,b]=SIZE[key];c.drawImage(ready['d_'+key],-l,-t,l+r,t+b);return true;
    },
    keys:Object.keys(SIZE)
  };
})();
