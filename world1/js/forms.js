// Turns the outlines of the painted art into solid, rounded forms, and joins them into figures that can move.
// Coordinates are those of the drawings (x right, y down, feet at 0,0) plus z toward the camera.
window.Forms=(()=>{
  const K=window.Sculpt;
  if(!K||!window.Models)return null;
  const {T,cap,egg,spike,carve,Batch,Geometry,attr}=K,INKC='#150c0a';
  const v=(x,y,z=0)=>[x,-y,z];
  // A path string, or a list of points, as an even run of points.
  const known=new Map();
  function outline(d,n){
    if(typeof d!=='string')return d;
    const key=d+'|'+(n||'');if(known.has(key))return known.get(key);
    const p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('d',d);
    const L=p.getTotalLength(),k=n||clamp(Math.round(L/4.5),14,150),o=[];
    for(let i=0;i<k;i++){const q=p.getPointAtLength(i/(d.trim().toUpperCase().endsWith('Z')?k:k-1)*L);o.push([q.x,q.y]);}
    if(known.size>400)known.clear();
    known.set(key,o);return o;
  }
  const inside=(p,x,y)=>{let k=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const [a,b]=p[i],[c,d]=p[j];if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)k=!k;}return k;};
  function nearest(p,x,y){let best=1e9,o=[x,y];for(let i=0,j=p.length-1;i<p.length;j=i++){const [a,b]=p[j],[c,d]=p[i],X=c-a,Y=d-b,t=clamp(((x-a)*X+(y-b)*Y)/(X*X+Y*Y||1),0,1),u=a+X*t,w=b+Y*t,q=(x-u)**2+(y-w)**2;if(q<best){best=q;o=[u,w];}}return o;}
  // Which grid points lie inside, and where the ones just outside slide to on the outline.
  function lattice(pts,step){
    const xs=pts.map(q=>q[0]),ys=pts.map(q=>q[1]),x0=Math.min(...xs)-step*1.03,y0=Math.min(...ys)-step*1.07;
    const nx=Math.ceil((Math.max(...xs)-x0)/step)+2,ny=Math.ceil((Math.max(...ys)-y0)/step)+2,on=new Uint8Array(nx*ny);
    for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)on[i+j*nx]=inside(pts,x0+i*step,y0+j*step)?1:0;
    return {x0,y0,nx,ny,on,step};
  }
  // A balloon with exactly this outline. depth = how far it bulges to each side; round .5 = a soft pillow, .25 = a box with rounded rims.
  function puff(d,depth,o={}){
    const pts=outline(d),xs=pts.map(q=>q[0]),ys=pts.map(q=>q[1]),w=Math.max(...xs)-Math.min(...xs),h=Math.max(...ys)-Math.min(...ys);
    const L=lattice(pts,o.step||clamp(Math.sqrt(w*h)/24,1.1,7)),{nx,ny,on,x0,y0,step}=L,u=new Float32Array(nx*ny);
    for(let k=0;k<70;k++){let top=0;for(let j=1;j<ny-1;j++)for(let i=1;i<nx-1;i++){const q=i+j*nx;if(on[q]){const e=(u[q-1]+u[q+1]+u[q-nx]+u[q+nx]+1)/4-u[q];u[q]+=e*1.75;top=Math.max(top,Math.abs(e));}}if(top<.002)break;}
    let m=1e-6;for(const a of u)m=Math.max(m,a);
    const pw=o.round??.5,H=u.map(a=>a>0?depth*(a/m)**pw:0),z0=o.z||0,P=[],N=[],ix=[],id=new Int32Array(nx*ny).fill(-1),back=new Int32Array(nx*ny).fill(-1);
    const at=(i,j)=>H[clamp(i,0,nx-1)+clamp(j,0,ny-1)*nx];
    const used=(i,j)=>{const a=i+j*nx;return on[a]||on[a+1]||on[a+nx]||on[a+nx+1];};
    const node=(i,j)=>{
      const q=i+j*nx;if(id[q]>=0)return;const x=x0+i*step,y=y0+j*step;id[q]=P.length/3;
      if(on[q]){
        let a=(at(i-1,j)-at(i+1,j))/(2*step),b=(at(i,j+1)-at(i,j-1))/(2*step);const l=Math.hypot(a,b,1);
        P.push(x,-y,z0+H[q]);N.push(a/l,b/l,1/l);back[q]=P.length/3;P.push(x,-y,z0-H[q]*(o.back??1));N.push(a/l,b/l,-1/l);
      }else{const [a,b]=nearest(pts,x,y),l=Math.hypot(a-x,b-y)||1;P.push(a,-b,z0);N.push((x-a)/l,(b-y)/l,0);back[q]=id[q];}
    };
    for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++)if(used(i,j)){
      node(i,j);node(i+1,j);node(i,j+1);node(i+1,j+1);const q=i+j*nx,a=q,b=q+1,c=q+nx+1,e=q+nx;
      ix.push(id[a],id[e],id[c],id[a],id[c],id[b],back[a],back[c],back[e],back[a],back[b],back[c]);
    }
    const g=new Geometry();g.setAttribute('position',attr(P,3));g.setAttribute('normal',attr(N,3));g.setIndex(ix);g.smooth=true;
    const f=(x,y,side=1)=>{const a=clamp((x-x0)/step,0,nx-1.01),b=clamp((y-y0)/step,0,ny-1.01),i=a|0,j=b|0,s=a-i,t=b-j,q=i+j*nx;return z0+side*((H[q]*(1-s)+H[q+1]*s)*(1-t)+(H[q+nx]*(1-s)+H[q+nx+1]*s)*t);};
    return {g,z:f,pts};
  }
  // A thin layer lying on a form: belly fur, a patch, a shadow.
  function decal(b,on,d,col,o={}){
    const pts=outline(d),xs=pts.map(q=>q[0]),ys=pts.map(q=>q[1]),off=o.off??.7,L=lattice(pts,o.step||clamp((Math.max(...xs)-Math.min(...xs)+Math.max(...ys)-Math.min(...ys))/36,.7,5)),P=[],N=[],ix=[],id=new Int32Array(L.nx*L.ny).fill(-1),{nx,ny,step}=L;
    const node=(i,j)=>{const q=i+j*nx;if(id[q]>=0)return id[q];let x=L.x0+i*step,y=L.y0+j*step;if(!L.on[q])[x,y]=nearest(pts,x,y);
      const e=1.5,a=(on.z(x-e,y)-on.z(x+e,y))/(2*e),c=(on.z(x,y+e)-on.z(x,y-e))/(2*e),l=Math.hypot(a,c,1);P.push(x+a/l*off,-y+c/l*off,on.z(x,y)+off);N.push(a/l,c/l,1/l);return id[q]=P.length/3-1;};
    for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){const q=i+j*nx;if(L.on[q]||L.on[q+1]||L.on[q+nx]||L.on[q+nx+1]){const a=node(i,j),c=node(i+1,j),e=node(i+1,j+1),f=node(i,j+1);ix.push(a,f,e,a,e,c);}}
    const g=new Geometry();g.setAttribute('position',attr(P,3));g.setAttribute('normal',attr(N,3));g.setIndex(ix);g.smooth=true;
    b.add(g,col,{plain:true,...o,at:undefined});
    if(o.line!==0)trace(b,on,[...pts,pts[0]],INKC,o.line||1.8,off);
  }
  // A cord following a form.
  function trace(b,on,d,col,w=2,off=.6,o={}){
    const p=outline(d);b.add(K.tube(p.map(([x,y])=>v(x,y,on.z(x,y)+off)),w/2,clamp(p.length*2,8,200)),col,{plain:true,...o});
  }
  const arc=(x,y,r,a,e,n=10,ry=r)=>Array.from({length:n+1},(_,i)=>{const q=a+(e-a)*i/n;return [x+Math.cos(q)*r,y+Math.sin(q)*ry];});
  const ball=(b,col,x,y,z,rx,ry=rx,rz=rx,o)=>b.add(BALL,col,{at:v(x,y,z),size:[rx,ry,rz],...o});
  const BALL=new T.SphereGeometry(1,20,14);
  const cord=(b,col,pts,w,o)=>b.add(K.tube(pts.map(p=>v(...p)),w/2,Math.max(6,pts.length*5)),col,o);
  const block=(b,col,x,y,z,w,h,d,o={})=>b.add(new T.BoxGeometry(w,h,d),col,{...o,at:v(x,y,z)});
  // An eye with real depth: white, iris or pupil, and a glint.
  function eye(b,x,y,z,rx,ry,o={}){
    ball(b,o.white||'#ffffff',x,y,z,rx,ry,rx*.55);const [dx,dy,pr,ph]=o.pupil||[rx*.25,0,rx*.5,ry*.6];
    ball(b,o.col||'#0d0808',x+dx,y+dy,z+rx*.42,pr,ph,rx*.3,{plain:true});if(o.glint!==0)ball(b,'#ffffff',x+dx+pr*.3,y+dy-ph*.45,z+rx*.68,pr*.34,ph*.3,rx*.1,{plain:true,glow:true});
  }

  // A soft limb, rebuilt every frame along its points.
  class Rope{
    constructor(col,w,o={}){
      this.n=o.n||14;this.k=9;this.w=typeof w==='function'?w:()=>w/2;const rows=this.n+1+4,g=this.g=new Geometry(),zero=new Float32Array(rows*this.k*3),ix=[];
      for(let i=0;i<rows-1;i++)for(let j=0;j<this.k;j++){const a=i*this.k+j,b=i*this.k+(j+1)%this.k,c=a+this.k,d=b+this.k;ix.push(a,d,b,a,c,d);}
      const b=new Batch();b.p=[...zero];b.n=[...zero];b.r=[...zero];b.uv=Array(rows*this.k*2).fill(0);const q=K.rgb(col);for(let i=0;i<rows*this.k;i++){b.t.push(...q);b.f.push(o.glow?1:0,o.plain?1:0,1,0);}b.i=ix;
      this.mesh=b.build();
    }
    set(pts){
      const A=this.mesh.children[0].geometry.attributes,P=pts.map(p=>v(...p)),n=this.n,m=P.length-1;
      const at=t=>{const f=clamp(t,0,1)*m,i=Math.min(m-1,f|0),u=f-i,a=P[Math.max(0,i-1)],b=P[i],c=P[i+1],d=P[Math.min(m,i+2)];return b.map((q,k)=>q+.5*u*(c[k]-a[k]+u*(2*a[k]-5*q+4*c[k]-d[k]+u*(3*(q-c[k])+d[k]-a[k]))));};
      let row=0;const ring=(c,t,r,cap)=>{
        let s=[-t[1],t[0],0],l=Math.hypot(...s);if(l<.05){s=[1,0,0];l=1;}s=s.map(q=>q/l);const w=[t[1]*s[2]-t[2]*s[1],t[2]*s[0]-t[0]*s[2],t[0]*s[1]-t[1]*s[0]];
        for(let j=0;j<this.k;j++){const a=-j/this.k*6.2832,x=Math.cos(a),y=Math.sin(a),e=s.map((q,k)=>q*x+w[k]*y),i=row*this.k+j,N=e.map((q,k)=>q*(1-Math.abs(cap))+t[k]*cap);A.position.setXYZ(i,c[0]+e[0]*r,c[1]+e[1]*r,c[2]+e[2]*r);A.normal.setXYZ(i,...N);A.round.setXYZ(i,...N);}row++;};
      for(let i=0;i<=n;i++){
        const t=i/n,c=at(t),a=at(t-.02),b=at(t+.02),d=b.map((q,k)=>q-a[k]),l=Math.hypot(...d)||1,T_=d.map(q=>q/l),r=this.w(t);
        if(!i){ring(c.map((q,k)=>q-T_[k]*r),T_,.01,-1);ring(c.map((q,k)=>q-T_[k]*r*.7),T_,r*.71,-.7);}
        ring(c,T_,r,0);
        if(i===n){ring(c.map((q,k)=>q+T_[k]*r*.7),T_,r*.71,.7);ring(c.map((q,k)=>q+T_[k]*r),T_,.01,1);}
      }
      A.position.needsUpdate=A.normal.needsUpdate=A.round.needsUpdate=true;
    }
  }
  class Figure{
    constructor(box,o={}){this.box=box;this.group=new T.Group();this.root=new T.Group();this.group.add(this.root);this.j={};this.pitch=o.pitch??.16;this.yaw=o.yaw??-.2;this.ink=o.ink||2.3;this.s={};this.r={};}
    joint(n,p,x=0,y=0,z=0){const g=new T.Group(),at=p?this.j[p].at:[0,0,0];g.at=[x,y,z];g.home=v(x-at[0],y-at[1],z-at[2]);g.position.set(...g.home);(p?this.j[p]:this.root).add(g);return this.j[n]=g;}
    // Pieces are written in drawing coordinates and handed to the joint that carries them.
    skin(joint,name,fn){const b=new Batch();fn(b);const m=b.build(),q=this.j[joint];m.position.set(-q.at[0],q.at[1],-q.at[2]);q.add(m);if(name)this.s[name]=m;return m;}
    rope(joint,name,col,w,o){const r=new Rope(col,w,o),q=this.j[joint];r.mesh.position.set(-q.at[0],q.at[1],-q.at[2]);q.add(r.mesh);this.r[name]=r;return r;}
    move(n,dx=0,dy=0,rot=0,rx=0,ry=0){const g=this.j[n];g.position.set(g.home[0]+dx,g.home[1]-dy,g.home[2]);g.rotation.set(rx,ry,-rot);}
    show(o){for(const n in o)if(this.s[n])this.s[n].visible=!!o[n];}
    draw(c,x,y,s,flip){this.root.rotation.y=this.yaw;Models.composite(c,this,x,y,s,this.box,this.pitch,this.ink,flip);}
  }
  // Townsfolk and carts repeat a short cycle, so each moment of it is rendered once and kept.
  const films=new Map();let filmed=0;
  function film(c,id,i,x,y,s,box,flip,render){
    const m=c.getTransform(),px=[1.5,2,2.6,3.4,4.5,6,8][Math.max(0,[1.5,2,2.6,3.4,4.5,6].findIndex(q=>q>=Math.hypot(m.a,m.b)*s))]||8,key=id+'@'+px;
    let f=films.get(key);if(f)films.delete(key);else f={};films.set(key,f);
    if(!f[i]){
      const w=Math.round((box.r-box.l)*px),h=Math.round((box.t+box.b)*px),k=f[i]=document.createElement('canvas');k.width=w;k.height=h;
      const M=render(),r=K.shoot(M.group,box,px,M.pitch,M.ink);k.getContext('2d').drawImage(K.canvas,0,r.sy,r.w,r.h,0,0,w,h);filmed+=w*h;
      while(filmed>14e6&&films.size>1){const [n,old]=films.entries().next().value;for(const j in old){filmed-=old[j].width*old[j].height;old[j].width=0;}films.delete(n);}
    }
    c.save();c.translate(x,y);c.scale(s*(flip?-1:1),s);c.imageSmoothingQuality='high';c.drawImage(f[i],box.l,-box.t,box.r-box.l,box.t+box.b);c.restore();
  }
  // Registers a figure and returns a drawing function with the painted one behind it.
  const figures={};
  const load=(id,make)=>Models.plan(id,function*(){const F=yield* make();figures[id]=F;return F;});
  const hook=(id,painted,draw)=>(...a)=>{const [c,,,s]=a;return Models.use(id,c,s)?Models.attempt(()=>draw(figures[id],...a),()=>painted(...a)):painted(...a);};
  const halo=(c,x,y,r,col,a=1)=>{c.save();c.globalAlpha*=a;c.globalCompositeOperation='lighter';const g=c.createRadialGradient(x,y,1,x,y,r);g.addColorStop(0,col);g.addColorStop(1,'#00000000');c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);c.restore();};
  return {v,outline,puff,decal,trace,arc,ball,cord,block,eye,Rope,Figure,film,films,load,hook,figures,halo,cap,egg,spike,INKC};
})();
