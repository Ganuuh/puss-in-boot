// Everyone who is not a cat, as volumetric figures. Shapes, colours and timing are taken from the drawings in gran.js, boot.js, shop.js, hunt.js, myst.js and ink.js.
window.Cast=(()=>{
  const F=window.Forms,K=window.Sculpt;
  if(!F)return null;
  const {T,cap,egg,spike,carve}=K,{puff,decal,trace,arc,ball,cord,block,eye,v,Figure,INKC,halo}=F,TAU=Math.PI*2;
  const original={gran,mouse,camel,horse,toad,bankhar,crow,snail,heron,hood,person,car,firstBoot};
  const add=(b,d,col,depth,o={})=>{const q=puff(d,depth,o);b.add(q.g,col,o);return q;};
  const xmark=(b,x,y,z,r,w=3)=>{cord(b,INKC,[[x-r,y-r*.8,z],[x+r,y+r*.8,z]],w,{plain:true});cord(b,INKC,[[x+r,y-r*.8,z],[x-r,y+r*.8,z]],w,{plain:true});};
  // steamed dumpling, pinched by hand
  let bunShape;const bun=(b,x,y,z,s)=>{
    bunShape=bunShape||carve([egg('',[0,-3,0],[20,13,17],7),...Array.from({length:8},(_,i)=>{const a=i/8*TAU;return cap('',[Math.cos(a)*13,4,Math.sin(a)*11],[Math.cos(a+.5)*4,14,Math.sin(a+.5)*4],3,2.6,3);})],2.2);
    b.add(bunShape,'#fff0d4',{at:v(x,y,z),size:s});for(let i=-2;i<=2;i++){const a=i*.55;b.add(K.tube([[Math.sin(a)*4,15,Math.cos(a)*4],[Math.sin(a)*13,8,Math.cos(a)*12],[Math.sin(a)*18,0,Math.cos(a)*16]],1,8),'#b98a62',{at:v(x,y,z),size:s,plain:true});}
  };

  // ---------- Grandma ----------
  function* makeGran(){
    const f=new Figure({l:-85,r:85,t:172,b:22},{yaw:-.16}),purple='#8a5aa8';
    f.joint('body');f.joint('head','body',0,-101);
    f.skin('body',null,b=>{for(const q of [-1,1])add(b,`M${q*15-10} 0 L${q*15-8} -14 L${q*15+8} -14 L${q*15+11} 0Z`,'#4a3340',9,{z:5,round:.35});});yield;
    f.skin('body',null,b=>{
      const dress=add(b,'M-27 -76 Q-45 -34 -41 -8 Q0 2 41 -8 Q45 -34 27 -76 Q0 -88 -27 -76Z',purple,31,{round:.36});
      decal(b,dress,'M-20 -58 L20 -58 Q27 -30 23 -10 Q0 -5 -23 -10 Q-27 -30 -20 -58Z','#fff3df',{off:1.4});
      decal(b,dress,'M2 -38 L17 -38 L16 -20 L3 -20Z','#f3dfc0',{off:2.2,line:1.3});ball(b,'#e2483d',9,-29,dress.z(9,-29)+3.4,4.2,3.6,1.6);
      for(const X of [-32,-29,29,32])trace(b,dress,[[X*.8,-60],[X,-34],[X,-13]],'#6d4389',1.7,.3);
      b.add(new T.TorusGeometry(30,4.4,10,40),'#ffc93c',{at:v(0,-57.5,0),turn:[Math.PI/2,0,0],size:[1.06,1.08,1]});
      const bow='M0 0 Q-12 -9 -13 0 Q-12 8 0 0 Q12 -9 13 0 Q12 8 0 0Z';b.add(puff(bow,3).g,'#ffc93c',{at:v(-14,-57,28)});
    });yield;
    f.rope('body','armL',purple,11);f.rope('body','armR',purple,11);
    f.joint('handL','body');f.joint('handR','body');for(const n of ['handL','handR'])f.skin(n,null,b=>{ball(b,'#5a4250',0,0,0,6.6,6.2,6);ball(b,'#5a4250',3,-4,2,2.6,3.6,2.6);});
    f.skin('head',null,b=>{
      for(const q of [-1,1])add(b,`M${q*22} -105 Q${q*46} -105 ${q*42} -89 Q${q*30} -87 ${q*21} -95Z`,'#e8c8b4',6,{z:-3});
      for(const [a,e,r] of [[-20,-14,12],[20,-14,12],[-24,2,10],[24,2,10],[-9,-22,13],[9,-22,13],[-22,12,7],[22,12,7]]){ // silver curls, wound like wool
        ball(b,'#fffaf0',a,e-101,0,r,r,r*.95);cord(b,'#a79b99',arc(a,e-101,r*.55,.4,5.4,12).map(([x,y],i)=>[x,y,r*.95*Math.sqrt(Math.max(.1,1-((x-a)**2+(y-e+101)**2)/r/r))-.2]),1.5,{plain:true});}
    });yield;
    f.skin('head',null,b=>{
      const face=add(b,'M-20 -107 Q-20 -121 0 -121 Q20 -121 20 -107 Q18 -81 0 -77 Q-18 -81 -20 -107Z','#f3dcc8',19,{round:.4});
      const shawl=add(b,'M-27 -113 Q-26 -139 0 -140 Q26 -139 27 -113 Q0 -127 -27 -113Z','#e2483d',24,{round:.42});
      b.add(carve([egg('',v(0,-117,-9),[25,22,17],8),egg('',v(0,-98,-13),[17,15,11],10)],2.6),'#e2483d');
      for(const [a,e] of [[-14,-25],[0,-32],[14,-25],[-20,-18],[20,-18]])ball(b,'#ffe08a',a,e-101,shawl.z(a,e-101)+.2,2.7,2.7,1.2,{plain:true});
      trace(b,shawl,'M-25 -116 Q0 -129 25 -116','#ffc93c',1.8);
      add(b,'M-3 -76 Q-17 -80 -13 -70 Q-7 -67 0 -73 Q7 -67 13 -70 Q17 -80 3 -76Z','#e2483d',5,{z:15});
      for(const q of [-1,1]){
        const gx=q*9,z=face.z(gx,-102);b.add(new T.TorusGeometry(8.6,1.5,8,26),'#d99a2c',{at:v(gx,-102,z+2.4),turn:[0,q*.22,0]});
        cord(b,'#d99a2c',[[q*17,-104,z],[q*24,-106,6]],2);
        ball(b,'#f0928c',q*13.4,-91,face.z(q*13,-91)-.4,4.8,3.2,1.3,{plain:true});
        for(const p of [arc(q*9,-104,5,q>0?-1.9:-2.2,q>0?-1:-1.3),`M${q*6} -92 Q${q*9} -90 ${q*9} -86`,`M${q*12} -94 L${q*16} -95`])trace(b,face,p,'#ba8068',1.3,.2);
        trace(b,face,`M${q*4} -111 Q${q*9} -115 ${q*14} -112`,'#968887',2.4);
      }
      cord(b,'#d99a2c',[[-1.5,-102,face.z(0,-102)+3.4],[1.5,-102,face.z(0,-102)+3.4]],2);
      ball(b,'#eab59c',0,-95.5,face.z(0,-95)+.6,3.5,3.7,3.4);
    });yield;
    const mood=(name,sad)=>f.skin('head',name,b=>{
      const face=puff('M-20 -107 Q-20 -121 0 -121 Q20 -121 20 -107 Q18 -81 0 -77 Q-18 -81 -20 -107Z',19,{round:.4});
      for(const q of [-1,1])trace(b,face,arc(q*9,sad?-98:-101,4.8,sad?.2:Math.PI+.2,sad?Math.PI-.2:TAU-.2),INKC,2.7,.8);
      trace(b,face,`M-6 -87 Q0 ${sad?-90:-82} 6 -87`,INKC,2.7,.8);
    });
    mood('glad',0);mood('sad',1);
    f.skin('body','plate',b=>{b.add(new T.CylinderGeometry(34,28,5,34),'#dfe9f5',{at:v(0,-40,38),size:[1,1,.45]});for(let i=-1;i<2;i++)bun(b,i*17,-48,38,.62);});
    return f;
  }
  function drawGran(f,c,x,y,s,o={}){
    const t=o.t||0,b=Math.sin(t*2)*1.4,w=o.wave?Math.sin(t*6)*8:0,front=o.plate?39:25;
    f.move('body',0,b);f.move('head',0,0,Math.sin(t*1.3)*.03);
    f.r.armL.set([[-26,-70,0],[-41,-55,8],[-30,-44,front]]);f.move('handL',-28,-43);f.j.handL.position.z=front+2;
    f.r.armR.set(o.wave?[[26,-70,0],[46,-80,4],[50+w*.4,-104,8]]:[[26,-70,0],[41,-55,8],[30,-44,front]]);f.move('handR',o.wave?50+w*.4:28,o.wave?-108:-43);f.j.handR.position.z=o.wave?9:front+2;
    f.show({glad:!o.sad,sad:o.sad,plate:o.plate});shade(c,x,y,42*s,8*s,.26);f.draw(c,x,y,s,o.flip);
    if(o.plate){c.save();c.translate(x,y);c.scale(s,s);c.strokeStyle='#fff';c.lineWidth=4;c.lineCap='round';for(let i=0;i<2;i++){const q=(t*.6+i/2)%1;c.globalAlpha=(1-q)*.7;c.beginPath();c.moveTo(-8+i*16,-60-q*24);c.quadraticCurveTo(-14+i*16,-70-q*24,-8+i*16,-80-q*24);c.stroke();}c.restore();}
  }
  const mixed=(col,k)=>'#'+[1,3,5].map(i=>{const q=parseInt(col.slice(i,i+2),16);return Math.round(k<0?q*(1+k):q+(255-q)*k).toString(16).padStart(2,'0');}).join('');
  const shade=(c,x,y,rx,ry,a=.24)=>{c.save();c.fillStyle=`rgba(20,14,50,${a})`;c.beginPath();c.ellipse(x,y,rx,ry,0,0,7);c.fill();c.restore();};

  // ---------- the mice ----------
  function* makeMouse(k){
    const f=new Figure({l:-55,r:55,t:100,b:16}),fur=['#a79bb0','#c9a27e','#8791b5'][k],pink='#f0a5ae';
    f.rope((f.joint('body'),'body'),'tail',pink,4,{n:12});f.joint('head','body',0,-36);
    f.skin('body',null,b=>{const q=add(b,'M-17 0 Q-24 -32 0 -36 Q24 -32 17 0 Q0 5 -17 0Z',fur,16);decal(b,q,arc(0,-11,10.5,0,TAU,20),'#fbeadd',{line:0});for(const s of [-1,1]){ball(b,pink,s*8,0,12,6,3.4,8);}});yield;
    f.skin('head',null,b=>{
      for(const q of [-1,1]){ball(b,fur,q*19,-54,-3,13,13,5);ball(b,pink,q*19,-53,.6,8,8,3,{plain:true});}
      const h=add(b,'M-20 -38 Q-21 -57 0 -58 Q21 -57 20 -38 Q12 -24 0 -23 Q-12 -24 -20 -38Z',fur,18);
      ball(b,'#fff1e4',0,-32,12.5,9,6.6,7,{plain:true});ball(b,'#e8657a',0,-34.5,20,3.9,3,2.8);trace(b,{z:()=>19.6},'M-4 -29 Q-2 -26.6 0 -29 Q2 -26.6 4 -29',INKC,1.5);
      for(const q of [-1,1])for(const a of [-3,1])cord(b,'#5a4a58',[[q*8,-32+a,16],[q*25,-34+a*2.6,13]],.9,{plain:true});
      for(const q of [-1,1])ball(b,'#e88f98',q*14,-34,h.z(q*14,-34)-.3,3.4,2.2,1,{plain:true});
    });yield;
    const hz=x=>17.2-Math.abs(x)*.16;
    f.skin('head','eyes',b=>{for(const q of [-8,8]){ball(b,'#150c0a',q,-43,hz(q),4.7,5.8,2.6,{plain:true});ball(b,'#ffffff',q-1.5,-45.2,hz(q)+2.3,1.8,2,.8,{plain:true,glow:true});}});
    f.skin('head','hit',b=>{for(const q of [-8,8])xmark(b,q,-42.5,hz(q)+1,4);});
    f.skin('head','hat',b=>{add(b,'M-15 -57 Q-20 -78 -5 -74 Q0 -84 6 -74 Q20 -78 15 -57Z','#ffffff',15);b.add(new T.CylinderGeometry(15,14.5,8,24),'#ffffff',{at:v(0,-58,0)});});
    f.skin('body','scarf',b=>{b.add(new T.TorusGeometry(13.6,4.4,8,26),'#3aa5a0',{at:v(0,-24,0),turn:[Math.PI/2+.1,0,0]});add(b,'M4 -24 L13 -23 L14 -8 L6 -7Z','#3aa5a0',3,{z:15});});
    f.skin('body','bz',b=>bun(b,0,-10,20,.62));
    f.joint('paws','body');f.skin('paws','near',b=>{for(const q of [-1,1])ball(b,pink,q*9,-13,15,4.6,4.6,4);});f.skin('paws','wide',b=>{for(const q of [-1,1])ball(b,pink,q*13,-13,22,4.6,4.6,4);});
    return f;
  }
  function drawMouse(f,c,x,y,s,o={}){
    const t=o.t||0,k=(o.k||0)%3,b=Math.sin(t*7+k)*1.5;
    f.r.tail.set([[-12,-6,-5],[-27,-3,-8],[-37,-10+Math.sin(t*5)*2,-8],[-36,-22+Math.sin(t*5)*4,-8]]);
    f.j.body.scale.set(1,1-b/60,1);f.move('head',0,0,Math.sin(t*2.3+k)*.03);
    f.show({eyes:!o.hit,hit:o.hit,hat:o.hat,scarf:o.scarf,bz:o.bz,near:!o.bz,wide:o.bz});shade(c,x,y,24*s,5*s,.2);f.draw(c,x,y,s,o.flip);
  }

  // ---------- the camel ----------
  function* makeCamel(){
    const f=new Figure({l:-105,r:160,t:215,b:24},{yaw:-.3}),fur='#d9a564',dark='#a8713f',blue='#4f7fd9',pink='#ff5b8a';
    f.joint('body');f.joint('head','body',76,-134);f.joint('jaw','head',22,-124);f.joint('mic','body',126,-116);
    for(const [n,col] of [['a','#c18f50'],['b','#c18f50'],['c',fur],['d',fur]]){f.joint('root'+n);f.rope('root'+n,n,col,t=>6.4-t*1.6,{n:12});f.joint('f'+n);f.skin('f'+n,null,b=>{ball(b,dark,3,-4,0,11,6,8.5);trace(b,{z:()=>8},[[6,-8],[8,-1]],INKC,1.6);});}
    f.joint('tailtip');f.rope('body','tail',fur,5,{n:8});f.skin('tailtip',null,b=>b.add(carve([egg('',[0,0,0],[6,9,5]),spike('',0,-3,0,-2,-12,0,4,3)],1.6),dark));yield;
    f.skin('body',null,b=>{
      const body=add(b,'M-54 -48 Q-66 -88 -44 -92 Q-34 -128 -16 -94 Q-4 -86 6 -94 Q22 -130 34 -92 Q62 -86 52 -52 Q0 -34 -54 -48Z',fur,30);
      for(const X of [-27,20])add(b,`M${X-13} -101 Q${X-2} -134 ${X+13} -101 Q${X+4} -94 ${X} -101 Q${X-6} -93 ${X-13} -101Z`,dark,17,{round:.42});
      const rug='M-30 -86 L26 -86 L22 -52 L-26 -52Z';decal(b,body,rug,pink,{off:2});trace(b,body,'M-25 -57 L21 -57','#ffc93c',2.6,2.4);trace(b,body,'M-28 -81 L24 -81','#ffc93c',2.6,2.4);
      for(let i=0;i<3;i++)ball(b,'#ffc93c',-14+i*13,-69,body.z(-14+i*13,-69)+2.4,4.4,4.4,1.8);
      for(let i=0;i<9;i++)cord(b,'#ffc93c',[[-24+i*5.6,-51,body.z(-24+i*5.6,-53)+1],[-24+i*5.6,-45,body.z(-24+i*5.6,-53)+1]],2.6,{plain:true});
      for(const [x,y] of [[-46,-60],[-44,-74],[38,-78],[42,-64]])trace(b,body,[[x,y],[x+3,y+7]],'#b98548',1.8,.2);
    });yield;
    f.rope('body','neck',fur,t=>10-t*2);
    f.skin('head',null,b=>{ // written around the head's own pivot
      const q=(d)=>d.replace(/(-?[\d.]+) (-?[\d.]+)/g,(_,a,c)=>`${+a+76} ${+c-134}`),h=add(b,q('M-20 -16 Q0 -28 16 -16 Q42 -12 44 4 Q40 18 18 15 Q-12 20 -20 4Z'),fur,17);
      const m=add(b,q('M16 0 Q42 -8 45 5 Q38 18 18 14Z'),'#f0cf9a',14.5,{z:1});ball(b,INKC,113,-136,m.z(111,-134)+1,2,1.7,1.2,{plain:true});
      for(const s of [1,-1]){ball(b,'#ffffff',84,-143,s*13,8.8,9,7);ball(b,INKC,86,-142,s*18.2,4.6,5.6,2.6,{plain:true});ball(b,'#ffffff',87,-144,s*19.4,1.2,1.4,.6,{plain:true,glow:true});
        b.add(LID,'#d9a564',{at:v(84,-144,s*13),size:[9.6,9.6,8],turn:[0,0,-.12]});}
      const cp=add(b,q('M-20 -14 Q-22 -38 0 -38 Q18 -38 17 -20 Q-2 -14 -20 -14Z'),blue,19,{round:.42});for(const x of [-8,4])trace(b,cp,[[x+76,-170],[x+75,-151]],'#365fae',1.6,.3);
      add(b,q('M10 -20 Q30 -24 34 -14 Q24 -12 14 -14Z'),blue,14,{round:.4});ball(b,'#ffc93c',74,-174,0,6.4);
      b.add(K.tube(Array.from({length:11},(_,i)=>{const a=-Math.PI/2+(i/10-.5)*Math.PI*1.08;return [70+Math.cos(a)*2,148+-(Math.sin(a)*26)-4,Math.cos(a)*23];}),3.6,30),'#2b2643');
      for(const s of [1,-1]){b.add(new T.CylinderGeometry(1,1,7,22),pink,{at:v(65,-138,s*20),turn:[Math.PI/2,0,0],size:[10,1,12.5]});b.add(new T.CylinderGeometry(1,1,3,22),'#ffd0de',{at:v(65,-138,s*24.4),turn:[Math.PI/2,0,0],size:[6,1,8],plain:true});}
    });yield;
    f.skin('head','shut',b=>trace(b,{z:x=>14-Math.abs(x-98)*.16},'M94 -126 Q108 -119 119 -128',INKC,2.6));
    f.skin('head','say',b=>{ball(b,'#7a1f35',107,-123,7,8.4,5.6,8);ball(b,'#ff8a9c',107,-120.6,10,5,2.6,5.6,{plain:true});});
    f.skin('mic','mic',b=>{b.add(new T.CylinderGeometry(5,4,36,16),'#2b2643',{at:v(126,-98,22)});ball(b,'#c3c9de',126,-122,22,11,13,11);for(const y of [-126,-121,-116])b.add(new T.TorusGeometry(10.4,.8,5,24),'#7f88a6',{at:v(126,y,22),turn:[Math.PI/2,0,0],plain:true});b.add(new T.CylinderGeometry(7.4,7.4,4,18),'#ffc93c',{at:v(126,-112,22)});});
    return f;
  }
  const LID=new T.SphereGeometry(1,16,8,0,TAU,0,Math.PI*.42);
  function drawCamel(f,c,x,y,s,o={}){
    const t=o.t||0,on=o.amt||0,m=o.m||0,b=Math.sin(m*2)*3*on+Math.sin(t*2.4)*1.5;
    f.move('body',0,b);
    for(const [n,X,ph,z] of [['a',-30,3.1,-15],['b',32,0,-15],['c',-42,0,15],['d',42,3.1,15]]){const a=Math.sin(m+ph)*14*on,up=Math.max(0,Math.cos(m+ph))*8*on;f.r[n].set([[X,-56+b,z],[X+a*.4,-28,z],[X+a,-6-up,z]]);f.move('f'+n,X+a,-up,-up*.03);f.j['f'+n].position.z=z;}
    const w=Math.sin(t*3)*6;f.r.tail.set([[-52,-72,0],[-61,-66+w*.4,0],[-68,-54+w-b,0]]);f.move('tailtip',-69,-50+w);
    f.r.neck.set([[42,-68,0],[64,-73,0],[70,-104,0],[73,-126,0]]);
    f.move('head',0,Math.sin(t*6)*(o.talk?2.5:.6),o.talk?Math.sin(t*5)*.06:0);const say=o.talk&&Math.sin(t*15)>-.1;
    f.move('mic',0,b,-.7);f.show({say,shut:!say,mic:o.mic});shade(c,x,y,72*s,11*s,.22);f.draw(c,x,y,s,o.flip);
  }

  // ---------- Salkhi the horse ----------
  function* makeHorse(){
    const f=new Figure({l:-115,r:135,t:200,b:24},{yaw:-.3}),fur='#8f5a38',dark='#5e3a26',mane='#2f2140';
    f.joint('body');
    for(const [n,col,shoe] of [['a',dark,'#5fd6a4'],['b',dark,'#ff7a90'],['c',fur,'#ffc93c'],['d',fur,'#4fb0ff']]){f.joint('root'+n);f.rope('root'+n,n,col,t=>7-t*2.6,{n:12});f.joint('f'+n);
      f.skin('f'+n,null,b=>{const q=add(b,'M-9 -16 L6 -16 L8 -9 Q19 -8 18 0 L-9 0Z',shoe,8.4,{round:.35});block(b,'#ffffff',4.5,-2,0,28,4,17);for(const X of [4,8])trace(b,q,[[X-3,-13+X*.4],[X+4,-14+X*.6]],'#fff6dc',1.8,.4);});}
    f.rope('body','tail',mane,t=>6+Math.sin(t*2.9)*8-t*4,{n:14});yield;
    f.skin('body',null,b=>{
      const q=add(b,'M-54 -62 Q-60 -98 -26 -96 Q4 -88 34 -98 Q62 -94 54 -58 Q10 -38 -54 -62Z',fur,27);
      add(b,'M30 -88 Q50 -126 66 -140 L88 -126 Q72 -100 58 -72Z',fur,15);
      decal(b,q,'M-26 -98 Q0 -88 26 -98 L22 -66 L-22 -66Z','#5fb6e8',{off:2.2});for(let i=0;i<4;i++)ball(b,'#ffc93c',-14+i*9.5,-70,q.z(-14+i*9.5,-70)+2.4,2.8,2.8,1.4);trace(b,q,'M-21 -67 L21 -67','#3f8cc4',2.4,2.4);
      b.add(carve([egg('',v(0,-94,0),[23,7,20],8),egg('',v(-20,-99,0),[7,9,17],7),egg('',v(19,-100,0),[6,8,12],7)],2.4),'#a8572f');cord(b,'#3b2a35',[[14,-92,q.z(12,-90)],[12,-70,q.z(12,-70)+3],[12,-52,q.z(12,-60)+3]],3);
      b.add(new T.TorusGeometry(6,1.5,7,16),'#c3c9de',{at:v(12,-47,q.z(12,-60)+3)});
      const h=add(b,'M62 -150 Q88 -158 100 -134 Q118 -122 112 -108 Q100 -100 84 -112 Q64 -116 62 -150Z',fur,14),m=add(b,'M99 -129 Q119 -122 113 -107 Q102 -100 91 -108Z','#d9a882',12,{z:1});
      ball(b,INKC,108,-117,m.z(107,-116)+.6,2,2.6,1,{plain:true});trace(b,m,'M100 -107 Q106 -105 111 -109',INKC,1.8);trace(b,h,'M94 -140 Q91 -122 88 -112','#5fb6e8',3,.6);trace(b,h,'M74 -146 Q80 -132 90 -122','#5fb6e8',3,.6);
      for(const z of [6,-6])add(b,'M66 -150 L70 -171 L81 -152Z',fur,4,{z});
      add(b,'M64 -154 Q40 -146 24 -98 Q38 -104 46 -112 Q54 -136 74 -150 Q86 -146 84 -138 Q92 -156 64 -154Z',mane,11,{z:3});
      for(const z of [-7,11])b.add(carve([cap('',v(60,-150,z),v(36,-108,z*1.2),7,2,7),cap('',v(66,-152,z),v(50,-122,z*1.1),6,2,7),cap('',v(48,-134,z),v(24,-100,z),6,1.5,7)],2),mane);
    });
    f.skin('body','open',b=>{eye(b,87,-134,11.5,9,9.6,{pupil:[2,.6,4.4,5.4]});});f.skin('body','shut',b=>cord(b,INKC,[[80,-134,13.4],[86,-131.6,14.4],[92,-133,13]],2.6,{plain:true}));
    return f;
  }
  function drawHorse(f,c,x,y,s,o={}){
    const t=o.t||0,on=o.amt||0,m=o.m||0,b=on?-Math.abs(Math.sin(m))*10:Math.sin(t*2)*1.2;f.move('body',0,b,on?Math.sin(m*2)*.02:0);
    for(const [n,X,ph,z] of [['a',-30,2.4,-14],['b',36,.6,-14],['c',-42,0,14],['d',46,3.3,14]]){const a=Math.sin(m+ph)*30*on,u=Math.max(0,Math.cos(m+ph))*14*on;f.r[n].set([[X,-60+b,z*.8],[X+a*.35,-30-u*.3,z],[X+a,-12-u,z]]);f.move('f'+n,X+a,-u,-u*.025);f.j['f'+n].position.z=z;}
    const w=Math.sin(t*(on?9:2.4))*8;f.r.tail.set([[-48,-80,0],[-70,-86+w*.5,0],[-82-on*8,-70+w*.8,0],[-86-on*14,-48+w,0]]);
    const k=(t%3.7)<.13;f.show({open:!k,shut:k});shade(c,x,y,78*s,11*s);f.draw(c,x,y,s,o.flip);
  }

  // ---------- the wise snail, whose shell is a loading circle ----------
  function* makeSnail(){
    const f=new Figure({l:-80,r:95,t:118,b:18},{yaw:-.24}),skin='#e8b8d4';f.joint('body');f.joint('shell',null,-10,-44,0);f.joint('e0');f.joint('e1');
    f.skin('body',null,b=>{const q=add(b,'M-58 -1 Q-30 -20 20 -18 Q34 -24 34 -48 Q40 -66 56 -58 Q70 -48 58 -26 Q56 -4 40 -1Z',skin,17);
      const e=q.z(56,-40);trace(b,q,arc(56,-40,6,.3,2.4),INKC,2.6);add(b,'M46 -35 Q56 -6 65 -31 Q58 -28 56 -32 Q52 -28 46 -35Z','#ffffff',5,{z:e-1});for(let i=0;i<6;i++)ball(b,'#d79dbe',-44+i*13,-6,q.z(-44+i*13,-6)-.4,3,2,1.2,{plain:true});ball(b,'#f28fb0',64,-46,q.z(62,-46)+.4,3,2.2,1,{plain:true});});yield;
    for(const q of [0,1]){f.rope('body','s'+q,skin,4.4,{n:8});f.skin('e'+q,null,b=>eye(b,0,0,0,6.8,6.8,{pupil:[2,0,2.8,3.2]}));}
    f.skin('shell',null,b=>{ball(b,'#7d5cff',-10,-44,0,38,36,25);b.add(new T.TorusGeometry(31,3,8,40),'#a58bff',{at:v(-10,-44,14.5),size:[1,.95,1]});ball(b,'#5b3fd0',-10,-44,13,24,22,13);});
    for(let i=0;i<8;i++){const a=i*Math.PI/4;f.joint('p'+i,'shell',-10+Math.cos(a)*12,-44+Math.sin(a)*12,26);f.skin('p'+i,null,b=>cord(b,'#ffffff',[[-10+Math.cos(a)*7.5,-44+Math.sin(a)*7.5,26],[-10+Math.cos(a)*16.5,-44+Math.sin(a)*16.5,24.6]],5,{plain:true,glow:true}));}
    return f;
  }
  function drawSnail(f,c,x,y,s,o={}){
    const t=o.t||0;f.j.body.scale.x=1+Math.sin(t*2)*.05;f.move('shell',0,Math.sin(t*2)*.8);
    for(const q of [0,1]){const X=48+q*13+Math.sin(t*1.6+q)*2,Y=-86+q*5,z=q?-6:6;f.r['s'+q].set([[46+q*8,-56,z*.6],[(46+q*8+X)/2,-72,z],[X,Y+3,z]]);f.move('e'+q,X,Y);f.j['e'+q].position.z=z;}
    for(let i=0;i<8;i++)f.j['p'+i].scale.setScalar(.25+.8*(((i-t*8)%8+8)%8)/8);
    shade(c,x+4*s,y,62*s,8*s,.22);f.draw(c,x,y,s,o.flip);
  }

  // ---------- the crow ----------
  function* makeCrow(){
    const f=new Figure({l:-65,r:65,t:102,b:14},{yaw:-.3}),D='#2a2740',L='#4a4570';f.joint('body');f.joint('head','body',8,-46);f.joint('beak','head',21,-49);
    f.skin('body',null,b=>{for(const [q,z] of [[-6,-6],[4,6]]){cord(b,'#e0a03c',[[q,-16,z],[q+1,-2,z]],3.6);for(const a of [-5,0,5])cord(b,'#e0a03c',[[q+1,-1.6,z],[q+8,-1,z+a]],2.8);}
      const V=[cap('',v(-32,-8),v(-14,-22),4,15,8,{flat:[[0,0,1],1.3]}),cap('',v(-14,-22),v(3,-31),15.5,17,8),cap('',v(3,-31),v(9,-46),16,12,8)];for(const [x,y,a,l] of [[-30,-9,2.7,18],[-28,-5,2.95,20],[-32,-12,2.5,14]])V.push(spike('',x,-y,0,Math.cos(a)*l,-Math.sin(a)*l,0,6,3));b.add(carve(V,2.2),D);
      for(const z of [1,-1]){add(b,'M4 -42 Q-22 -46 -30 -18 L-40 -6 L-28 -10 L-26 -4 L-16 -11 L-12 -6 Q6 -14 4 -42Z',L,6,{z:z*14});for(const [a,c_,d,e] of [[-8,-34,-18,-16],[0,-32,-8,-15]])cord(b,'#231f3a',[[a,c_,z*20.5],[d,e,z*19]],1.5,{plain:true});}});yield;
    f.skin('head',null,b=>{b.add(carve([egg('',v(10,-52),[14.5,14,13],8),cap('',v(9,-48),v(4,-36),12,14,8),spike('',5,62,0,-6,21,0,7,4),spike('',10,64,0,2,9,0,5,3)],1.8),D);
      ball(b,L,3,-60,4,7,4,8,{plain:true});for(const z of [1,-1]){eye(b,15,-55,z*11.5,6.6,6.6,z>0?{pupil:[1.4,0,3.4,3.4]}:{});}
      b.add(carve([cap('',v(20,-54),v(45,-51),6.4,1.2,4)],1.2),'#ffc93c');});
    f.skin('beak',null,b=>b.add(carve([cap('',v(20,-47.5),v(39,-47),3.8,.9,4)],1),'#eda82e'));
    return f;
  }
  function drawCrow(f,c,x,y,s,t){const caw=(t%2.6)<.35;f.move('head',0,Math.sin(t*3)*2,caw?-.1:Math.sin(t*1.1)**9*.2);f.move('beak',0,0,caw?.36:0);f.j.body.scale.y=1+Math.sin(t*3)*.012;f.draw(c,x,y,s);}

  // ---------- Bankhar, the guard dog ----------
  function* makeBankhar(){
    const f=new Figure({l:-105,r:95,t:125,b:20},{yaw:.26}),D='#322a35',tan='#c98650';f.joint('body');f.joint('head','body',-44,-22);
    f.skin('body',null,b=>{const V=[egg('',v(-20,-26),[25,24,22],14),egg('',v(10,-28),[28,27,24],14),egg('',v(36,-23),[22,21,21],14)];
      for(const [x,y,z] of [[-14,-49,8],[-2,-53,-4],[14,-54,6],[28,-46,-3],[38,-42,8]])V.push(spike('',x,-y,z,10,8,0,10,6));for(const x of [-34,-18,2,20,40])V.push(spike('',x,16,17,2,-13,5,9,6));b.add(carve(V,3),D);
      for(const z of [15,-13])for(const q of [-34,30]){b.add(carve([cap('',v(q+3,-9,z),v(q-13,-6,z),9.5,8.4,6),...[-4,0,4].map(e=>egg('',v(q-20,-4.5,z+e),[4.6,4.4,2.9],1.6))],1.8),tan);}});yield;
    f.rope('body','tail',D,t=>8+Math.sin(t*3)*4-t*3);
    f.skin('head',null,b=>{const o=[-44,-22],p=(x,y,z=0)=>v(x+o[0],y+o[1],z);
      b.add(carve([egg('',p(0,0),[24,23,22],10),cap('',p(-6,6),p(-18,9),16,12.5,10),spike('',o[0]+16,-o[1]-10,14,13,-14,4,10,6),spike('',o[0]+16,-o[1]-10,-14,13,-14,-4,10,6),spike('',o[0]+4,-o[1]+20,0,8,9,0,8,5)],2.4),D);
      for(const z of [1,-1])b.add(carve([cap('',p(2,-14,z*17),p(8,6,z*25),8,7,6,{flat:[[0,.2,1],1.6]})],2),'#231c27');
      b.add(carve([egg('',p(-20,10),[13,10,13],7),egg('',p(-12,12),[13,9,15],7)],1.8),tan);for(const z of [-9,9])ball(b,tan,-55,-37,z,4,4,4);ball(b,INKC,-76,-20,0,5,4.4,6);cord(b,INKC,[[-75,-14,1],[-70,-7,8],[-58,-6,15]],2.4,{plain:true});});
    f.skin('head','open',b=>{for(const z of [-9,9]){ball(b,'#ff5b5b',-65.5,-27,z,3.6,4.5,4.4);ball(b,'#40101a',-68,-27,z,1.6,2.8,2,{plain:true});}});
    f.skin('head','shut',b=>{for(const z of [-9,9])cord(b,'#d9b9a0',[[-66,-26,z-5],[-67.4,-23.6,z],[-65,-26,z+5]],2.4,{plain:true});});return f;
  }
  function drawBankhar(f,c,x,y,s,st,t){
    const z=st==='sleep',br=Math.sin(t*2)*1.5;f.j.body.scale.set(1,1+br*.018,1+br*.02);
    const w=Math.sin(t*(st==='eat'?16:2))*6;f.r.tail.set([[42,-24,0],[62,-27,0],[70,-34+w*.4,2],[70,-46+w,4]]);
    f.move('head',0,(z?-22+br:st==='wake'?-60:-18+Math.sin(t*14)*3)+22,0,0,z?.45:.62);const shut=z||st==='eat';f.show({open:!shut,shut});shade(c,x,y+2*s,64*s,11*s,.3);f.draw(c,x,y,s);
    if(z)for(let i=0;i<3;i++){const q=(t*.45+i/3)%1;c.save();c.globalAlpha*=1-q;text(c,'z',x-50*s+q*18,y-44*s-q*34,12+q*12);c.restore();}
  }

  // ---------- the hooded stranger ----------
  function* makeHood(){
    const f=new Figure({l:-80,r:95,t:200,b:20},{yaw:-.18}),cloth='#3b2f66';f.joint('body');f.joint('lamp','body',65,-96);
    f.skin('body',null,b=>{ball(b,'#7d8196',20,-4,12,13,7,10);for(const q of [16,22])cord(b,INKC,[[q,-10,18],[q+2,-3,22]],2,{plain:true});
      const q=add(b,'M0 -178 Q-44 -168 -40 -120 Q-66 -56 -58 -6 Q-40 -16 -28 -4 Q-14 -14 0 -4 Q14 -14 30 -4 Q44 -14 58 -6 Q64 -60 38 -120 Q44 -166 0 -178Z',cloth,38,{round:.42});
      decal(b,q,'M-6 -116 Q-34 -60 -30 -10 Q-16 -14 -10 -8 Q-14 -60 4 -116Z','#54418f',{line:0,off:1});for(const d of ['M22 -108 Q38 -60 34 -14','M-40 -96 Q-50 -50 -46 -16','M8 -100 Q16 -50 12 -14'])trace(b,q,d,'#251c47',2.6,.4);});yield;
    f.skin('body',null,b=>{const Q={z:(x,y)=>35};b.add(new T.TorusGeometry(27,6,10,34),cloth,{at:v(1,-133,28),size:[1.08,1.06,1]});ball(b,'#0f0a1e',1,-133,27,27,27,13);b.add(new T.CylinderGeometry(8,8,4,22),'#ffd23f',{at:v(0,-103,44),turn:[Math.PI/2-.15,0,0]});ball(b,'#e2483d',0,-103,46.5,3.4,3.4,2);
      cord(b,cloth,[[34,-94,16],[52,-84,22],[64,-94,22]],11);ball(b,'#7d8196',65,-97,22,6,6,6);});
    f.joint('eyes','body',2,-133,39);f.skin('eyes',null,b=>{for(const q of [-9,13]){ball(b,'#9ffff0',q,-133,39,6.5,8,3,{plain:true,glow:true});ball(b,'#0f0a1e',q+1,-133,42,2,6,1,{plain:true});}});
    f.skin('lamp',null,b=>{cord(b,INKC,[[65,-96,22],[65,-83,22]],2.4);b.add(new T.CylinderGeometry(11,14,26,6),'#ffd98a',{at:v(65,-65,22),glow:true});b.add(new T.CylinderGeometry(3,15,8,6),'#4a3f63',{at:v(65,-82,22)});b.add(new T.CylinderGeometry(15,15,5,6),'#4a3f63',{at:v(65,-50,22)});for(let i=0;i<3;i++)cord(b,'#4a3f63',[[52+i*13,-78,i===1?36:28],[51+i*14,-52,i===1?37:29]],2.4,{plain:true});ball(b,'#ff9d3c',65,-63,34,4.5,8,2,{plain:true,glow:true});});return f;
  }
  function drawHood(f,c,x,y,s,o={}){
    const t=o.t||0,b=Math.sin(t*1.6)*2,k=(t%5.2)<.16?.12:1;f.j.body.scale.y=1-b/170;f.j.eyes.scale.y=k;f.move('lamp',0,0,Math.sin(t*1.3)*.06);shade(c,x,y,56*s,10*s,.35);f.draw(c,x,y,s,o.flip);
    const q=o.flip?-1:1;halo(c,x+65*s*q,y-64*s,58*s,'#ffb23c',.5+.06*Math.sin(t*11));halo(c,x+5*s*q,y-133*s,34*s,'#2fbfae',.4*k);
  }

  // ---------- the night heron ----------
  function* makeHeron(){
    const f=new Figure({l:-125,r:165,t:372,b:16},{yaw:-.14,pitch:.1,ink:2.6}),D='#120e20',M='#1d1732',bone='#e4dcc6';f.joint('body');f.joint('low');
    const feather=(b,X,Y,l,a,k,col,z)=>{const g=puff(`M${-k} 0 Q${-k*1.25} ${l*.6} ${-k*.2} ${l} L${k*.1} ${l*.8} L${k*.5} ${l*.94} Q${k*1.2} ${l*.5} ${k} 0Z`,5,{step:3.2}).g;b.add(g,col,{at:v(X,Y,z),turn:[-.12,0,-a]});b.add(K.tube([[0,-l*.2,6],[0,-l*.72,5]],1,6),'#4a3f78',{at:v(X,Y,z),turn:[-.12,0,-a],plain:true});};
    for(let r=0;r<2;r++){f.joint('hem'+r);f.skin('hem'+r,null,b=>{for(let i=r;i<8;i+=2)feather(b,-66+i*18,-96,92+(i%3)*8-i*2,.26-i*.055,15,i%2?D:M,r?-6:12);for(let i=0;i<4;i++)feather(b,-50+i*30,-96,84,.16-i*.1,16,D,-22);});yield;}
    f.skin('body',null,b=>{add(b,'M22 -250 Q-34 -276 -66 -214 Q-92 -150 -80 -74 Q0 -56 66 -78 Q74 -150 58 -206 Q48 -240 22 -250Z',D,42);});
    for(let r=0;r<3;r++){f.joint('row'+r,'body',0,-196+r*36);f.skin('row'+r,null,b=>{for(let i=0;i<6;i++)feather(b,-66+i*22+(r%2)*8,-196+r*36+Math.abs(i-2)*3,58,.2-i*.07,13,(i+r)%2?D:M,[24,38,43,42,37,22][i]-r*1.5);});yield;}
    f.skin('body',null,b=>{cord(b,'#5b6fb8',[[4,-258,8],[-44,-256,4],[-70,-206,2],[-89,-150,0],[-83,-92,2]],3,{plain:true});
      const Q={z:x=>52-(x+7)**2*.0042};const sash=puff('M-82 -104 Q-6 -78 68 -106 L69 -92 Q-6 -62 -83 -88Z',4);b.add(new T.TorusGeometry(76,7,8,50),'#8f1530',{at:v(-7,-90,0),turn:[Math.PI/2-.1,0,0],size:[1,.7,1]});});
    for(let i=0;i<9;i++){const X=-62+i*14.5,a=(X+7)/76,z=53*Math.sqrt(Math.max(.05,1-a*a))+5;f.joint('l'+i,'low',X,-84,z);f.skin('l'+i,null,b=>cord(b,'#6d5f8c',[[X,-84,z],[X,-62,z]],2,{plain:true}));f.skin('l'+i,'lit'+i,b=>ball(b,'#ffe9a8',X,-58,z,4.8,5.8,4.8,{glow:true}));f.skin('l'+i,'out'+i,b=>ball(b,'#2c2545',X,-58,z,4.2,5.2,4.2));}yield;
    f.rope('body','arm',D,14);
    f.skin('low',null,b=>{cord(b,'#4b3a35',[[104,0,24],[95,-120,24],[90,-230,24],[86,-352,24]],6);for(const y of [-40,-170,-230,-340])b.add(new T.TorusGeometry(3.6,1.6,6,14),'#8f1530',{at:v(104+(y/352)*18,y,24),turn:[Math.PI/2,0,0]});
      for(const a of [-14,-5,4,13])cord(b,bone,[[80,-186+a*.8,20],[91,-188+a,31],[100,-184+a*1.1,24]],3.8);});
    f.joint('noose','low',88,-350,24);f.skin('noose',null,b=>{cord(b,'#d6f8ff',[[86,-350,24],[106,-345,24],[111,-320,24]],3.6,{glow:true,plain:true});b.add(new T.TorusGeometry(17,2,8,34),'#d6f8ff',{at:v(112,-292,24),size:[1,1.7,1],glow:true,plain:true});});
    f.joint('ruff','body',4,-240);f.skin('ruff',null,b=>{for(let i=0;i<9;i++)feather(b,-34+i*9.5,-240+Math.abs(i-4)*2,46,.75-i*.19,9,i%2?'#2b2347':M,16+(4-Math.abs(i-4))*5);});yield;
    f.joint('head','body',20,-240);f.joint('crest','head',16,-268);
    f.skin('crest',null,b=>{for(let i=0;i<6;i++){const a=-2.55+i*.3;b.add(puff(`M-10 0 Q-11 -34 ${-2-i} ${-62+i*4} Q10 -30 10 0Z`,5,{step:3}).g,i%2?D:M,{at:v(16,-268,-8+(i%2)*6),turn:[0,0,-(a+Math.PI/2)]});}});
    f.skin('head',null,b=>{add(b,'M-14 -238 Q-24 -296 20 -306 Q58 -308 66 -284 L52 -288 L48 -278 L36 -284 L24 -262 L30 -236 Q6 -222 -14 -238Z',D,30);
      const q=add(b,'M24 -276 Q36 -294 60 -288 Q104 -284 128 -246 Q136 -226 128 -206 Q122 -232 100 -242 Q76 -250 60 -244 Q50 -232 34 -238 Q20 -250 24 -276Z',bone,21,{z:6});add(b,'M42 -236 Q64 -240 98 -228 Q74 -220 48 -224Z','#bdb196',9,{z:6});
      trace(b,q,'M66 -286 L72 -275 L68 -268 L76 -259','#5a4d4a',2);decal(b,q,'M84 -268 Q94 -266 99 -257 Q90 -259 84 -268Z',INKC,{line:0});decal(b,q,'M32 -272 Q44 -282 59 -268 Q54 -253 41 -254 Q31 -259 32 -272Z','#06030f',{off:1});trace(b,q,'M104 -254 Q118 -240 124 -222','#b9ae92',2);});
    f.joint('eye','head',47,-266,28);f.skin('eye',null,b=>ball(b,'#fff0a8',47,-266,29,4,4,3,{plain:true,glow:true}));return f;
  }
  function drawHeron(f,c,x,y,s,o={}){
    const t=o.t||0,b=Math.sin(t*1.1)*2.5,w=Math.sin(t*1.5)*7;c.save();c.translate(x,y);c.scale(s,s*.2);const g=c.createRadialGradient(0,0,6,0,0,110);g.addColorStop(0,'rgba(6,3,20,.7)');g.addColorStop(1,'rgba(6,3,20,0)');c.fillStyle=g;c.fillRect(-120,-120,240,240);c.restore();
    f.move('body',0,b*.5);f.move('head',0,b*.5,Math.sin(t*.9)*.02);f.move('crest',0,0,Math.sin(t*2)*.03);f.move('ruff',0,b*.4,Math.sin(t*1.6)*.015);
    for(let i=0;i<2;i++)f.move('hem'+i,Math.sin(t*1.6+i*1.4)*2.4,0,0,Math.sin(t*1.3+i)*.02);for(let i=0;i<3;i++)f.move('row'+i,Math.sin(t*1.6+i*.8)*1.2);
    f.r.arm.set([[34,-200,16],[66,-162,26],[88,-184-b*.5,24]]);f.move('noose',0,0,w*.012);f.j.eye.scale.y=(t%5.3)<.12?.15:1;const n=o.n==null?S.lives:o.n;
    for(let i=0;i<9;i++){f.move('l'+i,0,0,-Math.sin(t*1.8+i)*.14);f.s['lit'+i].visible=i<n;f.s['out'+i].visible=i>=n;}
    f.draw(c,x,y,s,o.flip);const q=o.flip?-1:1;halo(c,x+(47+6)*s*q,y-266*s,30*s,'#ffae2e',.45);halo(c,x+116*s*q,y-292*s,48*s,'#1f7f9f',.32);if(n>0)halo(c,x-8*s*q,y-58*s,70*s,'#a8691c',.3);
    c.save();c.translate(x,y);c.scale(s*q,s);for(let i=0;i<4;i++){const u=(t*.13+i/4)%1;c.save();c.globalAlpha*=Math.sin(u*Math.PI)*.8;c.translate(-70+i*42+Math.sin(t+i*2)*16,-190+u*190);c.rotate(Math.sin(t*1.3+i)*.9);blob(c,'M0 -13 Q7 0 0 14 Q-7 0 0 -13Z','#2b2347',2.4);c.restore();}c.restore();
  }

  // ---------- the Toad Lord ----------
  function* makeToad(mad){
    const f=new Figure({l:-235,r:130,t:215,b:24},{yaw:-.16,ink:2.6}),skin=mad?'#8fb53a':'#7fb04c',light='#d9e8a0',robe='#6b3f9e',gold='#ffd23f';
    f.joint('body');f.joint('head','body',0,-112);f.joint('key','body',0,-66);f.joint('handL','body');f.joint('handR','body');
    f.skin('body',null,b=>{for(const q of [-1,1]){add(b,`M${q*30} -34 Q${q*92} -52 ${q*84} -12 Q${q*96} 0 ${q*62} 0 L${q*26} 0 Q${q*20} -20 ${q*30} -34Z`,skin,28,{z:-4});for(let i=0;i<3;i++)ball(b,skin,q*(54+i*13),-4,24-i*3,8,5.4,14);for(const [x,y] of [[60,-32],[72,-24]])ball(b,'#5f8a36',q*x,y,20,4,3.4,3,{plain:true});}});yield;
    f.skin('body',null,b=>{
      const q=add(b,'M-54 -96 Q-74 -20 -46 -10 Q0 4 46 -10 Q74 -20 54 -96Z',robe,46,{round:.4});decal(b,q,'M-26 -96 Q-34 -24 0 -10 Q34 -24 26 -96Z','#fff3d6',{off:1.6,line:2.6});for(let i=0;i<3;i++)ball(b,gold,0,-46+i*13,q.z(0,-46+i*13)+2,3.8,3.8,2);
      for(const s of [-1,1]){trace(b,q,`M${s*28} -95 Q${s*38} -24 ${s*2} -9`,'#e8c04a',4,2);trace(b,q,`M${s*46} -78 Q${s*54} -44 ${s*42} -18`,'#4b2875',2.6,.4);}
      const n=19;for(let i=0;i<n;i++){const u=i/(n-1)*2-1,x=u*36,y=-90+(1-u*u)*24;b.add(new T.TorusGeometry(4.4,1.7,6,12),gold,{at:v(x,y,q.z(x,y)+4),turn:[i%2?1.1:.2,0,-u*.9]});}
    });
    f.skin('key',null,b=>{b.add(new T.TorusGeometry(6,2.4,8,18),gold,{at:v(0,-62,52)});block(b,gold,0,-47,52,4.6,20,4);block(b,gold,4.6,-41,52,6,3.8,4);block(b,gold,4,-47,52,5,3.4,4);});yield;
    f.rope('body','armL',robe,14);f.rope('body','armR',robe,14);for(const n of ['handL','handR'])f.skin(n,null,b=>{ball(b,skin,0,0,0,10,9,9);for(const a of [-6,0,6])ball(b,skin,a,6,4,3.8,5.4,4);b.add(new T.TorusGeometry(8.4,2.4,7,18),gold,{at:v(0,-7,0),turn:[Math.PI/2,0,0]});});
    {const k=el0(68*6,52*6),g=k.getContext('2d');g.scale(6,6);g.translate(34,26);rr(g,-34,-26,68,52,0,'#fffbe8',0);text(g,'ТҮРЭЭС',0,-11,14,'#d8344e',null);text(g,'+10%',0,9,19,'#17122b',null);const b=new K.Batch();b.add(K.slab([[-34,-26],[34,-26],[34,26],[-34,26]],4),'#fffbe8');const m=b.build({map:new T.CanvasTexture(k)});f.joint('bill','handL',0,-26,14);f.j.bill.add(m);f.s.bill=m;}
    const HEAD='M-66 -102 Q-74 -138 -40 -146 Q0 -156 40 -146 Q74 -138 66 -102 Q50 -78 0 -76 Q-50 -78 -66 -102Z',H0=puff(HEAD,47);
    f.skin('head',null,b=>{b.add(H0.g,skin);decal(b,H0,'M-60 -100 Q0 -80 59 -101 Q46 -79 0 -76 Q-46 -79 -60 -100Z',light,{line:0,off:.8});for(const [a,c,r] of [[40,-20,6],[52,-6,4],[-8,-28,5],[26,-28,3],[-54,-8,4]])ball(b,'#5f8a36',a,c-112,H0.z(a,c-112),r,r,r*.6,{plain:true});
      for(const q of [-3,5])ball(b,'#4f7430',q,-126,H0.z(q,-126),1.8,1.4,1,{plain:true});for(const q of [-1,1])ball(b,skin,q*34-4,-152,12,20,20,19);});yield;
    const ex=q=>q*34-6,ez=27;
    f.skin('head','eyes',b=>{for(const q of [-1,1])ball(b,'#fff6c9',ex(q),-152,ez-9,13.6,13.6,14);});
    f.joint('look','head',0,-152);f.skin('look','pupils',b=>{for(const q of [-1,1])ball(b,mad?'#d8344e':INKC,ex(q)-3,-151,ez+4,7,4.5,3,{plain:true});});
    for(const [n,dy] of [['lid',0],['lidLow',7]])f.skin('head',n,b=>{for(const q of [-1,1])b.add(LID,'#5f8a36',{at:v(ex(q),-152+dy*.4,ez-9),size:[15,15,16],turn:[-.16+dy*.09,0,q*.22]});});
    f.skin('head','stun',b=>{for(const q of [-1,1])b.add(K.tube(Array.from({length:22},(_,i)=>{const a=i*.62,r=1+i*.45;return [ex(q)+Math.cos(a)*r,152+Math.sin(a)*r,ez+6.4-r*r*.03];}),1.3,60),INKC,{plain:true});});
    f.skin('head','lose',b=>{for(const q of [-1,1])xmark(b,ex(q)+2,-152,ez+7,8,4);});
    f.skin('head','grin',b=>trace(b,H0,'M-52 -110 Q-4 -90 48 -114 L54 -122',INKC,4.2,.8));f.skin('head','flat',b=>trace(b,H0,'M-52 -110 Q-4 -112 48 -114',INKC,4.2,.8));
    f.skin('head','wide',b=>{ball(b,'#7a1f35',-6,-104,32,40,15,17);ball(b,'#c4485f',-6,-97,42,25,7,8,{plain:true});});
    f.rope('head','tongue','#ff7a90',13);f.joint('tip','head');f.skin('tip','tip',b=>ball(b,'#ff7a90',0,0,0,15,13,13));
    f.skin('head',null,b=>{const at=(y)=>v(2,-162+y,0),turn=[0,0,-.1];b.add(new T.CylinderGeometry(20,18,34,26),'#2b2643',{at:v(4,-182,0),turn});b.add(new T.CylinderGeometry(20.6,20,7.5,26),gold,{at:v(3,-170,0),turn});b.add(new T.CylinderGeometry(31,31,6,30),'#2b2643',{at:v(2,-163,0),turn});});
    return f;
  }
  function drawToad(f,c,x,y,s,o={}){
    const t=o.t||0,st=o.st||'idle',k=o.kind,br=Math.sin(t*3)*2,sq=st==='wind'&&k==='hop'?.8:st==='rec'||st==='stun'?.93:st==='lose'?.7:st==='air'?1.12:1,wd=2-sq>1.15?1.12:2-sq;
    f.root.scale.set(wd,sq,wd);f.group.rotation.z=st==='stun'?-Math.sin(t*8)*.06*(o.flip?-1:1):0;
    f.move('head',0,br,st==='lose'?.12:0);f.move('key',0,br*.4,Math.sin(t*2.2)*.12);
    const up=st==='wind'&&k!=='hop',hx=up?-73:-70,hy=up?-144:-38;f.r.armR.set([[48,-86,6],[76,-64,22],[66,-40,34]]);f.move('handR',63,-34);f.j.handR.position.z=36;
    f.r.armL.set(up?[[-48,-86,6],[-82,-104,16],[-74,-136,24]]:[[-48,-86,6],[-78,-64,22],[-71,-44,34]]);f.move('handL',hx,hy);f.j.handL.position.z=up?26:36;
    f.show({bill:k==='bill'&&up});if(k==='bill'&&up)f.j.bill.rotation.z=.15-Math.sin(t*16)*.05;
    const open=st==='hit'||up&&k==='tongue'||st==='air'||o.talk&&Math.sin(t*14)>0,out=st==='hit'&&k==='tongue',bad=st==='stun'||st==='lose';
    f.show({wide:open,grin:!open&&st==='idle'||!open&&(st==='wind'||st==='hit'||st==='stun'),flat:!open&&(st==='rec'||st==='lose'),stun:st==='stun',lose:st==='lose',pupils:!bad,lid:!bad&&st!=='rec',lidLow:st==='rec',tip:out});
    f.r.tongue.mesh.visible=out;if(out){const w=Math.sin(t*50)*4;f.r.tongue.set([[-20,-102,40],[-90,-94+w,48],[-176,-108,42]]);f.move('tip',-180,3-112+112-0);f.j.tip.position.set(-180,-3,42);}
    shade(c,x,y,96*s,14*s);f.draw(c,x,y,s,o.flip);
  }

  // ---------- townsfolk: little animals in coats and big shoes ----------
  const people={},PHASES=16;
  function* makePerson(k,col){
    const f=new Figure({l:-62,r:62,t:206,b:16},{yaw:-.22}),L=FOLK[k],dark=mixed(col,-.25);f.joint('body');f.joint('head','body',0,-112);
    for(const q of [-1,1]){f.joint('leg'+q);f.rope('leg'+q,'l'+q,L.b,13,{n:8});f.joint('shoe'+q);f.skin('shoe'+q,null,b=>{const p=add(b,'M-9 -16 L5 -16 Q19 -13 18 0 L-9 0Z','#8a4326',9.4,{round:.36});block(b,'#54281a',4.5,-1.6,0,28,3.4,18);for(const x of [2,7])trace(b,p,[[x-3,-12+x*.3],[x+4,-13+x*.6]],'#ffe0b0',1.8,.5);});}
    f.skin('body',null,b=>{
      if(k===2)b.add(carve([egg('',v(-6,-66,-14),[19,34,10],8),...Array.from({length:12},(_,i)=>{const a=1.7+i*.3;return spike('',-6+Math.cos(a)*15,66-Math.sin(a)*28,-14,Math.cos(a)*34,-Math.sin(a)*30,0,8,2.5);})],2.6),'#5a3522');
      if(k===1)b.add(carve([egg('',v(-20,-42,-14),[11,11,10],6),spike('',-22,42,-14,-9,8,-2,7,4),spike('',-22,40,-14,-11,-6,0,7,4)],2),'#fff6e0');
      const p=add(b,'M-18 -86 Q0 -96 18 -86 L26 -34 L18 -28 L12 -34 L4 -26 L-6 -33 L-14 -27 L-26 -34Z',col,17,{round:.38});
      trace(b,p,'M3 -90 L5 -32',INKC,2,.5);for(const q of [-72,-54])ball(b,'#ffd257',10,q,p.z(10,q)+1,3,3,1.8);trace(b,p,'M-24 -42 Q-8 -36 -2 -40',dark,2.2,.4);trace(b,p,'M10 -40 Q18 -38 24 -42',dark,2.2,.4);
      b.add(new T.TorusGeometry(15,5,8,26),dark,{at:v(0,-86,0),turn:[Math.PI/2,0,0],size:[1.05,.95,1]});
    });yield;
    if(k!==1&&k!==2)f.rope('body','tail',k===0?'#e7a3ab':L.b,k===0?4.6:7,{n:12});
    for(const q of [-1,1]){f.rope('body','arm'+q,q<0?dark:col,13.4,{n:10});f.joint('hand'+q,'body');f.skin('hand'+q,null,b=>ball(b,L.b,0,0,0,6.6,6.6,6.2));}
    f.skin('head',null,b=>{
      const at=(x,y,z=0)=>v(x,y-112,z);
      const V=[egg('',at(0,0),[25,24,22],10),egg('',at(13,8),[17,14,15],12)];for(const [x,y,a,l] of [[-20,8,2.7,13],[-17,15,2.4,12],[-2,-22,-1.9,11],[5,-22,-1.4,10]])V.push(spike('',x,112-y,4,Math.cos(a)*l,-Math.sin(a)*l,0,6,4));
      b.add(carve(V,2.3),L.b);ball(b,L.l,17,-102,10,13,9,9,{plain:true});
      const ear=(x,y,r,d,c_)=>{ball(b,L.b,x,y-112,-2,r,r,r*.45);ball(b,c_,x+1,y-111,r*.2-1,d,d,r*.35,{plain:true});};
      if(k===0)for(const q of [-17,19])ear(q,-24,17,10.5,'#f0a0a8');if(k===3)for(const q of [-16,17])ear(q,-20,9.4,5,'#d9705a');
      if(k===1)for(const [q,a] of [[-10,.22],[9,-.1]]){b.add(puff('M-8 2 Q-13 -46 1 -56 Q13 -44 8 2Z',6).g,L.b,{at:at(q,-19),turn:[-.1,0,a]});b.add(puff('M-4 -6 Q-7 -40 1 -47 Q7 -38 4 -6Z',3).g,'#f0a0a8',{at:at(q,-19,4.6),turn:[-.1,0,a],plain:true});}
      if(k===2)b.add(carve([egg('',at(0,-6,-9),[21,18,13],8),...Array.from({length:10},(_,i)=>{const a=2.4+i*.3;return spike('',Math.cos(a)*15,114-Math.sin(a)*15,-8,Math.cos(a)*34,-Math.sin(a)*34,-3,8,2.5);})],2.3),'#5a3522');
      if(k===3||k===0){const h=add(b,(k?'M-22 -126 Q-16 -148 4 -145 Q22 -142 22 -125 Q0 -134 -22 -126Z':'M-20 -128 Q0 -140 22 -127 L20 -123 Q0 -132 -20 -128Z'),col,k?23:21,{round:.4,z:0});if(k){ball(b,mixed(col,.45),3,-147,0,6);}}
      cord(b,INKC,[[-8,-129.5,20],[2,-131.5,21.6],[9,-129,21]],2.6,{plain:true});cord(b,INKC,[[14,-126,18],[20,-126,16],[25,-124,12]],2.4,{plain:true});
      ball(b,'#d9536f',26,-104,15,4.6,3.6,3.8);cord(b,INKC,[[25,-100,16.5],[21,-95,18.6],[13,-96,20.6]],2.1,{plain:true});for(const y of [-103,-99])cord(b,INKC,[[14,y,20],[0,y+(y<-100?-1:3),24]],1.1,{plain:true});
    });yield;
    f.skin('head','open',b=>{eye(b,2,-115,18.8,10.4,11.6,{pupil:[2.4,.6,6.2,7.8]});eye(b,21,-115,14.6,7.8,11.2,{pupil:[1.6,.6,5,7.4]});});
    f.skin('head','shut',b=>{for(const [x,z] of [[3,23],[20,18.6]])cord(b,INKC,[[x-6,-114,z-1],[x,-112.4,z],[x+6,-113,z-2]],2.6,{plain:true});});return f;
  }
  function posePerson(f,k,t,blink){
    const s=Math.sin(t),b=Math.abs(Math.cos(t))*-2.4;f.move('body',0,b);f.move('head',0,b*.3,s*.03);
    for(const q of [-1,1]){const X=q*9+s*q*10,Y=-Math.max(0,s*q)*5,z=q*6;f.r['l'+q].set([[q*8,-36+b,z*.6],[(q*8+X)/2,-24+Y*.4,z],[X,-11+Y,z]]);f.move('shoe'+q,X,Y,Y*.04);f.j['shoe'+q].position.z=z;
      const hx=q<0?-22-s*7:25+s*7;f.r['arm'+q].set([[q*16,-75,3],[q*27,-60,8],[hx,-48,14]]);f.move('hand'+q,hx,-44);f.j['hand'+q].position.z=15;}
    if(f.r.tail)f.r.tail.set(k?[[-14,-42,-8],[-28,-37,-12],[-36,-45,-12]]:[[-14,-36,-8],[-34,-27,-14],[-46,-34,-14],[-48,-50+s*4,-14]]);
    f.show({open:!blink,shut:blink});
  }
  function drawPerson(c,x,y,col,t=0,dir){
    const k=(parseInt(col.slice(1),16)>>3)%4,id='person'+col;
    if(!people[id]){people[id]=1;F.load(id,()=>makePerson(k,col));}
    if(!Models.use(id,c,1))return original.person(c,x,y,col,t,dir);
    Models.attempt(()=>{
      const u=((t*7/TAU)%1+1)%1,i=Math.round(u*PHASES)%PHASES,blink=(t*1.3+k)%4<.14,f=F.figures[id];shade(c,x,y,28,7,.26);
      F.film(c,id,i+(blink?'b':''),x,y,1,f.box,dir<0,()=>{posePerson(f,k,i/PHASES*TAU,blink);f.root.rotation.y=f.yaw;return f;});
    },()=>original.person(c,x,y,col,t,dir));
  }

  // ---------- beetle carts ----------
  const carts={};
  function* makeCar(col){
    const f=new Figure({l:-102,r:112,t:112,b:16},{yaw:-.24});f.joint('cart');f.joint('bug');
    f.skin('cart',null,b=>{
      const p=add(b,'M-72 -16 Q-80 -40 -68 -48 L-66 -78 Q-50 -86 -32 -78 L-28 -54 Q8 -50 10 -16Z',col,25,{round:.36});add(b,'M-80 -20 L14 -20 Q17 -14 12 -10 L-78 -10 Q-83 -14 -80 -20Z','#5a3626',28,{round:.25});
      trace(b,p,'M-30 -74 Q-36 -52 -24 -20','#ffe9b8',2,.4);for(const y of [-70,-60])for(const z of [0])cord(b,'#fff0cf',[[-44,y,p.z(-44,y)+1.4],[-30,y+4,p.z(-32,y+4)+1.4]],3.6);
      for(let i=0;i<4;i++)b.add(carve([egg('',v(-61+i*9.6,-82-(i%2)*5,(i%2?7:-6)),[7.5,12,8],4),egg('',v(-59+i*9.6,-94-(i%2)*5,(i%2?7:-6)),[4,5,4],4)],2),['#ffd257','#ff6f8e','#fff0d8','#6cc07c'][i]);
      for(let i=0;i<5;i++)b.add(new T.SphereGeometry(6,10,8),'#f2f7ff',{at:v(-68+i*9,-79,10-Math.abs(i-2)*3),size:[1.2,.6,.9],plain:true});
      cord(b,'#c98a4a',[[0,-26,14],[30,-24,14]],4);cord(b,'#c98a4a',[[0,-26,-14],[30,-24,-14]],4);
    });yield;
    for(const [n,w] of [['w0',-64],['w1',-16]]){f.joint(n,null,w,-11);f.skin(n,null,b=>{for(const z of [25,-25]){b.add(new T.CylinderGeometry(12.5,12.5,6,26),'#e8c078',{at:v(w,-11,z),turn:[Math.PI/2,0,0]});b.add(new T.TorusGeometry(12.5,2.1,7,28),'#7a4a28',{at:v(w,-11,z+3)});if(z>0)for(const [a,d] of [[-4,-4],[4,-4],[-4,4],[4,4]])b.add(new T.CylinderGeometry(2,2,1.4,10),INKC,{at:v(w+a,-11+d,z+3.4),turn:[Math.PI/2,0,0],plain:true});}});}
    for(let i=0;i<3;i++)for(const z of [0,1])f.rope('bug','g'+i+z,'#2b2140',4.4,{n:7});
    f.skin('bug',null,b=>{ball(b,'#2b2140',82,-20,0,13.5,13,13);const p=add(b,'M22 -8 Q20 -48 50 -50 Q80 -48 78 -8Z','#3f62c4',27,{round:.5});trace(b,p,'M51 -49 Q46 -28 50 -9',INKC,2.8,.4);trace(b,p,'M32 -40 Q28 -30 28 -20','#9fb8ff',4,.4);for(const [x,y] of [[64,-34],[66,-18],[38,-22]])ball(b,'#2c479a',x,y,p.z(x,y),4,4.4,1.6,{plain:true});
      for(const z of [9,-9])eye(b,89,-23,z,4.8,5.6,{pupil:[1.6,0,2.3,3.1]});for(const z of [5,-5]){cord(b,'#2b2140',[[86,-31,z],[93,-43,z*1.3],[100,-42,z*1.5]],3);ball(b,'#2b2140',100,-42,z*1.5,2.6);}});return f;
  }
  function drawCar(c,q){
    const id='car'+q.c;if(!carts[id]){carts[id]=1;F.load(id,()=>makeCar(q.c));}
    if(!Models.use(id,c,1))return original.car(c,q);
    Models.attempt(()=>{const N=14,t=G.t*9,i=Math.round(((t/TAU)%1)*N)%N,f=F.figures[id],y=q.lane+34;shade(c,q.x,y,88,12,.3);c.save();c.translate(q.x,y);c.rotate(Math.sin(t*.5)*.012*q.dir);
      F.film(c,id,i,0,0,1,f.box,q.dir<0,()=>{const a=i/N*TAU;for(const n of ['w0','w1'])f.move(n,0,0,a/2);f.move('bug',0,Math.sin(a*2)*1.2);
        for(let k=0;k<3;k++)for(const z of [0,1]){const X=36+k*14,w=Math.sin(a+k*2+z*3.1)*7,Z=z?17:-15;f.r['g'+k+z].set([[X,-18,Z*.8],[X+4+w*.3,-13,Z*1.25],[X-3+w,-1,Z*1.4]]);}f.root.rotation.y=f.yaw;return f;});c.restore();},()=>original.car(c,q));
  }

  // ---------- the first boot ----------
  function* makeBoot(){
    const f=new Figure({l:-70,r:75,t:140,b:16},{yaw:-.3});f.joint('b');f.skin('b',null,b=>{
      const p=add(b,'M-34 -112 L14 -112 L12 -48 Q50 -40 54 -10 L54 -4 L-34 -4 Q-26 -60 -34 -112Z','#8a4fd0',22,{round:.42});decal(b,p,'M-30 -108 L-18 -108 L-14 -10 L-28 -10 Q-20 -60 -30 -108Z','#a56be8',{line:0});
      add(b,'M-41 -122 Q-44 -111 -40 -101 L20 -101 Q24 -111 21 -122Z','#ffd23f',27,{round:.3});add(b,'M-38 -8 L56 -8 Q60 -2 56 4 L-36 4 Q-40 -2 -38 -8Z','#2b2643',25,{round:.25});ball(b,'#5ff0d8',20,-30,p.z(20,-30)+1,9,9,5);trace(b,p,'M-20 -84 Q-4 -70 -14 -52 Q-18 -40 -2 -40','#ffd23f',4,.8);});return f;
  }
  function drawBoot(f,c,x,y,s,t,shine=true){
    if(shine){c.save();c.translate(x,y);c.scale(s,s);for(let i=0;i<5;i++){const a=t*1.4+i*1.26;c.globalAlpha=.5+.5*Math.sin(t*5+i*2);text(c,'✨',Math.cos(a)*62,-52+Math.sin(a)*50,20,'#fff',null);}c.restore();}
    f.draw(c,x,y,s);
  }

  // ---------- into the game ----------
  const single={gran:[makeGran,drawGran],camel:[makeCamel,drawCamel],horse:[makeHorse,drawHorse],snail:[makeSnail,drawSnail],crow:[makeCrow,drawCrow],bankhar:[makeBankhar,drawBankhar],hood:[makeHood,drawHood],heron:[makeHeron,drawHeron],firstBoot:[makeBoot,drawBoot]};
  const drawn={};for(const n in single){F.load(n,single[n][0]);drawn[n]=F.hook(n,original[n],single[n][1]);}
  for(const k of [0,1,2])F.load('mouse'+k,()=>makeMouse(k));for(const k of [0,1])F.load('toad'+k,()=>makeToad(k));
  const mice=[0,1,2].map(k=>F.hook('mouse'+k,original.mouse,drawMouse)),toads=[0,1].map(k=>F.hook('toad'+k,original.toad,drawToad));
  ({gran,camel,horse,snail,crow,bankhar,hood,heron,firstBoot}=drawn);
  mouse=(c,x,y,s,o={})=>mice[(o.k||0)%3](c,x,y,s,o);toad=(c,x,y,s,o={})=>toads[o.rage?1:0](c,x,y,s,o);
  person=drawPerson;car=drawCar;
  ['gran','camel','snail'].forEach(id=>Models.want(id));
  return {original,parts:{gran:drawGran,mouse:drawMouse,camel:drawCamel,horse:drawHorse,snail:drawSnail,crow:drawCrow,bankhar:drawBankhar,hood:drawHood,heron:drawHeron,firstBoot:drawBoot,toad:drawToad}};
})();
