// ---------- helpers ----------
const $=id=>document.getElementById(id), clamp=(v,a,b)=>v<a?a:v>b?b:v, rnd=(a,b)=>a+Math.random()*(b-a), pick=a=>a[Math.random()*a.length|0], dist=(a,b,c,d)=>Math.hypot(a-c,b-d);
let LANG='mn'; const t=(mn,en)=>LANG==='mn'?mn:en;
const cv=$('cv'), cx=cv.getContext('2d'); let W=0,H=0,DPR=1;
function resize(){ W=innerWidth; H=innerHeight; DPR=Math.min(window.devicePixelRatio||1,2.5); cv.width=W*DPR; cv.height=H*DPR; }
addEventListener('resize',resize); resize();
function el(tag,cls,text){ const e=document.createElement(tag); if(cls)e.className=cls; if(text!=null)e.textContent=text; return e; }
function btn(text,cls,fn){ const b=el('button','btn '+(cls||''),text); b.onclick=()=>{ Snd.unlock(); Snd.tap(); fn(b); }; return b; }
function toast(m){ const x=$('toast'); x.textContent=m; x.className='on'; clearTimeout(toast.h); toast.h=setTimeout(()=>x.className='',1900); }
function layer(...n){ $('layer').replaceChildren(...n); }
function sheet(title,close){ const s=el('div','sheet'); if(title){ const h=el('h2','',title); if(close){ const x=el('button','x','✕'); x.setAttribute('aria-label',t('Хаах','Close')); x.onclick=()=>{Snd.tap(); close();}; h.append(x);} s.append(h);} return s; }
function catPic(name,size,opt={}){ const c=el('canvas'); c.width=c.height=size*2; c.style.width=c.style.height=size+'px'; const g=c.getContext('2d'); g.scale(2,2); const s=size/(opt.zoom||210); drawCat(g,name,size/2,size*(opt.y||.97),s,Object.assign({noShadow:true},opt)); return c; }
function rr(c,x,y,w,h,r,fill,lw=4){ c.beginPath(); c.roundRect(x,y,w,h,r); if(fill){c.fillStyle=fill;c.fill();} if(lw){c.strokeStyle=OUT;c.lineWidth=lw;c.stroke();} }
function text(c,s,x,y,size,col='#fff',stroke=OUT,align='center'){ c.font=`900 ${size}px ui-rounded,"SF Pro Rounded",system-ui,sans-serif`; c.textAlign=align; c.textBaseline='middle'; c.lineJoin='round'; if(stroke){c.strokeStyle=stroke;c.lineWidth=size*.24;c.strokeText(s,x,y);} c.fillStyle=col; c.fillText(s,x,y); }
// ---------- sound: everything is synthesised ----------
const Snd={ctx:null,out:null,rec:null,
  unlock(){ if(!this.ctx){ const A=window.AudioContext||window.webkitAudioContext; if(!A)return; this.ctx=new A(); this.out=this.ctx.createGain(); this.out.gain.value=.5; this.out.connect(this.ctx.destination); const n=this.ctx.createBuffer(1,this.ctx.sampleRate*.4,this.ctx.sampleRate),d=n.getChannelData(0); for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1; this.noise=n; } if(this.ctx.state!=='running') this.ctx.resume().catch(()=>{}); },
  on(){ return this.ctx&&this.ctx.state==='running'; },
  tone(f,d=.12,type='square',v=.15,at=0,slide=0){ if(!this.on())return; const c=this.ctx,s=c.currentTime+at,o=c.createOscillator(),g=c.createGain(); o.type=type; o.frequency.setValueAtTime(f,s); if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(30,f+slide),s+d); g.gain.setValueAtTime(v,s); g.gain.exponentialRampToValueAtTime(.001,s+d); o.connect(g).connect(this.out); o.start(s); o.stop(s+d+.02); },
  hit(d=.08,v=.3,at=0,hp=1500){ if(!this.on())return; const c=this.ctx,s=c.currentTime+at,n=c.createBufferSource(),g=c.createGain(),f=c.createBiquadFilter(); n.buffer=this.noise; f.type='highpass'; f.frequency.value=hp; g.gain.setValueAtTime(v,s); g.gain.exponentialRampToValueAtTime(.001,s+d); n.connect(f).connect(g).connect(this.out); n.start(s); n.stop(s+d); },
  tap(){this.tone(520,.05,'triangle',.18)}, good(){[523,659,784].forEach((f,i)=>this.tone(f,.13,'triangle',.2,i*.08))}, bad(){this.tone(220,.25,'sawtooth',.12,0,-120)}, win(){[523,659,784,1047,784,1047].forEach((f,i)=>this.tone(f,.16,'square',.11,i*.1))},
  meow(p=1){this.tone(620*p,.28,'sawtooth',.07,0,-190*p);this.tone(900*p,.12,'triangle',.08,0,-80)}, clap(at=0){this.hit(.07,.5,at,900);this.hit(.05,.3,at+.012,1800)}
};
// Looping beat. swing=true gives the bouncy half-time groove used by both dances.
const Beat={on:false,start(bpm){ this.on=true; this.b=60/bpm; this.n=0; this.t0=Snd.on()?Snd.ctx.currentTime+.08:0; this.audio=Snd.on(); this.p0=performance.now(); },
  time(){ return this.audio?Snd.ctx.currentTime-this.t0:(performance.now()-this.p0)/1000; }, stop(){this.on=false},
  update(){ if(!this.on||!this.audio)return; const h=this.b/2; while(this.n*h<this.time()+.18){ const at=Math.max(0,this.n*h-this.time()),i=this.n%16; if([0,3,6,8,11,14].includes(i))Snd.tone(125,.16,'sine',.55,at,-80); if(i===4||i===12)Snd.clap(at); Snd.hit(.03,i%2?.05:.1,at,7000);
    const bass=[55,0,0,65.4,0,0,73.4,0,55,0,0,49,0,0,65.4,0][i]; if(bass)Snd.tone(bass*2,.2,'triangle',.28,at); const m=[440,0,523,0,0,440,0,392,440,0,587,0,523,0,440,0][i]; if(m&&(this.n>>4)%2)Snd.tone(m,.1,'square',.05,at); this.n++; } }
};
// ---------- save ----------
const FRESH={v:2,fish:0,hp:85,food:42,en:70,cl:55,warm:85,rep:0,mb:0,mr:0,mc:0,nest:0,nights:0,seen:1,kids:0,krun:0,kidst:0,tasks:null,tday:0,got:0,gday:0,fday:0,sus:0,caught:0,day:1,clock:17.6,step:0,har:0,guuba:0,wins:0,oroo:0,intro:0,hunt:0,clue:0,crow:0,bait:0,power:0,claw:1,decor:{box:1},owned:{},home:0,px:560,py:690,at:0};
let S=Object.assign({},FRESH), HOST=null, ready=false;
const Save={uid:'local',key(){return 'gm_save_'+this.uid},
  local(){ try{return JSON.parse(localStorage.getItem(this.key()))}catch(e){return null} },
  use(v){ v=upSave(v); if(v&&v.v) S=Object.assign({},FRESH,v,{decor:Object.assign({box:1},v.decor)}); },
  score(v){ v=upSave(v); return v?v.step*100+v.wins*10+v.har+v.guuba+(v.rep||0)*.01:-1 },
  now(remote){ S.at=Date.now(); try{localStorage.setItem(this.key(),JSON.stringify(S))}catch(e){} if(remote&&HOST){ clearTimeout(this.h); this.h=setTimeout(()=>{ Usion.storage.set('save',S).catch(()=>{ this.retry=1; }); },400); } },
  async load(){ const a=this.local(); let b=null; try{ b=await Promise.race([Usion.storage.get('save'),new Promise(r=>setTimeout(r,4000,null))]); }catch(e){} 
    const sa=this.score(a),sb=this.score(b); this.use(sa>sb||(sa===sb&&a&&b&&a.at>b.at)?a:(b||a)); }
};
const level=()=>1+S.har+S.guuba+S.wins;
let lastSent=0;
async function syncLevel(){ const n=level(); if(!HOST||n<=lastSent)return; try{ const r=await Usion.leaderboard.submit(n); if(r&&r.success)lastSent=n; }catch(e){} }
function gain(o){ for(const k in o){ if(k==='fish')S.fish=Math.max(0,S.fish+o[k]); else S[k]=clamp(S[k]+o[k],0,100); } hud(); Save.now(); }
// ---------- hud ----------
const BARS=[['hp','❤️','#ff5b5b','Эрүүл','Health'],['food','🍖','#ff9d3c','Хоол','Food'],['en','⚡','#ffc93c','Эрч','Energy'],['warm','🔥','#ff6b4a','Дулаан','Warmth'],['cl','💧','#4db8ff','Цэвэр','Clean']];
function buildHud(){ $('bars').replaceChildren(...BARS.map(b=>{ const d=el('div','bar'); d.id='b_'+b[0]; d.setAttribute('aria-label',t(b[3],b[4])); const i=el('i'); i.style.background=b[2]; d.append(i,el('b')); return d; })); hud(); }
function hud(){ BARS.forEach(b=>{ const d=$('b_'+b[0]); if(!d)return; const v=Math.round(S[b[0]]); d.firstChild.style.transform=`scaleX(${v/100})`; d.lastChild.textContent=b[1]+' '+v; d.classList.toggle('low',v<20); }); $('fish').textContent='🐟 '+S.fish; sideHud(); }
// ---------- input: floating joystick on the canvas ----------
const Joy={x:0,y:0,id:null,ox:0,oy:0,px:0,py:0,used:false}, keys={};
let onTap=null;
cv.addEventListener('pointerdown',e=>{ Snd.unlock(); if(onTap&&onTap(e.clientX,e.clientY))return; if(Joy.id===null){Joy.id=e.pointerId;Joy.ox=Joy.px=e.clientX;Joy.oy=Joy.py=e.clientY;} });
addEventListener('pointermove',e=>{ if(e.pointerId!==Joy.id)return; Joy.px=e.clientX;Joy.py=e.clientY; let dx=Joy.px-Joy.ox,dy=Joy.py-Joy.oy,d=Math.hypot(dx,dy); if(d>52){Joy.ox=Joy.px-dx/d*52;Joy.oy=Joy.py-dy/d*52;} const m=Math.min(1,d/40); Joy.x=d>6?dx/d*m:0;Joy.y=d>6?dy/d*m:0; if(m>.5)Joy.used=true; });
const joyEnd=e=>{ if(e.pointerId===Joy.id){Joy.id=null;Joy.x=Joy.y=0;} }; addEventListener('pointerup',joyEnd); addEventListener('pointercancel',joyEnd);
document.addEventListener('touchmove',e=>{ if(e.target===cv)e.preventDefault(); },{passive:false});
addEventListener('keydown',e=>{ keys[e.key.toLowerCase()]=1; if(e.key===' '&&!$('act').hidden&&document.activeElement===document.body){e.preventDefault();$('act').click();} }); addEventListener('keyup',e=>keys[e.key.toLowerCase()]=0);
function move(){ let x=Joy.x,y=Joy.y; if(keys.a||keys.arrowleft)x=-1; if(keys.d||keys.arrowright)x=1; if(keys.w||keys.arrowup)y=-1; if(keys.s||keys.arrowdown)y=1; const d=Math.hypot(x,y); return d>1?{x:x/d,y:y/d}:{x,y}; }
function drawJoy(){ const show=Joy.id!==null, x=show?Joy.ox:78,y=show?Joy.oy:H-104; if(!show&&Joy.used)return; cx.globalAlpha=show?.55:.4; cx.beginPath();cx.arc(x,y,48,0,7);cx.fillStyle='#17122b88';cx.fill();cx.strokeStyle='#fff';cx.lineWidth=3;cx.stroke(); cx.beginPath();cx.arc(x+Joy.x*40,y+Joy.y*40,22,0,7);cx.fillStyle='#fff';cx.fill();cx.globalAlpha=1; }
const act=$('act'); let actFn=null; act.onclick=()=>{ Snd.unlock(); if(actFn)actFn(); };
function setAct(label,fn){ actFn=fn; if(!label){act.hidden=true;return;} act.hidden=false; if(act.textContent!==label)act.textContent=label; }
// ---------- dialogue ----------
const MOOD={sad:'sad',smirk:'smug',flat:'smug',angry:'angry',open:'happy',smile:'happy',grin:'happy'};
function facePic(mood,size=118){ if(!heroReady)return el('span'); const f=heroFace(mood,size,isBoss()); f.classList.add('face'); return f; }
const FACES={}; // portraits of characters who are not cats
function talk(lines,done){ let i=0; const show=()=>{ const [who,mn,en,pose]=lines[i], nm={hero:t('Чи','You'),har:t('Далжгар Хар','Daljgar Har'),guuba:t('С.Гууба','S.Guuba'),tough:t('Саарал','Saaral'),gang1:t('Бүдүүн Саарал','Fat Saaral'),gang2:t('Сиам дарга','Boss Siam'),gang3:t('Цагаан ноён','White Lord'),gang4:t('Захын Бор','Market Bor'),gang5:t('Вагоны дарга','Train Boss'),kidg:t('Зулзага','Kitten'),sarnai:t('Сарнай','Sarnai'),dorj:t('Дуучин Дорж','Dorj the Singer'),crow:t('Хэрээ','Crow')}[who];
    const s=sheet(), d=el('div','talk'), p=el('p'); p.append(el('strong','',nm),t(mn,en)); d.append(who==='hero'&&heroReady?facePic(MOOD[(pose||{}).mouth]||'happy'):FACES[who]?FACES[who](118):heroReady?crewFace(who,118,pose||{mouth:'smile'}):catPic(who,118,{pose:pose||{mouth:'smile'},zoom:200}),p); if(heroReady)d.firstChild.classList.add('face'); s.append(d,btn(i<lines.length-1?t('Цааш','Next'):t('За','OK'),'',()=>{ if(++i<lines.length)show(); else {layer(); done&&done();} })); layer(s); who==='crow'?(Snd.tone(420,.16,'sawtooth',.12,0,-160),Snd.tone(400,.2,'sawtooth',.12,.2,-180)):Snd.meow(who==='guuba'?1.5:who==='har'?.8:1); }; show(); }
let scene=null; function go(s,...a){ if(scene&&scene.exit)scene.exit(); layer(); setAct(null); onTap=null; Joy.id=null;Joy.x=Joy.y=0; scene=s; $('hud').style.display=s.hud===false?'none':''; $('menu').style.display=s===World||s===Home?'':'none'; sideHud(); s.enter&&s.enter(...a); }
