// Run with node dev/world1-tests/sea.test.cjs. No browser save or account is used.
// A bot slides through all nine chapters of the Frozen Sea, using the same controls as a player.
const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
// An old save: none of the sea's own fields exist yet.
const state={step:10,groveReward:true,dune:39,har:1,camel:1,guuba:1,fish:3,food:85,warm:80,en:90,hp:90,cl:50,lives:9,inDesert:1};
const element=()=>({children:[],childNodes:[],isConnected:true,style:{},classList:{add(){},remove(){},toggle(){}},setAttribute(){},append(...n){this.children.push(...n);},replaceChildren(...n){this.children=n;},getContext:()=>new Proxy({},{get:()=>()=>({addColorStop(){}}),set:()=>true})});
const ui={layer:element(),menu:element(),goal:{textContent:''}};
let action,velocity={x:0,y:0},saved,clock=0,timers=[];const noop=()=>{};
function layer(p){for(const q of ui.layer.children)q.isConnected=false;ui.layer.children=p?[p]:[];if(p)p.isConnected=true;}
const game={
  scene:undefined,S:state,ST:{END:10},World:{},Desert:{flame:noop},G:{t:0},OUT:'#000',$:id=>ui[id],t:mn=>mn,Save:{now(){saved={...state};}},Card:{show:noop},Path2D:function(){},
  Snd:new Proxy({},{get:()=>noop}),setTimeout:(f,ms)=>{const q={f,at:clock+ms/1000};timers.push(q);return q;},clearTimeout:q=>{timers=timers.filter(x=>x!==q);},
  go(s){game.scene?.exit?.();layer();game.scene=s;s.enter?.();},move:()=>velocity,pick:a=>a[Math.random()*a.length|0],clamp:(v,l,h)=>Math.min(h,Math.max(l,v)),dist:(a,b,x,y)=>Math.hypot(a-x,b-y),
  depleted:()=>['hp','food','en','warm','cl'].some(k=>state[k]<=0),desertDone:()=>state.dune>=40,setAct:(l,f)=>action=l?f:null,talk:(l,done)=>{for(const q of l)assert(q[0]&&q[1]&&q[2]);layer();done?.();},
  gain(o){for(const k in o)state[k]=k==='fish'?state[k]+o[k]:Math.min(100,state[k]+o[k]);},hud:noop,lifeLost:()=>(state.lives--,element()),toast:noop,sheet:element,btn:(text,cls,click)=>({...element(),text,click}),el:element,layer,
  port:()=>null,FACES:{},window:{},addEventListener:noop,removeEventListener:noop
};
Object.assign(game,{gearN:()=>.35,rnd:(a,b)=>a+Math.random()*(b-a),facePic:element,gearPic:element,heroName:()=>'',swordOn:()=>null,dunePaint:{fire:noop,board:noop},harAway:()=>game.harHurt(),fireButton:element});
for(const k of ['disc','mouse','camel','sword','text','blob','line','rr','gran','bz','drawCat'])game[k]=noop;
vm.runInNewContext(['sea','deep','runs','tusk'].map(f=>fs.readFileSync(path.join(__dirname,'../../world1/js/'+f+'.js'),'utf8')).join('\n')+'\nObject.assign(this,{Sea,enterSea,SEA_RINGS,SEA_FIRES,SEA_BOARD,SEA_BOAT,SEA_HOLE,SEA_LIGHT,SEA_IGLOO,seaOwners,seaProps,SEA_SOLID,SEA_W,SEA_H,seaDone,onSnow,SEA_HOLES,SEA_BEADS,Slide,Dive,Tusk,CAVE,SEA_STALLS,lostThings,lostHomes,harHurt,DIVE_AIR,DIVE_STARS,DIVE_WALLS,DIVE_JELLY,DIVE_GATE,SLIDE_LEN});',game);
const {Sea:D,enterSea}=game,DT=1/30,open=()=>ui.layer.children.length>0;let falls=0,lost=0,done={};
const tick=()=>{clock+=DT;game.G.t+=DT;const due=timers.filter(q=>q.at<=clock);timers=timers.filter(q=>q.at>clock);due.forEach(q=>q.f());const w=D.wet;game.scene.update(DT);if(D.wet>w+5)falls++;assert(!/undefined|NaN/.test(D.goal()+D.hint()),D.goal());assert(Number.isFinite(D.p.x+D.p.y));assert(!game.depleted(),'fainted at checkpoint '+state.sea);};
const wait=s=>{velocity={x:0,y:0};for(let i=0;i<s/DT;i++)tick();};
const BIG=[...game.seaProps.filter(q=>game.SEA_SOLID[q[0]]).map(q=>[q[1],q[2],game.SEA_SOLID[q[0]]]),[2960,574,84],[430,386,46],[2560,1132,118]],BIG9=()=>state.sea>9?[...BIG,...game.SEA_STALLS]:BIG;
// Steer toward a goal, cancelling sideways drift, and coast to a stop when asked.
function slide(goal,near=40,{stop=true,until=()=>false,max=2700,speed=1}={}){
  for(let i=0;i<max;i++){
    if(open()||until())return true;const [x,y]=goal(),dx=x-D.p.x,dy=y-D.p.y,d=Math.hypot(dx,dy),s=Math.hypot(...D.v);
    if(d<near&&(!stop||s<22)){velocity={x:0,y:0};tick();return true;}
    const want=stop?Math.min(285,d*1.15)*speed:285*speed;let vx=dx/(d||1)*want-D.v[0]*.55,vy=dy/(d||1)*want-D.v[1]*.55;
    for(const [a,b,r] of BIG9()){const ex=D.p.x-a,ey=(D.p.y-b)*1.5,e=Math.hypot(ex,ey),gx=x-a,gy=(y-b)*1.5;if(e<r+75&&Math.hypot(gx,gy)>r*.6&&ex*dx+ey*dy<0){const t=ex*gy-ey*gx>0?1:-1;vx+=-ey/e*t*300+ex/e*60;vy+=ex/e*t*300+ey/e*60;}}
    const m=Math.hypot(vx,vy);velocity=m<16?{x:0,y:0}:{x:vx/Math.max(m,120),y:vy/Math.max(m,120)};tick();
  }
  return false;
}
const act=()=>{velocity={x:0,y:0};tick();assert.equal(typeof action,'function','nothing to do at '+state.sea);action();};
const go=(...a)=>assert(slide(...a),'never arrived at checkpoint '+state.sea+' '+D.goal());
const near=(l)=>[...l].sort((a,b)=>Math.hypot(a[0]-D.p.x,a[1]-D.p.y)-Math.hypot(b[0]-D.p.x,b[1]-D.p.y))[0];
function care(){if(state.warm<50){const f=near(game.SEA_FIRES);go(()=>[f[0],f[1]+30],60);while(state.warm<90)wait(1);}if(state.food<45){const h=near(game.SEA_HOLES);go(()=>h,50);act();}}

// Closed until the desert is finished.
enterSea();assert.equal(game.scene,undefined);state.dune=40;enterSea();assert.equal(game.scene,D);assert.equal(saved.inSea,1);assert.equal(saved.inDesert,0);wait(4);
// The strait is closed until he can stop.
D.p.x=930;D.p.y=1300;velocity={x:1,y:0};for(let i=0;i<60;i++)tick();assert(D.p.x<=951);
// Sliding: letting go does not stop him at once, but it does stop him.
D.gliders=[];D.p={x:300,y:1000};D.v=[280,0];velocity={x:0,y:0};tick();assert(D.p.x>305);wait(6);assert.equal(D.v[0],0);
for(let i=0;state.sea===0&&i<20;i++){go(()=>game.SEA_RINGS[Math.min(2,state.rings)],24);wait(.7);}assert.equal(saved.sea,1);
// Standing on a crack drops him in and puts him back somewhere safe.
{const q=D.thin.find(q=>q.x===1040&&q.y>300&&q.y<1400);D.p={x:q.x,y:q.y};D.v=[0,0];for(let i=0;i<20&&!D.wet;i++)tick();assert(D.wet>0);assert(!D.hits(D.p.x,D.p.y,0));assert(D.thinNear()[1]>1);}
{const f=[840,1230];go(()=>f,60);wait(5);assert.equal(D.wet,0);falls=0;}
// Every gap can be passed.
for(let n=0;state.sea===1&&n<30;n++){
  const k=D.gaps.findIndex(([x])=>x>D.p.x+30);if(k<0){slide(()=>[1960,880],50,{stop:false,max:400});continue;}
  const [x,y]=D.gaps[k],f=falls;slide(()=>[x-95,y],16,{max:900});if(falls===f)slide(()=>[x+88,y],22,{max:300});care();
}
assert(saved.sea>=2);go(()=>[1990,920],60);for(let i=0;state.sea===2&&i<30;i++)wait(1);assert.equal(saved.sea,3);
for(let i=0;state.sea===3&&i<900;i++){slide(()=>[D.swim.x,D.swim.y],70,{stop:false,max:60});}assert.equal(saved.sea,4);
go(()=>[game.SEA_HOLE[0],game.SEA_HOLE[1]+60],60);act();
// Three cups: a wrong pick only repeats the round.
{const q=D.mini;let wrong=0;for(let i=0;state.sea===4&&i<4000;i++){tick();if(q.phase==='pick'){const s=q.at[q.pearl];if(!wrong){wrong=1;const r=q.round;q.pick((s+1)%3);assert.equal(q.round,r);}else q.pick(s);}}}
assert.equal(saved.sea,5);const c1=clock;assert(state.pearl>=3);
const B=()=>[game.SEA_BOAT[0]-10,game.SEA_BOAT[1]+66];
go(B,50);act();assert.equal(saved.sea,6);state.pearl=0;D.near();go(B,50);act();assert(!open());assert.equal(state.sea,6);state.pearl=3;
function job(k){
  care();go(()=>game.SEA_BOARD,50);act();const panel=ui.layer.children[0],i=['fish','lost','sled','chicks'].indexOf(k),b=panel.children.filter(b=>b.click)[i];assert(!b.disabled);b.click();assert.equal(D.job.k,k);const before=state.pearl;
  for(let n=0;D.job&&n<400;n++){
    const j=D.job;if(k==='fish'){const l=j.items.filter(q=>!q.off).sort((a,b)=>a.life-b.life),q=l.find(q=>q.life>Math.hypot(q.x-D.p.x,q.y-D.p.y)/170+2)||l[0];slide(()=>[q.x,q.y],40,{until:()=>!D.job||q.off});for(let i=0;i<34&&D.job&&!q.off;i++)wait(DT);}
    else if(k==='lost')slide(()=>j.held?game.seaOwners[j.who]:[j.items[0].x,j.items[0].y],30,{stop:false,max:90,until:()=>!D.job});
    else slide(()=>D.target(),50,{stop:false,max:60,until:()=>!D.job,speed:k==='chicks'?.62:1});
  }
  assert(!D.job);if(state.pearl>before)done[k]=(done[k]||0)+1;else lost++;
}
const earn=(need,kinds)=>{for(let i=0;state.pearl<need;i++){assert(i<14,'could not earn '+need);job(kinds[i%kinds.length]);}};
earn(6,['fish']);care();go(B,50);act();
{const q=D.mini;q.set(true);for(let i=0;i<90;i++)tick();assert(q.slips>0);for(let i=0;state.sea===6&&i<6000;i++){q.set(q.pull<.55||q.hold&&q.pull<.9);tick();}}assert.equal(saved.sea,7);
earn(10,['lost','fish']);care();go(B,50);act();
{const q=D.mini;for(const i of q.path)while(!q.opens(i).includes(q.need[i][0])||!q.opens(i).includes(q.need[i][1])){assert(!q.won||q.flow()[1]);if(q.won)break;q.turn(i);}assert(q.flow()[1]);for(let i=0;state.sea===7&&i<90;i++)tick();}assert.equal(saved.sea,8);
earn(14,['sled','lost','fish']);care();go(B,50);act();
{const q=D.mini;for(let i=0;i<4;i++){const h=q.holes[i],bad=q.opts.findIndex(o=>o[0]!==h.k||o[1]!==h.m);q.pick(bad);assert.equal(q.i,i);q.pick(q.opts.findIndex(o=>o[0]===h.k&&o[1]===h.m));}for(let i=0;state.sea===8&&i<90;i++)tick();}assert.equal(saved.sea,9);
care();go(B,50);let fish=state.fish;act();for(let i=0;i<7;i++)D.mini.next();assert.equal(saved.sea,10);assert.equal(state.fish,fish+15);assert.equal(state.mail,1);assert.equal(state.spoon,1);const c2=clock;layer();
for(const k of ['chicks','sled'])for(let i=0;!done[k]&&i<8;i++)job(k);assert(done.chicks&&done.sled);
// Claw grips stop him sooner.
{const at={...D.p},glide=()=>{D.p={x:300,y:1000,moving:false};D.v=[280,0];const x=D.p.x;velocity={x:0,y:0};for(let i=0;i<150;i++)D.glide(DT,velocity);return D.p.x-x;};state.grips=0;const far=glide();state.grips=2;assert(glide()<far*.6);state.grips=0;D.p=at;D.v=[0,0];}
// Leaving and coming back keeps the place.
D.leave();assert.equal(saved.inSea,0);enterSea();assert.equal(state.sea,10);assert(!open());
const at={};let mark=clock;const lap=k=>{at[k]=Math.round(clock-mark);mark=clock;},run=(n,f,max=9000)=>{for(let i=0;state.sea===n&&i<max;i++)f(i);assert(state.sea>n,'stuck at checkpoint '+n);};
const story=()=>{while(D.mini)D.mini.next();};

// 3. The market. The bot looks half a second ahead and never walks into a light on purpose.
go(()=>[1450,1330],60);act();assert.equal(saved.sea,11);
{D.p={x:1450,y:1010};D.v=[0,0];let c=D.catches;for(let i=0;i<900&&D.catches===c;i++){velocity={x:0,y:0};tick();}assert(D.catches>c,'nobody saw him in the open');}
let tries=0;run(11,()=>{
  const left=game.lostThings.filter((_,i)=>!(state.loot>>i&1)).sort((a,b)=>Math.hypot(a[0]-D.p.x,a[1]-D.p.y)-Math.hypot(b[0]-D.p.x,b[1]-D.p.y)),g=left[0]||[1450,1360],p=D.p;let best=1e9,go_=[0,0];
  for(let k=0;k<=8;k++){const a=k*.785,m=k<8?[Math.cos(a),Math.sin(a)]:[0,0];let cost=0;for(const u of [.15,.35,.6,.9]){const x=p.x+m[0]*200*u,y=p.y+m[1]*180*u;if(D.hits(x,y,16))cost+=500*(u<.4);for(let i=0;i<D.foxes();i++){const f=D.foxAt(i,game.G.t+u);if(D.lit(f,x,y))cost+=900;if(Math.hypot(f.x-x,f.y-y)<60)cost+=500;}}
    const x=p.x+m[0]*90,y=p.y+m[1]*80;let d=Math.hypot(g[0]-x,g[1]-y);for(const [a,b] of game.SEA_STALLS)if(Math.hypot(a-x,b-y)<70)d+=60;cost+=d+Math.random()*25;if(cost<best){best=cost;go_=m;}}
  velocity={x:go_[0],y:go_[1]};for(let i=0;i<3&&!open()&&state.sea===11;i++)tick();if(!(state.food>40))state.food=60;tries++;
},7000);lap('market');
run(12,()=>{care();const q=D.deepTarget();go(()=>[q[0],q[1]+20],50);act();},4);assert.equal(state.gave,7);
care();go(()=>[1450,1330],60);act();
{const q=D.mini;let bad=0;while(state.sea===13){const g=ui.layer.children[0].children.find(c=>c.children.length===16);if(!bad){bad=1;const i=(q.at+5)%16;q.dig(i);assert(q.left===5||q.round);}else if(!q.won)q.dig(q.at);if(!D.mini||D.mini!==q){if(D.mini)story();}else tick();}}
assert.equal(saved.sea,14);lap('return');

// 4. The slide. Losing is allowed; not finishing is not.
care();go(()=>[2130,1150],60);act();const R=game.Slide;assert.equal(game.scene,R);
function race(){for(let i=0;i<6000&&!open()||R.end<9&&i<6000;i++){const m=R.me,near=R.items.filter(o=>!o.off&&!['bead','boost','ramp'].includes(o.k)&&o.s>m.s&&o.s<m.s+260);let x=0,b=1e9;for(let t=-150;t<=150;t+=30){let c=Math.abs(t-m.x)*.3;for(const o of near)if(Math.abs(o.x-t)<62)c+=400;if(c<b){b=c;x=t;}}const d=x-m.x-m.vx*.2;velocity={x:Math.abs(d)<8?0:Math.max(-1,Math.min(1,d/40)),y:.6};tick();if(R.end>=9)break;}velocity={x:0,y:0};assert(R.end>=9,'race never ended');}
race();assert.equal(saved.sea,15);const place=R.place+1;game.go(D);lap('slide');
care();go(B,50);act();story();assert.equal(saved.sea,16);

// 5. One fish.
care();go(()=>[500,985],60);act();story();assert.equal(saved.sea,17);assert(game.harHurt());D.leave();assert.equal(game.scene,D);
{const f=[840,1255];go(()=>f,60);while(D.heat<96)wait(1);}let colds=0;run(17,()=>{const h=D.heat;if(slide(B,50,{max:900})){act();}},6);assert.equal(saved.sea,18);lap('haul');
run(18,()=>{care();const q=D.deepTarget();go(()=>[q[0],q[1]],40);wait(1.3);},8);lap('storm');
care();go(B,50);act();
{const q=D.mini;q.v[0]=.95;q.add(0);assert(q.v[0]<.6);const was=q.clock;q.v[1]=0;tick();assert.equal(q.clock,was);for(let i=0;D.mini===q&&i<9000;i++){const k=q.v.indexOf(Math.min(...q.v));if(q.v[k]<.5)q.add(k);tick();}}
story();assert.equal(saved.sea,20);assert.equal(state.mail,2);assert(!game.harHurt());lap('night');

// 6. The dive.
care();go(()=>[2640,460],60);act();const V=game.Dive;assert.equal(game.scene,V);
{V.air=.01;V.p={x:500,y:500};tick();assert.equal(V.air,100);assert.equal(V.falls,1);
let need=0;for(let i=0;state.sea===20&&i<9000;i++){
  const p=V.p,star=game.DIVE_STARS.find((q,j)=>!(V.got>>j&1)&&q[0]<p.x+1000&&q[0]>p.x-900),hole=[...game.DIVE_AIR].sort((a,b)=>Math.abs(a-p.x)-Math.abs(b-p.x))[0];
  if(V.air<46)need=1;if(V.air>96)need=0;let g=need?[hole,130]:star||[game.DIVE_GATE+20,500];
  const w=game.DIVE_WALLS.filter(q=>(q[0]-p.x)*(g[0]-p.x)>0&&Math.abs(q[0]-p.x)<Math.abs(g[0]-p.x)+90||Math.abs(q[0]-p.x)<90).sort((a,b)=>Math.abs(a[0]-p.x)-Math.abs(b[0]-p.x))[0];
  if(w){const mid=(w[1]+w[2])/2,s=Math.sign(g[0]-p.x)||1;if(Math.abs(p.y-mid)>45&&Math.abs(w[0]-p.x)<230)g=[Math.abs(w[0]-p.x)<100?p.x:w[0]-s*130,mid];else if(Math.abs(w[0]-p.x)<230)g=[w[0]+s*140,mid];}
  let x=g[0]-p.x,y=g[1]-p.y;const d=Math.hypot(x,y)||1;x/=d;y/=d;game.DIVE_JELLY.forEach(([a,b,r],j)=>{const Y=b+Math.sin(game.G.t*.8+j)*r*.8,ex=p.x-a,ey=p.y-Y,e=Math.hypot(ex,ey);if(e<120){x+=ex/e*.8;y+=ey/e*.8;}});velocity={x,y};if(V.air<30&&typeof action==='function')action();tick();}}
velocity={x:0,y:0};assert.equal(saved.sea,21);assert.equal(game.scene,D);const falls6=V.falls;lap('dive');

// 7. The sword stays where it is, and the rings can always be solved.
care();go(()=>[1450,430],50);act();{const q=D.mini;q.set(true);for(let i=0;D.mini===q&&i<3000;i++)tick();}assert.equal(saved.sea,22);
go(()=>[1450,430],50);act();{const q=D.mini;for(let i=0;i<3;i++)while(q.at[i])q.turn(i);for(let i=0;D.mini===q&&i<200;i++)tick();}assert.equal(saved.sea,23);lap('sword');

// 8. The Tusk Lord: a careless fighter loses, a careful one wins, and losing makes him tired.
const K=game.Tusk;state.claw=state.claw||0;care();go(()=>[1450,430],50);act();assert.equal(game.scene,K);const full=K.emax;for(let i=0;K.over<3&&i<9000;i++)tick();assert.equal(state.sea,23);assert.equal(state.tuskTry,1);game.go(K);assert(K.emax<full);
let rounds=1;for(;state.sea===23&&rounds<9;rounds++){if(rounds>1)game.go(K);let slow=0;for(let i=0;K.over<3&&state.sea===23&&i<20000;i++){
  slow-=DT;const q=K.shot;if(slow<=0){if(K.stun>0){K.hit();slow=.3;}else if(q&&!q.home&&q.lane===K.lane){if(!q.gold){if(q.u>.25){K.step(K.lane?-1:1);slow=.25;}}else if(q.u>.72+Math.random()*.2){if(Math.random()<.85)K.hit();slow=.3;}}else if(K.red.includes(K.lane)&&K.est==='wind'&&K.tm<K.wd-.35){const ok=[0,1,2].find(i=>!K.red.includes(i)&&K.br[i]<=0);if(ok!==undefined)K.step(Math.sign(ok-K.lane));slow=.2;}if(K.ch[1]>=1&&K.hp<60)K.skill(1);if(K.ch[2]>=1)K.skill(2);}tick();}}
assert.equal(saved.sea,24);lap('boss');

// 9. The sword comes free, and it is his for good without being bought.
{const q=D.mini;assert(q.cut);q.hit();q.a=0;q.cut[2]=1;const m=q.miss;q.hit();assert.equal(q.miss,m+1);q.cut[2]=0;for(let i=0;!q.won&&i<6000;i++){const x=q.x(),k=q.cut.findIndex((n,k)=>!n&&Math.abs(110+k*85-x)<12);if(k>=0)q.hit();tick();}for(let i=0;D.mini===q&&i<90;i++)tick();}
story();assert.equal(saved.sea,25);assert.equal(state.star,1);assert.equal(state.mine.star,1);layer();care();go(B,50);fish=state.fish;act();story();assert.equal(saved.sea,26);assert.equal(state.fish,fish+25);assert(game.seaDone());layer();lap('end');
// The new jobs, the race again, and the dash.
D.start('lamps');for(let i=0;D.job&&i<60;i++)slide(()=>D.target(),50,{stop:false,max:60,until:()=>!D.job});assert(!D.job);
{const was=state.pearl;D.start('dig');const q=D.mini;for(let i=0;D.mini===q&&i<4000;i++){if(!q.won&&Math.abs(q.x()-q.zone)<q.w/2-.01)q.hit();tick();}assert.equal(state.pearl,was+4);}
D.start('race');assert.equal(game.scene,R);race();assert.equal(state.sea,26);game.go(D);
state.grips=3;D.p={x:1450,y:1420,moving:true};D.v=[200,0];velocity={x:1,y:0};D.puff=0;D.dash();assert(Math.hypot(...D.v)>500);velocity={x:0,y:0};
// Every checkpoint can be reloaded.
for(let n=0;n<=26;n++){state.sea=n;state.inSea=1;game.go(D);layer();tick();assert(D.target().length>=4);D.route();layer();}
console.log(`Frozen Sea chapters 1-9 passed. Bot seconds without reading: ch1 ${c1|0}, ch2 ${(c2-c1)|0}, ${JSON.stringify(at)}. Caught ${D.catches}, race place ${place}, lost air ${falls6}, boss rounds ${rounds}`);
