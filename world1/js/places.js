// Volumetric buildings: Grandma's shop «Хар муур» and the cat cabin in Mirror Forest.
// Units are street units, x right, y up, z toward the camera. The painted versions in ink.js and miniatures.js remain the fallback.
window.Places=(()=>{
  const K=window.Sculpt;
  if(!K)return null;
  const {T,cap,egg,tube,slab,carve,Batch}=K,R=seeded(77);
  const box=(w,h,d)=>new T.BoxGeometry(w,h,d),drum=(r,h,n=20,r2=r)=>new T.CylinderGeometry(r2,r,h,n),orb=(r,n=16)=>new T.SphereGeometry(r,n,Math.ceil(n*.7));
  // A plank bent along a curve: path(u) gives [z,y].
  function bent(w,thick,path,n=14){
    const g=new T.BoxGeometry(w,thick,1,1,1,n),P=g.attributes.position,N=g.attributes.normal;
    for(let i=0;i<P.count;i++){
      const u=P.getZ(i)+.5,[z,y]=path(u),[a,b]=path(Math.min(1,u+.01)),[c,d]=path(Math.max(0,u-.01)),l=Math.hypot(a-c,b-d)||1,tz=(a-c)/l,ty=(b-d)/l;
      const o=P.getY(i),ny=N.getY(i),nz=N.getZ(i);
      P.setXYZ(i,P.getX(i),y+o*tz,z-o*ty);N.setXYZ(i,N.getX(i),ny*tz+nz*ty,nz*tz-ny*ty);
    }
    return g;
  }
  const arch=(w,h,n=10)=>{const p=[[-w/2,0],[w/2,0]];for(let i=0;i<=n;i++){const a=i/n*Math.PI;p.push([Math.cos(a)*w/2,h-w*.42+Math.sin(a)*w*.42]);}return p;};
  const oblong=(w,h,r,n=4)=>{const p=[];for(const [x,y,a] of [[1,-1,-1.571],[1,1,0],[-1,1,1.571],[-1,-1,3.142]])for(let i=0;i<=n;i++){const t=a+i/n*1.571;p.push([x*(w/2-r)+Math.cos(t)*r,y*(h/2-r)+Math.sin(t)*r]);}return p;};
  const paw=(b,x,y,z,s,col,turn=[0,0,0])=>{b.add(orb(1,12),col,{at:[x,y,z],size:[6*s,5*s,2],plain:true,turn});for(const [a,c] of [[-6,6],[-2.2,9],[2.2,9],[6,6]])b.add(orb(1,8),col,{at:[x+a*s,y+c*s,z],size:[2.1*s,2.8*s,1.8],plain:true});};

  // ---------- what the other stalls sell ----------
  function goods(b,e){
    const {puff,trace,ball}=Forms,F=(d,depth,x,y,z,s,col,turn=[-.25,0,0])=>b.add(puff(d,depth).g,col,{at:[x,y,z],size:s,turn});
    for(let i=0;i<3;i++){
      const x=-44+i*43,y=60,z=22,q=(g,c,at,o={})=>b.add(g,c,{...o,at:[x+at[0],y+at[1],z+at[2]]});
      if(e==='🎮'){ // game pads
        F('M-18 -8 Q-16 -20 0 -18 Q16 -20 18 -8 Q23 6 15 7 Q9 6 6 -1 L-6 -1 Q-9 6 -15 7 Q-23 6 -18 -8Z',6,x,y+9,z,1,['#5b5f86','#e2483d','#3f8fd0'][i]);
        q(box(10,3,2),'#fff0d4',[-9,19,8],{turn:[-.25,0,0]});q(box(3,10,2),'#fff0d4',[-9,19,8],{turn:[-.25,0,0]});for(const [a,c,k] of [[7,17,'#ffd23f'],[12,21,'#5fd6a4']])q(orb(2.6,10),k,[a,c,8]);
      }else if(e==='🎀'){
        const k=['#ff6f9e','#a98cff','#ffd23f'][i];F('M0 0 Q-20 -18 -22 -4 Q-23 12 0 2 Q23 12 22 -4 Q20 -18 0 0Z',5,x,y+15,z,1,k);F('M-3 0 L-12 17 L-5 15 L0 4 L5 15 L12 17 L3 0Z',3,x,y+14,z+1,1,k);q(orb(5,12),k,[0,15,5]);
      }else if(e==='🐟'){
        F('M-22 0 Q-8 -14 10 -6 L22 -13 Q19 0 22 11 L10 5 Q-8 13 -22 0Z',6,x,y+10,z,1,['#6fa8d8','#e8963a','#7fc4b0'][i],[-.5,0,.15-i*.12]);q(orb(2.6,10),'#ffffff',[-13,13,7]);q(orb(1.5,8),INK,[-13.4,13,9],{plain:true});q(tube([[-5,16,6],[-2,11,8],[-5,5,8]],.8,6),'#2c4a78',[0,0,0],{plain:true});
      }else if(e==='🎩'){
        const k=['#2b2643','#7a3fc0','#a8413a'][i];q(drum(11,20,22,12.5),k,[0,13,0]);q(drum(20,3,26),k,[0,3,0]);q(drum(11.7,5,22),['#ffc93c','#5ff0d8','#fff0d4'][i],[0,6.5,0]);
      }else if(e==='🍎'){
        for(const [a,c,d] of [[-9,0,0],[9,0,0],[0,0,9],[0,13,3]]){q(orb(9,16),['#e2483d','#8fc84a','#ffb03a'][i],[a,8+c,d],{size:[1,.92,1]});q(tube([[a,16+c,d],[a+1.5,20+c,d]],.9,4),'#5a3626',[0,0,0]);q(orb(1),'#5a9a3a',[a+4,19+c,d],{size:[3.6,1.8,1.4]});}
      }else{ // cups of milk tea with pearls
        q(drum(8.6,26,20,11),['#d9a878','#e8a5b8','#a8c88a'][i],[0,14,0]);q(drum(11.6,3,20),'#fff8ee',[0,28,0]);q(tube([[2,20,0],[5,41,0]],1.8,5),['#e2483d','#7a3fc0','#46a05c'][i],[0,0,0]);for(const [a,c] of [[-5,4],[0,3],[5,4],[-3,8],[3,8]])q(orb(2.2,8),'#3a2230',[a,c,8-Math.abs(a)*.3],{plain:true});
      }
    }
  }

  // ---------- the shop ----------
  function shop(b0){
    const w=b0.w,h=b0.h,g=new T.Group(),b=new Batch(),cloth=['#e2483d','#3f8fd0','#46a05c','#d98a2a'][((b0.x||0)+w)%4],X=w/2;
    // back wall of dark boards, a shelf, four posts with laces
    for(let i=0;i<8;i++)b.add(box(20.4,88,4),['#6b3626','#5a2f22','#74402a'][i%3],{at:[-X+24+i*20.4,92,-29],shade:.62});
    b.add(box(w-44,5,13),'#8a5227',{at:[0,96,-20]});
    for(const x of [-60,-42,38,58])b.add(drum(6,8,14,8.5),x===-42||x===58?'#5b7fc4':'#fff0d4',{at:[x,103,-19]});
    for(const s of [-1,1])for(const z of [-28,31]){
      b.add(box(12,z<0?140:128,12),'#8a5227',{at:[s*(X-14),z<0?70:64,z]});
      b.add(box(15,7,15),'#6b3a1c',{at:[s*(X-14),56,z]});
      if(z>0)for(let i=0;i<3;i++)b.add(tube([[s*(X-14)-7,70+i*13,z+6.6],[s*(X-14),73+i*13,z+7.6],[s*(X-14)+7,76+i*13,z+6.6]],1.7,6),'#fff0cf');
    }
    // counter: three boards on each face, every one a little different
    const tan=['#b8713a','#c47d44','#a96432'];
    for(let i=0;i<3;i++){
      b.add(box(w-16+i%2*3,14.6,6),tan[i],{at:[0,9.5+i*15.4,37],turn:[0,0,(R()-.5)*.012]});
      for(const s of [-1,1]){b.add(box(6,14.6,72),tan[(i+1)%3],{at:[s*(X-9),9.5+i*15.4,1]});for(const z of [-26,28])b.add(orb(2,8),'#ffe08a',{at:[s*(X-5.6),9.5+i*15.4,z],plain:true});}
    }
    for(const s of [-1,1])b.add(box(11,49,11),'#8a5227',{at:[s*(X-10),24.5,37]});
    b.add(box(w+2,7,86),'#d69a58',{at:[0,53,2]});b.add(box(w+3,2.4,3),'#8a5227',{at:[0,50,45]});
    // four буузы, pinched by hand
    const bun=carve([egg('',[0,9,0],[15.5,11.5,14],6),egg('',[0,1,0],[13,5,12],6),...Array.from({length:9},(_,i)=>{const a=i/9*6.283;return cap('',[Math.cos(a)*11,12,Math.sin(a)*10],[Math.cos(a+.5)*3.6,21,Math.sin(a+.5)*3.4],2.6,2.2,2.6);}),egg('',[0,24,0],[3.2,4,3.2],2.5,{cut:true})],1.5);
    if(b0.e)goods(b,b0.e);else{
    b.add(drum(66,3,30),'#c9a063',{at:[0,58,18],size:[1.1,1,.3]});
    for(let i=0;i<4;i++){
      const at=[-47+i*31,59,20+(i%2)*3],turn=[0,i*.35-.5,0];b.add(bun,'#fff0d4',{at,turn,size:[1.02,.86,1]});
      for(let j=-2;j<=2;j++){const a=j*.62,s=Math.sin(a),c=Math.cos(a);b.add(tube([[s*4,20,c*4],[s*9.5,16.5,c*9],[s*13.5,12.5,c*12.8]],.75,8),'#b98a62',{at,turn,size:[1.02,.9,1],plain:true});}
    }
    }
    // striped awning, rounded at the front, with loose scallops
    const n=7,A=(w-4)/n,path=u=>{const k=Math.sin(u*Math.PI*.5);return [-38+u*92,h-3-k*k*10-u*17+Math.sin(u*Math.PI)*7];},[z1,y1]=path(1);
    for(let i=0;i<n;i++){
      const x=-w/2+2+A*(i+.5),col=i%2?'#fff0d8':cloth,drop=[];
      b.add(bent(A-.6,3.6,path),col,{at:[x,0,0]});
      drop.push([-A/2+.3,0],[-A/2+.3,-13]);for(let j=1;j<10;j++){const a=Math.PI+j/10*Math.PI;drop.push([Math.cos(a)*(A/2-.3),-13+Math.sin(a)*A*.46]);}drop.push([A/2-.3,-13],[A/2-.3,0]);
      b.add(slab(drop,3.4),col,{at:[x,y1+1,z1],turn:[-.08,0,0],sway:[y1,2.6]});
    }
    for(let i=0;i<=n;i++){const x=-w/2+2+A*i;b.add(tube([.02,.3,.6,.85,1].map(u=>{const [z,y]=path(u);return [x,y+2.1,z];}),1.25,16),INK,{plain:true});}
    b.add(tube([[-X+3,y1+2,z1+1],[0,y1+1,z1+2],[X-3,y1+2,z1+1]],2.3),'#8a5227');
    g.add(b.build());
    // snow: a deep drift on the left, as in the painting, and a thin crust along the ridge
    const drift=[],S=seeded(5);
    for(let i=0;i<9;i++)drift.push(egg('',[-X+7+i*9.5,h-1-i*.35,-24+S()*6],[13,8.5,19],9));
    for(let i=0;i<6;i++){const x=-X+8+i*14,l=9+S()*16;drift.push(cap('',[x,h-1,-8],[x+2,h-8,12+l],8.5,5,9),cap('',[x+2,h-8,12+l],[x+2,h-15-l*.35,16+l],4.6,1.2,5));}
    for(let i=0;i<8;i++)drift.push(egg('',[-2+i*13,h-2,-33+S()*4],[11,4.6,9+S()*5],7));
    for(const s of [-1,1])drift.push(egg('',[s*(X-6),1,46],[17,6,11],6),egg('',[s*(X+3),1,14],[9,5,24],6));
    const snow=new Batch();snow.add(carve(drift,2.4),'#f2f7ff');g.add(snow.build({grain:.006}));
    // name board, lettered by the same sign painter as every other shop
    const sw=w*.66,L=-sw/2-6,Rr=sw/2+7,k=el0(Math.ceil((Rr-L)*5),45*5),q=k.getContext('2d');q.scale(5,5);q.translate(-L,23);sign2(q,b0.sign,0,0,sw,'#c9572c',21);
    const map=new T.CanvasTexture(k);map.anisotropy=8;
    const board=new Batch();board.add(slab([[-sw/2-6,-1],[-sw/2+2,-20],[0,-22],[sw/2-1,-20],[Rr,2],[sw/2,23],[0,22],[-sw/2,21]],7),'#8f3a20');
    const plate=board.build({map});plate.position.set(0,25.5,45);g.add(plate);
    return {group:g,move(){g.rotation.y=-.2;plate.rotation.x=-.03+.012*Math.sin(G.t*1.7);}};
  }

  // Split logs stacked against the woodshed, with rings, bark and an axe.
  function woodpile(b,fluff){
    const log=(x,y,z,r,l)=>{b.add(drum(r,l,18),['#7d4030','#8f4e36','#6b3628'][Math.round(x+y)%3|0],{at:[x,y,z-l/2],turn:[Math.PI/2,0,0]});b.add(drum(r*.86,2.4,18),'#efb471',{at:[x,y,z],turn:[Math.PI/2,0,0]});for(const q of [.55,.25])b.add(new T.TorusGeometry(r*q,.8,6,18),'#a05b38',{at:[x,y,z+1.4],plain:true});};
    for(const [x,y,r] of [[4,12,12],[29,13,13],[54,12,12],[16,34,12.5],[42,34,12.5],[29,55,11.5]])log(x,y,98-(y>20?3:0)-(y>50?4:0),r,42);
    fluff.add(carve([egg('',[29,67,78],[15,4.4,18],6),egg('',[7,45,80],[9,3.4,14],5),egg('',[52,46,80],[9,3.4,14],5)],2.2),'#fff5ed');
    b.add(tube([[-86,2,86],[-78,58,66]],3.2,8),'#c98a4a');b.add(slab([[-9,-9],[9,-12],[13,0],[9,12],[-9,9]],6),'#8f8aa0',{at:[-74,58,66],turn:[0,.4,.1]});
  }
  // The bakery's striped awning, its counter and three loaves.
  function bakery(b,fluff){
    const n=7,A=12.4,path=u=>[44+u*50,101-u*26+Math.sin(u*Math.PI)*5],[z1,y1]=path(1);
    for(let j=0;j<n;j++){const x=2+A*(j+.5),col=j%2?'#fff5ed':'#e64759',d=[[-A/2,0],[-A/2,-6]];b.add(bent(A-.5,3.4,path),col,{at:[x,0,0]});for(let k=1;k<8;k++){const a=Math.PI+k/8*Math.PI;d.push([Math.cos(a)*A/2,-6+Math.sin(a)*A*.45]);}d.push([A/2,-6],[A/2,0]);b.add(slab(d,3),col,{at:[x,y1+1,z1],sway:[y1,2]});}
    for(const x of [5,86])b.add(drum(2.6,76,10),'#8a5227',{at:[x,38,z1-3]});
    b.add(box(80,28,18),'#c8753c',{at:[46,14,84]});b.add(box(86,5,24),'#e8b06a',{at:[46,30,84]});for(const y of [8,20])b.add(box(80,1.4,1),'#874331',{at:[46,y,93.4],plain:true});
    for(let j=0;j<3;j++){const x=22+j*25;b.add(carve([cap('',[x-7,41,84],[x+6,46,82],8.6,7.8,4)],1.5),['#d98a3a','#e0983f','#cc7a30'][j]);for(let k=-1;k<=1;k++)b.add(tube([[x+k*6-3,47+k*2.4,89],[x+k*6,51+k*2.4,86],[x+k*6+3,51+k*2.4,80]],1.3,6),'#ffe69a',{plain:true});}
    fluff.add(carve([egg('',[24,103,50],[18,5,10],7),egg('',[60,102,50],[22,5,9],7)],2.4),'#fff5ed');
  }

  // ---------- the cat cabin ----------
  function cabin(i=0){
    const g=new T.Group(),b=new Batch(),teal=['#309d94','#b6633e','#ed7965'][i],plum=[['#663e91','#7a4ba6','#583380'],['#23716c','#2f857c','#1b5f5c'],['#a63259','#bd4269','#8d274a']][i],gold='#ffb54b',wood='#632e38',dark='#321d36',cream='#fff5ed';
    // one boot: heel, instep, ankle creases, curled toe
    const leather=[cap('',[-48,52,0],[66,46,0],48,39,26),cap('',[-28,60,0],[-25,150,0],66,62,30),egg('',[84,52,0],[42,36,48],22),cap('',[106,58,0],[126,82,0],23,12,20),cap('',[126,82,0],[118,101,0],11,7,9)];
    b.add(carve(leather,3.6),teal);
    for(let j=0;j<3;j++)b.add(tube([[26+j*7,86-j*9,49-j],[42+j*8,79-j*8,34],[50+j*8,76-j*8,8]],2.1),['#1d6d69','#8a4427','#c25548'][i],{plain:true});
    const flat=n=>({flat:[[0,1,0],n]});
    b.add(carve([cap('',[-42,8,0],[72,8,0],74,64,20,flat(7)),egg('',[96,9,0],[44,9,52],14)],3.6),dark);
    b.add(carve([cap('',[-42,21,0],[72,21,0],71,61,20,flat(9)),egg('',[95,21,0],[41,7,49],14)],3.6),'#b96940');
    for(let i=0;i<34;i++){const a=(i-17)*.086,x=108*Math.sin(a)+14,z=70*Math.cos(a)**.55;if(Math.abs(x+40)>30)b.add(box(6.4,2.2,2.2),'#ffdf9a',{at:[x,22,z+1-Math.abs(x-14)*.05],turn:[0,a*.8,0],plain:true});}
    // side seam, patch, eyelets and laces
    for(let i=0;i<9;i++)b.add(box(2.4,6,2),'#ffe9b8',{at:[-88+i*.6,62+i*10,24+i*.2],turn:[0,-1.1,.05],plain:true});
    for(let i=0;i<4;i++){
      const y=92+17*i;
      for(const [x,z] of [[8,56],[33,42]]){b.add(new T.TorusGeometry(4.6,2.1,8,14),gold,{at:[x,y,z],turn:[0,x>20?.75:.3,0]});}
      b.add(tube([[8,y,58],[21,y+(i%2?7:-4),58],[33,y+(i%2?3:9),45]],2.7),'#fff0be');
    }
    b.add(tube([[33,143,45],[45,136,48],[42,124,52],[33,130,50]],2.3),'#fff0be');b.add(tube([[33,143,45],[36,128,52],[47,116,48]],2.3),'#fff0be');
    // wool cuff and the shingled roof, tile by tile
    const wool=[];for(let i=0;i<17;i++){const a=i/17*6.283;wool.push(egg('',[-25+Math.cos(a)*66,152+(i%2)*2.5,Math.sin(a)*60],[17,12.5,16],5));}
    const fluff=new Batch();fluff.add(carve(wool,3),cream);
    const cx=y=>-25+(y-160)*.33,rad=y=>95-(y-158)*1.02;
    for(let y=160;y<250;y+=7.5)b.add(new T.CylinderGeometry(Math.max(2,rad(y+7.5)-4),rad(y)-4,8,28),plum[2],{at:[cx(y+3.7),y+3.7,0],size:[1,1,.86],shade:.7});
    const tile=[];for(let i=0;i<=8;i++){const a=Math.PI+i/8*Math.PI;tile.push([Math.cos(a)*1,-1+Math.sin(a)*.8]);}tile.push([.92,1.2],[-.92,1.2]);
    for(let row=0;row<6;row++){
      const y=163+row*14,r=rad(y),n=Math.max(6,Math.round(r*6.283/19)),s=r*3.3/n;
      for(let i=0;i<n;i++){
        const a=(i+(row%2)*.5)/n*6.283;
        b.add(slab(tile,.35),plum[(i*7+row*3)%3],{at:[cx(y)+Math.sin(a)*r,y,Math.cos(a)*r*.86],turn:[-.72,a,0],order:'YXZ',size:[s,10.5,8]});
      }
    }
    b.add(orb(10),gold,{at:[5,254,0]});b.add(drum(6,7,14,3),'#8a5227',{at:[4,244,0]});
    if(!i){
    // the roof listens: two felt ears with pink lining
    for(const s of [-1,1]){
      const x=-20+s*47;b.add(carve([cap('',[x,186,14],[x+s*13,238,12],25,3,8,{flat:[[0,.12,1],2.6]})],2.6),plum[1]);
      b.add(carve([cap('',[x+s*.5,192,22],[x+s*10,224,18],14.5,2,6,{flat:[[0,.12,1],4]})],2.2),'#e58aa0',{plain:true});
    }
    }
    // brick chimney
    for(let j=0;j<6;j++)for(let i=0;i<6;i++){const a=(i+j%2*.5)/6*6.283;b.add(box(12.4,8.6,7),['#a5583c','#8f4a34','#b56a48'][(i+j*2)%3],{at:[52+Math.sin(a)*11,160+j*9.4,-20+Math.cos(a)*11],turn:[0,a,0]});}
    b.add(drum(18,8,18),'#6d6f86',{at:[52,218,-20]});b.add(drum(12,3,16),dark,{at:[52,223,-20],plain:true});
    // windows glow, with a cross and a snowy sill
    const pane=(x,y,z,r,turn)=>{
      const q=new T.Group();q.rotation.y=turn;const put=(dx,dy,dz)=>[x+dx*Math.cos(turn)+dz*Math.sin(turn),y+dy,z-dx*Math.sin(turn)+dz*Math.cos(turn)];
      b.add(new T.TorusGeometry(r+2,5,10,26),'#8a5227',{at:put(0,0,2),turn:[0,turn,0]});
      b.add(drum(r+1,4,24),'#ffc84f',{at:put(0,0,0),turn:[Math.PI/2,0,-turn],glow:true,plain:true});b.add(orb(1),'#fff3b4',{at:put(-r*.2,-r*.25,2),size:[r*.6,r*.55,2],glow:true,plain:true});
      b.add(box(3.4,r*2+3,3),wood,{at:put(0,0,4),turn:[0,turn,0],plain:true});b.add(box(r*2+3,3.4,3),wood,{at:put(0,0,4),turn:[0,turn,0],plain:true});
      fluff.add(carve([cap('',[-r*.9,0,0],[r*.9,0,0],6.5,5.5,5)],2),cream,{at:put(0,-r-5,6),turn:[0,turn,0]});
    };
    if(!i)pane(80,54,52,15,.1);else pane(91,56,50,13,.35);pane(-50,119,65,18,-.25);
    // arched door of planks, brass hinges, a carved paw
    b.add(slab(arch(60,74),9),dark,{at:[-38,13,62]});b.add(slab(arch(51,68),9),'#8a5227',{at:[-38,13,65]});
    for(let j=0;j<5;j++)b.add(box(8.4,55-Math.abs(j-2)*4+4,5),['#c8753c','#b8652f','#d18347'][j%3],{at:[-55+j*8.6,42-Math.abs(j-2)*2,69]});
    for(const y of [28,58]){b.add(box(21,4.6,3),gold,{at:[-49,y,72.5]});for(const x of [-56,-43])b.add(orb(1.6,8),dark,{at:[x,y,74.4],plain:true});}
    b.add(new T.TorusGeometry(4,1.6,8,14),gold,{at:[-23,41,74]});paw(b,-37,60,72.5,.95,wood);
    b.add(carve([egg('',[-38,6,84],[36,7,15],5)],2.6),'#a49a96');b.add(carve([egg('',[-40,3,99],[42,5,13],5)],2.6),'#8f868c');
    // fairy lights on a string
    if(i===1)woodpile(b,fluff);if(i===2)bakery(b,fluff);
    const cord=[];for(let i=0;i<=8;i++){const a=(i-4)*.31;cord.push([-25+Math.sin(a)*84,139-Math.sin(i/8*Math.PI*4)**2*6,Math.cos(a)*76]);}if(!i)b.add(tube(cord,1.1,40),dark,{plain:true});
    if(!i)cord.forEach((p,i)=>b.add(orb(4,10),['#fff4a7','#77ffee','#ff9fc0'][i%3],{at:[p[0],p[1]-5,p[2]+1],size:[1,1.3,1],glow:true}));
    // bracket for the sign
    b.add(tube([[30,150,40],[52,157,46],[96,157,46]],3),'#955334');b.add(tube([[34,136,46],[52,140,46],[66,155,46]],2),'#955334');b.add(orb(5,10),'#ffcf71',{at:[99,157,46]});
    g.add(b.build());
    // snow lying on the toe, the roof and by the door
    fluff.add(carve([egg('',[88,86,0],[33,8,31],9),egg('',[62,86,4],[18,6,21],8),cap('',[96,80,28],[98,72,36],7,3,7),
      egg('',[-42,182,60],[25,7,14],7),egg('',[-18,184,64],[17,6,11],6),cap('',[-38,178,68],[-38,167,75],5,2,5),egg('',[22,212,24],[18,6,15],6),egg('',[-4,232,14],[13,5,12],5),
      egg('',[52,224,-20],[20,5,19],5),egg('',[-104,6,30],[25,9,24],7),egg('',[112,5,42],[29,8,16],7)],2.8),cream);
    g.add(fluff.build({grain:.006}));
    const sign=new T.Group(),q=new Batch();
    for(const x of [-13,13])q.add(tube([[x,0,0],[x,-9,0],[x,-17,0]],1.5,6),dark,{plain:true});
    q.add(slab(oblong(54,40,11),8),'#7d4030',{at:[0,-36,0]});for(const s of [-1,1])q.add(slab(oblong(46,32,8),1.5),'#ffda8b',{at:[0,-36,s*4.4],plain:true});
    if(!i)paw(q,0,-40,5.5,1.35,'#77383b');
    else if(i===1)for(const [x,y] of [[-7,-42],[7,-42],[0,-31]]){q.add(drum(7,5,16),'#97482d',{at:[x,y,6],turn:[Math.PI/2,0,0]});q.add(drum(5,1.5,16),'#ffd697',{at:[x,y,9],turn:[Math.PI/2,0,0],plain:true});q.add(new T.TorusGeometry(2.6,.6,6,14),'#c98a5a',{at:[x,y,9.8],plain:true});}
    else{q.add(carve([egg('',[0,-37,6],[17,9,6],6)],1.4),'#d67735');for(let j=-1;j<=1;j++)q.add(tube([[j*8+2,-31,10.5],[j*8-1.5,-41,11.6]],1.5,5),'#ffe69a',{plain:true});}sign.add(q.build());sign.position.set(77,156,46);g.add(sign);
    return {group:g,move(){g.rotation.y=-.15;sign.rotation.z=.07*Math.sin(G.t*1.7+i)+.035*Math.sin(G.t*3.1);}};
  }

  // Each building keeps one canvas and is redrawn at most 30 times a second, at the size it has on screen.
  const live={};
  function picture(id,make,box,pitch){
    let q=live[id];
    if(!q){const m=make();q=live[id]={...m,at:-1,k:document.createElement('canvas')};}
    const m=cx.getTransform(),px=clamp(Math.hypot(m.a,m.b)*1.25,1.2,4.5),w=Math.round((box.r-box.l)*px),h=Math.round((box.t+box.b)*px);
    if(Math.abs(G.t-q.at)>1/31||Math.abs(q.k.width-w)>w*.06){
      q.move();const r=K.shoot(q.group,box,px,pitch,2.7);
      if(Math.abs(q.k.width-w)>w*.06||!q.w){q.k.width=q.w=w;q.k.height=h;}
      const c=q.k.getContext('2d');c.globalCompositeOperation='copy';c.drawImage(K.canvas,0,r.sy,r.w,r.h,0,0,q.k.width,q.k.height);q.at=G.t;
    }
    return q.k;
  }
  // Into the game: World.house() for Grandma's shop, meshGame.house() for the cabin. A failure falls back for good.
  const paintedHouse=World.house,oldCottage=meshGame.house;let broken=false;
  const attempt=(model,fallback)=>{
    if(broken||K.gl.isContextLost())return fallback();
    try{return model();}catch(e){broken=true;console.warn('Using painted buildings because a 3D model failed',e);return fallback();}
  };
  World.house=function(b){return b.id==='stall'&&scene===World?attempt(()=>api.shop(b),()=>paintedHouse.call(this,b)):paintedHouse.call(this,b);};
  meshGame.house=i=>attempt(()=>api.cabin(i),()=>oldCottage(i));
  meshGame.ownSign=()=>!broken; // each sign now hangs from its own bracket
  const api={
    shop:b=>picture('shop',()=>shop(b),{l:-b.w/2-24,r:b.w/2+24,t:b.h+20,b:28},.3),
    cabin:(i=0)=>picture('cabin'+i,()=>cabin(i),{l:-150,r:150,t:264,b:36},.24),
    stall:shop,live,painted:{cabin:(i=0)=>oldCottage(i)}
  };
  return api;
})();
