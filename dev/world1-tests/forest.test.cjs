// Run with node dev/world1-tests/forest.test.cjs. No browser save or account is used.
const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const state={step:9,fish:0,guuba:0,clock:10,day:1,food:75,warm:80,en:85,hp:90,cl:50},ui={layer:{children:[]},menu:{style:{}},goal:{},grove:{}};
let action,velocity={x:0,y:0},saved;
const element=()=>({children:[],style:{},classList:{add(){},remove(){}},setAttribute(){},append(...nodes){this.children.push(...nodes);}});
function layer(panel){
  if(ui.layer.children.length)ui.layer.children[0].isConnected=false;
  ui.layer.children=panel?[panel]:[];
  if(panel)panel.isConnected=true;
}
const game={
  scene:undefined,S:state,ST:{END:10},World:{},$:id=>ui[id],t:s=>s,Save:{now(){saved={...state};}},
  go(scene){layer();game.scene=scene;scene.enter?.();},move:()=>velocity,
  clamp:(v,l,h)=>Math.min(h,Math.max(l,v)),dist:(a,b,x,y)=>Math.hypot(a-x,b-y),
  setAct:(_,fn)=>action=fn,talk:(_,done)=>{layer();done?.();},hud(){},toast(){},syncLevel(){},
  morning(){state.day++;state.clock=7;},
  gain(o){for(const [k,n] of Object.entries(o))state[k]=Math.min(100,state[k]+n);},
  sheet:element,btn:(text,cls,click)=>({...element(),text,click}),el:()=>({...element(),getContext:()=>({})}),layer
};
vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../../world1/js/forest.js'),'utf8')+
  '\nObject.assign(this,{Forest,enterGrove,groveStops,upgradeGrove,camp});',game);
const {Forest,enterGrove,groveStops,upgradeGrove,camp}=game;
for(const [old,stage] of [0,1,2,5,6,7].entries()){
  const v=upgradeGrove({grove:old});
  assert.equal(v.grove,stage);assert.equal(v.groveReward,old===5);
  assert.equal(upgradeGrove(v).grove,stage);
}
enterGrove();assert.equal(game.scene,undefined);
state.step=10;enterGrove();
camp.room=()=>{};
const tick=(n=1)=>{for(let j=0;j<n;j++)Forest.update(1/60);};
const still=()=>{velocity={x:0,y:0};tick();};
for(let i=0;i<7;i++){
  assert.equal(state.grove,i);
  const [x,y]=groveStops[i];
  for(let frame=0;frame<1000;frame++){
    const dx=x-Forest.p.x,dy=y-Forest.p.y,d=Math.hypot(dx,dy);
    if(d<3)break;
    velocity={x:dx/d,y:dy/d};tick();
  }
  still();
  if(i===1){assert.equal(action,undefined);tick(75);}
  else{assert.equal(typeof action,'function');action();}
  const panel=ui.layer.children[0];
  if(i===0){panel.children[2].click();assert.equal(state.grove,0);panel.children[2].click();}
  if(i===2){
    const grid=panel.children[1].children;
    grid[11].click();grid[1].click();assert.equal(state.grove,2);grid[3].click();
  }
  if(i===3){
    velocity={x:1,y:0};tick(140);const before=Forest.p.x;tick(6);
    assert(Forest.p.x<before);
    tick(100);still();tick(126);velocity={x:1,y:0};tick(110);still();
  }
  if(i===4){
    Forest.block();assert.equal(Forest.duel.hits,0);
    for(const n of [102,92,79]){tick(n);assert(Forest.duel.ready);Forest.block();}
  }
  if(i===6)panel.children[2].click();
  assert.equal(saved.grove,i+1);
  if(i===1||i===4){
    const night=i===1?0:1;
    assert(camp.evening());assert.equal(state.groveNights,night);
    camp.sleep();assert.equal(state.groveNights,night);
    const [x,y]=camp.target();Forest.p={x,y};still();action();
    assert(saved.groveSupply);
    Forest.leave();assert.equal(saved.inForest,0);enterGrove();
    assert.equal(state.grove,i+1);assert.equal(camp.target()[0],925);
    Forest.p={x:925,y:650};still();action();
    const cabin=()=>ui.layer.children[0].children;
    assert(cabin()[3].disabled);
    cabin()[2].children[0].click();assert.equal(state.warm,100);
    cabin()[2].children[1].click();assert.equal(state.food,100);
    assert(!cabin()[3].disabled);cabin()[3].click();
    assert.equal(saved.groveNights,night+1);assert.equal(state.day,night+2);
    assert.equal(state.en,100);assert(!camp.evening());
  }
  if(i===5){
    assert(camp.twins());
    const [x,y]=camp.target();
    Forest.p={x:x-80,y};still();tick(80);assert(!state.sharedSeal);
    Forest.p={x:x-32,y};still();assert.equal(Forest.mirror().x,x+32);
    tick(80);assert(saved.sharedSeal);assert(!camp.twins());
  }
}
assert.equal(state.guuba,1);assert.equal(state.fish,25);
Forest.leave();enterGrove();tick();action();
assert.equal(game.scene,game.World);assert.equal(state.fish,25);
state.grove=6;enterGrove();Forest.story();ui.layer.children[0].children[1].click();
assert.equal(state.fish,25);assert.equal(state.grove,7);
console.log('Three days, two cabin stays, shared circle, seven sections, retries, saves and rewards passed');
