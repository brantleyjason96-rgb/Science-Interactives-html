/* ===== 4. PICTURE: draws whatever the rules say. ===== */
/* Realistic style: uneven grains, natural color variation, one light from the upper left, soft shadow in the gaps.
   Each surface is worked out once per pixel, then kept. Growing only decides which pixels show, so it stays smooth on a Chromebook. */
const R=(a,b=0)=>{const x=Math.sin(a*127.1+b*311.7+11.7)*43758.5453;return x-Math.floor(x)}, mix=(a,b,t)=>a+(b-a)*t, clamp=v=>Math.min(1,Math.max(0,v));
const HASH=Float32Array.from({length:65536},(_,i)=>R(i%256,i>>8)), H2=(i,j)=>HASH[(j&255)<<8|i&255];   // looked up, because it runs millions of times
const noise=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),u=x-i,v=y-j,s=u*u*(3-2*u),w=v*v*(3-2*v);return mix(mix(H2(i,j),H2(i+1,j),s),mix(H2(i,j+1),H2(i+1,j+1),s),w)};
const fbm=(x,y)=>noise(x,y)*.5+noise(x*2.1+7,y*2.1)*.27+noise(x*4.3,y*4.3+3)*.15+noise(x*9.1,y*9.1)*.08;
// Mineral colors: pink feldspar, white feldspar, gray quartz, black mica
const MINERAL=[[205,150,132],[226,214,200],[158,156,156],[44,41,43],[214,168,150],[196,190,184]];
const kept={};
function surface(kind,W,H){const key=[kind,W,H].join();if(kept[key])return kept[key];const px=new Uint8ClampedArray(W*H*3),late=new Float32Array(W*H),z=480/W;
 const u=(kind==='large'?74:9)/z,gx=Math.ceil(W/u)+3,gy=Math.ceil(H/u)+3,seeds=[];
 if(kind==='large'||kind==='tiny')for(let j=0;j<gy;j++)for(let i=0;i<gx;i++)seeds.push([(i-1+.1+R(i,j)*.8)*u,(j-1+.1+R(i+50,j)*.8)*u,Math.floor(R(i,j+90)*6),R(i+9,j+4)*6.28,R(i+3,j+70)]);
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const n=y*W+x,X=x*z,Y=y*z;let r,g,b;
  if(kind==='melt'){const wx=fbm(X/70,Y/46)*2.4,f=fbm(X/60+wx,Y/34+wx*.6),crust=clamp((f-.47)*7),hot=clamp(1-Math.abs(f-.47)*9),k=.75+fbm(X/7,Y/7)*.5;
   r=mix(214+f*70,58*k,crust)+hot*70;g=mix(60+f*110,26*k,crust)+hot*120;b=mix(12+f*20,20*k,crust)+hot*50}
  else if(kind==='none'){const cx=[70,250,430][Math.floor(R(Math.floor(X/170),3)*3)],d=Math.hypot(X-cx-40,(Y-330)*1.15)+fbm(X/50,Y/50)*26,ring=Math.pow(clamp(Math.sin(d/9)*.5+.5),7),sheen=Math.pow(clamp(1-Math.abs(X*.8+Y-250+fbm(X/60,Y/60)*120)/120),2);
   const v=13+ring*34*clamp(1.2-Y/300)+sheen*95+fbm(X/3,Y/3)*5;r=v*.95;g=v;b=v*1.08+3}
  else{const ci=Math.floor(x/u)+1,cj=Math.floor(y/u)+1;let d1=1e9,d2=1e9,s=null,o=null;const jx=x+(noise(X/9,Y/9)-.5)*u*.05,jy=y+(noise(X/9+40,Y/9)-.5)*u*.05;
   for(let j=Math.max(0,cj-2);j<=Math.min(gy-1,cj+2);j++)for(let i=Math.max(0,ci-2);i<=Math.min(gx-1,ci+2);i++){const q=seeds[j*gx+i],d=Math.hypot(jx-q[0],jy-q[1]);if(d<d1){d2=d1;o=s;d1=d;s=q}else if(d<d2){d2=d;o=q}}
   const edge=clamp((d2-d1)/(u*(kind==='large'?.035:.13))),dx=(jx-s[0])/u,dy=(jy-s[1])/u,ca=Math.cos(s[3]),sa=Math.sin(s[3]),along=dx*ca+dy*sa,big=kind==='large';
   const facet=big?(along>.1?.16:along>-.16?.02:-.13)+(-dx*.62-dy*.72)*.1:(-dx-dy)*.18,lines=big&&s[2]!==2?(Math.sin((dx*-sa+dy*ca)*70)*.5+.5)*.055:0,grain=(fbm(X/3.2,Y/3.2)-.5)*.3+(fbm(X/26,Y/26)-.5)*.22,glint=s[2]===3?Math.pow(R(x>>1,y>>1),22)*.9:0;
   const l=(.86+s[4]*.16+facet+lines+grain)*mix(.6,1,edge),c=MINERAL[s[2]];r=c[0]*l+glint*150;g=c[1]*l+glint*150;b=c[2]*l+glint*150;late[n]=clamp(s[4]*.35+d1/(d1+d2)*1.24)}
  if(kind==='none')late[n]=clamp(.15+.7*fbm(X/50,Y/50));
  px[n*3]=r;px[n*3+1]=g;px[n*3+2]=b}
 return kept[key]={px,late}}
function draw(c,place,t){const g=c.getContext('2d'),W=c.width,H=c.height,im=g.createImageData(W,H),D=im.data,A=surface('melt',W,H).px,B=place&&t?surface(PLACES[place].size,W,H):null;
 for(let n=0,i=0,k=0;n<W*H;n++,i+=4,k+=3){let m=0;if(B)m=t>=1?1:clamp((t*1.12-B.late[n])*14);for(let q=0;q<3;q++)D[i+q]=m===0?A[k+q]:m===1?B.px[k+q]:mix(A[k+q],B.px[k+q],m);D[i+3]=255}
 g.putImageData(im,0,0)}
