// Sculpting kit for the volumetric models: blended volumes -> mesh, skeleton skinning, ink-and-cel shading.
// Shares the WebGL renderer in miniatures.js. Three.js classes the vendor subset does not export are taken from its instances.
window.Sculpt=(()=>{
  const host=window.meshGame;
  if(!host||!host.renderer)return null;
  const T=THREE,{renderer,canvas}=host;
  const Geometry=Object.getPrototypeOf(T.BoxGeometry),Attribute=Object.getPrototypeOf(new T.BoxGeometry().attributes.position.constructor);
  const Matrix4=new T.Group().matrix.constructor,Vector3=new T.Group().position.constructor;
  const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);

  // ---------- volumes ----------
  // A volume is a tapered capsule {a,b,ra,rb} or an ellipsoid {c,r}. k = how softly it melts into its neighbours.
  // flat:[axis,amount] squeezes it along an axis (ears, feathers). cut:true carves it out. bone = what moves it.
  const cap=(bone,a,b,ra,rb=ra,k=14,o)=>({bone,a,b,ra,rb,k,...o}), egg=(bone,c,r,k=14,o)=>({bone,c,r,k,...o});
  const spike=(bone,x,y,z,dx,dy,dz,w=9,k=5)=>cap(bone,[x,y,z],[x+dx,y+dy,z+dz],w,.6,k);
  function distance(v,x,y,z){
    if(v.c){
      const X=x-v.c[0],Y=y-v.c[1],Z=z-v.c[2],[a,b,c]=v.r;
      const p=Math.hypot(X/a,Y/b,Z/c),q=Math.hypot(X/a/a,Y/b/b,Z/c/c);
      return q<1e-9?-Math.min(a,b,c):p*(p-1)/q;
    }
    const [ax,ay,az]=v.a,X=x-ax,Y=y-ay,Z=z-az,dx=v.b[0]-ax,dy=v.b[1]-ay,dz=v.b[2]-az;
    const l=dx*dx+dy*dy+dz*dz||1,t=Math.min(1,Math.max(0,(X*dx+Y*dy+Z*dz)/l));
    const px=X-dx*t,py=Y-dy*t,pz=Z-dz*t,r=v.ra+(v.rb-v.ra)*t;
    if(!v.flat)return Math.sqrt(px*px+py*py+pz*pz)-r;
    const [n,f]=v.flat,s=px*n[0]+py*n[1]+pz*n[2];
    const side=Math.hypot(px-n[0]*s,py-n[1]*s,pz-n[2]*s);
    return (Math.hypot(side,s*f)-r)*(.35+.65*side/(side+Math.abs(s)*f+.01));
  }
  function field(list,x,y,z){
    let d=1e9;
    for(const v of list){
      const q=distance(v,x,y,z),k=v.k;
      if(v.cut){const h=Math.max(0,k-Math.abs(d+q))/k;d=Math.max(d,-q)+h*h*k*.25;}
      else if(q-d<k){const h=Math.max(0,k-Math.abs(d-q))/k;d=Math.min(d,q)-h*h*k*.25;}
    }
    return d;
  }
  // Surface nets, visiting only the blocks near the surface.
  // Sculpting is slow, so it is written as generators: a caller can spread the steps over many frames, or finish() them at once.
  const finish=steps=>{let r;do r=steps.next();while(!r.done);return r.value;};
  const mesh=(list,h)=>finish(meshSteps(list,h));
  function* meshSteps(list,h){
    const lo=[1e9,1e9,1e9],hi=[-1e9,-1e9,-1e9];
    for(const v of list)if(!v.cut)for(let i=0;i<3;i++){
      const pts=v.c?[[v.c[i],v.r[i]]]:[[v.a[i],v.ra],[v.b[i],v.rb]];
      for(const [p,r] of pts){lo[i]=Math.min(lo[i],p-r-h*3);hi[i]=Math.max(hi[i],p+r+h*3);}
    }
    const B=4,n=lo.map((l,i)=>Math.ceil((hi[i]-l)/h/B)*B),[nx,ny,nz]=n,sx=nx+1,sy=ny+1;
    const val=new Float32Array(sx*sy*(nz+1)).fill(NaN),cell=new Int32Array(sx*sy*(nz+1)).fill(-1);
    let near=list; // only the volumes that can touch the current block
    const at=(i,j,k)=>{const q=i+sx*(j+sy*k);let d=val[q];if(d!==d)d=val[q]=field(near,lo[0]+i*h,lo[1]+j*h,lo[2]+k*h);return d;};
    const pos=[],blocks=[],lists=[],reach=h*B*1.75;
    for(let k=0;k<nz;k+=B)for(let j=0;j<ny;j+=B)for(let i=0;i<nx;i+=B){
        if(!i)yield;
        const x=lo[0]+(i+B/2)*h,y=lo[1]+(j+B/2)*h,z=lo[2]+(k+B/2)*h;
        if(Math.abs(field(list,x,y,z))<reach)blocks.push([i,j,k,list.filter(v=>distance(v,x,y,z)<reach*2+v.k+h*5)]);
      }
    let done=0;
    const each=function*(fn){for(const [I,J,K,L] of blocks){near=L;if(++done%12===0){yield;near=L;}for(let k=K;k<K+B;k++)for(let j=J;j<J+B;j++)for(let i=I;i<I+B;i++)fn(i,j,k);}};
    yield* each((i,j,k)=>{
      let c=0,X=0,Y=0,Z=0;
      const edge=(a,b,d,e,f,g)=>{const p=at(i+a,j+b,k+d),q=at(i+e,j+f,k+g);if(p<0===q<0)return;const t=p/(p-q);c++;X+=a+(e-a)*t;Y+=b+(f-b)*t;Z+=d+(g-d)*t;};
      for(let a=0;a<2;a++)for(let b=0;b<2;b++){edge(0,a,b,1,a,b);edge(a,0,b,a,1,b);edge(a,b,0,a,b,1);}
      if(!c)return;
      cell[i+sx*(j+sy*k)]=pos.length/3;lists.push(near);pos.push(lo[0]+(i+X/c)*h,lo[1]+(j+Y/c)*h,lo[2]+(k+Z/c)*h);
    });
    const index=[],id=(i,j,k)=>cell[i+sx*(j+sy*k)];
    const quad=(a,b,c,d,flip)=>{if(a<0||b<0||c<0||d<0)return;flip?index.push(a,c,b,a,d,c):index.push(a,b,c,a,c,d);};
    yield* each((i,j,k)=>{
      const d=at(i,j,k)<0;
      if(j&&k&&d!==at(i+1,j,k)<0)quad(id(i,j-1,k-1),id(i,j,k-1),id(i,j,k),id(i,j-1,k),!d);
      if(i&&k&&d!==at(i,j+1,k)<0)quad(id(i-1,j,k-1),id(i-1,j,k),id(i,j,k),id(i,j,k-1),!d);
      if(i&&j&&d!==at(i,j,k+1)<0)quad(id(i-1,j-1,k),id(i,j-1,k),id(i,j,k),id(i-1,j,k),!d);
    });
    // Slide the vertices onto the true surface, then read normals and creases from the volumes.
    const count=pos.length/3,normal=new Float32Array(pos.length),shade=new Float32Array(count),e=h*.4;
    for(let v=0;v<count;v++){
      if(v%60===0)yield;
      const list=lists[v];let x=pos[v*3],y=pos[v*3+1],z=pos[v*3+2],nx_,ny_,nz_;
      for(let pass=0;pass<2;pass++){
        nx_=field(list,x+e,y,z)-field(list,x-e,y,z);ny_=field(list,x,y+e,z)-field(list,x,y-e,z);nz_=field(list,x,y,z+e)-field(list,x,y,z-e);
        const l=Math.hypot(nx_,ny_,nz_)||1;nx_/=l;ny_/=l;nz_/=l;
        if(pass)break;
        const d=Math.max(-h*.5,Math.min(h*.5,field(list,x,y,z)));x-=nx_*d;y-=ny_*d;z-=nz_*d;
      }
      pos[v*3]=x;pos[v*3+1]=y;pos[v*3+2]=z;normal.set([nx_,ny_,nz_],v*3);
      const r=h*4.5;shade[v]=Math.max(0,Math.min(1,field(list,x+nx_*r,y+ny_*r,z+nz_*r)/r));
    }
    return {pos:new Float32Array(pos),normal,shade,index,count,lists};
  }
  const attr=(data,n)=>new Attribute(data instanceof Float32Array?data:new Float32Array(data),n);

  // ---------- paint ----------
  // Tiling brush marks: red = dark strokes, green = light strokes, blue = ragged edge for shadows and markings.
  let mean=.4;
  const marks=(()=>{
    const N=512,k=document.createElement('canvas');k.width=k.height=N;
    const g=k.getContext('2d'),R=seeded(41);
    const layer=(n,len,w,ch,alpha)=>{for(let i=0;i<n;i++){
      const x=R()*N,y=R()*N,l=len*(.5+R()),a=1.35+(R()-.5)*.5;
      g.globalAlpha=alpha;
      for(const X of [-N,0,N])for(const Y of [-N,0,N])if(x+X>-90&&x+X<N+90&&y+Y>-90&&y+Y<N+90)brush(g,x+X,y+Y,l,a,w*(.6+R()*.1),ch);
    }};
    g.fillStyle='#000';g.fillRect(0,0,N,N);
    g.globalCompositeOperation='lighter';
    layer(420,74,13,'#000034',1);
    const px=g.getImageData(0,0,N,N).data;let sum=0;for(let i=2;i<px.length;i+=4)sum+=px[i];mean=sum/N/N/255;
    layer(30,52,3.6,'#f00',1);layer(20,44,3,'#0f0',1);
    const t=new T.CanvasTexture(k);t.wrapS=t.wrapT=1000;t.anisotropy=4;return t;
  })();
  const common=`
    #define MEAN ${mean.toFixed(4)}
    vec3 dusk(vec3 c,float k){return mix(c,vec3(.204,.031,.157),k);}
    vec3 sun(vec3 c,float k){return mix(c,vec3(1.,.941,.698),k);}
    float cut(float d){float w=fwidth(d)*.75+.0001;return smoothstep(-w,w,d);}
    // Brush marks wrap around the form, so they keep their shape on every side.
    vec4 strokes(vec3 p,vec3 n,float s){
      vec3 w=pow(abs(n),vec3(5.));w/=w.x+w.y+w.z;
      return texture2D(marks,p.xy*s)*w.z+texture2D(marks,p.zy*s+.37)*w.x+texture2D(marks,p.xz*s+.71)*w.y;
    }
    // Two hard, ragged shadow steps, as in cel() in ink.js.
    vec3 cel(vec3 c,vec3 n,vec4 t,float open,float rough,float lift){
      float lam=lift+dot(n,normalize(vec3(-.42,.72,.56)))+(t.b-MEAN)*rough-(1.-open)*.5;
      vec3 q=mix(dusk(c,.38),dusk(c,.17),cut(lam+.1));
      q=mix(q,c,cut(lam-.24));
      q=mix(q,dusk(c,.34),t.r*.5);
      return mix(q,sun(c,.42),t.g*.62*cut(lam-.3));
    }
    // A line of steady width where the form turns away from the camera.
    float contour(vec3 n,float px){float w=fwidth(n.z);return w<.0005?0.:(1.-smoothstep(px-.6,px+.6,n.z/w))*step(n.z,.4);}
  `;
  const skinned=`
    uniform mat4 bones[BONES];attribute vec4 bi;attribute vec4 bw;
    mat4 rig(){return bones[int(bi.x)]*bw.x+bones[int(bi.y)]*bw.y+bones[int(bi.z)]*bw.z+bones[int(bi.w)]*bw.w;}
  `;
  // hull > 0 draws the shape again a little behind itself, swollen by that many pixels: the outer ink line.
  const swell=`if(hull>0.){vec2 q=(normalMatrix*pn).xy;gl_Position.xy+=normalize(q+.0001)*hull*2./view*gl_Position.w;gl_Position.z+=BEHIND;}`;
  const view={value:[448,448]},pen={value:3},time={value:0};
  function material(o,uniforms,vertex,fragment,hull){
    const m=new T.ShaderMaterial({defines:{BEHIND:'.012',...o.defines},side:hull||o.double?2:0,
      uniforms:{...uniforms,marks:{value:marks},view,pen,time,hull:hull?pen:{value:0}},vertexShader:vertex,fragmentShader:fragment});
    return m;
  }
  const inkFragment='void main(){gl_FragColor=vec4(.082,.047,.039,1.);}';

  // ---------- fur characters ----------
  const furVertex=`${skinned}
    uniform float hull,vest;uniform vec2 view;attribute vec4 paint;attribute vec4 part;
    varying vec3 rest,rn,vn;varying vec4 fp,fq;
    void main(){
      mat4 m=rig();vec3 p=position+normal*(vest>0.?3.6*smoothstep(-2.,2.,part.y):0.);
      vec3 pn=normalize(mat3(m)*normal);
      rest=position;rn=normal;vn=normalMatrix*pn;fp=paint;fq=part;
      gl_Position=projectionMatrix*modelViewMatrix*(m*vec4(p,1.));
      ${swell}
    }`;
  const furFragment=`
    uniform sampler2D marks,face;uniform vec3 base,dark,pale,inner,cap1,cap2;uniform float pen,vest;uniform vec2 faceBox;uniform vec2 vestKind;
    varying vec3 rest,rn,vn;varying vec4 fp,fq;
    ${common}
    void main(){
      vec3 n=normalize(vn);vec4 t=strokes(rest,normalize(rn),.0044);
      float rag=(t.b-MEAN)*26.;
      vec3 c=base;
      c=mix(c,dark,cut(fp.y+rag*.16)*.86);
      c=mix(c,pale,cut(fp.x+rag));
      c=mix(c,inner,cut(fp.z+rag*.12));
      float wool=vest>0.?cut(fq.y):0.;
      if(wool>0.){
        vec3 w=cap1;
        if(vestKind.x>2.5){ // track suit: white piping and a zip
          float arm=smoothstep(60.,64.,abs(rest.x)),y=rest.y-vestKind.y;
          float line=max((1.-smoothstep(1.4,2.4,abs(abs(y-3.)-4.)))*step(0.,rest.z)*arm,(1.-smoothstep(1.4,2.4,abs(abs(abs(rest.x)-58.)-4.)))*(1.-arm));
          w=mix(w,cap2,max(line,(1.-smoothstep(1.2,2.2,abs(rest.x-9.)))*step(0.,rest.z)*(1.-arm)));
        }else if(vestKind.x>1.5)w=mix(w,dusk(w,.4),1.-smoothstep(.8,1.8,abs(abs(rest.x)-4.))*1.);
        else if(vestKind.x<.5){float z=abs(fract((rest.x+rest.z)*.055)-.5)*13.;w=mix(w,cap2,cut(2.7-abs(mod(rest.y+z,21.)-10.)));}
        else{float row=floor(rest.y/24.);vec2 q=vec2(mod(rest.x+row*12.,26.)-13.,mod(rest.y,24.)-12.);float r=length(q);
          w=mix(w,vec3(.082,.047,.039),cut(9.6-r));w=mix(w,cap2,cut(7.4-r));w=mix(w,vec3(.082,.047,.039),cut(1.6-length(vec2(abs(q.x)-2.9,q.y))));}
        c=mix(c,w,wool);
      }
      c=cel(c,n,t,mix(fp.w,1.,fq.w*1.6),1.05,fq.w);
      if(fq.x>.5){
        vec2 uv=vec2(.5-fq.z/faceBox.y,.5+(rest.y-faceBox.x)/faceBox.y);
        if(abs(uv.x-.5)<.49&&abs(uv.y-.5)<.49){vec4 f=texture2D(face,uv);c=mix(c,f.rgb/max(f.a,.001),f.a);}
      }
      float ink=contour(n,pen*.62);
      if(vest>0.)ink=max(ink,1.-smoothstep(.8,1.8,abs(fq.y)));
      gl_FragColor=vec4(mix(c,vec3(.082,.047,.039),ink),1.);
    }`;
  // Joints: {name:[parent,[x,y,z]]} in the rest pose.
  function* characterSteps(joints,volumes,look,o={}){
    const names=Object.keys(joints),data=yield* meshSteps(volumes,o.step||3.6),n=data.count;
    const bi=new Float32Array(n*4),bw=new Float32Array(n*4),paint=new Float32Array(n*4),part=new Float32Array(n*4);
    const w=new Float64Array(names.length),order=names.map((_,i)=>i);
    for(const s of volumes)s.id=names.indexOf(s.bone);
    for(let v=0;v<n;v++){
      if(v%60===0)yield;
      const x=data.pos[v*3],y=data.pos[v*3+1],z=data.pos[v*3+2],N=data.normal.subarray(v*3,v*3+3);
      w.fill(0);
      const solid=data.lists[v].filter(s=>!s.cut),ds=solid.map(s=>distance(s,x,y,z)),m=Math.min(...ds);
      ds.forEach((d,i)=>{const s=solid[i];w[s.id]=Math.max(w[s.id],Math.exp((m-d)/(s.soft||7)));});
      const top=order.slice().sort((a,b)=>w[b]-w[a]).slice(0,4),sum=top.reduce((a,i)=>a+w[i],0);
      top.forEach((i,j)=>{bi[v*4+j]=i;bw[v*4+j]=w[i]/sum;});
      const q=o.paint(x,y,z,N,names[top[0]]);
      paint.set([q.pale??-99,q.stripe??-99,q.inner??-99,data.shade[v]],v*4);
      part.set([q.face?1:0,q.vest??-99,q.around||0,q.lift||0],v*4); // around = distance round the head from the nose
    }
    const g=new Geometry();
    g.setAttribute('position',attr(data.pos,3));g.setAttribute('normal',attr(data.normal,3));
    g.setAttribute('bi',attr(bi,4));g.setAttribute('bw',attr(bw,4));g.setAttribute('paint',attr(paint,4));g.setAttribute('part',attr(part,4));
    g.setIndex(data.index);
    const bone={},root=new T.Group(),mats=names.map(()=>new Matrix4()),inv=names.map(()=>new Matrix4());
    names.forEach((name,i)=>{
      const [parent,p]=joints[name],b=bone[name]=new T.Group(),q=parent?joints[parent][1]:[0,0,0];
      b.home=[p[0]-q[0],p[1]-q[1],p[2]-q[2]];b.position.set(...b.home);
      (parent?bone[parent]:root).add(b);inv[i].makeTranslation(-p[0],-p[1],-p[2]);
    });
    const U={bones:{value:mats},base:{value:rgb(look.b)},dark:{value:rgb(look.s)},pale:{value:rgb(look.l)},inner:{value:rgb(look.ear)},
      cap1:{value:[0,0,0]},cap2:{value:[1,1,1]},vest:{value:0},vestKind:{value:[0,0]},face:{value:null},faceBox:{value:o.face||[0,1]}};
    const defines={BONES:names.length,BEHIND:'.012'},group=new T.Group();
    for(const hull of [0,1]){
      const m=new T.Mesh(g,material({defines},U,furVertex,hull?inkFragment:furFragment,hull));
      m.frustumCulled=false;group.add(m);
    }
    group.add(root);
    return {group,root,bone,uniforms:U,
      pose(){group.updateMatrixWorld(true);const back=new Matrix4().copy(group.matrixWorld).invert();
        names.forEach((name,i)=>mats[i].multiplyMatrices(back,bone[name].matrixWorld).multiply(inv[i]));}};
  }

  // ---------- props and buildings: many painted pieces baked into one mesh ----------
  const propVertex=`
    uniform float hull,time;uniform vec2 view;attribute vec3 tint;attribute vec4 fin;attribute vec3 round;
    varying vec3 rest,rn,vn,col;varying vec4 fq;varying vec2 st;
    void main(){rest=position;rn=normal;vn=normalMatrix*normal;col=tint;fq=fin;st=uv;
      vec3 pn=round,p=position;
      p.z+=fin.w*sin(time*2.3+p.x*.055);p.y+=fin.w*.25*sin(time*3.1+p.x*.04); // cloth in the wind
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      if(fin.y>.5&&hull>0.){gl_Position=vec4(2.,2.,2.,1.);return;}
      ${swell}}`;
  const propFragment=`
    uniform sampler2D marks,map;uniform float pen,time,mapped,grain,rough;
    varying vec3 rest,rn,vn,col;varying vec4 fq;varying vec2 st;
    ${common}
    void main(){
      vec3 n=normalize(vn);if(!gl_FrontFacing)n=-n;
      vec4 t=strokes(rest,normalize(rn),grain);
      vec3 c=col;
      if(mapped>.5){vec4 m=texture2D(map,st);if(m.a>.5)c=m.rgb/m.a;}
      c=fq.x>.5?c*(1.+.045*sin(time*5.+rest.x)+.03*sin(time*11.)):mapped>.5?mix(dusk(c,.2),c,cut(n.y*.6+n.z-.3)):cel(c,n,t,fq.z,rough,0.);
      gl_FragColor=vec4(mix(c,vec3(.082,.047,.039),fq.x+fq.y+mapped>.5?0.:contour(n,pen*.5)),1.);
    }`;
  const tmp=new Vector3();
  class Batch{
    constructor(){this.p=[];this.n=[];this.t=[];this.f=[];this.r=[];this.uv=[];this.i=[];}
    // o: at, turn (Euler), size, glow (unlit and flickering), plain (no outer ink), shade
    add(geometry,color,o={}){
      const g=new T.Group();g.position.set(...(o.at||[0,0,0]));g.rotation.set(...(o.turn||[0,0,0]),o.order||'XYZ');
      const s=o.size||1;Array.isArray(s)?g.scale.set(...s):g.scale.set(s,s,s);g.updateMatrixWorld();
      const P=geometry.attributes.position,N=geometry.attributes.normal,V=geometry.attributes.uv,S=geometry.attributes.shade,at=this.p.length/3;
      const c=rgb(color),e=g.matrixWorld.elements,det=g.matrixWorld.determinant()<0,sc=g.scale,soft=new Map(),key=i=>`${P.getX(i).toFixed(2)},${P.getY(i).toFixed(2)},${P.getZ(i).toFixed(2)}`;
      const turn=(x,y,z)=>{tmp.set(e[0]*x/sc.x**2+e[4]*y/sc.y**2+e[8]*z/sc.z**2,e[1]*x/sc.x**2+e[5]*y/sc.y**2+e[9]*z/sc.z**2,e[2]*x/sc.x**2+e[6]*y/sc.y**2+e[10]*z/sc.z**2).normalize();return [tmp.x,tmp.y,tmp.z];};
      for(let i=0;i<P.count;i++){
        tmp.set(P.getX(i),P.getY(i),P.getZ(i)).applyMatrix4(g.matrixWorld);this.p.push(tmp.x,tmp.y,tmp.z);
        const cloth=o.sway?o.sway[1]*Math.max(0,o.sway[0]-tmp.y)/20:0,q=turn(N.getX(i),N.getY(i),N.getZ(i));this.n.push(...q);
        if(geometry.smooth)this.r.push(...q);else{const k=key(i),a=soft.get(k)||[0,0,0];soft.set(k,[a[0]+q[0],a[1]+q[1],a[2]+q[2]]);}
        this.t.push(...c);this.f.push(o.glow?1:0,o.plain?1:0,o.shade??(S?S.getX(i):1),cloth);this.uv.push(V?V.getX(i):0,V?V.getY(i):0);
      }
      if(!geometry.smooth)for(let i=0;i<P.count;i++){const a=soft.get(key(i)),l=Math.hypot(...a)||1;this.r.push(a[0]/l,a[1]/l,a[2]/l);}
      const ix=geometry.index;
      for(let i=0;i<(ix?ix.count:P.count);i+=3){const q=[0,1,2].map(j=>at+(ix?ix.getX(i+j):i+j));if(det)q.reverse();this.i.push(...q);}
      return this;
    }
    build(o={}){
      const g=new Geometry();
      for(const [k,d,n] of [['position',this.p,3],['normal',this.n,3],['tint',this.t,3],['fin',this.f,4],['round',this.r,3],['uv',this.uv,2]])g.setAttribute(k,attr(d,n));
      g.setIndex(this.i);
      const U={map:{value:o.map||null},mapped:{value:o.map?1:0},grain:{value:o.grain??.0045},rough:{value:o.rough??1.05}},group=new T.Group();
      for(const hull of [0,1]){const m=new T.Mesh(g,material({double:!hull},U,propVertex,hull?inkFragment:propFragment,hull));m.frustumCulled=false;group.add(m);}
      group.uniforms=U;return group;
    }
  }
  function carve(list,step=3.6){
    const d=mesh(list,step),g=new Geometry();
    g.setAttribute('position',attr(d.pos,3));g.setAttribute('normal',attr(d.normal,3));g.setAttribute('shade',attr(d.shade,1));g.setIndex(d.index);return g;
  }
  // A flat outline with thickness. pts run counter-clockwise and must be star-shaped around their centre.
  function slab(pts,depth){
    const g=new Geometry(),p=[],n=[],uv=[],ix=[],N=pts.length,xs=pts.map(q=>q[0]),ys=pts.map(q=>q[1]);
    const x0=Math.min(...xs),y0=Math.min(...ys),w=Math.max(...xs)-x0,h=Math.max(...ys)-y0,cx=xs.reduce((a,b)=>a+b)/N,cy=ys.reduce((a,b)=>a+b)/N;
    for(const s of [1,-1]){
      const b=p.length/3;
      for(const [x,y] of [[cx,cy],...pts]){p.push(x,y,s*depth/2);n.push(0,0,s);uv.push((x-x0)/w,(y-y0)/h);}
      for(let i=0;i<N;i++){const a=b+1+i,c=b+1+(i+1)%N;s>0?ix.push(b,a,c):ix.push(b,c,a);}
    }
    for(let i=0;i<N;i++){
      const [x,y]=pts[i],[X,Y]=pts[(i+1)%N],l=Math.hypot(X-x,Y-y)||1,b=p.length/3;
      for(const [a,c,z] of [[x,y,1],[X,Y,1],[X,Y,-1],[x,y,-1]]){p.push(a,c,z*depth/2);n.push((Y-y)/l,(x-X)/l,0);uv.push(0,0);}
      ix.push(b,b+2,b+1,b,b+3,b+2);
    }
    g.setAttribute('position',attr(p,3));g.setAttribute('normal',attr(n,3));g.setAttribute('uv',attr(uv,2));g.setIndex(ix);return g;
  }
  const tube=(pts,r,n=20)=>new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new Vector3(...p))),n,r,8,false);

  // ---------- camera ----------
  const stage=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,1,4000);
  // Draws a model into the shared WebGL canvas. box = {l,r,t,b} around the feet in model units, px = pixels per unit.
  function shoot(model,box,px,pitch,ink){
    const w0=box.r-box.l,h0=box.t+box.b,q=Math.min(px,1400/w0,1400/h0),w=Math.max(8,Math.round(w0*q)),h=Math.max(8,Math.round(h0*q));
    host.reserve(w,h);
    view.value=[w,h];pen.value=Math.max(1.1,ink*q);time.value=G.t;
    camera.left=box.l;camera.right=box.r;camera.top=box.t;camera.bottom=-box.b;
    camera.position.set(0,1600*Math.sin(pitch),1600*Math.cos(pitch));camera.lookAt(0,0,0);camera.updateProjectionMatrix();
    renderer.setViewport(0,0,w,h);renderer.setScissor(0,0,w,h);
    stage.add(model);renderer.render(stage,camera);stage.remove(model);
    return {w,h,sy:canvas.height-h};
  }
  return {T,Vector3,Geometry,attr,field,cap,egg,spike,mesh,meshSteps,distance,characterSteps,finish,Batch,carve,slab,tube,shoot,canvas,rgb,gl:renderer.getContext()};
})();
