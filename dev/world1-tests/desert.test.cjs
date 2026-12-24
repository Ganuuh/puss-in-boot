// Run with node dev/world1-tests/desert.test.cjs. No browser save or account is used.
// A bot walks all nine chapters of the Desert of Time from the gate to the first morning.
const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const state={step:9,claw:1,har:1,camel:1,fish:3,guuba:1,clock:10,day:4,food:80,warm:60,en:90,hp:90,cl:50,groveReward:true,water:100,spell:0};
const element=()=>({children:[],isConnected:true,style:{},classList:{add(){},remove(){},toggle(){}},setAttribute(){},append(...n){this.children.push(...n);},getContext:()=>new Proxy({},{get:()=>()=>({addColorStop(){}})})});
const ui={layer:element(),menu:element(),goal:{textContent:''}};
let action,velocity={x:0,y:0},saved,clock=0,timers=[];
function layer(panel){for(const p of ui.layer.children)p.isConnected=false;ui.layer.children=panel?[panel]:[];if(panel)panel.isConnected=true;}
const noop=()=>{};
const game={
  scene:undefined,S:state,ST:{END:10},World:{},G:{t:0},$:id=>ui[id],t:(mn)=>mn,Save:{now(){saved={...state};}},
  Card:{show:noop},Snd:{good:noop,bad:noop,win:noop,tone:noop,hit:noop,clap:noop,unlock:noop},
  setTimeout:(f,ms)=>{const q={f,at:clock+ms/1000};timers.push(q);return q;},clearTimeout:q=>{timers=timers.filter(x=>x!==q);},
  go(s){game.scene?.exit?.();layer();game.scene=s;s.enter?.();},move:()=>velocity,pick:a=>a[Math.random()*a.length|0],
  clamp:(v,l,h)=>Math.min(h,Math.max(l,v)),dist:(a,b,x,y)=>Math.hypot(a-x,b-y),depleted:()=>[state.hp,state.food,state.en,state.warm,state.cl,state.water].some(v=>v<=0),
  setAct:(l,fn)=>action=l?fn:null,talk:(l,done)=>{for(const q of l)assert(q[0]&&q[1]&&q[2]);layer();done?.();},hud:noop,lifeLost:()=>(state.lives--,element()),toast:noop,
  gain(o){for(const k in o)state[k]=k==='fish'?state[k]+o[k]:Math.min(100,state[k]+o[k]);},
  sheet:element,btn:(text,cls,click)=>({...element(),text,click}),el:element,layer,disc:noop,text:noop,blob:noop,line:noop,rr:noop,ibex:noop,moment:noop,watchman:noop,gran:noop,bz:noop,mouse:noop,shopBack:noop,shopFront:noop,window:{Oasis:{draw:()=>true}},snail:noop,camel:noop,FACES:{},port:()=>null,facePic:element,gearN:()=>0,rnd:(a,b)=>a+Math.random()*(b-a),addEventListener:noop,removeEventListener:noop,drawCat:noop,harDance:()=>({}),HAR_CLAPS:[.78],OUT:'#000'
};
vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../../world1/js/desert.js'),'utf8')+
  fs.readFileSync(path.join(__dirname,'../../world1/js/hour.js'),'utf8')+
  '\nObject.assign(this,{Thirteen,DUNE_LOADS,duneMorning,Desert,enterDesert,duneGuests,duneProps,duneStops,desertDone,inShade,duneFood,DUNE_SALT,DUNE_CLAPS,DUNE_BEAT,duneMoments,DUNE_STONES,duneEvening,DUNE_BOARD,DUNE_THREAD,DUNE_FORGED,DUNE_FIRES,duneScenes,duneNight,nearFire,DUNE_TRAIL,DUNE_STARS});',game);
const {Desert:D,enterDesert,duneGuests,DUNE_BOARD}=game,DT=1/30;
const tick=()=>{clock+=DT;game.G.t+=DT;const due=timers.filter(q=>q.at<=clock);timers=timers.filter(q=>q.at>clock);due.forEach(q=>q.f());D.update(DT);assert(!/undefined|NaN/.test(D.goal()+D.hint()),D.goal());assert(!game.depleted(),'the hero fainted at checkpoint '+state.dune);};
const open=()=>ui.layer.children.length>0;
const wait=s=>{velocity={x:0,y:0};for(let i=0;i<s/DT;i++)tick();};
function walk(goal,near=30,steer){
  for(let i=0;i<9000;i++){
    if(open())return;const [x,y]=goal(),dx=x-D.p.x,dy=y-D.p.y,d=Math.hypot(dx,dy);
    if(d<near){velocity={x:0,y:0};tick();return;}
    velocity=steer?.()||{x:dx/d,y:dy/d};tick();
  }
  assert.fail('never arrived at '+goal());
}
const act=()=>{velocity={x:0,y:0};tick();assert.equal(typeof action,'function','nothing to do here at '+state.dune);action();};
const buttons=()=>ui.layer.children[0].children.filter(b=>b.click);
function drink(){if(state.dune>5&&state.water<70){walk(()=>[2700,1300]);act();}if(state.food<45){const p=game.duneProps.filter(q=>q[0]==='palm').sort((a,b)=>Math.hypot(a[1]-D.p.x,a[2]-D.p.y)-Math.hypot(b[1]-D.p.x,b[2]-D.p.y))[0];walk(()=>[p[1],p[2]]);act();}}

// Locked until the forest reward is claimed.
state.step=10;state.groveReward=false;enterDesert();assert.equal(game.scene,undefined);
state.groveReward=true;enterDesert();assert.equal(game.scene,D);assert.equal(saved.inDesert,1);
wait(4);
// The storm wall holds until water is found.
D.p.x=1240;velocity={x:1,y:0};for(let i=0;i<60;i++)tick();assert(D.p.x<=1250);state.water=100;D.p={x:140,y:1480};
// 1. Sundial
const at=()=>D.target();
walk(at);act();for(let i=0;i<3;i++)buttons()[0].click();assert.equal(saved.dune,1);
// 2. Water: dig cells until the spring turns up.
walk(at);act();{const cells=ui.layer.children[0].children[1].children;assert.equal(cells.length,24);for(const c of cells)if(!c.disabled)c.click();wait(1);}
assert.equal(saved.dune,2);assert(state.water>98);
// 3. Storm: standing in the open is punished, rocks protect.
D.p={x:1500,y:580};D.wind=3.7;velocity={x:1,y:0};tick();tick();assert(D.p.x<1500);
D.p={x:1360,y:606};D.wind=3.7;assert(D.sheltered());velocity={x:0,y:0};tick();assert.equal(D.p.x,1360);
const rocks=game.duneProps.filter(q=>q[0]==='stormrock');let storm=clock;
for(let i=0;state.dune===2&&i<9000;i++){
  const u=D.wind%5,next=rocks.find(q=>q[1]-50>D.p.x+12),goal=next?[next[1]-50,next[2]+6]:[2230,560],d=Math.hypot(goal[0]-D.p.x,goal[1]-D.p.y);
  const stay=D.sheltered()&&(u>2.9-d/127||u>2.8);velocity=stay?{x:0,y:0}:{x:(goal[0]-D.p.x)/d,y:(goal[1]-D.p.y)/d};tick();
}
storm=clock-storm;assert.equal(saved.dune,3);
// 4. Bell, then the door.
walk(()=>D.bell);act();assert.equal(saved.dune,4);
walk(at);act();assert.equal(saved.dune,5);const chapter1=clock;
// Repairs refuse to start without enough time sand.
walk(()=>[2700,1290]);act();assert(!open());assert.equal(state.dune,5);
function bring(i){
  drink();const g=duneGuests[i];walk(()=>[g.x,g.y],50);act();assert.equal(D.lead.i,i);
  walk(()=>[2900,1260],20,()=>{const l=D.lead;return l&&Math.hypot(l.x-D.p.x,l.y-D.p.y)>200?{x:0,y:0}:null;});
  for(let k=0;D.lead&&k<3000;k++)tick();assert(state.guests>>i&1);
}
function job(k){
  drink();walk(()=>DUNE_BOARD);act();const i=Object.keys({parts:1,water:1,scorpions:1,buns:1}).indexOf(k),before=state.sand;
  assert(!buttons()[i].disabled);buttons()[i].click();assert.equal(D.job.k,k);
  for(let n=0;D.job&&n<3000;n++){const [x,y]=D.target(),d=Math.hypot(x-D.p.x,y-D.p.y)||1;velocity={x:(x-D.p.x)/d,y:(y-D.p.y)/d};
    const w=D.weeds.find(w=>D.job&&!D.job.items.length&&Math.hypot(w.x-D.p.x,w.y-D.p.y)<130);if(w)velocity={x:velocity.x*.5,y:w.y>D.p.y?-1:1};tick();}
  velocity={x:0,y:0};return state.sand>before;
}
const tally={};
function earn(...kinds){for(let n=0;state.sand<D.cost();n++){assert(n<25,'jobs are too hard');const k=kinds[n%kinds.length];const ok=job(k);(tally[k]??=[0,0])[ok?0:1]++;}}
// A job that runs out pays nothing.
D.start('parts');D.job.time=.01;const sand=state.sand;tick();assert.equal(D.job,null);assert.equal(state.sand,sand);
bring(0);earn('parts');walk(()=>[2700,1290]);act();
D.mini.pull();assert.equal(D.mini.n,0);
while(state.dune===5){tick();if(D.mini?.ready)D.mini.pull();}
assert.equal(saved.dune,6);
// Leaving and coming back keeps the checkpoint, travellers and time sand.
const kept=state.sand;D.leave();assert.equal(saved.inDesert,0);enterDesert();assert.equal(state.dune,6);assert.equal(state.sand,kept);assert.equal(state.guests,1);
bring(1);earn('water','parts');walk(()=>[3190,1040]);act();
{const q=D.mini;wait(3);assert(!q.busy);q.press((q.seq[0]+1)%4);assert.equal(q.round,0);
while(state.dune===6){tick();if(D.mini&&!q.busy)q.press(q.seq[q.at]);}}
assert.equal(saved.dune,7);
bring(2);earn('scorpions','water');walk(()=>[2950,1150]);act();
for(let i=0;state.dune===7&&i<3000;i++){tick();if(D.mini&&D.mini.heat<74)D.mini.fan();}
assert.equal(saved.dune,8);assert.equal(state.guests,7);
drink();walk(at);act();assert.equal(saved.dune,9);assert(!game.desertDone());assert.equal(state.fish,18);assert.equal(state.coat,1);
const total=clock;layer();
job('buns');for(let n=0;state.sand<14;n++){assert(n<30);job('parts');}
walk(()=>DUNE_BOARD);act();buttons().at(-1).click();assert.equal(saved.coat,2);
// Chapter 3. A save that stopped after supper carries on here, even without the new fields.
delete state.soup;delete state.ibex;D.leave();enterDesert();assert.equal(state.dune,9);
const {duneFood,DUNE_SALT,DUNE_CLAPS,DUNE_BEAT}=game,CAVE=[1750,1540];
const quiet=()=>D.breath()===2?{x:0,y:0}:null,started=clock;
// Walking against his breath out loses ground; standing still barely does.
D.p.x=2000;D.p.y=1540;D.wind=2.4;velocity={x:-1,y:0};for(let i=0;i<30;i++)tick();assert(D.p.x>2030);
drink();walk(()=>CAVE,40,quiet);act();assert.equal(saved.dune,10);
walk(at);act();assert.equal(saved.dune,11);
walk(()=>CAVE,40,quiet);act();
{const q=D.mini;tick();q.ring();assert.equal(q.n,0);for(let i=0;state.dune===11&&i<3000;i++){tick();if(q.open>0)q.ring();}}
assert.equal(saved.dune,12);
{const no=(D.real+1)%3;walk(()=>DUNE_SALT[no],20);assert.equal(D.fake[no],1);assert.equal(state.soup||0,0);
walk(()=>DUNE_SALT[D.real],20);act();assert.equal(saved.soup,1);}
D.leave();enterDesert();assert.equal(state.soup,1); // ingredients are kept
drink();walk(()=>[duneFood[1].x,duneFood[1].y],20);act();act();assert.equal(state.soup,1);act();assert.equal(saved.soup,3);
walk(()=>[duneFood[2].x,duneFood[2].y],20);act();assert.equal(saved.dune,13);
drink();walk(at);act();
{const q=D.mini;q.taste();assert.equal(state.dune,13);for(let i=0;i<3;i++)while(q.mix[i]!==q.want[i])q.turn(i);q.taste();}
assert.equal(saved.dune,14);assert.equal(D.job.k,'soup');
D.job.level=.01;tick();assert.equal(D.job,null);assert.equal(state.dune,14);let tries=0; // spilled: fetch more
for(;state.dune===14;tries++){assert(tries<8,'the soup is too hard to carry');drink();walk(at);act();for(let i=0;D.job&&i<3000;i++){const [x,y]=D.target(),d=Math.hypot(x-D.p.x,y-D.p.y)||1;velocity=quiet()||{x:(x-D.p.x)/d,y:(y-D.p.y)/d};tick();}velocity={x:0,y:0};}
assert.equal(saved.dune,15);
walk(()=>CAVE,40,quiet);act();
{const q=D.mini,turn=()=>{for(let i=0;q.phase!=='turn'&&i<900;i++)tick();assert.equal(q.phase,'turn');};
turn();q.clap();tick();tick();q.clap();assert.equal(q.phase,'rest');assert.equal(q.n,0); // out of rhythm
turn();q.clap();for(let i=0;i<60;i++)tick();assert.equal(q.n,0); // stopped halfway
for(let n=0;n<3;n++){turn();const beats=DUNE_CLAPS[n].map(b=>b*DUNE_BEAT);q.clap();while(q.hits.length<beats.length&&q.n===n){if(q.time>=beats[q.hits.length]-.1+Math.random()*.15)q.clap();else tick();}assert.equal(q.n,n+1);}
for(let i=0;state.dune===15&&i<200;i++)tick();}
assert.equal(saved.dune,16);assert(!game.desertDone());assert.equal(saved.ibex,1);assert.equal(state.fish,33);assert.equal(D.breath(),0);
layer();D.leave();enterDesert();assert.equal(state.fish,33);assert.equal(D.breath(),0);
const third=clock-started;
// Chapter 4. A save from the end of chapter 3 has no moments yet.
delete state.moments;D.leave();enterDesert();assert.equal(state.dune,16);drink();
walk(()=>CAVE,40);act();assert.equal(saved.dune,17);
const from4=clock;drink();walk(at,60);act();assert.equal(saved.dune,18);
// Running straight through sinks the hero back to the last safe spot.
{const x=D.p.x;D.p={x:2430,y:300};velocity={x:-1,y:0};let deep=0;for(let i=0;i<200&&D.p.x<2470;i++){tick();deep=Math.max(deep,D.sink);}assert(deep>.9);assert.equal(D.p.x,2480);velocity={x:0,y:0};}
// Chasing a moment never catches it.
D.p={x:2230,y:420};for(let i=0;i<90;i++){velocity={x:i%20<10?-1:1,y:-.2};tick();}assert.equal(state.moments,0);D.sink=0;
D.p={x:1230,y:360};act();assert.equal(state.dune,18); // the chief wants all three
D.p={x:2480,y:360};D.sink=0;
let sinks=0,resting=false;
for(let i=0;state.moments!==7&&i<12000;i++){
  const [x,y]=D.target(),d=Math.hypot(x-D.p.x,y-D.p.y),before=D.p.x;if(D.sink>.72)resting=true;if(D.sink<.12)resting=false;
  velocity=d<165||resting?{x:0,y:0}:{x:(x-D.p.x)/d,y:(y-D.p.y)/d};tick();if(Math.abs(D.p.x-before)>60)sinks++;
}
assert.equal(saved.moments,7);
D.leave();enterDesert();assert.equal(state.moments,7);
resting=false;walk(()=>[1230,360],30,()=>{if(D.sink>.72)resting=true;if(D.sink<.12)resting=false;return resting?{x:0,y:0}:null;});act();assert.equal(saved.dune,19);
{const q=D.mini;for(let i=0;i<30*10;i++)tick();q.press();assert(q.time<.1);assert.equal(state.dune,19);for(let i=0;state.dune===19&&i<1000;i++)tick();}
assert.equal(saved.dune,20);assert(!game.duneEvening());drink();walk(at);act();
{const q=D.mini;q.set(true);for(let i=0;i<150;i++)tick();q.set(false);assert(!q.won);assert.equal(state.dune,20); // peeked
q.set(true);for(let i=0;!q.sang&&i<900;i++)tick();q.set(false);assert(q.won);for(let i=0;state.dune===20&&i<200;i++)tick();}
assert.equal(saved.dune,21);assert(game.duneEvening());drink();walk(at);act();
assert.equal(saved.dune,22);assert(!game.desertDone());assert.equal(saved.ibex,2);assert.equal(state.fish,48);const fourth=clock-from4;
layer();D.leave();enterDesert();assert.equal(state.fish,48);
// The evening job: walk toward the stronger signal, then hold still.
{const sand=state.sand;walk(()=>DUNE_BOARD);act();assert(!buttons()[4].disabled);buttons()[4].click();assert.equal(D.job.k,'radio');const {x,y}=D.job;
for(let i=0;D.job&&i<2000;i++){const d=Math.hypot(x-D.p.x,y-D.p.y);velocity=d<50?{x:0,y:0}:{x:(x-D.p.x)/d,y:(y-D.p.y)/d};tick();}velocity={x:0,y:0};assert.equal(state.sand,sand+5);
D.start('radio');D.job.time=.01;tick();assert.equal(D.job,null);assert.equal(state.sand,sand+5);}
// Chapter 5. A save from the end of chapter 4 has no thread yet.
delete state.thread;state.warm=9;D.leave();enterDesert();assert.equal(state.dune,22);const from5=clock,{DUNE_THREAD,DUNE_FORGED,DUNE_FIRES,duneScenes}=game;
drink();walk(at);act();assert.equal(saved.dune,23);
walk(()=>DUNE_FORGED[0]);assert.equal(D.lost[0],1);assert.equal(state.thread,0); // the forged thread leads nowhere
walk(()=>DUNE_THREAD[1]);assert.equal(saved.thread,1);
D.leave();enterDesert();assert.equal(state.thread,1);assert(Math.hypot(D.p.x-DUNE_THREAD[1][0],D.p.y-DUNE_THREAD[1][1])<60);
for(const k of [2,3]){drink();walk(()=>DUNE_THREAD[k]);assert.equal(saved.thread,k);}
drink();walk(()=>DUNE_THREAD[4]);assert.equal(saved.dune,24);drink();walk(at);act();
{const q=D.mini;q.place(3);assert.equal(q.n,0);q.place(0);q.place(1);q.place(5);assert.equal(q.n,1); // a mistake knocks one loose
for(let i=1;i<6;i++)q.place(i);for(let i=0;state.dune===24&&i<200;i++)tick();}
assert.equal(saved.dune,25);
{const q=D.mini;layer();tick();act();const p=D.mini;assert.notEqual(p,q); // closing the panel and coming back works
for(let n=0;n<3;n++){const m=duneScenes[n];for(const [k] of m.items)if(k!==m.bad){p.tap(k);assert(!p.fixed);}p.tap(m.bad);assert(p.fixed);for(let i=0;p.fixed&&p.i===n&&state.dune===25&&i<200;i++)tick();}}
assert.equal(saved.dune,26);assert(!game.duneNight());
{const q=D.mini;q.turn(3);const a=q.a;for(let i=0;i<60;i++)tick();assert(q.a<a);while(!q.won){q.turn(.62);for(let i=0;i<6;i++)tick();}for(let i=0;state.dune===26&&i<200;i++)tick();}
assert.equal(saved.dune,27);assert(game.duneNight());assert(state.warm>99);
// Night: cold away from the fires, warm beside them, and no thirst.
{D.p={x:2600,y:300};const water=state.water;wait(20);assert(state.warm<90);assert.equal(state.water,water);D.p={x:DUNE_FIRES[0][0],y:DUNE_FIRES[0][1]+30};wait(4);assert.equal(state.warm,100);}
walk(at);act();assert.equal(saved.dune,28);assert(!game.desertDone());assert.equal(saved.ibex,3);assert.equal(state.fish,63);const fifth=clock-from5;
layer();D.leave();enterDesert();assert.equal(state.fish,63);
// Chapter 6. A save from the end of chapter 5 has no trail yet.
delete state.trail;delete state.quilt;D.leave();enterDesert();assert.equal(state.dune,28);const from6=clock,{DUNE_TRAIL,DUNE_STARS}=game;
walk(at);act();assert.equal(saved.dune,29);
walk(()=>DUNE_TRAIL[0]);assert.equal(saved.trail,1);D.leave();enterDesert();assert.equal(state.trail,1);assert.equal(state.dune,29);
wait(6);for(const k of [1,2]){walk(()=>DUNE_TRAIL[k]);assert.equal(saved.trail,k+1);wait(7);}
assert.equal(saved.dune,30);walk(at);act();
{const q=D.mini;assert(!q.pick(...q.at(1)));assert.equal(q.n,0); // out of order
for(let k=0;k<4;k++){assert(q.pick(...q.at(k)));assert(!q.pick(...q.at(Math.min(3,k+1))));wait(4.2);}}
{const q=D.mini;q.choose(3);q.choose(1);for(let i=0;state.dune===30&&i<400;i++)tick();}
assert.equal(saved.dune,31);assert(!game.desertDone());assert.equal(saved.wish,3);assert.equal(saved.quilt,1);assert.equal(state.fish,71);const sixth=clock-from6;
layer();D.leave();enterDesert();assert.equal(state.fish,71);
{D.p={x:2600,y:300};state.warm=100;wait(20);assert(state.warm>90&&state.warm<92);state.warm=100;D.p={x:2830,y:1400};}
// Chapter 7. A save from the end of chapter 6 has never held the hourglass.
delete state.load;D.leave();enterDesert();assert.equal(state.dune,31);const from7=clock,{DUNE_LOADS,Thirteen:H}=game;let asks=0;
walk(at);act();assert.equal(saved.dune,32);
{velocity={x:-1,y:0};for(let i=0;i<400;i++)tick();assert.equal(D.heavy,1);const x=D.p.x;for(let i=0;i<30;i++)tick();assert.equal(D.p.x,x);} // too heavy alone
for(const k of [0,1,2]){for(let i=0;(state.load||0)===k&&state.dune===32&&i<6000;i++){if(D.heavy>.6&&action){asks++;action();}const [x,y]=DUNE_LOADS[k],d=Math.hypot(x-D.p.x,y-D.p.y)||1;velocity={x:(x-D.p.x)/d,y:(y-D.p.y)/d};tick();}assert.equal(saved.load,k+1);if(k===0){D.leave();enterDesert();assert.equal(state.load,1);}}
assert(asks>2);assert.equal(saved.dune,33);walk(at);act();
{const q=D.mini;q.set(true);for(let i=0;i<120;i++)tick();const a=q.down;assert(a>.2);q.set(false);for(let i=0;i<60;i++)tick();assert(q.down<a);q.set(true);for(let i=0;state.dune===33&&i<900;i++)tick();}
assert.equal(saved.dune,34);assert.equal(saved.coat,3);assert.equal(state.fish,86);const seventh=clock-from7;
// Chapter 8. Losing only makes him weaker; a careful player wins.
layer();const from8=clock;state.food=90;walk(at);act();assert.equal(saved.dune,35);
const fight=(play)=>{D.duel();buttons()[0].click();assert.equal(game.scene,H);let n=0;while(game.scene===H&&!H.over&&n++<30*400){clock+=DT;game.G.t+=DT;play&&play();H.update(DT);}for(let i=0;i<120&&game.scene===H;i++)H.update(DT);return n*DT;};
fight(null);assert.equal(game.scene,H);assert.equal(saved.hourTry,1);assert.equal(state.dune,35);game.go(D);
const good=()=>{
  if(H.est==='wind'){const late=H.tm<.3;if(H.kind==='steal'){if(H.tm<.6)H.doAtk();}else if(late)H.doDodge();}
  else if(H.answer>0||H.open())H.doAtk();else if(H.est==='idle')assert(H.est!=='rewind');
  H.ch.forEach((c,i)=>c>=1&&H.sk[i]&&(i!==1||H.hp<60)&&H.skill(i));
};
let duel=0,falls=0;while(state.dune===35&&!state.hour){duel=fight(good);if(!state.hour){falls++;game.go(D);}assert(falls<4,'the fight is too hard');}
assert(H.rage,'he never rewound');assert.equal(game.scene,D);assert.equal(saved.hour,1);
{const q=D.mini;layer();tick();D.leave();enterDesert();walk(at);act();D.mini.spare();D.mini?.spare?.();}
assert.equal(saved.dune,36);assert.equal(saved.hour,2);assert.equal(state.fish,101);const eighth=clock-from8;
// Chapter 9. The sun rises without help.
const from9=clock;walk(at);assert(game.duneNight());act();for(let i=0;state.dune===36&&i<900;i++)tick();assert.equal(saved.dune,37);assert(game.duneMorning()&&!game.duneNight());
walk(at);act();{const q=D.mini;for(const k of ['bowl','bowl','crumbs','prints'])q.tap(k);for(let i=0;state.dune===37&&i<300;i++)tick();}assert.equal(saved.dune,38);
walk(at);act();assert.equal(saved.signOpen,1);layer();tick();act();{const q=D.mini;q.serve('fruit');assert.equal(q.k,0);while(!q.won)q.serve(q.orders[q.i].o[q.k]);for(let i=0;state.dune===38&&i<300;i++)tick();}
assert.equal(saved.dune,39);walk(at);act();assert.equal(saved.dune,40);assert(game.desertDone());assert.equal(state.fish,126);assert.equal(saved.duneReward,2);const ninth=clock-from9;
layer();D.leave();enterDesert();assert.equal(state.fish,126);assert(!game.duneNight());
D.board();assert(buttons()[5].disabled);layer();walk(()=>[3190,1050]);act();assert(game.duneNight());assert.equal(saved.duneDark,1);
// The night job.
{let won=0;for(let n=0;n<3;n++){const sand=state.sand;walk(()=>DUNE_BOARD);act();assert(!buttons()[5].disabled);buttons()[5].click();assert.equal(D.job.k,'lamps');
for(let i=0;D.job&&i<3000;i++){const [x,y]=D.target(),d=Math.hypot(x-D.p.x,y-D.p.y)||1;velocity={x:(x-D.p.x)/d,y:(y-D.p.y)/d};const w=D.weeds.find(w=>Math.hypot(w.x-D.p.x,w.y-D.p.y)<110);if(w)velocity={x:velocity.x*.5,y:w.y>D.p.y?-1:1};tick();}velocity={x:0,y:0};if(state.sand===sand+6)won++;else assert.equal(state.sand,sand);if(state.food<50)state.food=90;}tally.lamps=[won,3-won];assert(won>0);}
assert.equal(state.clock,10);assert.equal(state.day,4);
console.log(`Desert of Time chapters 1-9 passed. Bot walking time: chapter 1 ${Math.round(chapter1)}s (storm ${Math.round(storm)}s), 1 and 2 ${Math.round(total)}s, chapter 3 ${Math.round(third)}s, chapter 4 ${Math.round(fourth)}s (sank ${sinks}), chapter 5 ${Math.round(fifth)}s, chapter 6 ${Math.round(sixth)}s, chapter 7 ${Math.round(seventh)}s (asked for help ${asks} times), chapter 8 ${Math.round(eighth)}s (fight ${Math.round(duel)}s, lost ${falls}), chapter 9 ${Math.round(ninth)}s, reading not included. Jobs won/lost: ${JSON.stringify(tally)}`);
