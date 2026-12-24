// Only offer care on the street or at home, outside dialogue and minigames.
const lowBars=()=>BARS.filter(([k])=>S[k]<(k==='hp'?40:25));
const careTips={hp:'❤️ Гэртээ амар.',food:'🍖 Хоол ид.',en:'⚡ Унтаж амар.',warm:'🔥 Галд ойрт.',cl:'💧 Гэртээ биеэ цэвэрлэ.'};
function canUseTools(){
  const panel=$('layer').firstElementChild;
  return (scene===World||scene===Forest||scene===Desert||scene===Sea||scene===Fire||scene===Steppe)&&!panel||scene===Home&&panel?.classList.contains('home')&&!(Home.z>0);
}
function updateCare(){
  const available=canUseTools(), care=$('care'), low=lowBars();
  const gate=$('grove'), labelGate=scene===Forest?t('🗺️ Ойн зам','🗺️ Forest route'):scene===Desert?t('🗺️ Цөлийн зам','🗺️ Desert route'):scene===Sea?t('🗺️ Далайн зам','🗺️ Sea route'):scene===Fire?t('🗺️ Уулын зам','🗺️ Volcano route'):scene===Steppe?t('🗺️ Талын зам','🗺️ Steppe route'):talUnlocked()?t('🌙 Шөнийн тал · 6/6','🌙 Night Steppe · 6/6'):volUnlocked()?t('🌋 Галт уулын арена · 5/6','🌋 Volcano Arena · 5/6'):seaUnlocked()?t('🧊 Мөсөн далай · 4/6','🧊 Frozen Sea · 4/6'):desertUnlocked()?t('🏜️ Цагийн цөл · 3/6','🏜️ Desert of Time · 3/6'):t('🌿 Толин ой · 2/6','🌿 Mirror Forest · 2/6');
  gate.hidden=!available||!forestUnlocked();
  if(gate.textContent!==labelGate)gate.textContent=labelGate;
  $('camera').hidden=!available;
  care.hidden=scene===Forest||scene===Desert||scene===Sea||scene===Fire||scene===Steppe||!available||!low.length;
  if(care.hidden)return;
  const label=low.map(([k,icon])=>icon+Math.ceil(S[k])).join(' ')+t(' · 0 хүрвэл −1 амь',' · At zero −1 life')+
    '\n✨ '+t('Алтан загас · Бүгдийг дүүргэх','Golden Fish · Refill all');
  if(care.textContent!==label)care.textContent=label;
}
$('care').onclick=()=>{ if(canUseTools())shopSheet(); };

// Photo mode changes only the drawing. World positions and saved equipment stay intact.
const PhotoMode={
  zoom:2, pose:'sit',
  active(){return this.panel?.isConnected&&scene===this.owner;},
  frame(c,x,y){
    const z=this.zoom;
    c.translate(clamp(W/2-x*z,W*(1-z),0),clamp(H*.43-y*z,H*(1-z),0));
    c.scale(z,z);
  },
  group(c,x,y,size,T){
    const jump=this.pose==='jump', sleeping=this.pose==='sleep';
    const cast=crew(), spacing=size*210;
    if(S.camel){
      const offset=jump?Math.abs(Math.sin(T*3))*24:0;
      camel(c,x-spacing,y-offset,size*1.45,{t:T,m:T*9,amt:jump?1:0,talk:!sleeping,mic:1});
    }
    const cat=(name,X,i)=>{
      const phase=T*3+i*.32, lift=jump?Math.abs(Math.sin(phase))*size*96:0;
      if(jump)disc(c,X,y,50*size,7*size,'rgba(30,10,45,.24)',0);
      const pose={mouth:jump?'open':'smile',lid:.08,look:0};
      const act=jump?'walk':this.pose;
      drawCat(c,name,X,y-lift,size,{
        act:name!=='hero'&&act==='sit'?undefined:act,
        pose,t:T,flip:X>x,noShadow:jump,amt:jump?1:0,m:jump?phase*2:0,tilt:jump?-.12:0
      });
    };
    cast.forEach((name,i)=>cat(name,x+spacing*(i===0?1:S.camel?2:-1),i+1));
    cat('hero',x,0);
  },
  open(){
    this.owner=scene;
    const panel=this.panel=el('div','viewfinder');
    const poses=el('div','poseChoices'), bar=el('div','lens'), actions=el('div','photoActions');
    const slider=el('input'), value=el('output');
    slider.type='range'; slider.min=1; slider.max=5; slider.step=.1;
    slider.setAttribute('aria-label',t('Томруулах','Zoom'));
    const zoom=n=>{
      this.zoom=clamp(Math.round(n*10)/10,1,5);
      slider.value=this.zoom; value.textContent=this.zoom.toFixed(1)+'×';
    };
    slider.oninput=()=>zoom(+slider.value);
    zoom(this.zoom);
    bar.append(btn('−','',()=>zoom(this.zoom-.5)),slider,btn('+','',()=>zoom(this.zoom+.5)),value);
    for(const [id,mn,en] of [['sit','Суух','Sit'],['duck','Гэтэх','Crouch'],['jump','Үсрэх','Jump'],['sleep','Унтах','Sleep']]){
      const b=btn(t(mn,en),'',()=>{
        this.pose=id;
        for(const choice of poses.children)choice.setAttribute('aria-pressed',String(choice===b));
      });
      b.setAttribute('aria-pressed',String(id===this.pose));
      poses.append(b);
    }
    actions.append(btn(t('Буцах','Back'),'alt',()=>this.back()),btn('📷 '+t('Зураг авах','Capture'),'go',()=>capturePhoto()));
    panel.append(poses,bar,actions);
    layer(panel);
  },
  back(){this.owner===Home?Home.ui():layer();}
};
$('camera').onclick=()=>{
  if(!canUseTools())return;
  PhotoMode.zoom=2; PhotoMode.pose='sit'; PhotoMode.open();
};

function capturePhoto(){
  if(!PhotoMode.active())return;
  const panel=sheet(t('Дурсгалын зураг','Snapshot'),()=>PhotoMode.back());
  panel.classList.add('tall');
  const photo=el('canvas','snapshot');
  photo.width=cv.width; photo.height=cv.height;
  photo.getContext('2d').drawImage(cv,0,0);
  panel.append(photo,btn(t('Дахин авах','Retake'),'',()=>PhotoMode.open()));
  layer(panel);
  photo.toBlob(blob=>{
    if(!panel.isConnected)return;
    if(!blob)return toast(t('Зураг авч чадсангүй','Capture failed'));
    const name='Yoondon-'+Date.now()+'.png';
    const save=()=>{
      const url=URL.createObjectURL(blob), link=el('a');
      link.href=url; link.download=name; link.click();
      setTimeout(()=>URL.revokeObjectURL(url),60000);
    };
    const data={files:[new File([blob],name,{type:'image/png'})]};
    if(navigator.share&&navigator.canShare?.(data)){
      panel.append(btn(t('Хуваалцах','Share'),'go',async()=>{
        try{await navigator.share(data);}
        catch(e){if(e.name!=='AbortError')toast(t('Зургаа хадгалаад хуваалцаарай','Save the photo to share it'));}
      }));
    }else if(navigator.clipboard?.write&&window.ClipboardItem){
      panel.append(btn(t('Хуулж аваад хуваалцах','Copy to share'),'go',async()=>{
        try{await navigator.clipboard.write([new ClipboardItem({'image/png':blob})]);toast(t('Зургийг хууллаа','Photo copied'));}
        catch{toast(t('Зургаа хадгалаад хуваалцаарай','Save the photo to share it'));}
      }));
    }
    panel.append(btn(t('Зураг хадгалах','Save photo'),'alt',save));
  },'image/png');
};
