// Everyone except the hero, painted to the same standard as his art.
// Fur, legs and paws come from the painted sheets and get each cat's own colours; faces, bodies and clothes are drawn here.
// Upright cats dance and boss around. Followers and street thugs go on four feet.
const INK='#150c0a', hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)), mixc=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k);
// s stripe, b fur, l light fur, ear; s2/b2/l2 = second colour for markings; eye; body: bw half width, top, hip; hs head size
const LOOK={
  hero: {s:'#c9601f',b:'#f08a2f',l:'#ffd9a8',ear:'#f08d80',eye:'#3fc06a',big:1,bw:24,top:-98,hip:-36,hs:1,arm:.9,nose:'#e8707e',scarf:'#1fa39a'},
  har:  {s:'#1d1833',b:'#3a3159',l:'#574c83',ear:'#a06a97',eye:'#ffc62e',bw:21,top:-116,hip:-40,hs:.93,arm:.8,nose:'#8b6390',line:'#8f7fc0',hands:1},
  guuba:{s:'#dccbc4',b:'#fff3e8',l:'#ffffff',ear:'#f6a1a6',s2:'#474050',b2:'#6f6677',l2:'#8b8293',eye:'#4a3440',big:1,mark:'cap',bw:22,top:-80,hip:-30,hs:1.02,arm:.86,nose:'#f0828e'},
  tough:{s:'#4a5167',b:'#868ea5',l:'#ced4e1',ear:'#d98d99',eye:'#ffcf3f',bw:26,top:-104,hip:-38,hs:1,arm:1,nose:'#c96a76',scar:1,tabby:1},
  gang1:{s:'#343a4e',b:'#6c748b',l:'#b7bdcc',ear:'#c97f8c',eye:'#ffb02e',bw:41,top:-108,hip:-38,hs:1.1,hw:1.12,arm:1.25,nose:'#b85f6b',scar:1,tabby:1,chain:1},
  thin: {s:'#cfb18c',b:'#efdabb',l:'#fbf1de',ear:'#8c6152',s2:'#4f362b',b2:'#7a5644',l2:'#94705c',eye:'#4fbdf5',mark:'points',bw:24,top:-104,hip:-38,hs:.98,arm:.9,nose:'#5a3a30'},
  gang2:{s:'#cfb18c',b:'#efdabb',l:'#fbf1de',ear:'#8c6152',s2:'#4f362b',b2:'#7a5644',l2:'#94705c',eye:'#4fbdf5',mark:'points',bw:25,top:-124,hip:-44,hs:.98,arm:.95,nose:'#5a3a30',glasses:1,wear:'overalls',c1:'#3d6db3',c2:'#294d85',c3:'#6c9ad8'},
  white:{s:'#bcc6de',b:'#edf1fb',l:'#ffffff',ear:'#efa3b2',eye:'#3f9df0',bw:26,top:-104,hip:-38,hs:1,arm:1,nose:'#e58797'},
  gang3:{s:'#bcc6de',b:'#edf1fb',l:'#ffffff',ear:'#efa3b2',eye:'#3f9df0',bw:37,top:-116,hip:-42,hs:1.03,hw:1.05,arm:1.22,nose:'#e58797',wear:'track',c1:'#2b2f46',c2:'#191c2c',c3:'#4c5273',collar:1,chain:1},
  sarnai:{s:'#e6cfc6',b:'#fff4ea',l:'#ffffff',ear:'#f7a3ad',s2:'#bd6a35',b2:'#e59a58',l2:'#f4c491',mark:'cap',eye:'#58c07a',bw:21,top:-98,hip:-36,hs:.98,arm:.8,nose:'#f0828e',lash:1,bow:'#ff5b8a'},
  dorj: {s:'#4a2f20',b:'#8a5c3e',l:'#e6c9a4',ear:'#d58d7e',eye:'#8fd05a',bw:34,top:-104,hip:-38,hs:1.04,hw:1.06,arm:1.08,nose:'#b8604f',tabby:1,stache:1,scarf:'#d8344e'},
  kid1: {s:'#c9601f',b:'#f08a2f',l:'#ffd9a8',ear:'#f08d80',eye:'#4a8f3a',big:1,bw:22,top:-80,hip:-30,hs:1.04,arm:.84,nose:'#e8707e'},
  kid2: {s:'#e6cfc6',b:'#fff4ea',l:'#ffffff',ear:'#f7a3ad',s2:'#c9601f',b2:'#f08a2f',l2:'#ffc37a',mark:'cap',eye:'#58c07a',big:1,bw:22,top:-80,hip:-30,hs:1.04,arm:.84,nose:'#f0828e'},
  kid3: {s:'#d9a878',b:'#f7d9b4',l:'#fff3e0',ear:'#f7a3ad',eye:'#3f9df0',big:1,bw:22,top:-80,hip:-30,hs:1.04,arm:.84,nose:'#f0828e'}
};
const isLeg=n=>n==='fore'||n==='hind'||n==='far'||n==='farH';
// ---------- repairs on the source art: whole ear, no bandage, empty face ----------
function mend(img,ex,ey,bx,by,asleep){ const w=img.width,h=img.height,k=el0(w,h),g=k.getContext('2d'); g.drawImage(img,0,0,w,h);
  g.save(); g.translate(bx,by); g.fillStyle='#f08a2f'; g.beginPath(); g.ellipse(239,176,25,20,-.5,0,7); g.fill(); g.fillStyle='#fbc084'; g.beginPath(); g.moveTo(222,190); g.lineTo(240,183); g.lineTo(234,178); g.lineTo(262,178); g.lineTo(284,176); g.lineTo(274,198); g.lineTo(240,197); g.closePath(); g.fill(); g.restore();
  if(asleep){ g.fillStyle='#dc5f45'; g.fill(poly([[165,60],[169,24],[180,5],[190,14],[197,30],[192,52],[178,60]])); g.strokeStyle=INK; g.lineWidth=6; g.lineCap='round'; g.beginPath(); g.moveTo(164,60); g.quadraticCurveTo(164,24,182,5); g.stroke(); return k; }
  g.save(); g.translate(ex,ey); g.lineJoin=g.lineCap='round'; g.fillStyle='#dc5f45'; g.fill(poly([[168,66],[165,36],[172,13],[186,16],[201,24],[206,48],[200,70],[182,72]])); g.fillStyle='#f08a2f'; g.fill(poly([[172,13],[186,16],[200,23],[192,30],[178,26]])); g.strokeStyle=INK; g.lineWidth=6; g.beginPath(); g.moveTo(169,72); g.lineTo(164,38); g.quadraticCurveTo(164,8,178,12); g.lineTo(202,22); g.stroke(); g.restore(); return k; }
function blank(k){ const g=k.getContext('2d'); g.save(); g.lineJoin='round'; // soft edges by layering, because older iPhones have no canvas blur
  const M=poly([[250,184],[284,174],[306,163],[322,150],[343,148],[357,157],[366,168],[373,174],[366,184],[340,195],[300,198],[258,193]]);
  for(let i=5;i>=0;i--){ g.globalAlpha=i?.3:1; g.fillStyle='#f0842a'; for(const[x,y,a,b]of[[281,133,40,41],[357,128,16,33]]){ g.beginPath(); g.ellipse(x,y,a+i*.8,b+i*.8,0,0,7); g.fill(); } }
  for(let i=5;i>=0;i--){ g.globalAlpha=i?.3:1; g.fillStyle=g.strokeStyle='#fdcb90'; g.fill(M); if(i){ g.lineWidth=i*1.6; g.stroke(M); } }
  g.restore(); g.fillStyle='#d3601e'; g.fill(poly([[300,88],[306,86],[309,112]])); return k; }
// ---------- recolouring ----------
const EARS=[[[150,118],[155,0],[185,0],[266,44],[250,62],[236,74],[212,88],[190,110]],[[292,50],[345,-6],[362,-6],[380,80],[362,72],[330,56]]];
function inside(p,x,y){ let k=false; for(let i=0,j=p.length-1;i<p.length;j=i++){ const[a,b]=p[i],[c,d]=p[j]; if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)k=!k; } return k; }
function inMark(kind,p,x,y){ // 0..1 = how much of the second colour this pixel gets. x,y in walk1 head coordinates
  if(!kind)return 0; if(p==='tail')return 1; if(isLeg(p))return kind==='points'?clamp01((y-338)/22):0;
  if(p==='body')return kind==='cap'&&y<262-(x-120)*.1&&x<258?1:0;
  const ear=EARS.some(e=>inside(e,x,y)), jag=Math.abs((x/13)%2-1)*13; // jag = ragged fur edge
  if(kind==='cap'){ if(ear)return 1; const bl=Math.max(0,y-44)*.4+Math.abs((y/9)%2-1)*4; return Math.abs(x-326)>bl&&y<(x<326?138+jag-Math.max(0,x-215)*-.12:122+jag*.5)?1:0; }
  return ear?1:clamp01(1.5-Math.hypot((x-332)/50,(y-164)/40));
}
const clamp01=v=>v<0?0:v>1?1:v;
function dye(src,L,p,ox=0,oy=0,pose){ const w=src.width,h=src.height,k=el0(w,h),g=k.getContext('2d',{willReadFrequently:true}); g.drawImage(src,0,0); const im=g.getImageData(0,0,w,h),d=im.data, A=[L.s,L.b,L.l].map(hex), B=(L.b2?[L.s2,L.b2,L.l2]:[L.s,L.b,L.l]).map(hex), E=hex(L.ear), Y=hex(L.eye), O=hex(INK), cloth=L.wear&&p!=='head'&&(L.wear==='track'||p==='hind'||p==='farH')?[L.c2,L.c1,L.c3].map(hex):null;
  const ramp=(R,q)=>q<.53?mixc(R[0],R[1],clamp01((q-.38)/.13)):mixc(R[1],R[2],clamp01((q-.56)/.2));
  for(let i=0;i<d.length;i+=4){ if(!d[i+3])continue; const r=d[i],G=d[i+1],b=d[i+2],x=(i/4)%w,y=(i/4/w)|0, q=G/Math.max(1,r); let c,V=clamp01((r-22)/(q<.46?165:215));
    if(pose&&G>r*1.12&&G>b*1.3&&G>38){ c=Y; V=clamp01(G/105); } else if(r>90&&b/G>.5&&q<.6&&p!=='body'&&!isLeg(p)&&p!=='tail') c=E;
    else if(pose&&q>.832&&r>200&&b/G>.6&&(WHITE[pose]||[]).some(([a,e,f,h])=>x>a&&x<f&&y>e&&y<h)){ continue; } // whites of the eyes, teeth
    else { const X=x-ox,Yy=y-oy; if(cloth&&(p==='hind'||p==='farH'?Yy<352:Yy<345)) c=ramp(cloth,Math.min(q,.62)); else { const m=pose?poseMark(L.mark,pose,x,y,X,Yy):inMark(L.mark,p,X,Yy); c=ramp(A,q); if(m>0)c=mixc(c,ramp(B,q),m); } }
    d[i]=O[0]+(c[0]-O[0])*V; d[i+1]=O[1]+(c[1]-O[1])*V; d[i+2]=O[2]+(c[2]-O[2])*V; }
  g.putImageData(im,0,0); return k; }
// Dark tail, paws and mask on the pose pictures. Boxes are pixels in each picture.
const WHITE={hit:[[245,104,385,206]],duck:[[282,104,420,166]]};
const POINTS={hit:[[-9,20,112,215],[30,300,100,350],[215,300,300,350],[330,195,440,275]],duck:[[-9,140,95,250],[100,205,175,260],[215,215,300,260],[320,210,390,255]],sleep:[[-9,172,238,262],[230,180,325,262]]};
function poseMark(kind,pose,x,y,X,Y){ if(kind!=='points')return 0; const z=Math.max(...POINTS[pose].map(([a,b,c,e])=>clamp01(Math.min(x-a,c-x,y-b,e-y)/14))); if(z>0)return z; return X>150&&Y<206?inMark(kind,'head',X,Y):0; }
// ---------- a cat's kit of parts, built the first time it is needed ----------
const KIT={}, SRC={};
function crop(k){ const w=k.width,h=k.height,d=k.getContext('2d').getImageData(0,0,w,h).data; let a=w,b=h,c=0,e=0; for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(d[(y*w+x)*4+3]>8){ if(x<a)a=x;if(x>c)c=x;if(y<b)b=y;if(y>e)e=y; } const o=el0(c-a+1,e-b+1); o.getContext('2d').drawImage(k,-a,-b); o.ox=a; o.oy=b; return o; }
function kit(name){ if(KIT[name])return KIT[name]; const L=LOOK[name],K=KIT[name]={};
  if(!SRC.head){ SRC.walk=mend(IMG.walk1,0,0,0,0); SRC.head=blank(part(SRC.walk,P4.head)); SRC.hit=mend(IMG.hit,3,-9,2,-12); SRC.duck=mend(IMG.duck,36,-5,38,-2); SRC.sleep=mend(IMG.sleep,0,0,-48,-22,1); }
  for(const p of ['head','tail','body','fore','hind','far','farH']) K[p]=crop(dye(p==='head'?SRC.head:PART[p],L,p));
  K.torso=torso(L); return K; }
function posePic(name,n){ const K=kit(name); if(!K['p_'+n]){ const o={hit:[4,-7],duck:[37,-3],sleep:[-8,-10]}[n]; K['p_'+n]=dye(SRC[n],LOOK[name],'pose',o[0],o[1],n); } return K['p_'+n]; }
// ---------- upright body ----------
function torso(L){ const R=4,w=150,h=170,k=el0(w*R,h*R),g=k.getContext('2d'); g.scale(R,R); g.translate(w/2,h-12); g.lineJoin=g.lineCap='round'; const {bw,top,hip}=L,bot=hip+13,H=bot-top, W=L.wear, col=W?[L.c2,L.c1,L.c3]:[L.s,L.b,L.l];
  const ease=v=>v*v*(3-2*v), half=t=>bw*(.6+.5*ease(clamp01(t/.72)))*(t>.72?Math.sqrt(1-Math.pow((t-.72)/.28,2)*.72):1), at=(q,t)=>[q*half(t),top+H*t];
  const p=new Path2D(), sp=W==='track'?[]:W?[.12]:[.16,.34,.5,.66]; p.moveTo(0,top-7);
  const side=(q,dir)=>{ const ts=[];for(let i=0;i<=50;i++)ts.push(i/50); if(dir<0)ts.reverse(); ts.forEach(t=>{ const [x,y]=at(q,t); p.lineTo(x,y); if(sp.some(z=>Math.abs(z-t)<.009)){ p.lineTo(x+q*4.8,y+(dir>0?7:7)); } }); };
  side(1,1); p.quadraticCurveTo(0,bot+9,-half(1),bot); side(-1,-1); p.closePath();
  g.fillStyle=col[1]; g.fill(p); g.save(); g.clip(p);
  g.fillStyle=col[0]; g.globalAlpha=.55; g.beginPath(); g.ellipse(-bw*1.25,top+H*.6,bw*.62,H*.62,.12,0,7); g.fill(); g.globalAlpha=1; // shade on the far side
  if(!W){ // belly with a ragged edge
    g.fillStyle=L.l; const c=[]; for(let i=0;i<=26;i++){ const a=i/26*Math.PI*2, z=i%2?1:.86; c.push([bw*.2+Math.cos(a)*bw*.62*z,top+H*.6+Math.sin(a)*H*.5*z]); } g.fill(poly(c)); g.fill(poly([[-bw*.35,top+2],[bw*.75,top-4],[bw*.7,top+H*.3],[bw*.42,top+H*.22],[bw*.2,top+H*.34],[-bw*.02,top+H*.2]]));
    g.fillStyle=L.s; g.globalAlpha=.8; for(const q of[-1,1])for(let i=0;i<3;i++){ const y=top+H*(.3+i*.19),[x]=at(q,.3+i*.19); g.beginPath(); g.moveTo(x*1.12,y-3.4); g.quadraticCurveTo(x*.8,y-1,x*.58,y+2.5); g.quadraticCurveTo(x*.8,y+3,x*1.12,y+3.6); g.fill(); } g.globalAlpha=1;
    g.strokeStyle=L.s; g.lineWidth=.9; g.globalAlpha=.8; for(let i=0;i<6;i++){ const x=-bw*.75+(i*37%100)/100*bw*1.5,y=top+H*(.24+(i*53%100)/160); g.beginPath(); g.moveTo(x,y); g.lineTo(x-1.4,y+4.5); g.stroke(); } g.globalAlpha=1; }
  if(W==='track'){ g.strokeStyle='#f3f5ff'; g.lineWidth=1.7; for(const q of[-1,1])for(const z of[.8,.92]){ g.beginPath(); for(let i=0;i<=12;i++){const[x,y]=at(q,i/12); i?g.lineTo(x*z,y):g.moveTo(x*z,y);} g.stroke(); } g.lineWidth=1.6; g.strokeStyle='#d5d9ea'; g.setLineDash([2.2,1.4]); g.beginPath(); g.moveTo(bw*.22,top); g.quadraticCurveTo(bw*.42,top+H*.5,bw*.24,bot); g.stroke(); g.setLineDash([]); g.strokeStyle=L.c2; g.lineWidth=2; for(const y of[.55,.72]){ g.beginPath(); g.moveTo(-bw*.8,top+H*y); g.quadraticCurveTo(-bw*.3,top+H*(y+.07),bw*.02,top+H*(y+.01)); g.stroke(); } }
  if(W==='overalls'){ g.fillStyle=L.b; g.fillRect(-60,top-12,120,H*.33); g.fillStyle=L.l; g.fill(poly([[-bw*.2,top-8],[bw*.75,top-8],[bw*.6,top+H*.32],[bw*.1,top+H*.4],[-bw*.15,top+H*.2]])); g.fillStyle=L.c1; g.strokeStyle=INK; g.lineWidth=2.2; g.beginPath(); g.moveTo(-60,top+H*.47); g.lineTo(-bw*.5,top+H*.45); g.lineTo(-bw*.42,top+H*.2); g.lineTo(bw*.82,top+H*.2); g.lineTo(bw*.86,top+H*.45); g.lineTo(60,top+H*.47); g.lineTo(60,30); g.lineTo(-60,30); g.closePath(); g.fill(); g.stroke();
    for(const x of[-bw*.36,bw*.76]){ g.lineWidth=9; g.strokeStyle=INK; g.beginPath(); g.moveTo(x*1.05,top-12); g.lineTo(x,top+H*.27); g.stroke(); g.lineWidth=5; g.strokeStyle=L.c3; g.stroke(); g.fillStyle='#ffd23f'; g.strokeStyle=INK; g.lineWidth=1.8; g.beginPath(); g.arc(x,top+H*.28,3.6,0,7); g.fill(); g.stroke(); }
    g.lineWidth=1.8; g.fillStyle=L.c2; g.beginPath(); g.roundRect(-bw*.08,top+H*.34,bw*.62,H*.17,2); g.fill(); g.stroke(); g.fillStyle='#1d1a22'; g.globalAlpha=.5; for(const[x,y,r]of[[-10,.72,5],[13,.8,4],[-4,.62,2.6]]){ g.beginPath(); g.ellipse(x,top+H*y,r*1.4,r,.4,0,7); g.fill(); } g.globalAlpha=1; g.strokeStyle='#ffd98a'; g.lineWidth=1.1; g.setLineDash([2.4,2]); g.beginPath(); g.moveTo(bw*.3,top+H*.56); g.lineTo(bw*.26,bot); g.stroke(); g.setLineDash([]); }
  g.fillStyle='#1a0f2a'; g.globalAlpha=.3; g.beginPath(); g.ellipse(2,top-3,bw*1.05,15,0,0,7); g.fill(); g.globalAlpha=1; g.restore(); // shadow under the chin
  g.strokeStyle=INK; g.lineWidth=2.6; g.stroke(p); k.R=R; k.X=w/2; k.Y=h-12; return k; }
function bling(c,L){ const {bw,top}=L; c.lineJoin=c.lineCap='round';
  if(L.collar){ const r=[]; for(let i=0;i<=30;i++){ const a=i/30*Math.PI*2,z=i%2?1.15:.9; r.push([Math.cos(a)*bw*1.02*z,top-1+Math.sin(a)*15*z]); } const q=poly(r); c.fillStyle='#aab0c4'; c.fill(q); c.strokeStyle=INK; c.lineWidth=2.5; c.stroke(q); c.strokeStyle='#e4e8f4'; c.lineWidth=2; c.beginPath(); for(let i=0;i<9;i++){ const x=-bw*.8+i*bw*.2; c.moveTo(x,top+2); c.lineTo(x+(i-4)*.8,top+9); } c.stroke(); }
  if(L.scarf){ c.fillStyle=L.scarf; c.strokeStyle=INK; c.lineWidth=2.6; const q=new Path2D(`M${-bw*.8} ${top} Q0 ${top+26} ${bw*.86} ${top-2} L${bw*.8} ${top+13} Q0 ${top+38} ${-bw*.8} ${top+14}Z`), r=new Path2D(`M${bw*.1} ${top+24} L${bw*.45} ${top+22} L${bw*.6} ${top+58} L${bw*.12} ${top+60}Z`); c.fill(r); c.stroke(r); c.fill(q); c.stroke(q); }
  if(L.chain){ const n=9,pt=i=>{ const u=i/(n-1)*2-1; return [u*bw*.74+3,top+8+(1-u*u)*27]; }; for(let i=0;i<n;i++){ const[x,y]=pt(i); c.beginPath(); c.ellipse(x,y,4.6,3.4,i%2?.6:-.5,0,7); c.lineWidth=4.4; c.strokeStyle=INK; c.stroke(); c.lineWidth=2.2; c.strokeStyle='#ffc830'; c.stroke(); } const y=top+43; c.fillStyle='#ffc830'; c.strokeStyle=INK; c.lineWidth=2.4; c.beginPath(); c.arc(3,y,8.5,0,7); c.fill(); c.stroke(); c.fillStyle='#fff2b0'; c.beginPath(); c.arc(.6,y-2.6,2.4,0,7); c.fill(); c.fillStyle='#b97a10'; c.beginPath(); c.ellipse(3.6,y+2,3,2.3,0,0,7); c.fill(); for(const x of[-1.4,1.8,5.2,8]){ c.beginPath(); c.arc(x+.4,y-2.2,1.2,0,7); c.fill(); } } }
// ---------- face, in walk1 head pixels ----------
function face(c,L,p){ const fur=L.mark==='cap'?L.b2:L.mark?L.b:L.b, big=L.big?1.1:1; c.lineJoin=c.lineCap='round';
  if(!L.glasses)for(const [x,y,rx,ry,q] of [[282,138,33,32,-1],[358,131,17,29,1]]){ if(p.lid>.85){ c.strokeStyle=L.line||INK; c.globalAlpha=L.line?.55:1; c.lineWidth=11; c.beginPath(); c.moveTo(x-rx*big*.9,y+2); c.quadraticCurveTo(x,y+ry*.8,x+rx*big*.9,y); if(L.line){ c.stroke(); c.globalAlpha=1; c.strokeStyle=INK; c.lineWidth=7; } c.stroke(); c.globalAlpha=1; continue; } const e=new Path2D(); e.ellipse(x,y,rx*big,ry*big,0,0,7); const lid=clamp01(p.lid), top=y-ry*big*1.06+lid*ry*big*2.15, br=-q*p.brow*.42, dx=rx*.8;
    c.save(); c.clip(e); c.fillStyle='#fff3dc'; c.fillRect(x-60,y-60,120,120); c.fillStyle='#d9b9a0'; c.globalAlpha=.55; c.fillRect(x-60,top-60,120,60+ry*.3); c.globalAlpha=1;
    const ix=x+(L.big?1:rx*.28)*(q<0?1:-.1)+p.look*rx*.28, iy=y+1, a=rx*(L.big?.86:.62), b=ry*(L.big?.9:.86); c.fillStyle=L.eye; c.beginPath(); c.ellipse(ix,iy,a,b,0,0,7); c.fill(); c.lineWidth=3; c.strokeStyle=INK; c.stroke(); c.fillStyle='#0d0808'; c.beginPath(); c.ellipse(ix+a*.1,iy-b*.18,a*(L.big?.82:.66),b*(L.big?.8:.7),0,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.ellipse(ix+a*.22,iy-b*.42,a*.22,b*.2,0,0,7); c.fill(); if(L.big){ c.beginPath(); c.ellipse(ix-a*.35,iy+b*.35,a*.13,b*.12,0,0,7); c.fill(); }
    c.save(); c.translate(x,top); c.rotate(br); c.fillStyle=fur; c.fillRect(-70,-90,140,90); c.fillStyle=L.s; c.globalAlpha=.35; c.fillRect(-70,-9,140,9); c.restore(); c.restore();
    c.strokeStyle=INK; c.lineWidth=3.4; c.stroke(e); c.save(); c.clip(e); c.translate(x,top); c.rotate(br); c.lineWidth=9; c.beginPath(); c.moveTo(-60,0); c.lineTo(60,0); c.stroke(); c.restore(); if(lid<.3){ c.lineWidth=7; c.beginPath(); c.ellipse(x,y,rx*big,ry*big,0,Math.PI*1.08,Math.PI*1.92); c.stroke(); } if(q<0){ c.lineWidth=5; c.beginPath(); c.moveTo(x-rx*big*.96,y-6); c.lineTo(x-rx*big-7,y-10); c.stroke(); }
    if(Math.abs(p.brow)>.15){ c.save(); c.translate(x+(q<0?6:0),y-ry*big-9); c.rotate(-q*p.brow*.6); c.strokeStyle=L.line||L.s2||L.s; c.lineWidth=6; c.beginPath(); c.moveTo(-dx,0); c.quadraticCurveTo(0,-5,dx,0); c.stroke(); c.restore(); } }
  else { c.save(); c.strokeStyle=INK; c.lineWidth=4; for(const[x,y,w,h]of[[246,110,72,50],[336,106,46,48]]){ c.fillStyle='#14121c'; c.beginPath(); c.roundRect(x,y,w,h,[8,8,20,20]); c.fill(); c.stroke(); c.save(); c.clip(); c.fillStyle='#8fc3ff'; c.globalAlpha=.75; c.fill(poly([[x+8,y],[x+22,y],[x+6,y+h],[x-8,y+h]])); c.globalAlpha=.4; c.fill(poly([[x+30,y],[x+36,y],[x+20,y+h],[x+14,y+h]])); c.restore(); } c.lineWidth=8; c.beginPath(); c.moveTo(316,118); c.lineTo(338,116); c.moveTo(246,118); c.lineTo(212,108); c.stroke(); c.restore(); }
  if(L.scar){ c.strokeStyle=INK; c.lineWidth=7; const z=new Path2D('M262 84 Q276 128 268 178'); c.globalAlpha=.35; c.stroke(z); c.globalAlpha=1; c.strokeStyle='#f0a9a6'; c.lineWidth=4; c.stroke(z); c.lineWidth=2.6; c.beginPath(); for(const[x,y]of[[266,96],[272,170]]){ c.moveTo(x-7,y); c.lineTo(x+8,y-3); } c.stroke(); }
  if(L.lash){ c.strokeStyle=INK; c.lineWidth=5; c.beginPath(); for(const[a,b,d,e]of[[250,124,234,116],[255,114,241,102],[263,107,253,93]]){ c.moveTo(a,b); c.lineTo(d,e); } c.stroke(); }
  if(L.bow){ c.save(); c.translate(312,38); c.rotate(-.15); c.strokeStyle=INK; c.lineWidth=4; c.fillStyle=L.bow; for(const q of[-1,1]){ const b=new Path2D(`M0 0 Q${q*20} -26 ${q*36} -17 Q${q*31} 0 ${q*36} 17 Q${q*20} 24 0 0Z`); c.fill(b); c.stroke(b); } c.beginPath(); c.arc(0,0,9,0,7); c.fillStyle='#ffb3cb'; c.fill(); c.stroke(); c.restore(); }
  if(L.stache){ const b=new Path2D('M342 166 Q322 162 300 178 Q290 186 278 180 Q288 200 312 192 Q332 188 342 174 Q352 186 366 184 Q376 180 380 170 Q372 174 364 168 Q352 160 342 166Z'); c.fillStyle='#2b1a12'; c.fill(b); }
  c.fillStyle=L.nose; c.strokeStyle=INK; c.lineWidth=2.6; const n=new Path2D('M331 156 Q342 151 353 156 Q350 167 342 168 Q334 166 331 156Z'); c.fill(n); c.stroke(n);
  const ln=L.line||INK, m=p.mouth; c.strokeStyle=ln; c.lineWidth=3.2; c.beginPath(); 
  if(m==='grin'){ const o=new Path2D('M276 168 Q312 184 341 175 Q358 172 367 164 Q371 190 350 203 Q318 212 294 199 Q279 189 276 168Z'); c.fillStyle='#b9485a'; c.fill(o); c.save(); c.clip(o); c.strokeStyle='#a8957e'; c.lineWidth=1.3; const xs=[272,284,297,311,326,340,351,360,369]; for(let i=0;i<8;i++){ const a=xs[i]+1,w=xs[i+1]-a, y=[168,173,177,178,176,173,169,164][i]; c.fillStyle='#fffaf0'; c.beginPath(); c.roundRect(a,y,w,13,3); c.fill(); c.stroke(); c.beginPath(); c.roundRect(a+1,y+14.5,w-1,14,3); c.fill(); c.stroke(); } c.restore(); c.strokeStyle=INK; c.lineWidth=4.5; c.stroke(o); c.strokeStyle=ln; c.lineWidth=2.6; c.beginPath(); c.moveTo(270,163); c.quadraticCurveTo(272,170,279,172); c.moveTo(369,158); c.lineTo(368,167); c.stroke(); return; }
  if(m==='open'||m==='angry'){ const o=new Path2D(m==='open'?'M312 176 Q330 184 342 175 Q352 180 360 173 Q360 199 338 203 Q314 201 312 176Z':'M306 180 Q326 170 342 174 Q354 170 364 172 Q364 190 344 198 Q318 204 306 180Z'); c.fillStyle='#6d1a22'; c.fill(o); c.save(); c.clip(o); c.fillStyle='#e8737a'; c.beginPath(); c.ellipse(337,203,15,10,0,0,7); c.fill(); c.fillStyle='#fffaf0'; for(const[x,y]of m==='open'?[[322,177],[352,175]]:[[317,174],[356,170]]) c.fill(poly([[x-5,y-3],[x+5,y-3],[x,y+10]])); c.restore(); c.strokeStyle=INK; c.lineWidth=3.6; c.stroke(o); return; }
  c.moveTo(342,168); c.lineTo(341,176); if(m==='sad'){ c.moveTo(320,188); c.quadraticCurveTo(334,174,351,184); } else if(m==='flat'){ c.moveTo(322,181); c.lineTo(354,179); } else if(m==='smirk'){ c.moveTo(316,178); c.quadraticCurveTo(334,190,360,172); c.lineTo(363,166); } else { c.moveTo(318,176); c.quadraticCurveTo(330,190,341,177); c.quadraticCurveTo(350,187,360,173); } c.stroke(); }
const stamp=(c,k)=>c.drawImage(k,k.ox,k.oy);
function crewHead(c,K,L,p,over){ stamp(c,K.head); face(c,L,p); if(over)over(c); }
// A bent arm: one smooth tapered shape through the elbow, shaded and striped like the painted fur.
function armTube(c,x0,y0,ex,ey,x1,y1,w0,w1,L,q){ const qx=2*ex-(x0+x1)/2,qy=2*ey-(y0+y1)/2,A=[],B=[],M=[],n=16; for(let i=0;i<=n;i++){ const t=i/n,u=1-t,x=u*u*x0+2*u*t*qx+t*t*x1,y=u*u*y0+2*u*t*qy+t*t*y1; let dx=2*u*(qx-x0)+2*t*(x1-qx),dy=2*u*(qy-y0)+2*t*(y1-qy); const d=Math.hypot(dx,dy)||1,w=(w0+(w1-w0)*t)/2; dx/=d;dy/=d; M.push([x,y,dx,dy,w]); A.push([x-dy*w,y+dx*w]); B.push([x+dy*w,y-dx*w]); if(!L.wear||L.wear!=='track')if(i===6||i===9){ const S=q<0?1:-1,k=S>0?A:B; k.push([x-dy*w*S-dy*S*4+dx*5,y+dx*w*S+dx*S*4+dy*5]); } }
  const sleeve=L.wear==='track', col=sleeve?[L.c2,L.c1,L.c3]:[L.s,L.b,L.l], P=poly(A.concat(B.reverse())); c.lineJoin='round'; c.strokeStyle=INK; c.lineWidth=5.2; c.stroke(P); c.fillStyle=col[1]; c.fill(P); c.beginPath(); c.arc(x0,y0+1,w0*.56,0,7); c.fill(); c.save(); c.clip(P);
  const tip=sleeve||L.hands?null:L.mark==='points'?L.b2:L.l; if(tip){ const g=c.createLinearGradient(M[8][0],M[8][1],x1,y1); g.addColorStop(0,L.b); g.addColorStop(.75,tip); g.addColorStop(1,tip); c.strokeStyle=g; c.lineWidth=w0*1.6; c.lineCap='butt'; c.beginPath(); for(let i=8;i<=n;i++)i>8?c.lineTo(M[i][0],M[i][1]):c.moveTo(M[i][0],M[i][1]); c.stroke(); }
  c.strokeStyle=col[0]; c.globalAlpha=.6; c.lineWidth=w0*.5; c.beginPath(); M.forEach(([x,y,dx,dy,w],i)=>{ const S=dx>=0?1:-1; const X=x-dy*w*.95*S,Y=y+dx*w*.95*S; i?c.lineTo(X,Y):c.moveTo(X,Y); }); c.stroke();
  if(L.tabby){ c.globalAlpha=.85; c.fillStyle=L.s; for(const i of[4,7,10]){ const[x,y,dx,dy,w]=M[i]; c.beginPath(); c.moveTo(x+dy*w*1.2,y-dx*w*1.2); c.quadraticCurveTo(x+dx*3,y+dy*3,x-dy*w*.6,y+dx*w*.6); c.quadraticCurveTo(x+dx*5,y+dy*5,x+dy*w*1.2+dx*5,y-dx*w*1.2+dy*5); c.fill(); } }
  if(sleeve){ c.globalAlpha=1; c.strokeStyle='#f3f5ff'; c.lineWidth=1.7; for(const z of[-.15,.35]){ c.beginPath(); M.forEach(([x,y,dx,dy,w],i)=>{ const X=x+dy*w*z,Y=y-dx*w*z; i?c.lineTo(X,Y):c.moveTo(X,Y); }); c.stroke(); } }
  if(q>0){ c.globalAlpha=.16; c.fillStyle='#2a1030'; c.fill(P); } c.restore(); }
function hand2(c,x,y,a,type,L){ c.save(); c.translate(x,y); c.rotate(a); c.lineCap='round'; const f=L.l, F=(w,col)=>{ c.strokeStyle=col; c.lineWidth=w; c.beginPath(); const fan=type==='open'?.4:.12; [[-1.5,18],[-.5,22],[.5,22],[1.5,17]].forEach(([i,l])=>{ c.moveTo(3,i*3.9); c.lineTo(3+Math.cos(i*fan)*l,i*3.9+Math.sin(i*fan)*l); }); if(type==='open'){ c.moveTo(0,-5); c.lineTo(5,-17); } c.stroke(); };
  if(type==='fist'){ c.beginPath(); c.ellipse(3,0,11,10,0,0,7); c.fillStyle=f; c.fill(); c.strokeStyle=INK; c.lineWidth=2.6; c.stroke(); c.lineWidth=1.8; c.beginPath(); for(let i=-1;i<2;i++){ c.moveTo(6,i*5.2); c.lineTo(13,i*4.4); } c.stroke(); }
  else { F(9.6,INK); c.beginPath(); c.arc(0,0,11,0,7); c.fillStyle=INK; c.fill(); F(5.2,f); c.beginPath(); c.arc(0,0,8.4,0,7); c.fillStyle=f; c.fill(); c.fillStyle='#a57fae'; c.globalAlpha=.75; c.beginPath(); c.ellipse(0,1,4.4,3.6,0,0,7); c.fill(); }
  c.restore(); }
const U=.46; // art pixels to game units
function upright(c,name,x,y,s,o){ if(dancing(c,name,x,y,s,o))return; const L=LOOK[name],K=kit(name),p=Object.assign({},REST,o.pose),T=o.t||0,{bw,top,hip}=L; c.save(); c.translate(x,y); c.imageSmoothingQuality='high'; if(!o.noShadow){ c.fillStyle='rgba(20,14,50,.24)'; c.beginPath(); c.ellipse(0,0,(bw+18)*s,10*s,0,0,7); c.fill(); }
  c.scale(s*(o.flip?-1:1),s); c.scale(1+p.sq*.1,1-p.sq*.1);
  // tail, legs
  c.save(); c.translate(-bw*.55+p.sway*.4,hip+4); c.rotate(.5+Math.sin(T*2.4)*.16); c.scale(U*.95,U*.95); c.translate(-140,-308); stamp(c,K.tail); c.restore();
  const lh=(-hip+13)/110, leg=q=>{ const l=q<0?p.ll:p.lr; c.save(); c.translate(q*bw*.46+(q<0?-1:5)+p.sway*.4,hip-13-Math.max(0,l)*9); c.rotate(.13+(q>0?-.05:.02)-l*.12); c.scale(U*(.95+(bw-22)*.012),lh); c.translate(-162,-290); if(q>0){ c.beginPath(); c.rect(60,318,200,120); c.clip(); } stamp(c,q>0?K.farH:K.hind); c.restore(); };
  leg(1);
  c.save(); c.translate(p.sway,0); c.drawImage(K.torso,-K.torso.X,-K.torso.Y,K.torso.width/K.torso.R,K.torso.height/K.torso.R); c.restore(); leg(-1);
  const dy=(top+108)*.9, sh=top+13, near=Math.abs;
  const arm=q=>{ const X=q<0?'l':'r'; let hx=p[X+'x']+p.sway,hy=p[X+'y']+dy; if(near(p[X+'x'])<34)hx+=25*clamp01((-p[X+'y']-72)/24); const sx=q*bw*.74+p.sway,ex=p[X+'ex']+p.sway+q*(bw-24)*.6,ey=p[X+'ey']+dy; hx+=q*(bw-24)*(near(p[X+'x'])<34?0:.6); const k=q>0?K.far:K.fore; armTube(c,sx,sh,ex,ey,hx,hy,17*L.arm,12.5*L.arm,L,q);
    const a=Math.atan2(hy-(ey*.7+sh*.3),hx-(ex*.7+sx*.3)); if(L.hands)hand2(c,hx,hy,a,q<0?p.hl:p.hr_,L); else { c.save(); c.translate(hx,hy); c.rotate(a-.86); const z=U*.98*L.arm; c.scale(z,z); c.translate(-333,-366); c.beginPath(); c.ellipse(341,370,35,29,.7,0,7); c.clip(); stamp(c,q>0?K.far:K.fore); c.restore(); } };
  const headOn=()=>{ const z=U*L.hs; c.save(); c.translate(p.sway*1.2+p.hx,top+3+p.hy); c.rotate(p.hr); c.scale(z*(L.hw||1),z); c.translate(-288,-198); crewHead(c,K,L,p); c.restore(); };
  const hi=X=>p[X+'y']+dy<top+14; if(!hi('l'))arm(-1); if(!hi('r'))arm(1); c.save(); c.translate(p.sway,0); bling(c,L); c.restore(); headOn(); if(hi('l'))arm(-1); if(hi('r'))arm(1); c.restore(); }
function onFour(c,name,x,y,s,o){ const L=LOOK[name],K=kit(name),T=o.t||0; c.save(); c.translate(x,y); c.fillStyle='rgba(20,14,50,.24)'; c.beginPath(); c.ellipse(0,0,64*s,10*s,0,0,7); c.fill(); const k=s*.49*(L.hs>1.01?1.02:L.hs); c.scale(k*(o.flip?-1:1),k*(name==='har'?1.06:1)); if(o.tilt)c.rotate(o.tilt); c.imageSmoothingQuality='high'; const n=o.act;
  if(n==='hit'||n==='duck'||n==='sleep'){ const i=posePic(name,n),br=Math.sin(T*2.4)*.012; c.scale(1-br*.4,1+br); c.drawImage(i,-STILL[n][1],-i.height+5); }
  else { c.translate(-225,-396); fourLegs(c,o.m||0,o.amt==null?1:o.amt,T,false,K,h=>face(h,L,Object.assign({},REST,{look:.3},o.pose)),L.scarf); } c.restore(); }
// Paint the crew in small steps after loading, so no scene has to wait for it.
(function warm(q){ const go=()=>{ if(!heroReady)return setTimeout(go,300); const f=q.shift(); if(f){ try{f();}catch(e){} setTimeout(go,120); } }; setTimeout(go,500); })([...Object.keys(LOOK).map(n=>()=>kit(n)),...['tough','thin','white'].flatMap(n=>['hit','duck','sleep'].map(a=>()=>posePic(n,a)))]);
function crewFace(name,size,pose){ const v=el0(size*2,size*2); v.style.width=v.style.height=size+'px'; const g=v.getContext('2d'),K=kit(name),L=LOOK[name],k=size*2/292; g.imageSmoothingQuality='high'; g.scale(k,k); g.translate(-142,28); const b=K.torso,z=1.75/U*Math.min(1,26/L.bw+.1); g.save(); g.translate(268,196-L.top*z); g.scale(z,z); g.drawImage(b,-b.X,-b.Y,b.width/b.R,b.height/b.R); bling(g,L); g.restore(); crewHead(g,K,L,Object.assign({},REST,pose)); return v; }
