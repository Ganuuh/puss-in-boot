// Dev only: lays out Boot Town with winding roads and scattered houses, checks every rule, and writes world1/js/map.js
import {writeFileSync} from 'fs';
let sd=+process.argv[2]||7; const R=()=>{ sd|=0; sd=sd+0x6D2B79F5|0; let t=Math.imul(sd^sd>>>15,1|sd); t=t+Math.imul(t^t>>>7,61|t)^t; return((t^t>>>14)>>>0)/4294967296; }, rr=(a,b)=>a+(b-a)*R(), pick=a=>a[R()*a.length|0], D=Math.hypot;
const Z=1.13, X1=3390,Y1=3050; // every hand-made position below is multiplied by Z
// [half width, carts?, points]
const ROADS=[
 [62,1,[[-260,1030],[60,960],[330,1010],[610,900],[900,880],[1160,960],[1330,1120],[1520,1330],[1790,1370],[2010,1250],[2200,1060],[2470,960],[2760,1050],[3260,940]]],
 [58,1,[[-260,1840],[80,1760],[340,1700],[620,1810],[900,1740],[1130,1640],[1420,1700],[1700,1810],[2000,1730],[2260,1610],[2560,1680],[2820,1790],[3260,1700]]],
 [46,0,[[1160,960],[1090,790],[1160,640],[1340,590],[1560,650],[1760,590],[1930,690],[1960,880],[2010,1250]]],
 [40,0,[[610,900],[640,740],[540,600],[350,560],[220,430],[290,270],[500,240],[720,330],[860,500],[1000,620],[1160,640]]],
 [44,0,[[1930,690],[2100,600],[2290,650],[2520,610],[2720,720],[2790,880],[2760,1050]]],
 [38,0,[[2100,600],[2130,400],[2330,130],[2600,140],[2830,320],[2860,560],[2720,720]]],
 [46,0,[[1520,1330],[1400,1480],[1420,1700]]],
 [42,0,[[2470,960],[2640,1180],[2560,1400],[2360,1450],[2260,1610]]],[36,0,[[2200,1060],[2240,1270],[2360,1450]]],
 [42,0,[[330,1010],[500,1180],[590,1370],[450,1540],[340,1700]]],[38,0,[[590,1370],[830,1330],[1060,1260],[1330,1120]]],[34,0,[[830,1330],[930,1500],[900,1740]]],
 [44,0,[[620,1810],[480,1980],[250,2060],[190,2270],[370,2430],[640,2380],[800,2210],[960,2130],[1010,1930],[900,1740]]],[34,0,[[640,2380],[860,2520],[1080,2590]]],
 [40,0,[[1420,1700],[1330,1900],[1180,2060],[960,2130]]],[38,0,[[1330,1900],[1600,1980],[1850,1930],[2100,2010],[2380,1900],[2620,1960],[2820,1790]]],
 [30,0,[[1180,2060],[1250,2300],[1220,2500],[1080,2590]]],[30,0,[[1560,650],[1590,560]]],[30,0,[[1340,590],[1290,330],[1460,120],[1760,130],[1960,280],[1930,480],[1930,690]]]
];
const LAKE0=[[1430,2320],[1560,2170],[1800,2120],[1990,2190],[2200,2170],[2400,2080],[2640,2110],[2830,2010],[3120,2060],[3150,2850],[1380,2850],[1350,2560]];
const zz=p=>[Math.round(p[0]*Z),Math.round(p[1]*Z)]; ROADS.forEach(r=>r[2]=r[2].map(zz)); const LAKE=LAKE0.map(zz), PLAZA=[...zz([1500,1190]),185];
export function spline(p,step=24,closed){ const o=[],n=p.length,g=i=>closed?p[(i+n)%n]:p[Math.max(0,Math.min(n-1,i))]; for(let i=0;i<(closed?n:n-1);i++){ const a=g(i-1),b=g(i),c=g(i+1),d=g(i+2),k=Math.max(2,Math.round(D(c[0]-b[0],c[1]-b[1])/step)); for(let j=0;j<k;j++){ const t=j/k,f=q=>.5*(2*b[q]+(c[q]-a[q])*t+(2*a[q]-5*b[q]+4*c[q]-d[q])*t*t+(3*b[q]-a[q]-3*c[q]+d[q])*t*t*t); o.push([f(0),f(1)]); } } if(!closed)o.push(p[n-1]); return o; }
const RD=ROADS.map(r=>({h:r[0],p:spline(r[2])})), SH=spline(LAKE,24,1);
const road=(x,y)=>{ let m=1e9; for(const r of RD)for(const q of r.p){ const d=D(q[0]-x,q[1]-y)-r.h; if(d<m)m=d; } return Math.min(m,D(PLAZA[0]-x,(PLAZA[1]-y)*1.25)-PLAZA[2]); };
const inPoly=(x,y,P)=>{ let c=false; for(let i=0,j=P.length-1;i<P.length;j=i++)if((P[i][1]>y)!==(P[j][1]>y)&&x<(P[j][0]-P[i][0])*(y-P[i][1])/(P[j][1]-P[i][1])+P[i][0])c=!c; return c; };
const shore=(x,y)=>{ let m=1e9; for(const q of SH)m=Math.min(m,D(q[0]-x,q[1]-y)); return inPoly(x,y,SH)?-m:m; };
const SEEDS=[[800,1290,0],[1420,1230,0],[250,1200,0],[430,400,1],[820,330,1],[1500,400,2],[1880,420,2],[1200,520,2],[2520,360,3],[2500,1180,4],[2250,1300,4],[2700,1450,4],[1500,1950,5],[2050,2000,5],[2700,2000,5],[2200,2400,5],[560,2150,6],[300,2400,6],[880,2450,6]].map(q=>[...zz(q),q[2]]);
const distAt=(x,y)=>{ const a=x+46*Math.sin(y/130)+22*Math.sin(y/47+1),b=y+46*Math.sin(x/150+2)+20*Math.sin(x/53); let m=1e9,k=0; for(const s of SEEDS){ const d=D(s[0]-a,s[1]-b); if(d<m){m=d;k=s[2];} } return k; };
const DEN=zz([720,1170]);
const T=(k,x,y,w,h,c,d,o={})=>({k,x:Math.round(x*Z),y:Math.round(y*Z),w,h,c,d,...o});
let B=[
 T('boot',190,1290,270,330,'#b8603f','#7e3524'),T('boot',1010,1140,230,290,'#4f9a8f','#2c6467'),T('stall',1090,1450,190,150,0,0,{sign:'Хар муур',id:'stall'}),T('sneaker',250,1560,310,180,'#e35d72','#a53450',{sign:'Боов',sc:'#7d5cff'}),T('clog',720,1600,200,155,'#c98b52','#8a5630'),
 T('sneaker',1690,960,320,180,'#4fa6d6','#2c6a9c',{sign:'Кафе',sc:'#c9704f'}),T('box',1960,1600,340,240,'#d9a04f','#a06a2c',{s:1,sign:'Түрээс',sc:'#d8344e',id:'gang1'}),T('boot',1360,950,240,300,'#8d64bd','#573a87'),T('sneaker',1650,1600,320,200,'#dcae3a','#9a7320',{sign:'Сан хөмрөг',sc:'#1f8f6b',id:'pawn'}),T('clog',470,800,180,140,'#b87a4c','#7a4a2c'),T('box',90,820,190,180,'#7fb58a','#4c8060',{s:8}),
 T('clog',150,300,190,150,'#c98b52','#8a5630'),T('clog',640,170,190,150,'#d6a35c','#96682f'),T('boot',420,460,190,240,'#d978a6','#94456f',{id:'love'}),T('boot',900,310,190,240,'#c7a23f','#87671f'),T('clog',90,620,170,135,'#b3724a','#73432a'),
 T('heel',1610,520,440,430,0,0,{id:'gangM'}),T('boot',1130,470,200,250,'#46997a','#26604e'),T('boot',1080,230,200,250,'#c280ae','#824b78'),T('clog',1680,250,170,130,'#c98b52','#8a5630'),
 T('junk',2330,420,300,180,0,0,{s:1}),T('junk',2640,390,300,170,0,0,{s:2}),T('junk',2480,540,240,120,0,0,{s:3}),T('junk',2925,850,170,125,0,0,{s:4}),T('junk',2250,190,190,110,0,0,{s:5}),
 T('stall',2360,1230,190,150,0,0,{sign:'Загас',e:'🐟'}),T('stall',2760,1230,190,150,0,0,{sign:'Малгай',e:'🎩'}),T('stall',2520,1290,190,150,0,0,{sign:'Жимс',e:'🍎'}),T('stall',2180,880,190,150,0,0,{sign:'Уяа',e:'🎀'}),T('stall',2740,1420,190,150,0,0,{sign:'Ундаа',e:'🧋'}),T('stall',2420,860,190,150,0,0,{sign:'Тоглоом',e:'🎮'}),T('box',2660,1600,280,170,'#86aede','#5078ac',{s:2}),T('sneaker',1815,1215,280,170,'#6cc07c','#3b7f50',{sign:'Засвар',sc:'#4f7fd9'}),T('boot',2900,1580,200,260,'#d9834f','#954a2a'),
 T('box',170,2000,240,230,'#e08a66','#a4543c',{s:3}),T('box',420,2260,220,200,'#7cc4c6','#458689',{s:4}),T('box',700,2080,190,230,'#e8c257','#a88228',{s:5}),T('box',120,2580,250,210,'#b29be3','#7a62ad',{s:6}),T('box',880,2400,290,230,'#6d7094','#3c3e5e',{s:7,sign:'Чимээгүй',sc:'#3a3560',id:'pound'}),T('box',520,2600,230,190,'#d98aa0','#97526a',{s:9}),
 T('sneaker',1520,2140,270,170,'#cf854a','#8d5426',{sign:'Загасчин',sc:'#4f8fd9'}),T('boot',1130,1880,210,270,'#dc6146','#93301f'),T('boot',2230,1850,200,240,'#5f7dcb','#354d8c'),T('clog',2420,1830,190,150,'#c08a5a','#7f5430'),T('clog',2900,1980,180,140,'#a9774f','#6c452b')
];
const solidTop=b=>b.y-b.h*.6, GAPX=34;
const RDC=RD.map(r=>r.p.filter((_,i)=>i%2===0).map(q=>[q[0],q[1],r.h])).flat();
const costB=(b,x,y)=>{ const L=x-b.w/2-14,Rr=x+b.w/2+14,Tp=y-b.h*.6,Bt=y+10; let c=0; for(const q of RDC){ const dx=Math.max(L-q[0],0,q[0]-Rr),dy=Math.max(Tp-q[1],0,q[1]-Bt),d=D(dx,dy),n=q[2]*.8+(q[1]>y-20?20:6); if(d<n)c+=(n-d)*3; }
 { const dx=Math.max(L-PLAZA[0],0,PLAZA[0]-Rr),dy=Math.max(Tp-PLAZA[1],0,PLAZA[1]-Bt),d=D(dx,dy*1.25); if(d<PLAZA[2])c+=(PLAZA[2]-d)*3; }
 for(const o of B){ if(o===b)continue; const ox=(b.w+o.w)/2+GAPX-Math.abs(o.x-x); const a=y<o.y?[y,o.y-o.h]:[o.y,y-b.h]; const oy=a[0]+22-a[1]; if(ox>0&&oy>0)c+=Math.min(ox,oy)*4+30; }
 { const ox=(b.w+200)/2+30-Math.abs(DEN[0]-x), a=y<DEN[1]?[y,DEN[1]-110]:[DEN[1],y-b.h], oy=a[0]+60-a[1]; if(ox>0&&oy>0)c+=Math.min(ox,oy)*4+30; }
 for(const e of[[x-b.w/2,y],[x,y+10],[x+b.w/2,y]]){ const s=shore(...e); if(s<46)c+=(46-s)*4; }
 if(L<8)c+=(8-L)*6; if(Rr>X1-8)c+=(Rr-X1+8)*6; if(y>Y1-70)c+=(y-Y1+70)*6; if(y-b.h<-30)c+=(-30-y+b.h)*6;
 return c+D(x-b.hx,y-b.hy)*.1; };
B.forEach(b=>{b.hx=b.x;b.hy=b.y;}); for(let it=0;it<260;it++)for(const b of B){ let c=costB(b,b.x,b.y); for(let k=0;k<6;k++){ const s=it<120?160:it<200?60:16,x=b.x+rr(-s,s),y=b.y+rr(-s,s),d=costB(b,x,y); if(d<c){ b.x=x;b.y=y;c=d; } } }
B.forEach(b=>{ b.x=Math.round(b.x); b.y=Math.round(b.y); b.bad=costB(b,b.x,b.y)-D(b.x-b.hx,b.y-b.hy)*.1; }); const bad=B.filter(b=>b.bad>6); 
const by=id=>B.find(b=>b.id===id);
const DOOR={boot:.45,sneaker:.44,clog:.34,box:.5,heel:.39,stall:.5,junk:.5};
// free spot finder: r = clearance, opts road 'on' | 'off' | null
const used=[]; const hitsB=(x,y,m)=>B.some(b=>x>b.x-b.w/2-m&&x<b.x+b.w/2+m&&y>b.y-b.h*.94&&y<b.y+m*.5+12)||Math.abs(x-DEN[0])<110+m&&y>DEN[1]-110&&y<DEN[1]+m*.4+10;
const free=(x,y,o={})=>{ if(x<60||x>X1-60||y<90||y>Y1-60)return false; if(shore(x,y)<(o.sh??40))return false; if(hitsB(x,y,o.m??26))return false; const r=road(x,y); if(o.road==='off'&&r<(o.off??14))return false; if(o.road==='on'&&r>-8)return false; if(o.dist!=null&&distAt(x,y)!==o.dist)return false; if(used.some(q=>D(q[0]-x,(q[1]-y)*1.2)<(o.sep??50)*.5+q[2]*.5))return false; return true; };
const spotZ=(x,y,o)=>spot(x*Z,y*Z,o), spot=(x,y,o={})=>{ for(let r=0;r<420;r+=7)for(let k=0;k<14;k++){ const a=k/14*6.283+r,X=Math.round(x+Math.cos(a)*r),Y=Math.round(y+Math.sin(a)*r); if(free(X,Y,o)){ used.push([X,Y,o.sep??50]); return [X,Y]; } } throw Error('no spot '+x+','+y+JSON.stringify(o)); };
const door=id=>{ const b=by(id); return [b.x,b.y]; }; B.filter(b=>b.id).forEach(b=>used.push([b.x+(DOOR[b.k]-.5)*b.w,b.y+36,90]));
used.push([DEN[0],DEN[1]+40,120]);
const O={}; O.POSTER=spot(DEN[0]+150,DEN[1]+6,{m:12,road:'off',off:-6}); O.SNAIL=spot(DEN[0]-160,DEN[1]-110,{road:'off',sep:90}); O.GUUBA=spot(PLAZA[0]-70,PLAZA[1]+40,{sep:120});
const lv=by('love'); O.SARNAI=spot(lv.x-10,lv.y+52,{m:-60,sep:60}); O.BALC=[lv.x+34,Math.round(lv.y-lv.h*.6)];
const pd=by('pound'); O.FUSE=spot(pd.x+pd.w/2+44,pd.y+14,{m:8,sep:70});
O.ICE=[[1700,2150],[2090,2190],[2520,2100]].map(zz).map(q=>{ let b=null; for(const s of SH)if(!b||D(s[0]-q[0],s[1]-q[1])<D(b[0]-q[0],b[1]-q[1]))b=s; return [Math.round(b[0]),Math.round(b[1]+36)]; }); O.ICE.forEach(q=>used.push([q[0],q[1]-70,120]));
O.KID=[spotZ(300,360,{dist:1}),spot(by('stall').x+260,by('stall').y+160,{dist:0}),spotZ(2300,960,{}),spot(by('stall').x-90,by('stall').y+60,{}),spotZ(1640,2030,{dist:5}),spotZ(430,2060,{dist:6})]; { const c=B.find(b=>b.sign==='Кафе'); O.KID[1]=spot(c.x+70,c.y+48,{m:4}); }
O.KRUN=[O.KID[2],spotZ(1880,1330,{}),spotZ(2090,1740,{})];
O.PLACE=[[560,1010,0],[1330,1100,0],[300,470,1],[1700,640,2],[2560,640,3],[2620,1120,4],[1400,1780,5],[2560,1900,5],[330,1780,6],[700,2330,6]].map(q=>[...spotZ(q[0],q[1],{dist:q[2],sep:70}),q[2]]);
O.RIVALS=[[1640,1440],[110,1120],[700,620],[2090,820],[2860,1240],[1880,2010],[560,1960]].map(q=>spotZ(q[0],q[1],{sep:80}));
O.DOGS=[[2560,700],[970,2300]].map(q=>spotZ(q[0],q[1],{road:'off',sep:120}));
O.BARRELS=[[560,1240],[1640,1340],[2560,1180],[1070,1830],[2700,560],[620,480],[1880,2060],[330,2330]].map(q=>spotZ(q[0],q[1],{road:'off',off:2,sep:90}));
O.BUS=[[470,960],[1660,1420],[2380,1030],[380,620],[1420,660],[2400,690],[820,1830],[2460,1980]].map(q=>spotZ(q[0],q[1],{road:'off',off:0,sep:80}));
O.PAGES=[[60,1480],[1040,560],[2900,480],[1100,2440],[2130,1880]].map(q=>spotZ(q[0],q[1],{road:'off'})); O.HOOD=[[1330,1560],[1230,760],[1010,2030]].map(q=>spotZ(q[0],q[1],{sep:90}));
const want='bbbbbrrrrcccrb',LZ=[[330,1880],[640,2290],[300,2520],[900,2160],[1010,2640],[330,150],[700,430],[140,460],[960,520],[1330,200],[2060,170],[2130,1840],[1330,1430],[2640,1500]]; O.LOOT=LZ.map((q,i)=>[want[i],...spotZ(q[0],q[1],{road:'off',off:0,sep:60})]);
// hand prints: from the market road down to the lake side
const mk=RD[8].p.slice(3),c2=RD[1].p, i0=c2.findIndex(q=>q[0]>2262*Z), back=c2.slice(0,i0).reverse(); const tr=[...mk,...RD[7].p.slice(-8),...back.filter(q=>q[0]>1660*Z)]; O.TRAIL=[]; let acc=99; tr.forEach((q,i)=>{ if(i)acc+=D(q[0]-tr[i-1][0],q[1]-tr[i-1][1]); if(acc>92){ acc=0; O.TRAIL.push([Math.round(q[0]+rr(-9,9)),Math.round(q[1]+rr(-7,7))]); } }); O.TRAIL=O.TRAIL.filter(q=>q[1]>1130*Z);
// chests
O.BINS=[]; const bin=(x,y,o)=>{ if(free(x,y,Object.assign({m:14,road:'off',off:6,sep:74},o))){ used.push([x,y,74]); O.BINS.push([x,y]); return 1; } };
for(let n=0,t=0;n<9&&t++<4000;){ if(bin(Math.round(rr(2080*Z,2940*Z)),Math.round(rr(120,800*Z)),{dist:3}))n++; } for(const b of B){ if(b.k==='junk'||O.BINS.length>36)continue; for(let t=0;t<12;t++)if(bin(Math.round(b.x+(R()<.5?-1:1)*(b.w/2+rr(34,80))),Math.round(b.y+rr(-14,26))))break; }
for(let t=0;t<900&&O.BINS.length<42;t++)bin(Math.round(rr(80,X1-80)),Math.round(rr(120,Y1-80)),{off:20,sep:210});
{ const n=O.BINS.map((q,i)=>[D(q[0]-DEN[0],q[1]-DEN[1]),i]).sort((a,b)=>a[0]-b[0])[0]; if(n[0]>260){ const q=spot(DEN[0]+60,DEN[1]+150,{road:'off',off:0,sep:74}); O.BINS.unshift(q); } }
// lamps at uneven gaps, on either side of the road
O.LAMPS=[]; RD.forEach((r,ri)=>{ let next=rr(60,240),a=0; for(let i=1;i<r.p.length-1;i++){ const q=r.p[i],w=r.p[i+1]; a+=D(q[0]-r.p[i-1][0],q[1]-r.p[i-1][1]); if(a<next)continue; const L=D(w[0]-q[0],w[1]-q[1])||1,s=R()<.5?-1:1,x=Math.round(q[0]-(w[1]-q[1])/L*s*(r.h+16)),y=Math.round(q[1]+(w[0]-q[0])/L*s*(r.h+16)); if(free(x,y,{m:10,road:'off',off:4,sep:120})){ used.push([x,y,120]); O.LAMPS.push([x,y]); a=0; next=rr(420,700); } } });
{ let b=null; O.LAMPS.forEach(q=>{ const d=D(q[0]-2620*Z,q[1]-880*Z); if(!b||d<b[0])b=[d,q]; }); O.CROW=b[1]; }
O.TREES=[]; O.LINES=[]; for(const [d,n] of [[1,5],[0,3],[6,3],[4,2]]){ for(let t=0,c=0;t<6000&&c<n;t++){ const x=Math.round(rr(80,X1-300)),y=Math.round(rr(170,Y1-90)),w=Math.round(rr(130,200)),z=Math.round(rr(-26,26)); if(distAt(x+w/2,y)!==d)continue; const pt=[0,.25,.5,.75,1].map(k=>[x+w*k,y+z*k]); if(!pt.every(q=>road(q[0],q[1])>10&&!hitsB(q[0],q[1],20)&&shore(...q)>30&&!used.some(u=>D(u[0]-q[0],u[1]-q[1])<60)&&!O.TREES.some(u=>Math.abs(u[0]-q[0])<60&&u[1]>q[1]-20&&u[1]<q[1]+110)))continue; pt.forEach(q=>used.push([q[0],q[1],50])); O.LINES.push([x,y,x+w,y+z]); c++; } }
// trees in groves: kinds 0 green 1 pink 2 orange 3 pine 4 dead 5 willow
const noise=(x,y)=>Math.sin(x/170+1.3)*Math.sin(y/140+.4)+.6*Math.sin(x/71+y/93)+.3*Math.sin(y/47-x/88); const KN=[[0,0,2,0],[1,2,0,1],[1,1,3,0],[4,2,4,3],[2,0,2,5],[5,5,0,3],[3,4,3,0]];
const treeOK=(x,y,s)=>x>30&&x<X1-30&&y>120&&y<Y1-6&&shore(x,y)>16&&road(x,y)>12&&!B.some(b=>Math.abs(x-b.x)<b.w/2+40*s&&y>b.y-20&&y-170*s<b.y-b.h*.1&&y>b.y-b.h)&&!B.some(b=>Math.abs(x-b.x)<b.w/2+34*s&&y<=b.y&&y>b.y-b.h*.97)&&!B.some(b=>Math.abs(x-b.x)<b.w/2+30*s&&y>b.y&&y-165*s<b.y)&&!(Math.abs(x-DEN[0])<150&&y>DEN[1]-120&&y<DEN[1]+190)&&!used.some(q=>Math.abs(q[0]-x)<(46*s+18)&&q[1]<=y+16&&q[1]>y-160*s);
for(let t=0;t<30000&&O.TREES.length<150;t++){ const x=Math.round(rr(20,X1-20)),y=Math.round(rr(120,Y1-4)),n=noise(x,y); if(n<-.15&&R()<.93)continue; const d=distAt(x,y); if(d===4&&R()<.5||d===3&&R()<.4)continue; const near=D(x-pd.x,y-pd.y)<330, s=+rr(.82,1.36).toFixed(2); if(!treeOK(x,y,s))continue; if(O.TREES.some(q=>D((q[0]-x),(q[1]-y)*1.5)<(n>.55?52:104)))continue; O.TREES.push([x,y,near?4:pick(KN[d]),s]); }
// small things: grass, bushes, rocks, mushrooms, flowers
O.DECO=[]; const deco=(k,n,o)=>{ for(let t=0,c=0;t<9000&&c<n;t++){ const x=Math.round(rr(20,X1-20)),y=Math.round(rr(70,Y1-6)); if(o.near==='road'&&(road(x,y)<2||road(x,y)>26))continue; if(!free(x,y,{m:6,road:'off',off:o.off??3,sep:o.sep??26,sh:14}))continue; if(O.DECO.some(q=>D(q[1]-x,q[2]-y)<(o.gap??44)))continue; O.DECO.push([k,x,y,+rr(.75,1.3).toFixed(2)]); c++; } }; deco(0,170,{near:'road',gap:38}); deco(0,150,{gap:50}); deco(1,46,{gap:90,off:12}); deco(2,40,{gap:70}); deco(3,26,{gap:80}); deco(4,60,{gap:46});
B.sort((a,b)=>a.y-b.y);
const bstr=B.map(b=>{ const {k,x,y,w,h,c,d,s,sign,sc,e,id}=b, r=+rr(-.035,.035).toFixed(3), o={k,x,y,w,h}; if(c){o.c=c;o.d=d;} for(const [n,v] of Object.entries({s,sign,sc,e,id}))if(v!==undefined)o[n]=v; o.r=b.k==='junk'||b.k==='stall'?0:r; o.v=R()*4|0; if(!sign&&k!=='junk'&&id!=='love'&&k!=='heel'&&R()<.5)o.f=1; return JSON.stringify(o).replace(/"(\w+)":/g,'$1:').replace(/"/g,"'"); }).join(',\n  ');
for(const l of [O.RIVALS,O.DOGS])l.forEach(q=>{ for(let n=0;n<4;n++)B.forEach(b=>{ if(q[1]<b.y+12&&q[1]>b.y-b.h&&Math.abs(q[0]-b.x)<b.w/2)q[1]=Math.round(b.y+34); }); });
{ const v=B.find(b=>b.id==='pawn'),q=O.RIVALS[0]; if(D(q[0]-v.x,q[1]-v.y)<200){ q[0]=Math.round(v.x-v.w/2-70); q[1]=Math.round(v.y+20); } }
const J=o=>JSON.stringify(o); const out=`// ---------- World 1: Гутлын хот. Winding streets and scattered houses. ----------
// Written by dev/layout/gen.mjs (run it again to change the town; do not edit the numbers by hand).
const X0=0,X1=${X1},Y0=0,Y1=${Y1}, DEN=${J(DEN)}, PLAZA=${J(PLAZA)};
const ROADS=${J(ROADS)};
const LAKE=${J(LAKE)};
const SEEDS=${J(SEEDS)};
const BLD=[
  ${bstr}
];
const TREES=${J(O.TREES)};
const DECO=${J(O.DECO)};
const LINES=${J(O.LINES)};
const LAMPS=${J(O.LAMPS)};
const BINS=${J(O.BINS)};
const BUS=${J(O.BUS)}, BUSN=${J(O.BUS.map(q=>distAt(...q)))};
const BARRELS=${J(O.BARRELS)}, ICEHOLES=${J(O.ICE)};
const LOOT=${J(O.LOOT)};
const PLACE=${J(O.PLACE)};
const RIVALS=${J(O.RIVALS)}, DOGS=${J(O.DOGS)};
const KIDXY=${J(O.KID)}, KRUN=${J(O.KRUN)};
const TRAIL=${J(O.TRAIL)}, CROW=${J(O.CROW)}, FUSE=${J(O.FUSE)};
const PAGES5=${J(O.PAGES)}, HOODAT=${J(O.HOOD)}, POSTER=${J(O.POSTER)};
const SPOTS={manhole:DEN,guuba:${J(O.GUUBA)},snail:${J(O.SNAIL)}}, BALCONY=${J(O.BALC)}, SARNAI=${J(O.SARNAI)};
`; writeFileSync(process.argv[3]||'map.js',out);
console.log('bad',bad.map(b=>b.k+b.hx+','+b.hy+'->'+b.x+','+b.y+' '+b.bad.toFixed(0)).join(' | ')||'none','trees',O.TREES.length,'lamps',O.LAMPS.length,'bins',O.BINS.length,O.BINS.filter(q=>distAt(...q)===3).length,'deco',O.DECO.length,'lines',O.LINES.length,'bus',O.BUS.map(q=>distAt(...q)).join(''),'crow',O.CROW,'trail',O.TRAIL.length,O.TRAIL[0],O.TRAIL.at(-1),'moved',B.map(b=>Math.round(D(b.x-b.hx,b.y-b.hy))).join(' '));
