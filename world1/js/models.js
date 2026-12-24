// Volumetric models: the hero, Хар, Grandma's shop and the forest cabin.
// Measurements come from the painted originals: 1 unit = 1 pixel of the walk1 picture, x forward, y up, z to the cat's right.
// Everything here only draws. If WebGL or a model fails, the painted art stays in place.
window.Models=(()=>{
  const K=window.Sculpt;
  if(!K)return null;
  const {T,cap,egg,spike,tube,slab,Batch}=K,INKC='#150c0a',both=f=>[f(1),f(-1)].flat();
  const seg=(p,a,b,r)=>{ // signed distance inside a tapered brush stroke, positive inside
    const d=b.map((v,i)=>v-a[i]),l=d[0]**2+d[1]**2+d[2]**2,t=clamp(((p[0]-a[0])*d[0]+(p[1]-a[1])*d[1]+(p[2]-a[2])*d[2])/l,0,1);
    return r*(1-.65*t)-Math.hypot(p[0]-a[0]-d[0]*t,p[1]-a[1]-d[1]*t,p[2]-a[2]-d[2]*t);
  };
  const ball=(p,c,r)=>(1-Math.hypot((p[0]-c[0])/r[0],(p[1]-c[1])/r[1],(p[2]-c[2])/r[2]))*Math.min(...r);

  // ---------- the cat's head, shared by every body ----------
  // Built around the neck joint at [38,205,0].
  function headVolumes(o){
    const v=[
      egg('head',[52,274,0],[84,67,101],10),egg('head',[68,238,0],[72,43,88],26),egg('head',[118,221,0],[24,17,30],22),
      cap('head',[146,241,0],[143,237,0],5,5,7)
    ];
    for(const s of [1,-1]){
      const E=s>0?'earR':'earL',torn=o.torn&&s>0;
      v.push(cap(E,[36,316,s*54],[24,torn?380:394,s*88],43,torn?10:4,16,{flat:[[.96,.18,s*.12],2.7],soft:5}));
      // the hollow of the ear
      v.push(cap(E,[56,336,s*61],[37,torn?368:379,s*85],27,2,9,{flat:[[.96,.18,s*.12],1.7],cut:true}));
      if(torn)v.push(egg(E,[26,366,112],[30,12,15],4,{cut:true}),egg(E,[26,394,78],[30,9,8],4,{cut:true}));
      // cheek fur, swept back
      for(const [y,z,l,dy] of [[258,92,40,3],[236,88,42,-9],[216,72,24,-14],[284,92,26,10]])v.push(spike('head',42,y,s*z,-l*.6,dy,s*l*.76,16,7));
      for(const [z,l,d] of [[44,31,25]])v.push(spike('head',56,318,s*z,4,l,s*d,13,6));
      v.push(spike('head',78,212,s*56,-16,-17,s*13,10,6));
    }
    for(const [x,z,l,dx,dz] of [[94,2,40,8,7],[78,21,37,-10,18],[84,-20,33,2,-19],[56,2,36,-24,3]])v.push(spike('head',x,x>80?316:326,z,dx,l,dz,13,7));
    for(const [y,z,l] of [[288,-26,25],[262,24,27],[236,-14,24],[300,30,20],[244,44,22]])v.push(spike('head',-14,y,z,-l,-7,z*.2,13,8));
    return v;
  }
  function headPaint(x,y,z,n,o,bone){
    const p=[x,y,z],m=z<0?-z:z,q=[x,y,m];
    const inEar=bone[0]==='e'&&bone[1]==='a'?Math.min(26*(n[0]-.42),(y-326)*.6):-20;
    const lower=ball(p,[108,204,0],[78,40,98]),blaze=ball(q,[122,226,26],[20,16,24]);
    const lines=Math.max(
      x>20?Math.max(seg([0,y,m],[0,356,0],[0,298,.1],9.5),seg([0,y,m],[0,352,30],[0,300,17],10.5),seg([0,y,m],[0,336,58],[0,300,43],9.5)):-99,
      seg(q,[24,280,92],[62,270,92],7),seg(q,[14,250,86],[52,243,88],6.5),seg(q,[-22,300,36],[8,330,40],9),seg(q,[-24,262,40],[-2,280,70],8));
    const ear=bone[0]==='e';
    let pale=Math.max(lower,blaze,o.torn&&z>0&&y>370?9:-99),marks=lines;
    if(o.mark==='cap')marks=ear?99:Math.min(y-262-m*.06,(m-Math.max(2,(352-y)*.42))*.9);
    if(o.mark==='points'){marks=ear?99:ball(p,[122,232,0],[58,44,56]);if(marks>-6)pale=-99;}
    return {pale,stripe:marks,inner:inEar,face:x>22&&n[0]>-.25?1:0,around:Math.atan2(z,Math.max(.01,x-22))*96,lift:.3*clamp((x-10)/70,0,1)*clamp((330-y)/30,0,1)};
  }
  const FACE=[260,226]; // middle height and size of the painted face
  // Painted from the front with the same shapes, colours and moods as face() in crew.js.
  function drawFace(L,p){
    const N=512,k=el0(N,N),c=k.getContext('2d'),fur=L.mark==='cap'?L.b2:L.b;
    c.scale(N/226,N/226);c.translate(113,113+254);c.lineJoin=c.lineCap='round'; // now x = image right, y = -height
    const big=L.big?1.1:1,Y=-258;
    if(!L.glasses)for(const s of [-1,1]){
      const x=s*42,rx=33*big,ry=33*big,lid=clamp01(p.lid);
      if(lid>.85){
        const lash=(w,col,a=1)=>{c.globalAlpha=a;c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(x-rx*.9,Y+2);c.quadraticCurveTo(x,Y+ry*.8,x+rx*.9,Y+2);c.stroke();c.globalAlpha=1;};
        if(L.line)lash(10,L.line,.55);lash(L.line?6:8,INKC);continue;
      }
      const e=new Path2D();e.ellipse(x,Y,rx,ry,0,0,7);
      const top=Y-ry*1.06+lid*ry*2.15,tilt=s*p.brow*-.42;
      c.save();c.clip(e);c.fillStyle='#fff3dc';c.fillRect(x-60,Y-60,120,120);
      c.fillStyle='#d9b9a0';c.globalAlpha=.55;c.fillRect(x-60,top-60,120,60+ry*.3);c.globalAlpha=1;
      const ix=x+p.look*rx*.3-s*rx*(L.big?.02:.1),iy=Y+1,a=rx*(L.big?.86:.66),b=ry*(L.big?.9:.84);
      c.fillStyle=L.eye;c.beginPath();c.ellipse(ix,iy,a,b,0,0,7);c.fill();c.lineWidth=3;c.strokeStyle=INKC;c.stroke();
      c.save();c.clip();c.fillStyle='#0006';c.beginPath();c.ellipse(ix,iy-b*.75,a*1.2,b*.75,0,0,7);c.fill();
      c.fillStyle='#ffffff30';c.beginPath();c.ellipse(ix,iy+b*.86,a*.66,b*.3,0,0,7);c.fill();c.restore();
      c.fillStyle='#0d0808';c.beginPath();c.ellipse(ix,iy-b*.14,a*(L.big?.76:.5),b*(L.big?.78:.7),0,0,7);c.fill();
      c.fillStyle='#fff';c.beginPath();c.ellipse(ix+a*.26,iy-b*.44,a*.23,b*.23,0,0,7);c.fill();
      if(L.big){c.beginPath();c.ellipse(ix-a*.36,iy+b*.32,a*.12,b*.12,0,0,7);c.fill();}
      c.save();c.translate(x,top);c.rotate(tilt);c.fillStyle=fur;c.fillRect(-70,-90,140,90);c.fillStyle=L.s;c.globalAlpha=.35;c.fillRect(-70,-9,140,9);c.restore();c.restore();
      c.strokeStyle=INKC;c.lineWidth=3.2;c.stroke(e);
      c.save();c.clip(e);c.translate(x,top);c.rotate(tilt);c.lineWidth=9;c.beginPath();c.moveTo(-60,0);c.lineTo(60,0);c.stroke();c.restore();
      if(lid<.3){c.lineWidth=6.5;c.beginPath();c.ellipse(x,Y,rx,ry,0,Math.PI*1.07,Math.PI*1.93);c.stroke();}
      c.lineWidth=4.5;c.beginPath();c.moveTo(x+s*rx*.95,Y-8);c.lineTo(x+s*(rx+7),Y-13);c.stroke();
      if(L.line&&Math.abs(p.brow)<.15)continue;
      c.save();c.translate(x-s*2,Y-ry-10);c.rotate(s*p.brow*-.6);c.strokeStyle=L.line||L.s2||L.s;c.lineWidth=5.5;c.beginPath();c.moveTo(-19,1);c.quadraticCurveTo(0,-6,19,1);c.stroke();c.restore();
    }
    if(L.scar){
      const z=new Path2D('M-52 -312 Q-38 -268 -46 -218');c.strokeStyle=INKC;c.lineWidth=7;c.globalAlpha=.35;c.stroke(z);c.globalAlpha=1;c.strokeStyle='#f0a9a6';c.lineWidth=4.4;c.stroke(z);
      c.lineWidth=2.8;c.beginPath();for(const [x,y] of [[-48,-300],[-43,-226]]){c.moveTo(x-8,y);c.lineTo(x+9,y-3);}c.stroke();
    }
    if(L.lash){c.strokeStyle=INKC;c.lineWidth=4.6;c.beginPath();for(const s of [-1,1])for(const [a,b,d,e] of [[74,-272,90,-281],[69,-281,83,-293],[61,-288,71,-303]]){c.moveTo(s*a,b);c.lineTo(s*d,e);}c.stroke();}
    if(L.bandage){
      c.save();c.translate(-73,-216);c.rotate(-.42);c.fillStyle='#e8b27c';c.strokeStyle=INKC;c.lineWidth=2.8;c.beginPath();c.roundRect(-17,-9,34,18,6);c.fill();c.stroke();
      c.fillStyle='#d39a66';c.fillRect(-7,-7,14,14);c.fillStyle='#8a5a3a';for(const [x,y] of [[-3,-3],[3,-3],[-3,3],[3,3]]){c.beginPath();c.arc(x,y,1.1,0,7);c.fill();}c.restore();
    }
    if(L.stache){c.fillStyle='#2b1a12';for(const s of [-1,1])c.fill(new Path2D(`M0 -228 Q${s*14} -236 ${s*32} -222 Q${s*42} -213 ${s*56} -219 Q${s*48} -201 ${s*28} -205 Q${s*8} -208 0 -220Z`));}
    // nose and mouth
    const n=new Path2D('M-11 -241 Q0 -247 11 -241 Q9 -230 0 -228 Q-9 -230 -11 -241Z');
    c.fillStyle=L.nose;c.strokeStyle=INKC;c.lineWidth=2.8;c.fill(n);c.stroke(n);c.fillStyle='#fff8';c.beginPath();c.ellipse(-3,-240,3.4,1.5,-.2,0,7);c.fill();
    const ln=L.line||INKC,m=p.mouth;c.strokeStyle=ln;c.lineWidth=3.2;
    if(m==='none')return k;
    if(m==='lick'){
      const l=p.tongue||20;c.fillStyle='#b0434f';c.strokeStyle=INKC;c.beginPath();c.ellipse(0,-216,13,8,0,0,7);c.fill();c.stroke();
      const q=new Path2D(`M-10 -217 Q-12 ${-217+l*.8} 0 ${-215+l} Q12 ${-217+l*.8} 10 -217Z`);c.fillStyle='#f58ea0';c.fill(q);c.stroke(q);c.strokeStyle='#cf6277';c.lineWidth=2.2;c.beginPath();c.moveTo(0,-213);c.lineTo(0,-222+l*.8);c.stroke();return k;
    }
    if(m==='grin'){
      const o=new Path2D('M-46 -229 Q-24 -219 0 -222 Q24 -219 46 -229 Q44 -203 22 -195 Q0 -190 -22 -195 Q-44 -203 -46 -229Z');
      c.fillStyle='#b9485a';c.fill(o);c.save();c.clip(o);c.fillStyle='#fffaf0';c.strokeStyle='#a8957e';c.lineWidth=1.3;
      for(let i=-4;i<4;i++){const y=-226+4*(1-Math.abs(i+.5)/4);for(const [Y0,h] of [[y,14],[y+15.5,14]]){c.beginPath();c.roundRect(i*11.4+.6,Y0,10.4,h,3);c.fill();c.stroke();}}
      c.restore();c.strokeStyle=INKC;c.lineWidth=4;c.stroke(o);return k;
    }
    if(m==='open'||m==='angry'){
      const o=new Path2D(m==='open'?'M-25 -222 Q-12 -218 0 -223 Q12 -218 25 -222 Q25 -196 0 -192 Q-25 -196 -25 -222Z':'M-31 -217 Q-14 -227 0 -223 Q14 -227 31 -217 Q29 -199 0 -194 Q-29 -199 -31 -217Z');
      c.fillStyle='#6d1a22';c.fill(o);c.save();c.clip(o);c.fillStyle='#e8737a';c.beginPath();c.ellipse(0,-194,15,10,0,0,7);c.fill();c.fillStyle='#fffaf0';
      for(const s of [-1,1])c.fill(poly([[s*16-5,-225],[s*16+5,-225],[s*16,-210]]));c.restore();c.strokeStyle=INKC;c.stroke(o);return k;
    }
    c.beginPath();c.moveTo(0,-228);c.lineTo(0,-221);
    if(m==='sad'){c.moveTo(-15,-208);c.quadraticCurveTo(0,-221,15,-208);}
    else if(m==='flat'){c.moveTo(-16,-214);c.lineTo(16,-214);}
    else if(m==='smirk'){c.moveTo(-20,-216);c.quadraticCurveTo(4,-204,25,-222);c.lineTo(27,-227);}
    else{c.moveTo(-22,-221);c.quadraticCurveTo(-11,-207,0,-220);c.quadraticCurveTo(11,-207,22,-221);}
    c.stroke();return k;
  }
  const faces=new Map();
  function faceTexture(id,L,p){
    const q=(v,n)=>Math.round((v||0)*n)/n,o={lid:p.lid>.85?1:q(p.lid,14),brow:q(p.brow,10),look:q(p.look,12),mouth:p.mouth,tongue:q(p.tongue,.4)};
    const key=[id,o.lid,o.brow,o.look,o.mouth,o.tongue].join();
    let t=faces.get(key);
    if(t)faces.delete(key);
    else{t=new T.CanvasTexture(drawFace(L,o));t.anisotropy=4;}
    faces.set(key,t);
    if(faces.size>18){const [old,x]=faces.entries().next().value;x.dispose();faces.delete(old);}
    return t;
  }

  // ---------- four-legged body ----------
  const QUAD={hip:[null,[-62,112,0]],chest:['hip',[12,138,0]],neck:['chest',[28,176,0]],atlas:['neck',[38,205,0]],head:['atlas',[38,205,0]],earR:['head',[42,324,56]],earL:['head',[42,324,-56]],
    t1:['hip',[-96,120,0]],t2:['t1',[-136,106,0]],t3:['t2',[-172,102,0]],t4:['t3',[-202,116,0]]};
  for(const [n,s] of [['R',1],['L',-1]])Object.assign(QUAD,{
    ['f'+n]:['chest',[18,130,s*25]],['g'+n]:['f'+n,[13,74,s*27]],['p'+n]:['g'+n,[18,28,s*28]],
    ['h'+n]:['hip',[-62,102,s*25]],['k'+n]:['h'+n,[-48,62,s*31]],['a'+n]:['k'+n,[-64,24,s*32]]});
  function quadVolumes(o){
    const thin=o.lanky?.9:1,v=[
      cap('hip',[-62,114,0],[-24,124,0],38*thin,33*thin,20),cap('chest',[-14,128,0],[20,144,0],33*thin,34*thin,24),
      cap('neck',[22,158,0],[34,200,0],30,24,22),
      cap('t1',[-90,120,0],[-136,106,0],15,20,18),cap('t2',[-136,106,0],[-172,102,0],20,25,10),cap('t3',[-172,102,0],[-202,116,0],25,20,10),
      cap('t4',[-202,116,0],[-222,136,0],20,8,8)
    ];
    for(const [n,s] of [['R',1],['L',-1]]){
      v.push(cap('f'+n,[18,128,s*20],[13,74,s*25],24*thin,17*thin,17),cap('g'+n,[13,74,s*25],[18,28,s*27],17*thin,14.5*thin,8),
        cap('p'+n,[20,18,s*28],[36,15,s*29],17.5,17,8),
        cap('h'+n,[-62,102,s*17],[-50,64,s*27],32*thin,21*thin,17),cap('k'+n,[-50,60,s*30],[-64,26,s*32],21*thin,14.5,9),
        cap('a'+n,[-60,17,s*32],[-40,15,s*32],16.5,16.5,8));
      for(const j of [-1,0,1])v.push(egg('p'+n,[45,12,s*29+j*11],[11,11.5,7.4],3.2,{soft:3}),egg('a'+n,[-31,12,s*32+j*10.5],[11,11,7.2],3.2,{soft:3}));
      v.push(spike('g'+n,2,78,s*28,-17,-12,s*3,10,6),spike('k'+n,-66,54,s*33,-15,-12,s*4,10,6),spike('h'+n,-90,86,s*27,-20,-12,s*6,13,8));
      v.push(spike('chest',-16,96,s*20,-8,-17,s*5,10,7),spike('chest',44,136,s*17,17,-20,s*5,11,7));
    }
    for(const [b,x,y,l] of [['chest',4,172,23],['chest',-20,160,22],['hip',-46,154,22],['hip',-74,146,24],['neck',12,190,24]])v.push(spike(b,x,y,0,-l,9,0,11,7));
    v.push(spike('chest',56,146,0,13,-25,0,13,8),spike('neck',52,172,9,19,-14,7,11,7),spike('neck',52,172,-9,19,-14,-7,11,7),spike('hip',-30,86,0,-10,-16,0,12,8));
    for(const [b,x,y,z,dx,dy,dz] of [['t2',-150,122,0,-15,15,0],['t2',-150,88,8,-17,-14,3],['t3',-182,124,0,-10,18,0],['t3',-188,92,-7,-19,-11,-4],['t3',-178,100,20,-15,-2,12],['t3',-178,100,-20,-15,-2,-12],
      ['t4',-222,132,0,-15,21,0],['t4',-216,136,8,-3,22,8],['t4',-222,126,-9,-20,11,-8]])v.push(spike(b,x,y,z,dx,dy,dz,10,6));
    return [...v,...headVolumes(o)];
  }
  function quadPaint(x,y,z,n,bone,o){
    if(bone==='head'||bone[0]==='e')return headPaint(x,y,z,n,o,bone);
    const m=Math.abs(z),q=[x,y,m],first=bone[0];
    if(o.mark){
      if(first==='t')return {stripe:99};
      const limb='gpka'.includes(first)||first==='f'||first==='h'&&bone!=='hip';
      if(o.mark==='points')return {stripe:limb?(x>-15?62:56)-y:-99,pale:limb?-99:ball([x,y,z],[66,150,0],[33,50,27])};
      return {stripe:limb&&y<112?-99:Math.min(y-134+Math.sin(x*.09)*5,30-x),pale:limb?46-y:-99};
    }
    let pale=-99,stripe=-99;
    if(first==='t'){
      pale=-198-x+(y-116)*.15;
      stripe=Math.max(...[-118,-150,-180].map((X,i)=>7-Math.abs(x-X+(y-105)*.25)-(i?0:1)));
    }else{
      const leg='gpfhka'.includes(first)&&!'hc'.includes(bone.slice(0,2)==='hi'?'h':'')||first==='g'||first==='p'||first==='k'||first==='a';
      if(leg)pale=(x>-15?54:43)-y;
      if(bone==='chest'||bone==='neck'||bone==='hip')pale=Math.max(pale,ball([x,y,z],[66,150,0],[33,50,27]),n[1]<-.35&&m<24?(-n[1]-.45)*34:-99);
      // tabby bands: from the spine down the sides, and round the back of each leg
      const bands=[[-88,60,9],[-60,46,10],[-31,52,9],[-3,44,10],[20,34,7]].map(([X,l,w])=>w*(1-(168-y)/l*.8)-Math.abs(x-X-(y-140)*.32-Math.sin(y*.13)*2.5));
      const front=x>-16,legs=(front?[[104,8],[80,7]]:[[84,9],[60,7]]).map(([Y,w])=>w*(1-(x-(front?-8:-92))/(front?44:54))-Math.abs(y-Y-(x+(front?0:60))*.22));
      stripe=Math.max(y>92?Math.max(...bands):-99,m>12&&y<112?Math.max(...legs):-99);
    }
    const vest=['chest','hip','neck'].includes(bone)||first==='f'&&y>96?Math.min(x+66+(y-120)*.1,39-x+(y-130)*-.12,y-70,176-y+(x<20?0:-(x-20)*.4)):-99;
    return {pale,stripe,vest};
  }

  // Two-bone leg. Points are in the plane of the body; the result is each bone's angle against its rest pose.
  function reach(S,F,L1,L2,bend){
    let dx=F[0]-S[0],dy=F[1]-S[1],d=Math.hypot(dx,dy)||1;const m=(L1+L2)*.998,k=Math.min(d,m),a=Math.atan2(dy,dx);
    const u=Math.acos(clamp((L1*L1+k*k-L2*L2)/(2*L1*k),-1,1)),up=a+bend*u;
    const E=[S[0]+Math.cos(up)*L1,S[1]+Math.sin(up)*L1],lo=Math.atan2(S[1]+Math.sin(a)*k-E[1],S[0]+Math.cos(a)*k-E[0]);
    return [up,lo,clamp(d/m,1,1.5)];
  }
  const rest=(a,b)=>Math.atan2(b[1]-a[1],b[0]-a[0]),len=(a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1]);
  const LEGS=['R','L'].flatMap(n=>[['f','g','p',n,'chest',-1],['h','k','a',n,'hip',1]].map(([a,b,c,,body,bend])=>{
    const A=QUAD[a+n][1],B=QUAD[b+n][1],C=QUAD[c+n][1];return {ids:[a+n,b+n,c+n],body,bend,A,C,L1:len(A,B),L2:len(B,C),r1:rest(A,B),r2:rest(B,C)};
  }));
  // Pose fields: x,y body shift · p body pitch · q extra chest pitch · h[x,y] head shift · hy,hp,hr head yaw, pitch, roll
  // fR,fL,hR,hL = where each foot goes [x,y,tilt,side] · t = tail bends up · w = tail bends sideways
  const STAND={x:0,y:-3,p:0,q:0,h:[0,0],hy:-.76,hp:.14,hr:0,fR:[18,28,0,0],fL:[18,28,0,0],hR:[-62,24,0,0],hL:[-62,24,0,0],ty:0,t:[.05,-.1,-.2,-.3],w:[0,0,0,0],ear:0};
  const ACTS={
    stand:STAND,
    sit:{...STAND,x:36,y:-50,p:.86,q:.12,h:[4,2],hp:.13,fR:[36,28,0,3],fL:[44,28,0,-2],hR:[4,23,0,14],hL:[4,23,0,-14],t:[.18,-.3,-.45,-.6],w:[.25,.3,.2,.1]},
    fight:{...STAND,y:-12,p:.05,h:[4,-8],hy:-.55,hp:-.02,fR:[34,28,0,3],fL:[4,28,0,-3],hR:[-78,24,0,5],hL:[-50,24,0,-5],t:[-.5,-.6,-.5,-.3],ear:.2},
    duck:{...STAND,x:-6,y:-37,p:-.12,q:-.1,h:[34,-54],hy:-.55,hp:.05,fR:[46,24,0,5],fL:[24,24,0,-6],hR:[-46,24,0,8],hL:[-78,24,0,-8],t:[.3,.15,-.3,-.5],ear:.35},
    hit:{...STAND,x:22,y:-14,p:.02,q:.1,h:[20,-14],hy:-.6,hp:.08,fR:[34,28,0,3],fL:[176,124,1.45,-6],hR:[-96,24,0,6],hL:[-52,24,0,-6],t:[-.85,-.75,-.75,-.8],ear:.4},
    sleep:{...STAND,x:4,y:-60,p:-.12,q:-.2,h:[34,-116],hy:-.62,hp:.0,hr:-.08,fR:[62,17,0,-6],fL:[70,17,0,8],hR:[-22,18,0,12],hL:[-30,18,0,-4],ty:-30,t:[.22,-.2,0,0],w:[1.1,.85,.6,.35],ear:.15}
  };
  const mixIn=(a,b,k)=>{const o={};for(const n in b){const u=a[n],v=b[n];o[n]=Array.isArray(v)?v.map((x,i)=>u[i]+(x-u[i])*k):u+(v-u)*k;}return o;};
  const hero0=M=>M.id==='hero'||M.id==='har';
  function setQuad(M,P,yaw,T_,o){
    const B=M.bone,R=(n,x,y,z)=>B[n].rotation.set(x,y,z,'YXZ');
    M.root.rotation.set(0,yaw,0);M.root.scale.set(1+(o.sq||0)*.1,1-(o.sq||0)*.1,1+(o.sq||0)*.1);
    const breath=Math.sin(T_*2.5)*.012;
    B.hip.position.set(B.hip.home[0]+P.x,B.hip.home[1]+P.y,0);R('hip',0,0,P.p);R('chest',0,0,P.q);B.chest.scale.set(1,1+breath,1+breath*1.6);
    const up=P.p+P.q;R('neck',0,0,-up*.5);
    // The neck joint stretches a little, so the head can lie on the paws without tearing the fur.
    const c=Math.cos(-up*.5),s=Math.sin(-up*.5),hx=P.h[0]*c-P.h[1]*s,hy=P.h[0]*s+P.h[1]*c;
    B.neck.position.set(B.neck.home[0]+hx*.2,B.neck.home[1]+hy*.2,0);
    B.atlas.position.set(B.atlas.home[0]+hx*.8,B.atlas.home[1]+hy*.8+7,0);B.atlas.scale.set(1.12,1.12,1.12);
    B.atlas.rotation.set(0,P.hy,-up*.5,'ZXY');R('head',P.hr,0,P.hp);
    const tw=n=>Math.sin(T_*(3.1+n)+n*2)**24*.28;
    if(!hero0(M))for(const n of ['earR','earL'])B[n].scale.set(.95,.86,.95);
    R('earR',P.ear*-.6-tw(.3),0,P.ear*.7+tw(.3));R('earL',P.ear*.6+tw(.9),0,P.ear*.7+tw(.9));
    const chest=[Math.cos(P.p),Math.sin(P.p)],H=QUAD.hip[1],C=QUAD.chest[1],at=(j)=>{ // joint position after the body moved
      const dx=C[0]-H[0],dy=C[1]-H[1],cx=H[0]+P.x+dx*chest[0]-dy*chest[1],cy=H[1]+P.y+dx*chest[1]+dy*chest[0];
      if(j.body==='hip'){const x=j.A[0]-H[0],y=j.A[1]-H[1];return [H[0]+P.x+x*chest[0]-y*chest[1],H[1]+P.y+x*chest[1]+y*chest[0]];}
      const a=Math.cos(up),b=Math.sin(up),x=j.A[0]-C[0],y=j.A[1]-C[1];return [cx+x*a-y*b,cy+x*b+y*a];};
    LEGS.forEach((j,i)=>{
      const F=P[['fR','hR','fL','hL'][i]],S=at(j),[u,l,st]=reach(S,F,j.L1,j.L2,j.bend),base=j.body==='hip'?P.p:up,side=i<2?1:-1;
      for(const n of [j.ids[1],j.ids[2]])B[n].position.set(...B[n].home.map((v,a)=>a<2?v*st:v));
      R(j.ids[0],F[3]*.009*-1,0,u-j.r1-base);R(j.ids[1],0,0,(l-j.r2)-(u-j.r1));R(j.ids[2],F[3]*.009,0,F[2]-(l-j.r2));
    });
    B.t1.position.y=B.t1.home[1]+P.ty;
    ['t1','t2','t3','t4'].forEach((n,i)=>R(n,0,P.w[i]+Math.sin(T_*1.7-i*.8)*.05,P.t[i]+Math.sin(T_*2.2-i*.7)*.07-(i?0:P.p*.9)));
  }

  // ---------- things he wears ----------
  function whiskers(L){
    const b=new Batch(),w=new T.CylinderGeometry(.35,1.5,58,5);
    for(const s of [1,-1])for(const [y,a] of [[226,.16],[217,-.14]])b.add(w,L.line||'#2a1712',{at:[114,y+6+Math.sin(a)*28,s*(42+27)],turn:[s*(Math.PI/2-a),s*.32,0],plain:true});
    return b.build();
  }
  const HEAD0=QUAD.head[1],onHead=g=>{g.position.set(-HEAD0[0],-HEAD0[1],0);return g;};
  const ribbon=(w,h)=>{const g=new T.BoxGeometry(1,1,1,9,1,1);g.w=w;g.h=h;g.src=Float32Array.from(g.attributes.position.array);return g;};
  function scarf(){
    const out={};
    for(const [id,main,back] of [['teal','#1fa39a','#14766f'],['red','#e64047','#a72b42']]){
      const g=new T.Group(),ring=new Batch(),band=new T.TorusGeometry(39,13,10,40);
      ring.add(band,main,{turn:[Math.PI/2,-.2,0],size:[1.06,1.12,1.25]});
      ring.add(band,main,{at:[1,-9,0],turn:[Math.PI/2+.05,-.26,0],size:[1.0,1.06,.8],shade:.7});
      for(let i=0;i<13;i++){const a=i/13*6.283,x=Math.cos(a)*51,z=Math.sin(a)*54;ring.add(new T.SphereGeometry(5,8,6),id==='red'?'#f47d7c':'#6fd0c7',{at:[x,-1+x*.2,z],size:[Math.abs(Math.cos(a))>.7?.35:1,1,Math.abs(Math.sin(a))>.7?.35:1],plain:true});}
      ring.add(new T.SphereGeometry(13,14,10),back,{at:[-40,-9,22],size:[1.1,1,.9]});
      g.add(ring.build());
      const tails=[0,1].map(i=>{
        const b=new Batch(),s=new T.BoxGeometry(1,1,1,10,1,1);b.add(s,back);const m=b.build();m.src=Float32Array.from(m.children[0].geometry.attributes.position.array);
        m.position.set(-46,-10-i*3,24+i*4);g.add(m);return m;
      });
      if(id==='red'){ // Grandma's golden patch with her stitches
        const p=new Batch();p.add(new T.BoxGeometry(30,25,10),'#ffc24a');
        for(const s of [1,-1])for(let i=-2;i<=2;i++)for(const [x,y,w,h] of [[i*5.4,9.4,3.4,1.8],[i*5.4,-9.4,3.4,1.8],[s*12.4,i*4,1.8,2.6]])p.add(new T.BoxGeometry(w,h,1),'#fff4cf',{at:[x,y,s*5.2],plain:true});
        out.patch=p.build();g.add(out.patch);
      }
      out[id]=g;g.tails=tails;
    }
    out.flap=(t,wind)=>{for(const id of ['teal','red'])out[id].tails.forEach((m,i)=>{
      if(!out[id].visible)return;
      const P=m.children[0].geometry.attributes.position,curve=u=>{const a=u*72;return [-a*(1-i*.12),-u*u*16*(1+i*.5)*(1-wind*.6)+Math.sin(t*5+i*1.4-u*3)*8*u,Math.sin(t*3.6+i-u*2.6)*9*u+i*3];};
      for(let k=0;k<P.count;k++){const u=m.src[k*3]+.5,q=curve(u),w=9+u*4;P.setXYZ(k,q[0],q[1]+m.src[k*3+1]*w*2,q[2]-m.src[k*3+2]*4);}
      P.needsUpdate=true;
      if(id==='red'&&i){const a=curve(.72),b=curve(.84);out.patch.position.set(-46+a[0],-13+a[1],28+a[2]);out.patch.rotation.set(0,Math.atan2(b[2]-a[2],a[0]-b[0]),Math.atan2(a[1]-b[1],a[0]-b[0]));}
    });};
    return out;
  }
  function boot(){ // the first boot: violet leather, gold cuff, dark sole, teal gem, lightning curl
    const b=new Batch(),flat={flat:[[0,1,0],2.4]};
    b.add(K.carve([cap('',[-8,92,0],[-9,30,0],28,25,10),cap('',[-4,26,0],[34,22,0],23,20,20),cap('',[-12,20,0],[36,15,0],22,20,10)],3.4),'#8a4fd0');
    b.add(K.carve([cap('',[-12,4,0],[36,4,0],25,24,6,flat),cap('',[-15,3,0],[-10,3,0],23,23,5,flat)],3),'#2b2643');
    b.add(new T.TorusGeometry(24,9,10,26),'#ffd23f',{at:[-8,109,0],turn:[Math.PI/2,0,0],size:[1.06,1.06,1.25]});
    for(const s of [1,-1]){
      b.add(new T.SphereGeometry(8,14,10),'#5ff0d8',{at:[19,32,s*19],size:[1,1,.6]});
      b.add(tube([[-17,84,s*22],[-5,74,s*24.5],[-12,58,s*24],[-15,46,s*23],[-2,44,s*23.5]],2.5),'#ffd23f',{plain:true});
    }
    return b.build();
  }
  function crown(){ // the ornaments of levelLook(), each at its own level
    const trim=['','','#83e4dc','#6bbafa','#b598ff','#ff989a','#ffcb61','#ffe080','#ffd04a','#69f1bb'],cache={};
    return lv=>{
      lv=Math.min(9,lv);if(lv<2)return null;if(cache[lv])return cache[lv];
      const b=new Batch(),t=trim[lv],ball=(r)=>new T.SphereGeometry(r,16,12);
      if(lv>=4){
        const band=new T.TorusGeometry(80,9,8,48);
        b.add(band,lv>=7?'#67294e':'#25486c',{at:[53,303,0],turn:[Math.PI/2,.1,0],size:[.93,1.1,1.3]});
        b.add(new T.TorusGeometry(80,3,6,48),t,{at:[53,296,0],turn:[Math.PI/2,.1,0],size:[1.03,1.2,1]});
      }
      const leaf=(col,at,turn,l,w,rib)=>{const n=12,p=[];for(let i=0;i<n*2;i++){const u=i<n?i/n:2-i/n;p.push([Math.sin(u*Math.PI)**.8*w*(i<n?1:-1),u*l]);}p.reverse();
        b.add(slab(p,5),col,{at,turn});b.add(tube([[0,4,0],[0,l*.5,0],[0,l*.82,0]],1.6),rib,{at,turn});};
      if(lv>=5){leaf(t,[30,300,97],[.35,.2,.42],84,19,'#8a6a2a');if(lv>=6)leaf('#ef6547',[44,302,97],[.28,.2,-.06],92,17,'#9c2f24');}
      if(lv>=7){const g=new T.SphereGeometry(1,4,2);b.add(g,t,{at:[128,318,0],turn:[0,0,.1],size:[9,27,25]});b.add(ball(1),lv>=8?'#61fce2':'#b14a72',{at:[134,318,0],size:[7,12,10]});}
      if(lv>=9)for(const s of [1,-1])leaf('#46cd95',[112,318,s*46],[s*.45,Math.PI/2,0],66,18,'#ffed9b');
      const drum=(r,h)=>new T.CylinderGeometry(r,r,h,20);
      b.add(drum(16,8),'#fac758',{at:[46,292,113],turn:[Math.PI/2,0,0]});b.add(drum(9.5,10),t,{at:[46,292,115],turn:[Math.PI/2,0,0],plain:true});
      if(lv>=3)b.add(new T.SphereGeometry(1,4,2),t,{at:[46,262,114],size:[11,18,5]});
      return cache[lv]=b.build();
    };
  }
  function blade(id){
    const q=GEAR[id],b=new Batch();
    b.add(slab(id==='fang'?[[10,-8],[44,-9],[74,9],[42,11],[10,8]]:id==='star'?[[10,-9],[62,-7],[90,0],[62,7],[10,9]]:[[10,-4],[70,-2.5],[80,0],[70,2.5],[10,4]],4),q.c,id==='star'?{glow:true}:undefined);
    b.add(new T.BoxGeometry(8,26,9),'#ffc93c',{at:[8,0,0]});b.add(new T.CylinderGeometry(5,5,21,10),q.h,{at:[-6,0,0],turn:[0,0,Math.PI/2]});
    if(id==='needle')b.add(tube([[-14,0,0],[-26,-8,2],[-24,-22,0]],1.4),'#e2483d',{plain:true});
    return b.build();
  }

  // Everyone's colours. A marked cat's second colour takes the place of tabby stripes.
  const lookOf=name=>name==='hero'?{...LOOK.hero,l:'#fdcb90',ear:'#ea8570',bandage:1}:name==='har'?{...LOOK.har,l:'#5a4f88'}:LOOK[name];
  const furOf=L=>L.mark?{...L,s:L.b2}:L;
  function dressHead(head,L){ // in head units, looking along x
    if(L.bow){
      const b=new Batch();
      for(const s of [-1,1])b.add(K.carve([cap('',[0,0,s*4],[-2,9,s*31],5,17,8,{flat:[[1,0,0],1.7]}),cap('',[0,-3,s*4],[-2,-10,s*28],4,12,8,{flat:[[1,0,0],1.7]})],2.4),L.bow);
      b.add(new T.SphereGeometry(9.5,16,12),'#ffb3cb',{at:[5,0,0]});
      const g=b.build();g.position.set(84,342,12);g.rotation.set(.12,0,.2);const h=new T.Group();h.add(g);head.add(onHead(h));
    }
    if(L.glasses){
      const b=new Batch(),lens=[];
      for(const [x,y] of [[-29,20],[-24,-14],[-12,-23],[12,-23],[24,-14],[29,20]])lens.push([x,y]);
      for(const s of [-1,1]){
        const turn=[0,Math.PI/2-s*.32,0],at=[137,262,s*39];b.add(slab(lens,8),'#14121c',{at,turn});
        for(const [dx,w] of [[-9,9],[3,4]])b.add(slab([[dx-w-4,-17],[dx+w*.4-4,-17],[dx+w*.4+7,15],[dx-w+7,15]],1),'#8fc3ff',{at:[at[0]+4.6*Math.cos(s*.32),at[1],at[2]+4.6*Math.sin(s*.32)],turn,plain:true});
        b.add(tube([[128,276,s*66],[100,280,s*96],[56,284,s*104]],3.6),'#14121c');
      }
      b.add(tube([[142,272,-14],[146,275,0],[142,272,14]],3.6),'#14121c');head.add(onHead(b.build()));
    }
  }

  const quadCache={};
  const quad=name=>quadCache[name]||K.finish(quadSteps(name));
  function* quadSteps(name){
    if(quadCache[name])return quadCache[name];
    const L=lookOf(name),o=name==='hero'?{torn:1}:name==='har'?{lanky:1}:{mark:L.mark};
    const M=yield* K.characterSteps(QUAD,quadVolumes(o),furOf(L),{face:FACE,paint:(x,y,z,n,b)=>quadPaint(x,y,z,n,b,o)});
    M.look=L;M.id=name;M.bone.head.add(onHead(whiskers(L)));dressHead(M.bone.head,L);
    if(name==='hero'){
      yield;const claws=new Batch();for(const j of [-1,0,1])claws.add(new T.CylinderGeometry(.4,3.6,17,7),'#fff6e4',{at:[44,-20,j*11],turn:[0,0,-1.9]});
      M.claws=claws.build();M.bone.pL.add(M.claws);
      yield;M.scarf=scarf();for(const id of ['teal','red']){M.scarf[id].position.set(-1,3,0);M.bone.neck.add(M.scarf[id]);}
      yield;M.boot=boot();M.boot.scale.set(1.25,1.25,1.25);M.boot.position.set(0,-38,0);M.bone.pR.add(M.boot);M.boot2=boot();M.boot2.scale.set(-1.25,1.25,1.25);M.boot2.position.set(0,-38,0);M.bone.pL.add(M.boot2);
      M.crown=crown();M.blades={};
    }
    return quadCache[name]=M;
  }
  // Keeps turning and changes of pose smooth. The same cat can be drawn twice in one frame (see-through pass, reflections).
  const tracks={};
  function track(name,x,y,target,yaw){
    const list=tracks[name]=(tracks[name]||[]).filter(q=>G.t-q.t<.5&&G.t>=q.t);
    let q=list.filter(q=>Math.hypot(q.x-x,q.y-y)<50).sort((a,b)=>Math.hypot(a.x-x,a.y-y)-Math.hypot(b.x-x,b.y-y))[0];
    if(!q){q={x,y,vx:0,vy:0,t:G.t,pose:target,yaw,side:yaw};list.push(q);return q;}
    const dt=G.t-q.t;
    if(dt>0){const k=1-Math.exp(-dt*13);q.vx+=((x-q.x)/dt-q.vx)*k;q.vy+=((y-q.y)/dt-q.vy)*k;q.pose=mixIn(q.pose,target,k);q.yaw+=(yaw-q.yaw)*(1-Math.exp(-dt*10));Object.assign(q,{x,y,t:G.t});}
    return q;
  }
  const FRONT=-.36; // resting three-quarter view, as painted
  function heading(q,flip,moving){ // right = 0, toward the camera = -π/2, left = -π
    let a=flip?-Math.PI-FRONT:FRONT;
    const v=Math.hypot(q?q.vx:0,q?q.vy:0);
    if(moving&&v>22){
      const w=Math.atan2(q.vy,Math.abs(q.vx)+.001),t=clamp(-w*.85+FRONT*.55,-1.25,.62); // up the street shows his back, but never hides his face completely
      a=flip?-Math.PI-t:t;
    }
    return a;
  }
  function composite(c,M,x,y,k,box,pitch,ink,mirror,sq=0){
    const m=c.getTransform(),px=Math.hypot(m.a,m.b)*k,r=K.shoot(M.group,box,px*Math.min(1.5,Math.max(1,1.6/px)),pitch,ink);
    c.save();c.imageSmoothingQuality='high';
    const w=(box.r-box.l)*k,h=(box.t+box.b)*k,a=w/r.w,b=h/r.h; // leave out the rim, where filtering would pick up older pixels
    c.translate(x,y);c.scale((mirror?-1:1)*(1+sq*.1),1-sq*.1);
    c.drawImage(K.canvas,2,r.sy+2,r.w-4,r.h-4,box.l*k+2*a,-box.t*k+2*b,w-4*a,h-4*b);c.restore();
  }
  const PITCH=.21,shadow=(c,x,y,rx,ry)=>{c.save();c.fillStyle='rgba(20,14,50,.24)';c.beginPath();c.ellipse(x,y,rx,ry,0,0,7);c.fill();c.restore();};
  function drawQuad(c,name,x,y,s,o={},act){
    const M=quad(name),t=o.t||0,hero=name==='hero',L=M.look;
    act=act||(o.act==='out'?'sleep':o.act)||(hero?'sit':'walk');
    const moving=act==='walk',amt=moving?(o.amt==null?1:o.amt):0;
    const target=ACTS[moving?'stand':act]||STAND;
    let q=track(name+(hero?'':act),x,y,target,o.flip?-Math.PI-FRONT:FRONT);
    const aim=heading(q,o.flip,moving&&amt>.3);q.aim=aim;if(q.t===G.t&&q.seen!==G.t){q.seen=G.t;const k=1-Math.exp(-G.dt*10);q.turn=q.turn==null?aim:q.turn+(aim-q.turn)*k;}
    const P={...q.pose},m=o.m||0,u=m/(Math.PI*2);
    P.h=[...P.h];
    if(moving){
      const foot=(id,ph,mid)=>{const [a,up]=step(u+ph);P[id]=[P[id][0]+(a*30+mid)*amt,P[id][1]+up*21*amt,-up*.55*amt,0];};
      foot('hR',0,3);foot('hL',.5,3);foot('fR',.25,8);foot('fL',.75,8);
      P.y+=(Math.sin(m*2)*2.6-5)*amt;P.p+=Math.sin(m*2+.6)*.022*amt;P.h[1]+=Math.sin(m*2-.7)*2.4*amt;P.hr+=Math.sin(m)*.03*amt;
      P.t=P.t.map((v,i)=>v+Math.sin(m-i*.7)*.07*amt-.06*amt);
    }else if(act==='sit'){P.hr+=Math.sin(t*1.3)*.035;P.h[1]+=Math.sin(t*2.4)*2;}
    else if(act==='duck'){P.y+=Math.sin(t*5);}
    else if(act==='fight'){P.y+=Math.sin(t*5)*1.6;P.w=P.w.map((v,i)=>v+Math.sin(t*4-i)*.12);}
    if(o.arm){P.fR=o.arm;P.hp+=o.nod||0;P.hr+=o.roll||0;}
    // Walking away he glances back over his shoulder, so his face stays readable.
    const yaw=q.turn??aim,away=o.flip?-Math.PI-yaw:yaw;P.hy=(P.hy-Math.max(0,away)*.75)*(o.flip?-1:1);
    if(o.flip){P.w=P.w.map(v=>-v);if(!moving&&act==='sleep')[P.fR,P.fL,P.hR,P.hL]=[P.fL,P.fR,P.hL,P.hR];}
    setQuad(M,P,yaw,t,o);
    const pose=o.pose||{};let mood;
    if(o.mood)mood=o.mood;
    else if(act==='sleep')mood={lid:1,brow:0,look:0,mouth:'smile'};
    else if(act==='hit')mood={lid:.24,brow:.75,look:0,mouth:'angry'};
    else if(hero&&act==='fight')mood={mouth:pose.mouth==='open'?'open':'smirk',brow:.55,lid:.26,look:0};
    else if(hero&&act==='duck')mood={mouth:pose.mouth==='open'?'open':'smirk',brow:.35,lid:.2,look:0};
    else if(hero)mood=heroMood(t,pose);
    else mood={...REST,...pose,lid:(t%4.3)<.13?1:pose.lid??.12};
    M.uniforms.face.value=faceTexture(name,L,mood);
    if(hero){
      const mended=S.gm>=3;M.scarf.teal.visible=!mended;M.scarf.red.visible=mended;M.scarf.flap(t,amt?.8:0);
      const pair=!!S.pair&&!o.arm;M.boot2.visible=pair;{const k=pair?.7:1;M.bone.pL.scale.set(k,k,k);}M.claws.visible=act==='hit'&&!pair;const booted=!!S.boot&&!o.arm;M.boot.visible=booted;{const k=booted?.7:1; /* the boot comes off to wash */M.bone.pR.scale.set(k,k,k);}
      const lv=level(),cr=M.crown(lv);if(M.worn!==cr){if(M.worn)M.bone.head.remove(M.worn);if(cr)M.bone.head.add(onHead(cr));M.worn=cr;}
      const v=vestOn();M.uniforms.vest.value=v?1:0;if(v){M.uniforms.cap1.value=K.rgb(GEAR[v].c);M.uniforms.cap2.value=K.rgb(GEAR[v].h);M.uniforms.vestKind.value=[v==='knit'?0:1,0];}
      const sw=swordOn();if(sw&&!M.blades[sw]){const b=M.blades[sw]=blade(sw);b.scale.set(1.45,1.45,1.45);b.position.set(26,26,43);b.rotation.set(-.18,.1,Math.PI-.2);M.bone.chest.add(b);}
      for(const id in M.blades)M.blades[id].visible=id===sw&&act!=='hit';
    }
    M.group.rotation.set(0,0,-(o.tilt||0)*(o.flip?-1:1));M.pose();
    if(!o.noShadow)shadow(c,x,y,66*s,11*s);
    composite(c,M,x,y,s*.475*(hero?1:.98),{l:-275,r:275,t:460,b:62},PITCH,3.1,false,o.sq);
  }

  // ---------- Хар on two feet: long arms, real fingers, his own clapping routine ----------
  const J=2.05; // painted puppet units to model units
  const up=(x,y,z=0)=>[x*J,y*J,z*J];
  const UP={hip:[null,up(0,40)],waist:['hip',up(0,68)],chest:['waist',up(0,94)],neck:['chest',up(0,116)],head:['neck',up(0,121)],earR:['head',[8,121*J+122,56]],earL:['head',[8,121*J+122,-56]],
    t1:['hip',up(0,24,0)],t2:['t1',up(12,20,-22)],t3:['t2',up(28,30,-26)],t4:['t3',up(36,48,-26)]};
  for(const [n,s] of [['L',-1],['R',1]])Object.assign(UP,{['s'+n]:['chest',up(s*20,102)],['e'+n]:['s'+n,up(s*56,102)],['w'+n]:['e'+n,up(s*94,102)]});
  function uprightVolumes(){
    const v=[cap('hip',up(0,40),up(0,50),20*J,19*J,12),cap('waist',up(0,58),up(0,76),17.5*J,15.5*J,24),cap('chest',up(0,86),up(0,101),15.5*J,14.5*J,24),cap('neck',up(0,104),up(0,122),12*J,11*J,20),
      cap('t1',up(0,24,-14),up(12,20,-22),7*J,8*J,12),cap('t2',up(12,20,-22),up(28,30,-26),8*J,10*J,10),cap('t3',up(28,30,-26),up(36,48,-26),10*J,9*J,10),cap('t4',up(36,48,-26),up(38,62,-26),9*J,3*J,8)];
    for(const s of [1,-1]){
      const n=s>0?'R':'L';
      v.push(cap('hip',up(s*12,34),up(s*16.5,12),12*J,7.6*J,14),cap('hip',up(s*18,8,0),up(s*20,7,9),8.6*J,8.8*J,8));
      for(const j of [-1,0,1])v.push(egg('hip',up(s*20.5+j*5.4,5.6,15),[4*J,5.4*J,6*J],3));
      v.push(cap('s'+n,up(s*17,102),up(s*56,102),9*J,6.8*J,12),cap('e'+n,up(s*56,102),up(s*94,102),6.8*J,5.4*J,8));
      v.push(spike('e'+n,s*60*J,98*J,-6,s*9,-22,-14,12,6),spike('e'+n,s*70*J,97*J,-6,s*14,-18,-10,10,6),spike('s'+n,s*20*J,110*J,-4,s*16,18,-5,12,8));
      for(const [y,l] of [[46,20],[60,17],[34,17]])v.push(spike(y<56?'hip':'waist',s*(y<56?18:15)*J,y*J,0,s*l,-13,-4,12,7));
    }
    for(const [x,y,z,a,b] of [[36,58,-26,-14,20],[42,54,-26,16,16],[38,62,-26,3,26]])v.push(spike('t4',x*J,y*J,z*J,a,b,0,11,6));
    const move=[-38,121*J-205,0],shift=p=>[p[0]+move[0],p[1]+move[1],p[2]];
    // The head is modelled looking along x; here it is turned to look at the camera.
    const spin=p=>[-p[2],p[1],p[0]];
    for(const h of headVolumes({})){
      const q={...h};for(const k of ['a','b','c'])if(q[k])q[k]=spin(shift(q[k]));
      if(q.r)q.r=[q.r[2],q.r[1],q.r[0]];if(q.flat)q.flat=[spin(q.flat[0]),q.flat[1]];
      v.push(q);
    }
    return v;
  }
  const handCache={};
  function handModel(type,L){ // the finger chains drawn in dance.js, given depth
    if(handCache[type])return handCache[type];
    const H=type==='relaxed'?{...HANDS.flat,pads:1}:HANDS[type],b=new Batch(),put=(ch,z,k)=>ch.slice(1).map((q,i)=>cap('',[ch[i][0]*J,-ch[i][1]*J,z],[q[0]*J,-q[1]*J,z],ch[i][2]*J*1.02,q[2]*J*1.02,k));
    const v=[...put(H.palm,0,8),...H.f.flatMap((f,i)=>put(f,type==='fist'||type==='thumb'?3:0,3.4)),...put(H.th,type==='fist'?9:2,5)];
    b.add(K.carve(v,3),L.b);
    if(H.pads){b.add(new T.SphereGeometry(1,14,10),'#a57fae',{at:[10*J,-1*J,10.5*J],size:[6.6*J,7.2*J,2.5*J],plain:true});
      for(const q of [...H.f,H.th]){const [x,y,r]=q[q.length-1];b.add(new T.SphereGeometry(1,10,8),'#a57fae',{at:[(x-1)*J,-y*J,r*.62*J],size:[r*.62*J,r*.62*J,r*.5*J],plain:true});}}
    return handCache[type]=b.build();
  }
  let har;
  const harUpright=()=>har||K.finish(harSteps());
  function* harSteps(){
    if(har)return har;
    const L={...LOOK.har,l:'#574c83'},oy=121*J-205;
    const M=yield* K.characterSteps(UP,uprightVolumes(),L,{face:[FACE[0]+oy,FACE[1]],paint:(x,y,z,n,b)=>{
      if(b==='head'||b[0]==='e'&&b[1]==='a')return headPaint(z+38,y-oy,-x,[n[2],n[1],-n[0]],{},b);
      const m=Math.abs(x);let pale=-99,stripe=-99;
      if(b==='hip'||b==='waist'||b==='chest'||b==='neck'){pale=z>0?ball([x,y,0],up(1,72),[12.5*J,29*J,60]):-99;
        stripe=Math.max(...[44,58,72].map(Y=>seg([m,y,Math.abs(z)],[24*J,Y*J,0],[12*J,(Y-4)*J,14*J],7)));if(b==='hip'&&y<9*J)pale=(6*J-y)*.4;}
      else if(b[0]==='e'||b[0]==='s')stripe=Math.max(...[46,64,78].map(X=>6-Math.abs(m-X*J)-(y<100*J?0:3)));
      else stripe=Math.max(...[24,36].map(Y=>6-Math.abs(y-Y*J+x*.2)));
      return {pale,stripe};
    }});
    M.look=L;M.head2=new T.Group();M.head2.rotation.y=-Math.PI/2;M.head2.add(onHead(whiskers(L)));M.bone.head.add(M.head2);
    M.hands={};
    for(const n of ['L','R']){M.hands[n]={};for(const type of [...Object.keys(HANDS),'relaxed']){yield;const q=handModel(type,L),g=new T.Group(),clone=q.clone();g.add(clone);M.bone['w'+n].add(g);M.hands[n][type]=g;}}
    return har=M;
  }
  function drawHar(c,x,y,s,o){
    const M=harUpright(),B=M.bone,d=o.pose||{},t=d.dance?d.T:o.t||0,T_=o.t??t;
    const hold=d.hold&&{...HK[0][2],...d.hold};
    let p;
    if(d.dance)p=hold||harPose(t);
    else{const q={...REST,...d},dy=-7,hand=h=>h==='open'?'open':h==='fist'?'fist':h==='open'||h==='flat'?h:'relaxed';
      p={...HK[0][2],x:q.sway,y:0,hx:q.hx,hy:q.hy,hr:q.hr,pi:0,G:0,mouth:q.mouth,lid:(T_%4.3)<.13?1:q.lid,brow:q.brow,look:q.look,
        Lw:[q.lx+q.sway,q.ly+dy],Le:[q.lex,q.ley+dy],La:Math.atan2(q.ly-q.ley,q.lx-q.lex),Lh:hand(q.hl),Rw:[q.rx+q.sway,q.ry+dy],Re:[q.rex,q.rey+dy],Ra:Math.atan2(q.ry-q.rey,q.rx-q.rex),Rh:hand(q.hr_)};}
    const late=d.dance&&!hold?harPose(t-.05):p,hit=d.dance&&!hold?harHit(t):9,b=t/HB,jolt=hit<.12?Math.sin(hit/.12*Math.PI)*2.2:0;
    const br=Math.sin(T_*3)*.6,R=(n,X,Y,Z)=>B[n].rotation.set(X,Y,Z),bow=Math.max(0,p.pi);
    M.root.rotation.y=.16; // facing left is mirrored on the way out, like the painting
    // hips, waist and chest share the sway and the bow
    B.hip.position.set(up(p.x*.5,0)[0],B.hip.home[1]-Math.max(0,p.y)*J*.35,0);R('hip',0,0,-p.x*.01);
    B.waist.position.set(p.x*J*.35,B.waist.home[1]-(p.y+jolt)*J*.2,0);R('waist',bow*.16,0,-p.hr*.18);
    B.chest.position.set(p.x*J*.35,B.chest.home[1]-(p.y+br)*J*.45,0);R('chest',bow*.2,0,-p.hr*.18);
    R('neck',bow*.16,0,-p.hr*.2);
    const hx=lerp(p.hx,late.hx,.6),hy=lerp(p.hy,late.hy,.6),hr=lerp(p.hr,late.hr,.6);
    B.head.position.set((hx-p.x)*J*.7,B.head.home[1]-(hy-p.y*.5+jolt)*J*.55,0);B.head.scale.set(1.0,1.0,1.0);
    R('head',.04+p.pi*.42,.34+p.look*.12,-hr*.55);
    const ear=Math.sin(T_*3.1)**24*.25;R('earR',ear,0,-ear);R('earL',ear*.6,0,ear);
    ['t1','t2','t3','t4'].forEach((n,i)=>R(n,0,0,Math.sin(T_*2.1-i*.7+(d.dance?b*1.57:0))*(d.dance?.16:.09)));
    // The painted routine gives each elbow and wrist a place on screen. The limbs are aimed and stretched between them, in front of the chest.
    M.group.rotation.set(0,0,0);M.group.updateMatrixWorld(true);
    for(const n of ['L','R']){
      const q=n==='L'?-1:1,g=n==='L'?clamp01(p.G):0,W=p[n+'w'],E=p[n+'e'],aim=(id,from,to,rest,yaw)=>{};
      const front=1-clamp01((Math.abs(W[0])-34)/34),S0=[q*20*J+p.x*J*.9,(102-(p.y+br)*.7)*J,0],E0=[(E[0]+p.x*.6)*J,(-E[1]-p.y*.5)*J,(9+front*9)*J],W0=[(W[0]+p.x*.6)*J,-W[1]*J,(16+front*15+g*26)*J];
      const u=B['s'+n],f=B['e'+n],w=B['w'+n],to=(A,C)=>C.map((v,i)=>v-A[i]),size=v=>Math.hypot(...v);
      // world-space matrices, written directly: the chest above only supplies sway for the fur
      const chestInv=B.chest.matrixWorld.clone().premultiply(M.root.matrixWorld.clone().invert()).invert();
      const place=(bone,parentInv,at,dir,l)=>{
        const m=bone.matrix,X=dir.map(v=>v*q/l[0]),a=dir.map(v=>v*q/size(dir)),zz=Math.abs(a[2])>.95?[0,1,0]:[0,0,1];
        const cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],nm=v=>{const l=size(v)||1;return v.map(x=>x/l);};
        const Y=nm(cr(zz,a)),Z=cr(a,Y);
        m.set(X[0],Y[0],Z[0],at[0],X[1],Y[1],Z[1],at[1],X[2],Y[2],Z[2],at[2],0,0,0,1);const world=m.clone();m.premultiply(parentInv);bone.matrixAutoUpdate=false;return world.invert();
      };
      const a=place(u,chestInv,S0,to(S0,E0),[36*J]),e=place(f,a,E0,to(E0,W0),[38*J]);
      const ang=-p[n+'a'],ca=Math.cos(ang),sa=Math.sin(ang),z=.9*(1+g*2);
      w.matrixAutoUpdate=false;
      if(g>.02)w.matrix.set(ca*z,-sa*z,0,W0[0],sa*z,ca*z,0,W0[1],0,0,z,W0[2],0,0,0,1);
      else w.matrix.set(ca*z,-sa*z*(q<0?1:-1),0,W0[0],sa*z,ca*z*(q<0?1:-1),0,W0[1],0,0,z*.92,W0[2],0,0,0,1);
      w.matrix.premultiply(e);
      const type=g>.02?'open':p[n+'h'];
      for(const id in M.hands[n])M.hands[n][id].visible=id===type;
    }
    M.uniforms.face.value=faceTexture('har',M.look,{lid:clamp01(p.lid),brow:p.brow,look:p.look,mouth:p.mouth});
    M.group.rotation.set(0,0,-(o.tilt||0));M.pose();
    if(!o.noShadow)shadow(c,x,y,46*s,10*s);
    if(d.dance&&p.G<.05&&hit<.16&&p.mouth!=='flat'){ // clap sparks behind the arms
      const k=hit/.16;c.save();c.translate(x,y);c.scale(s,s);c.strokeStyle='#fff3c4';c.lineCap='round';c.lineWidth=4.5*(1-k)+.5;c.beginPath();
      for(let i=0;i<7;i++){const a=-Math.PI*(.08+i*.14),r=46+k*18;c.moveTo(Math.cos(a)*r,-92+Math.sin(a)*r);c.lineTo(Math.cos(a)*(r+13),-92+Math.sin(a)*(r+13));}c.stroke();c.restore();
    }
    composite(c,M,x,y,s/J,{l:-300,r:300,t:480,b:70},.16,4.4,o.flip,o.sq);
  }

  // ---------- everyone else on two feet: one rig, cut to each cat's own measurements in LOOK ----------
  const tallCache={};
  function tallRig(L){
    const H=-L.top,hp=-L.hip,w=L.bw,sh=H-13,dx=(w-21)*.7,dy=hp-40,rig={hip:[null,up(0,hp)],waist:['hip',up(0,lerp(hp,H,.38))],chest:['waist',up(0,H-22)],neck:['chest',up(0,H)],head:['neck',up(0,H+5)],
      earR:['head',[8,(H+5)*J+122,56]],earL:['head',[8,(H+5)*J+122,-56]],t1:['hip',up(-dx*.3,24+dy,-w*.5)],t2:['t1',up(-24-dx,17+dy,-w*.7)],t3:['t2',up(-44-dx,22+dy,-w*.8)],t4:['t3',up(-55-dx,36+dy,-w*.8)]};
    for(const [n,s] of [['L',-1],['R',1]]){const a=w*.74;Object.assign(rig,{['l'+n]:['hip',up(s*w*.5,hp-4)],['s'+n]:['chest',up(s*a,sh)],['e'+n]:['s'+n,up(s*(a+32),sh)],['w'+n]:['e'+n,up(s*(a+64),sh)]});}
    return {rig,H,hp,w,sh,a:w*.74,TH:H-hp+13};
  }
  function tallVolumes(L,D){
    const {H,hp,w,sh,a,TH}=D,bot=hp-13,f=.72+.28*w/24,r=L.arm,t=n=>D.rig[n][1];
    const v=[egg('hip',up(0,bot+TH*.3),[1.06*w*J,TH*.33*J,.9*w*J],24),egg('waist',up(0,bot+TH*.44,1),[1.0*w*J,TH*.32*J,.86*w*J],24),egg('chest',up(0,bot+TH*.7),[.82*w*J,TH*.3*J,.7*w*J],26),cap('neck',up(0,H-9),up(0,H+4),.5*w*J,.46*w*J,22),
      cap('t1',t('t1'),t('t2'),7*J,7.6*J,12),cap('t2',t('t2'),t('t3'),7.6*J,9*J,10),cap('t3',t('t3'),t('t4'),9*J,8*J,10),cap('t4',t('t4'),[t('t4')[0]-8,t('t4')[1]+24,t('t4')[2]],8*J,3*J,8)];
    for(const s of [1,-1]){
      const n=s>0?'R':'L',X=w*.56+2;
      v.push(cap('l'+n,up(s*w*.5,hp-5),up(s*X,12),10.5*f*J,8*f*J,14),cap('l'+n,up(s*X,7.5,0),up(s*(X+1.5),7,9),8.6*f*J,8.8*f*J,8));
      for(const j of [-1,0,1])v.push(egg('l'+n,up(s*(X+2)+j*5.6*f,5.8,15.5*f),[4.1*f*J,5.6*J,6*J],3));
      v.push(cap('s'+n,up(s*a*.9,sh),up(s*(a+32),sh),8.6*r*J,7*r*J,14),cap('e'+n,up(s*(a+32),sh),up(s*(a+64),sh),7*r*J,6*r*J,8));
      if(!L.wear){v.push(spike('e'+n,s*(a+34)*J,(sh-4)*J,-6,s*9,-20,-12,11,6),spike('e'+n,s*(a+44)*J,(sh-4)*J,-6,s*12,-16,-9,9,6));
        for(const q of [.2,.4,.58])v.push(spike(q<.5?'hip':'waist',s*w*.98*J,(bot+TH*q)*J,0,s*15,-13,-3,12,7));}
    }
    for(const [x,y,b,c] of [[-3,8,-17,18],[-7,2,-18,10],[2,14,-2,24]])v.push(spike('t4',t('t4')[0]+x*J,t('t4')[1]+y*J,t('t4')[2],b,c,0,11,6));
    const move=[-38,(H+5)*J-205,0],spin=p=>[-p[2],p[1]+move[1],p[0]+move[0]],aim=p=>[-p[2],p[1],p[0]];
    for(const h of headVolumes({})){const q={...h};for(const k of ['a','b','c'])if(q[k])q[k]=spin(q[k]);if(q.r)q.r=[q.r[2],q.r[1],q.r[0]];if(q.flat)q.flat=[aim(q.flat[0]),q.flat[1]];v.push(q);}
    return v;
  }
  function tallPaint(L,D){
    const {H,hp,w,sh,a,TH}=D,oy=(H+5)*J-205,bot=hp-13;
    return (x,y,z,n,b)=>{
      if(b==='head'||b[0]==='e'&&b[1]==='a')return headPaint(z+38,y-oy,-x,[n[2],n[1],-n[0]],{mark:L.mark},b);
      const m=Math.abs(x)/J,Y=y/J,trunk=b==='hip'||b==='waist'||b==='chest'||b==='neck',arm=b[0]==='s'||b[0]==='e',leg=b[0]==='l',tail=b[0]==='t';
      let pale=-99,stripe=-99,vest=-99;
      if(tail)stripe=L.mark?99:Math.max(...[[-14],[-27]].map(([X])=>6-Math.abs(x-X*J)))-1;
      else if(trunk){
        if(z>0)pale=Math.max(ball([x,y,0],up(w*.12,bot+TH*.42),[w*.66*J,TH*.42*J,60]),ball([x,y,0],up(w*.1,H-6),[w*.6*J,TH*.26*J,60]));
        if(L.mark==='cap')stripe=Math.max(ball([x,y,z],up(-w*.95,bot+TH*.42),[w*.5*J,TH*.24*J,60]),ball([x,y,z],up(w*.98,bot+TH*.3),[w*.42*J,TH*.2*J,60]),z<-4?-z*.6:-99);
        else if(!L.mark)stripe=Math.max(...[.24,.43,.62].map(q=>seg([m*J,y,Math.abs(z)],[w*1.12*J,(bot+TH*q+2)*J,0],[w*.55*J,(bot+TH*q-3)*J,w*.7*J],8)));
        if(L.mark==='cap'&&stripe>-3)pale=-99;
      }else if(arm){
        if(L.mark==='points')stripe=(m-a-34)*J*.8;
        else{pale=(m-a-46)*J*.8;if(!L.mark)stripe=Math.max(...[a+20,a+34].map(X=>6-Math.abs(m-X)*J-(y<sh*J?0:2)));}
      }else if(leg){
        if(L.mark==='points')stripe=(17-Y)*J;else{pale=(9-Y)*J;if(!L.mark)stripe=6-Math.abs(Y-18+(m-w*.5)*.2)*J;}
      }
      if(L.wear&&!tail){
        const ankle=(Y-13)*J;
        if(L.wear==='track')vest=arm?(a+55-m)*J:leg?ankle:(H-3-Y)*J;
        else vest=arm?-99:leg?ankle:Math.max((H-TH*.47-Y)*J,z>0?Math.min(H-TH*.2-Y,w*.6-m)*J:-99);
        if(b==='neck'&&L.wear==='overalls')vest=-99;
      }
      return {pale,stripe,vest};
    };
  }
  // A soft paw: the back of the hand on one side, pads on the other.
  function pawModel(L){
    const b=new Batch(),z=L.arm,v=[cap('',[-4*J,0,0],[7*J,0,0],7.2*J,9.8*J,8,{flat:[[0,0,1],1.25]})],toes=[[13,-7.4],[17,-2.6],[17,2.6],[13,7.4]];
    for(const [x,y] of toes)v.push(egg('',[x*J,y*J,0],[5.6*J,3.9*J,5.2*J],3.2));
    const pink=L.mark==='points'?'#4f362b':'#f58ea0';
    b.add(K.carve(v,2.6),L.mark==='points'?L.b2:L.l);
    b.add(new T.SphereGeometry(1,14,10),pink,{at:[6*J,0,7*J],size:[4.8*J,5.4*J,2.4*J],plain:true});
    for(const [x,y] of toes)b.add(new T.SphereGeometry(1,10,8),pink,{at:[(x+.4)*J,y*J,4.3*J],size:[2.9*J,2.3*J,1.7*J],plain:true});
    const g=new T.Group();g.add(b.build());g.scale.set(z,z,z);return g;
  }
  function trinkets(M,L,D){
    const {H,w,TH}=D,front=(x,y)=>{const u=clamp((H-y)/TH,0,1);return (.62+.3*u)*w*Math.sqrt(Math.max(.05,1-(x/w/1.02)**2))+1.5;},b=new Batch(),N=[0,(H-22)*J,0];
    const P=(x,y,o=0)=>[x*J,y*J-N[1],(front(x,y)+o)*J];
    if(L.chain){
      const n=17;for(let i=0;i<n;i++){const u=i/(n-1)*2-1,x=u*w*.8,y=H-4-(1-u*u)*27;b.add(new T.TorusGeometry(4.6*J,1.7*J,7,14),'#ffc830',{at:P(x,y,2),turn:[i%2?1.1:.1,u*.8,Math.atan2(-2*u*27,w*.8)]});}
      const y=H-41;b.add(new T.CylinderGeometry(9*J,9*J,3.4*J,24),'#ffc830',{at:P(0,y,4),turn:[Math.PI/2,0,0]});b.add(new T.SphereGeometry(1,12,8),'#b97a10',{at:P(0,y-2,6.4),size:[3*J,2.4*J,1.2*J],plain:true});
      for(const x of [-4,-1.4,1.4,4])b.add(new T.SphereGeometry(1.3*J,8,6),'#b97a10',{at:P(x,y+2.6-Math.abs(x)*.4,6.4),plain:true});
    }
    if(L.collar){const f=[];for(let i=0;i<18;i++){const a=i/18*6.283,X=Math.cos(a)*w*.8,Z=Math.sin(a)*w*.72;f.push(egg('',[X*J,(H-3)*J-N[1],Z*J],[10*J,8*J,10*J],7),spike('',X*J*1.25,(H-7)*J-N[1],Z*J*1.25,Math.cos(a)*17,-22,Math.sin(a)*17,11,5));}b.add(K.carve(f,3.6),'#c5cadb');}
    if(L.scarf){
      const ring=new T.TorusGeometry(w*.74*J,6.6*J,10,34);b.add(ring,L.scarf,{at:[0,(H-5)*J-N[1],2*J],turn:[Math.PI/2+.12,0,0],size:[1,.92,1.1]});
      b.add(new T.BoxGeometry(13*J,35*J,4*J),L.scarf,{at:P(w*.32,H-34,5),turn:[-.1,.2,.08]});for(let i=0;i<4;i++)b.add(new T.BoxGeometry(1.6*J,7*J,2*J),'#ffd9c0',{at:P(w*.32-4.6+i*3.2,H-54,6)});
    }
    if(L.wear==='overalls')for(const s of [-1,1]){
      b.add(tube([.02,.1,.2,.28].map(u=>P(s*w*.5,H-TH*u,1)),2.6*J,12),L.c3);b.add(new T.CylinderGeometry(3.8*J,3.8*J,2*J,16),'#ffd23f',{at:P(s*w*.5,H-TH*.29,3),turn:[Math.PI/2,0,0]});
      if(s>0){b.add(new T.BoxGeometry(w*.66*J,TH*.17*J,2*J),L.c2,{at:P(0,H-TH*.42,2),turn:[-.12,0,0]});}
    }
    if(b.p.length)M.bone.chest.add(b.build());
  }
  function* tallSteps(name){
    if(tallCache[name])return tallCache[name];
    const L=lookOf(name),D=tallRig(L),oy=(D.H+5)*J-205;
    const M=yield* K.characterSteps(D.rig,tallVolumes(L,D),furOf(L),{face:[FACE[0]+oy,FACE[1]],paint:tallPaint(L,D)});
    M.look=L;M.dim=D;M.id=name;
    const h=new T.Group();h.rotation.y=-Math.PI/2;h.add(onHead(whiskers(L)));dressHead(h,L);M.bone.head.add(h);yield;
    trinkets(M,L,D);yield;
    if(L.wear){M.uniforms.vest.value=1;M.uniforms.cap1.value=K.rgb(L.c1);M.uniforms.cap2.value=K.rgb('#f3f5ff');M.uniforms.vestKind.value=[L.wear==='track'?3:2,D.sh*J];}
    M.hands={};for(const n of ['L','R'])M.bone['w'+n].add(M.hands[n]=pawModel(L));
    return tallCache[name]=M;
  }
  const tall=name=>tallCache[name]||K.finish(tallSteps(name));
  // The scuba routine from guubaPuppet(): one paw pinches the nose, the other shoots out and snaps back with its pads to the camera.
  function scuba(t,half=.27){
    const b=t/(half*2),fr=((b%1)+1)%1,bar=Math.floor(b/8),in8=b-bar*8,side=bar%2?-1:1,hop=clamp01((in8-7.4)/.6),arc=Math.sin(hop*Math.PI),sw=hop>.5?-side:side;
    const wave=(q,l)=>Math.sin((b-l)*Math.PI*q),bounce=1-Math.abs(Math.sin(b*Math.PI)),dn=bounce*bounce,nod=dn*3.5;
    const hip=wave(1,0)*5,ch=-wave(1,.08)*4.5+wave(.25,0)*5,hd=-wave(1,.2)*8+wave(.25,.1)*6,roll=-wave(1,.24)*.13+wave(.5,.3)*.05,hx=ch+hd*.75,hy=-79+nod;
    const out=fr<.5?snap(fr/.17):1-snap((fr-.5)/.17),jig=Math.sin(t*44)*1.1,lift=(a,q)=>[lerp(a[0],q*46,arc),lerp(a[1],-120,arc)];
    const p={hip,ch,hx,hr:roll,nod,arc,dn,mouth:'flat',lid:(b%5.5)>5.32?1:.12,brow:0,look:-sw*.25+wave(.5,0)*.12,step:{}};
    for(const q of [-1,1])p.step[q]=arc>0?arc*5:Math.max(0,wave(1,q>0?.5:-.5))*5.5;
    {const q=-sw,F=[q*(q>0?46:37)+hd*.5,hy-1+jig],O=[q*66+hd*.4,hy-15+Math.sin(fr*Math.PI*8)*3.5],W=lift([lerp(F[0],O[0],out),lerp(F[1],O[1],out)-Math.sin(clamp01(out)*Math.PI)*6],q);
      p[q]={W,E:[q*lerp(40,42,out)+ch,-60-out*6+nod],a:out>.5?(q<0?Math.PI+.05:-.05)+Math.sin(fr*Math.PI*8)*.16:-Math.PI/2,z:lerp(1.32,1.06,clamp01(out)),front:out<=.5};}
    {const q=sw,W=lift([hx+q*11,hy-9+Math.sin(b*Math.PI*4)*.9],q);p[q]={W,E:[q*44+ch,-68-dn*5],a:q>0?Math.PI+.35:-.35,z:1};}
    return p;
  }
  function drawTall(c,name,x,y,s,o={}){
    const M=tall(name),B=M.bone,L=M.look,D=M.dim,{H,w}=D,T_=o.t||0,d=o.pose||{},R=(n,X,Y,Z)=>B[n].rotation.set(X,Y,Z);let p;
    if(d.dance){p=scuba(d.T??T_,d.half);if(d.mouth)p.mouth=d.mouth;const lift=H-80;for(const q of [-1,1]){p[q].W[1]-=lift;p[q].E[1]-=lift;}}
    else{
      const q={...REST,...d},dy=(L.top+108)*.9;p={...q,hip:q.sway*.4,ch:q.sway,hx:q.sway*1.2+q.hx,nod:q.hy,arc:0,dn:0,step:{[-1]:Math.max(0,q.ll)*9,1:Math.max(0,q.lr)*9},lid:(T_%4.3)<.13?1:q.lid};
      for(const [k,X] of [[-1,'l'],[1,'r']]){
        const near=Math.abs(q[X+'x'])<34;let hx=q[X+'x']+q.sway,hy=q[X+'y']+dy;if(near)hx+=25*clamp01((-q[X+'y']-72)/24);hx+=k*(w-24)*(near?0:.6);
        const ex=q[X+'ex']+q.sway+k*(w-24)*.6,ey=q[X+'ey']+dy;p[k]={W:[hx,hy],E:[ex,ey],a:Math.atan2(hy-ey,hx-ex),z:1};
      }
    }
    const br=Math.sin(T_*3)*.6;
    M.root.position.set(0,p.arc*20*J,0);M.root.rotation.y=.16;M.root.scale.set(1+p.dn*.045-p.arc*.04,1-p.dn*.055+p.arc*.06,1+p.dn*.045);
    B.hip.position.set(p.hip*J,B.hip.home[1],0);B.waist.position.set((p.ch-p.hip)*.4*J,B.waist.home[1],0);B.chest.position.set((p.ch-p.hip)*.6*J,B.chest.home[1]+br*.5*J,0);B.chest.scale.set(1+br*.012,1,1+br*.02);
    R('waist',0,0,-p.hr*.15);R('chest',0,0,-p.hr*.15);R('neck',0,0,-p.hr*.2);
    B.head.position.set((p.hx-p.ch)*J*.8,B.head.home[1]-p.nod*J*.9,0);const z=L.hs*.96;B.head.scale.set(z*(L.hw||1),z,z);R('head',.04+p.nod*.008,.26+(p.look||0)*.14,-p.hr*.6);
    const ear=Math.sin(T_*3.1)**24*.25;R('earR',ear,0,-ear);R('earL',ear*.6,0,ear);for(const n of ['earR','earL'])B[n].scale.set(.94,.82,.94);
    ['t1','t2','t3','t4'].forEach((n,i)=>R(n,0,0,Math.sin(T_*2.4-i*.7)*.1));
    for(const [n,q] of [['L',-1],['R',1]]){B['l'+n].position.y=B['l'+n].home[1]+p.step[q]*J;R('l'+n,-p.step[q]*.03-(d.dance?.35:0),0,d.dance?q*.45:0);if(d.dance)B['l'+n].position.y+=2*J;}
    M.group.rotation.set(0,0,0);M.group.updateMatrixWorld(true);
    const chestInv=B.chest.matrixWorld.clone().premultiply(M.root.matrixWorld.clone().invert()).invert();
    for(const [n,q] of [['L',-1],['R',1]]){
      const {W,E,a,z:size,front}=p[q],mid=1-clamp01((Math.abs(W[0]-p.ch)-w)/26),face=clamp01((-W[1]-(H-16))/10)*(1-clamp01((Math.abs(W[0]-p.hx)-34)/14));
      const S0=[(q*D.a+p.ch)*J,(D.sh+br*.4)*J,0],zW=(8+mid*w*.85+face*Math.max(0,50-w*.6))*J,E0=[E[0]*J,-E[1]*J,(3+mid*w*.45+face*14)*J],W0=[W[0]*J,-W[1]*J,zW];
      const e=limb3(B['s'+n],chestInv,S0,E0,q*32*J),f=limb3(B['e'+n],e,E0,W0,q*32*J),k=size*(d.dance?1.12:1),ca=Math.cos(-a)*k,sa=Math.sin(-a)*k,pads=front?1:-1,m=B['w'+n];
      m.matrixAutoUpdate=false;m.matrix.set(ca,-sa*pads,0,W0[0],sa,ca*pads,0,W0[1],0,0,k*pads,W0[2],0,0,0,1);m.matrix.premultiply(f);
    }
    M.uniforms.face.value=faceTexture(name,L,{lid:clamp01(p.lid),brow:p.brow,look:p.look,mouth:p.mouth});
    M.group.rotation.set(0,0,-(o.tilt||0));M.pose();
    if(!o.noShadow)shadow(c,x,y,(w+18-p.arc*10)*s,10*s);
    composite(c,M,x,y,s/J,{l:-300,r:300,t:(H+130)*J,b:70},.16,4.4,o.flip,(o.sq||0)+(d.dance?0:d.sq||0));
  }
  // Turns and stretches a bone that lies along x at rest so it spans two points. Returns the inverse, for its child.
  function limb3(bone,parentInv,A,C,l){
    const v=C.map((q,i)=>q-A[i]),n=Math.hypot(...v)||1,sg=Math.sign(l),a=v.map(q=>q*sg/n),X=v.map(q=>q/l),zz=Math.abs(a[2])>.95?[0,1,0]:[0,0,1];
    const cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],y=cr(zz,a),yl=Math.hypot(...y)||1,Y=y.map(q=>q/yl),Z=cr(a,Y),m=bone.matrix;
    m.set(X[0],Y[0],Z[0],A[0],X[1],Y[1],Z[1],A[1],X[2],Y[2],Z[2],A[2],0,0,0,1);const world=m.clone();m.premultiply(parentInv);bone.matrixAutoUpdate=false;return world.invert();
  }

  // ---------- washing: the same timing as drawWash(), with a real paw going up to the tongue and over the ear ----------
  function drawWashing(c,x,y,s,q){
    const upk=soft(q/.35)*(1-soft((q-3)/.35)),licking=q>.4&&q<2.05,wiping=clamp01((q-2.05)/.18)*(1-clamp01((q-2.95)/.15));
    const st=licking?(Math.sin((q-.4)/.33*Math.PI*2-Math.PI/2)+1)/2:0,wp=(1-Math.cos((q-2.05)/.45*Math.PI*2))/2*wiping;
    const F=ACTS.sit.fR,lick=[76,176+st*16,1.7,66],wipe=[70,216+wp*62,2.0,72],mix=(a,b,k)=>a.map((v,i)=>lerp(v,b[i],k)),arm=mix(F,mix(lick,wipe,wiping),upk);
    drawQuad(c,'hero',x,y,s,{t:q,noShadow:true,arm,nod:upk*(licking?-.16+st*.1:-.1*wp),roll:upk*(wiping*(.1+wp*.16)),mood:{lid:upk>.5?1:.1,brow:0,look:0,mouth:licking?'lick':'smile',tongue:lerp(16,32,st)}},'sit');
    // bubbles and sparkles, as before
    const b=clamp01(q*2)*clamp01((WASH-q)*2.5);c.save();
    for(let i=0;i<7;i++){const u=(q*.75+i*.37)%1,X=x+(Math.sin(i*2.4)*78+12)*s,Y=y+(-60-u*120)*s;c.globalAlpha=b*(1-u)*.95;c.beginPath();c.arc(X,Y,(4+(i%3)*2.5)*s*1.3,0,7);c.fillStyle='#bfe6ff';c.fill();c.strokeStyle='#fff';c.lineWidth=2;c.stroke();}
    if(q>2.7)for(let i=0;i<4;i++){const a=i*1.6+q*2;c.globalAlpha=clamp01((q-2.7)*4)*clamp01((WASH-q)*4);text(c,'✨',x+Math.cos(a)*74*s,y-(120+Math.sin(a)*52)*s,24,'#fff',null);}
    c.restore();
  }

  // ---------- into the game ----------
  // Every call keeps its original meaning. The painted version draws until a model is ready, and again if anything goes wrong.
  const painted={drawCat,drawCat4,drawWash},ready={};let broken=false;
  // Sculpt in the gaps between frames once the art has loaded, a few milliseconds at a time, so play never stops for it.
  const plans={},jobs=[];
  const plan=(id,steps)=>{plans[id]=steps;};
  for(const n in LOOK)plan('q:'+n,()=>quadSteps(n));
  for(const n in LOOK)if(n!=='hero')plan('u:'+n,()=>n==='har'?harSteps():tallSteps(n));
  const want=(id,first)=>{
    if(ready[id]||!plans[id])return;
    const i=jobs.findIndex(j=>j[0]===id);
    if(i<0)jobs[first?'unshift':'push']([id,plans[id]()]);else if(first&&i)jobs.unshift(...jobs.splice(i,1));
  };
  ['q:hero','u:har','q:har','q:guuba','u:guuba'].forEach(id=>want(id));
  let seen=0; // when something on screen is still waiting for its model, work a little faster
  (function build(){
    if(!heroReady)return setTimeout(build,200);
    if(jobs.length){
      const [id,steps]=jobs[0],until=performance.now()+(performance.now()-seen<200?9:5);
      try{while(performance.now()<until)if(steps.next().done){ready[id]=true;jobs.splice(jobs.findIndex(j=>j[0]===id),1);break;}}
      catch(e){console.warn('Keeping the painted '+id,e);delete plans[id];jobs.splice(jobs.findIndex(j=>j[0]===id),1);}
    }
    setTimeout(build,jobs.length?8:120);
  })();
  const usable=(c,s)=>(c===cx||c.canvas.className==='cabinView')&&s>0&&!broken&&!K.gl.isContextLost();
  const use=(id,c,s)=>{if(!usable(c,s))return false;if(ready[id])return true;seen=performance.now();want(id,true);return false;};
  const attempt=(model,fallback)=>{
    try{model();}catch(e){broken=true;console.warn('Using painted characters because a 3D model failed',e);fallback();}
  };
  drawCat=(c,name,x,y,s,o={})=>{
    const back=()=>painted.drawCat(c,name,x,y,s,o);
    if(o.portrait||o.boss||!LOOK[name])return back();
    const four=name==='hero'||o.act&&!o.pose?.dance;
    if(!use((four?'q:':'u:')+name,c,s))return back();
    attempt(()=>four?drawQuad(c,name,x,y,s,o):name==='har'&&o.pose?.dance!=='guuba'?drawHar(c,x,y,s,o):drawTall(c,name,x,y,s,o),back);
  };
  drawCat4=(c,name,x,y,s,o={})=>!o.portrait&&LOOK[name]&&use('q:'+name,c,s)?
    attempt(()=>drawQuad(c,name,x,y,s,o,o.act&&ACTS[o.act]?o.act:'walk'),()=>painted.drawCat4(c,name,x,y,s,o)):painted.drawCat4(c,name,x,y,s,o);
  drawWash=(c,x,y,s,q)=>use('q:hero',c,s)?attempt(()=>drawWashing(c,x,y,s,q),()=>painted.drawWash(c,x,y,s,q)):painted.drawWash(c,x,y,s,q);

  return {drawQuad,drawHar,drawTall,drawWashing,quad,tall,harUpright,composite,shadow,limb3,Batch,plan,want,use,attempt,ready,painted,jobs};
})();
