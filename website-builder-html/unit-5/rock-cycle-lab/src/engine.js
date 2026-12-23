const mix=(a,b,t)=>a+(b-a)*t, seg=(t,a,b)=>Math.min(1,Math.max(0,(t-a)/(b-a))), ease=t=>t*t*(3-2*t);
const R=i=>{const x=Math.sin(i*127.1+11.7)*43758.5453;return x-Math.floor(x)}, N=n=>[...Array(n).keys()];
/* Realistic scenes. Everything is lit from the upper left. Units are 640 x 250, drawn at 2x. */
const K=2,W=640,H=250,TEX={};
const cv=(w,h)=>{const c=document.createElement('canvas');c.width=Math.ceil(w);c.height=Math.ceil(h);return c};
const cx=c=>c.getContext('2d',{willReadFrequently:false});
async function loadTex(){await Promise.all(Object.entries(TEXDATA).map(async([k,src])=>{const im=new Image();im.src=src;await im.decode();const c=cv(im.width,im.height),g=c.getContext('2d',{willReadFrequently:true});g.drawImage(im,0,0);TEX[k]={im,w:im.width,h:im.height,d:g.getImageData(0,0,im.width,im.height).data}}))}
const layer=f=>{const c=cv(W*K,H*K),g=cx(c);g.scale(K,K);f(g);return c};
// Draw many shapes, then blur them together once. Blurring each one is far too slow.
const soft=(g,px,f)=>{const c=cv(W,H);f(cx(c));g.save();g.filter=`blur(${px*K}px)`;g.drawImage(c,0,0,W,H);g.restore()};
const poly=(g,p)=>{g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath()};
// Add small natural bumps to an outline.
const rough=(p,amp,n=3,seed=1)=>{for(let k=0;k<n;k++){const o=[];p.forEach((a,i)=>{const b=p[(i+1)%p.length],l=Math.hypot(b[0]-a[0],b[1]-a[1]),r=(R(seed+i*3.7+k*91)-.5)*Math.min(amp,l*.22);o.push(a,[(a[0]+b[0])/2+(b[1]-a[1])/l*r,(a[1]+b[1])/2-(b[0]-a[0])/l*r])});p=o;amp*=.6}return p};
const fillTex=(g,t,s=.5)=>{const p=g.createPattern(TEX[t].im,'repeat');p.setTransform(new DOMMatrix().scale(s));return p};
const lin=(g,x0,y0,x1,y1,...st)=>{const l=g.createLinearGradient(x0,y0,x1,y1);st.forEach(([o,c])=>l.addColorStop(o,c));return l};
// Build a solid rock: flat faces from planes, surface detail from the scan, then light it.
function bakeRock(pts,{tex,ts=1,faces=14,slope=1.1,bump=.05,seed=1,edge=5,tint=[1,1,1],k=.35,cap=0}={}){
 const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]),x0=Math.min(...xs)-6,y0=Math.min(...ys)-6,w=Math.ceil((Math.max(...xs)+6-x0)*K),h=Math.ceil((Math.max(...ys)+6-y0)*K);
 const c=cv(w,h),g=c.getContext('2d',{willReadFrequently:true});g.scale(K,K);g.translate(-x0,-y0);g.fillStyle='#000';poly(g,rough(pts,edge,3,seed));g.fill();
 const im=g.getImageData(0,0,w,h),D=im.data,T=TEX[tex],hh=new Float32Array(w*h),cxm=(Math.min(...xs)+Math.max(...xs))/2,cym=(Math.min(...ys)+Math.max(...ys))/2,sz=Math.min(w,h)/K;
 let area=0;pts.forEach((a,i)=>{const b=pts[(i+1)%pts.length];area+=a[0]*b[1]-b[0]*a[1]});const sg=area>0?1:-1,pl=[];
 pts.forEach((a,i)=>{const b=pts[(i+1)%pts.length],l=Math.hypot(b[0]-a[0],b[1]-a[1]),nx=-(b[1]-a[1])/l*sg,ny=(b[0]-a[0])/l*sg,s=slope*(.7+R(seed+i)*.9);pl.push([nx*s,ny*s,-(a[0]*nx+a[1]*ny)*s+2])});
 for(let i=0;i<faces;i++){const an=R(seed+i*5.3)*6.283,s=.15+R(seed+i*2.9)*.75,px=cxm+(R(seed+i*7.1)-.5)*sz*.9,py=cym+(R(seed+i*3.3)-.5)*sz*.8,a=Math.cos(an)*s,b=Math.sin(an)*s;pl.push([a,b,sz*(.2+R(seed+i)*.16)-a*px-b*py])}
 if(cap)pl.push([0,0,cap]);
 const tx=(x,y)=>((((y/ts|0)%T.h+T.h)%T.h)*T.w+(((x/ts|0)%T.w+T.w)%T.w))*4,off=seed*37|0;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x,X=x/K+x0,Y=y/K+y0;let m=1e9;for(const p of pl){const v=p[0]*X+p[1]*Y+p[2];if(v<m)m=v}let s=0;for(const p of pl){const v=p[0]*X+p[1]*Y+p[2]-m;if(v<12)s+=Math.exp(-k*v)}const q=tx(x+off,y+off);hh[i]=(m-Math.log(s)/k)*K+(T.d[q]+T.d[q+1]+T.d[q+2])*bump}
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x,j=i*4;if(!D[j+3])continue;const a=hh[Math.min(w-1,x+1)+y*w]-hh[Math.max(0,x-1)+y*w],b=hh[x+Math.min(h-1,y+1)*w]-hh[x+Math.max(0,y-1)*w],n=1/Math.hypot(a/2,b/2,1),l=Math.max(0,(a/2*.52+b/2*.66+.54)*n),low=1-.35*(y/h)**3,q=tx(x+off,y+off);
  for(let c=0;c<3;c++)D[j+c]=Math.min(255,T.d[q+c]*tint[c]*([.5,.53,.59][c]+l*[.98,.93,.85][c])*low)}
 g.putImageData(im,0,0);return{c,x:x0,y:y0,w:w/K,h:h/K}}
const put=(g,s,x,y,r=0,sc=1)=>{g.save();g.translate(x,y);g.rotate(r);g.drawImage(s.c,-s.w/2*sc,-s.h/2*sc,s.w*sc,s.h*sc);g.restore()};
const shadow=(g,x,y,rx,ry,a=.5)=>{const s=g.createRadialGradient(0,0,0,0,0,1);s.addColorStop(0,`rgba(10,16,24,${a})`);s.addColorStop(.55,`rgba(10,16,24,${a*.6})`);s.addColorStop(1,'rgba(10,16,24,0)');g.save();g.translate(x,y);g.scale(rx,ry);g.fillStyle=s;g.beginPath();g.arc(0,0,1,0,7);g.fill();g.restore()};
const stone=(i,r,tex='rock',tint)=>bakeRock(N(9).map(k=>{const a=k/9*6.283+R(i*9+k)*.4,q=r*(.8+R(i*5+k)*.3);return[Math.cos(a)*q,Math.sin(a)*q*.82]}),{tex,seed:i+2,faces:7,edge:1.5,slope:.9,tint,ts:1.1,k:.8,bump:r>5?.012:.03});
const memo={},once=(k,f)=>memo[k]??=f();
