// Orthographic mesh pass. One world unit maps to one paint unit at the feet.
// Keep the existing depth queue, camera transforms, photo canvas and UI.
window.meshGame=(()=>{
  const canvas=document.createElement('canvas');
  const gl=canvas.getContext('webgl2',{alpha:true,antialias:true,premultipliedAlpha:true});
  if(!gl||!window.THREE)return null;
  const T=THREE;
  let renderer;
  try{renderer=new T.WebGLRenderer({canvas,context:gl,alpha:true,antialias:true});}
  catch(error){console.warn('Using illustrated scenes because WebGL initialization failed',error);return null;}
  const stage=new T.Scene(),camera=new T.OrthographicCamera(-150,150,264,-36,1,1800);
  renderer.setSize(448,448,false);
  // The canvas only grows, so close-up models and terrain do not resize it in turn every frame.
  function reserve(w,h){
    if(canvas.width<w||canvas.height<h)renderer.setSize(Math.max(canvas.width,w),Math.max(canvas.height,h),false);
  }
  const key=new T.DirectionalLight(0xffead1,2.1),rim=new T.DirectionalLight(0xb6edff,2.4);
  key.position.set(-4,7,5);rim.position.set(4,4,-5);
  stage.add(key,rim,new T.HemisphereLight(0xfff7f8,0xf5c9ec,1.65));
  const sphere=new T.SphereGeometry(1,20,14),cube=new T.BoxGeometry(),
    cone=new T.CylinderGeometry(.04,1,1,20),drum=new T.CylinderGeometry(1,1,1,24);
  const mats=new Map(),still=new Map();
  function shape(g,geometry,color,x,y,z,w,h,d,lit=false){
    const id=color+':'+lit;
    if(!mats.has(id))mats.set(id,lit?new T.MeshBasicMaterial({color}):new T.MeshStandardMaterial({color,roughness:.76}));
    const m=new T.Mesh(geometry,mats.get(id));
    m.position.set(x,y,z);m.scale.set(w,h,d);g.add(m);return m;
  }
  const oval=(g,...a)=>shape(g,sphere,...a),box=(g,...a)=>shape(g,cube,...a);
  function group(g,x=0,y=0,z=0){
    const q=new T.Group();q.position.set(x,y,z);g.add(q);return q;
  }
  function cord(g,col,r,pts){
    const curve=new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)));
    return shape(g,new T.TubeGeometry(curve,18,r,8,false),col,0,0,0,1,1,1);
  }
  // The camera projects (east, elevation, south) onto the original map coordinates.
  // Stretch the south axis before pitching so map icons and hit radii remain exact.
  const terrainScene=new T.Scene(),tiles=new Map(),pitch=Math.PI/4,south=1/Math.sin(pitch);
  const terrainCamera=new T.OrthographicCamera(-1,1,1,-1,1,30000);
  const sunlight=new T.DirectionalLight(0xfff7ea,1.25);
  sunlight.position.set(-6,7,-4);
  terrainScene.add(sunlight,new T.HemisphereLight(0xffffff,0xc3c6e9,2.22));
  function terrainTile(image,x,y,w,h){
    const map=new T.CanvasTexture(image);
    map.colorSpace=T.SRGBColorSpace;
    const geo=new T.PlaneGeometry(w,h*south,Math.ceil(w/24),Math.ceil(h/24));
    geo.rotateX(-Math.PI/2);
    const pos=geo.attributes.position;
    for(let i=0;i<pos.count;i++){
      const a=pos.getX(i)+w/2,b=pos.getZ(i)/south+h/2;
      const edge=Math.min(1,a/50,b/50,(w-a)/50,(h-b)/50);
      pos.setY(i,edge*(5*Math.sin((a+x)/58)*Math.cos((b+y)/67)+2*Math.cos((a+x+b+y)/37)));
    }
    geo.computeVertexNormals();
    return new T.Mesh(geo,new T.MeshStandardMaterial({map,roughness:1}));
  }
  function ground(c,x,y,w,h,add){
    if(gl.isContextLost())return false;
    const used=new Set();
    add((key,image,a,b,width,height,flipX=false,flipY=false)=>{
      let tile=tiles.get(key);
      if(tile&&tile.material.map.image!==image){
        release(tile);tile=null;
      }
      if(!tile){
        tile=terrainTile(image,a,b,width,height);
        tiles.set(key,tile);terrainScene.add(tile);
      }
      used.add(key);tile.visible=true;
      tile.position.set(a+width/2,0,(b+height/2)*south);
      tile.scale.set(flipX?-1:1,1,flipY?-1:1);
    });
    function release(tile){
      terrainScene.remove(tile);tile.geometry.dispose();tile.material.map.dispose();tile.material.dispose();
    }
    for(const [key,tile] of tiles)if(!used.has(key)){
      tile.visible=false;
      if(tiles.size>used.size+6||/^(forest|dune)/.test(key)){release(tile);tiles.delete(key);}
    }
    const cam=terrainCamera,X=x+w/2,Z=(y+h/2)*south;
    cam.position.set(X,10000,10000+Z);cam.lookAt(X,0,Z);
    cam.left=-w/2;cam.right=w/2;cam.top=h/2;cam.bottom=-h/2;cam.updateProjectionMatrix();
    const scale=Math.min(1.5,1800/W,1400/H,DPR),pw=Math.ceil(W*scale),ph=Math.ceil(H*scale);
    reserve(pw,ph);
    renderer.setViewport(0,0,pw,ph);renderer.setScissor(0,0,pw,ph);
    renderer.render(terrainScene,cam);
    c.drawImage(canvas,0,canvas.height-ph,pw,ph,x,y,w,h);
    return true;
  }

  renderer.setScissorTest(true);
  function paint(model,pitch=.22){
    renderer.setViewport(0,0,448,448);renderer.setScissor(0,0,448,448);
    camera.position.set(0,750*Math.sin(pitch),750*Math.cos(pitch));camera.lookAt(0,0,0);
    stage.add(model);renderer.render(stage,camera);stage.remove(model);
  }
  function picture(id,make,angle=-.31,pitch=.24){
    if(still.has(id))return still.get(id);
    const g=new T.Group();make(g);g.rotation.y=angle;paint(g,pitch);
    const img=document.createElement('canvas');img.width=img.height=448;

    img.getContext('2d').drawImage(canvas,0,canvas.height-448,448,448,0,0,448,448);
    g.traverse(o=>{if(o.geometry&&![sphere,cube,cone,drum].includes(o.geometry))o.geometry.dispose();});

    // Match the ink contour used by the painted shops in town.
    const outlined=document.createElement('canvas');outlined.width=outlined.height=448;
    const outline=outlined.getContext('2d');
    for(let j=0;j<12;j++)outline.drawImage(img,5*Math.cos(j*.524),5*Math.sin(j*.524));
    outline.globalCompositeOperation='source-in';
    outline.fillStyle='#21132a';outline.fillRect(0,0,448,448);
    outline.globalCompositeOperation='source-over';outline.drawImage(img,0,0);
    still.set(id,outlined);return outlined;
  }
  const snow='#fff5ed',gold='#ffb54b',wood='#632e38',dark='#321d36';
  function windowPane(g,x,y,z,r){
    oval(g,wood,x,y,z,r+5,r+5,8);
    oval(g,gold,x,y,z+4,r+2,r+2,7);
    oval(g,'#ffed9b',x,y,z+8,r,r,5,true);
    for(const a of [0,Math.PI/2])box(g,wood,x,y,z+13,3,r*2,3).rotation.z=a;
  }
  // Stitching follows the curve of the leather, leaving the door clear.
  function finishBoot(g,i){
    for(let j=0;j<27;j++){
      const a=(j-13)*.106;
      const stitch=box(g,'#ffdf9a',109*Math.sin(a),18,66*Math.cos(a),7,2,2);
      stitch.rotation.y=a;
    }
    for(let j=0;j<3;j++){
      const y=164+j*23,x=-25+j*9,r=83-j*22;
      for(let k=0;k<11;k++){
        const a=(k-5)*.29;
        const tile=oval(g,['#9565b8','#3e9290','#d25868'][i],
          x+Math.sin(a)*r,y-12,Math.cos(a)*r*.83,r*.15,9,7);
        tile.rotation.y=a;
      }
    }
    for(let k=0;k<5;k++){
      const y=29+k*8;
      box(g,'#f5c873',-63,y,70,3,5,2).rotation.z=.23;
    }
    // A paw carved above the handle, and brass hinges.
    oval(g,wood,-40,67,70,6,5,2);
    for(let j=-1;j<=1;j++)oval(g,wood,-40+j*6,76-Math.abs(j)*3,70,2,3,2);
    for(const y of [24,58])box(g,gold,-57,y,71,11,4,2);
    if(i===1){
      for(const [x,y] of [[13,22],[40,22],[26,44]])
        shape(g,new T.TorusGeometry(8,1,6,18),'#a36139',x,y,95,1,1,1);
    }
    if(i===2){
      for(let j=0;j<3;j++)for(let k=-1;k<=1;k++)
        oval(g,'#ffdf8b',10+j*16+k*(j-1)*4,37+k*11,84,7,2,2).rotation.z=.43;
    }
  }
  function cottage(g,i){
    finishBoot(g,i);
    const wall=['#309d94','#b6633e','#ed7965'][i],roof=['#663e91','#23716c','#a63259'][i];
    // A curled boot toe, stacked sole, brass eyelets and a snowy stocking cuff.
    for(const [y,r,c] of [[12,14,dark],[22,13,'#b96940'],[49,37,wall]]){
      oval(g,c,0,y,0,116,r,66);
    }
    oval(g,wall,-26,94,0,78,91,63);
    oval(g,wall,74,58,0,45,34,51);
    oval(g,snow,80,84,0,40,10,40);
    shape(g,drum,wall,-25,113,0,73,75,58);
    for(let k=0;k<3;k++){
      const y=94+17*k;
      for(const x of [12,41])oval(g,gold,x,y,48-(x-12)*.58,6,6,6);
      cord(g,'#fff0be',3,[[12,y,53],[30,y-5,49],[45,y,33]]);
    }
    for(let j=0;j<12;j++){
      const a=j*Math.PI/6;
      oval(g,snow,-25+Math.cos(a)*69,151,Math.sin(a)*52,24,15,20);
    }
    for(let j=0;j<3;j++){
      const x=-25+j*9,y=166+j*24;
      shape(g,cone,roof,x,y,0,95-j*22,58,77-j*17).rotation.z=-.16;
      oval(g,j===2?snow:wall,x,y-24,0,94-j*22,9,77-j*17);
    }
    oval(g,gold,2,243,0,10,10,10);
    shape(g,drum,wood,47,176,-18,13,59,13);
    shape(g,drum,gold,47,205,-18,17,10,17);
    windowPane(g,77,54,47,15);windowPane(g,-48,118,56,18);
    for(const [w,col,z] of [[28,dark,59],[22,'#c8753c',64]]){
      box(g,col,-40,41,z,w*2,57,9);oval(g,col,-40,68,z,w,w,5);
    }
    for(let j=0;j<5;j++)box(g,'#874331',-56+j*8,47,69,1.5,59,2);
    oval(g,gold,-26,46,73,5,5,5);
    if(i===0){
      for(const side of [-1,1])shape(g,cone,roof,-25+side*46,197,0,21,58,20).rotation.z=-side*.31;
      for(let k=0;k<7;k++)oval(g,k%2?'#fff4a7':'#77ffee',-88+19*k,147-13*Math.sin(k*.52),67,4,5,4,true);
    }else if(i===1){
      for(const [x,y] of [[13,22],[40,22],[26,44]]){
        shape(g,drum,wood,x,y,68,14,48,14).rotation.x=Math.PI/2;
        oval(g,'#efb471',x,y,93,12,12,2);oval(g,'#a05b38',x,y,95,5,5,1);
      }
    }else if(i===2){
      for(let k=0;k<7;k++)oval(g,k%2?snow:'#e64759',37+k*11,91,55,8,9,30).rotation.x=.34;
      for(let j=0;j<3;j++)oval(g,'#f6a440',10+j*16,37,74,10,31,10).rotation.z=.34-j*.32;
    }
  }
  // Keep the hand-painted silhouette, markings and animation in register. The
  // coarse alpha mip levels give rounded volumes, the fine ones pick out seams.
  const reliefScene=new T.Scene(),front=new T.OrthographicCamera(-.5,.5,.5,-.5,.01,4);
  front.position.z=2;
  const material=new T.ShaderMaterial({
    transparent:true,uniforms:{ink:{value:null},turn:{value:0},sun:{value:0}},
    vertexShader:`
      uniform sampler2D ink;
      uniform float turn;
      varying vec2 st;
      varying vec3 surface;
      void main(){
        st=uv;
        vec4 base=textureLod(ink,uv,5.5);
        vec4 detail=textureLod(ink,uv,3.5);
        float body=smoothstep(.02,1.,base.a)*.72+detail.a*.28;
        float relief=body*.105+dot(detail.rgb,vec3(.002,.004,.001));
        surface=vec3(position.xy,relief);
        vec3 view=surface;
        view.x+=turn*relief;
        view.y+=.022*relief;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(view,1.);
      }`,
    fragmentShader:`
      uniform sampler2D ink;
      uniform float sun;
      varying vec2 st;
      varying vec3 surface;
      void main(){
        vec4 color=texture2D(ink,st);
        if(min(min(st.x,st.y),min(1.-st.x,1.-st.y))<.001)discard;
        if(color.a<.004)discard;
        vec3 n=normalize(cross(dFdx(surface),dFdy(surface)));
        vec3 light=normalize(vec3(-.62+sun,.76,.85));
        float diffuse=max(0.,dot(light,n));
        float edge=pow(1.-max(n.z,0.),2.);
        vec3 tint=mix(vec3(.68,.66,.79),vec3(1.18,1.14,1.10),diffuse);
        gl_FragColor=vec4(color.rgb*tint+vec3(.09,.12,.17)*edge,color.a);
      }`
  });
  const reliefMesh=new T.Mesh(new T.PlaneGeometry(1,1,96,96),material);
  reliefScene.add(reliefMesh);
  const paper=document.createElement('canvas');
  paper.width=paper.height=384;
  const brush=paper.getContext('2d'),live=new T.CanvasTexture(paper);
  function project(texture,w,h,turn,sun){
    material.uniforms.ink.value=texture;
    material.uniforms.turn.value=turn;
    material.uniforms.sun.value=sun;
    renderer.setViewport(0,0,w,h);renderer.setScissor(0,0,w,h);
    renderer.render(reliefScene,front);
  }
  function relief(image){
    if(gl.isContextLost())return image;
    const tex=new T.CanvasTexture(image);
    const w=Math.min(canvas.width,image.width),h=Math.min(canvas.height,image.height);
    project(tex,w,h,-.035,0);
    const ctx=image.getContext('2d');
    ctx.save();ctx.resetTransform();ctx.globalCompositeOperation='copy';
    ctx.drawImage(canvas,0,canvas.height-h,w,h,0,0,image.width,image.height);
    ctx.restore();tex.dispose();
    return image;
  }
  // Draw each original rig at its native origin, including equipment and
  // expression layers. UI portraits and nested rig calls stay on their canvas.
  function rig(paint,width,height,foot){
    return function(c,x,y,s,...args){
      if(c!==cx||gl.isContextLost()||!s)return paint(c,x,y,s,...args);
      const q=paper.width/Math.max(width,height);
      brush.save();brush.resetTransform();brush.clearRect(0,0,384,384);
      brush.translate(192,foot*q);brush.scale(q,q);
      try{paint(brush,0,0,1,...args);}finally{brush.restore();}
      live.needsUpdate=true;
      const phase=G.t*1.7+x*.004;
      project(live,384,384,.032*Math.sin(phase),.13*Math.cos(phase));
      c.drawImage(canvas,0,canvas.height-384,384,384,x-192*s/q,y-foot*s,384*s/q,384*s/q);
    };
  }
  function catRig(paint){
    const draw=rig((c,x,y,s,name,opt)=>paint(c,name,x,y,s,opt),382,328,288);
    return (c,name,x,y,s,opt={})=>opt.portrait?paint(c,name,x,y,s,opt):draw(c,x,y,s,name,opt);
  }
  drawCat=catRig(drawCat);
  drawCat4=catRig(drawCat4);
  gran=rig(gran,184,194,165);
  mouse=rig(mouse,122,120,100);
  camel=rig(camel,318,242,202);
  horse=rig(horse,316,236,212);
  toad=rig(toad,516,286,240);
  bankhar=rig(bankhar,220,160,137);
  crow=rig(crow,130,120,96);
  snail=rig(snail,200,160,136);
  heron=rig(heron,460,520,470);
  const paintedItem=drawItem;
  const item=rig((c,x,y,s,id,t)=>paintedItem(c,id,t),278,248,214);
  drawItem=(c,id,t=0)=>['royal','sofa_rug','box','cushion','stove','tv'].includes(id)?
    item(c,0,0,1,id,t):paintedItem(c,id,t);

  return {ground,relief,renderer,canvas,reserve,house(i){return picture('forest'+i,g=>cottage(g,i),-.15);}};
})();
