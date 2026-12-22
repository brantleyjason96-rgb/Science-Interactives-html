const mix=(a,b,t)=>a+(b-a)*t, seg=(t,a,b)=>Math.min(1,Math.max(0,(t-a)/(b-a))), ease=t=>t*t*(3-2*t);
const R=i=>{const x=Math.sin(i*127.1+11.7)*43758.5453;return x-Math.floor(x)}, N=n=>[...Array(n).keys()];
/* Realistic scenes. Everything is lit from the upper left. Units are 640 x 320, drawn at 2x. */
const K=2,W=640,H=270,TEX={};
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
const clouds=(g,a=.5)=>{for(const[bl,n,sc]of[[6,40,1],[2.5,90,.5]])soft(g,bl,g=>N(n).forEach(i=>{const cl=i%4,sp=(R(i+3)+R(i+13)-1);g.fillStyle=`rgba(255,255,255,${a*(.1+R(i)*.26)})`;g.beginPath();g.ellipse(60+cl*185+sp*95,44+R(cl+2)*46+(R(i+9)-.6)*20*(1-Math.abs(sp)),(16+R(i+4)*30)*sc,(6+R(i+5)*9)*sc,0,0,7);g.fill()}))};
const firs=(g,base,ht,col,n,seed)=>{g.fillStyle=col;N(n).forEach(i=>{const x=(i+R(seed+i)*.9)*W/n,h=ht*(.6+R(seed+i*2)*.6),b=base+R(seed+i*3)*5,w=h*.2;g.beginPath();g.moveTo(x,b-h);for(let k=1;k<=7;k++){const y=b-h+h*k/7;g.lineTo(x+w*k/7*(1+R(i*7+k)*.5),y);g.lineTo(x+w*k/7*.45,y-h*.02)}for(let k=7;k>=1;k--){const y=b-h+h*k/7;g.lineTo(x-w*k/7*.45,y-h*.02);g.lineTo(x-w*k/7*(1+R(i*5+k)*.5),y)}g.fill()});g.fillRect(0,base,W,30)};
const ridge=(g,y,amp,seed,fill)=>{g.beginPath();g.moveTo(0,H);for(let x=0;x<=W;x+=4)g.lineTo(x,y+Math.sin(x*.008+seed)*amp+Math.sin(x*.021+seed*3)*amp*.4+Math.sin(x*.09+seed)*1.2);g.lineTo(W,H);g.fillStyle=fill;g.fill()};
const ringOn=(g,[x,y,rx,ry])=>{g.beginPath();g.ellipse(x,y,rx,ry,0,0,7);g.strokeStyle='#fff';g.lineWidth=5;g.stroke();g.setLineDash([10,8]);g.strokeStyle='#111';g.lineWidth=2.6;g.stroke();g.setLineDash([])};
const summer=g=>{g.fillStyle=lin(g,0,0,0,190,[0,'#5e9fce'],[1,'#dcebee']);g.fillRect(0,0,W,H);clouds(g,.75);ridge(g,128,14,1,'#9db7bf');ridge(g,142,10,3,'#7f9f98');firs(g,162,30,'#55776a',70,3);firs(g,172,36,'#38584a',46,40);g.fillStyle=fillTex(g,'grass',.18);g.beginPath();g.rect(0,166,W,110);g.fill();g.fillStyle=lin(g,0,166,0,270,[0,'rgba(74,112,58,.75)'],[1,'rgba(92,140,58,.55)']);g.fill();g.fillStyle=lin(g,0,164,0,186,[0,'rgba(20,40,20,.5)'],[1,'rgba(20,40,20,.1)']);g.fillRect(0,164,W,24)};
const waterBody=(g,top,bed)=>{g.fillStyle=lin(g,0,top,0,H,[0,'#6fb0b4'],[.25,'#3f8b96'],[1,'#174b5b']);g.fillRect(0,top,W,H-top);g.save();g.globalCompositeOperation='screen';soft(g,3.5,g=>N(11).forEach(i=>{const x=R(i+2)*720-40,w=8+R(i+6)*26;g.fillStyle=lin(g,0,top,0,H,[0,'rgba(200,240,230,.34)'],[1,'rgba(200,240,230,0)']);poly(g,[[x,top],[x+w,top],[x+w-50,H],[x-90,H]]);g.fill()}));g.restore()};
const surface=(g,top,t,sp)=>{g.save();for(let k=0;k<3;k++){g.beginPath();for(let x=0;x<=W;x+=4){const y=top+k*3+Math.sin(x*.045-t*sp+k*2)*1.5+Math.sin(x*.11-t*sp*1.6+k)*.8;x?g.lineTo(x,y):g.moveTo(x,y)}g.strokeStyle=['rgba(255,255,255,.85)','rgba(210,240,240,.4)','rgba(20,60,70,.25)'][k];g.lineWidth=[2,2.5,3][k];g.stroke()}g.restore()};
const bedOf=(g,p,tex,s)=>{const o=rough(p,2,2,5);poly(g,o);g.fillStyle=fillTex(g,tex,s);g.fill();g.save();g.clip();g.fillStyle=lin(g,0,190,0,H,[0,'rgba(20,60,66,.05)'],[1,'rgba(6,26,34,.6)']);g.fillRect(0,0,W,H);g.lineWidth=3;g.strokeStyle='rgba(255,240,205,.4)';poly(g,o);g.stroke();g.restore()};
const blurTrail=(g,x,y,dx,dy,r)=>{g.strokeStyle=lin(g,x,y,x-dx,y-dy,[0,'rgba(243,214,150,.6)'],[1,'rgba(243,214,150,0)']);g.lineWidth=r*1.5;g.lineCap='round';g.beginPath();g.moveTo(x,y);g.lineTo(x-dx,y-dy);g.stroke()};
const memo={},once=(k,f)=>memo[k]??=f();
const rainOn=(g,t,n=90)=>{g.save();g.beginPath();g.rect(0,0,W,266);g.clip();g.strokeStyle='rgba(226,240,248,.75)';g.lineWidth=1.1;g.beginPath();N(n).forEach(i=>{const y=((R(i)+t*(5+R(i+9)*2))%1)*(H+30)-20,x=R(i+50)*(W+20),l=9+R(i+4)*9;g.moveTo(x,y);g.lineTo(x-l*.18,y+l)});g.stroke();g.restore()};
const land=(g,p,tex,s,{amp=3,seed=5,dark='rgba(28,18,8,.6)',tint,hi='rgba(255,245,215,.35)'}={})=>{const o=rough(p,amp,3,seed),y0=Math.min(...p.map(q=>q[1]));g.save();poly(g,o);g.fillStyle=fillTex(g,tex,s);g.fill();g.clip();if(tint){g.fillStyle=tint;g.fillRect(-60,0,W+120,H+40)}g.fillStyle=lin(g,0,y0,0,H,[0,'rgba(0,0,0,0)'],[1,dark]);g.fillRect(-60,0,W+120,H+40);poly(g,o);g.strokeStyle=hi;g.lineWidth=3;g.stroke();g.restore()};
