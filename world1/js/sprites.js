// The hero, drawn from the cat art in art.js. On the street he walks on four feet; once he earns the boots he stands up.
// drawCat() in cats.js calls drawHero(); if the art cannot load, the old vector hero is used instead.
const IMG={}, PART={}; let heroReady=false;
const poly=(a)=>{ const q=new Path2D(); a.forEach(([x,y],i)=>i?q.lineTo(x,y):q.moveTo(x,y)); q.closePath(); return q; };
// Cuts one body part out of a picture. fade:[y0,y1] softens the top edge so the joint does not show. line = outline for the cut edge.
function part(img,pts,o={}){
  const src=typeof img==='string'?IMG[img]:img, [w,h]=ART[img]||[img.width,img.height], k=el0(w,h), g=k.getContext('2d'); g.save(); g.clip(poly(pts)); g.drawImage(src,0,0,w,h); g.restore();
  if(o.line){ g.save(); g.lineWidth=5; g.lineCap=g.lineJoin='round'; g.strokeStyle='#150c0a'; g.beginPath(); o.line.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y)); g.stroke(); g.restore(); }
  if(o.fade){ g.globalCompositeOperation='destination-in'; const f=g.createLinearGradient(0,o.fade[0],0,o.fade[1]); f.addColorStop(0,'#0000'); f.addColorStop(1,'#000'); g.fillStyle=f; g.fillRect(0,0,w,h); }
  if(o.dark){ g.globalCompositeOperation='source-atop'; g.fillStyle=`rgba(70,25,10,${o.dark})`; g.fillRect(0,0,w,h); }
  return k;
}
function el0(w,h){ const k=document.createElement('canvas'); k.width=w; k.height=h; return k; }
const P4={ // coordinates are pixels in the walk1 picture
  head:[[150,-5],[425,-5],[425,186],[345,208],[300,210],[222,205],[190,199],[150,165]],
  tail:[[-5,295],[105,300],[125,285],[142,275],[150,300],[143,336],[105,353],[60,382],[-5,375]],
  body:[[180,176],[300,176],[314,250],[298,274],[285,300],[262,312],[242,303],[205,306],[196,320],[170,326],[145,318],[134,300],[110,262],[140,222]],
  belly:[[290,287],[280,302],[262,311],[242,303],[205,306],[196,319],[170,325],[146,316]],
  fore:[[232,250],[250,238],[275,243],[290,268],[306,305],[330,338],[365,342],[370,365],[347,390],[318,394],[298,378],[285,352],[262,334],[246,314],[238,290]],
  hind:[[133,300],[140,278],[158,262],[180,262],[200,272],[209,300],[206,332],[190,346],[172,356],[178,402],[113,402],[113,370],[128,338],[142,332],[138,315]]
};
const PB={ // pixels in the b_walk1 picture
  body:[[-5,-5],[377,-5],[377,342],[288,342],[204,346],[188,350],[176,370],[150,372],[136,400],[116,430],[-5,440]], // the tail stays on the body
  back:[[178,330],[234,330],[232,374],[207,410],[218,440],[214,462],[126,462],[126,425],[142,374],[165,364]],
  fore:[[203,330],[285,330],[312,362],[314,398],[340,374],[376,376],[372,428],[312,462],[262,462],[262,425],[243,390],[225,381],[205,368]]
};
function buildParts(){
  PART.far=part('walk1',P4.fore,{fade:[244,268],dark:.3}); PART.fore=part('walk1',P4.fore,{fade:[240,262]});
  PART.farH=part('walk1',P4.hind,{fade:[264,290],dark:.3}); PART.hind=part('walk1',P4.hind,{fade:[262,284]});
  PART.body=part('walk1',P4.body,{line:P4.belly}); PART.tail=part('walk1',P4.tail); PART.head=part('walk1',P4.head);
  PART.mad=part('hit',[[156,-5],[437,-5],[437,182],[362,196],[330,208],[300,207],[276,192],[245,184],[214,180],[196,166],[165,152],[156,135]]);
  for(const k in PB) PART['b_'+k]=part('b_walk1',PB[k]);
}
function spin(c,img,px,py,a,dx=0,dy=0,sy=1){ c.save(); c.translate(px+dx,py+dy); c.rotate(a); c.scale(1,sy); c.drawImage(img,(img.ox||0)-px,(img.oy||0)-py); c.restore(); }
// One leg's swing. f runs 0..1: on the ground it slides back evenly, then lifts and swings forward.
function step(f){ f=((f%1)+1)%1; const D=.62; if(f<D)return [1-2*f/D,0]; const q=(f-D)/(1-D); return [-Math.cos(q*Math.PI),Math.sin(q*Math.PI)]; }
// A single boot follows the near forepaw through the walk cycle.
function neckerchief(c,T,col='#1fa39a'){
  const mended=col==='#1fa39a'&&S.gm>=3;
  c.save(); c.lineJoin='round'; c.strokeStyle='#150c0a'; c.lineWidth=5; c.fillStyle=mended?'#a72b42':'#14766f'; for(const[a,b]of[[0,0],[10,14]]){ const w=Math.sin(T*5+a)*7, q=new Path2D(`M196 ${196+b} Q160 ${188+b+w} 122 ${204+b*1.6+w} L132 ${222+b*1.4+w} Q168 ${212+b-w*.4} 200 ${212+b}Z`); c.fill(q); c.stroke(q); } if(mended){
    c.save(); c.translate(149,225+Math.sin(T*5+10)*7); c.rotate(-.18);
    rr(c,-16,-12,32,24,4,'#ffc24a',3);
    c.strokeStyle='#fff4cf'; c.lineWidth=3; c.setLineDash([4,3]); c.strokeRect(-13,-9,26,18); c.restore();
  }
  c.fillStyle=mended?'#e64047':col; const n=new Path2D('M190 186 Q250 226 330 196 Q336 214 322 224 Q250 254 188 212 Q182 198 190 186Z'); c.fill(n); c.stroke(n); c.fillStyle='#fff3'; for(const[x,y]of[[222,216],[254,226],[288,222]]){ c.beginPath(); c.arc(x,y,5,0,7); c.fill(); } c.restore(); }
function heroSit(c,T,pose){ const W_=washParts(),L=LOOK.hero; c.save(); c.translate(-215,-ART.sit[1]+5); c.lineJoin=c.lineCap='round'; c.fillStyle='#e8822c'; c.beginPath(); c.ellipse(240,208,34,27,0,0,7); c.fill(); c.drawImage(W_.body,0,0); const h=[272,372],e=[276,318],p=bend([262,262],e,h,[25,24,21,18]); furry(c,chain(p),p,L,9); c.beginPath(); c.arc(254,258,25,0,7); c.fillStyle=L.b; c.fill(); paddle(c,h[0],h[1],Math.atan2(h[1]-e[1],h[0]-e[0]),2,0,Object.assign({},L,{l:'#ffd9a8'})); c.save(); c.translate(0,4); neckerchief(c,T); c.restore(); if(S.boot)firstBoot(c,278,395,.78,T,false); c.save(); c.translate(250,195+Math.sin(T*2.4)*2); c.rotate(-.05+Math.sin(T*1.3)*.035); c.translate(-250,-195); c.drawImage(W_.head,0,0); face(c,L,heroMood(T,pose)); levelLook(c); c.restore(); c.restore(); }
// He grins, winks now and then, and only looks sad when he is really hungry.
function heroMood(T,pose={}){ const w=(T%4.6)<.13?1:0; return Object.assign({},REST,{look:.25,brow:.12,lid:w||.06,mouth:'smile'},pose.mouth==='sad'?{mouth:'sad',lid:w||.3,brow:-.35}:pose.mouth==='flat'?{mouth:'flat',lid:w||.35}:pose.mouth==='open'?{mouth:'open',lid:0,brow:.1}:pose.mouth==='smirk'||(T%11)>7?{mouth:'smirk',lid:w||.24,brow:.3}:{}); }
function fourLegs(c,m,amt,T,mad,P=PART,face,neck){ // m = distance phase in radians, amt = 0 standing .. 1 walking
  const u=m/(Math.PI*2), bob=Math.sin(m*2)*2.4*amt+Math.sin(T*2.6)*.9*(1-amt), tilt=.1+Math.sin(m*2+.6)*.018*amt;
  const leg=(img,px,py,mid,rng,ph,dx,dy)=>{ const [s,up]=step(u+ph); const angle=mid-s*rng*amt, stretch=1-up*.16*amt;
    spin(c,img,px,py,angle,dx,dy+bob,stretch);
    if((img===P.fore&&S.boot||img===P.far&&S.pair)&&P===kit('hero')){
      c.save(); c.translate(px+dx,py+dy+bob); c.rotate(angle); c.scale(1,stretch);
      c.translate(345-px,391-py); c.rotate(-.58); firstBoot(c,0,0,.85,T,false); c.restore();
    } };
  leg(P.farH,168,295,-.16,.36,.5,16,-10); leg(P.far,258,262,.6,.4,.75,16,-3);
  c.save(); c.translate(250,262+bob); c.rotate(tilt); c.translate(-250,-262);
  spin(c,P.tail,138,306,.12+Math.sin(T*2.2)*.09+Math.sin(m)*.06*amt); const me=P===kit('hero'), vb=me&&vestOn(); c.drawImage(vb?vestBody(vb,P.body):P.body,P.body.ox||0,P.body.oy||0); c.restore();
  leg(P.hind,168,295,-.16,.36,0,0,-7); leg(P.fore,258,262,.6,.4,.25,0,0); if(me&&swordOn()){ c.save(); c.translate(252,244+bob); c.rotate(3.3+Math.sin(m*2)*.03*amt); sword(c,swordOn(),0,0,1.4); c.restore(); }
  const hb=bob*.6+Math.sin(m*2-.7)*1.6*amt; if(mad)spin(c,P.mad,250,190,.02+Math.sin(T*6)*.012,2,11+hb); else { c.save(); c.translate(252,199+hb); c.rotate(.02+Math.sin(m*2)*.012*amt); c.translate(-250,-195); if(neck){ c.save(); c.translate(0,-2); neckerchief(c,T,neck); c.restore(); } c.drawImage(P.head,P.head.ox||0,P.head.oy||0); if(face)face(c); if(me)levelLook(c); c.restore(); }
}
function twoLegs(c,m,amt,T){
  const s=Math.sin(m)*amt, bob=-Math.abs(Math.cos(m))*5*amt+Math.sin(T*2.4)*1.2*(1-amt);
  c.lineCap='round'; for(const[w,col]of[[50,'#150c0a'],[40,'#ef8527']]){ c.strokeStyle=col; c.lineWidth=w; c.beginPath(); c.moveTo(116,396+bob); c.quadraticCurveTo(160,392+bob,192,352+bob); c.stroke(); } // tail root behind the legs
  spin(c,PART.b_fore,248,344,.2-s*.27,-4,bob*.6,1-Math.max(0,Math.cos(m))*.07*amt); spin(c,PART.b_back,200,344,-.04+s*.27,2,bob*.6,1-Math.max(0,-Math.cos(m))*.07*amt);
  c.save(); c.translate(200,344+bob); c.rotate(s*.02); c.translate(-200,-344); const vb=vestOn(); c.drawImage(vb?vestBody(vb,PART.b_body,1):PART.b_body,0,0); if(swordOn()){ c.save(); c.translate(196,322); c.rotate(2.72); sword(c,swordOn(),0,0,1.5); c.restore(); } c.restore();
}
// o.act: walk, fight, hit, duck, sit, sleep, out. o.m = walking phase, o.tilt / o.sq = lean and squash for dancing.
const STILL={sit:['sit',215],hit:['hit',215],duck:['duck',235],sleep:['sleep',190],out:['sleep',190],b_sit:['b_idle',190],b_hit:['b_hit',200],b_duck:['b_duck',200],b_sleep:['b_out',185],b_out:['b_out',185]};
function drawHero(c,x,y,s,o){
  const T=o.t||0, b=!!o.boss, act=o.act||'sit', k=s*(b?.5:.49), move=act==='walk'||act==='fight';
  c.save(); c.translate(x,y); if(!o.noShadow){ c.fillStyle='rgba(20,14,50,.24)'; c.beginPath(); c.ellipse(0,0,(b?52:66)*s,11*s,0,0,7); c.fill(); }
  c.scale(k*(o.flip?-1:1),k); if(o.tilt)c.rotate(o.tilt); if(o.sq)c.scale(1+o.sq*.1,1-o.sq*.1); c.imageSmoothingQuality='high';
  if(move){ if(b){ c.translate(-215,-456); twoLegs(c,o.m||0,o.amt==null?1:o.amt,T); } else { c.translate(-225,-396); fourLegs(c,o.m||0,act==='fight'?0:o.amt==null?1:o.amt,T,false,kit('hero'),h=>face(h,LOOK.hero,act==='fight'?Object.assign({},REST,{mouth:(o.pose||{}).mouth==='open'?'open':'smirk',brow:.55,lid:.26,look:.6}):heroMood(T,o.pose)),LOOK.hero.scarf); } }
  else if(act==='duck'&&!b){ c.scale(1.07,.8+Math.sin(T*5)*.008); c.translate(-225,-396); fourLegs(c,.55,.55,T,false,kit('hero'),h=>face(h,LOOK.hero,Object.assign({},REST,{mouth:(o.pose||{}).mouth==='open'?'open':'smirk',brow:.35,lid:.2,look:.7})),LOOK.hero.scarf); }
  else if(act==='hit'&&!b){ const i=posePic('hero','hit'); c.translate(-STILL.hit[1],-i.height+5); c.drawImage(i,0,0); c.save(); c.translate(6,-12); neckerchief(c,T); c.restore(); c.drawImage(PART.mad,0,0); }
  else if(act==='sit'&&!b){ const br=Math.sin(T*2.4)*.01; c.scale(1-br*.4,1+br); heroSit(c,T,o.pose); }
  else { const [n,ax]=STILL[(b?'b_':'')+act], [w,h]=ART[n], br=Math.sin(T*2.4)*(act==='sleep'?.022:.01); c.scale(1-br*.4,1+br); c.drawImage(IMG[n],-ax,-h+5,w,h); }
  c.restore();
}
// Close-up for the talking scenes: hat faces once he is the boss, the street face before that.
function heroFace(mood,size,boss){
  const v=document.createElement('canvas'); v.width=v.height=size*2; v.style.width=v.style.height=size+'px'; const g=v.getContext('2d'); g.imageSmoothingQuality='high';
  if(boss){ const n='f_'+mood,[w,h]=ART[n],k=size*2/Math.max(w,h); g.drawImage(IMG[n],(size*2-w*k)/2,size*2-h*k,w*k,h*k); return v; }
  if(mood!=='sleep')return crewFace('hero',size,{happy:{mouth:'smile',lid:0,brow:.1},smug:{mouth:'smirk',lid:.25,brow:.3},angry:{mouth:'angry',lid:.28,brow:.6},sad:{mouth:'sad',lid:.25,brow:-.4}}[mood]||{mouth:'smile'});
  const [n,sx,sy,sw]=mood==='angry'?['hit',152,0,262]:mood==='sleep'?['sleep',140,0,240]:['sit',140,0,272]; const m=g.createLinearGradient(0,size*1.72,0,size*2); g.drawImage(IMG[n],sx,sy,sw,sw,0,size*.06,size*2,size*2);
  g.globalCompositeOperation='destination-in'; m.addColorStop(0,'#000'); m.addColorStop(1,'#0000'); g.fillStyle=m; g.fillRect(0,0,size*2,size*2); return v;
}
(function(){ const names=Object.keys(ART); Promise.all(names.map(n=>new Promise((ok,no)=>{ const i=new Image(); i.onload=ok; i.onerror=no; i.src=ART[n][2]; IMG[n]=i; }))).then(()=>{ buildParts(); heroReady=true; }).catch(()=>{}); })();

// Coordinates follow the hero's head rig, including its tilt and mirrored direction.
function levelLook(c){
  const lv=level();
  if(lv<2)return;
  c.save();
  const trim=['','','#83e4dc','#6bbafa','#b598ff','#ff989a','#ffcb61','#ffe080','#ffd04a','#69f1bb'][Math.min(9,lv)];
  if(lv>=4){
    blob(c,'M184 81 Q246 43 362 69 L369 90 Q265 72 191 105Z',lv>=7?'#67294e':'#25486c',5);
    c.strokeStyle=trim;c.lineWidth=6;c.beginPath();c.moveTo(192,96);c.quadraticCurveTo(267,64,365,83);c.stroke();
  }
  if(lv>=5){
    blob(c,'M205 91 Q150 76 143 21 Q201 29 205 91Z',trim,5);
    if(lv>=6)blob(c,'M212 85 Q182 36 209 2 Q239 46 212 85Z','#ef6547',5);
  }
  if(lv>=7){
    blob(c,'M269 65 L294 38 L320 64 L297 94Z',trim,5);
    disc(c,295,66,10,12,lv>=8?'#61fce2':'#b14a72',3);
  }
  if(lv>=9){
    for(const x of [239,330]){
      c.save();c.translate(x,66);c.rotate(x<270?-.54:.54);
      blob(c,'M0 0 Q-37 -26 0 -67 Q35 -26 0 0Z','#46cd95',5);
      line(c,[[0,-8],[0,-45]],2,'#ffed9b');c.restore();
    }
  }
  disc(c,194,101,17,17,'#fac758',5);
  disc(c,194,101,10,10,trim,2);
  if(lv>=3)blob(c,'M194 116 L205 133 L194 152 L182 133Z',trim,4);
  c.restore();
}
