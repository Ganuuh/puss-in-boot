// Run with node dev/world1-tests/fire.test.cjs. No browser save or account is used.
// A bot plays all nine chapters of the Volcano Arena, using the same controls as a player.
const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
// An old save: none of the volcano's own fields exist yet.
const state={step:10,groveReward:true,dune:40,sea:25,har:1,camel:1,guuba:1,fish:3,food:85,warm:80,en:90,hp:90,cl:80,lives:9,claw:0,hgave:9,hfed:4,inSea:1};
const element=()=>({children:[],childNodes:[],isConnected:true,style:{},textContent:'',classList:{add(){},remove(){},toggle(){}},setAttribute(){},append(...n){this.children.push(...n);},replaceChildren(...n){this.children=n;},getContext:()=>new Proxy({},{get:()=>()=>({addColorStop(){}}),set:()=>true})});
const ui={layer:element(),menu:element(),goal:{textContent:''}};
let action,velocity={x:0,y:0},saved,clock=0,timers=[],heard=[];const noop=()=>{};
function layer(p){for(const q of ui.layer.children)q.isConnected=false;ui.layer.children=p?[p]:[];if(p)p.isConnected=true;}
const click=s=>{const f=n=>n?.click?n:n?.children?.map(f).find(Boolean);const b=f(ui.layer.children[0]);assert(b,'no button: '+s);b.click();};
const game={
  scene:undefined,S:state,ST:{END:10},World:{},Desert:{flame:noop},G:{t:0},OUT:'#000',H:800,W:400,$:id=>ui[id],t:mn=>mn,Save:{now(){saved={...state};}},Card:{show:noop},Path2D:function(){},
  Snd:new Proxy({},{get:()=>noop}),setTimeout:(f,ms)=>{const q={f,at:clock+ms/1000};timers.push(q);return q;},clearTimeout:q=>{timers=timers.filter(x=>x!==q);},
  go(s,...a){game.scene?.exit?.();layer();game.scene=s;s.enter?.(...a);},move:()=>velocity,pick:a=>a[Math.random()*a.length|0],clamp:(v,l,h)=>Math.min(h,Math.max(l,v)),lerp:(a,b,k)=>a+(b-a)*k,soft:k=>k,dist:(a,b,x,y)=>Math.hypot(a-x,b-y),
  depleted:()=>['hp','food','en','warm','cl'].some(k=>state[k]<=0),desertDone:()=>true,seaDone:()=>state.sea>=26,harHurt:()=>false,enterSteppe:noop,setAct:(l,f)=>action=l?f:null,talk:(l,done)=>{for(const q of l){assert(q[0]&&q[1]&&q[2]);heard.push(q[0]);}layer();done?.();},
  Sea:{panel(title,info){const s=element();s.append(element());layer(s);return s;},stage:element,sky:noop,story(a,b,l,pic,label,done){for(const q of l)assert(q[0]&&q[1]);const s=this.panel(a,b),q=this.mini={panel:s,i:0,u:0,tick(){},next:()=>{if(++q.i>=l.length){this.mini=null;layer();done();}}};}},
  gain(o){for(const k in o)state[k]=k==='fish'?state[k]+o[k]:Math.min(100,state[k]+o[k]);},hud:noop,lifeLost:()=>(state.lives--,element()),toast:noop,sheet:element,btn:(text,cls,f)=>({...element(),text,click:f}),el:element,el0:element,layer,
  port:()=>null,FACES:{},LOOK:{tough:{}},CATS:{tough:{}},window:{},addEventListener:noop,removeEventListener:noop,cx:{},gearN:()=>.35,rnd:(a,b)=>a+Math.random()*(b-a),facePic:element,heroName:()=>'',swordOn:()=>null,harDance:noop,guubaDance:noop,growth:()=>0
};
for(const k of ['disc','mouse','camel','sword','text','blob','line','rr','bz','drawCat','heron'])game[k]=noop;
vm.runInNewContext(['arena','bout'].map(f=>fs.readFileSync(path.join(__dirname,'../../world1/js/'+f+'.js'),'utf8')).join('\n')+'\nvar getTap=()=>onTap;Object.assign(this,{Fire,enterFire,Bout,Champion,Escape,Farewell,farewellLines,fireStones,stoneUp,padBlow,FIRE_PADS,FIRE_SPRINGS,FIRE_BOARD,FIRE_SHOP,FIRE_VENTS,FIRE_ARENA,fireProps,volStops,volHints,VOL_END,ESC_LEN,volDone,harAway,lavaMid,LAVA,fireJobs});',Object.assign(game,{onTap:null}));
const {Fire:F,enterFire}=game,DT=1/30,open=()=>ui.layer.children.length>0;let burns=0,faints=0,lost=0,done={};
const tick=()=>{clock+=DT;game.G.t+=DT;const due=timers.filter(q=>q.at<=clock);timers=timers.filter(q=>q.at>clock);due.forEach(q=>q.f());const h=F.heat,b=F.burn;game.scene.update(DT);if(F.burn>b)burns++;if(h>98&&F.heat===35)faints++;assert(!/undefined|NaN/.test(F.goal()+F.hint()),F.goal());assert(Number.isFinite(F.p.x+F.p.y+F.heat));assert(!game.depleted(),'fainted at checkpoint '+state.vol);};
const wait=s=>{velocity={x:0,y:0};for(let i=0;i<s/DT;i++)tick();};
// A grid path around lava and buildings, found once for each trip.
const G=40,free=(x,y)=>x>50&&x<2950&&y>120&&y<1660&&!F.lava(x,y,14)&&!F.hits(x,y,26);
function route(a,b){
  const key=(x,y)=>x+','+y,s=[Math.round(a[0]/G),Math.round(a[1]/G)],q=[s],from=new Map([[key(...s),null]]);let end=s,best=1e9;
  for(let i=0;i<q.length;i++){const [x,y]=q[i],d=Math.hypot(x*G-b[0],y*G-b[1]);if(d<best){best=d;end=q[i];if(d<G*.8)break;}for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const n=[x+dx,y+dy];if(from.has(key(...n))||!free(n[0]*G,n[1]*G))continue;from.set(key(...n),q[i]);q.push(n);}}
  const l=[];for(let p=end;p;p=from.get(key(...p)))l.unshift([p[0]*G,p[1]*G]);return l;
}
function walk(goal,near=40,{until=()=>false,max=1500}={}){
  let path=route([F.p.x,F.p.y],goal),stuck=0,last=[F.p.x,F.p.y];
  for(let i=0;i<max;i++){
    if(until())return true;if(open())return true;if(Math.hypot(goal[0]-F.p.x,goal[1]-F.p.y)<near){velocity={x:0,y:0};tick();return true;}
    while(path.length>1&&Math.hypot(path[0][0]-F.p.x,path[0][1]-F.p.y)<26)path.shift();const n=path[0]||goal,g=path.length>1?n:Math.hypot(n[0]-F.p.x,n[1]-F.p.y)<26||!path.length?goal:n,dx=g[0]-F.p.x,dy=g[1]-F.p.y,d=Math.hypot(dx,dy)||1;velocity={x:dx/d,y:dy/d};tick();
    if(i%30===29){if(Math.hypot(last[0]-F.p.x,last[1]-F.p.y)<20&&++stuck<9)path=route([F.p.x,F.p.y],goal);last=[F.p.x,F.p.y];}
  }
  return false;
}
const goTo=(g,...a)=>assert(walk(g,...a),`never arrived at checkpoint ${state.vol}: ${g} from ${F.p.x|0},${F.p.y|0}`);
const act=()=>{velocity={x:0,y:0};tick();assert.equal(typeof action,'function','nothing to do at '+state.vol);action();};
const S_=[...game.FIRE_SHOP];S_[1]+=62;
function care(){if(F.heat>55){const q=[...game.FIRE_SPRINGS].filter(q=>state.vol>1?q[0]>720:1).sort((a,b)=>Math.hypot(a[0]-F.p.x,a[1]-F.p.y)-Math.hypot(b[0]-F.p.x,b[1]-F.p.y))[0];walk([q[0],q[1]+20],q[2]);while(F.heat>8)wait(1);}if(state.food<45||state.en<45){if(state.vol>8){walk(S_,50);tick();for(let i=0;i<9&&(state.food<60||state.en<60);i++){game.gain({food:0});const n=F.near();if(!n)break;n[1]();}}state.food=Math.max(state.food,60);state.en=Math.max(state.en,60);}}
const at={};let mark=0;const lap=k=>{at[k]=Math.round(clock-mark);mark=clock;};
const D=()=>F.target(),story=()=>{while(F.mini?.next)F.mini.next();},run=(q,f,max=9000)=>{for(let i=0;F.mini===q&&i<max;i++){f(i);tick();}assert.notEqual(F.mini,q,'minigame never ended at '+state.vol);};

// Closed until the sea is finished.
enterFire();assert.equal(game.scene,undefined);state.sea=26;enterFire();assert.equal(game.scene,F);assert.equal(saved.inFire,1);assert.equal(saved.inSea,0);wait(4);assert(state.volMet);
// 1. The river of lava. Before the stones are explained nobody can walk in.
goTo([600,1250],30);walk([690,1250],30);assert.equal(saved.vol,1);
{F.p={x:game.lavaMid(1250),y:1470};wait(.3);assert(burns>0,'lava did not burn');assert(F.p.x<900);}
function cross(){
  const row=game.fireStones.filter(q=>q.r===1),edge=game.lavaMid(1250)-game.LAVA;let k=0;
  for(let i=0;i<4000&&state.vol===1&&!open();i++){
    if(F.p.x<edge)k=0;const q=row[k];if(!q){velocity={x:1,y:0};tick();continue;}
    const d=Math.hypot(q.x-F.p.x,q.y-F.p.y),on=d<16;if(F.fly){k=4;velocity={x:0,y:0};tick();continue;}
    if(k===0&&F.p.x<edge&&Math.hypot(edge-8-F.p.x,q.y-F.p.y)>12){const dx=edge-8-F.p.x,dy=q.y-F.p.y,l=Math.hypot(dx,dy)||1;velocity={x:dx/l,y:dy/l};tick();if(Math.hypot(dx,dy)>12)continue;}
    if(on){if(k===2){velocity={x:0,y:0};tick();continue;}k++;continue;}
    const fresh=game.stoneUp(q)>.95&&game.stoneUp(q,game.G.t+.8)>.9,leaving=k===0?F.p.x<edge:Math.hypot(row[k-1].x-F.p.x,row[k-1].y-F.p.y)<18;if(leaving&&!fresh&&(k===0||game.stoneUp(row[k-1],game.G.t+.15)>.5)){velocity={x:0,y:0};tick();continue;}
    velocity={x:(q.x-F.p.x)/d,y:(q.y-F.p.y)/d};tick();
  }
}
burns=0;cross();assert.equal(saved.vol,2);const river=burns;lap('river');
goTo(D(),50);act();assert.equal(saved.vol,3);assert(state.spark>=7);
// 2. The rival. Balance: lean against the fall.
goTo(D(),50);act();assert.equal(saved.vol,4);goTo(D(),50);act();
{const q=F.mini;let cd=0;run(q,()=>{cd-=DT;velocity={x:0,y:0};if(cd<=0&&Math.abs(q.x+q.v*.35)>.22){q.push(q.x+q.v*.35>0?-1:1);cd=.16;}});}
assert.equal(saved.vol,5);state.spark=0;D();assert.equal(D()[0],game.FIRE_BOARD[0]);
function job(k){
  care();goTo(game.FIRE_BOARD,50);act();const b=ui.layer.children[0].children.filter(b=>b.click)[Object.keys(game.fireJobs).indexOf(k)],was=state.spark;assert(!b.disabled);b.click();
  if(k==='spar'){assert.equal(game.scene,game.Bout);if(!wrestle())lost++;else done[k]=(done[k]||0)+1;if(game.scene!==F)game.go(F);return;}
  if(k==='egg'){const q=F.mini;run(q,()=>{if(q.u>.69&&!q.won)q.lift();});}
  else{assert.equal(F.job.k,k);for(let n=0;F.job&&n<60;n++){
    if(k==='hop'){const j=F.job,i=game.FIRE_PADS.findIndex((q,i)=>!j.items[i].off),q=game.FIRE_PADS[i];const near=game.FIRE_PADS.map((q,i)=>[q,i]).filter(([,i])=>!j.items[i].off).sort((a,b)=>Math.hypot(a[0][0]-F.p.x,a[0][1]-F.p.y)-Math.hypot(b[0][0]-F.p.x,b[0][1]-F.p.y))[0][0];walk(near,14,{until:()=>!F.job||F.fly});for(let i=0;i<200&&F.job&&!F.fly;i++)wait(DT);for(let i=0;i<60&&F.fly;i++)wait(DT);wait(.1);}
    else walk(D(),40,{until:()=>!F.job,max:700});}
  }
  assert(!F.job);if(state.spark>was)done[k]=(done[k]||0)+1;else lost++;
}
const earn=(n,l)=>{for(let i=0;state.spark<n;i++){assert(i<16,'could not earn '+n);job(l[i%l.length]);}};
earn(6,['coal','buns','egg']);care();goTo(D(),50);act();
{const q=F.mini;q.h=.2;q.strike();assert.equal(q.n,0);let cd=0;run(q,()=>{cd-=DT;if(cd>0)return;if(q.h<.55)q.blow(),cd=.1;else if(q.h<.78)q.strike(),cd=.35;});}
assert.equal(saved.vol,6);assert.equal(state.plate,1);earn(8,['egg','hop','buns']);care();goTo(D(),50);act();
{const q=F.mini;assert(!q.h.every(h=>h===2));let sol=null;for(let n=0;n<256&&!sol;n++){const a=[n&3,n>>2&3,n>>4&3,n>>6&3];if(q.h.every((h,i)=>(h+(a[i-1]||0)+a[i]+(a[i+1]||0))%4===2))sol=a;}assert(sol,'the oven has no answer');sol.forEach((n,i)=>{for(let k=0;k<n;k++)q.turn(i);});run(q,()=>{});}
assert.equal(saved.vol,7);earn(10,['hop','coal','egg']);care();goTo(D(),50);act();
{const q=F.mini;run(q,()=>{if(q.u>.95&&!q.won)q.hit();});}
assert.equal(saved.vol,8);assert.equal(state.hold,1);assert(state.spark>=0);care();goTo(D(),50);let fish=state.fish;act();story();assert.equal(saved.vol,9);assert.equal(state.fish,fish+15);lap('rival');

// 3-5. Wrestling. Someone who never answers loses; losing costs nothing.
const B=game.Bout;
function wrestle(skill=.9){let cd=0;for(let i=0;i<12000&&game.scene===B&&!open()||i<12000&&game.scene===B&&B.over<9;i++){cd-=DT;if(cd<=0&&!B.over&&!B.fall){if(B.est==='throw'){B.act('d');cd=.4;}else if(B.est==='open'){B.act('d');cd=.2;}else if(B.est==='wind'&&B.ans===null&&B.tm<(B.k===2?B.wd*.5:B.wd-.35)){const ok=B.kind==='no'?null:B.kind==='d'?'d':B.kind==='l'?'r':'l';if(Math.random()>skill)B.act('l');else if(ok)B.act(ok);cd=.3;}}tick();}return game.scene===F;}
const bout=(n)=>{care();goTo(D(),60);const before=state.vol,hp=state.lives;act();if(!wrestle(-1)){assert.equal(state.boutTry,1);assert.equal(state.vol,before);assert.equal(state.lives,hp);}let r=1;while(state.vol===before&&r<9){game.go(B,n);wrestle();r++;}assert(state.vol>before,'never won bout '+n);return r;};
const rounds=[];
{care();goTo(D(),60);act();assert.equal(game.scene,B);const N=B.act;B.act=noop;for(let i=0;i<9000&&B.over<9;i++)tick();B.act=N;assert.equal(B.loss,2);assert.equal(state.vol,9);assert.equal(state.boutTry,1);game.go(F);}
const win=n=>{let r=0;const from=state.vol;while(state.vol===from&&r<12){if(game.scene===F){care();goTo(D(),60);act();}else game.go(B,n);wrestle();r++;}assert(state.vol>from);rounds.push(r);};
win(0);assert.equal(saved.vol,10);lap('round1');care();goTo(D(),50);act();story();assert.equal(saved.vol,11);win(1);assert.equal(saved.vol,12);lap('round2');
goTo(D(),50);act();assert.equal(saved.vol,13);
while(state.vol===13){care();goTo(D(),40);act();const q=F.mini;run(q,()=>q.set(q.p+q.v*.25<q.zone()));}assert.equal(state.vent,7);assert.equal(saved.vol,14);lap('vents');
win(2);assert.equal(saved.vol,15);goTo(D(),50);act();story();assert.equal(saved.vol,16);assert.equal(state.plate,2);lap('semi');
// 6. Two fish.
care();goTo(D(),50);const gave=state.hgave,fed=state.hfed;act();{const q=F.mini;run(q,()=>q.f.forEach((f,i)=>{if((f.up?f.b:f.a)>.7&&!f.done)q.turn(i);}));}story();assert.equal(saved.vol,17);assert.equal(state.hgave,gave+1);assert.equal(state.hfed,fed+1);
goTo(D(),50);act();story();assert.equal(saved.vol,18);lap('night');
// 7. The final. Standing still loses; dodging wins; every loss makes him a little weaker.
const C=game.Champion;goTo(D(),60);act();assert.equal(game.scene,C);const full=C.emax;for(let i=0;C.over<3&&i<9000;i++)tick();assert.equal(state.vol,18);assert(state.boutTry>=1);const tries=state.boutTry;
{const hp=C.hp;}let champ=1;for(;state.vol===18&&champ<10;champ++){game.go(C);assert(C.emax<full||!tries);let cd=0;for(let i=0;C.over<3&&game.scene===C&&i<20000;i++){cd-=DT;const w=C.wave;if(C.stone>0&&cd<=0){C.strike();cd=.29;}else if(w&&!w.done&&w.u>.34&&C.y<=0&&C.duck<=0&&cd<=0){if(Math.random()<.92)w.k==='low'?C.jump():C.down();cd=.3;}[0,1,2].forEach(k=>{if(C.ch[k]>=1&&(k!==1||C.hp<65)&&C.sk[k])C.skill(k);});tick();}}
assert.equal(saved.vol,19);assert.equal(game.scene,game.Escape);lap('champion');
// 8. The run always ends, even for someone who keeps falling.
const E=game.Escape;const flee=skill=>{for(let i=0;game.scene===E&&i<20000;i++){const o=E.obs.find(o=>!o.off&&o.x>E.x-20&&o.x<E.x+(o.k==='beam'?90:120));if(o&&!o.seen){o.seen=1;o.go=Math.random()<skill;}if(o?.go)o.k==='beam'?E.duck<.2&&E.down():E.y<=0&&E.jump();tick();}assert.equal(game.scene,game.Farewell,'the run never ended');};
flee(.9);const caught=E.tries;assert.equal(saved.vol,20);const L=game.Farewell;lap('escape');
// The farewell cannot be skipped faster than it is written, and it uses the story file's words.
const script=fs.readFileSync(path.join(__dirname,'../../har-story.md'),'utf8');for(const [who,mn] of game.farewellLines)if(who&&who!=='♪')assert(script.includes(mn),'not in the story: '+mn);assert.equal(game.farewellLines.filter(q=>/Гуталт муур минь/.test(q[1])).length,1);
{L.next();assert.equal(L.i,0);const total=game.farewellLines.reduce((a,l)=>a+l[3],0),t0=clock;for(let i=0;i<9000&&!open();i++){L.next();tick();}assert(open());assert(clock-t0>=total);assert.equal(saved.gone,1);assert.equal(saved.vol,21);assert(game.harAway());click('get up');assert.equal(game.scene,F);}lap('farewell');
// 9. The morning after.
goTo(D(),50);act();story();assert.equal(saved.vol,22);heard=[];goTo(D(),60);fish=state.fish;act();story();assert.equal(saved.vol,23);assert.equal(state.fish,fish+25);assert(game.volDone());layer();lap('morning');
for(const k of ['coal','buns','egg','hop','spar'])for(let i=0;!done[k]&&i<8;i++)job(k);for(const k in game.fireJobs)assert(done[k],'never finished '+k);assert(!heard.includes('har'),'Har spoke after his farewell');
F.leave();assert.equal(saved.inFire,0);enterFire();assert.equal(game.scene,F);
// Every checkpoint can be reloaded, and nobody starts inside lava or a wall.
assert.equal(game.volStops.length,game.VOL_END+1);assert.equal(game.volHints.length,game.VOL_END+1);
for(let n=0;n<=game.VOL_END;n++){state.vol=n;state.vent=0;state.gone=n>20?1:0;game.go(F);layer();assert(!F.hits(F.p.x,F.p.y,10),'starts in a wall '+n);assert(n===1||!F.lava(F.p.x,F.p.y,4),'starts in lava '+n);tick();assert(D().length>=4);}
console.log(`Volcano Arena chapters 1-9 passed. Bot seconds without reading: ${JSON.stringify(at)}, total ${Math.round(clock)}. Burns on the river ${river}, heat faints ${faints}, jobs lost ${lost}, bout tries ${rounds}, final ${champ}, caught by lava ${caught}`);
