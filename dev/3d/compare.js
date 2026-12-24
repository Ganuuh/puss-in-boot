// Each view draws the original on the left of a pair and the 3D model on the right, at the same size and moment.
const G={t:1,dt:.016}; // main.js is not loaded here
const page=document.getElementById('show'),pc=page.getContext('2d');
page.className='cabinView'; // the models draw only on canvases they know
const EARLY={},BOOT={boot:1,gm:3},GEARED={boot:1,gm:3,guuba:1,camel:1,har:1,wins:2,owned:{fang:1,button:1}},KNIT={boot:1,gm:3,har:1,camel:1,owned:{needle:1,knit:1}};
const as=o=>{S=Object.assign({},FRESH,{owned:{},off:{}},o);};
const walk=t=>({act:'walk',m:t*9,t});
function pair(name,x,y,s,o,gap,label){
  text(pc,label||'',x+gap/2,y+34,20,'#231a3d',null);
  PAINTED.drawCat(pc,name,x,y,s,o);
  if(name==='har'&&!o.act)Models.drawHar(pc,x+gap,y,s,o);else if(name!=='hero'&&(!o.act||o.pose?.dance))Models.drawTall(pc,name,x+gap,y,s,o);else Models.drawQuad(pc,name,x+gap,y,s,o,o.act);
}
// Townsfolk and carts are asked for on first sight; everything else has a fixed name.
function one(id,draw,ask){if(!Models.ready[id]){ask?.();Models.want(id);}if(Forms.figures[id])draw();}
function two(n,x,y,s,o,gap,label,id){text(pc,label,x+gap/2,y+34,20,'#231a3d',null);PAINTED[n](pc,x,y,s,o);id=id||(n==='mouse'?n+(o.k||0):n);one(id,()=>Cast.parts[n](Forms.figures[id],pc,x+gap,y,s,o));}
function dog(st,x,y,s,t,gap){text(pc,'Bankhar, '+st,x+gap/2,y+34,20,'#231a3d',null);PAINTED.bankhar(pc,x,y,s,st,t);one('bankhar',()=>Cast.parts.bankhar(Forms.figures.bankhar,pc,x+gap,y,s,st,t));}
const COLS=['#e0567a','#4f7fd9','#5aa87a','#d9963c','#8b5fbf','#6b7fb0','#3f7a58','#ff8a2e'];
function folk(t,x,y,s){pc.save();pc.translate(x,y);pc.scale(s,s);PAINTED.person(pc,0,0,COLS[0],t,1);one('person'+COLS[0],()=>person(pc,160,0,COLS[0],t,1),()=>person(cx,-999,-999,COLS[0],t,1));pc.restore();}
const VIEWS={
  'Walking':t=>{as(EARLY);pair('hero',190,390,1.7,walk(t),380,'Early game');as(BOOT);pair('hero',940,390,1.7,walk(t),380,'Boot and mended scarf');as(KNIT);pair('hero',190,830,1.7,walk(t),380,'Needle sword and knitted vest');pair('har',940,830,1.7,walk(t),380,'Har');},
  'Idle':t=>{as(EARLY);pair('hero',190,390,1.7,{act:'sit',t},380,'Early game');as(GEARED);pair('hero',940,390,1.7,{act:'sit',t},380,'Fully equipped');as(BOOT);pair('hero',190,830,1.7,{act:'sleep',t},380,'Asleep');pair('har',940,830,1.7,{t},380,'Har');},
  'Close-up':t=>{as(BOOT);pair('hero',360,850,3.6,{act:'sit',t},720,'Hero');},
  'Har close-up':t=>{pair('har',360,850,3.6,{t},720,'Har');},
  'Actions':t=>{as(GEARED);['fight','duck','hit'].forEach((act,i)=>pair('hero',130+i*500,390,1.35,{act,t},240,act));pair('hero',190,830,1.5,{...walk(t),flip:1},380,'Facing left');pair('har',940,830,1.5,{pose:harDance(t),t},380,"Har's routine");},
  'Guuba and friends':t=>{pair('guuba',130,400,1.7,{pose:guubaDance(t),t},240,'Guuba, dancing');pair('guuba',650,400,1.5,walk(t),300,'Guuba, walking');pair('sarnai',1120,400,1.6,{t,pose:{mouth:'smile'}},240,'Sarnai');['kid1','kid2','kid3'].forEach((n,i)=>pair(n,110+i*380,840,1.5,{t,pose:{mouth:'open'}},180,'Kitten'));pair('dorj',1230,840,1.4,{t},180,'Dorj');},
  'Rent collectors':t=>{const p={pose:{mouth:'angry',brow:.5,lid:.3},t};['tough','thin','white'].forEach((n,i)=>pair(n,120+i*500,400,1.6,p,240,n));['gang1','gang2','gang3'].forEach((n,i)=>pair(n,130+i*500,850,1.6,p,240,n));},
  'Grandma and neighbours':t=>{two('gran',150,400,1.8,{t},260,'Grandma');two('gran',650,400,1.8,{t,plate:1,sad:t%6>3},260,'With dumplings');two('hood',1150,400,1.4,{t},220,'Hooded stranger');for(let k=0;k<3;k++)two('mouse',120+k*330,840,1.7,{t,k,hat:k===0,scarf:k===1,bz:k===2},150,'Mouse');folk(t,1120,840,1.2);},
  'Animals':t=>{two('camel',160,400,1.35,{t,m:t*8,amt:1,talk:1,mic:1},340,'Camel');two('horse',900,400,1.35,{t,m:t*6,amt:1},340,'Horse');two('snail',120,840,1.5,{t},210,'Snail');dog('sleep',560,840,1.3,t,210);dog('wake',1020,840,1.3,t,230);},
  'Townsfolk':t=>{COLS.forEach((c,i)=>{const x=110+(i%4)*370,y=i<4?390:830;pc.save();pc.translate(x,y);pc.scale(1.7,1.7);PAINTED.person(pc,0,0,c,t,1);pc.restore();one('person'+c,()=>{pc.save();pc.translate(x+180,y);pc.scale(1.7,1.7);person(pc,0,0,c,t,1);pc.restore();},()=>person(cx,-999,-999,c,t,1));});},
  'Toad Lord':t=>{const m=[['idle'],['wind','bill'],['hit','tongue'],['stun'],['lose'],['wind','hop',1]];m.forEach(([st,kind,rage],i)=>two('toad',210+(i%3)*500,i<3?400:840,.95,{t,st,kind,rage,talk:0},240,st+' '+(kind||''),rage?'toad1':'toad0'));},
  'Night heron':t=>{two('heron',330,860,2.1,{t,n:6},700,'Night heron');},
  'Crow, carts, boot':t=>{pc.save();text(pc,'Crow',210,440,20,'#231a3d',null);PAINTED.crow(pc,120,400,2.2,t);one('crow',()=>Cast.parts.crow(Forms.figures.crow,pc,330,400,2.2,t));PAINTED.firstBoot(pc,700,400,2,t);one('firstBoot',()=>Cast.parts.firstBoot(Forms.figures.firstBoot,pc,950,400,2,t));pc.restore();
    ['#d98a2a','#e2483d'].forEach((c,i)=>{const q={x:0,lane:-34,c,dir:1};for(const [f,x] of [[PAINTED.car,200],[car,560]]){pc.save();pc.translate(x+i*720,800);pc.scale(1.7,1.7);if(f===car)one('car'+c,()=>f(pc,q),()=>f(cx,q));else f(pc,q);pc.restore();}});},
  'Washing':t=>{as(BOOT);const q=t%WASH;PAINTED.drawWash(pc,360,850,3.2,q);Models.drawWashing(pc,1080,850,3.2,q);},
  'Buildings':()=>{
    cx.setTransform(3,0,0,3,0,0);const b=BLD.find(b=>b.id==='stall');
    stall=stall||snowOn(sprite(b.w+48,b.h+48,g=>{g.translate(24,24);PAINT.stall(g,b.w,b.h,b);}),9,b.x%7);
    pc.drawImage(stall,60,10,560,466);pc.drawImage(Places.shop(b),800,10,560,466);
    pc.drawImage(Places.painted.cabin(),110,480,430,400);pc.drawImage(Places.cabin(),850,480,430,400);
  }
};
const lots=(...list)=>()=>{let x=20,y=430;for(const i of list){const b=BLD[i],s=Math.min(1.35,400/(b.h+48)),w=(b.w+48)*s;if(x+w*2>1500){x=20;y=880;}const put=(img,X)=>img&&pc.drawImage(img,X,y-(b.h+28)*s,w,(b.h+48)*s);
  cx.setTransform(1,0,0,1,0,0);oldHouse=oldHouse||{};if(!oldHouse[i]){const keep=b.img;b.img=null;oldHouse[i]=World.house(b);b.img=keep;}put(oldHouse[i],x);World.house(b);put(Town.solid.get(b),x+w*.95);x+=w*2+10;}};
let oldHouse;
VIEWS['Boots and clogs']=lots(3,20,0,14);VIEWS['Sneakers and boxes']=lots(19,29,42);VIEWS['More houses']=lots(28,15,32);VIEWS['Heel and shoe pile']=lots(10,7);VIEWS['Stalls']=lots(16,17,21,23,25,26);
VIEWS['Cottages']=()=>{cx.setTransform(3,0,0,3,0,0);for(const i of [1,2]){const y=i*440-430;pc.drawImage(Places.painted.cabin(i),200,y,470,440);pc.drawImage(Places.cabin(i),800,y,470,440);}};
let stall,view='Walking',held=null;
function draw(t){
  G.t=t;pc.setTransform(1,0,0,1,0,0);pc.fillStyle='#dfe5fb';pc.fillRect(0,0,page.width,page.height);
  VIEWS[view](t);
}
window.showAt=(name,t)=>{view=name;held=t;draw(t-.6);draw(t);return Object.keys(Models.ready).length;}; // freeze one moment for a screenshot
for(const name in VIEWS){
  const b=document.createElement('button');b.textContent=name;b.setAttribute('aria-pressed',String(name===view));
  b.onclick=()=>{view=name;held=null;for(const o of b.parentNode.children)o.setAttribute('aria-pressed',String(o===b));};
  document.getElementById('views').append(b);
}
let before=performance.now(),clock=1;
(function loop(now){requestAnimationFrame(loop);const dt=Math.min(.05,Math.max(0,(now-before)/1000||0));before=now;if(held!=null||!heroReady)return;G.dt=dt;draw(clock+=dt);})(before);
window.shootAt=async(name,t)=>{const h=document.querySelector('header');h.hidden=true;h.style.display='none';page.style.maxHeight='100vh';showAt(name,t);for(let i=0;i<60;i++){await new Promise(r=>setTimeout(r,250));if(!Models.jobs.length&&i>3)break;showAt(name,t);}return showAt(name,t);};
// Sprites that spr() hands out: the painter's version and the solid one.
{
const trees=t=>{for(let k=0;k<6;k++)for(const n of [0,1]){const X=(k%3)*500+n*0,Y=k<3?10:450;if(n)continue;const v=k%2;const old=window['oldTree'+k]=window['oldTree'+k]||snowOn(sprite(TREEW,TREEH,g=>paintTree(g,k,v)),17,8+TREEW);World.tree([v,0,k,1]);pc.drawImage(old,X+20,Y,350*.62*1.1,420);const q=Props.ready['tree'+k+v];if(q)pc.drawImage(q,X+255,Y,350*.62*1.1,420);}};
VIEWS['Trees']=trees;
const list=[['lamp',c=>lampPost(c,60,215,1)],['fount',c=>fountain(c,100,190,1)],['slip',c=>slipper(c,115,140,1)],['chest0',c=>{c.translate(60,110);chest(c,0);}],['chest1',c=>{c.translate(60,110);chest(c,1);}],['bus',c=>busStop(c,40,150)],['barrel',c=>barrel(c,70,150,1)],['wash',c=>washLine(c,[10,110,200,110],1)]];
VIEWS['Street props']=t=>{list.forEach(([k,f],i)=>{const X=(i%4)*375,Y=i<4?20:460;for(const q of [0,1]){pc.save();pc.beginPath();pc.rect(X+q*187,Y,187,430);pc.clip();pc.translate(X+q*187,Y+80);pc.scale(.86,.86);const s=spr;if(!q)spr=Props.painted;try{f(pc);}finally{spr=s;}pc.restore();}});};
VIEWS['Bushes and loot']=t=>{for(let k=0;k<5;k++)for(let n=0;n<4;n++){const w=k===1?104:k===0?72:90,X=n*375,Y=k*175;pc.drawImage(Props.painted('deco'+k+n,w,68,g=>paintDeco(g,k,n)),X,Y,w*1.75,68*2);pc.drawImage(spr('deco'+k+n,w,68,g=>paintDeco(g,k,n)),X+180,Y,w*1.75,68*2);}};
VIEWS['Furniture']=t=>{Object.keys(Room.items).forEach((id,i)=>{const X=(i%3)*500,Y=[250,560,870][i/3|0],k=id==='lamp'?.55:1;for(const q of [0,1]){pc.save();pc.translate(X+125+q*245,Y-(id==='disco'?110:0));pc.scale(k,k);(q?drawItem:Room.painted)(pc,id,t);pc.restore();}});};
for(const n of ['Trees','Street props','Bushes and loot','Furniture']){const b=document.createElement('button');b.textContent=n;b.onclick=()=>{view=n;held=null;for(const o of b.parentNode.children)o.setAttribute('aria-pressed',String(o===b));};document.getElementById('views').append(b);}}
