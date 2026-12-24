// Two journeys on the Frozen Sea: Slide, a race downhill on lost things, and Dive, a swim under the ice from air hole to air hole.
const runExit=()=>{const b=btn('✕','alt runExit',()=>go(Sea));b.setAttribute('aria-label',t('Гарах','Leave'));layer(b);};

const SLIDE_LEN=16500,SLIDE_W=185;
const slideMid=s=>Math.sin(s/620)*130+Math.sin(s/1730)*90;
const Slide={hud:false,
  enter(){
    this.me={n:'hero',x:0,s:0,v:0,vx:0,air:0,hit:0,boost:0};this.go_=-3.2;this.got=0;this.place=0;this.fx=[];this.said=0;this.end=0;
    this.foe=[{n:'har',x:-130,s:0,v:0,k:322,to:-130},{n:'guuba',x:-62,s:0,v:0,k:315,to:-62},{n:'seal',x:120,s:0,v:0,k:327,to:120}].filter(f=>(f.n!=='guuba'||S.guuba)&&(f.n!=='har'||!S.gone));
    this.items=[];let s=1000,side=0;
    while(s<SLIDE_LEN-700){
      const r=Math.random(),x=(Math.random()*2-1)*140;side=Math.random()<.5?-1:1;
      if(r<.3){const gap=(Math.random()*3|0)-1;for(const k of [-1,0,1])if(k!==gap)this.items.push({k:Math.random()<.6?'cube':'snowman',x:k*115,s});}
      else if(r<.5)this.items.push({k:'bird',x:side*170,s,d:-side,a:Math.random()*3});
      else if(r<.66){this.items.push({k:'ramp',x,s});for(let i=0;i<3;i++)this.items.push({k:'bead',x,s:s+150+i*50,up:1});}
      else if(r<.82){this.items.push({k:'boost',x,s});this.items.push({k:'cube',x:x>0?x-125:x+125,s:s+30});}
      else for(let i=0;i<4;i++)this.items.push({k:'bead',x:x*.7+Math.sin(i)*30,s:s+i*55});
      s+=230+Math.random()*90;
    }
    runExit();
  },
  pop(m){this.fx.push({m,t:0});},
  update(dt){
    for(const f of this.fx)f.t+=dt;this.fx=this.fx.filter(f=>f.t<1.2);const m=this.me;
    if(this.go_<0){const a=Math.ceil(-this.go_);this.go_+=dt;if(Math.ceil(-this.go_)!==a&&a<4)Snd.tone(this.go_>=0?880:440,.2,'square',.09);if(this.go_<0)return;}
    if(this.end){this.end+=dt;m.s+=Math.max(0,260-this.end*150)*dt;for(const f of this.foe)f.s+=f.v*dt*Math.max(0,1-this.end*.4);if(this.end>1.5&&this.end<9){this.end=9;this.result();}return;}
    const q=move(),want=(q.y<-.4?215:q.y>.4?365:332)+(m.boost>0?170:0);m.boost-=dt;m.hit=Math.max(0,m.hit-dt);m.air=Math.max(0,m.air-dt);
    if(m.hit<=0)m.v+=clamp(want-m.v,-240*dt,190*dt);m.vx+=((m.hit>0?0:q.x*285)-m.vx)*(1-Math.exp(-dt*3.4));m.x+=m.vx*dt;m.s+=m.v*dt;
    if(Math.abs(m.x)>SLIDE_W-18){m.x=Math.sign(m.x)*(SLIDE_W-18);if(Math.abs(m.vx)>110){Snd.hit(.08,.15,0,500);m.v*=.93;}m.vx*=-.45;}
    if(!(this.scr>G.t)){this.scr=G.t+.24;Snd.hit(.1,.02,0,3600);}
    for(const o of this.items){
      if(o.k==='bird')o.x=Math.sin(G.t*.9+o.a)*150;if(o.off||Math.abs(o.s-m.s)>34||Math.abs(o.x-m.x)>(o.k==='ramp'||o.k==='boost'?46:o.k==='bead'?38:40))continue;
      if(o.k==='bead'){if(o.up&&m.air<=0)continue;o.off=1;this.got++;Snd.tone(1000+this.got%6*90,.08,'triangle',.12);continue;}
      if(o.k==='ramp'){if(m.air>0)continue;o.off=1;m.air=1.05;m.v+=50;Snd.tone(420,.4,'sine',.14,0,420);this.pop(t('ҮСЭРЛЭЭ!','JUMP!'));continue;}
      if(o.k==='boost'){o.off=1;m.boost=1.3;Snd.tone(300,.4,'triangle',.14,0,700);this.pop('💨');continue;}
      if(m.air>0)continue;o.off=1;m.hit=.55;m.v=130;m.boost=0;Snd.hit(.2,.35,0,300);this.pop(o.k==='bird'?t('Квак!','Honk!'):'💥');
    }
    for(const f of this.foe){
      f.v+=clamp(f.k+clamp((m.s-f.s)*.12,-62,78)+Math.sin(G.t*.8+f.k)*14-f.v,-200*dt,170*dt);f.s+=f.v*dt;
      const o=this.items.find(o=>!['bead','boost','ramp'].includes(o.k)&&o.s>f.s&&o.s<f.s+190&&Math.abs(o.x-f.x)<62);if(o)f.to=clamp(o.x+(o.x>0?-100:100),-150,150);else if(Math.random()<dt*.3)f.to=(Math.random()*2-1)*140;
      f.x+=clamp(f.to-f.x,-150*dt,150*dt);if(f.s>SLIDE_LEN&&!f.done){f.done=1;this.place++;}
    }
    const L=[['Хар унтаж байна. Гэхдээ тэргүүлж байна.','Har is asleep. And in the lead.'],['Гууба: «Малгай надад захирагдахгүй байна!»','Guuba: “The hat is not listening to me!”'],['Хав: «Гэдэс бол байгалийн чарга!»','Seal: “A belly is nature’s sled!”'],['Хар эргэж хэвтлээ. Илүү хурдан болов.','Har rolled over. Now he is faster.']];
    if(this.said<4&&m.s>SLIDE_LEN*(.16+this.said*.2)){if(!S.gone||this.said%3)this.line=[t(...L[this.said]),3.4];this.said++;}if(this.line&&(this.line[1]-=dt)<=0)this.line=null;
    if(m.s>=SLIDE_LEN){this.end=.01;this.place=Math.min(3,this.place);Snd.win();}
  },
  result(){
    const n=this.place,first=S.sea===14,pay=[7,5,4,3][n]+Math.min(3,this.got/10|0);S.pearl+=pay;if(first){S.sea=15;Save.now(1);}
    const s=sheet(['🥇','🥈','🥉','🏅'][n]+' '+t(`${n+1}-р байр!`,`Place ${n+1}!`));s.append(el('p','lead',(n&&S.gone?t('Хав: «Дахиад нэг?»','Seal: “One more?”'):n?t('Хар барианы шугам дээр сэрээд: «Аль хэдийн үү?»','Har woke up on the finish line: “Already?”'):t('Хайруулын таваг ялалт байгууллаа!','The frying pan wins!'))+`\n\n⚪ ${this.got} · +${pay} 🫧`),btn(t('Завь руу','To the boat'),'go',()=>{go(Sea);if(first)Sea.deepEnter();}),btn(t('Дахин гулгах','Slide again'),'alt',()=>go(Slide)));layer(s);Save.now(1);
  },
  draw(){
    const c=cx,T=G.t,z=Math.min(W/430,H/720),m=this.me,Y0=H*.3,cam=slideMid(m.s)+m.x*.45,X=(s,x)=>W/2+(slideMid(s)+x-cam)*z,Y=s=>Y0+(s-m.s)*z,s0=m.s-Y0/z-60,s1=m.s+(H-Y0)/z+130;
    c.fillStyle='#dcebf8';c.fillRect(0,0,W,H);
    for(let i=Math.floor(s0/90);i<s1/90;i++)for(const q of [-1,1]){const x=q*(250+(i*73%5)*46);c.save();c.globalAlpha=.8;if(i%3===0)Floats.draw(c,i%2?'spike':'berg',X(i*90,x),Y(i*90),z*.8);else disc(c,X(i*90,x),Y(i*90),26*z,8*z,'#c6dcee',0);c.restore();}
    const side=(q,w)=>{c.beginPath();for(let s=s0;s<=s1;s+=40)c.lineTo(X(s,-w),Y(s));for(let s=s1;s>=s0;s-=40)c.lineTo(X(s,w),Y(s));c.closePath();c.fillStyle=q;c.fill();};
    side('#7fb0ce',SLIDE_W+22);side('#f7fcff',SLIDE_W+14);side('#a6daf0',SLIDE_W-4);side('#bfe6f6',SLIDE_W-40);side('#d3f0fa',46);
    c.lineCap='round';for(let i=Math.floor(s0/70);i<s1/70;i++){const x=((i*97)%300)-150;c.strokeStyle='#ffffffaa';c.lineWidth=3*z;c.beginPath();c.moveTo(X(i*70,x),Y(i*70));c.lineTo(X(i*70+30,x),Y(i*70+30));c.stroke();}
    for(const [s,l] of [[20,t('ЭХЛЭЛ','START')],[SLIDE_LEN,t('БАРИА','FINISH')]])if(s>s0&&s<s1){for(let i=0;i<14;i++)for(let k=0;k<2;k++){c.fillStyle=(i+k)%2?'#17122b':'#ffffff';c.fillRect(X(s,-SLIDE_W)+i*SLIDE_W*2*z/14,Y(s)+k*13*z,SLIDE_W*2*z/14+1,13*z);}text(c,l,X(s,0),Y(s)-22*z,26*z,'#ffc93c');}
    const L=[],put=(s,f)=>L.push([s,f]);
    for(const o of this.items){
      if(o.s<s0||o.s>s1||o.off&&o.k!=='cube'&&o.k!=='snowman')continue;const x=X(o.s,o.x),y=Y(o.s);
      if(o.k==='boost'){for(let i=0;i<3;i++)blob(c,`M${x-30*z} ${y+(i*17-20)*z} L${x} ${y+(i*17-4)*z} L${x+30*z} ${y+(i*17-20)*z} L${x} ${y+(i*17+8)*z}Z`,(T*6|0)%3===i?'#fff6c8':'#5fd6ff',3);}
      else if(o.k==='ramp')put(o.s-20,()=>{blob(c,`M${x-44*z} ${y-20*z} L${x+44*z} ${y-20*z} L${x+36*z} ${y+20*z} L${x-36*z} ${y+20*z}Z`,'#c98a4a',5);for(const k of [-9,6])line(c,[[x-38*z,y+k*z],[x+38*z,y+k*z]],-3,'#8a5232');text(c,'⤓',x,y,24*z);});
      else if(o.k==='bead')put(o.s,()=>{const h=o.up?46:14;disc(c,x,y,9*z,4*z,'#2f6f9e44',0);disc(c,x,y-h*z,9*z,9*z,'#fff2fb',3);});
      else if(o.k==='bird')put(o.s,()=>penguin(c,x,y+14*z,.6*z,{t:T,k:1,m:T*11}));
      else put(o.s,()=>{c.save();if(o.off)c.globalAlpha=.4;Floats.draw(c,o.k,x,y+16*z,z);c.restore();});
    }
    const rider=f=>{
      const h=f.air>0?Math.sin(f.air/1.05*3.14)*74:0,x=X(f.s,f.x),y=Y(f.s)+16*z,me=f.n==='hero',lean=clamp((f.vx??(f.to-f.x))/300,-1,1)*.22,spin=f.hit>0?f.hit/.55*6.28:0;
      disc(c,x,y,36*z,11*z,'#2f6f9e55',0);if(f.v>200&&!h)for(let i=0;i<4;i++)disc(c,x+Math.sin(T*31+i*2)*24*z,y-(16+i*13)*z,3*z,3*z,'#ffffffcc',0);
      c.save();c.translate(x,y-h*z);c.rotate(lean+spin);c.scale(z,z);
      if(f.n==='seal'){c.rotate(-.15);seal(c,0,6,.6,{t:T,talk:1});}
      else if(f.n==='har'){blob(c,'M-40 -2 Q0 -18 40 -2 Q0 16 -40 -2Z','#8a5232',5);drawCat(c,'har',0,0,.42,{t:T,act:'sleep',noShadow:true,pose:{mouth:'smile',lid:1}});text(c,'z',30+Math.sin(T*2)*4,-74-T*16%18,18);}
      else if(me){disc(c,0,-2,38,13,'#3f4d60',5);disc(c,0,-4,30,9,'#5b6b80',0);line(c,[[34,-4],[66,-14]],8,'#3f4d60');drawCat(c,'hero',0,-4,.52,{t:T,act:'sit',noShadow:true,pose:{mouth:f.hit>0?'sad':h?'open':'smile'}});}
      else{blob(c,'M-46 -4 Q0 18 46 -4 Q0 -18 -46 -4Z','#5b3350',5);drawCat(c,'guuba',0,-4,.4,{t:T,noShadow:true,pose:{mouth:'open'}});blob(c,'M-30 -4 L-27 -24 L27 -24 L30 -4 Q0 10 -30 -4Z','#5b3350',5);blob(c,'M-29 -14 L29 -14 L28 -21 L-28 -21Z','#d8524a',0);}
      c.restore();
    };
    for(const f of [m,...this.foe])if(f.s>s0-40&&f.s<s1+40)put(f.s,()=>rider(f));L.sort((a,b)=>a[0]-b[0]).forEach(q=>q[1]());
    for(let i=0;i<34;i++)disc(c,(i*131+T*20)%W,((i*89-T*(m.v*.9+60))%H+H)%H,1.5+i%3,1.5+i%3,'#ffffff',0);
    // How far everyone has come.
    const x0=22,yA=80,yB=H-150;rr(c,x0-5,yA,10,yB-yA,5,'#17122b88',0);for(const f of [...this.foe,m])disc(c,x0,yA+(yB-yA)*clamp(f.s/SLIDE_LEN,0,1),f===m?10:8,f===m?10:8,{hero:'#ff9d3c',har:'#3d3566',guuba:'#e8e4ee',seal:'#8195aa'}[f.n],3);
    const pl=1+this.foe.filter(f=>f.s>m.s).length;text(c,`${this.end?this.place+1:pl}/${this.foe.length+1}`,W/2,34,30,'#ffc93c');text(c,'⚪ '+this.got,W/2,62,16);
    if(this.go_<0)text(c,this.go_<-3?'🦊':String(Math.ceil(-this.go_)),W/2,H*.5,90,'#ffc93c');else if(this.go_>=0&&m.s<220)text(c,t('ГУЛГА!','SLIDE!'),W/2,H*.5,54,'#b8ff9a');
    if(this.go_<0)text(c,t('⬅️ ➡️ чиглүүл · ⬇️ хурдал · ⬆️ удаашир','⬅️ ➡️ steer · ⬇️ faster · ⬆️ slower'),W/2,H*.62,Math.min(17,W/24));
    for(const f of this.fx){c.globalAlpha=clamp((1.2-f.t)*3,0,1);text(c,f.m,W/2,Y0-90*z-f.t*40,30,'#fff6c8');c.globalAlpha=1;}
    if(this.line){c.font='900 15px system-ui';text(c,this.line[0],W/2,H-108,Math.min(16,W/24),'#dff6ff');}drawJoy();
  }
};

const DIVE_W=5200,DIVE_H=900,DIVE_AIR=[120,980,1900,2860,3830],DIVE_GATE=4860;
// x, top and bottom of the opening
const DIVE_WALLS=[[620,470,690],[1480,190,400],[2260,560,780],[3230,160,370],[4330,440,650]],DIVE_STARS=[[1230,770],[2560,190],[3560,770]],DIVE_JELLY=[[820,400,200],[1700,560,220],[2060,380,210],[2700,560,220],[3020,420,230],[3990,520,250],[4140,380,230],[4640,540,240]];
const Dive={hud:false,
  enter(){this.p={x:120,y:150,flip:false};this.v=[0,0];this.air=100;this.last=0;this.got=0;this.fx=[];this.sting=0;this.dash=0;this.cool=0;this.falls=0;this.over=0;this.seal_=[60,190];runExit();},
  pop(m,x,y){this.fx.push({m,x,y,t:0});},
  help(){if(this.cool>0||this.over)return;this.dash=1.1;this.cool=5;Snd.tone(240,.5,'triangle',.14,0,420);this.pop(t('🦭 Барь!','🦭 Hold on!'),this.p.x,this.p.y-70);},
  solid(x,y){return DIVE_WALLS.some(([a,t0,b0])=>Math.abs(x-a)<72&&(y<t0+22||y>b0-22));},
  update(dt){
    for(const f of this.fx)f.t+=dt;this.fx=this.fx.filter(f=>f.t<1.3);const p=this.p,v=this.v;
    if(this.over){this.over+=dt;p.x+=60*dt;if(this.over>2.2&&this.over<9){this.over=9;S.sea=Math.max(S.sea,21);S.pearl+=6;gain({fish:6,warm:60,en:40});Save.now(1);Sea.fromDive=1;go(Sea);toast('+6 🐟 · +6 🫧');}return;}
    const m=move(),top=this.dash>0?400:178;this.dash-=dt;this.cool-=dt;this.sting-=dt;
    const k=1-Math.exp(-dt*(m.x||m.y?3:1.2));v[0]+=(m.x*top-v[0])*k;v[1]+=(m.y*top*.95+(m.x||m.y?0:14)-v[1])*k;
    const nx=clamp(p.x+v[0]*dt,40,DIVE_W-60),ny=clamp(p.y+v[1]*dt,92,DIVE_H-66);if(this.solid(nx,p.y))v[0]*=-.3;else p.x=nx;if(this.solid(p.x,ny))v[1]*=-.3;else p.y=ny;if(m.x)p.flip=m.x<0;
    const s=this.seal_,sx=p.x+(p.flip?72:-72),sy=p.y+34;s[0]+=(sx-s[0])*Math.min(1,dt*3);s[1]+=(sy-s[1])*Math.min(1,dt*3);
    const i=DIVE_AIR.findIndex(x=>Math.abs(x-p.x)<86);
    if(i>=0&&p.y<168){if(this.air<99&&!(this.gulp>G.t)){this.gulp=G.t+.5;Snd.tone(420+this.air*3,.2,'sine',.09);}this.air=Math.min(100,this.air+62*dt);if(i>this.last){this.last=i;this.pop(t('😮‍💨 Амьсгал!','😮‍💨 Breathe!'),p.x,p.y+60);}}
    else this.air-=dt*4.7;
    if(this.air<25&&!(this.beep>G.t)){this.beep=G.t+.7;Snd.tone(330,.09,'square',.05);}
    if(this.air<=0){this.air=100;this.falls++;p.x=DIVE_AIR[this.last];p.y=150;v[0]=v[1]=0;Snd.bad();return this.pop(t('🦭 Хав чамайг агаарт гаргалаа','🦭 The seal brought you up'),p.x,p.y+70);}
    if(this.sting<=0&&this.dash<=0)DIVE_JELLY.forEach(([x,y,r],j)=>{const Y=y+Math.sin(G.t*.8+j)*r*.8;if(this.sting<=0&&dist(x,Y,p.x,p.y)<54){this.sting=1.4;this.air-=16;v[0]=(p.x<x?-1:1)*230;v[1]=60;Snd.tone(1400,.25,'sawtooth',.06,0,-900);this.pop('⚡ −16',p.x,p.y-60);}});
    DIVE_STARS.forEach(([x,y],j)=>{if(this.got>>j&1||dist(x,y,p.x,p.y)>58)return;this.got|=1<<j;Snd.win();this.pop(t('⭐ Одны хэлтэрхий','⭐ Star shard'),x,y-50);});
    if(p.x>DIVE_GATE-70){if(this.got===7){this.over=.01;Snd.win();}else{p.x=DIVE_GATE-72;v[0]=-90;if(!(this.told>G.t)){this.told=G.t+3;this.pop(t('🔒 3 одны хэлтэрхий хэрэгтэй','🔒 It needs 3 star shards'),p.x-60,p.y-70);}}}
    this.cool<=0?setAct(t('🦭 Сэрвээ барих','🦭 Hold flipper'),()=>this.help()):setAct(null);
  },
  draw(){
    const c=cx,T=G.t,p=this.p,z=clamp(Math.min(W/560,H/760),.55,1.5),vw=W/z,vh=H/z,x0=clamp(p.x-vw/2,-40,Math.max(-40,DIVE_W-vw+40)),y0=vh>=DIVE_H+80?-(vh-DIVE_H)/2:clamp(p.y-vh/2,-50,DIVE_H+50-vh),vis=(x,w=160)=>x>x0-w&&x<x0+vw+w;
    const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#3f9fc8');g.addColorStop(.45,'#1f6496');g.addColorStop(1,'#0d2d5c');c.fillStyle=g;c.fillRect(0,0,W,H);c.save();c.scale(z,z);c.translate(-x0,-y0);
    // Light falling through the holes, brighter near the sword.
    c.globalCompositeOperation='lighter';for(const x of DIVE_AIR)if(vis(x,300)){const q=c.createLinearGradient(0,40,0,760);q.addColorStop(0,'#dffcff66');q.addColorStop(1,'#dffcff00');c.fillStyle=q;c.beginPath();c.moveTo(x-62,40);c.lineTo(x+62,40);c.lineTo(x+170+Math.sin(T*.5)*20,760);c.lineTo(x-150+Math.sin(T*.5)*20,760);c.fill();}
    if(vis(DIVE_GATE,700)){const q=c.createRadialGradient(DIVE_GATE+150,480,10,DIVE_GATE+150,480,640);q.addColorStop(0,'#eafcffcc');q.addColorStop(1,'#eafcff00');c.fillStyle=q;c.fillRect(DIVE_GATE-500,-160,1300,1300);}c.globalCompositeOperation='source-over';
    // Lost things resting on the bottom.
    const F=new Path2D();F.moveTo(x0-60,y0+vh+60);for(let x=Math.floor(x0/60)*60-60;x<=x0+vw+60;x+=60)F.lineTo(x,DIVE_H-34+Math.sin(x*.006)*18+Math.sin(x*.021)*8);F.lineTo(x0+vw+60,y0+vh+60);F.closePath();c.fillStyle='#244f7c';c.fill(F);c.strokeStyle='#12305a';c.lineWidth=5;c.stroke(F);
    for(let i=Math.floor(x0/130)-1;i<(x0+vw)/130+1;i++){const x=i*130+(i*37%50),y=DIVE_H-26+Math.sin(x*.006)*18;if(i%3)text(c,['⚓','👢','🗝️','🔔','🎻','🧸','☂️','🏺'][((i%8)+8)%8],x,y-14,26+i%2*8);else for(let k=0;k<3;k++){c.strokeStyle='#2f8f7a';c.lineWidth=8;c.lineCap='round';c.beginPath();c.moveTo(x+k*16,y+8);c.quadraticCurveTo(x+k*16+Math.sin(T+k+i)*16,y-34,x+k*16+Math.sin(T*1.2+k+i)*24,y-66-k*12);c.stroke();}}
    // The ice above.
    const I=new Path2D();I.moveTo(x0-60,y0-60);I.lineTo(x0+vw+60,y0-60);for(let x=Math.ceil((x0+vw)/40)*40+40;x>=x0-60;x-=40){const h=DIVE_AIR.some(a=>Math.abs(a-x)<64);I.lineTo(x,h?18:62+Math.sin(x*.03)*9+(x/40%3?0:14));}I.closePath();c.fillStyle='#cfeefa';c.fill(I);c.strokeStyle='#5fa3cc';c.lineWidth=6;c.stroke(I);
    for(const x of DIVE_AIR)if(vis(x)){disc(c,x,50,58,16,'#eafcff',4);text(c,t('агаар','air'),x,22,18,'#2f6f9e',null);}
    for(const [x,a,b] of DIVE_WALLS){if(!vis(x))continue;
      blob(c,`M${x-74} 40 L${x-60} ${a-30} L${x-26} ${a} L${x+22} ${a-8} L${x+58} ${a-40} L${x+76} 40Z`,'#8fcdea',6);blob(c,`M${x-56} 50 L${x-44} ${a-50} L${x-20} ${a-30} L${x-14} 50Z`,'#c6ebf8',0);
      blob(c,`M${x-80} ${DIVE_H} L${x-62} ${b+36} L${x-20} ${b} L${x+26} ${b+10} L${x+62} ${b+44} L${x+82} ${DIVE_H}Z`,'#3f6f9e',6);blob(c,`M${x-56} ${b+46} L${x-20} ${b+10} L${x+4} ${b+24} L${x-20} ${b+70}Z`,'#6fa3cc',0);}
    DIVE_STARS.forEach(([x,y],j)=>{if(this.got>>j&1||!vis(x))return;const q=c.createRadialGradient(x,y,2,x,y,90);q.addColorStop(0,'#fff6c8cc');q.addColorStop(1,'#fff6c800');c.fillStyle=q;c.fillRect(x-90,y-90,180,180);text(c,'⭐',x,y+Math.sin(T*3+j)*6,38);});
    DIVE_JELLY.forEach(([x,y,r],j)=>{if(!vis(x))return;const Y=y+Math.sin(T*.8+j)*r*.8,a=Math.sin(T*3+j)*4,col=['#ff9ad8','#c3a6ff','#8affe0'][j%3];for(let k=-2;k<3;k++){c.strokeStyle=col+'aa';c.lineWidth=5;c.lineCap='round';c.beginPath();c.moveTo(x+k*11,Y+6);c.quadraticCurveTo(x+k*11+Math.sin(T*4+k)*10,Y+30,x+k*13,Y+52+a);c.stroke();}blob(c,`M${x-36} ${Y+8} Q${x-40-a} ${Y-40} ${x} ${Y-42} Q${x+40+a} ${Y-40} ${x+36} ${Y+8} Q${x} ${Y+20} ${x-36} ${Y+8}Z`,col,5);disc(c,x-12,Y-22,8,6,'#ffffff99',0);for(const q of [-9,9])disc(c,x+q,Y-8,3,4,OUT,0);});
    if(vis(DIVE_GATE,300)){rr(c,DIVE_GATE-24,40,64,DIVE_H-80,10,this.got===7?'#bff4ff66':'#8fcdea',6);for(let j=0;j<3;j++)text(c,'⭐',DIVE_GATE+8,360+j*80,this.got>>j&1?36:22);if(this.over||this.got===7)Floats.draw(c,'sword',DIVE_GATE+170,560,1.2);}
    const s=this.seal_;c.save();c.translate(s[0],s[1]);c.scale(p.flip?-1:1,1);c.rotate(1.15+Math.sin(T*5)*.06);seal(c,0,36,.52,{t:T});c.restore();
    c.save();c.translate(p.x,p.y);if(this.sting>0)c.translate(Math.sin(T*60)*3,0);c.rotate(clamp(this.v[1]/500,-.4,.4)*(p.flip?-1:1)+(p.flip?-.3:.3));drawCat(c,'hero',0,38,.46,{t:T,act:'walk',amt:1,m:T*(5+Math.hypot(...this.v)/40),flip:p.flip,noShadow:true,pose:{mouth:'flat'}});c.restore();
    c.save();c.globalAlpha=.32;disc(c,p.x+(p.flip?-12:12),p.y-18,37,36,'#dffcff',3);c.restore();for(let i=0;i<4;i++){const u=(T*.9+i/4)%1;c.globalAlpha=1-u;disc(c,p.x+Math.sin(i*3+T*2)*12,p.y-44-u*70,3+u*4,3+u*4,'#eafcff',2);}c.globalAlpha=1;
    for(const f of this.fx){c.globalAlpha=Math.min(1,(1.3-f.t)*2);text(c,f.m,clamp(f.x,x0+120,x0+vw-120),f.y-f.t*30,20);}c.globalAlpha=1;c.restore();
    const bw=Math.min(W-130,320),bx=W/2-bw/2;rr(c,bx,16,bw,22,10,'#17122bcc',4);if(this.air>2)rr(c,bx+4,20,(bw-8)*clamp(this.air/100,0,1),14,6,this.air<25?'#ff6d63':'#8fe6ff',0);text(c,t('🫧 Агаар','🫧 Air'),W/2,27,14);text(c,'⭐ '+[0,1,2].filter(j=>this.got>>j&1).length+'/3',W/2,56,18,'#ffc93c');
    // The way on: the nearest star still missing on this side, or the next hole.
    let q=DIVE_STARS.find(([x],j)=>!(this.got>>j&1)&&x<p.x+900)||[DIVE_AIR.find(x=>x>p.x+90)||DIVE_GATE,DIVE_AIR.some(x=>x>p.x+90)?110:480];if(this.air<45){const a=[...DIVE_AIR].sort((a,b)=>Math.abs(a-p.x)-Math.abs(b-p.x))[0];q=[a,100];}
    const a=Math.atan2(q[1]-p.y,q[0]-p.x),X=(p.x-x0)*z+Math.cos(a)*96*z,Y=(p.y-y0)*z+Math.sin(a)*96*z;if(dist(...q,p.x,p.y)>110){c.save();c.translate(X,Y);c.rotate(a);blob(c,'M18 0 L-12 -13 L-6 0 L-12 13Z',this.air<45?'#8fe6ff':'#ffd358',4);c.restore();}
    if(this.air<30){c.fillStyle=`rgba(10,20,60,${(30-this.air)/60})`;c.fillRect(0,0,W,H);}drawJoy();
  }
};
