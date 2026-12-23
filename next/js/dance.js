// The two signature moves: Далжгар Хар's hand routine and С.Гууба's scuba dance.
// Each has its own front-facing puppet. Timing comes from the reference clips: quick snaps, then holds.
// Everything is a pure function of time, so the street, fights, stage and share video all show the same move.
const lerp=(a,b,k)=>a+(b-a)*k, snap=k=>{ k=clamp01(k); const q=k-1; return 1+2.4*q*q*q+1.4*q*q; }, soft=k=>{ k=clamp01(k); return k*k*(3-2*k); };
// ---------- drawing tools: rounded chains with one shared ink outline ----------
function chain(pts,P=new Path2D()){ pts.forEach(([x,y,r],i)=>{ P.moveTo(x+r,y); P.arc(x,y,r,0,Math.PI*2); if(!i)return; const[a,b,q]=pts[i-1],dx=x-a,dy=y-b,d=Math.hypot(dx,dy); if(d<.01)return; const nx=-dy/d,ny=dx/d; P.moveTo(a-nx*q,b-ny*q); P.lineTo(x-nx*r,y-ny*r); P.lineTo(x+nx*r,y+ny*r); P.lineTo(a+nx*q,b+ny*q); P.closePath(); }); return P; }
function tuft(P,x,y,a,len,w){ const X=Math.cos(a),Y=Math.sin(a); P.moveTo(x+Y*w,y-X*w); P.quadraticCurveTo(x+X*len*.5+Y*w*.7,y+Y*len*.5-X*w*.7,x+X*len,y+Y*len); P.quadraticCurveTo(x+X*len*.35-Y*w*.2,y+Y*len*.35+X*w*.2,x-Y*w,y+X*w); P.closePath(); }
function bend(S,E,W,r,n=7){ const a=[lerp(S[0],E[0],.62),lerp(S[1],E[1],.62)],b=[lerp(E[0],W[0],.4),lerp(E[1],W[1],.4)],o=[[S[0],S[1],r[0]]]; for(let i=0;i<=n;i++){ const t=i/n,u=1-t; o.push([u*u*a[0]+2*u*t*E[0]+t*t*b[0],u*u*a[1]+2*u*t*E[1]+t*t*b[1],lerp(r[1],r[2],t)]); } o.push([W[0],W[1],r[3]]); return o; }
const lit=(pts,dx,dy,k)=>chain(pts.map(([x,y,r])=>[x+dx*r,y+dy*r,r*k]));
function inked(c,P,col,w=5){ c.lineJoin=c.lineCap='round'; c.strokeStyle=INK; c.lineWidth=w; c.stroke(P); c.fillStyle=col; c.fill(P); }
function furry(c,P,pts,L,w){ inked(c,P,L.s,w); c.save(); c.clip(P); c.fillStyle=L.b; c.fill(lit(pts,-.17,-.2,.93)); c.fillStyle=L.l; c.globalAlpha=.6; c.fill(lit(pts,-.42,-.42,.36)); c.restore(); }
// ---------- hands. Wrist at 0,0, fingers along +x, thumb on the -y side ----------
const HANDS={
  open:{palm:[[0,0,8],[11,0,12]],f:[[[13,-8,5],[24,-14,4.8],[32,-19,4]],[[17,-3,5],[31,-5.5,4.8],[41,-7,4]],[[17,3.5,5],[31,6,4.8],[40,8.5,4]],[[13,9,4.8],[23,15,4.4],[30,20.5,3.7]]],th:[[3,-7,5.6],[8,-18,5],[14,-28,4]],pads:1},
  flat:{palm:[[0,0,8],[12,0,11.5]],f:[[[14,-7,4.8],[33,-6,4]],[[16,-2.4,5],[40,-1.6,4.1]],[[16,2.6,5],[39,3,4.1]],[[14,7.4,4.7],[32,7.4,3.8]]],th:[[4,-7,5.4],[13,-14,4.8],[21,-17,4]],cr:[[17,-4.6,34,-3.8],[18,.2,39,.8],[17,5.1,33,5.3]]},
  fist:{palm:[[0,0,8],[9,0,12.5]],f:[[[12,-8.5,5],[17,-8.5,5]],[[13,-2.8,5.2],[19,-2.8,5.2]],[[13,3,5.2],[18.5,3,5.2]],[[12,8.5,4.8],[16,8.5,4.8]]],th:[[3,-8,5.2],[12,-14.5,4.8],[18,-13.5,4.4]],cr:[[11,-5.7,22,-5.7],[11,0,23,0],[11,6,21,6]]},
  thumb:{palm:[[0,0,8.5],[9,1,13]],f:[[[12,-7,5.2],[18,-7,5.2]],[[13,-1,5.4],[20,-1,5.4]],[[13,5,5.4],[19,5,5.4]],[[11,10.5,4.8],[16,10.5,4.8]]],th:[[3,-8,6.2],[10,-21,5.6],[18,-33,4.8],[21,-38,4.2]],cr:[[11,-4,23,-4],[11,2,24,2],[10,8,21,8]],tip:1}
};
for(const h of Object.values(HANDS)){ h.P=chain(h.palm); h.f.forEach(q=>chain(q,h.P)); chain(h.th,h.P); }
function manus(c,type,x,y,a,s,flip,L){ const H=HANDS[type]; c.save(); c.translate(x,y); c.rotate(a); c.scale(s,s*flip); const all=[h=>lit(h,-.12,-.2*flip,.8)]; inked(c,H.P,L.s,5/s); c.fillStyle=L.b; for(const q of[H.palm,...H.f,H.th])c.fill(all[0](q)); c.fillStyle=L.l; c.globalAlpha=.75; for(const q of[...H.f,H.th])c.fill(lit(q.slice(-2),-.2,-.3*flip,.42)); c.globalAlpha=1;
  if(H.pads){ c.fillStyle=L.pad||'#a57fae'; c.beginPath(); c.ellipse(10,1,6.6,7.4,0,0,7); c.fill(); for(const q of[...H.f,H.th]){ const[X,Y,r]=q[q.length-1]; c.beginPath(); c.arc(X-1,Y,r*.62,0,7); c.fill(); } }
  if(H.tip){ const[X,Y]=H.th[3]; c.fillStyle='#c99ab4'; c.globalAlpha=.8; c.beginPath(); c.ellipse(X-1.5,Y+4,2.6,5,.5,0,7); c.fill(); c.globalAlpha=1; }
  if(H.cr){ c.strokeStyle=INK; c.lineWidth=1.9; c.beginPath(); H.cr.forEach(([p,q,r,z])=>{ c.moveTo(p,q); c.lineTo(r,z); }); c.stroke(); } c.restore(); }
// The hand he throws at the camera. Drawn at full size around its knuckle, then scaled up from nothing.
const GIANT=(()=>{ const palm=[[0,0,20],[-3,24,23],[-3,50,24]], f=[[[-21,56,8.5],[-23,92,8.6],[-21,112,7]],[[-8.5,60,9.2],[-10,104,9.2],[-9,126,7.4]],[[4.5,60,9.2],[4,103,9],[3,124,7.2]],[[16.5,55,8.2],[17,88,8],[15,106,6.4]]], th=[[8,6,14],[26,16,12],[48,15,9.4],[68,7,8],[82,-1,6.6]], P=chain(palm); f.forEach(q=>chain(q,P)); chain(th,P); return {palm,f,th,P}; })();
function giant(c,x,y,a,s,L){ const H=GIANT; c.save(); c.translate(x,y); c.rotate(a); c.scale(s,s); inked(c,H.P,L.s,5.5/s); c.save(); c.clip(H.P); c.fillStyle=L.b; for(const q of[H.palm,...H.f,H.th])c.fill(lit(q,-.14,-.12,.84)); c.fillStyle=L.l; c.globalAlpha=.55; for(const q of[...H.f,H.th])c.fill(lit(q,-.3,-.3,.34)); c.globalAlpha=.5; c.beginPath(); c.ellipse(-9,24,8,22,.08,0,7); c.fill(); c.restore();
  c.strokeStyle=INK; c.lineWidth=2.6; c.beginPath(); for(const[p,q,r,z]of[[-14,64,-16,108],[-2,66,-3,118],[10.5,64,10,102]]){ c.moveTo(p,q); c.lineTo(r,z); } c.moveTo(20,30); c.quadraticCurveTo(15,40,18,52); c.stroke(); c.fillStyle='#c99ab4'; c.globalAlpha=.85; c.beginPath(); c.ellipse(75,3,8,3.4,-.45,0,7); c.fill(); c.restore(); }
// ---------- head with a tilt up and down: the face slides over the painted head ----------
let HEADC=null;
function domed(c,K,L,p,pitch){ if(Math.abs(pitch)<.04)return crewHead(c,K,L,p); HEADC=HEADC||el0(560,480); const g=HEADC.getContext('2d'); g.setTransform(1,0,0,1,0,0); g.globalCompositeOperation='source-over'; g.clearRect(0,0,560,480); g.translate(60,80); stamp(g,K.head); g.globalCompositeOperation='source-atop';
  g.save(); g.translate(0,pitch>0?pitch*62:pitch*30); g.translate(310,150); g.scale(1,1-Math.abs(pitch)*.42); g.translate(-310,-150); face(g,L,p); g.restore(); g.globalCompositeOperation='source-over'; c.drawImage(HEADC,-60,-80); }
function skull(c,K,L,x,y,z,r,pitch,p){ c.save(); c.translate(x,y); c.rotate(r); c.scale(z,z*(1-Math.max(0,pitch)*.2)); c.translate(-306,-198); domed(c,K,L,p,pitch); c.restore(); }
// ---------- Далжгар Хар ----------
// L = his arm on the left of the screen, R = right. w wrist, e elbow, a hand angle, h hand shape. G = size of the giant hand.
const HB=.4875, HAR_BEATS=8, HAR_LEN=HB*HAR_BEATS;
const HK=[ // beat, beats taken to get there, pose
 [0,.22,{x:0,y:0,hx:0,hy:0,hr:0,pi:0,Lw:[-32,-92],Le:[-58,-62],La:-.35,Lh:'thumb',Rw:[24,-80],Re:[50,-74],Ra:3.0,Rh:'fist',mouth:'flat',lid:.2,brow:0,look:0,G:0}],
 [.45,.3,{x:3,y:-2,hx:14,hy:-3,hr:.17,Lw:[-50,-114],Le:[-52,-96],La:1.5,G:1,mouth:'flat',lid:.06,look:.35,Rw:[14,-84]}],
 [1.5,.16,{x:0,y:2,hx:-3,hy:2,hr:-.05,G:0,Lw:[-32,-92],Le:[-62,-62],La:.12,Lh:'flat',Rw:[30,-94],Re:[60,-64],Ra:3.0,Rh:'flat',mouth:'grin',lid:.22,look:0}],
 [1.72,.2,{x:0,y:-5,hx:-2,hy:-5,hr:-.07,Lw:[-86,-104],Le:[-60,-62],La:-2.05,Lh:'open',Rw:[86,-112],Re:[60,-64],Ra:-1.08,Rh:'open',lid:.1}],
 [2.32,.16,{x:0,y:3,hx:0,hy:3,hr:-.02,Lw:[-31,-90],Le:[-60,-64],La:-.18,Lh:'flat',Rw:[31,-88],Re:[60,-64],Ra:3.3,Rh:'flat',lid:.28}],
 [2.62,.12,{y:0,Lw:[-40,-94],Rw:[41,-92],hy:0}],[2.76,.12,{y:3,Lw:[-31,-89],Rw:[31,-88],hy:3,hr:.03}],
 [3.0,.2,{y:-6,hx:3,hy:-6,hr:.06,Lw:[-80,-112],Le:[-60,-66],La:-1.85,Lh:'open',Rw:[78,-120],Re:[60,-68],Ra:-1.3,Rh:'open',lid:.06,mouth:'grin'}],
 [3.38,.16,{y:-1,hx:2,hy:-1,hr:0,Lw:[-33,-100],Le:[-60,-70],La:-.2,Lh:'flat',Rw:[33,-96],Re:[60,-68],Ra:3.35,Rh:'flat',mouth:'open',lid:0}],
 [3.66,.24,{x:-2,y:6,hx:-3,hy:9,hr:-.05,pi:.1,Lw:[-24,-103],Le:[-58,-76],La:-.06,Lh:'flat',Rw:[34,-86],Re:[58,-70],Ra:3.1,Rh:'flat',mouth:'flat',lid:.42,brow:.75}],
 [4.12,.3,{x:-3,y:13,hx:0,hy:24,hr:.12,pi:1,Lw:[-26,-92],Le:[-58,-78],La:-.2,Rw:[28,-62],Re:[54,-72],Ra:2.95,Rh:'fist',lid:1,brow:.3}],
 [4.92,.2,{x:0,y:1,hx:0,hy:1,hr:.03,pi:.04,Lw:[-23,-109],Le:[-57,-80],La:-.16,lid:.3,brow:.8,look:.1}],
 [5.5,.5,{hy:-2,hr:-.05,lid:.36}],
 [6.0,.24,{x:2,y:-3,hx:3,hy:-6,hr:-.1,pi:-.75,Lw:[-36,-102],Le:[-60,-72],La:-1.25,Lh:'open',lid:.9,brow:0}],
 [6.34,.14,{La:-.7,Lw:[-28,-108],hr:-.05}],[6.54,.14,{La:-1.4,Lw:[-38,-101],hr:-.11}],[6.76,.14,{La:-.75,Lw:[-28,-107],hr:-.04}],
 [7.02,.24,{x:0,y:0,hx:0,hy:0,hr:.02,pi:0,Lw:[-36,-98],Le:[-60,-68],La:-1.0,lid:.5,brow:.35,look:.2}],
 [7.44,.22,{y:3,hy:3,Lw:[-32,-90],Le:[-58,-62],La:-.1,Lh:'fist',Rw:[30,-90],Re:[54,-66],Ra:3.2,lid:.28,brow:0}]
];
HK.reduce((a,k)=>k[2]=Object.assign({},a,k[2]),HK[0][2]);
const mixP=(a,b,k,q)=>{ const o={}; for(const n in b){ const u=a[n],v=b[n]; o[n]=typeof v==='number'?lerp(u,v,k):Array.isArray(v)?[lerp(u[0],v[0],k),lerp(u[1],v[1],k)]:q>.45?v:u; } for(const n of['La','Ra']){ let d=b[n]-a[n]; d-=Math.round(d/6.2832)*6.2832; o[n]=a[n]+d*k; } return o; };
function harPose(t){ const b=((t/HB)%HAR_BEATS+HAR_BEATS)%HAR_BEATS; let i=HK.length-1; while(i&&HK[i][0]>b)i--; const[at,d,p]=HK[i],q=(b-at)/d; return q>=1?p:mixP(HK[(i+HK.length-1)%HK.length][2],p,snap(q),q); }
const HAR_CLAPS=[1.6,2.42,2.86,3.5].map(b=>b*HB); // moments the palms meet
const harHit=t=>{ const d=((t%HAR_LEN)+HAR_LEN)%HAR_LEN; let z=9; HAR_CLAPS.forEach(q=>{ if(d>=q)z=Math.min(z,d-q); }); return z; };
function harPuppet(c,name,x,y,s,o,t){ const L=LOOK[name],K=kit(name),H=o.pose&&o.pose.hold&&Object.assign({},HK[0][2],o.pose.hold),P=q=>H||harPose(q),p=P(t),w=P(t-.05),v=P(t-.09),u=P(t-.035),hit=H?9:harHit(t),b=t/HB; c.save(); c.translate(x,y); c.imageSmoothingQuality='high';
  if(!o.noShadow){ c.fillStyle='rgba(20,14,50,.26)'; c.beginPath(); c.ellipse(0,0,50*s,10*s,0,0,7); c.fill(); } c.scale(s*(o.flip?-1:1),s); c.lineJoin=c.lineCap='round';
  const br=Math.sin(t*3)*.6, X=p.x, Y=p.y, jolt=hit<.12?Math.sin(hit/.12*Math.PI)*2.2:0;
  // tail reacts late to the body
  const tw=Math.sin(b*Math.PI*.5)*9+(p.y-v.y)*1.6, tl=[]; for(let i=0;i<=9;i++){ const k=i/9; tl.push([30+k*34-k*k*8+tw*k*k,-22-k*k*46+Math.sin(k*3-t*4)*3*k,8.5+Math.sin(k*3)*2.4-k*2.5]); } const TP=chain(tl); tuft(TP,tl[9][0],tl[9][1]-3,-1.2,15,6); furry(c,TP,tl,L);
  // hips, chest and neck follow a bending spine
  const cx=X*1.4+(p.hx-X)*.25, cy=Y+br+jolt, sp=[]; for(let i=0;i<=10;i++){ const k=i/10; sp.push([cx*k*k,lerp(-42,-116+cy*1.0,k),k<.5?lerp(34,31,soft(k*2)):lerp(31,17,soft((k-.5)*2))]); }
  const B=chain(sp); for(const q of[-1,1]){ chain([[q*16,-30,19],[q*19,-13,11.5]],B); for(const[y0,xw,l]of[[-46,33,8],[-60,30,7],[-36,33,8]])tuft(B,q*xw+cx*.2,y0,q>0?.75:2.4,l+4,4.5); }
  inked(c,B,L.b,5); c.save(); c.clip(B); c.fillStyle=L.s; c.globalAlpha=.75; c.beginPath(); c.ellipse(36+cx*.5,-48,17,62,.1,0,7); c.fill(); c.globalAlpha=.5; c.beginPath(); c.ellipse(cx,-116+cy,34,17,0,0,7); c.fill(); c.globalAlpha=.5; c.fillStyle=L.l; c.beginPath(); c.ellipse(-22+cx*.4,-52,6,30,.12,0,7); c.fill(); c.globalAlpha=.42; const f=[]; for(let i=0;i<=20;i++){ const a=i/20*Math.PI*2,z=i%2?1.12:.88; f.push([cx*.6+Math.cos(a)*15*z,-74+cy*.6+Math.sin(a)*27*z]); } c.fill(poly(f)); c.globalAlpha=.8; c.strokeStyle=L.s; c.lineWidth=2; c.beginPath(); for(const[q,z]of[[-8,-62],[3,-70],[9,-56],[-2,-48],[-14,-78],[12,-82]]){ c.moveTo(q+cx*.5,z); c.lineTo(q-1.5+cx*.5,z+6); } c.stroke(); c.restore();
  for(const q of[-1,1]){ const F=chain([[q*19,-8.5,9],[q*24.5,-6.5,9.6]]); inked(c,F,L.b,4.6); c.save(); c.clip(F); c.fillStyle=L.l; c.globalAlpha=.7; c.beginPath(); c.ellipse(q*22,-13,12,5,0,0,7); c.fill(); c.restore(); c.strokeStyle=INK; c.lineWidth=2.1; c.beginPath(); for(const z of[-3.6,3.6]){ c.moveTo(q*24+z,-5.5); c.lineTo(q*24.4+z,1.5); } c.stroke(); }
  // clap sparks, behind the arms and head
  if(p.G<.05&&hit<.16&&p.mouth!=='flat'){ const k=hit/.16; c.strokeStyle='#fff3c4'; c.lineWidth=4.5*(1-k)+.5; c.beginPath(); for(let i=0;i<7;i++){ const a=-Math.PI*(.08+i*.14),r=46+k*18; c.moveTo(Math.cos(a)*r,-92+Math.sin(a)*r); c.lineTo(Math.cos(a)*(r+13),-92+Math.sin(a)*(r+13)); } c.stroke(); }
  // arms
  const SH=q=>[q*21+cx*.9,-101+cy];
  const arm=q=>{ const n=q<0?'L':'R', S=SH(q), W=[p[n+'w'][0]+X*.6,p[n+'w'][1]], E=[p[n+'e'][0]+X*.6,p[n+'e'][1]+cy*.5], U=[u[n+'w'][0]+u.x*.6,u[n+'w'][1]], sp2=Math.hypot(W[0]-U[0],W[1]-U[1]), g=n==='L'?p.G:0;
    const pts=bend(S,E,W,[15,13.5,11.5,lerp(8.6,17,clamp01(g))]), A=chain(pts); const ea=Math.atan2(E[1]-(S[1]+W[1])/2,E[0]-(S[0]+W[0])/2); if(g<.3)for(const z of[-.45,.25])tuft(A,lerp(E[0],(S[0]+W[0])/2,.32)+Math.cos(ea+z)*7,lerp(E[1],(S[1]+W[1])/2,.32)+Math.sin(ea+z)*7,ea+z+.25,13,4.5);
    furry(c,A,pts,L); c.save(); c.clip(B); c.fillStyle=L.b; c.beginPath(); c.arc(S[0]-q*4,S[1]+2,14.6,0,7); c.fill(); c.restore();
    if(sp2>13&&g<.05){ c.save(); c.fillStyle=L.b; const d=clamp01(sp2/50); for(const[k,a]of[[.95,.22],[.55,.38]]){ c.globalAlpha=a*d; const e=[W[0]+Math.cos(p[n+'a'])*15,W[1]+Math.sin(p[n+'a'])*15]; c.fill(chain([[e[0],e[1],14],[e[0]+(U[0]-W[0])*k,e[1]+(U[1]-W[1])*k,9]])); } c.restore(); }
    if(g<.12)manus(c,p[n+'h'],W[0],W[1],p[n+'a'],1.06,q<0?1:-1,L); };
  const f2=Object.assign({},REST,{mouth:p.mouth,lid:clamp01(p.lid+((b%HAR_BEATS)>5.3&&(b%HAR_BEATS)<5.42?.6:0)),brow:p.brow,look:p.look}), hx=lerp(p.hx,w.hx,.6),hy=lerp(p.hy,w.hy,.6),hr=lerp(p.hr,w.hr,.6);
  arm(1); const high=p.Lw[1]<-104||p.pi>.5||p.G>.05; if(!high)arm(-1); skull(c,K,L,cx+hx*.8,-117+Y+hy+br+jolt,U*.88,hr,p.pi,f2); if(high&&p.G<=.05)arm(-1); else if(p.G>.05){ arm(-1); const k=clamp01(p.G)*1.0, sh=b%HAR_BEATS-.75, wob=sh>0&&p.G>.9?Math.sin(sh*Math.PI*4)*.05:0; giant(c,p.Lw[0]+X-2,p.Lw[1]-2+wob*120,lerp(-.9,.02,clamp01(p.G))+wob,Math.max(.25,p.G*.98),L); }
  c.restore(); }
// ---------- С.Гууба ----------
// One paw pinches the nose, the other shoots out sideways and snaps back with the pads to the camera.
function paddle(c,x,y,a,s,front,L){ c.save(); c.translate(x,y); c.rotate(a); c.scale(s,s); const P=chain([[-3,0,9.5],[5,0,11.5]]); if(front>.5){ for(const[X,Y]of[[-9,-9],[-3,-13],[6,-13],[12,-9]])chain([[X*.6,Y*.5,6],[X,Y,5.6]],P); inked(c,P,L.l,4.6/s); c.fillStyle=L.s; c.globalAlpha=.6; c.beginPath(); c.ellipse(4,8,12,4,0,0,7); c.fill(); c.globalAlpha=1; c.fillStyle='#f58ea0'; c.beginPath(); c.moveTo(-5,3); c.quadraticCurveTo(1,-6,8,3); c.quadraticCurveTo(8,9,1.5,7); c.quadraticCurveTo(-5,9,-5,3); c.fill(); for(const[X,Y]of[[-9,-8.5],[-3,-12.6],[6,-12.6],[12,-8.5]]){ c.beginPath(); c.ellipse(X,Y,2.9,3.4,X*.03,0,7); c.fill(); } }
  else { for(const Y of[-6.5,0,6.5])chain([[9,Y,5.4],[14,Y,5.2]],P); inked(c,P,L.l,4.6/s); c.save(); c.clip(P); c.fillStyle=L.s; c.globalAlpha=.6; c.beginPath(); c.ellipse(4,12,18,6,0,0,7); c.fill(); c.restore(); c.strokeStyle=INK; c.lineWidth=2; c.beginPath(); for(const Y of[-3.3,3.3]){ c.moveTo(12,Y); c.lineTo(18.5,Y); } c.stroke(); } c.restore(); }
function guubaPuppet(c,name,x,y,s,o,t,half){ const L=LOOK[name],K=kit(name),B1=half*2,b=t/B1,fr=((b%1)+1)%1,bar=Math.floor(b/8),in8=b-bar*8, side=bar%2?-1:1, hop=clamp01((in8-7.4)/.6), arc=Math.sin(hop*Math.PI), sw=hop>.5?-side:side;
  const wave=(q,l)=>Math.sin((b-l)*Math.PI*q), bounce=1-Math.abs(Math.sin(b*Math.PI)), dn=bounce*bounce; // lands on the beat
  c.save(); c.translate(x,y); c.imageSmoothingQuality='high'; if(!o.noShadow){ c.fillStyle='rgba(20,14,50,.24)'; c.beginPath(); c.ellipse(0,0,(40-arc*10)*s,8.5*s,0,0,7); c.fill(); } c.scale(s*(o.flip?-1:1),s); c.lineJoin=c.lineCap='round'; c.translate(0,-arc*20); c.scale(1+dn*.045-arc*.04,1-dn*.055+arc*.06);
  const hipX=wave(1,0)*5, chX=-wave(1,.08)*4.5+wave(.25,0)*5, hdX=-wave(1,.2)*8+wave(.25,.1)*6, roll=-wave(1,.24)*.13+wave(.5,.3)*.05, nod=dn*3.5;
  const grey=L.s2&&L.mark==='cap'?[L.s2,L.b2,L.l2]:[L.s,L.b,L.l], T2={s:grey[0],b:grey[1],l:grey[2]};
  const tl=[]; for(let i=0;i<=8;i++){ const k=i/8; tl.push([hipX-20-k*30+k*k*6+Math.sin(b*Math.PI*2-k*2.4)*7*k,-16-k*k*36,7.6+Math.sin(k*3)*2.2-k*2]); } const TP=chain(tl); tuft(TP,tl[8][0],tl[8][1]-2,-1.9,13,5); furry(c,TP,tl,T2,4.6);
  // splayed legs, tapping in turn
  for(const q of[-1,1]){ const up=arc>0?arc*5:Math.max(0,wave(1,q>0?.5:-.5))*5.5, lp=[[hipX+q*13,-20,13],[q*23+hipX*.4,-13-up*.5,10],[q*29,-7-up,8.4]], G=chain(lp); furry(c,G,lp,L,4.8); c.save(); c.translate(q*32,-6.5-up); c.rotate(q>0?.35:Math.PI-.35); c.scale(1,q>0?1:-1); paddle(c,0,0,0,.78,0,L); c.restore(); }
  const sp=[]; for(let i=0;i<=9;i++){ const k=i/9; sp.push([lerp(hipX,chX,soft(k)),lerp(-25,-76+nod*.5,k),k<.5?lerp(27,25,k*2):lerp(25,15,soft((k-.5)*2))]); } const Bd=chain(sp); for(const q of[-1,1])for(const[y0,w]of[[-32,26],[-46,24]])tuft(Bd,q*w+hipX*.7,y0,q>0?.7:2.45,10,4);
  inked(c,Bd,L.b,4.8); c.save(); c.clip(Bd); c.fillStyle=L.s; c.globalAlpha=.8; c.beginPath(); c.ellipse(28+hipX,-40,10,40,0,0,7); c.fill(); c.globalAlpha=1; c.fillStyle=L.l; const be=[]; for(let i=0;i<=22;i++){ const a=i/22*Math.PI*2,z=i%2?1.08:.9; be.push([hipX*.7+chX*.2+Math.cos(a)*15*z,-42+Math.sin(a)*23*z]); } c.fill(poly(be)); if(T2.b!==L.b){ for(const[q,Y,rx,ry]of[[-1,-36,11,15],[1,-30,10,13]]){ const j=[]; for(let i=0;i<=16;i++){ const a=i/16*Math.PI*2,z=i%2?1.14:.88; j.push([q*25+hipX+Math.cos(a)*rx*z,Y+Math.sin(a)*ry*z]); } c.fillStyle=T2.b; c.fill(poly(j)); } } c.fillStyle='#2a1030'; c.globalAlpha=.22; c.beginPath(); c.ellipse(chX+hdX*.4,-76,27,14,0,0,7); c.fill(); c.restore();
  // the two paws
  const hx=chX+hdX*.75, hy=-79+nod, head=()=>{ const bl=(b%5.5)>5.32?1:0; skull(c,K,L,hx,hy,U*L.hs*1.02,roll,dn*.1,Object.assign({},REST,{mouth:o.pose&&o.pose.mouth||'flat',lid:Math.max(.12,bl),brow:0,look:-sw*.25+wave(.5,0)*.12})); };
  const out=fr<.5?snap(fr/.17):1-snap((fr-.5)/.17), jig=Math.sin(t*44)*1.1, vel=(fr<.12||(fr>.5&&fr<.62));
  const lay=(q,E,W,a,sz,front,blur)=>{ const S=[q*17+chX,-65+nod*.5], pts=bend(S,E,W,[11.5,10.5,9.6,8.4]), A=chain(pts); furry(c,A,pts,L,4.8); c.save(); c.clip(Bd); c.fillStyle=L.b; c.beginPath(); c.arc(S[0]-q*4,S[1]+2,11,0,7); c.fill(); c.restore(); if(blur){ c.fillStyle='#fff'; c.globalAlpha=.4; c.fill(chain([[W[0],W[1],11],[W[0]-blur,W[1],4]])); c.globalAlpha=1; } paddle(c,W[0],W[1],a,sz,front,L); };
  const nose=[hx+12+roll*20,hy-15], up=(a,q)=>[lerp(a[0],q*46,arc),lerp(a[1],-120,arc)];
  head();
  { const q=-sw, F=[q*(q>0?46:37)+hdX*.5,hy-1+jig], O=[q*66+hdX*.4,hy-15+Math.sin(fr*Math.PI*8)*3.5], W=up([lerp(F[0],O[0],out),lerp(F[1],O[1],out)-Math.sin(clamp01(out)*Math.PI)*6],q); const a=Math.atan2(W[1]-(-66),W[0]-q*30); lay(q,[q*lerp(40,42,out)+chX,-60+out*-6+nod],W,out>.5?(q<0?Math.PI+.05:-.05)+Math.sin(fr*Math.PI*8)*.16:0,lerp(1.32,1.06,clamp01(out)),out>.5?0:1,vel?q*(fr<.5?26:-26):0); }
  { const q=sw, W=up([nose[0]+q*(q>0?9:13),nose[1]+6+Math.sin(b*Math.PI*4)*.9],q); lay(q,[q*44+chX+(q>0?4:-4),-68-dn*5],W,q>0?Math.PI+.35:-.35,1,0,0); }
  c.restore(); }
// How hard the camera should punch in: on the big hand, and a kick on every clap.
function harPunch(t){ const b=((t/HB)%HAR_BEATS+HAR_BEATS)%HAR_BEATS, h=harHit(t); return .1*(soft((b-.45)/.25)-soft((b-1.42)/.2))+(h<.16?.045*(1-h/.16):0); }
const HAR_CAGE={dance:'har',T:0,hold:{Lw:[-30,-88],Le:[-50,-64],La:-1.5,Lh:'fist',Rw:[30,-88],Re:[50,-64],Ra:-1.64,Rh:'fist',mouth:'sad',lid:.3,brow:-.4,hr:.05}};
// ---------- hooks used by every scene ----------
function dancing(c,name,x,y,s,o){ const d=o.pose&&o.pose.dance; if(!d||!LOOK[name])return false; if(d==='har')harPuppet(c,name,x,y,s,o,o.pose.T); else guubaPuppet(c,name,x,y,s,o,o.pose.T,o.pose.half); return true; }
