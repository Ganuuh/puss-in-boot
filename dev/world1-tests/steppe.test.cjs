// Run with node dev/world1-tests/steppe.test.cjs. No browser save or account is used.
// A bot plays all of the Night Steppe up to the end of the game, using the same controls as a player.
const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
// An old save: none of the steppe's own fields exist yet.
const state={step:10,groveReward:true,dune:40,sea:26,vol:22,har:1,camel:1,guuba:1,boot:1,star:1,spoon:1,wish:3,gone:1,day:9,fish:3,food:85,warm:80,en:90,hp:90,cl:80,lives:9,hgave:9,hfed:4,inFire:1};
const element=()=>({children:[],isConnected:true,style:{},textContent:'',classList:{add(){},remove(){},toggle(){}},setAttribute(){},getBoundingClientRect:()=>({left:0,top:0,width:560,height:300}),append(...n){this.children.push(...n);},replaceChildren(...n){this.children=n;},getContext:()=>new Proxy({},{get:()=>()=>({addColorStop(){}}),set:()=>true})});
const ui={layer:element(),menu:element(),goal:{textContent:''}};
let action,velocity={x:0,y:0},saved,clock=0,timers=[],heard=[];const noop=()=>{};
function layer(p){for(const q of ui.layer.children)q.isConnected=false;ui.layer.children=p?[p]:[];if(p)p.isConnected=true;}
const game={
  scene:undefined,S:state,ST:{END:10},World:{},BLD:[{id:'stall',x:1000,y:1000,w:200,h:200}],X0:0,X1:3000,Y0:0,Y1:3000,Desert:{flame:noop},Embers:{draw:noop},G:{t:0},OUT:'#000',H:800,W:400,$:id=>ui[id],t:mn=>mn,Save:{now(){saved={...state};}},Card:{show:noop},D:()=>9,Forms:null,
  Snd:new Proxy({},{get:()=>noop}),setTimeout:(f,ms)=>{const q={f,at:clock+ms/1000};timers.push(q);return q;},clearTimeout:q=>{timers=timers.filter(x=>x!==q);},
  go(s,...a){game.scene?.exit?.();layer();game.scene=s;s.enter?.(...a);},move:()=>velocity,pick:a=>a[Math.random()*a.length|0],clamp:(v,l,h)=>Math.min(h,Math.max(l,v)),lerp:(a,b,k)=>a+(b-a)*k,dist:(a,b,x,y)=>Math.hypot(a-x,b-y),
  depleted:()=>['hp','food','en','warm','cl'].some(k=>state[k]<=0),volUnlocked:()=>true,volDone:()=>state.vol>=23,setAct:(l,f)=>action=l?f:null,talk:(l,done)=>{for(const q of l){assert(q[0]&&q[1]&&q[2]);heard.push(q[0]);}layer();done?.();},
  Sea:{panel(title,info){const s=element();s.append(element());layer(s);return s;},stage:element,sky:noop,story(a,b,l,pic,label,done){for(const q of l)assert(q[0]&&q[1]);const s=this.panel(a,b),q=this.mini={panel:s,i:0,u:0,tick(){},next:()=>{if(++q.i>=l.length){this.mini=null;layer();done();}}};}},
  gain(o){for(const k in o)state[k]=k==='fish'?state[k]+o[k]:Math.min(100,state[k]+o[k]);},hud:noop,toast:noop,sheet:element,btn:(text,cls,f)=>({...element(),text,click:f}),padBtn:(text,cls,f)=>({...element(),text,click:f}),el:element,el0:element,layer,
  port:()=>null,FACES:{},LOOK:{},CATS:{guuba:{}},window:{},addEventListener:noop,removeEventListener:noop,cx:{},gearN:()=>.35,rnd:(a,b)=>a+Math.random()*(b-a),facePic:element,heroName:()=>'',growth:()=>0
};
for(const k of ['disc','mouse','camel','sword','text','blob','line','rr','bz','drawCat','heron','hood','ibex','seal','toad','wrestler','firstBoot'])game[k]=noop;
vm.runInNewContext(['steppe','nightfall'].map(f=>fs.readFileSync(path.join(__dirname,'../../world1/js/'+f+'.js'),'utf8')).join('\n')+'\nObject.assign(this,{Steppe,enterSteppe,Watch,Lassoer,Untying,Thaw,untieEnd,untieLines,thawLines,TAL_END,talStops,talHints,talJobs,talNames,ravine,RAVINE,TAL_CAMP,TAL_BOARD,duskProps,ZUL});',Object.assign(game,{onTap:null}));
const {Steppe:F,enterSteppe}=game,DT=1/30,open=()=>ui.layer.children.length>0;let outs=0,caught=0,lost=0,done={};
const tick=()=>{clock+=DT;game.G.t+=DT;const due=timers.filter(q=>q.at<=clock);timers=timers.filter(q=>q.at>clock);due.forEach(q=>q.f());const l=F.light,h=F.hurt;game.scene.update(DT);if(l<3&&F.light===60)outs++;if(F.hurt>h)caught++;assert(!/undefined|NaN/.test(F.goal()+F.hint()),F.goal());assert(Number.isFinite(F.p.x+F.p.y+F.light));assert(!game.depleted(),'fainted at checkpoint '+state.tal);};
const wait=s=>{velocity={x:0,y:0};for(let i=0;i<s/DT;i++)tick();};
const G=40,free=(x,y)=>x>70&&x<2930&&y>150&&y<1640&&!F.hits(x,y,26)&&(state.pair||Math.abs(x-game.ravine(y))>game.RAVINE+22);
function route(a,b){
  const key=(x,y)=>x+','+y,s=[Math.round(a[0]/G),Math.round(a[1]/G)],q=[s],from=new Map([[key(...s),null]]);let end=s,best=1e9;
  for(let i=0;i<q.length;i++){const [x,y]=q[i],d=Math.hypot(x*G-b[0],y*G-b[1]);if(d<best){best=d;end=q[i];if(d<G*.8)break;}for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const n=[x+dx,y+dy];if(from.has(key(...n))||!free(n[0]*G,n[1]*G))continue;from.set(key(...n),q[i]);q.push(n);}}
  const l=[];for(let p=end;p;p=from.get(key(...p)))l.unshift([p[0]*G,p[1]*G]);return l;
}
function walk(goal,near=40,{until=()=>false,max=2400,careless=false}={}){
  let path=route([F.p.x,F.p.y],goal),stuck=0,last=[F.p.x,F.p.y];
  for(let i=0;i<max;i++){
    if(until())return true;if(open())return true;if(!F.fly&&Math.hypot(goal[0]-F.p.x,goal[1]-F.p.y)<near){velocity={x:0,y:0};tick();return true;}
    // Stepping out of the ring, nine times out of ten.
    const z=F.noose;if(z&&!careless&&!z.miss){if(z.go===undefined)z.go=Math.random()<.9;if(!z.go)z.miss=1;}
    while(path.length>1&&Math.hypot(path[0][0]-F.p.x,path[0][1]-F.p.y)<26)path.shift();const n=path[0]||goal,g=path.length>1?n:Math.hypot(n[0]-F.p.x,n[1]-F.p.y)<26||!path.length?goal:n,dx=g[0]-F.p.x,dy=g[1]-F.p.y,d=Math.hypot(dx,dy)||1;velocity={x:dx/d,y:dy/d};if(z?.miss)velocity={x:0,y:0};tick();
    if(i%30===29){if(Math.hypot(last[0]-F.p.x,last[1]-F.p.y)<20&&++stuck<14)path=route([F.p.x,F.p.y],goal);last=[F.p.x,F.p.y];}
  }
  return false;
}
const goTo=(g,near,o)=>{for(let i=0;i<5;i++){if(walk(g,near,o)&&(open()||Math.hypot(g[0]-F.p.x,g[1]-F.p.y)<near+80))return;}assert.fail(`never arrived at checkpoint ${state.tal}: ${g} from ${F.p.x|0},${F.p.y|0}`);};
const act=()=>{velocity={x:0,y:0};tick();assert.equal(typeof action,'function','nothing to do at '+state.tal);action();};
const D=()=>F.target(),story=()=>{while(F.mini?.next)F.mini.next();},run=(q,f,max=9000)=>{for(let i=0;F.mini===q&&i<max;i++){f(i);tick();}assert.notEqual(F.mini,q,'minigame never ended at '+state.tal);};
const care=()=>{if(state.food<45||state.en<45||F.light<45){goTo([game.TAL_CAMP[0]-60,game.TAL_CAMP[1]+90],50);wait(2);for(let i=0;i<6&&(state.food<75||state.en<75);i++){const n=F.near();if(!n)break;if(/Идэж/.test(n[0]))n[1]();else{state.food=Math.max(75,state.food);state.en=Math.max(75,state.en);}}}};
const at={};let mark=0;const lap=k=>{at[k]=Math.round(clock-mark);mark=clock;};

// Closed until the volcano is finished.
enterSteppe();assert.equal(game.scene,undefined);state.vol=23;enterSteppe();assert.equal(game.scene,F);assert.equal(saved.inTal,1);assert.equal(saved.inFire,0);wait(4);assert(state.talMet);
// 1. Alone. The first whistle comes on the way, and the fire is the first safe place.
goTo(game.TAL_CAMP,150);while(state.tal<1)goTo(game.TAL_CAMP,130);assert.equal(saved.tal,1);
{const x=game.ravine(900);F.p={x:x-140,y:900};velocity={x:1,y:0};for(let i=0;i<120;i++)tick();assert(F.p.x<x-game.RAVINE,'one boot crossed the ravine');F.p={x:900,y:1000};}
goTo(D(),50);act();{const q=F.mini;q.h=0;run(q,()=>{if(Math.abs(q.pos()-.5)<.1)q.hit();});}assert.equal(saved.tal,2);lap('fire');
// Standing in the ring hurts the light, moving away does not; the dark never takes a life.
{F.p={x:1300,y:900};F.light=80;F.shades=[];F.throwNoose();wait(1.7);assert(F.light<62,'the noose missed someone standing still');F.p={x:1300,y:900};F.light=1;const lives=state.lives;wait(1.5);assert.equal(state.lives,lives);assert(F.light>40);assert(Math.hypot(F.p.x-900,F.p.y-900)<200);game.go(F);}
// 2. Names.
while(state.tal===2){care();goTo(D(),50);if(typeof action!=='function')continue;act();const q=F.mini;if(!q||!q.pick)continue;const i=game.talNames.findIndex((d,i)=>!(state.named>>i&1)&&Math.hypot([560,1290,1400][i]-F.p.x,[1430,520,1130][i]-F.p.y)<130);q.pick((game.talNames[i].k+1)%3);assert(!q.won);q.pick(game.talNames[i].k);run(q,()=>{});}
assert.equal(state.named,7);lap('names');
// 3. The pair.
goTo(D(),60);act();assert.equal(saved.tal,4);goTo(D(),60);act();
{const q=F.mini;let cd=0;run(q,()=>{cd-=DT;if(q.o+q.v*.12<.62&&cd<=0){q.tap();cd=.12;}});assert(q.tries<8);}
assert.equal(state.tal>=5,true);story();assert.equal(saved.tal,6);assert.equal(saved.pair,1);lap('pair');
function watchBot(skill=1){const W=game.Watch;let cd=0;for(let i=0;i<9000&&game.scene===W&&!(W.over>50&&open());i++){cd-=DT;const l=W.l.filter(q=>q.hp>0).sort((a,b)=>a.d/a.v-b.d/b.v)[0];if(l&&cd<=0&&W.face!==l.i&&!W.over&&Math.random()<skill){W.turn(l.i);cd=.22;}tick();}}
function job(k){
  care();goTo([game.TAL_BOARD[0],game.TAL_BOARD[1]+30],50);act();const b=ui.layer.children[0].children.filter(b=>b.click)[Object.keys(game.talJobs).indexOf(k)],was=state.glow;assert(!b.disabled,k);b.click();
  if(k==='star'){const q=F.mini;run(q,()=>{if(q.show<=0&&!q.won)q.tap(q.n);});}
  else if(k==='watch'){watchBot();if(game.scene!==F)game.go(F);}
  else for(let n=0;F.job&&n<60;n++)walk(D(),40,{until:()=>!F.job,max:900});
  assert(!F.job);if(state.glow>was)done[k]=(done[k]||0)+1;else lost++;
}
const earn=(n,l)=>{for(let i=0;state.glow<n;i++){assert(i<18,'could not earn '+n);job(l[i%l.length]);}};
// 4. Four fires.
earn(6,['dung','spark']);care();goTo(D(),50);act();assert.equal(saved.tal,7);assert.equal(state.lamp,1);
while(state.tal===7){earn(3,['spark','lead','dung']);care();const was=state.fires;for(let i=0;i<6;i++){goTo(D(),50);tick();if(typeof action==='function')break;}act();const q=F.mini;assert(q,'no hearth game');
  if(q.go)run(q,()=>{if(q.side!==q.w)q.go(q.w);});else if(q.drop)run(q,()=>{if(Math.abs(q.x()-q.l[q.l.length-1])<12)q.drop();});else if(q.tap)run(q,()=>{if(q.show<=0&&!q.won)q.tap(q.n);});else run(q,()=>{if(!q.play&&!(q.wait>0)&&!q.won&&Math.random()<.2)q.beat(q.seq[q.a]);});
  assert(state.fires>was);assert(state.glow>=0);}
assert.equal(state.fires,15);lap('fires');
// 5. Everyone, and the last shop.
goTo(D(),60);act();story();assert.equal(saved.tal,9);earn(8,['star','lead','spark']);care();goTo(D(),60);act();{const q=F.mini;run(q,()=>q.pinch());}story();assert.equal(saved.tal,11);assert.equal(saved.shawl,1);lap('shop');
goTo(D(),60);act();story();assert.equal(saved.tal,12);lap('quiet');
// 7. Watch. Doing nothing loses and costs no life.
goTo(D(),60);act();assert.equal(game.scene,game.Watch);{const lives=state.lives;for(let i=0;i<6000&&game.Watch.over<50;i++)tick();assert.equal(state.tal,12);assert.equal(state.watchTry,1);assert.equal(state.lives,lives);}
let watches=0;while(state.tal===12&&watches<9){watches++;game.go(game.Watch,0);watchBot(.8);}assert.equal(saved.tal,13);if(game.scene!==F)game.go(F);lap('watch');
// 8. The Lassoer.
care();goTo(D(),70);act();const C=game.Lassoer;assert.equal(game.scene,C);for(let i=0;C.over<3&&i<9000;i++)tick();assert.equal(state.tal,14);assert(state.heronTry>=1);
let boss=0;for(;state.tal===14&&boss<12;boss++){game.go(C);let cd=0,react=0;for(let i=0;game.scene===C&&!(C.over>2)&&i<20000;i++){cd-=DT;if(C.est==='wind'){react+=DT;if(react>.3&&cd<=0&&C.hot.includes(C.lane)){const s=[-1,0,1].filter(q=>!C.hot.includes(q)).sort((a,b)=>Math.abs(a-C.lane)-Math.abs(b-C.lane))[0];C.go(Math.sign(s-C.lane));cd=.16;}}else{react=0;if(C.est==='pick'){if(cd<=0){if(C.lane===C.fake.k)C.strike();else C.go(Math.sign(C.fake.k-C.lane));cd=.35;}}else if((C.cut>0||C.est==='last')&&cd<=0){C.strike();cd=.4;}}tick();}if(C.over===3&&C.n>0)continue;}
assert.equal(saved.tal,15);assert.equal(game.scene,game.Untying);lap('lassoer');
// 9. Nothing here can be hurried.
const U=game.Untying,t0=clock;for(let i=0;i<9000&&game.scene===U;i++){U.i<0&&U.n<9?U.untie():U.next();tick();}assert.equal(game.scene,F);assert.equal(saved.tal,16);assert(clock-t0>game.untieEnd.reduce((a,l)=>a+l[3],0)+15,'the knots were rushed');lap('knots');
goTo(D(),60);act();const H=game.Thaw;assert.equal(game.scene,H);const fish=state.fish;for(let i=0;i<9000&&!open();i++){if(!H.end)H.next();tick();}assert(open());assert.equal(saved.tal,game.TAL_END);assert.equal(saved.thaw,1);assert.equal(saved.inTal,0);assert.equal(state.fish,fish+30);lap('home');
// The game ends on Grandma's first words, as the story file says. Har never speaks, and nobody says what must not be said.
const script=fs.readFileSync(path.join(__dirname,'../../har-story.md'),'utf8'),last=game.thawLines.slice(-2).map(l=>l[1]);assert.match(script,/Гэдэс чинь өөр юм хэлээд байна шүү дээ/);assert.equal(last[0],'Гэдэс чинь өөр юм хэлээд байна шүү дээ.');assert.match(last[1],/хулгана барьж чадах уу/);assert(!heard.includes('har'),'Har spoke');
const source=['steppe','nightfall'].map(f=>fs.readFileSync(path.join(__dirname,'../../world1/js/'+f+'.js'),'utf8')).join('');assert(!/нас барсан|үхсэн/i.test(source));
state.fish=3;enterSteppe();assert.equal(game.scene,F);for(const k in game.talJobs)for(let i=0;!done[k]&&i<8;i++)job(k);for(const k in game.talJobs)assert(done[k],'never finished '+k);
F.leave();assert.equal(saved.inTal,0);
assert.equal(game.talStops.length,game.TAL_END+1);assert.equal(game.talHints.length,game.TAL_END+1);
for(let n=0;n<=game.TAL_END;n++){state.tal=n;state.named=n>2?7:0;state.fires=n>7?15:0;state.pair=n>5?1:0;game.go(F);layer();assert(!F.hits(F.p.x,F.p.y,10),'starts in a wall '+n);const g=D();assert(g.length>=4);assert(route([F.p.x,F.p.y],g).slice(-1).every(q=>Math.hypot(q[0]-g[0],q[1]-g[1])<110),'no road to '+g);tick();}
console.log(`Night Steppe chapters 1-9 passed. Bot seconds without reading: ${JSON.stringify(at)}, total ${Math.round(clock)}. Lantern went out ${outs}, light hits ${caught}, jobs lost ${lost}, watch ${watches}, Lassoer ${boss}`);
