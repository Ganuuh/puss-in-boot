// Solid versions of the seal, the penguins and everything that stands on the Frozen Sea. The painted ones in sea.js stay until these are ready.
window.Floe=(()=>{
  const F=window.Forms,K=window.Sculpt,W3=window.Town,P=window.Props;
  if(!F||!W3||!P)return null;
  const {T,cap,egg,carve,Batch,slab}=K,{puff,decal,trace,ball,cord,block,eye,v,Figure,INKC}=F,{mixed,still}=W3,ready=P.ready,SIZE={};
  const drum=(r,h,n=24,r2=r)=>new T.CylinderGeometry(r2,r,h,n),ICE='#a9dcf2',PALE='#e2f5fd',SNOW='#f6fbff',WOOD='#a9683f',RED='#d8524a';
  const add=(b,d,col,depth,o={})=>{const q=puff(d,depth,o);b.add(q.g,col,o.z2?{at:[0,0,o.z2]}:undefined);return q;};
  // box: left, right, top, bottom around the foot
  const plan=(key,box,pitch,yaw,fn,ink=2.4)=>{SIZE[key]=box;Models.plan('p:s_'+key,function*(){
    const b=new Batch(),g=new T.Group();yield* fn(b);g.add(b.build({rough:.7}));g.rotation.y=yaw;yield;
    ready['s_'+key]=still(g,{l:-box[0],r:box[1],t:box[2],b:box[3]},2.2,pitch,ink);});};
  const drift=(b,w,h=8,d=26,x=0,z=8)=>b.add(carve([egg('',[x-w*.3,0,z],[w*.55,h,d],8),egg('',[x+w*.34,0,z+4],[w*.5,h*.8,d*.9],8),egg('',[x,-20,0],[w*3,20,d*4],1,{cut:true})],3),SNOW);
  // A crystal with flat faces: a six sided column with a point.
  const shard=(b,col,x,z,r,h,lean=0,tilt=0,n=6)=>{
    b.add(new T.CylinderGeometry(r*.82,r,h*.7,n),col,{at:[x-Math.sin(lean)*h*.35,h*.35,z+tilt*h*.3],turn:[tilt,x*.13+z*.07,lean]});
    b.add(new T.CylinderGeometry(.8,r*.82,h*.34,n),mixed(col,.4),{at:[x-Math.sin(lean)*h*.86,h*.86,z+tilt*h*.8],turn:[tilt,x*.13+z*.07,lean]});
  };

  plan('berg',[92,92,140,20],.24,-.25,function*(b){
    shard(b,'#8fcbe8',-34,-4,36,82,.14);shard(b,ICE,6,-8,40,128,-.03);shard(b,'#97d2ec',44,2,30,74,-.2);yield;
    shard(b,'#bfe8f7',-54,18,20,44,.3);shard(b,'#c6ebf8',22,26,22,52,-.12);shard(b,PALE,-14,28,15,34,.1);yield;
    b.add(carve([egg('',[-30,78,2],[25,7,20],5),egg('',[44,68,6],[21,6,17],5)],2),SNOW);drift(b,96,10,32);
  });
  plan('spike',[46,52,118,16],.2,-.2,function*(b){for(const [x,z,r,h,a] of [[-18,0,13,72,.16],[4,-4,16,106,-.02],[26,4,12,58,-.24],[-4,14,10,38,.05]])shard(b,x===4?'#b4e4f6':'#c9eefa',x,z,r,h,a);drift(b,46,7,20);});
  plan('cube',[50,54,82,18],.3,-.4,function*(b){ // somebody's boot, still waiting in the ice
    b.add(new T.BoxGeometry(62,46,50),'#9ad4ee',{at:[0,23,0]});b.add(new T.BoxGeometry(56,5,44),PALE,{at:[0,47,0]});for(const [x,z] of [[-31,25],[31,25],[31,-25]])b.add(new T.BoxGeometry(4,46,4),'#d7f2fc',{at:[x,23,z],plain:true});yield;
    const q=puff('M-10 -78 L10 -78 L10 -50 Q30 -46 30 -34 L-12 -34Z',11,{round:.42});b.add(q.g,'#8a4fd0');b.add(puff('M-13 -82 L13 -82 L13 -73 L-13 -73Z',13,{round:.3}).g,'#ffd23f');ball(b,'#5ff0d8',12,-50,11,3.6);
    drift(b,50,7,22);
  });
  plan('cubelet',[34,34,50,12],.3,-.3,function*(b){b.add(new T.BoxGeometry(44,28,36),'#b4e4f6',{at:[0,14,0]});b.add(new T.BoxGeometry(38,4,30),SNOW,{at:[0,29,0]});drift(b,34,5,16);});
  plan('arch',[118,118,164,22],.2,-.16,function*(b){
    b.add(carve([cap('',[-76,0,0],[-72,72,0],28,23,12),cap('',[-72,72,0],[-34,118,-4],23,22,14),cap('',[-34,118,-4],[34,120,-4],22,23,14),cap('',[34,120,-4],[74,78,0],23,22,14),cap('',[74,78,0],[78,0,0],22,30,12),egg('',[0,-22,0],[180,22,90],2,{cut:true})],3),ICE);yield;
    b.add(carve([egg('',[-34,140,-2],[32,7,18],6),egg('',[32,143,-2],[34,7,19],6),egg('',[-78,84,8],[15,5,12],4)],2.2),SNOW);
    for(const [x,y,h] of [[-30,98,26],[-8,96,36],[14,97,22],[36,98,30]])b.add(new T.CylinderGeometry(5,.6,h,8),'#d3f0fb',{at:[x,y-h*.4,4]});
    for(const s of [-1,1])for(let i=0;i<3;i++)cord(b,'#5fa3cc',[[s*98,-20-i*20,12],[s*78,-26-i*20,27],[s*56,-20-i*20,14]],2.4,{plain:true});drift(b,74,9,26,-76);drift(b,74,9,26,78);
  });
  plan('snowman',[62,62,118,16],.18,-.25,function*(b){
    ball(b,SNOW,0,-22,0,31,26,29);ball(b,SNOW,0,-62,0,22.5,21,21);yield;for(const x of [-8,8])ball(b,INKC,x,-67,20,3,3.4,2.4,{plain:true});for(let i=0;i<4;i++)ball(b,INKC,-7+i*4.6,-53+Math.abs(i-1.5)*-1.4,20,1.5,1.5,1.2,{plain:true});
    b.add(new T.CylinderGeometry(.8,4,24,10),'#ff9d3c',{at:v(3,-60,31),turn:[Math.PI/2-.1,0,-.3]});b.add(new T.TorusGeometry(19,5,8,28),'#5f9f68',{at:v(0,-45,0),turn:[Math.PI/2,0,0]});b.add(slab([[-5,0],[5,0],[6,26],[-6,26]],3),'#5f9f68',{at:v(12,-22,24)});
    b.add(drum(25,4,28),'#5b3350',{at:v(0,-80,0)});b.add(drum(16,26,28,17),'#5b3350',{at:v(0,-95,0)});b.add(drum(17.2,6,28),RED,{at:v(0,-86,0),plain:true});
    for(const q of [-1,1]){cord(b,'#7a4a34',[[q*26,-28,4],[q*42,-38,6],[q*55,-50,8]],4.4);cord(b,'#7a4a34',[[q*46,-41,7],[q*54,-38,9]],3);}for(const y of [-30,-18])ball(b,RED,0,y,28.6,3);drift(b,50,6,20);
  });
  plan('barrel',[34,34,72,12],.3,-.2,function*(b){
    b.add(drum(22,20,24,26),WOOD,{at:[0,10,0]});b.add(drum(26,14,24),WOOD,{at:[0,27,0]});b.add(drum(26,20,24,22),WOOD,{at:[0,44,0]});for(const [y,r] of [[7,24],[21,27],[34,27],[49,24]])b.add(new T.TorusGeometry(r,1.8,6,28),'#5b6b80',{at:[0,y,0],turn:[Math.PI/2,0,0]});
    b.add(carve([egg('',[0,55,0],[20,6,19],3)],1.8),SNOW);drift(b,32,5,18);
  });
  plan('anchor',[54,54,112,14],.16,-.35,function*(b){
    const C='#6b7d92';b.add(drum(5,78,14),C,{at:v(0,-46,0)});b.add(drum(4,50,12),C,{at:v(0,-70,0),turn:[0,0,Math.PI/2]});b.add(new T.TorusGeometry(9,3,8,22),C,{at:v(0,-94,0)});b.add(new T.TorusGeometry(36,5,8,26,Math.PI),C,{at:v(0,-40,0),turn:[0,0,Math.PI]});yield;
    for(const q of [-1,1]){ball(b,C,q*25,-70,0,6);b.add(slab([[0,18],[-11,-6],[11,-6]],3),C,{at:v(q*36,-42,0)});}cord(b,'#c98a4a',[[0,-94,4],[14,-76,10],[-6,-52,9],[12,-30,10],[30,-6,16]],4.4);drift(b,54,9,24);
  });
  plan('igloo',[112,112,118,22],.28,-.14,function*(b){
    b.add(carve([egg('',[0,0,0],[90,94,78],3),egg('',[0,-40,0],[160,40,160],1,{cut:true})],3.2),'#eaf6fd');yield;
    for(const h of [22,46,68,84]){const r=Math.sqrt(1-(h/94)**2);b.add(new T.TorusGeometry(1,.012,5,46),'#9cc4dc',{at:[0,h,0],turn:[Math.PI/2,0,0],size:[90*r+.8,78*r+.8,60],plain:true});}
    for(let k=0;k<4;k++)for(let i=0;i<14;i++){const h0=[0,22,46,68][k],h1=[22,46,68,84][k],a=(i+(k%2)*.5)/14*6.283,q=[h0,(h0+h1)/2,h1].map(h=>{const r=Math.sqrt(1-(h/94)**2);return [Math.sin(a)*90.6*r,-h,Math.cos(a)*78.6*r];});if(Math.cos(a)<-.2||Math.abs(q[0][0])<36&&k<2)continue;cord(b,'#9cc4dc',q,1.8,{plain:true});}yield;
    b.add(carve([cap('',[0,16,56],[0,16,98],36,36,4),cap('',[0,14,60],[0,14,130],24,24,2,{cut:true}),egg('',[0,-40,60],[160,40,160],1,{cut:true})],2.4),'#d9edf8');b.add(new T.CylinderGeometry(24,24,2,28),'#ffb35c',{at:[0,14,72],turn:[Math.PI/2,0,0],glow:true,plain:true});
    drift(b,60,8,26,-74,30);drift(b,60,8,26,76,30);
  });
  plan('light',[70,70,300,20],.14,-.2,function*(b){
    const y=[0,34,66,98,130,162,192],r=u=>46-u*.075;for(let i=0;i<6;i++)b.add(drum(r(y[i]),y[i+1]-y[i],36,r(y[i+1])),i%2?RED:'#fff6ea',{at:[0,(y[i]+y[i+1])/2,0]});yield;
    b.add(drum(42,7,36),'#5b6b80',{at:[0,196,0]});b.add(new T.TorusGeometry(40,1.8,6,36),'#5b6b80',{at:[0,212,0],turn:[Math.PI/2,0,0]});for(let i=0;i<12;i++){const a=i*.5236;b.add(drum(1.5,15,8),'#5b6b80',{at:[Math.sin(a)*40,205,Math.cos(a)*40]});}
    b.add(drum(22,38,28),'#ffe07c',{at:[0,220,0],glow:true});for(let i=0;i<8;i++){const a=i*.785;b.add(drum(1.8,40,8),'#5b6b80',{at:[Math.sin(a)*23,220,Math.cos(a)*23]});}b.add(new T.CylinderGeometry(2,33,34,32),RED,{at:[0,256,0]});ball(b,'#ffc93c',0,-277,0,6);yield;
    b.add(puff('M-15 0 L-15 -34 Q0 -50 15 -34 L15 0Z',6,{round:.25}).g,'#7a4a34',{at:[0,0,45]});ball(b,'#ffc93c',9,-20,52,2.4);for(const [x,h,z] of [[0,86,42],[8,146,38]])b.add(puff('M-7 8 L-7 -6 Q0 -13 7 -6 L7 8Z',4,{round:.25}).g,'#ffdc87',{at:[x,h,z-1.5],glow:true});
    b.add(carve([egg('',[-12,202,20],[20,4,14],3)],1.8),SNOW);drift(b,84,11,34);
  });
  // The seal's boat. Hull as a stack of ribs, bow and stern swept up.
  const hull=(b,deck=true)=>{
    const S=13,ring=u=>{const x=-138+u*280,k=Math.sin(Math.PI*clamp(u*.92+.04,0,1)),w=6+46*k**.6,top=60+26*Math.abs(u-.5)**1.6*3.1;return [x,w,top];};
    b.add(carve([...Array.from({length:S},(_,i)=>{const [x,w,h]=ring(i/(S-1));return egg('',[x,h*.62,0],[22,h*.62,w],10);}),egg('',[0,132,0],[190,60,90],2,{cut:true}),egg('',[0,-20,0],[220,20,120],2,{cut:true})],4),WOOD);
    for(const y of [22,38,54]){for(const z of [1])cord(b,'#6f4029',Array.from({length:15},(_,i)=>{const [x,w,h]=ring(.06+i/14*.88);const q=clamp((y-h*.62)/(h*.62),-1,1);return [x,-y-Math.abs(i-7)**1.5*.5,w*Math.sqrt(1-q*q)*.99+1.5];}),2.4,{plain:true});}
    cord(b,RED,Array.from({length:17},(_,i)=>{const u=i/16,[x,w]=ring(u);return [x,-(70+Math.abs(u-.5)**1.8*56),w*.93+3];}),9);cord(b,RED,Array.from({length:17},(_,i)=>{const u=i/16,[x,w]=ring(u);return [x,-(70+Math.abs(u-.5)**1.8*56),-w*.93-3];}),9);
    if(deck)b.add(new T.BoxGeometry(206,4,74),'#c98a4a',{at:[0,66,0]});
  };
  plan('boat',[162,162,254,20],.2,-.2,function*(b){
    hull(b);yield;
    b.add(drum(5.4,176,16,4),'#a5683c',{at:[-6,154,0]});ball(b,'#ffc93c',-6,-245,0,6);b.add(slab([[0,0],[34,-8],[0,-18]],1.4),RED,{at:[-6,238,0]});
    const q=puff('M2 -230 Q88 -196 100 -112 Q50 -100 4 -104Z',15,{round:.6});b.add(q.g,'#fff3dc',{at:[0,0,2]});for(const p of ['M8 -196 Q40 -188 70 -186','M8 -160 Q48 -152 90 -150','M8 -126 Q50 -120 96 -124'])trace(b,q,p,'#d8c09a',1.8,2.4);
    for(const [x,y,c] of [[30,-172,RED],[62,-142,'#ffc93c'],[34,-132,'#5f9f68']])decal(b,q,`M${x-9} ${y-8} L${x+8} ${y-10} L${x+10} ${y+8} L${x-7} ${y+9}Z`,c,{off:3.4});yield;
    const p=puff('M-14 -222 Q-52 -168 -74 -112 L-14 -106Z',9,{round:.6});b.add(p.g,'#ffe2b0');cord(b,'#8a6a4a',[[-6,-240,0],[-70,-160,2],[-134,-92,0]],1.8,{plain:true});cord(b,'#8a6a4a',[[-6,-240,0],[60,-170,-4],[134,-92,0]],1.8,{plain:true});
    b.add(new T.BoxGeometry(96,38,48),'#c98a4a',{at:[-6,86,6]});b.add(new T.BoxGeometry(106,6,58),RED,{at:[-6,107,6]});b.add(carve([egg('',[-20,111,10],[36,5,22],4),egg('',[26,111,4],[18,4,20],4)],2),SNOW);
    for(const x of [-38,22]){b.add(new T.BoxGeometry(24,20,2),'#ffdc87',{at:[x,88,31],glow:true});b.add(new T.BoxGeometry(2.4,20,3),'#6f4029',{at:[x,88,32],plain:true});b.add(new T.BoxGeometry(27,3,4),'#fff1d8',{at:[x,76,32]});}b.add(puff('M-8 0 L-8 -24 Q0 -32 8 -24 L8 0Z',3,{round:.25}).g,'#6f4029',{at:[-8,68,31]});yield;
    b.add(drum(8,60,18),'#5b6b80',{at:[74,96,0]});b.add(drum(11,7,18),'#3f4d60',{at:[74,128,0]});b.add(new T.TorusGeometry(12,4,8,24),'#fff1d8',{at:[-92,56,37],turn:[0,-.2,0]});for(let i=0;i<4;i++)ball(b,RED,-92+Math.cos(i*1.571)*12,-56+Math.sin(i*1.571)*12,38,4.6,4.6,4.6);
    drift(b,120,12,34,-60,30);drift(b,120,11,34,70,30);
  });
  plan('wreck',[176,196,190,34],.22,-.2,function*(b){
    hull(b);b.add(drum(5.4,92,14,5),'#a5683c',{at:[-6,112,0]});yield;
    // The hull is tipped before the snow is laid: bow in the air, stern under the ice.
    const ca=Math.cos(.36),sa=Math.sin(.36);for(const q of [b.p,b.n,b.r])for(let i=0;i<q.length;i+=3){const x=q[i],y=q[i+1];q[i]=x*ca+y*sa;q[i+1]=y*ca-x*sa-(q===b.p?6:0);}
    b.add(carve([egg('',[60,0,20],[96,24,52],12),egg('',[-60,0,26],[74,16,46],12),egg('',[10,0,44],[60,14,30],10),egg('',[0,-22,0],[240,22,140],2,{cut:true})],3.4),SNOW);for(const [x,z,r,h,l] of [[92,30,15,46,-.3],[-104,20,12,34,.4],[44,54,10,26,-.1]])shard(b,'#bfe8f7',x,z,r,h,l);
  });
  plan('sled',[66,74,40,14],.3,-.1,function*(b){for(const z of [-15,15]){cord(b,'#8a5a3a',[[-50,-3,z],[0,-2,z],[40,-3,z],[56,-10,z],[62,-22,z]],5.4);for(const x of [-30,24])b.add(drum(2.6,14,10),'#7a4a34',{at:[x,10,z]});}for(const z of [-13,-4,5,14])b.add(new T.BoxGeometry(96,4,7),'#c98a4a',{at:[-2,19,z]});cord(b,RED,[[62,-22,-15],[76,-26,0],[62,-22,15]],2.6);});
  plan('gate',[80,80,152,18],.2,-.2,function*(b){
    b.add(carve([cap('',[-46,0,0],[-44,60,0],15,14,8),cap('',[-44,60,0],[-22,102,0],14,13,10),cap('',[-22,102,0],[22,102,0],13,13,10),cap('',[22,102,0],[44,60,0],13,14,10),cap('',[44,60,0],[46,0,0],14,15,8),egg('',[0,-20,0],[100,20,60],1,{cut:true})],2.2),ICE);yield;
    b.add(puff('M-34 0 Q-36 -66 -16 -94 L16 -94 Q36 -66 34 0Z',4,{round:.3}).g,'#2f86b8',{at:[0,0,-4],glow:true});for(const q of [-1,1]){shard(b,PALE,q*58,8,9,34,-q*.3);shard(b,'#c6ebf8',q*36,16,7,22,-q*.1);}
    b.add(carve([egg('',[0,117,0],[28,6,14],4)],1.8),SNOW);ball(b,'#fff2fb',0,-126,4,9);drift(b,66,8,24);
  });

  plan('stall',[74,74,128,16],.26,-.2,function*(b){
    for(const x of [-46,46])for(const z of [-20,20])b.add(drum(3.6,96,12),WOOD,{at:[x,48,z]});b.add(new T.BoxGeometry(108,40,46),WOOD,{at:[0,24,4]});for(const y of [14,28])b.add(new T.BoxGeometry(110,2,48),'#6f4029',{at:[0,y,4],plain:true});b.add(new T.BoxGeometry(116,5,54),'#c98a4a',{at:[0,46,4]});yield;
    for(let i=0;i<6;i++){const x=-50+i*20;b.add(new T.BoxGeometry(20.4,4,74),i%2?'#fff1d8':'#c2566a',{at:[x,101,6],turn:[.34,0,0]});b.add(new T.CylinderGeometry(10.2,10.2,4,18),i%2?'#fff1d8':'#c2566a',{at:[x,88,41],turn:[Math.PI/2,0,0]});}
    b.add(new T.TorusGeometry(7,2.4,8,18),'#ffc93c',{at:[-30,58,18],turn:[-.4,0,0]});b.add(drum(2.2,18,8),'#ffc93c',{at:[-20,51,24],turn:[0,0,1.4]});b.add(carve([egg('',[4,52,12],[17,6,12],6),egg('',[14,55,8],[11,5,9],5)],2),'#5f9f68');b.add(drum(13,3,22),'#5b3350',{at:[33,50,14]});b.add(drum(9,15,22),'#5b3350',{at:[33,58,14]});b.add(drum(9.4,3,22),RED,{at:[33,53,14],plain:true});
    b.add(carve([egg('',[-14,116,-10],[34,5,18],4),egg('',[26,115,-6],[22,4,15],4)],2),SNOW);b.add(drum(6,11,14),'#ffe07c',{at:[-50,80,34],glow:true});b.add(drum(7,2,14),'#5b6b80',{at:[-50,87,34]});drift(b,62,7,24,0,20);
  });
  plan('cave',[142,142,190,22],.2,-.12,function*(b){
    b.add(carve([cap('',[-92,0,0],[-76,64,0],36,32,12),cap('',[-76,64,0],[-34,112,0],32,28,14),cap('',[-34,112,0],[34,112,0],28,28,14),cap('',[34,112,0],[76,64,0],28,32,14),cap('',[76,64,0],[92,0,0],32,36,12),egg('',[0,-30,0],[170,30,90],1,{cut:true})],4),'#8fcdea');yield;
    b.add(puff('M-60 0 Q-64 -84 -26 -104 L26 -104 Q64 -84 60 0Z',5,{round:.3}).g,'#1e4a86',{at:[0,0,-22]});b.add(puff('M-34 0 Q-36 -52 -14 -66 L14 -66 Q36 -52 34 0Z',4,{round:.3}).g,'#7fd6ff',{at:[0,0,-16],glow:true});yield;
    shard(b,ICE,-60,-14,24,150,.12);shard(b,PALE,18,-20,28,176,-.04);shard(b,'#97d2ec',70,-12,24,128,-.16);shard(b,'#bfe8f7',-104,22,17,58,.24);shard(b,'#c6ebf8',106,20,18,64,-.24);yield;
    for(const [x,h] of [[-34,26],[-14,38],[8,24],[28,34]])b.add(new T.CylinderGeometry(5,.6,h,8),'#e2f5fd',{at:[x,88-h*.4,16]});b.add(carve([egg('',[-52,104,6],[32,8,22],5),egg('',[34,136,2],[36,8,24],5)],2.4),SNOW);drift(b,76,11,32,-90,10);drift(b,76,11,32,92,10);
  });
  plan('sword',[62,62,172,16],.16,-.3,function*(b){
    const at=y=>[0,y,0],S='#d9fbff';b.add(slab([[-10,34],[10,34],[8,96],[-8,96]],4),S,{at:at(0),glow:true});b.add(slab([[-1.4,30],[1.4,30],[1.4,98],[-1.4,98]],6),'#7fd6ff',{at:at(0),plain:true,glow:true});
    b.add(new T.BoxGeometry(46,9,12),'#ffc93c',{at:at(102)});for(const x of [-24,24])b.add(new T.SphereGeometry(6,16,12),'#ffc93c',{at:[x,102,0]});b.add(drum(5.4,30,14),'#3f6fd8',{at:at(121)});for(const y of [112,120,128])b.add(new T.TorusGeometry(5.6,1.3,6,16),'#ffc93c',{at:at(y),turn:[Math.PI/2,0,0]});
    const st=Array.from({length:10},(_,i)=>{const a=1.571+i*.628,r=i%2?6:13;return [Math.cos(a)*r,Math.sin(a)*r];});b.add(slab(st,5),'#fff0a8',{at:at(146),glow:true});yield;
    shard(b,ICE,-22,6,16,52,.2);shard(b,'#97d2ec',22,4,17,58,-.18);shard(b,PALE,4,20,13,38,-.05);shard(b,'#bfe8f7',-6,-14,18,60,.04);drift(b,46,8,24);
  });

  // ---------- the seal ----------
  function* makeSeal(){
    const f=new Figure({l:-98,r:76,t:188,b:22},{yaw:-.24,pitch:.18}),fur='#8195aa',dark='#6f8296';
    f.joint('body');f.joint('tail','body',-40,-12);f.joint('head','body',4,-88);f.joint('armL','body',-32,-58);f.joint('armR','body',40,-58);
    f.skin('tail',null,b=>b.add(carve([cap('',v(-30,-12,-4),v(-58,-16,-4),14,8,8),egg('',v(-74,-14,8),[18,5,12],6),egg('',v(-68,-30,-12),[14,8,10],6)],2),dark));
    const B=[];f.skin('body',null,b=>{
      b.add(carve([egg('',v(0,-24,0),[46,29,40],14),egg('',v(0,-56,0),[37,38,33],16),egg('',v(4,-88,0),[31,26,28],14),egg('',[0,-20,0],[130,20,110],2,{cut:true})],2.6),fur);
      const q=puff('M-18 -6 Q-28 -52 0 -82 Q32 -76 38 -42 Q40 -14 30 -6Z',12,{round:.5});b.add(q.g,'#dfe8ef',{at:[0,0,29]});
      for(const [x,y,z] of [[-36,-52,14],[-40,-34,20],[-30,-70,15],[-42,-20,18]])ball(b,'#5f7288',x,y,z,4.6,3.8,4,{plain:true});
    });yield;
    f.skin('armL',null,b=>b.add(carve([cap('',v(-32,-60,12),v(-47,-26,26),10,8,6),egg('',v(-48,-20,28),[10,7,9],5)],2),dark));f.skin('armR',null,b=>b.add(carve([cap('',v(38,-60,12),v(52,-28,26),10,8,6),egg('',v(53,-22,28),[10,7,9],5)],2),dark));yield;
    f.skin('head',null,b=>{
      b.add(carve([egg('',v(6,-114,0),[34,31,30],10),egg('',v(11,-95,17),[20,12,14],8)],2.2),fur);
      const q=puff('M-20 -122 Q-6 -134 9 -123 Q24 -134 40 -121 Q42 -102 26 -101 Q12 -102 10 -109 Q5 -100 -9 -101 Q-22 -104 -20 -122Z',7,{round:.5});b.add(q.g,'#3f4d60',{at:[0,0,23]}); // his mask
      for(const x of [2,21])b.add(carve([egg('',v(x,-93,29),[11,8.4,8],4)],1.4),'#eef4f8');ball(b,INKC,11,-101,37,6.2,4.4,4.4,{plain:true});ball(b,'#ffffff',9,-103,41,1.8,1.2,1,{plain:true,glow:true});
      for(const s of [-1,1])for(const y of [-95,-90])cord(b,'#ffffff',[[11+s*15,y,34],[11+s*27,y-2,33],[11+s*37,y-1+(y+92)*1.6,27]],1.6,{plain:true});
    });yield;
    f.skin('head','open',b=>{for(const x of [-4,25])eye(b,x,-114,27,6.2,7.4,{pupil:[1,.6,3.9,5.2]});});f.skin('head','shut',b=>{for(const x of [-4,25])cord(b,'#dfe8ef',[[x-6,-113,30],[x,-110,32],[x+6,-113,30]],2.6,{plain:true});});
    f.skin('head','sad',b=>{cord(b,INKC,[[-12,-123,29],[-4,-127,31],[2,-130,31]],3,{plain:true});cord(b,INKC,[[19,-130,31],[25,-127,31],[33,-123,29]],3,{plain:true});});f.skin('head','say',b=>ball(b,'#7a1f35',11,-84,32,6.4,5,4,{plain:true}));
    f.skin('head',null,b=>{b.add(carve([egg('',v(5,-138,-2),[33,26,30],4),egg('',v(5,-112,0),[60,18,60],3,{cut:true})],2.2),RED);b.add(new T.TorusGeometry(30,6,10,34),'#fff1d8',{at:v(5,-131,-1),turn:[Math.PI/2+.06,0,0]});for(let i=0;i<9;i++)cord(b,'#b23c38',[[5+Math.sin(i*.42-1.7)*28,-136,Math.cos(i*.42-1.7)*26],[5+Math.sin(i*.42-1.7)*19,-153,Math.cos(i*.42-1.7)*18]],1.6,{plain:true});ball(b,'#fff1d8',5,-167,-2,9);});
    return f;
  }
  function drawSeal(f,c,x,y,s,o={}){
    const t=o.t||0,b=Math.sin(t*2);f.move('body',0,b*.8);f.move('head',0,b*1.6,Math.sin(t*1.1)*.05,o.sad?.12:0);f.move('tail',0,0,Math.sin(t*1.7)*.1);
    const clap=o.talk?Math.sin(t*7)*.14:0;f.move('armL',0,0,-.05+b*.03+clap);f.move('armR',0,0,.05-b*.03-clap);const blink=t%4.3>4.16;f.show({open:!blink,shut:blink,sad:o.sad,say:o.talk&&Math.sin(t*14)>0});
    c.save();c.fillStyle='rgba(32,80,120,.24)';c.beginPath();c.ellipse(x,y,60*s,11*s,0,0,7);c.fill();c.restore();f.draw(c,x,y,s,o.flip);
  }
  F.load('seal',makeSeal);seal=F.hook('seal',seal,drawSeal);

  // ---------- penguins: a short film each, since several are on screen ----------
  function* makePenguin(k){
    const f=new Figure({l:-62,r:66,t:118,b:16},{yaw:-.26,pitch:.18}),chick=k===3,coat=chick?'#a9b7c6':'#2c3550',col=[RED,'#ffc93c','#5f9f68','#fff'][k];
    f.joint('all');f.joint('footL','all',-13,-2);f.joint('footR','all',13,-2);f.joint('armL','all',-28,-62);f.joint('armR','all',28,-62);
    for(const [n,q] of [['footL',-1],['footR',1]])f.skin(n,null,b=>b.add(carve([egg('',v(q*13,-3,10),[11,4.6,15],3)],1.5),'#ff9d3c'));
    f.skin('all',null,b=>{b.add(carve([egg('',v(0,-36,0),[34,35,28],10),egg('',v(0,-78,0),[27,25,24],14)],2.2),coat);
      b.add(puff('M-22 -8 Q-30 -46 -13 -66 Q4 -72 21 -65 Q34 -44 26 -8 Q2 2 -22 -8Z',11,{round:.5}).g,chick?'#e6edf3':'#ffffff',{at:[0,0,19]});b.add(puff('M-19 -78 Q-20 -98 -4 -98 Q4 -96 7 -90 Q12 -98 20 -97 Q30 -94 28 -78 Q6 -62 -19 -78Z',8,{round:.5}).g,'#ffffff',{at:[0,0,17]});});yield;
    f.skin('all','open',b=>{for(const x of [-5,17])eye(b,x,-83,24,3.8,4.8,{white:INKC,pupil:[0,0,2,2.4]});});b_(f);
    for(const [n,q] of [['armL',-1],['armR',1]])f.skin(n,null,b=>b.add(carve([cap('',v(q*29,-60,2),v(q*40,-28,8),7,5,5,{flat:[[1,0,0],1.5]})],1.7),chick?'#93a3b4':'#1f2740'));
    if(!chick)f.skin('all',null,b=>{b.add(new T.TorusGeometry(26,6,10,32),col,{at:v(0,-60,0),turn:[Math.PI/2+.05,0,0],size:[1,.92,1.1]});b.add(slab([[-6,0],[6,0],[8,27],[-7,27]],3),col,{at:[-16,30,24],turn:[-.16,0,.1]});});
    else f.skin('all',null,b=>{for(const q of [-5,0,5])cord(b,'#93a3b4',[[q*.4,-100,0],[q,-112,1]],2.6,{plain:true});});
    return f;
  }
  const b_=f=>f.skin('all',null,b=>{b.add(new T.CylinderGeometry(.8,5.6,15,14),'#ff9d3c',{at:v(6,-73,33),turn:[Math.PI/2+.25,0,0]});for(const x of [-14,26])ball(b,'#ffb3b8',x,-73,21,3.6,2.6,2,{plain:true});});
  const N=10,TAU=6.2832;
  const drawPenguin=(f,c,x,y,s,o={})=>{
    const k=o.k||0,t=o.t||0,walk=!!o.m,a=walk?o.m:t*2,i=((Math.round(a/TAU*N)%N)+N)%N,mode=walk?'w':o.slide?'s':'i';
    c.save();c.fillStyle='rgba(32,80,120,.24)';c.beginPath();c.ellipse(x,y,(o.slide?50:31)*s,8*s,0,0,7);c.fill();c.translate(x,y);if(o.slide){c.scale(o.flip?-1:1,1);c.translate(-34*s,(-24+Math.sin(t*9)*2)*s);c.rotate(1.38);}
    F.film(c,'penguin'+k+mode,i,0,0,s,f.box,o.slide?false:o.flip,()=>{const u=i/N*TAU,w=Math.sin(u);f.move('all',0,walk?Math.abs(w)*3:0,walk?w*.13:w*.02);f.move('footL',0,walk?Math.max(0,w)*7:0);f.move('footR',0,walk?Math.max(0,-w)*7:0);const e=o.slide?.95+w*.12:walk?.35+w*.2:.05+Math.abs(w)*.06;f.move('armL',0,0,e);f.move('armR',0,0,-e);f.root.rotation.y=f.yaw;return f;});c.restore();
  };
  const flat=penguin;for(const k of [0,1,2,3])F.load('penguin'+k,()=>makePenguin(k));const birds=[0,1,2,3].map(k=>F.hook('penguin'+k,flat,drawPenguin));penguin=(c,x,y,s,o={})=>birds[(o.k||0)%4](c,x,y,s,o);

  // ---------- ice foxes: filmed like the penguins, up to six stand in the market ----------
  function* makeFox(k){
    const f=new Figure({l:-92,r:72,t:k===3?172:146,b:16},{yaw:-.3,pitch:.18}),W='#eaf3fb',D='#5a6f9e',L='#6f83ac',col=[RED,'#5f9f68','#ffc93c','#7a4fc0'][k];
    f.joint('all');for(const [n,x,z] of [['fl',-10,12],['fr',13,12],['hl',-16,-10],['hr',12,-12]])f.joint(n,'all',x,-24,z);f.joint('tail','all',-20,-28,-8);f.joint('head','all',2,-72);f.joint('arm','all',22,-48,14);
    for(const [n,x,z] of [['fl',-10,12],['fr',13,12],['hl',-16,-10],['hr',12,-12]])f.skin(n,null,b=>b.add(carve([cap('',v(x,-24,z),v(x,-5,z+1),8,6.4,5),egg('',v(x,-4,z+5),[7.6,4.6,9.6],4)],1.8),L));
    f.skin('tail',null,b=>{b.add(carve([cap('',v(-22,-30,-10),v(-48,-32,-14),8,14,9),cap('',v(-48,-32,-14),v(-66,-54,-12),14,10,9)],2.2),W);b.add(carve([cap('',v(-65,-52,-12),v(-76,-70,-10),10,3,6)],2),'#9db4d6');});yield;
    f.skin('all',null,b=>{b.add(carve([egg('',v(0,-32,-2),[27,20,23],12),egg('',v(2,-54,3),[22,20,19],14)],2.2),W);b.add(puff('M-10 -20 Q-16 -48 3 -62 Q22 -48 18 -20Z',9,{round:.5}).g,'#ffffff',{at:[0,0,17]});});yield;
    f.skin('head',null,b=>{
      b.add(carve([egg('',v(1,-96,0),[34,23,25],8),egg('',v(-24,-88,8),[13,10,12],8),egg('',v(27,-88,8),[13,10,12],8),cap('',v(5,-84,18),v(8,-76,38),13,6.5,9)],2.2),W);
      for(const q of [-1,1]){b.add(carve([cap('',v(2+q*20,-108,-2),v(2+q*29,-134,-4),12,2.4,5,{flat:[[0,0,1],1.7]})],1.7),W);b.add(carve([cap('',v(2+q*21,-110,4),v(2+q*28,-128,2),7,1.6,3,{flat:[[0,0,1],1.8]})],1.5),L);}
      const q=puff('M-33 -96 Q-20 -107 1 -99 Q22 -107 36 -96 Q32 -84 19 -84 Q9 -86 2 -91 Q-3 -84 -14 -84 Q-28 -86 -33 -96Z',7,{round:.5});b.add(q.g,D,{at:[0,0,18]});ball(b,INKC,8,-79,43,4.6,3.8,3.8,{plain:true});
    });
    f.skin('head','open',b=>{for(const x of [-14,18])eye(b,x,-94,23,6,5,{white:'#ffe9a0',pupil:[1,0,2.3,4.2]});});f.skin('head','sad',b=>{for(const x of [-14,18])cord(b,'#ffffff',[[x-6,-93,25],[x,-90,27],[x+6,-93,25]],2.8,{plain:true});});f.skin('head','say',b=>ball(b,'#7a1f35',7,-69,32,5,3.6,3.4,{plain:true}));yield;
    f.skin('all',null,b=>{b.add(new T.TorusGeometry(20,6.4,10,30),col,{at:v(2,-64,2),turn:[Math.PI/2+.08,0,0],size:[1.05,1,1]});b.add(slab([[-6,0],[6,0],[8,28],[-7,28]],3),col,{at:[18,30,24],turn:[-.16,0,-.08]});});f.skin('all','button',b=>{b.add(new T.CylinderGeometry(6,6,3,20),'#ff5a4a',{at:v(18,-46,28),turn:[Math.PI/2,0,0]});for(const x of [-1.8,1.8])ball(b,INKC,18+x,-46,30,1,1,.8,{plain:true});});
    if(k===3)f.skin('head',null,b=>{b.add(drum(31,4,32),'#3b2a5a',{at:v(3,-116,-2),turn:[0,0,.06]});b.add(drum(20,34,32,22),'#3b2a5a',{at:v(4,-135,-2),turn:[0,0,.06]});b.add(drum(21,7,32),'#ffc93c',{at:v(3,-122,-2),turn:[0,0,.06],plain:true});});
    f.skin('arm','lamp',b=>{b.add(carve([cap('',v(20,-50,14),v(44,-48,24),7,5.4,5)],1.6),W);cord(b,INKC,[[44,-48,24],[46,-36,24]],2,{plain:true});b.add(drum(8,17,16),'#ffe07c',{at:v(46,-26,24),glow:true});for(const y of [-36,-16])b.add(drum(9.4,3,16),'#5b6b80',{at:v(46,y,24)});});
    return f;
  }
  const drawFox=(f,c,x,y,s,o={})=>{
    const k=o.k||0,t=o.t||0,walk=!!o.m,a=walk?o.m:t*2,i=((Math.round(a/TAU*N)%N)+N)%N,say=o.talk&&Math.sin(t*14)>0,mode=(walk?'w':'i')+(o.lamp?'l':'')+(o.sad?'s':'')+(o.button?'b':'')+(say?'t':'');
    c.save();c.fillStyle='rgba(32,80,120,.24)';c.beginPath();c.ellipse(x,y,42*s,9*s,0,0,7);c.fill();c.restore();
    F.film(c,'fox'+k+mode,i,x,y,s,f.box,o.flip,()=>{const u=i/N*TAU,w=Math.sin(u);f.move('all',0,walk?Math.abs(w)*3:w*.6);f.move('head',0,walk?0:w*.8,walk?w*.03:0,o.sad?.2:0);f.move('tail',0,0,w*.16);const e=walk?w*.5:0;for(const [n,q] of [['fl',1],['hr',1],['fr',-1],['hl',-1]])f.move(n,0,0,0,e*q);f.move('arm',0,0,walk?w*.08:0);f.show({open:!o.sad,sad:o.sad,say,button:o.button,lamp:o.lamp});f.root.rotation.y=f.yaw;return f;});
  };
  const flatFox=fox;for(const k of [0,1,2,3])F.load('fox'+k,()=>makeFox(k));const pack=[0,1,2,3].map(k=>F.hook('fox'+k,flatFox,drawFox));fox=(c,x,y,s,o={})=>pack[(o.k||0)%4](c,x,y,s,o);

  // ---------- the Tusk Lord ----------
  function* makeTusk(){
    const f=new Figure({l:-190,r:190,t:300,b:80},{yaw:-.12,pitch:.16}),skin='#9a6f63',pale='#c79a86',dark='#7f574e';
    f.joint('body',null,0,0);f.joint('head','body',0,-128);f.joint('armL','body',-86,-84);f.joint('armR','body',86,-84);
    f.skin('body',null,b=>{b.add(carve([egg('',v(0,-46,0),[108,60,74],18),egg('',v(0,-92,0),[84,62,60],22),egg('',v(0,-128,0),[62,38,48],18),egg('',[0,-30,0],[260,30,200],2,{cut:true})],4.4),skin);
      b.add(puff('M-60 0 Q-70 -62 0 -86 Q70 -62 60 0Z',17,{round:.5}).g,pale,{at:[0,0,58]});for(const [x,y,z] of [[-78,-96,38],[80,-92,38],[-92,-46,40],[94,-44,40]])ball(b,dark,x,y,z,7,6,5,{plain:true});});yield;
    f.skin('body','loot',b=>{ // everything he has tied to himself
      for(const q of [-1,1])cord(b,'#d8b26a',[[q*92,-86,34],[q*70,-66,66],[q*34,-56,78],[0,-54,80]],6);cord(b,'#d8b26a',[[-106,-34,36],[-60,-24,76],[0,-20,86],[60,-24,76],[106,-34,36]],6);
      b.add(new T.TorusGeometry(9,3,8,20),'#ffc93c',{at:v(-62,-48,80)});b.add(drum(2.8,24,8),'#ffc93c',{at:v(-62,-28,80)});b.add(new T.CylinderGeometry(6,15,20,20),'#ffc93c',{at:v(64,-42,80)});ball(b,INKC,64,-29,80,4);
      b.add(carve([cap('',v(-22,-12,90),v(-22,4,92),8,8,5),egg('',v(-14,6,96),[14,7,8],5)],1.8),RED);b.add(carve([egg('',v(26,-10,90),[12,13,9],4),egg('',v(26,-26,90),[9,8,8],4),egg('',v(18,-33,90),[4,4,3],2),egg('',v(34,-33,90),[4,4,3],2)],1.8),'#c98a4a');});yield;
    for(const [n,q] of [['armL',-1],['armR',1]])f.skin(n,null,b=>{b.add(carve([cap('',v(q*86,-86,14),v(q*98,-34,34),24,19,12),egg('',v(q*98,-20,40),[25,15,15],10)],3),dark);for(const z of [-8,0,8])cord(b,'#5d3a34',[[q*98+z,-18,54],[q*98+z*1.2,-8,53]],2.4,{plain:true});});yield;
    f.skin('head',null,b=>{
      b.add(carve([egg('',v(0,-152,0),[62,50,50],14),egg('',v(0,-124,8),[52,30,40],14)],3.4),'#a87a6c');for(const q of [-1,1])b.add(carve([egg('',v(q*20,-128,44),[25,19,18],7)],2.4),'#d9b09c');ball(b,INKC,0,-146,56,12,8,7,{plain:true});ball(b,'#ffffff',-3,-149,62,3,2,1.4,{plain:true,glow:true});
      for(const q of [-1,1]){b.add(carve([cap('',v(q*22,-116,48),v(q*26,-80,56),10,8,3),cap('',v(q*26,-80,56),v(q*25,-46,50),8,1.8,3)],1.6),'#fff4d8');for(let i=0;i<4;i++){ball(b,'#7a4a40',q*(14+i*7),-128+i%2*7,62-i*2.4,2,2,1.6,{plain:true});}for(let i=0;i<3;i++)cord(b,'#fff1d8',[[q*36,-126+i*6,54],[q*56,-126+i*9,50],[q*70,-122+i*13,42]],1.8,{plain:true});}
    });yield;
    f.skin('head','open',b=>{for(const q of [-1,1])eye(b,q*28,-164,43,8.6,9.6,{pupil:[-q*2,.6,4.6,6]});});f.skin('head','angry',b=>{for(const q of [-1,1])cord(b,'#5d3a34',[[q*14,-170,48],[q*28,-178,48],[q*44,-184,42]],7,{plain:true});});f.skin('head','sad',b=>{for(const q of [-1,1])cord(b,'#5d3a34',[[q*14,-182,47],[q*28,-178,48],[q*44,-170,42]],6,{plain:true});});
    f.skin('head','shut',b=>{for(const q of [-1,1])cord(b,INKC,[[q*28-10,-161,48],[q*28,-167,50],[q*28+10,-161,48]],3.4,{plain:true});});f.skin('head','dizzy',b=>{for(const q of [-1,1])for(const d of [-1,1])cord(b,INKC,[[q*28-8,-164-8*d,49],[q*28+8,-164+8*d,49]],3.6,{plain:true});});f.skin('head','say',b=>ball(b,'#7a1f35',0,-106,50,13,10,7,{plain:true}));
    f.skin('head',null,b=>{b.add(new T.CylinderGeometry(46,45,16,40),'#8fd6f2',{at:v(0,-196,-2)});for(let i=0;i<7;i++){const a=i*.8976;b.add(new T.CylinderGeometry(.8,9,i%2?26:34,6),i%2?PALE:ICE,{at:v(Math.sin(a)*40,-214,Math.cos(a)*38-2)});}ball(b,'#ffc93c',0,-196,45,7,7,4);});
    return f;
  }
  function drawTusk(f,c,x,y,s,o={}){
    const t=o.t||0,m=o.mode||'idle',b=Math.sin(t*1.7),w=clamp((o.w||0)*1.5,0,1),wind=m==='wind'?w:0,calm=m==='calm',stun=m==='stun',hit=m==='hit',say=o.talk&&Math.sin(t*12)>0||o.kind==='roar'&&(hit||wind>.4);
    f.move('body',0,b*1.4,stun?Math.sin(t*6)*.05:0,0);f.move('head',0,b*2+(o.kind==='slam'?wind*16-(hit?22:0):o.kind==='roar'?wind*10:0),stun?Math.sin(t*6)*.12:0,hit?.3:stun?.26:-wind*.28);
    const L=stun?-.7:m==='wind'&&o.kind==='throw'?-2.3*wind:m==='wind'&&o.kind==='slam'?-2.2*wind:hit&&o.kind==='slam'?.3:b*.05,R=stun?.7:m==='wind'&&o.kind==='slam'?2.2*wind:hit&&o.kind==='slam'?-.3:-b*.05;f.move('armL',0,0,L);f.move('armR',0,0,R);
    f.show({open:!calm&&!stun,shut:calm,dizzy:stun,angry:!calm&&!stun&&!o.sad,sad:o.sad&&!calm&&!stun,say,loot:!calm});if(m!=='sink'){c.save();c.fillStyle='rgba(20,60,100,.28)';c.beginPath();c.ellipse(x,y+2*s,118*s,17*s,0,0,7);c.fill();c.restore();}f.draw(c,x,y,s,o.flip);
  }
  F.load('tusk',makeTusk);tusk=F.hook('tusk',tusk,drawTusk);

  return {
    draw(c,key){
      if(!SIZE[key]||K.gl.isContextLost()||!Models.use('p:s_'+key,c,1)||!ready['s_'+key])return false;
      const [l,r,t,b]=SIZE[key];c.drawImage(ready['s_'+key],-l,-t,l+r,t+b);return true;
    },keys:Object.keys(SIZE)
  };
})();
