// Vector cat rig. Origin = between the feet, y goes up as negative. About 195 units tall.
const OUT = '#150c0a'; // the same ink as the cat
const CATS = {
  hero:  {fur:'#f39a3d',shade:'#d3732a',light:'#ffc37a',belly:'#ffe6c4',eye:'#7fd36b',stripe:'#c9601f',ear:'#ff9fa0',tabby:1,torn:1,bandage:1},
  har:   {fur:'#2f2748',shade:'#1f1934',light:'#5d4e8c',belly:'#3a3158',eye:'#ffc83a',stripe:'#2f2748',ear:'#6b4b78',lanky:1,muz:'#3a3158',tuft:1},
  guuba: {fur:'#fff6ee',shade:'#e3d0cc',light:'#ffffff',belly:'#ffffff',eye:'#3b2a35',stripe:'#5d5261',ear:'#ffb0b5',kitten:1,cap:'#6b5f6e',darkEye:1},
  tough: {fur:'#8d93a6',shade:'#696f86',light:'#b9bfd0',belly:'#c9cedb',eye:'#ffd34d',stripe:'#565c74',ear:'#e79aa5',tabby:1,scar:1},
  gang1: {fur:'#7d8296',shade:'#5b6078',light:'#abb0c4',belly:'#b9becd',eye:'#ffb52e',stripe:'#474c63',ear:'#d98894',tabby:1,fat:1,scar:1,chain:1},
  thin:  {fur:'#e9d3b4',shade:'#c9ab86',light:'#fff0da',belly:'#f6e8d2',eye:'#5cc4ff',stripe:'#7a5844',ear:'#7a5844',mask:'#7a5844'},
  gang2: {fur:'#f0dcc0',shade:'#cfb08b',light:'#fff4e2',belly:'#f8ecd8',eye:'#5cc4ff',stripe:'#6b4a3a',ear:'#6b4a3a',mask:'#6b4a3a',lanky:1,glasses:1,overalls:'#3f6fb5'},
  white: {fur:'#eef1fa',shade:'#c3cae0',light:'#ffffff',belly:'#ffffff',eye:'#58b8ff',stripe:'#cfd6e8',ear:'#f2a9b8',track:'#2b2f45'},
  gang3: {fur:'#f4f6fd',shade:'#c7cee4',light:'#ffffff',belly:'#ffffff',eye:'#3aa5ff',stripe:'#cfd6e8',ear:'#f2a9b8',fat:.6,track:'#23263a',collar:1,chain:1}
};
CATS.sarnai=CATS.white; CATS.dorj=CATS.tough; CATS.kid1=CATS.hero; CATS.kid2=CATS.kid3=CATS.guuba; // only used if the painted art fails to load
const REST = {lx:-43,ly:-52,lex:-47,ley:-82,rx:43,ry:-52,rex:47,rey:-82,hx:0,hy:0,hr:0,sway:0,sq:0,ll:0,lr:0,lid:.12,brow:0,look:0,mouth:'smile',hl:'paw',hr_:'paw'};
function mixPose(a,b,k){
  const o={}; a=Object.assign({},REST,a); b=Object.assign({},REST,b);
  for(const q in b) o[q]= typeof b[q]==='number' ? a[q]+(b[q]-a[q])*k : (k>.45?b[q]:a[q]);
  return o;
}
function limb(c,x0,y0,ex,ey,x1,y1,w,col,hi){
  const cx=2*ex-(x0+x1)/2, cy=2*ey-(y0+y1)/2;
  c.lineCap='round'; c.beginPath(); c.moveTo(x0,y0); c.quadraticCurveTo(cx,cy,x1,y1);
  c.strokeStyle=OUT; c.lineWidth=w+9; c.stroke(); c.strokeStyle=col; c.lineWidth=w; c.stroke();
  if(hi){ c.save(); c.translate(-w*.2,-w*.14); c.strokeStyle=hi; c.globalAlpha=.55; c.lineWidth=w*.26; c.stroke(); c.restore(); }
}
function shape(c,p,base,shade,light,dx=-6,dy=-5){
  c.save(); c.clip(p); c.fillStyle=shade; c.fill(p);
  c.translate(dx,dy); c.fillStyle=base; c.fill(p);
  if(light){ c.translate(-dx*1.55,-dy*1.7); c.strokeStyle=light; c.lineWidth=5; c.globalAlpha=.55; c.translate(-1,-1); c.stroke(p); }
  c.restore(); c.strokeStyle=OUT; c.lineWidth=4.5; c.lineJoin='round'; c.stroke(p);
}
function hand(c,x,y,ang,type,k,human){
  c.save(); c.translate(x,y);
  if(!human||type==='paw'){
    c.beginPath(); c.ellipse(0,0,12,11,0,0,7); c.fillStyle=k.paw||k.belly; if(human)c.fillStyle=k.fur; c.fill(); c.strokeStyle=OUT; c.lineWidth=4; c.stroke();
    c.lineWidth=2; c.beginPath(); c.moveTo(-3.5,4); c.lineTo(-3.5,9); c.moveTo(3.5,4); c.lineTo(3.5,9); c.stroke(); c.restore(); return;
  }
  c.rotate(ang); const f=k.belly, tip='#8f6f8e'; c.lineCap='round';
  if(type==='fist'){
    c.beginPath(); c.ellipse(3,0,13,12,0,0,7); c.fillStyle=f; c.fill(); c.strokeStyle=OUT; c.lineWidth=4; c.stroke();
    c.strokeStyle=k.light; c.lineWidth=2; c.beginPath(); for(let i=-1;i<2;i++){c.moveTo(6,i*6);c.lineTo(14,i*5);} c.stroke();
  } else {
    const fan = type==='open'? .42 : .13, len = type==='open'? 24 : 26;
    const fs=[[-1.5,len-3],[-.5,len],[.5,len],[1.5,len-4]];
    const draw=(w,col)=>{ c.strokeStyle=col; c.lineWidth=w; c.beginPath();
      fs.forEach(([i,l])=>{ c.moveTo(4,i*4.2); c.lineTo(4+Math.cos(i*fan)*l, i*4.2+Math.sin(i*fan)*l); });
      if(type==='open'){ c.moveTo(0,-6); c.lineTo(5,-20);} c.stroke(); };
    draw(11,OUT); c.beginPath(); c.arc(0,0,12.5,0,7); c.fillStyle=OUT; c.fill(); draw(5.6,f);
    c.beginPath(); c.arc(0,0,9,0,7); c.fillStyle=f; c.fill();
    c.fillStyle=tip; fs.forEach(([i,l])=>{ c.beginPath(); c.arc(4+Math.cos(i*fan)*l, i*4.2+Math.sin(i*fan)*l,2.3,0,7); c.fill(); });
  }
  c.restore();
}
function mouth(c,type,k){
  c.strokeStyle=OUT; c.lineWidth=3; c.lineCap='round'; c.lineJoin='round';
  const dark = k.lanky&&k.fur==='#2f2748'; if(dark) c.strokeStyle='#8d7bb8';
  c.beginPath();
  if(type==='grin'){
    const p=new Path2D('M-23 11 Q0 19 23 11 Q21 32 0 33 Q-21 32 -23 11Z');
    c.fillStyle='#d9808d'; c.fill(p); c.save(); c.clip(p);
    c.fillStyle='#fffdf2'; c.strokeStyle='#b9a994'; c.lineWidth=1.1;
    for(let i=-4;i<4;i++){ const cy=14.6-Math.abs(i+.5)*.55; c.beginPath(); c.roundRect(i*5.2,cy+1.5,5.2,8.4,1.8); c.fill(); c.stroke(); c.beginPath(); c.roundRect(i*4.9,cy+10,4.9,6.6,1.6); c.fill(); c.stroke(); }
    c.restore(); c.strokeStyle=OUT; c.lineWidth=3.6; c.stroke(p); return;
  }
  if(type==='open'){ c.ellipse(0,21,9,8,0,0,7); c.fillStyle='#7a2436'; c.fill(); c.stroke(); c.beginPath(); c.ellipse(0,25,5,3,0,0,7); c.fillStyle='#ff8b95'; c.fill(); return; }
  if(type==='flat'){ c.moveTo(-9,19); c.lineTo(9,19); c.stroke(); return; }
  if(type==='sad'){ c.moveTo(-10,23); c.quadraticCurveTo(0,14,10,23); c.stroke(); return; }
  if(type==='smirk'){ c.moveTo(-8,18); c.quadraticCurveTo(4,23,15,13); c.stroke(); return; }
  if(type==='angry'){ c.moveTo(-13,22); c.quadraticCurveTo(0,13,13,22); c.lineTo(9,24); c.quadraticCurveTo(0,19,-9,24); c.closePath(); c.fillStyle='#fff'; c.fill(); c.stroke(); return; }
  c.moveTo(-12,16); c.quadraticCurveTo(-7,23,0,16); c.quadraticCurveTo(7,23,12,16); c.stroke();
}
const HEAD=new Path2D('M0 -36 C28 -39 46 -19 46 4 C45 27 23 35 0 35 C-23 35 -45 27 -46 4 C-46 -19 -28 -39 0 -36Z');
const EAR=new Path2D('M-41 -6 Q-47 -44 -39 -62 Q-35 -66 -29 -60 Q-14 -46 -6 -32Z'), EARI=new Path2D('M-35 -20 Q-39 -42 -36 -52 Q-24 -42 -18 -32Z');
const EART=new Path2D('M-41 -6 Q-47 -40 -41 -56 L-33 -46 L-30 -59 Q-14 -46 -6 -32Z');
function head(c,k,p,back){
  for(const s of [-1,1]){ c.save(); c.scale(s,1); const e=(s<0&&k.torn)?EART:EAR;
    const col=k.cap||k.mask||k.fur; shape(c,e,col,k.cap?'#51475a':k.mask||k.shade,null); if(!back){c.fillStyle=k.ear; c.fill(EARI);} c.restore(); }
  shape(c,HEAD,k.fur,k.shade,k.light);
  c.save(); c.clip(HEAD);
  if(k.cap&&!back){ c.fillStyle=k.cap; c.fill(new Path2D('M-50 -50 L50 -50 L50 4 Q34 8 26 -6 Q14 -14 7 -6 Q3 -22 0 -26 Q-3 -22 -7 -6 Q-14 -14 -26 -6 Q-34 8 -50 4Z')); c.strokeStyle='#4c4354'; c.lineWidth=3; c.beginPath(); for(const x of [-26,-15,15,26]){c.moveTo(x,-34);c.lineTo(x*.9,-20);} c.stroke(); }
  if(k.cap&&back){ c.fillStyle=k.cap; c.fillRect(-50,-50,100,75); }
  if(k.mask&&!back){ c.fillStyle=k.mask; c.globalAlpha=.85; c.beginPath(); c.ellipse(p.look*5,14,27,25,0,0,7); c.fill(); c.globalAlpha=1; }
  if(k.tabby){ c.strokeStyle=k.stripe; c.lineWidth=5; c.lineCap='round'; c.beginPath(); c.moveTo(0,-34); c.lineTo(0,-19); c.moveTo(-12,-33); c.lineTo(-10,-22); c.moveTo(12,-33); c.lineTo(10,-22);
    c.moveTo(-46,2); c.lineTo(-34,4); c.moveTo(-44,14); c.lineTo(-33,13); c.moveTo(46,2); c.lineTo(34,4); c.moveTo(44,14); c.lineTo(33,13); c.stroke(); }
  c.restore();
  if(k.tuft){ c.strokeStyle=OUT; c.lineWidth=4; c.lineCap='round'; c.beginPath(); c.moveTo(-3,-36); c.lineTo(-8,-46); c.moveTo(3,-36); c.lineTo(6,-48); c.stroke(); }
  if(back) return;
  const L=p.look*7; c.save(); c.translate(L,0);
  c.fillStyle=k.muz||k.belly; c.globalAlpha=k.cap?0:1; c.beginPath(); c.ellipse(-8,17,13,10.5,0,0,7); c.ellipse(8,17,13,10.5,0,0,7); if(!k.mask)c.fill(); c.globalAlpha=1;
  // eyes
  const er=k.kitten?12.5:11.5;
  for(const s of [-1,1]){
    c.save(); c.translate(s*18.5,-3); const e=new Path2D(); e.ellipse(0,0,er*.98,er*1.08,0,0,7);
    c.fillStyle=k.darkEye?'#2b2030':'#fffdf4'; c.fill(e); c.save(); c.clip(e);
    if(!k.darkEye){ c.fillStyle=k.eye; c.beginPath(); c.arc(p.look*3,1,er*.86,0,7); c.fill(); c.fillStyle='#140f24'; c.beginPath(); c.ellipse(p.look*3.4,1,er*.4,er*.66,0,0,7); c.fill(); }
    else { c.fillStyle='#5b4053'; c.beginPath(); c.arc(0,4,er*.7,0,7); c.fill(); c.fillStyle='#1b1322'; c.beginPath(); c.arc(0,1,er*.62,0,7); c.fill(); }
    c.fillStyle='#fff'; c.beginPath(); c.arc(-3.5+p.look*2,-4,3.6,0,7); c.arc(3.5+p.look*2,4,1.7,0,7); c.fill();
    c.rotate(-s*p.brow*.5); c.fillStyle=k.cap?k.cap:(k.mask||k.fur); c.fillRect(-20,-er*1.15-20,40,20+p.lid*er*2.35); c.restore();
    c.strokeStyle=OUT; c.lineWidth=3; c.stroke(e);
    c.save(); c.clip(e); c.rotate(-s*p.brow*.5); c.lineWidth=3.6; c.beginPath(); c.moveTo(-16,-er*1.15+p.lid*er*2.35); c.lineTo(16,-er*1.15+p.lid*er*2.35); c.stroke(); c.restore(); c.restore();
  }
  c.fillStyle=k.kitten?'#ff97a3':(k.muz?'#a07aa0':'#e8707e'); c.strokeStyle=OUT; c.lineWidth=2.6; const n=new Path2D('M-6 7 Q0 4 6 7 Q3 14 0 14 Q-3 14 -6 7Z'); c.fill(n); c.stroke(n);
  mouth(c,p.mouth,k);
  c.strokeStyle=k.muz?'#8d7bb8':'rgba(23,18,43,.55)'; c.lineWidth=1.8; c.beginPath(); for(const s of [-1,1]){ c.moveTo(s*25,14); c.lineTo(s*52,8); c.moveTo(s*25,18); c.lineTo(s*52,21);} c.stroke();
  if(k.scar){ c.strokeStyle='#f3b0b0'; c.lineWidth=3; c.beginPath(); c.moveTo(12,-22); c.lineTo(24,16); c.stroke(); }
  if(k.bandage){ c.save(); c.translate(29,17); c.rotate(-.4); c.fillStyle='#ffe2b8'; c.strokeStyle=OUT; c.lineWidth=2.4; c.beginPath(); c.roundRect(-9,-4,18,8,3); c.fill(); c.stroke(); c.restore(); }
  if(k.glasses){ c.fillStyle='#15121f'; c.strokeStyle=OUT; c.lineWidth=3; for(const s of [-1,1]){c.beginPath(); c.roundRect(s*19-15,-13,30,20,7); c.fill(); c.stroke();} c.beginPath(); c.moveTo(-6,-6); c.lineTo(6,-6); c.stroke(); c.strokeStyle='#7fb7ff'; c.lineWidth=3; c.beginPath(); c.moveTo(-26,-7); c.lineTo(-20,1); c.moveTo(12,-7); c.lineTo(18,1); c.stroke(); }
  c.restore();
}
function hat(c){
  const f=new Path2D('M18 -52 Q58 -96 86 -66 Q66 -62 60 -50 Q44 -40 18 -44Z'); shape(c,f,'#ff5964','#c93a4c','#ffb0a8');
  const crown=new Path2D('M-27 -34 Q-30 -76 -4 -72 Q28 -76 27 -34Z'); shape(c,crown,'#8a4b2b','#66331d','#c27b4d');
  c.fillStyle='#ffd23f'; c.strokeStyle=OUT; c.lineWidth=3; c.beginPath(); c.roundRect(-28,-46,56,11,3); c.fill(); c.stroke();
  const brim=new Path2D('M-66 -36 Q-30 -22 0 -24 Q30 -22 66 -40 Q40 -46 0 -40 Q-40 -46 -66 -36Z'); shape(c,brim,'#9a5632','#6d381f','#c9855a');
}
// opt: {pose, back, boss(boots+hat), t(time for tail), acc}
// Friends on the move: same head and colours, but side-on and on four feet, in step with the hero.
function drawCat4(c,name,x,y,s,opt){
  if(heroReady) return onFour(c,name,x,y,s,opt);
  const k=CATS[name], T=opt.t||0, u=T*2.1, L=k.lanky?52:k.kitten?34:44, len=k.kitten?27:40, hs=k.kitten?1.05:.92, far=k.mask||k.shade, near=k.fur, w=k.kitten?14:15, b=Math.sin(u*Math.PI*4)*2;
  c.save(); c.translate(x,y); c.fillStyle='rgba(20,14,50,.22)'; c.beginPath(); c.ellipse(4*s,0,58*s,10*s,0,0,7); c.fill(); c.scale(s*(opt.flip?-1:1),s); c.lineJoin='round';
  const leg=(X,ph,col)=>{ const [a,up]=step(u+ph), fx=X-a*15, fy=-6-up*11; limb(c,X,-L-4+b,X+(X>0?3:-5)+up*4,-L*.5,fx,fy,w,col,null); c.beginPath(); c.ellipse(fx+4,fy+1,11,7,0,0,7); c.fillStyle=k.mask||(name==='har'?k.fur:k.belly); c.fill(); c.strokeStyle=OUT; c.lineWidth=4; c.stroke(); };
  leg(-len+13,.5,far); leg(len-3,.75,far);
  limb(c,-len,-L-14+b,-len-26,-L-20,-len-30+Math.sin(T*3)*5,-L-58,k.kitten?10:11,k.cap||k.mask||near,k.light);
  const B=new Path2D(`M${-len-10} ${-L-8} Q${-len-8} ${-L-32} ${-len+16} ${-L-31} Q0 ${-L-26} ${len-6} ${-L-34} Q${len+16} ${-L-28} ${len+11} ${-L-4} Q${len} ${-L+12} 0 ${-L+7} Q${-len} ${-L+13} ${-len-10} ${-L-8}Z`);
  c.save(); c.translate(0,b); shape(c,B,near,k.shade,k.light); if(k.cap){ c.save(); c.clip(B); c.fillStyle=k.cap; c.beginPath(); c.ellipse(-8,-L-32,17,12,0,0,7); c.fill(); c.restore(); } c.restore();
  leg(-len+3,0,near); leg(len-13,.25,near);
  c.translate(len+12,-L-(k.kitten?44:48)+b*.6); c.scale(hs,hs); head(c,k,Object.assign({},REST,{look:.8,mouth:name==='har'?'grin':'smile'}),false); c.restore();
}
function drawCat(c,name,x,y,s,opt={}){
  if(heroReady) return name==='hero'?drawHero(c,x,y,s,opt):opt.act?onFour(c,name,x,y,s,opt):upright(c,name,x,y,s,opt);
  const k=CATS[name], p=Object.assign({},REST,opt.pose), T=opt.t||0, human=name==='har', back=opt.back;
  c.save(); c.translate(x,y); if(!opt.noShadow){ c.fillStyle='rgba(20,14,50,.22)'; c.beginPath(); c.ellipse(0,1*s,46*s,11*s,0,0,7); c.fill(); }
  c.scale(s*(opt.flip?-1:1),s); c.scale(1+p.sq*.12,1-p.sq*.12);
  const fat=k.fat||0, bw=(k.lanky?27:k.kitten?29:31)+fat*17, top=k.lanky?-122:k.kitten?-88:-108, hipY=k.kitten?-24:-36;
  const hs=k.kitten?1.12:k.lanky?.9:1, neck=top-(k.kitten?16:22)+(fat?4:0), lw=k.lanky?15:18;
  const dy=k.lanky?-12:k.kitten?16:0, pantCol=k.track||k.overalls, fur=k.fur;
  c.lineJoin='round';
  // tail
  const tw=Math.sin(T*2.4)*14; limb(c,bw*.5,hipY-6,bw+30,hipY-8+tw*.3,bw+26+tw,hipY-58,k.kitten?11:12,k.cap||k.mask||fur,k.light);
  // legs
  for(const q of [-1,1]){ const l=q<0?p.ll:p.lr, fx=q*(bw*.52)+(opt.side?l*16:0), fy=-7-Math.max(0,l)*13;
    limb(c,q*bw*.46+p.sway*.4,hipY,q*bw*.6,hipY*.55,fx,fy,lw+3,pantCol||fur,pantCol?null:k.light);
    c.beginPath(); c.ellipse(fx+q*2,fy+2,15,9,0,0,7); c.fillStyle=k.track?'#fff':(k.mask||(human?fur:k.belly)); c.fill(); c.strokeStyle=OUT; c.lineWidth=4; c.stroke();
    if(opt.boss){ c.save(); c.translate(fx,fy+3); const b=new Path2D(`M-14 ${hipY*.62} L14 ${hipY*.62} L13 -5 Q26 -3 26 7 L-14 7Z`); c.scale(q,1); shape(c,b,'#a5592e','#7a3c1c','#d98d55'); c.fillStyle='#d98d55'; c.strokeStyle=OUT; c.lineWidth=3; c.beginPath(); c.roundRect(-17,hipY*.62-6,34,10,4); c.fill(); c.stroke(); c.fillStyle='#ffd23f'; c.fillRect(-5,-12,10,7); c.strokeRect(-5,-12,10,7); c.restore(); }
  }
  // body
  c.save(); c.translate(p.sway,0);
  const B=new Path2D(`M0 ${top} C${bw*.9} ${top} ${bw*1.02} ${top*.62} ${bw*1.12} ${hipY-4} C${bw*1.16} ${hipY+18} ${bw*.6} ${hipY+20} 0 ${hipY+20} C${-bw*.6} ${hipY+20} ${-bw*1.16} ${hipY+18} ${-bw*1.12} ${hipY-4} C${-bw*1.02} ${top*.62} ${-bw*.9} ${top} 0 ${top}Z`);
  const top2=k.track||fur; shape(c,B,top2,k.track?'#171a2b':k.shade,k.track?'#4b5274':k.light);
  c.save(); c.clip(B);
  if(!back&&!k.track){ c.fillStyle=k.belly; c.beginPath(); c.ellipse(0,hipY*.5+top*.36,bw*.66,(hipY-top)*.52,0,0,7); c.fill(); }
  if(k.cap&&back){ c.fillStyle=k.cap; c.beginPath(); c.ellipse(4,top*.6,20,26,0,0,7); c.fill(); }
  if(k.tabby){ c.strokeStyle=k.stripe; c.lineWidth=6; c.lineCap='round'; c.beginPath(); for(let i=0;i<3;i++){ const yy=top*.72+i*15; for(const q of[-1,1]){c.moveTo(q*bw*1.2,yy); c.lineTo(q*(bw*(back?.3:.72)),yy+3);} } c.stroke(); }
  if(k.overalls){ c.fillStyle=k.overalls; c.fillRect(-60,top*.62,120,90); c.strokeStyle=OUT; c.lineWidth=3; c.strokeRect(-60,top*.62,120,90); c.fillRect(-20,top*.82,40,40); c.fillStyle='#ffd23f'; for(const q of[-1,1]){c.beginPath();c.arc(q*15,top*.78,4,0,7);c.fill();c.stroke();} }
  if(k.track){ c.strokeStyle='#fff'; c.lineWidth=3; c.beginPath(); c.moveTo(0,top); c.lineTo(0,0); c.stroke(); c.lineWidth=4; for(const q of[-1,1]){c.beginPath();c.moveTo(q*bw*.94,top);c.lineTo(q*bw*.94,0);c.stroke();} }
  if(opt.boss){ c.fillStyle='#2d57b8'; c.fillRect(-70,top,140,130); c.fillStyle='#22459a'; c.fillRect(10,top,70,130); c.strokeStyle='#ffd23f'; c.lineWidth=5; c.beginPath(); c.moveTo(-14,top); c.quadraticCurveTo(26,top+18,24,top+44); c.lineTo(24,20); c.stroke(); c.fillStyle='#ffd23f'; c.fillRect(-70,hipY-22,140,14); c.strokeStyle=OUT; c.lineWidth=3; c.strokeRect(-70,hipY-22,140,14); }
  c.restore(); c.strokeStyle=OUT; c.lineWidth=4.5; c.stroke(B);
  c.restore();
  // arms and head: a hand at face height is drawn over the head
  const sleeve=opt.boss?'#2d57b8':(k.track||fur), sh=top+17, sx=bw*.72;
  const arm=q=>{ const X=q<0?'l':'r', hx=p[X+'x']+p.sway, hy=p[X+'y']+dy, ex=p[X+'ex']+p.sway, ey=p[X+'ey']+dy, a=Math.atan2(hy-ey,hx-ex);
    limb(c,q*sx+p.sway,sh,ex+q*fat*12,ey,hx+q*fat*14,hy,lw-1,sleeve,opt.boss||k.track?null:k.light);
    c.fillStyle=sleeve; c.beginPath(); c.arc(q*(sx-2)+p.sway,sh+3,lw*.62,0,7); c.fill();
    hand(c,hx+q*fat*14,hy,a,q<0?p.hl:p.hr_,k.mask?Object.assign({},k,{paw:k.mask}):k,human); };
  const drawHead=()=>{ c.save(); c.translate(p.sway*1.25+p.hx,neck+p.hy-(k.kitten?6:4)); c.rotate(p.hr); c.scale(hs,hs); head(c,k,p,back); if(opt.boss) hat(c); if(opt.over) opt.over(c); c.restore(); };
  const lHigh=p.ly+dy<top+8, rHigh=p.ry+dy<top+8;
  if(back){ arm(-1); arm(1); drawHead(); c.restore(); return; }
  if(!lHigh) arm(-1); if(!rHigh) arm(1);
  if(k.collar){ c.fillStyle='#d9dbe8'; c.strokeStyle=OUT; c.lineWidth=4; for(let i=-3;i<=3;i++){c.beginPath();c.arc(i*13+p.sway,top+8+Math.abs(i)*-2,13,0,7);c.fill();c.stroke();} }
  drawHead();
  if(k.chain){ c.strokeStyle=OUT; c.lineWidth=9; c.beginPath(); c.moveTo(-bw*.7+p.sway,top+16); c.quadraticCurveTo(p.sway,top+52,bw*.7+p.sway,top+16); c.stroke(); c.strokeStyle='#ffd23f'; c.lineWidth=5; c.setLineDash([6,3]); c.stroke(); c.setLineDash([]); c.fillStyle='#ffd23f'; c.strokeStyle=OUT; c.lineWidth=3; c.beginPath(); c.arc(p.sway,top+38,8,0,7); c.fill(); c.stroke(); }
  if(lHigh) arm(-1); if(rHigh) arm(1);
  c.restore();
}
// ---- the two meme dances, timed to the reference clips ----
const HAR_WIDE={lx:-98,ly:-138,lex:-58,ley:-82,rx:98,ry:-150,rex:60,rey:-86,hr:.07,hy:-4,mouth:'grin',lid:.05,hl:'open',hr_:'open',sway:3};
const HAR_HALF={lx:-60,ly:-100,lex:-64,ley:-72,rx:62,ry:-104,rex:64,rey:-74,hr:.06,hy:-3,mouth:'grin',lid:.1,hl:'flat',hr_:'flat',sway:3};
const HAR_CLAP={lx:-6,ly:-94,lex:-56,ley:-72,rx:10,ry:-98,rex:56,rey:-74,hr:.05,hy:0,mouth:'grin',lid:.2,hl:'flat',hr_:'flat',sway:2,sq:.3};
const HAR_HUSH={lx:-14,ly:-110,lex:-54,ley:-88,rx:20,ry:-62,rex:48,rey:-66,hr:-.02,hy:4,mouth:'flat',lid:.38,brow:.35,hl:'flat',hr_:'fist',sway:-2};
const HAR_BOW={lx:-10,ly:-96,lex:-52,ley:-70,rx:20,ry:-58,rex:48,rey:-62,hr:.34,hy:26,hx:6,mouth:'flat',lid:1,hl:'flat',hr_:'fist',sway:3,sq:.7};
const HAR_WAFT={lx:2,ly:-122,lex:-60,ley:-98,rx:22,ry:-66,rex:48,rey:-66,hr:.1,hy:-2,mouth:'flat',lid:.3,brow:.2,hl:'flat',hr_:'fist',sway:4};
const HAR_FLING={lx:-64,ly:-46,lex:-66,ley:-100,rx:24,ry:-84,rex:50,rey:-70,hr:.16,hy:-4,mouth:'flat',lid:.2,hl:'flat',hr_:'flat',sway:7};
const HAR_LOOP=[[0,HAR_WIDE],[.3,HAR_WIDE],[.46,HAR_CLAP],[.62,HAR_HALF],[.76,HAR_CLAP],[.92,HAR_HALF],[1.06,HAR_CLAP],[1.3,HAR_HUSH],[1.6,HAR_BOW],[1.98,HAR_BOW],[2.2,HAR_HUSH],[2.6,HAR_HUSH],[2.85,HAR_WAFT],[3.05,HAR_HUSH],[3.25,HAR_WAFT],[3.5,HAR_FLING],[3.72,HAR_FLING],[3.9,HAR_WIDE]];
function loopPose(keys,t){ const d=keys[keys.length-1][0]; t%=d; for(let i=1;i<keys.length;i++) if(t<=keys[i][0]){ let k=(t-keys[i-1][0])/(keys[i][0]-keys[i-1][0]); k=k*k*(3-2*k); return mixPose(keys[i-1][1],keys[i][1],k);} return keys[0][1]; }
const harDance=t=>Object.assign(loopPose(HAR_LOOP,t),{dance:'har',T:t}); // dance.js draws the real move; the pose is the fallback
function guubaDance(t,beat=.27){ // paws swap in front of the mouth on every half beat
  const ph=t/beat, s=Math.sin(ph*Math.PI), u=Math.sin(ph*Math.PI/2);
  return {lx:-9+s*9,ly:-112-s*13,lex:-46-s*5,ley:-92-s*7,rx:9+s*9,ry:-112+s*13,rex:46-s*5,rey:-92+s*7,hr:s*.08,hy:Math.abs(s)*-3,sway:u*8,sq:.25-Math.abs(s)*.5,ll:Math.max(0,u)*.7,lr:Math.max(0,-u)*.7,mouth:'flat',lid:.08,look:u*.3,dance:'guuba',T:t,half:beat};
}
