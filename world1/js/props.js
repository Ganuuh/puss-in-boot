// Trees, bushes, lamps and everything else that stands in the street, modelled at the size and origin of the sprites in ink.js.
// spr() keeps handing out the painted sprite until the solid one is ready. Models are rendered once and their geometry is freed.
window.Props=(()=>{
  const F=window.Forms,K=window.Sculpt,W3=window.Town;
  if(!F||!W3)return null;
  const {T,cap,egg,spike,carve,Batch,slab,tube}=K,{puff,decal,trace,ball,cord,block,v,INKC,arc}=F,{still,mixed,LEAF,stitches}=W3;
  const SNOW='#f2f7ff',flat=z=>({z:()=>z}),drum=(r,h,n=20,r2=r)=>new T.CylinderGeometry(r2,r,h,n);
  const add=(b,d,col,depth,o={})=>{const q=puff(d,depth,o);b.add(q.g,col,o);return q;};
  function* sculpt(b,list,step,col,o){const d=yield* K.meshSteps(list,step),g=new K.Geometry();g.setAttribute('position',K.attr(d.pos,3));g.setAttribute('normal',K.attr(d.normal,3));g.setAttribute('shade',K.attr(d.shade,1));g.setIndex(d.index);b.add(g,col,o);}

  // ---------- trees ----------
  function trunk(b,x,y,h,w,bare){
    const q=add(b,`M${x-w*1.15} ${y} Q${x-w*.5} ${y-h*.2} ${x-w*.42} ${y-h} L${x+w*.42} ${y-h} Q${x+w*.45} ${y-h*.2} ${x+w*1.25} ${y} Q${x+w*.5} ${y-5} ${x+w*.2} ${y+3} Q${x-w*.3} ${y-6} ${x-w*1.15} ${y}Z`,bare?'#6a5468':'#8f5530',w*.8,{step:2.2});
    b.add(carve([cap('',v(x,y-h*.2),v(x+2,y-1,w*1.1),w*.42,2.4,5),cap('',v(x-w*.3,y-h*.16),v(x-w*1.05,y-1,w*.4),w*.3,2,5)],2),bare?'#6a5468':'#8f5530');
    if(!bare)for(let i=0;i<3;i++){const e=y-h*(.34+i*.17);cord(b,'#fff0cf',[[x-w*.46,e,w*.2],[x-w*.1,e-h*.025,w*.92],[x+w*.42,e-h*.06,w*.4]],3.6);}
  }
  // One clump: a rough ball that carries leaves pointing out and down, light on the left, dark below.
  function* clump(b,blobs,col,s){
    const R=seeded(s),dk=mixed(col,-.42),md=mixed(col,-.18),lt=mixed(col,.34),vol=[];
    blobs.forEach(([x,y,r],i)=>{
      const z=(i%2?1:-1)*r*.18+(i>2?10:0);vol.push(egg('',v(x,y,z),[r*.99,r*.94,r*.86],6));
      for(let k=0;k<r*.42;k++){const a=k/(r*.42)*6.283+R()*.3,e=(R()-.5)*1.3,c=Math.cos(e);vol.push(spike('',x+Math.cos(a)*r*.88*c,-y+Math.sin(a)*r*.84*c,z+Math.sin(e)*r*.8,(Math.cos(a)*.8-.25)*r*.42,(Math.sin(a)*.8-.42)*r*.42,Math.sin(e)*r*.3,r*.22,4));}
    });
    yield* sculpt(b,vol,3.4,md);
    for(let i=0;i<blobs.length;i++){
      const [x,y,r]=blobs[i],z=(i%2?1:-1)*r*.18+(i>2?10:0);
      for(let k=0;k<r*1.25;k++){
        const a=R()*6.283,e=Math.acos(R()*.92),X=Math.cos(a)*Math.sin(e),Y=Math.sin(a)*Math.sin(e),Z=Math.cos(e),q=X*-.55+Y*.75+Z*.2+(R()-.5)*.45;
        b.add(LEAF,q>.5?lt:q>-.02?col:q>-.45?md:dk,{at:v(x+X*r*1.02,y-Y*r*.97,z+Z*r*.92),turn:[-Y*.7,X*.7,(X>0?-.85:-2.3)+(R()-.5)*.9],size:[5.5+R()*3.4,2.7+R(),1.5],plain:Z>.45&&k%5>0});
      }
      yield;
    }
  }
  function* snowOnBlobs(b,blobs){const L=[];blobs.forEach(([x,y,r],i)=>{const covered=blobs.some(([a,c,q],j)=>j!==i&&dist(x,y-r*.8,a,c)<q*.82);if(covered)return;const z=(i%2?1:-1)*r*.18+(i>2?10:0);L.push(egg('',v(x-r*.04,y-r*.68,z+r*.05),[r*.74,r*.42,r*.72],7),egg('',v(x-r*.4,y-r*.55,z+r*.28),[r*.36,r*.3,r*.4],6),egg('',v(x+r*.42,y-r*.52,z+r*.2),[r*.34,r*.26,r*.4],6));for(const [a,l] of [[-.42,.3],[-.05,.24],[.36,.34]])L.push(cap('',v(x+a*r*1.2,y-r*.62,z+r*.62),v(x+a*r*1.3,y-r*(.6-l),z+r*.84),r*.13,1.6,6));});if(L.length)yield* sculpt(b,L,2.6,SNOW);}
  const BLOBS=[[[48,82,32],[140,78,34],[95,42,38],[74,98,32],[116,100,31],[96,72,38]],[[52,92,33],[138,96,33],[66,56,34],[122,52,36],[95,80,40]]],LEAVES=['#6d9a96','#b592c0','#c58f66','','','#6fa5b8'];
  function* tree(b,k,n){
    const x=95,y=222,s=k*50+n*11+3,R=seeded(s);
    if(k===3){ // a fir: four skirts of needles
      trunk(b,x,y,60,15);
      for(let i=0;i<4;i++){
        const w=[78,64,48,30][i],t=[92,58,26,4][i],e=[178,138,96,58][i],N=40,M=7,P=[],ix=[],teeth=[];for(let j=0;j<N;j++)teeth.push(j%4===0?1.12+R()*.1:j%4===2?.9:1);
        for(let r=0;r<=M;r++)for(let j=0;j<N;j++){const u=r/M,a=j/N*6.283,q=w*Math.pow(u,1.35)*(1+(teeth[j]-1)*u*u),drop=u>.85?(teeth[j]-1)*62*(u-.85)/.15:0;P.push(x+Math.sin(a)*q,-(t+(e-t)*u+drop),Math.cos(a)*q*.78);}
        const c=P.length/3;P.push(x,-(e-16),0);for(let j=0;j<N;j++){const q=(j+1)%N;for(let r=0;r<M;r++){const a=r*N+j,d=r*N+q;ix.push(a,a+N,d+N,a,d+N,d);}ix.push(M*N+j,c,M*N+q);}
        const g=new K.Geometry();g.setAttribute('position',K.attr(P,3));g.setIndex(ix);g.computeVertexNormals();b.add(g,i%2?'#3c7a78':'#417f7a');
        for(let j=0;j<20;j++){const a=(R()-.5)*2.5,u=.35+R()*.6,q=w*Math.pow(u,1.35);b.add(LEAF,R()<.45?'#69a89a':'#2a5c60',{at:v(x+Math.sin(a)*q,t+(e-t)*u,Math.cos(a)*q*.8+1),turn:[.4,a,-1.57+Math.sin(a)*.5],size:[8,2,1],plain:true});}
        yield;const L=[];for(let j=0;j<5;j++){const a=(j-2)*.62+R()*.2,u=.52+R()*.26,q=w*Math.pow(u,1.35);L.push(egg('',v(x+Math.sin(a)*q,t+(e-t)*u-3,Math.cos(a)*q*.8),[w*.17+3,4.5,w*.14+3],6),cap('',v(x+Math.sin(a)*q,t+(e-t)*u-2,Math.cos(a)*q*.8),v(x+Math.sin(a)*q*1.3,t+(e-t)*(u+.17),Math.cos(a)*q*1.04),w*.09+2,1.6,5));}if(i===3)L.push(cap('',v(x,t+1,0),v(x,t+16,1),2,7.5,5));yield* sculpt(b,L,2.6,SNOW);
      }return;
    }
    if(k===4){ // bare, twisting branches
      const L=[],Q=seeded(s+n*77);const seg=(X,Y,Z,a,l,w,d)=>{const X2=X+Math.cos(a)*l,Y2=Y+Math.sin(a)*l,Z2=Z+(d<4?((L.length*37%11)/5-1)*l*.42:0);L.push([X,Y,Z,X2,Y2,Z2,w]);if(d>0){seg(X2,Y2,Z2,a-.35-Q()*.4,l*.72,w*.62,d-1);seg(X2,Y2,Z2,a+.3+Q()*.45,l*.7,w*.6,d-1);if(Q()<.4)seg((X+X2)/2,(Y+Y2)/2,(Z+Z2)/2,a+(Q()<.5?-1:1)*1.1,l*.5,w*.4,d-2);}};
      seg(x,y-50,0,-1.62,50,19,4);const thick=L.filter(q=>q[6]>4),thin=L.filter(q=>q[6]<=4);yield* sculpt(b,thick.map(q=>cap('',v(q[0],q[1],q[2]),v(q[3],q[4],q[5]),q[6]*.5,q[6]*.36,3)),2.2,'#6a5468');
      for(const q of thin)cord(b,'#6a5468',[[q[0],q[1],q[2]],[(q[0]+q[3])/2+1,(q[1]+q[4])/2,(q[2]+q[5])/2],[q[3],q[4],q[5]]],q[6]);
      trunk(b,x,y,62,17,1);yield;const S=[];for(const q of thick.slice(1))if(Math.abs(q[3]-q[0])>8)S.push(cap('',v(q[0],q[1]-q[6]*.45,q[2]),v(q[3],q[4]-q[6]*.35,q[5]),q[6]*.3+.8,q[6]*.24+.6,3));if(S.length)yield* sculpt(b,S,1.9,SNOW);return;
    }
    trunk(b,x,y,96,17);yield;
    if(k===5){ // a willow
      const B=[[60,70,36],[128,72,36],[95,50,44]],C=LEAVES[5];yield* clump(b,B,C,s);yield* snowOnBlobs(b,B);
      for(const layer of [0,1])for(let i=0;i<13;i++){const X=26+i*11.6+(layer?5:0),l=(62+R()*50)*(layer?.72:1),Y=74+Math.sin(i/12*3.14)*10-(layer?6:0),e=(R()-.5)*12,z=(layer?34:8)*Math.sin((i+.5)/13*3.14)+(i%2)*7;
        b.add(puff(`M${X-7} ${Y} Q${X-10} ${Y+l*.6} ${X+e} ${Y+l} Q${X+9} ${Y+l*.55} ${X+8} ${Y}Z`,3.6,{step:2.6}).g,i%3===1?mixed(C,-.26):i%3?C:mixed(C,.14),{at:[0,0,z],turn:[-.06,0,0]});cord(b,mixed(C,.36),[[X-2,Y+5,z+4],[X-2,Y+l*.35,z+5],[X+e*.6,Y+l*.7,z+4]],1.6,{plain:true});if(i%5===4)yield;}
      return;
    }
    const B=BLOBS[n],C=LEAVES[k];yield* clump(b,B,C,s);yield* snowOnBlobs(b,B);
    if(k)for(let i=0;i<9;i++){const q=B[i%B.length],a=R()*6.283,e=.2+R()*.7,X=q[0]+Math.cos(a)*q[2]*.86*Math.sin(e),Y=q[1]+Math.sin(a)*q[2]*.8*Math.sin(e),z=((i%B.length)%2?1:-1)*q[2]*.18+(i%B.length>2?10:0)+q[2]*.88*Math.cos(e)+2;if(k===1){for(let j=0;j<5;j++)ball(b,'#fff0f4',X+Math.cos(j*1.257)*4,Y+Math.sin(j*1.257)*4,z,3.3,3.3,1.6,{plain:true});ball(b,'#ffb638',X,Y,z+1.6,2.2,2.2,1.6,{plain:true});}else b.add(LEAF,'#ffd257',{at:v(X,Y,z),turn:[0,0,-.7],size:[7.4,3.2,1.6]});}
  }

  // ---------- low things ----------
  function* deco(b,k,n){
    const R=seeded(k*31+n*7+1);
    if(k===0){const C=['#a79a72','#b9ad8c'][n%2];for(let i=0;i<11;i++){const a=(i-5)*.17+(R()-.5)*.1,l=20+((i*7+n*5)%11)*1.6,X=34+(i-5)*3,z=(i%3-1)*6,dx=Math.sin(a)*l,y=52+(i%3-1)*2;const g=new T.CylinderGeometry(.15,2.5,l*1.1,7,3);{const P=g.attributes.position;for(let j=0;j<P.count;j++){const u=P.getY(j)/l/1.1+.5;P.setX(j,P.getX(j)+dx*u*u);P.setZ(j,P.getZ(j)*.6);}}b.add(g,i%3?C:mixed(C,.4),{at:v(X,y-l*.5,z),turn:[(i%3-1)*.2,0,0]});}b.add(carve([egg('',v(34,54,2),[14,3,8],4)],1.6),SNOW);return;}
    if(k===1){const B=[[30,46,19],[72,46,20],[51,36,24]],C=['#6c938f','#7f9d9a','#5f8b90'][n%3];yield* clump(b,B,C,n*9+2);yield* snowOnBlobs(b,B);if(n!==1)for(let i=0;i<8;i++){const q=B[i%3],a=R()*6.283,e=.25+R()*.6;ball(b,n?'#ff5f6e':'#ffe27a',q[0]+Math.cos(a)*q[2]*.95*Math.sin(e),q[1]+Math.sin(a)*q[2]*.9*Math.sin(e),(i%3===1?1:-1)*q[2]*.18+q[2]*Math.cos(e),3.8,3.8,3.8);}return;}
    if(k===2){const c=n%2?'#a59aa8':'#b3a08c';for(const [x,w,h,z] of [[34,46,30,0],[66,28,18,9]]){b.add(carve([egg('',v(x-w*.08,56-h*.38,z),[w*.46,h*.52,w*.36],7),egg('',v(x+w*.2,56-h*.24,z+5),[w*.32,h*.36,w*.28],5),egg('',v(x,57,z),[w*.8,2.5,w*.7],2,{cut:true})],1.8),c);b.add(carve([egg('',v(x-w*.1,56-h*.9,z),[w*.32,4,w*.26],5),cap('',v(x+w*.1,56-h*.84,z+w*.2),v(x+w*.14,56-h*.56,z+w*.33),3.4,1.2,4),cap('',v(x-w*.2,56-h*.84,z+w*.2),v(x-w*.22,56-h*.64,z+w*.32),3,1.2,4)],1.5),SNOW);}return;}
    if(k===3){for(const [x,s,c,z] of [[34,1,'#e2483d',0],[60,.68,'#e8963a',8]]){b.add(drum(7.4*s,25*s,16,5*s),'#fff0d4',{at:v(x+1*s,56-12*s,z)});const cp=carve([egg('',[0,0,0],[24,27,22],3),egg('',[0,-24,0],[40,24,40],4,{cut:true})],2);b.add(cp,c,{at:v(x,56-21*s,z),size:s});b.add(drum(20*s,2,22),'#ffe0c0',{at:v(x,56-20.5*s,z)});
        for(const [a,e,r] of [[-9,-37,4.8],[7,-42,4],[8,-29,4.6],[-1,-28,3],[17,-31,3]]){const X=a/24,Y=(-e-21)/27,Z=Math.sqrt(Math.max(.05,1-X*X-Y*Y));b.add(new T.SphereGeometry(1,12,8),'#fff6e4',{at:v(x+a*s,56+e*s,z+Z*22*s),size:[r*s,r*s*.9,2*s],turn:[-Y*.9,X*.9,0],plain:true});}
        b.add(carve([egg('',v(x-2*s,56-47*s,z),[14*s,4*s,12*s],4)],1.5),SNOW);}return;}
    const C=['#ff6f8e','#ffd23f','#a98cff','#ffffff'][n%4];for(const [x,h,z] of [[24,26,0],[38,36,-4],[52,23,5]]){const X=x+(x-38)*.3;cord(b,'#4a8a38',[[x,57,z],[(x+X)/2,56-h*.5,z],[X,55-h,z]],2.8);b.add(LEAF,'#5a9a3a',{at:v(x+5,56-h*.35,z),turn:[0,0,.6],size:[6,2.4,1.4]});for(let i=0;i<5;i++)ball(b,C,X+Math.cos(i*1.257)*5,54-h+Math.sin(i*1.257)*5,z+1,4.4,4.4,2.4);ball(b,'#e8862a',X,54-h,z+3.4,3,3,2.4);}
  }
  const wood=(b,x,y,z,w,h,d,col)=>block(b,col,x+w/2,y+h/2,z,w,h,d);
  const make={
    lamp:[64,210,.12,0,function*(b){ // a violet crook with a drop of snow
      b.add(tube([[42,-212,0],[43.4,-150,0],[44,-90,0],[45,-56,0],[52,-34,0],[62,-25.5,0],[72,-24,0]],4.6,40),'#5b4a7a');b.add(tube([[40,-200,3.4],[41,-130,3.8],[41.6,-70,3.8]],1.1,20),'#a58fd0',{plain:true});b.add(new T.CylinderGeometry(8,17,22,20),'#5b4a7a',{at:v(45,203,0)});for(const [y,r] of [[193,10],[212,19]])b.add(new T.TorusGeometry(r-1,2.6,8,24),'#6d5a90',{at:v(45,y,0),turn:[Math.PI/2,0,0]});
      for(const q of [92,122,152])b.add(new T.TorusGeometry(5,1.7,7,16),'#7a68a4',{at:v(44,q,0),turn:[Math.PI/2+.2,0,0]});ball(b,GOLD,73,24,0,5,5,5);b.add(new T.TorusGeometry(8,2,7,18,4.4),'#5b4a7a',{at:v(54,44,0)});
      b.add(carve([cap('',v(48,37,0),v(61,19,0),3.4,4.2,4),cap('',v(61,19,0),v(71,18,0),4.2,3,4),egg('',v(45,190,0),[12,3,11],3)],1.5),SNOW);}],
    lantern:[25,30,.1,0,function*(b){
      cord(b,INKC,[[25,0,0],[25,9,0]],2.6);b.add(new T.CylinderGeometry(13,16,28,6),'#ffcf4a',{at:v(25,34,0),glow:true});ball(b,'#fff6c8',24,37,12.4,6,9,3,{plain:true,glow:true});for(let i=0;i<6;i++){const a=i/6*6.283+.5236;cord(b,'#5b4a7a',[[25+Math.sin(a)*13,20,Math.cos(a)*13],[25+Math.sin(a)*16,48,Math.cos(a)*16]],2.6);}
      b.add(new T.CylinderGeometry(3,20,14,6),'#5b4a7a',{at:v(25,15,0)});b.add(drum(18,6,6),'#5b4a7a',{at:v(25,50,0)});ball(b,'#5b4a7a',25,55,0,3.6);b.add(carve([egg('',v(24,10,0),[11,3.4,10],3),cap('',v(20,11,9),v(18,18,13),2.6,1,3)],1.2),SNOW);}],
    pole:[15,96,.12,0,function*(b){b.add(drum(6,90,14,4.4),'#9a6236',{at:v(15.5,51,0)});for(const y of [20,60])b.add(new T.TorusGeometry(5.4,1.3,6,16),'#6b3a1c',{at:v(15.5,y,0),turn:[Math.PI/2,0,0]});b.add(carve([egg('',v(15.5,5,0),[7,3.6,7],3)],1.3),SNOW);}],
    fount:[95,172,.27,-.1,function*(b){
      b.add(new T.CylinderGeometry(83,78,34,40),'#b0a2a6',{at:v(95,162,0),size:[1,1,.5]});for(let i=0;i<13;i++){const a=(i-6)*.24;b.add(new T.BoxGeometry(17,13,5),['#bdb0b4','#a5979c','#b3a5a9'][i%3],{at:v(95+Math.sin(a)*81,156+(i%2)*14,Math.cos(a)*41),turn:[0,a*.75,0]});}
      b.add(new T.TorusGeometry(77,7,10,48),'#c4b6ba',{at:v(95,145,0),turn:[Math.PI/2,0,0],size:[1,.5,1]});b.add(drum(72,3,40),'#48b9cc',{at:v(95,146,0),size:[1,1,.48],plain:true});for(const [x,r,z] of [[66,17,14],[120,20,10],[92,14,24]])b.add(new T.TorusGeometry(r,1.4,6,30),'#bff4f0',{at:v(x,144,z),turn:[Math.PI/2,0,0],size:[1,.42,1],plain:true});yield;
      const g=new Batch(),q=puff('M14 20 L82 12 L84 112 Q126 118 130 160 L130 184 L6 184 Q0 140 16 110Z',32,{round:.36});b.add(q.g,'#b8aab0',{at:v(56,2,0),size:.62});const f={z:(x,y)=>q.z((x-56)/.62,(y-2)/.62)*.62};stitches({b},f,'M69 27 L105 22','#6a5a66',3);for(let i=0;i<3;i++)trace(b,f,[[92,34+i*9],[106,38+i*9]],'#8f8088',3,.6);
      for(const [a,c] of [[-1,0],[1,.4]])b.add(tube([[86+a*4,-12,0],[86+a*22,-2,6],[86+a*38,-40-c*10,12],[86+a*44,-110,16],[86+a*46,-143,18]],2.6,24),'#a8ecf2',{plain:true});b.add(tube([[86,-10,6],[88,4,20],[90,-50,34],[90,-142,38]],3,24),'#c9f6f6',{plain:true});for(const [x,z] of [[41,18],[131,18],[90,38]])b.add(new T.TorusGeometry(7,1.6,6,18),'#ffffff',{at:v(x,143,z),turn:[Math.PI/2,0,0],size:[1,.5,1],plain:true});
      yield;b.add(carve([egg('',v(88,11,-3),[20,4,11],4),egg('',v(28,142,8),[17,4,8],4),egg('',v(150,141,-6),[20,4,8],4),egg('',v(112,75,2),[11,3.4,12],4)],1.8),SNOW);}],
    barrel:[32,54,.27,0,function*(b){
      for(let i=0;i<14;i++){const a=i/14*6.283;b.add(carveStave(),i%2?'#94552a':'#a5642f',{at:v(32+Math.sin(a)*19,32,Math.cos(a)*17),turn:[0,a,0]});}
      b.add(drum(17,44,18),'#54281a',{at:v(32,32,0)});for(const y of [17,46])b.add(new T.TorusGeometry(21.6,2.7,8,28),'#6d6f86',{at:v(32,y,0),turn:[Math.PI/2,0,0],size:[1,.92,1]});b.add(drum(18,3,22),'#3a1a10',{at:v(32,9,0),plain:true});for(let i=0;i<7;i++)ball(b,['#ff8a2e','#ffc93c','#5a2f22'][i%3],32+Math.sin(i*2.4)*11,8,Math.cos(i*2.4)*9,5,4,5,{glow:i%3<2,plain:true});}],
    bus:[36,134,.12,-.24,function*(b){
      b.add(drum(6,96,14,5),'#9a6236',{at:v(36.5,86,0)});for(const y of [66,72,78])b.add(new T.TorusGeometry(6.4,1.6,7,16),'#fff0cf',{at:v(36.5,y,0),turn:[Math.PI/2,0,.1]});
      const c=el0(62*6,43*6),g=c.getContext('2d');g.scale(6,6);g.translate(29,23);cel(g,sub('M-34 -26 L36 -26 L36 24 L-34 24Z'),'#3f7fd0',-29,-23,62,43,{marks:4,a:0,shine:0,lw:0});text(g,'🪢',-3,0,25,'#fff',null);const q=new Batch().add(slab([[-28,-19],[24,-20],[33,2],[22,23],[-29,20]],7),'#2f62a8').build({map:new T.CanvasTexture(c)});q.position.set(36,-32,8);q.rotation.z=.05;b.extra=[q];
      b.add(carve([egg('',v(30,10,7),[17,3.6,6],4),egg('',v(48,9,7),[11,3,5],4),cap('',v(22,11,11),v(21,19,13),2.8,1,3),egg('',v(36,133,3),[16,4,10],4)],1.5),SNOW);}],
    slip:[108,114,.24,-.16,function*(b){
      const q=add(b,'M18 112 Q6 74 34 62 Q66 78 92 62 Q116 6 168 20 Q214 40 204 112Z','#dc4d66',48,{round:.42});yield;add(b,'M12 106 L208 106 Q214 113 208 121 L12 121 Q6 113 12 106Z','#8a5227',54,{round:.16});stitches({b},q,'M40 74 Q70 90 98 72');stitches({b},q,'M150 26 Q196 44 193 100','#ffb3bb');
      trace(b,q,'M122 42 Q142 24 168 32','#ffb3bb',4,.3);
      b.add(puff('M82 114 Q74 60 110 54 Q138 60 130 114Z',9,{round:.25}).g,'#8a5227',{at:[0,0,q.z(106,88)-1]});b.add(puff('M88 114 Q82 67 110 61 Q132 67 124 114Z',3,{round:.25}).g,'#ffab32',{at:[0,0,q.z(106,88)+7],glow:true,plain:true});b.add(puff(arc(106,108,1,0,6.283,20),1).g,'#ffe88a',{at:v(0,0,q.z(106,88)+9),glow:true,plain:true});ball(b,'#ffe88a',106,97,q.z(106,88)+9.4,13,22,1.2,{glow:true,plain:true});yield;
      const L=[];[[64,68],[76,59],[88,48],[101,40],[115,35],[129,35],[142,43]].forEach(([x,y],i)=>L.push(egg('',v(x,y,q.z(x,Math.min(100,y+14))*.75+4),[11.5,11,12],5)));yield* sculpt(b,L,2,'#fff3e2');
      const z=q.z(168,60);b.add(new T.CylinderGeometry(19,19,7,28),'#ffe0a0',{at:v(168,60,z),turn:[Math.PI/2-.2,.35,0]});b.add(new T.TorusGeometry(17,3,8,28),'#f0c070',{at:v(168.6,60,z+4),turn:[-.2,.35,0]});for(const [a,e] of [[-6,-5],[5,-6],[-5,6],[6,5]])b.add(drum(3,2,10),INKC,{at:v(168+a,60+e,z+4.6),turn:[Math.PI/2-.2,.35,0],plain:true});
      b.add(drum(8,30,16,7),'#6d6f86',{at:v(185,18,-6)});b.add(drum(10.5,5,16),'#7f819a',{at:v(185,3,-6)});b.add(carve([egg('',v(184,0,-6),[11,3.6,10],4),egg('',v(166,21,0),[25,5,24],7),cap('',v(150,24,16),v(146,38,28),5,1.6,5),cap('',v(172,24,18),v(173,40,32),5,1.6,5),egg('',v(26,68,2),[14,4.6,17],6),egg('',v(198,48,2),[7,5,14],6)],2.2),SNOW);}],
    dock:[65,138,.5,0,function*(b){for(const X of [21,111])b.add(drum(8,132,14),'#7a4a28',{at:v(X,72,-7),size:[1,1,1]});for(let i=0;i<6;i++){block(b,['#b8783f','#a86a35','#c08548'][i%3],64+i%2*3,18+i*20,2,112,17,9);for(const X of [20,110])ball(b,'#c3c9de',X,18+i*20,7.4,2.4);}b.add(carve([egg('',v(24,11,6),[17,4.6,5],4),egg('',v(108,12,6),[14,4,5],4),egg('',v(18,70,7),[9,3,4],3)],1.8),SNOW);for(const X of [21,111])b.add(new T.TorusGeometry(9,2,7,16),'#fff0cf',{at:v(X,128,0),turn:[Math.PI/2,0,0]});}],
    balc:[54,40,.2,0,function*(b){block(b,WOOD,54,40,-2,104,8,26);for(const z of [9])for(let i=0;i<8;i++){b.add(drum(2.7,22,10,2.4),'#c98a4a',{at:v(11+i*12.3,25,z)});ball(b,'#d99c5c',11+i*12.3,25,z,3.8,3.4,3.8);}block(b,WOOD,54,12,9,94,8,8);b.add(carve([egg('',v(34,7,9),[22,3,6],4),egg('',v(76,7,9),[17,2.6,5],4)],1.5),SNOW);for(const i of [1,3,5,6]){ball(b,['#ff6f8e','#ffd23f','#ffffff','#ff6f8e'][i%4],10+i*14,31,13,4,4,3);b.add(LEAF,'#5a9a3a',{at:v(15+i*14,34,13),turn:[0,0,.4],size:[6,2.6,1.6]});}}],
    gift:[35,50,.24,-.25,function*(b){block(b,'#e3c08a',35,32,0,50,34,34);block(b,'#d1a96c',35,14,0,54,6,38);block(b,'#6f9fc4',35,32,17.4,9,35,1.4);block(b,'#6f9fc4',35,10.6,0,10,1.4,38.6);block(b,'#6f9fc4',35,32,0,51,35,8,{plain:true});b.add(puff('M0 0 Q-15 -13 -17 -3 Q-17 8 0 1 Q17 8 17 -3 Q15 -13 0 0Z',4).g,'#6f9fc4',{at:v(35,8,3)});const c=pawPrint;c(b,24,33,17.6,.62,'#3a2a55');}]
  };
  const GOLD='#ffc93c',WOOD='#8a5227',pawPrint=(b,x,y,z,s,col)=>{ball(b,col,x,y+2*s,z,6*s,5*s,1,{plain:true});for(const [a,c] of [[-6,-5],[-2.2,-8],[2.2,-8],[6,-5]])ball(b,col,x+a*s,y+c*s,z,2.2*s,2.9*s,1,{plain:true});};
  let stave;const carveStave=()=>stave||(stave=(()=>{const g=new T.BoxGeometry(9.6,48,4,1,8,1),P=g.attributes.position;for(let i=0;i<P.count;i++)P.setZ(i,P.getZ(i)+2.4*Math.cos(P.getY(i)/24*1.4)-1);g.computeVertexNormals();return g;})());
  for(let k=0;k<6;k++)make['sock'+k]=[15,30,.05,-.15,function*(b){const C=['#ff6f8e','#4fa6d6','#ffd23f','#a98cff','#fff0d8','#6cc07c'][k],o={at:v(16,42,0),size:.9};b.add(puff('M-10 -30 L10 -30 L11 -8 Q28 -6 27 5 Q14 13 -8 6Z',6).g,C,o);b.add(puff('M-13 -37 L13 -37 L13 -27 L-13 -27Z',7,{round:.3}).g,'#fff3dc',o);for(const y of [-21,-14])b.add(tube([[-10,-y,4],[0,-y,6.6],[10,-y,4]],1.1,8),'#fff8ee',{...o,plain:true});b.add(puff('M17 -5 Q28 -5 27 5 Q22 9 17 8Z',5.4).g,'#fff3dc',o);block(b,'#c98a4a',16,7,3,4,11,8);}];
  for(const open of [0,1])make['chest'+open]=[58,93,.27,-.2,function*(b){
    const D=26;for(let i=0;i<2;i++){block(b,i?'#a8652f':'#b57238',58,57.5+i*23,0,82,22,D*2);}for(const x of [31,85])block(b,'#6d6f86',x,69,0,11,48,D*2+3);for(const x of [31,85])for(const y of [54,84])ball(b,'#c3c9de',x,y,D+2,2.6);
    if(open){block(b,'#24120c',58,46,0,72,3,D*2-9,{plain:true});b.add(lid(),'#7a4522',{at:v(58,40,-D-7),turn:[-1.05,0,0]});b.add(carve([egg('',v(32,91,20),[17,4,10],4)],1.7),SNOW);}
    else{b.add(lid(),'#8f5226',{at:v(58,47,0)});for(const x of [31,85])b.add(band(),'#6d6f86',{at:v(x,47,0)});block(b,'#ffc52e',58,51,D+2,20,22,5);ball(b,INKC,58,49,D+5,3,3,1,{plain:true});block(b,INKC,58,54,D+5,2.8,7,1,{plain:true});b.add(carve([egg('',v(48,16,-2),[36,5,16],6),egg('',v(80,18,2),[17,4,14],5),cap('',v(36,18,13),v(34,30,24),4,1.3,4),cap('',v(60,17,13),v(61,27,23),4,1.3,4)],1.9),SNOW);}
  }];
  const half=(r,w)=>{const g=new T.CylinderGeometry(r,r,w,22,1,false,0,Math.PI);g.rotateZ(Math.PI/2);g.rotateX(0);return g;};
  let lidG,bandG;const vault=(w,r)=>{const p=[];for(let i=0;i<=14;i++){const a=i/14*Math.PI;p.push([Math.cos(a)*r,Math.sin(a)*r*1.12]);}const g=slab(p,w);g.rotateY(Math.PI/2);return g;},lid=()=>lidG||(lidG=vault(88,29)),band=()=>bandG||(bandG=vault(11,31));

  // ---------- into the game ----------
  const ready={},PX=2.4;
  function* build(key,w,h,ox,oy,pitch,yaw,fn,ink=2.4){
    const b=new Batch();yield* fn(b);const g=new T.Group(),m=b.build(),q=new T.Group();q.add(m,...(b.extra||[]));q.position.set(-ox,oy,0);g.add(q);g.rotation.y=yaw;yield;
    ready[key]=still(g,{l:-ox,r:w-ox,t:oy,b:h-oy},PX,pitch,ink);
  }
  const SIZE={lamp:[120,220],lantern:[50,64],pole:[30,100],fount:[190,190],barrel:[64,62],bus:[72,140],slip:[220,130],dock:[130,140],balc:[110,48],gift:[70,56],chest0:[116,104],chest1:[116,104]};
  for(const k in make){const [ox,oy,pitch,yaw,fn]=make[k],[w,h]=SIZE[k]||[44,52];Models.plan('p:'+k,()=>build(k,w,h,ox,oy,pitch,yaw,fn));}
  for(let k=0;k<6;k++)for(const n of [0,1])Models.plan('p:tree'+k+n,()=>build('tree'+k+n,TREEW,TREEH,95,222,.12,-.1,b=>tree(b,k,n)));
  for(let k=0;k<5;k++)for(let n=0;n<4;n++){const w=k===1?104:k===0?72:90;Models.plan('p:deco'+k+n,()=>build('deco'+k+n,w,68,k===0?36:k===4?38:50,57,.2,-.1,b=>deco(b,k,n),k===0?1.5:2.1));}
  const known=/^(lamp|lantern|pole|sock\d|fount|barrel|bus|slip|dock|balc|gift|chest\d|shopbg|shopfg|shopaw|mukh|tree\d\d|deco\d\d)$/,painted=spr;
  spr=function(key,w,h,fn){return known.test(key)&&Models.use('p:'+key,cx,1)&&ready[key]||painted(key,w,h,fn);};
  // Mirror Forest paints its trees into the ground once, so repaint that ground when the solid trees arrive.
  const land=Forest.terrain,NEED=['tree30','tree31','tree10','tree11'];
  Forest.terrain=function(){const all=NEED.every(k=>Models.ready['p:'+k]);if(all&&!this.solid){this.solid=true;this.land=null;}else if(!all)for(const k of NEED)Models.want('p:'+k,true);return land.call(this);};

  // Loot lying about: boxes, wool socks and logs.
  const LOOT={b:function*(b){block(b,'#c98f56',26,34,0,40,26,28);block(b,'#e8c79c',26,34,0,8,27,29);block(b,'#8a5a3a',26,20,0,43,4,31);},
    c:function*(b){for(const [x,y,z] of [[16,40,4],[36,40,4],[26,26,0]]){b.add(drum(9,28,16),'#a8713f',{at:v(x,y,z),turn:[Math.PI/2,0,0]});b.add(drum(7.4,2,16),'#e8c79c',{at:v(x,y,z+14),turn:[Math.PI/2,0,0]});for(const r of [5,2.4])b.add(new T.TorusGeometry(r,.6,5,14),'#a8713f',{at:v(x,y,z+15.2),plain:true});}b.add(carve([egg('',v(26,17,0),[8,3,12],3)],1.4),SNOW);},
    r:function*(b){const o={at:v(26,48,0)};b.add(puff('M-8 -30 L8 -30 L8 -12 Q24 -12 22 -2 Q0 4 -8 -2Z',6.5).g,'#ff7a90',o);b.add(puff('M-10 -33 L10 -33 L10 -24 L-10 -24Z',7.6,{round:.3}).g,'#ffffff',o);for(const y of [-19,-13])b.add(tube([[-8,-y,4],[0,-y,7],[8,-y,4]],1.1,8),'#fff',{...o,plain:true});}};
  for(const k in LOOT)Models.plan('p:loot'+k,()=>build('loot'+k,60,60,26,48,.27,-.2,LOOT[k]));
  const oldLoot=lootPic;lootPic=function(c,m,x,y,t){const k='loot'+(LOOT[m]?m:'r');if(!Models.use('p:'+k,c,1)||!ready[k])return oldLoot(c,m,x,y,t);c.save();c.fillStyle='rgba(20,14,50,.2)';c.beginPath();c.ellipse(x,y,22,7,0,0,7);c.fill();c.drawImage(ready[k],x-26,y-48,60,60);c.restore();};

  // The painted backdrops of the fight street and Grandma's street reuse the town's builders.
  function* facade(key,kind,w,h,o,W,H,oy){
    const k={b:new Batch(),w,h,o:{x:1,v:0,s:1,...o},signs:[],flip:false};yield* W3.build[kind](k);const g=new T.Group(),q=new T.Group(),m=k.b.build();q.position.set(-w/2,h,0);q.add(m);g.add(q,...k.signs);g.scale.set(.93,.93,.93);g.rotation.y=-.2;yield;ready[key]=still(g,{l:-W/2,r:W/2,t:h+oy,b:H-h-oy},2,.2);
  }
  const SETS=[[()=>Fight,'bg',[['boot',210,280,{c:'#8f6fb8'}],['boot',210,280,{c:'#d9694f',v:1}],['boot',210,280,{c:'#4f9f83',v:2}],['heel',330,320,{}]],8,4],
    [()=>Home,'bt',['#b5654a','#4f9f83','#c98bb0','#6f86c4'].map(c=>['boot',110,142,{c}]),8,4]];
  const backs=(name,scene,slot,list,W,H)=>{
    list.forEach(([k,w,h,o],i)=>Models.plan('b:'+name+i,()=>facade(name+i,k,w,h,o,W?W(w):w,H?H(h):h+8,4)));const draw=scene.draw;
    scene.draw=function(...a){const l=this[slot];if(l)list.forEach((_,i)=>{const id=name+i;if(l[i]&&l[i]!==ready[id]&&Models.use('b:'+id,cx,1))l[i]=ready[id];});return draw.apply(this,a);};
  };
  backs('fight',Fight,'bg',SETS[0][2]);backs('home',Home,'bt',SETS[1][2]);
  backs('night',Night,'bt',['#5d4a78','#3f6473'].map(c=>['boot',210,280,{c}]));
  return {ready,build,known,make,tree,painted};
})();
