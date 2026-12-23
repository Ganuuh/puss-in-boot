const P=require('./png.js'),os=require('os');
const D=os.homedir()+'/Downloads/';
const sheets=[['Scruffy Orange Kitten Pose Sheet.png',['sit','walk1','walk2','hit','duck','sleep'],3],['Chibi Rogue Cat Animation Sprite Sheet.png',['b_idle','b_walk1','b_walk2','b_hit','b_duck','b_out'],3],['Four Expressive Orange Cat Portraits.png',['f_happy','f_angry','f_sad','f_smug'],4]];
for(const[f,names,cols]of sheets){const im=P.read(D+f),{w,h,d}=im,N=w*h;console.log(f,w,h,'corner',d.slice(0,3).join());
 const gr=i=>d[i*4+1]-Math.max(d[i*4],d[i*4+2]);
 const m=new Uint8Array(N);let q=[];for(let i=0;i<N;i++)if(gr(i)>150){m[i]=1;q.push(i)}
 for(let s=2;s<7;s++){const n=[];for(const i of q)for(const j of[i-1,i+1,i-w,i+w])if(j>=0&&j<N&&!m[j]&&gr(j)>10){m[j]=s;n.push(j)}q=n}
 for(let i=0;i<N;i++){if(!m[i])continue;const g=gr(i),a=Math.max(0,Math.min(1,1-(g-8)/215));if(a<.06){d[i*4]=d[i*4+1]=d[i*4+2]=d[i*4+3]=0;continue}
  const r=d[i*4]/a,b=d[i*4+2]/a,G=(d[i*4+1]-(1-a)*250)/a;d[i*4]=r;d[i*4+2]=b;d[i*4+1]=Math.min(Math.max(G,0),Math.max(r,b));d[i*4+3]=a*255}
 let ff=[];const e=new Uint8Array(N);for(let i=0;i<N;i++)if(d[i*4+3]<250){e[i]=1;ff.push(i)}
 for(let s=0;s<10;s++){const n=[];for(const i of ff)for(const j of[i-1,i+1,i-w,i+w])if(j>=0&&j<N&&!e[j]){e[j]=1;n.push(j)}ff=n}
 for(let i=0;i<N;i++)if(e[i]&&d[i*4+3]){const r=d[i*4],b=d[i*4+2];d[i*4+1]=Math.min(d[i*4+1],Math.max(r*.8,b))}
 const L=new Int32Array(N),cs=[];for(let i=0;i<N;i++){if(L[i]||d[i*4+3]<20)continue;const id=cs.length+1,c={n:0,x0:w,x1:0,y0:h,y1:0};L[i]=id;const st=[i];while(st.length){const k=st.pop(),x=k%w,y=k/w|0;c.n++;c.x0=Math.min(c.x0,x);c.x1=Math.max(c.x1,x);c.y0=Math.min(c.y0,y);c.y1=Math.max(c.y1,y);for(const j of[k-1,k+1,k-w,k+w])if(j>=0&&j<N&&!L[j]&&d[j*4+3]>=20){L[j]=id;st.push(j)}}cs.push(c)}
 const big=cs.map((c,i)=>({...c,id:i+1})).filter(c=>c.n>5000);console.log('big',big.length,'small',cs.length-big.length);
 const H=h/(names.length/cols);big.sort((a,b)=>((a.y0+a.y1)/2/H|0)-((b.y0+b.y1)/2/H|0)||a.x0-b.x0);
 big.forEach((c,k)=>{const x0=c.x0-2,y0=c.y0-2,W=c.x1-c.x0+5,Hh=c.y1-c.y0+5,o=new Uint8ClampedArray(W*Hh*4);for(let y=0;y<Hh;y++)for(let x=0;x<W;x++){const X=x+x0,Y=y+y0;if(X<0||Y<0||X>=w||Y>=h)continue;const i=Y*w+X;if(L[i]===c.id||(L[i]===0&&d[i*4+3]>0)){for(let q=0;q<4;q++)o[(y*W+x)*4+q]=d[i*4+q]}}P.write(names[k]+'.png',{w:W,h:Hh,d:o});console.log(names[k],W,Hh)})}
