/* ===== 4. PICTURE: draws the land exactly as the river engine left it. One light from the upper left. ===== */
const clamp=v=>v<0?0:v>1?1:v, mix=(a,b,t)=>a+(b-a)*t;
const VW=640, TW=512, TH=368, GRAIN=new Float32Array(TW*TH);         // fine ground detail, worked out once
for(let y=0;y<TH;y++)for(let x=0;x<TW;x++)GRAIN[y*TW+x]=.8+.4*(fb(x/3.1,y/2.3)*.6+fb(x/11,y/9+40)*.4)+(hash(x,y)-.5)*.1;
const CR=new Float32Array(GW*GH),CG=new Float32Array(GW*GH),CB=new Float32Array(GW*GH),CZ=new Float32Array(GW*GH),CT=new Float32Array(GW*GH);
const over=(c,r,g,b,a)=>{c[0]+=(r-c[0])*a;c[1]+=(g-c[1])*a;c[2]+=(b-c[2])*a};
const GREEN=Float32Array.from({length:GW*GH},(_,i)=>fb((i%GW)/9+50,(i/GW|0)/9));
function shade(sim,hard){const{b,d,s,alluv,flow,land}=sim,c=[0,0,0];
 for(let y=0;y<GH;y++)for(let x=0;x<GW;x++){const i=y*GW+x,l=x?i-1:i,r=x<GW-1?i+1:i,u=y?i-GW:i,w=y<GH-1?i+GW:i,z=b[i];
  const gx=(b[r]-b[l])*.5,gy=(b[w]-b[u])*.5,st=Math.hypot(gx,gy),nl=1/Math.sqrt(gx*gx+gy*gy+.5),lam=(gx*.52+gy*.3+.62*.71)*nl;
  const under=z<SEA,h=(z-SEA)/26,worn=land[i]-z;
  c[0]=172-40*hard;c[1]=134-4*hard;c[2]=96+32*hard;
  // plants grow on gentle ground that the water has not worn away
  over(c,86+GREEN[i]*30,112+GREEN[i]*20,56,clamp(1.5-st*.95)*clamp(1.15-h*.75)*clamp(1-worn*1.1)*clamp((z-SEA)*1.2)*.92);
  if(h>.75)over(c,168,162,154,clamp((h-.75)*2));
  over(c,226,200,148,clamp(alluv[i]*1.1)*.92);
  if(!under&&z<SEA+.7)over(c,214,196,150,.6);
  const L=clamp(lam)*1.05+.3;c[0]*=L*1.03;c[1]*=L;c[2]*=L*.96+.03;
  let dep=d[i];if(under&&dep<SEA-z)dep=SEA-z;let tex=1;
  if(under){const mud=clamp(s[i]/(dep+.3)*2.2),q=1-Math.exp(-dep*.75);over(c,mix(46,150,mud*.8),mix(112,134,mud*.8),mix(138,104,mud*.8),mix(.42,.93,q));tex=.25}
  else{const a=clamp(flow[i]*2.4-.1)+clamp(dep*2-.12);if(a>0){const m=clamp(s[i]/(dep+.05)*.3)*.5;over(c,mix(70,156,m),mix(134,132,m),mix(160,98,m),Math.min(.92,a));tex=1-Math.min(.8,a)}}
  CR[i]=c[0];CG[i]=c[1];CB[i]=c[2];CZ[i]=under?Math.max(z,SEA):z+(dep>.05?Math.min(dep,2):0);CT[i]=tex}}
// The view: a block of land seen from the sea. Far rows are smaller.
const ROW=j=>{const v=(GH-1-j)/(GH-1),s=1/(1+v*.42);return{s,y:s}};
function project(x,j,z,H){const s=ROW(j).s,sb=1/1.42,V=H/300,yF=H-50*V,yB=H-192*V;return[320+(x-(GW-1)/2)*5.06*s,mix(yB,yF,(s-sb)/(1-sb))-(z-SEA)*4.4*V*s]}
let skyKeep={};
function sky(W,H){const k=W+'x'+H;if(skyKeep[k])return skyKeep[k];const a=new Uint8ClampedArray(W*H*4),q=W/VW;for(let y=0,i=0;y<H;y++)for(let x=0;x<W;x++,i+=4){const X=x/q,Y=y/q,t=Y/(130*H/q/300),cl=clamp((fb(X/95,Y/30)-.42)*2.6);a[i]=mix(mix(126,196,t),206,cl);a[i+1]=mix(mix(150,206,t),210,cl);a[i+2]=mix(mix(172,210,t),214,cl);a[i+3]=255}return skyKeep[k]=a}
let buf=null;
function drawLand(c,sim,o={}){const g=c.getContext('2d'),W=c.width,q=W/VW,Hv=c.height/q,H=c.height;if(!buf||buf.width!==W||buf.height!==H)buf=g.createImageData(W,H);const D=buf.data;D.set(sky(W,H));const hd=+o.hard||0,FR=150-32*hd,FG=114+2*hd,FB=80+34*hd;shade(sim,hd);
 const rows=[];for(let j=GH-1;j>=0;j--){const s=ROW(j).s,p=project(0,j,SEA,Hv);rows.push([j*GW,s,p[1]*q,4.4*Hv/300*s*q])}
 for(let px=0;px<W;px++){let top=H,pr=0,pg=0,pb=0,pt=0,py=0,pX=0,first=true;const X=(px+.5)/q-320;
  for(let k=0;k<GH;k++){const R0=rows[k],wx=X/(5.06*R0[1])+(GW-1)/2;if(wx<0||wx>=GW-1){first=true;continue}const x0=wx|0,f=wx-x0,i=R0[0]+x0,e=1-f;
   const z=CZ[i]*e+CZ[i+1]*f,y=R0[2]-(z-SEA)*R0[3],r=CR[i]*e+CR[i+1]*f,gg=CG[i]*e+CG[i+1]*f,bb=CB[i]*e+CB[i+1]*f,tx=CT[i]*e+CT[i+1]*f;
   if(k===0){// front cut: water over the sea floor
    const zb=sim.b[i]*e+sim.b[i+1]*f,za=zb-(sim.alluv[i]*e+sim.alluv[i+1]*f),bot=Math.min(H,R0[2]+(SEA)*R0[3]);const yw=Math.max(0,y|0),yb=R0[2]-(Math.min(zb,SEA)-SEA)*R0[3],ya=R0[2]-(za-SEA)*R0[3];
    for(let v=yw;v<bot;v++){const n=(v*W+px)*4,t=GRAIN[((v*2/q|0)%TH)*TW+((px*.8/q|0)%TW)],m=v<yb?0:v<ya?1:2,l=.86;D[n]=(m===0?58:m===1?222*t:FR*t)*l;D[n+1]=(m===0?116:m===1?194*t:FG*t)*l;D[n+2]=(m===0?140:m===1?140*t:FB*t)*l}
    for(let v=Math.ceil(bot);v<H;v++){const n=(v*W+px)*4;D[n]=D[n+1]=D[n+2]=241}
    top=Math.min(top,yw)}
   else{let to=y<0?0:y|0;if(to<top){const span=first?1:Math.max(.001,py-y),gy=Math.min(TH-1,(GH-1-k)*4),gx=wx*4|0;for(let v=top-1;v>=to;v--){let u=first?1:clamp((py-v)/span);const n=(v*W+px)*4,tt=pt+(tx-pt)*u,G=1+(GRAIN[Math.max(0,gy+3-(u*3|0))*TW+gx]-1)*tt;D[n]=(pr+(r-pr)*u)*G;D[n+1]=(pg+(gg-pg)*u)*G;D[n+2]=(pb+(bb-pb)*u)*G}top=to}}
   pr=r;pg=gg;pb=bb;pt=tx;py=y;first=false}
  }
 // the page shows through where the block of land ends
 g.putImageData(buf,0,0);g.save();g.scale(q,q);if(o.rain)drawRain(g,sim,o,Hv);g.restore()}
function drawRain(g,sim,o,H){const t=o.time||0,at=o.at;let x0=20,x1=620,yc=26,ground=null,n={light:46,medium:105,heavy:190}[o.rain];if(at){const p=project(at[0],at[1],sim.b[(at[1]|0)*GW+(at[0]|0)],H),w=11*5.06*ROW(at[1]).s;x0=p[0]-w;x1=p[0]+w;ground=p[1]+8;yc=Math.max(20,p[1]-78);n=60}
 g.save();g.strokeStyle='rgba(235,242,248,.62)';g.lineWidth=1.1;g.beginPath();const yb=ground||H*.7;for(let i=0;i<n;i++){const sp=.9+hash(i,1)*.5,u=(hash(i,2)+t*sp*1.5)%1,x=mix(x0,x1,hash(i,3)),y=mix(yc+8,yb,u),l=7+5*sp;g.moveTo(x+2,y);g.lineTo(x,Math.min(yb,y+l))}g.stroke();
 const puff=(x,y,r,a)=>{const G=g.createRadialGradient(x-r*.3,y-r*.4,r*.1,x,y,r);G.addColorStop(0,`rgba(150,156,164,${a})`);G.addColorStop(.6,`rgba(108,114,124,${a*.9})`);G.addColorStop(1,'rgba(90,96,106,0)');g.fillStyle=G;g.fillRect(x-r,y-r,2*r,2*r)};
 const m=at?9:{light:13,medium:19,heavy:26}[o.rain];for(let i=0;i<m;i++)puff(mix(x0,x1,(i+.5)/m)+Math.sin(t*.5+i)*3,yc+(hash(i,7)-.5)*12-4,(at?17:30)+hash(i,8)*14,o.rain==='heavy'||at?.95:.7);g.restore()}
