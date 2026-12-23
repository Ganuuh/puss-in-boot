// ---------- washing: he lifts a paw, licks it, then wipes his face and ear ----------
const WASH=3.4; let WP=null;
function washParts(){ if(WP)return WP; const L=LOOK.hero, k=el0(...ART.sit.slice(0,2)), g=k.getContext('2d'); g.drawImage(IMG.sit,0,0,k.width,k.height);
  g.globalCompositeOperation='destination-out'; g.fill(poly([[-5,-5],[k.width,-5],[k.width,196],[300,200],[262,208],[222,204],[190,197],[150,165],[-5,165]])); g.fill(poly([[238,300],[250,278],[276,262],[320,262],[320,k.height],[256,k.height],[256,376],[246,356],[240,330]])); g.globalCompositeOperation='source-over';
  g.strokeStyle=INK; g.lineWidth=5; g.lineCap='round'; g.beginPath(); g.moveTo(279,258); g.quadraticCurveTo(270,284,240,300); g.lineTo(241,330); g.lineTo(247,356); g.stroke();
  const hat=part('b_idle',[[-5,-5],[380,-5],[380,100],[338,147],[322,128],[300,104],[262,97],[210,100],[150,110],[146,140],[140,170],[152,190],[160,216],[100,216],[50,185],[-5,170]]), boots=part('b_idle',[[130,384],[222,372],[228,384],[236,386],[300,370],[312,400],[360,400],[360,475],[130,475]]);
  return WP={L,hat,boots,body:k,head:blank(part('walk1',P4.head))}; }
function drawWash(c,x,y,s,q){ // q = seconds since he started
  const W_=washParts(),L=W_.L, up=soft(q/.35)*(1-soft((q-3)/.35)), licking=q>.4&&q<2.05, wiping=clamp01((q-2.05)/.18)*(1-clamp01((q-2.95)/.15)), ph=(q-.4)/.33, st=licking?(Math.sin(ph*Math.PI*2-Math.PI/2)+1)/2:0, wp=(1-Math.cos((q-2.05)/.45*Math.PI*2))/2*wiping;
  if(isBoss()){ c.save(); c.translate(x+178*s,y+6); c.scale(s*.42,s*.42); c.drawImage(W_.boots,-245,-466); c.translate(4,-86); c.rotate(-.06); c.drawImage(W_.hat,-215,-205); c.restore(); } // the boss takes his hat and boots off first
  c.save(); c.translate(x,y); c.scale(s*.49,s*.49); c.translate(-215,-ART.sit[1]+5); c.imageSmoothingQuality='high'; c.lineJoin=c.lineCap='round';
  c.fillStyle='#e8822c'; c.beginPath(); c.ellipse(240,208,34,27,0,0,7); c.fill(); c.drawImage(W_.body,0,0);
  const lick=[lerp(344,336,st),lerp(238,216,st)], wipe=[lerp(352,300,wp),lerp(168,62,wp)], rest=[272,372];
  const hand=[lerp(rest[0],lerp(lick[0],wipe[0],wiping),up),lerp(rest[1],lerp(lick[1],wipe[1],wiping),up)], el_=[lerp(276,lerp(322,356,wiping),up),lerp(318,lerp(292,236,wiping),up)];
  const nod=licking?lerp(7,-5,st):wiping*lerp(4,13,wp), rot=(licking?lerp(.13,.03,st):.02+wiping*lerp(.03,.15,wp))*up;
  const head=()=>{ neckerchief(c,q); c.save(); c.translate(250,195+nod*up); c.rotate(rot); c.translate(-250,-195); c.drawImage(W_.head,0,0); face(c,L,Object.assign({},REST,{lid:up>.5?1:.1,mouth:licking?'none':'smile',brow:0}));
    if(licking){ const l=lerp(20,42,st); c.fillStyle='#b0434f'; c.strokeStyle=INK; c.lineWidth=3.6; c.beginPath(); c.ellipse(339,181,13,8,0,0,7); c.fill(); c.stroke(); const P=new Path2D(`M328 180 Q326 ${180+l*.8} ${lerp(336,342,st)} ${182+l} Q353 ${180+l*.9} 350 180Z`); c.fillStyle='#f58ea0'; c.fill(P); c.stroke(P); c.strokeStyle='#cf6277'; c.lineWidth=2.4; c.beginPath(); c.moveTo(339,184); c.lineTo(340,176+l*.8); c.stroke(); } c.restore(); };
  const arm=()=>{ const p=bend([262,262],el_,hand,[25,24,21,18]); furry(c,chain(p),p,L,9); c.save(); c.beginPath(); c.arc(254,258,25,0,7); c.fillStyle=L.b; c.fill(); c.restore(); paddle(c,hand[0],hand[1],Math.atan2(hand[1]-el_[1],hand[0]-el_[0]),2,licking?0:0,Object.assign({},L,{l:'#ffd9a8'})); };
  if(wiping>.02){ head(); arm(); } else { arm(); head(); }
  c.restore();
  const b=clamp01(q*2)*clamp01((WASH-q)*2.5); for(let i=0;i<7;i++){ const u=(q*.75+i*.37)%1,X=x+(Math.sin(i*2.4)*78+12)*s,Y=y+(-60-u*120)*s; c.globalAlpha=b*(1-u)*.95; c.beginPath(); c.arc(X,Y,(4+(i%3)*2.5)*s*1.3,0,7); c.fillStyle='#bfe6ff'; c.fill(); c.strokeStyle='#fff'; c.lineWidth=2; c.stroke(); } c.globalAlpha=1;
  if(q>2.7)for(let i=0;i<4;i++){ const a=i*1.6+q*2; c.globalAlpha=clamp01((q-2.7)*4)*clamp01((WASH-q)*4); text(c,'✨',x+Math.cos(a)*74*s,y-(120+Math.sin(a)*52)*s,24,'#fff',null); } c.globalAlpha=1; }
