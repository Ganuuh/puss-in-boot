// The rest of Boot Town, built from the same outlines the painter used in ink.js.
// These buildings do not move, so each one is modelled when it first comes into view, rendered once, and its geometry thrown away.
// Coordinates are the painter's: x right, y down from the top left corner of the plot, plus z toward the camera.
window.Town=(()=>{
  const F=window.Forms,K=window.Sculpt;
  if(!F||!window.Places)return null;
  const {T,cap,egg,spike,carve,Batch,slab}=K,{puff,decal,trace,outline,ball,cord,block,v,INKC}=F;
  const SNOW='#f2f7ff',GOLD='#ffc93c',WOOD='#8a5227';
  const mixed=(col,k)=>'#'+mixc(hex(col),k<0?[52,8,40]:[255,240,178],Math.abs(k)).map(n=>Math.round(n).toString(16).padStart(2,'0')).join('');
  const arch=(w,h,n=10)=>{const p=[[-w/2,0],[w/2,0]],r=Math.min(w*.42,h*.6);for(let i=0;i<=n;i++){const a=i/n*Math.PI;p.push([Math.cos(a)*w/2,h-r+Math.sin(a)*r]);}return p;};
  const add=(k,d,col,depth,o={})=>{const q=puff(d,depth,o);k.b.add(q.g,col,o);return q;};
  const wall=z=>({z:()=>z});
  // stitches, one short thread at a time
  function stitches(k,on,d,col='#ffe9b8',w=3,off=1.2){
    const p=outline(d);let run=0,seg=[p[0]];
    for(let i=1;i<p.length;i++){run+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);seg.push(p[i]);if(run>8){if(seg.length>1)trace(k.b,on,[seg[0],seg[seg.length-1]],col,w,off);const q=p[Math.min(p.length-1,i+1)];seg=[q];i++;run=0;}}
  }
  // Snow settles in drifts and hangs over the front edge. z0 and z1 are the back and front of the ledge.
  function snow(k,x,y,w,len,z0,z1,s=1){
    const R=seeded(x*3+y*5+w+s*31|0),n=Math.max(3,Math.round(w/17)),L=[],m=(z0+z1)/2,d=Math.max(4,(z1-z0)/2);
    for(let i=0;i<n;i++)L.push(egg('',v(x+(i+.5)*w/n,y-2-R()*3,m),[w/n*.85,6+R()*2.5,d+3],8));
    for(let i=0;i<n;i++){const X=x+(i+.3+R()*.4)*w/n,l=len*(.4+R()*.8);L.push(cap('',v(X,y,z1-2),v(X+1,y+l,z1+1),w/n*.52,2,6));}
    k.b.add(carve(L,w>120?3.4:2.6),SNOW);
  }
  function win(k,x,y,w,h,on,lit,s=0){
    const b=k.b,X=x+w/2,Y=y+h,z=Math.max(on.z(X,y+h*.4),on.z(x+w*.15,Y-h*.3),on.z(x+w*.85,Y-h*.3))+1,q=(g,c,dz,o={})=>b.add(g,c,{at:v(X,Y,z+dz),...o});
    b.add(slab(arch(w+11,h*1.1+8),22),WOOD,{at:v(X,Y+3,z-7)});
    q(slab(arch(w,h*1.1),2),lit?'#ffb638':'#3c4a80',4.4,{glow:lit,plain:true});
    if(lit){
      b.add(puff(F.arc(0,0,1,0,6.28,18),.2).g,'#fff0a8',{at:v(X,Y-h*.3,z+5.6),size:[w*.36,h*.36,1],glow:true,plain:true});
      for(const e of [-1,1])b.add(slab(e<0?[[-w/2,h*.2],[-w*.34,h*.5],[-w*.16,h*.98],[-w/2,h*.9]]:[[w/2,h*.2],[w/2,h*.9],[w*.16,h*.98],[w*.34,h*.5]],2.4),'#c2402f',{at:v(X,Y,z+6.4),plain:true});
    }else b.add(slab([[-w*.4,2],[-w*.14,2],[w*.34,h*.9],[w*.1,h]],1),'#6d84c9',{at:v(X,Y,z+5.8),plain:true});
    block(b,WOOD,X,Y-h*.52,z+6.4,3.6,h*1.04,4,{plain:true});block(b,WOOD,X,Y-h*.5,z+6.6,w,3.6,4,{plain:true});
    block(b,'#a8683a',X,Y+3,z+4,w+17,8,20);b.add(carve([egg('',v(X,Y-1.5,z+9),[w*.52,3.4,6],4),egg('',v(X-w*.25,Y-2.6,z+9),[w*.2,4,5.4],4)],2),SNOW);
    if(s%3===1&&w>30)for(let i=0;i<5;i++){const a=x+i*w/4;cord(b,'#4a8a38',[[a,Y,z+12],[a+(i-2)*2,Y-11,z+14]],3);ball(b,['#ff6f8e','#ffd23f','#ffffff'][i%3],a+(i-2)*2,Y-13,z+14,4.8,4.8,4.2);}
  }
  function door(k,x,y,w,h,on,col=WOOD){
    const b=k.b,X=x+w/2,Y=y+h,z=Math.max(on.z(X,y+h*.3),on.z(x+4,Y-h*.4),on.z(x+w-4,Y-h*.4))+1;
    b.add(slab(arch(w+14,h+13),24),'#6b3a1c',{at:v(X,Y,z-6)});b.add(slab(arch(w,h+5),5),col,{at:v(X,Y,z+5)});
    for(let i=1;i<4;i++)block(b,INKC,x+w*i/4,Y-h*.45,z+7.8,1.8,h*.86,1,{plain:true});
    for(const q of [.36,.78]){block(b,'#8f8aa0',x+w*.34,y+h*q,z+8.6,w*.58,4.4,2.4);ball(b,'#d8d4e4',x+w*.12,y+h*q,z+10,1.7);}
    const r=w*.15;b.add(new T.CylinderGeometry(r,r,3,20),'#ffd257',{at:v(X,y+h*.2,z+8),turn:[Math.PI/2,0,0],glow:true});b.add(new T.TorusGeometry(r+1,2,8,22),'#5a2f1c',{at:v(X,y+h*.2,z+9)});
    ball(b,GOLD,x+w*.82,y+h*.58,z+10,4.2,4.2,4);
    block(b,'#a49a96',X,Y+1,z+13,w+12,9,20);block(b,'#8f868c',X,Y+6,z+22,w+26,8,24);
  }
  function sign(k,s,x,y,w,col,fs,z){
    const L=-w/2-8,R=w/2+9,c=el0(Math.ceil((R-L)*4),52*4),q=c.getContext('2d');q.scale(4,4);q.translate(-L,26);
    const turn=(s.length%3-1)*.022,f=FLIP;FLIP=1;q.rotate(-turn);sign2(q,s,0,0,w,col,fs);FLIP=f;
    const map=new T.CanvasTexture(c);map.anisotropy=8;const b=new Batch();
    // the painted board sits inside the slab's own texture frame
    b.add(slab([[-w/2-7,1],[-w/2+1,-20],[0,-23],[w/2-1,-20],[w/2+7,2],[w/2,22],[0,21],[-w/2,20]],8),mixed(col,-.2));
    const m=b.build({map});m.position.set((k.flip?k.w-x:x)-k.w/2,k.h-y,z);m.rotation.z=-turn;k.signs.push(m);
  }
  function chimney(k,x,y,w,h){
    const b=k.b,X=x+w/2;block(b,'#6e2f22',X,y+h/2+6,-8,w-1,h,w-1);
    for(let j=0;j<h/10-1;j++)for(const [a,z,t] of [[-.27,.5,0],[.27,.5,0],[.5,.27,1],[.5,-.27,1],[-.5,.27,1],[-.5,-.27,1]]){const e=j%2?.09*(t?0:1):-.09*(t?0:1);block(b,['#a5583c','#b56a48','#8f4a34'][(j*2+(a>0?1:0)+t)%3],X+(a+e)*w,y+15+j*10,-8+z*w,t?4:w*.46,8.6,t?w*.46:4);}
    block(b,'#6d6f86',X,y+4,-8,w+10,11,w+10);block(b,'#2c2545',X,y-2,-8,w-5,3,w-5,{plain:true});k.b.add(carve([egg('',v(X,y-2.5,-6),[w*.62,5,w*.6],5),egg('',v(X-w*.2,y-6,-9),[w*.36,4,w*.4],6),cap('',v(X+w*.3,y-1,w*.4),v(X+w*.32,y+7,w*.55),4,1.6,4)],2),SNOW);
  }
  function ivy(k,x,y,h,s,on){
    const R=seeded(s*17+x|0),b=k.b,line=[];for(let i=0;i<=8;i++)line.push([x+Math.sin(i*.75)*6,y+h-i*h/8]);trace(b,on,line,'#3c5a26',3.4,1.5);
    for(let i=0;i<h/6;i++){const X=x+Math.sin(i*.6)*9+(R()-.5)*12,Y=y+h-i*6,a=R()*6;b.add(LEAF,i%3?'#5a9a3a':'#8fce54',{at:v(X,Y,on.z(X,Y)+4),turn:[.3-R()*.7,.3-R()*.6,a],size:[8.5,4.6,2]});}
  }
  const LEAF=new T.SphereGeometry(1,10,6);
  const soleBar=(k,x,y,w,h,depth,col='#5a3626')=>{const q=add(k,`M${x+5} ${y} L${x+w-5} ${y} Q${x+w+2} ${y+h/2} ${x+w-4} ${y+h} L${x+4} ${y+h} Q${x-2} ${y+h/2} ${x+5} ${y}Z`,col,depth,{round:.14});for(let i=1;i<w/16;i++)trace(k.b,q,[[x+i*16,y+h*.45],[x+i*16-2,y+h-2]],INKC,2.4,.6);return q;};

  // ---------- one builder for each kind of house ----------
  const build={
    *boot(k){
      const {b,w,h,o}=k,D=w*.27;chimney(k,w*(o.v%2?.44:.2),h*.0+2,w*.1+2,h*.2);
      const s=puff(`M${w*.1} ${h*.17} Q${w*.36} ${h*.2} ${w*.63} ${h*.15} Q${w*.59} ${h*.36} ${w*.64} ${h*.55} Q${w*.93} ${h*.59} ${w*.975} ${h*.8} L${w*.97} ${h*.92} L${w*.05} ${h*.92} Q${w*.02} ${h*.74} ${w*.1} ${h*.6} Q${w*.15} ${h*.4} ${w*.1} ${h*.17}Z`,D,{round:.34});b.add(s.g,o.c);yield;
      soleBar(k,w*.015,h*.9,w*.975,h*.085,D+7);add(k,`M${w*.02} ${h*.99} L${w*.025} ${h*.895} L${w*.3} ${h*.895} L${w*.28} ${h*.99}Z`,'#4a2a20',D+9,{round:.14});yield;
      decal(b,s,`M${w*.75} ${h*.9} Q${w*.7} ${h*.7} ${w*.83} ${h*.61} Q${w*.94} ${h*.66} ${w*.955} ${h*.8} L${w*.95} ${h*.9}Z`,mixed(o.c,-.24),{line:2});
      stitches(k,s,`M${w*.72} ${h*.9} Q${w*.67} ${h*.7} ${w*.8} ${h*.595}`);stitches(k,s,`M${w*.47} ${h*.2} Q${w*.45} ${h*.42} ${w*.56} ${h*.6}`);
      for(let i=0;i<4;i++)trace(b,s,`M${w*.34+i*8} ${h*(.555+i*.02)} Q${w*.48+i*7} ${h*(.565+i*.024)} ${w*.6+i*6} ${h*(.57+i*.03)}`,mixed(o.c,-.4),2.6,.3);yield;
      for(let i=0;i<5;i++){const y=h*(.25+i*.062);for(const x of [.5,.62])b.add(new T.TorusGeometry(4,1.9,7,14),GOLD,{at:v(w*x,y,s.z(w*x,y)+1.5),turn:[0,x>.6?.7:.1,0]});for(const q of [[w*.5,y,w*.62,y+h*.03],[w*.62,y-2,w*.5,y+h*.03]])trace(b,s,[[q[0],q[1]],[(q[0]+q[2])/2,(q[1]+q[3])/2],[q[2],q[3]]],'#fff0cf',5,3);}yield;
      win(k,w*.2,h*.27,w*.19,h*.105,s,1,o.v);if(o.v!==2)win(k,w*.19,h*.45,w*.17,h*.085,s,o.v%2,o.v+1);yield;
      win(k,w*.72,h*.72,w*.13,h*.085,s,1,0);door(k,w*.36,h*.66,w*.2,h*.255,s,['#8a4a2a','#a8413a','#3f6f7a','#6a4a86'][o.v]);if(o.v%2)ivy(k,w*.11,h*.5,h*.4,o.v+3,s);yield;
      const cuff=[],R=seeded(o.x),X=w*.36,n=15;for(let i=0;i<n;i++){const a=i/n*6.283;cuff.push(egg('',v(X+Math.cos(a)*w*.265,h*.168-R()*4,Math.sin(a)*D*.82),[w*.075,8+R()*4,w*.07],7));if(Math.sin(a)>0)cuff.push(cap('',v(X+Math.cos(a)*w*.265,h*.17,Math.sin(a)*D*.86),v(X+Math.cos(a)*w*.27,h*(.18+R()*.055),Math.sin(a)*D*.94),7,2.4,6));}
      b.add(carve(cuff,3.2),SNOW);b.add(new T.CylinderGeometry(1,1,4,28),'#2c1a28',{at:v(X,h*.172,0),size:[w*.25,1,D*.75],plain:true});yield;{const y=q=>h*(.592+(q-.68)**2*1.55),L=[];for(let i=0;i<6;i++){const q=.7+i*.044;L.push(egg('',v(w*q,y(q)-1,0),[w*.034,5.5,D*(.62-i*.05)],7));if(i%2)L.push(cap('',v(w*q,y(q),D*.5),v(w*q+2,y(q)+h*.045,D*.72),6,2,6));}b.add(carve(L,2.6),SNOW);}
    },
    *sneaker(k){
      const {b,w,h,o}=k,D=w*.17;const s=puff(`M${w*.045} ${h*.86} L${w*.055} ${h*.3} Q${w*.07} ${h*.15} ${w*.19} ${h*.24} Q${w*.3} ${h*.36} ${w*.48} ${h*.25} Q${w*.66} ${h*.5} ${w*.86} ${h*.54} Q${w*.985} ${h*.62} ${w*.965} ${h*.86}Z`,D,{round:.36});b.add(s.g,o.c);yield;
      decal(b,s,`M${w*.79} ${h*.84} Q${w*.785} ${h*.66} ${w*.865} ${h*.56} Q${w*.965} ${h*.63} ${w*.95} ${h*.84}Z`,'#fff0d8',{off:1.6,line:3.4});for(const x of [.12,.2])decal(b,s,`M${w*x} ${h*.8} L${w*(x+.035)} ${h*.8} Q${w*(x+.085)} ${h*.56} ${w*(x+.115)} ${h*.37} L${w*(x+.075)} ${h*.4} Q${w*(x+.045)} ${h*.6} ${w*x} ${h*.8}Z`,'#fff6e4',{off:1.4});yield;
      const q=add(k,`M${w*.03} ${h*.82} L${w*.965} ${h*.82} Q${w} ${h*.9} ${w*.965} ${h*.985} L${w*.03} ${h*.985} Q${w*-.005} ${h*.9} ${w*.03} ${h*.82}Z`,'#fff3e0',D+9,{round:.16});for(const [y,c,t] of [[.915,o.c,6]])trace(b,q,[[w*.05,h*y],[w*.35,h*y],[w*.65,h*y],[w*.95,h*y]],c,t,.4);for(let i=0;i<18;i++)trace(b,q,[[w*(.06+i*.052),h*.95],[w*(.06+i*.052)-2,h*.978]],INKC,2,.4);
      stitches(k,s,`M${w*.08} ${h*.79} L${w*.77} ${h*.79}`,'#ffffff',2.4);yield;
      for(let i=0;i<4;i++){const p=[[w*(.55+i*.062),h*(.33+i*.052)],[w*(.525+i*.063),h*(.385+i*.052)],[w*(.5+i*.064),h*(.45+i*.05)]];trace(b,s,p,'#fffaf0',7,3);for(const e of [p[0],p[2]])ball(b,'#8f8aa0',e[0],e[1],s.z(...e)+3,4.4,4.4,2.6);}
      win(k,w*.67,h*.64,w*.12,h*.14,s,1,1);door(k,w*.33,h*.52,w*.15,h*.38,s,'#8a4a2a');yield;
      snow(k,w*.05,h*.225,w*.15,h*.09,-D*.55,D*.5,1);snow(k,w*.62,h*.505,w*.22,h*.045,-D*.5,D*.4,3);yield;if(o.sign){sign(k,o.sign,w*.38,h*.17,w*.6,o.sc,24,D*.75);snow(k,w*.09,h*.17-22,w*.58,7,D*.75-6,D*.75+7,4);}
      for(const x of [.16,.6])cord(b,WOOD,[[w*x,h*.4,D*.5],[w*x,h*.2,D*.62]],7);
    },
    *clog(k){
      const {b,w,h,o}=k,D=w*.24;chimney(k,w*.2,2,w*.1+2,h*.36);
      const s=puff(`M${w*.05} ${h*.95} L${w*.045} ${h*.5} Q${w*.09} ${h*.25} ${w*.38} ${h*.27} Q${w*.62} ${h*.3} ${w*.74} ${h*.52} Q${w*.87} ${h*.52} ${w*.98} ${h*.3} Q${w*1.03} ${h*.76} ${w*.8} ${h*.95}Z`,D,{round:.42});b.add(s.g,o.c);yield;
      const dk=mixed(o.c,-.36);for(let i=0;i<6;i++)trace(b,s,`M${w*.075} ${h*(.48+i*.078)} C${w*.3} ${h*(.4+i*.088)} ${w*.55} ${h*(.5+i*.077)} ${w*(.71+.02*i)} ${h*(.58+i*.06)}`,dk,i%2?3:2,.1);
      for(const [r,q] of [[9,6],[4,2.4]])trace(b,s,F.arc(w*.84,h*.7,r,0,6.283,18,q),dk,2.2,.4);
      const X=w*.6,Y=h*.64,r=w*.085,z=s.z(X,Y)+2;b.add(new T.TorusGeometry(r+2,5,10,30),WOOD,{at:v(X,Y,z)});b.add(new T.CylinderGeometry(r,r,3,26),'#ffc23c',{at:v(X,Y,z),turn:[Math.PI/2,0,0],glow:true,plain:true});ball(b,'#fff0a8',X-2,Y+2,z+1.5,r*.6,r*.6,1.4,{glow:true,plain:true});block(b,WOOD,X,Y,z+3,3.4,r*2,3,{plain:true});block(b,WOOD,X,Y,z+3,r*2,3.4,3,{plain:true});yield;
      door(k,w*.22,h*.52,w*.2,h*.4,s,'#c2503a');yield;snow(k,w*.09,h*.33,w*.5,h*.1,-D*.7,D*.62,o.v);snow(k,w*.92,h*.335,w*.06,h*.05,-D*.2,D*.2,2);yield;add(k,`M${w*.03} ${h*.93} L${w*.82} ${h*.93} Q${w*.85} ${h*.96} ${w*.8} ${h*.99} L${w*.05} ${h*.99}Z`,mixed(o.c,-.45),D+2,{round:.2});
    },
    *box(k){
      const {b,w,h,o}=k,no=o.id==='pound',D=Math.min(48,w*.2),f=wall(D);if(!no)chimney(k,w*.74,0,24,h*.2);
      b.add(slab([[w*.065,-h*.985],[w*.94,-h*.975],[w*.955,-h*.18],[w*.05,-h*.2]],D*2),o.c);const dk=mixed(o.c,-.22);for(let x=w*.09;x<w*.92;x+=16.2)trace(b,f,[[x,h*.29],[x+1,h*.97]],dk,1.5,-.2);
      b.add(slab([[w*.018,-h*.28],[w*.988,-h*.255],[w*.98,-h*.085],[w*.01,-h*.12]],D*2+14),no?'#4c4a70':o.d);trace(b,wall(D+7),[[w*.05,h*.15],[w*.6,h*.13]],mixed(no?'#4c4a70':o.d,.35),3.4,.2);
      b.add(slab([[w*.12,-h*.98],[w*.32,-h*.965],[w*.32,-h*.915],[w*.12,-h*.93]],1),'#e9cf9a',{at:[0,0,D+.8]});yield;
      const n=no?0:Math.max(2,Math.round(w/105));for(let i=0;i<n;i++)win(k,w*.12+i*(w*.8)/n+4,h*.38,(w*.8)/n-32,h*.15,f,(i+(o.s||0))%3!==0,i+o.v);yield;
      if(no)for(let i=0;i<2;i++){const x=w*(.13+i*.5)+w*.12,y=h*.4;b.add(slab(arch(w*.17,h*.2),4),'#231f36',{at:v(x,y+h*.17,D+1)});for(const [a,c] of [[-.16,0],[.12,17],[-.04,33]]){b.add(new T.BoxGeometry(w*.28,14,6),['#8a6248','#9a7050'][c?1:0],{at:v(x,y+c,D+6+c*.06),turn:[0,0,-a]});for(const e of [-1,1])ball(b,'#c3c9de',x+e*w*.12*Math.cos(a),y+c+e*w*.12*Math.sin(a),D+10,2.2);}}
      door(k,w*.5-27,h*.63,54,h*.33,f,no?'#5a3a3a':'#8a4a2a');if(o.v%2&&!no)ivy(k,w*.1,h*.42,h*.53,o.v+7,f);yield;
      {const c=el0(46*5,27*5),g=c.getContext('2d');g.scale(5,5);g.fillStyle='#fff3dc';g.fillRect(0,0,46,27);text(g,String(34+(o.s||0)),23,14,16,INK,null);const m=new Batch().add(slab([[-23,-13.5],[23,-13.5],[23,13.5],[-23,13.5]],2),'#fff3dc').build({map:new T.CanvasTexture(c)});m.position.set((k.flip?w-w*.83:w*.83)-w/2,h-h*.84,D+1.6);m.rotation.z=.09;k.signs.push(m);}
      snow(k,w*(no?.5:.03),h*(no?.09:.1),w*(no?.46:.6),h*.06,-D-4,D+5,o.v);yield;snow(k,w*(no?.05:.66),h*.094,w*(no?.36:.31),h*.04,-D-2,D*.4,o.v+3);if(o.sign){for(const q of [-1,1])cord(b,INKC,[[w/2+q*w*.22,h*.27,D+8],[w/2+q*w*.22,h*.45,D+9]],3);sign(k,o.sign,w/2,h*.53,w*.62,o.sc,24,D+13);}
    },
    *heel(k){
      const {b,w,h}=k,D=w*.13;const s=puff(`M${w*.09} ${h*.97} L${w*.17} ${h*.97} L${w*.25} ${h*.53} Q${w*.42} ${h*.6} ${w*.56} ${h*.86} Q${w*.64} ${h*.98} ${w*.97} ${h*.97} Q${w*1.01} ${h*.83} ${w*.8} ${h*.71} Q${w*.6} ${h*.51} ${w*.46} ${h*.29} Q${w*.33} ${h*.1} ${w*.13} ${h*.19} Q${w*.01} ${h*.31} ${w*.09} ${h*.6}Z`,D,{round:.42,step:5});b.add(s.g,'#e2314f');yield;
      decal(b,s,`M${w*.36} ${h*.21} Q${w*.52} ${h*.42} ${w*.74} ${h*.665} Q${w*.56} ${h*.51} ${w*.36} ${h*.21}Z`,'#ff8a94',{line:0,off:1.4});decal(b,s,`M${w*.075} ${h*.31} Q${w*.06} ${h*.42} ${w*.09} ${h*.52} Q${w*.1} ${h*.4} ${w*.075} ${h*.31}Z`,'#ff8a94',{line:0,off:1.4});stitches(k,s,`M${w*.15} ${h*.215} Q${w*.31} ${h*.14} ${w*.43} ${h*.3} Q${w*.58} ${h*.54} ${w*.78} ${h*.73} Q${w*.93} ${h*.82} ${w*.95} ${h*.93}`,'#ffd0c0',3.2);yield;
      win(k,w*.16,h*.29,w*.11,h*.085,s,1,0);win(k,w*.31,h*.36,w*.1,h*.08,s,1,0);win(k,w*.47,h*.52,w*.09,h*.075,s,1,0);yield;
      const f=wall(D*.9);block(b,'#ffc85a',w*.39,h*.815,0,w*.32,h*.33,D*1.8);for(let i=0;i<4;i++)block(b,i%2?'#e8a93c':'#fff0cf',w*.27+i*w*.08,h*.67,D*.9+4,w*.08,12,14);for(const x of [.245,.535]){b.add(new T.CylinderGeometry(9,11,h*.29,18),'#fff0cf',{at:v(w*x,h*.83,D*.9+4)});block(b,'#e8a93c',w*x,h*.965,D*.9+4,28,10,28);}door(k,w*.31,h*.745,w*.16,h*.225,f,'#5a2a6b');yield;
      for(let i=0;i<5;i++){const x=w*(.645+i*.067),z=D*.95+(i%2)*10;for(let j=0;j<3+i%2;j++)b.add(new T.CylinderGeometry(w*.025,w*.025,7,22),j%2?'#ffdb62':'#ffc52e',{at:v(x+(j%2)*2,h*.965-j*8,z)});}
      const c=add(k,`M${w*.1} ${h*.14} L${w*.09} ${h*.03} L${w*.145} ${h*.075} L${w*.19} ${h*.005} L${w*.235} ${h*.07} L${w*.29} ${h*.02} L${w*.285} ${h*.135}Z`,'#ffc52e',22,{round:.3});for(const [x,y] of [[.09,.03],[.19,.008],[.29,.022]])ball(b,'#fff0b0',w*x,h*y,0,6,6,6);for(const q of [.14,.19,.24])ball(b,q===.19?'#5fd0e8':'#e2314f',w*q,h*.105,c.z(w*q,h*.105)+2,6,6,4.4);yield;
      snow(k,w*.7,h*.672,w*.1,16,-D*.5,D*.3,3);snow(k,w*.14,h*.185,w*.08,10,-D*.5,D*.3,5);snow(k,w*.86,h*.775,w*.08,10,-D*.4,D*.4,7);for(const x of [.2,.6])cord(b,'#8a5227',[[w*x,h*.66,D*.6],[w*x,h*.66,D+12]],8);sign(k,'ТҮРЭЭСИЙН БАХ',w*.4,h*.64,w*.62,'#c98a22',24,D+20);
    },
    *junk(k){
      const {b,w,h,o}=k,R=seeded(o.s*91+5),C=['#c25a3a','#3f84c9','#4a9a62','#d9a63a','#6a6c96','#a85a92','#d9486a','#7a5236'],L=[],kinds=shoes();
      for(let i=0;i<Math.round(w*h/1050);i++){const x=R()*2-1,top=Math.pow(1-Math.abs(x),.62)*(.84+.16*Math.sin(x*5+o.s));L.push([w/2+x*w*.44,h-10-R()*top*(h-52),(R()-.5)*2.6,1-Math.abs(x)]);}
      L.sort((a,c)=>a[1]-c[1]);add(k,`M${w*.09} ${h-3} Q${w*.2} ${h*.42} ${w*.5} ${h*.34} Q${w*.8} ${h*.42} ${w*.91} ${h-3}Z`,'#4a3b52',9,{z:-22});yield;
      for(let i=0;i<L.length;i++){const q=L[i],t=(q[1]/h),kind=R()*3|0,size=.98+R()*.5,col=C[R()*8|0],at=v(q[0],q[1],-22+t*62*(.35+q[3]*.65)+R()*8),turn=[(R()-.5)*.5,(R()-.5)*.8,-q[2]];for(const [g,c,plain] of kinds[kind])b.add(g,c||col,{at,turn,size,plain});if(i%9===8)yield;}
      for(let i=0;i<3;i++){const q=L[(i*7+2)%L.length];snow(k,q[0]-22,q[1]-26,44,8,0,26,i);}yield;snow(k,w*.22,h-12,w*.24,4,20,48,2);snow(k,w*.6,h-11,w*.22,4,18,46,4);
    }
  };
  let shoeKinds;const shoes=()=>shoeKinds||(shoeKinds=[
    [[puff('M-22 6 L-22 -34 Q-12 -39 -2 -34 L0 -14 Q22 -12 24 6Z',11,{round:.4}).g,0],[puff('M-25 4 L27 4 L27 12 L-25 12Z',12.5,{round:.2}).g,'#4a2a20'],...[0,1,2].map(i=>[K.tube([v(-9,-29+i*8,10),v(0,-27+i*8,9)],1.6,5),'#ffe9b8',true])],
    [[puff('M-28 6 Q-30 -14 -20 -18 Q-10 -8 0 -14 Q12 -2 26 0 Q32 2 30 8Z',11.5,{round:.4}).g,0],[puff('M-30 4 L32 4 L32 13 L-30 13Z',13,{round:.2}).g,'#fff3dc']],
    [[puff('M-10 -30 L10 -30 L11 -8 Q28 -6 27 5 Q14 13 -8 6Z',9.5).g,0],[puff('M-13 -37 L13 -37 L13 -27 L-13 -27Z',11,{round:.3}).g,'#fff3dc']]
  ]);

  // Renders a finished model into a canvas with the painter's own origin, then frees the graphics memory.
  function still(group,box,px,pitch,ink=2.7){
    const w=Math.round((box.r-box.l)*px),h=Math.round((box.t+box.b)*px),r=K.shoot(group,box,px,pitch,ink),c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(K.canvas,0,r.sy,r.w,r.h,0,0,w,h);
    group.traverse(o=>{if(!o.geometry)return;o.geometry.dispose();const m=o.material;m.uniforms?.map?.value?.dispose();m.dispose();});return c;
  }
  const solid=new Map(),plot=b=>({l:-b.w/2-24,r:b.w/2+24,t:b.h+20,b:28}),PX=2.4;
  function* steps(b){
    if(b.k==='stall'){const m=Places.stall(b);yield;m.move();solid.set(b,still(m.group,plot(b),PX,.3));return;}
    const k={b:new Batch(),w:b.w,h:b.h,o:b,signs:[],flip:!!b.f};yield* build[b.k](k);
    const g=new T.Group(),m=k.b.build();m.position.set((b.f?1:-1)*b.w/2,b.h,0);if(b.f)m.scale.x=-1;g.add(m,...k.signs);g.rotation.y=-.2;yield;solid.set(b,still(g,plot(b),PX,.27));
  }
  BLD.forEach((b,i)=>{if(b.id!=='stall')Models.plan('house'+i,()=>steps(b));});
  let listing=false;const base=MapUI.base;MapUI.base=function(){listing=true;try{return base.call(this);}finally{listing=false;}}; // the small map keeps its painted icons
  const before=World.house;
  World.house=function(b){const old=before.call(this,b);if(listing||b.id==='stall')return old;return Models.use('house'+BLD.indexOf(b),cx,1)?solid.get(b):old;};
  return {still,solid,snow,win,door,stitches,LEAF,mixed,steps,build};
})();
