/* The river and lake, cut away from the side. lake(canvas, {floods, now, t, place, end, above}) draws one moment.
   floods: river speeds so far, first to last. now: which flood is running. Amounts and places come from the rules. */
const EDGE=[0,150,315,480,640],LEVEL=78,MOUTH=150,COREX=(EDGE[2]+EDGE[3])/2;
const smooth=(x,a,b)=>ease(seg(x,a,b)),floorAt=x=>x<MOUTH?116:mix(116,200,smooth(x,MOUTH,238))+seg(x,238,W)*4;
const total=(s,p)=>PARTS[s].reduce((a,r)=>a+r[p],0);
// Layer thickness. The river layer is drawn thinner so it does not fill the channel.
const thick=(s,x)=>{const v=[0,1.12,1.12,1.12].map((q,p)=>q*total(s,p));v[0]=total(s,0)?3.4+total(s,0)*.4:0;return x<MOUTH?v[0]:x<300?mix(v[0],v[1],smooth(x,MOUTH,235)):x<440?mix(v[1],v[2],smooth(x,300,345)):mix(v[2],v[3],smooth(x,455,515))};
const topAt=(f,x)=>f.reduce((y,s)=>y-thick(s,x),floorAt(x));
// Inside each place, larger grains lie closer to the river.
const spans=s=>[0,1,2,3].flatMap(p=>{let x=EDGE[p];const w=EDGE[p+1]-x,n=total(s,p);return[0,1,2,3].filter(k=>PARTS[s][k][p]).map(k=>{const a=x;x+=w*PARTS[s][k][p]/n;return{k,p,a,b:x}})});
const hash=(a,b)=>{let h=Math.imul(a+11,374761393)^Math.imul(b+7,668265263);h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
const spanOf=(s,k,p)=>spans(s).find(q=>q.k===k&&q.p===p);
const GR=[4.6,1.9,.8,0],TINT=[[.98,.9,.82],[1.75,1.68,1.5]];
const bits=(k,z)=>once(`bits${k}-${z}`,()=>N(8).map(i=>stone(i+20+k*9,GR[k]*z,k?'sand':'rock',TINT[k].map(v=>v*(.84+R(i+k*5)*.32)))));
// Fill a box with one size of grain. The four sizes differ in texture and in lightness, not only in color.
function grains(g,k,x,y,w,h,z=1){g.save();g.beginPath();g.rect(x,y,w,h);g.clip();g.fillStyle=['#4d453c','#b99a66','#94846b','#4c5760'][k];g.fillRect(x,y,w,h);
 if(k===3){N(Math.ceil(h/(3*z))).forEach(i=>{g.fillStyle=i%2?'rgba(255,255,255,.07)':'rgba(0,0,0,.09)';g.fillRect(x,y+(i+R(i)*.5)*3*z,w,1.1*z)});g.restore();return}
 const sp=[7.6,3,1.55][k]*z,nx=Math.max(1,Math.round(w/sp)),ny=Math.max(1,Math.round(h/sp)),dx=w/nx,dy=h/ny,L=k<2?bits(k,z):0;
 for(let j=-1;j<=ny;j++)for(let i=-1;i<=nx;i++){const r=n=>hash((i+nx)%nx+n*101,(j+ny)%ny),px=x+(i+.5+(j%2?.25:-.25)+(r(0)-.5)*.7)*dx,py=y+(j+.5+(r(1)-.5)*.7)*dy;
  if(L)put(g,L[r(2)*8|0],px,py,r(3)*(k?6:1.2),.85+r(4)*.35);else{g.fillStyle=['#b8a88a','#82735b','#a3937a','#6d604c'][r(2)*4|0];g.fillRect(px-GR[2]*z*.6,py-GR[2]*z*.6,GR[2]*z*1.2,GR[2]*z*1.2)}}
 g.restore()}
const tile=k=>once('tile'+k,()=>{const c=cv(120*K,120*K),g=cx(c);g.scale(K,K);grains(g,k,0,0,120,120);return c});
const tileFill=(g,k)=>{const p=g.createPattern(tile(k),'repeat');p.setTransform(new DOMMatrix().scale(1/K));return p};
// One finished layer, painted once and kept
const strips=new Map();
function strip(f){const key=f.join('');if(strips.has(key))return strips.get(key);const s=f.at(-1),under=f.slice(0,-1),c=layer(g=>{
 const lo=x=>topAt(under,x),hi=x=>topAt(f,x),xs=N(W/2+1).map(i=>i*2);
 g.save();poly(g,[...xs.map(x=>[x,hi(x)]),...xs.reverse().map(x=>[x,lo(x)])]);g.clip();
 [...spans(s)].sort((a,b)=>b.k-a.k).forEach(q=>{const j=i=>(R(i+q.k*9+q.p*3)-.5)*12;poly(g,[...N(9).map(i=>[q.a-3+j(i),80+i*18]),...N(9).map(i=>[q.b+3+j(i+20),224-i*18])]);g.fillStyle=tileFill(g,q.k);g.fill();
  if(q.k<2)N(q.k?70:12).forEach(i=>{const e=i%2?q.a:q.b,x=e+(R(i+3)-.5)*46;if(x>EDGE[q.p]-8&&x<EDGE[q.p+1]+8)put(g,bits(q.k,1)[i%8],x,mix(hi(x),lo(x),R(i+7)),i,.9)})});
 g.restore();const path=y=>{g.beginPath();for(let x=0;x<=W;x+=2)if(lo(x)-hi(x)>.6)g.lineTo(x,y(x));else g.moveTo(x,y(x))};
 path(x=>hi(x)+.6);g.strokeStyle='rgba(255,246,218,.75)';g.lineWidth=1.2;g.stroke();path(lo);g.strokeStyle='rgba(12,16,20,.85)';g.lineWidth=1.3;g.stroke()});
 if(strips.size>14)strips.delete(strips.keys().next().value);strips.set(key,c);return c}
const scenery=()=>once('scenery',()=>layer(g=>{
 g.fillStyle=lin(g,0,0,0,LEVEL,[0,'#6fabd4'],[1,'#e2eef0']);g.fillRect(0,0,W,H);
 soft(g,5,g=>N(46).forEach(i=>{const c=i%3;g.fillStyle=`rgba(255,255,255,${.12+R(i)*.3})`;g.beginPath();g.ellipse(70+c*190+(R(i+3)-.5)*120,20+R(c)*10+(R(i+9)-.6)*12,14+R(i+4)*24,4+R(i+5)*6,0,0,7);g.fill()}));
 for(const[b,h,n,col,sd]of[[72,17,84,'#6d8f86',3],[77,24,56,'#3f6250',40]]){g.fillStyle=col;N(n).forEach(i=>{const x=(i+R(sd+i)*.9)*W/n,q=h*(.6+R(sd+i*2)*.6),w=q*.24;g.beginPath();g.moveTo(x,b-q);for(let k=1;k<=5;k++){g.lineTo(x+w*k/5,b-q+q*k/5);g.lineTo(x+w*k/5*.5,b-q+q*k/5)}for(let k=5;k;k--){g.lineTo(x-w*k/5*.5,b-q+q*k/5);g.lineTo(x-w*k/5,b-q+q*k/5)}g.fill()});g.fillRect(0,b-2,W,14)}
 g.fillStyle=lin(g,0,LEVEL,0,215,[0,'#7fbcbe'],[.3,'#4a96a0'],[1,'#1f5a6a']);g.fillRect(0,LEVEL,W,H);
 g.save();g.globalCompositeOperation='screen';soft(g,3.5,g=>N(9).forEach(i=>{const x=170+R(i+2)*480,w=8+R(i+6)*24;g.fillStyle=lin(g,0,LEVEL,0,205,[0,'rgba(200,240,230,.32)'],[1,'rgba(200,240,230,0)']);poly(g,[[x,LEVEL],[x+w,LEVEL],[x+w-34,205],[x-60,205]]);g.fill()}));g.restore();
 const xs=N(W/4+1).map(i=>i*4);poly(g,[...xs.map(x=>[x,floorAt(x)+(R(x)-.5)*1.2]),[W,H],[0,H]]);g.fillStyle=fillTex(g,'soil',.38);g.fill();g.save();g.clip();g.fillStyle=lin(g,0,116,0,H,[0,'rgba(60,44,30,.2)'],[1,'rgba(14,16,18,.78)']);g.fillRect(0,100,W,H);g.beginPath();xs.forEach(x=>g.lineTo(x,floorAt(x)));g.strokeStyle='rgba(255,236,200,.4)';g.lineWidth=2.5;g.stroke();g.restore()}));
// Moving grains: when each size lands after it enters the lake
const LAND=[.1,.2,.32,.44],COUNT=[3,7,15,20],start=(i,n)=>i/n*.3,TM=.17;
const landed=(k,t)=>ease(seg(t,TM+LAND[k]-.02,TM+.3+LAND[k]));
const crowd=s=>once('crowd'+s,()=>PARTS[s].flatMap((row,k)=>{const n=COUNT[k]*10;let i=0;return row.flatMap((v,p)=>N(v*COUNT[k]).map(()=>{const m=i++,q=p<4?spanOf(s,k,p):null;return{k,p,i:m,st:start((m*37)%n,n),x:q?mix(q.a+3,q.b-3,R(m*3+k)):mix(190,632,R(m*3+k)),d:R(m*5+k+2)}}))}));
function moving(g,s,t,f,still){const col=['','','#d8c6a0','#3a454e'];for(const m of crowd(s)){const{k,p,i,st,x:xe,d}=m,tm=st+TM,te=tm+LAND[k];let x,y;if(t<st)continue;
  const y0=mix(LEVEL+7,111-GR[k],k?d*(1.1-k*.1):.75+d*.25),yb=x=>topAt(f,x)-GR[k]*.7;
  if(p===0){const u=seg(t,st,tm+LAND[k]);if(u>=1)continue;x=mix(-16,xe,1-(1-u)**2);y=mix(y0,yb(x),u*u)-Math.abs(Math.sin(u*14+i))*(1-u)*5}
  else if(t<tm){x=mix(-16,MOUTH,seg(t,st,tm));y=y0+Math.sin(t*50+i)*1.4}
  else if(p===4){const u=1-(1-seg(t,tm,1))**2;x=mix(MOUTH,xe,u);y=mix(y0,92+d*(xe>300?74:30),u)+Math.sin((t<1?t*9:9)+i)*1.5}
  else{const u=seg(t,tm,te);if(u>=1)continue;x=mix(MOUTH,xe,1-(1-u)**2);y=mix(y0,yb(xe),u**1.7);y=Math.min(y,yb(x))}
  if(k<2)put(g,bits(k,1)[i%8],x,y,k?i:i+t*9);else{g.fillStyle=col[k];const r=k===2?1.5:1.25;g.fillRect(x,y,r,r)}}}
const plateL=(g,x,y,txt,al='center',px=14)=>{g.font=`700 ${px}px system-ui,"Segoe UI",Roboto,Arial,sans-serif`;const w=g.measureText(txt).width+14,l=al==='right'?x-w:x-w/2;g.fillStyle='#fff';g.strokeStyle='#111';g.lineWidth=1.4;g.beginPath();g.roundRect(l,y-11,w,22,4);g.fill();g.stroke();g.fillStyle='#111';g.textAlign='center';g.textBaseline='middle';g.fillText(txt,l+w/2,y+.5)};
// Magnifier: the grains at one place after one flood
function lens(g,s,p,label){const X=590,Y=48,r=40,m=mainAt(s,p),z=2.6,x0=mix(EDGE[p],EDGE[p+1],.5),y0=topAt([s],x0)+2;
 g.beginPath();g.moveTo(x0,y0);g.lineTo(X-(X-x0)*.02,Y+r-2);g.strokeStyle='#111';g.lineWidth=3.4;g.stroke();g.strokeStyle='#fff';g.lineWidth=1.6;g.stroke();g.beginPath();g.arc(x0,y0,5,0,7);g.strokeStyle='#111';g.lineWidth=3.6;g.stroke();g.strokeStyle='#fff';g.lineWidth=1.8;g.stroke();
 g.drawImage(once(`lens${s}${p}`,()=>{const c=cv(r*4,r*4),g=cx(c);g.scale(2,2);g.beginPath();g.arc(r,r,r,0,7);g.clip();if(!m.length){g.fillStyle=fillTex(g,'soil',.5);g.fillRect(0,0,r*2,r*2);return c}
  const base=m.at(-1),all=total(s,p);grains(g,base,0,0,r*2,r*2,z);[3,2,1,0].filter(k=>k!==base&&PARTS[s][k][p]).forEach(k=>{const share=PARTS[s][k][p]/all,q=Math.max(1,GR[k]*z),n=k>base?(k===3?0:60*share):share*4*r*r/(q*q*3.1);N(Math.round(n)).forEach(i=>{const x=(i*.618%1)*r*2,y=((i+.5)/n)*r*2;if(k<2)put(g,bits(k,z)[i%8],x,y,i);else{g.fillStyle='#d9c9a5';g.fillRect(x,y,2.4,2.4)}})});return c}),X-r,Y-r,r*2,r*2);
 g.beginPath();g.arc(X,Y,r,0,7);g.strokeStyle='#111';g.lineWidth=5;g.stroke();g.strokeStyle='#fff';g.lineWidth=2.2;g.stroke();plateL(g,X-r-9,20,label,'right')}
function above(g,f){g.drawImage(once('land',()=>layer(g=>{g.fillStyle=lin(g,150,0,W,0,[0,'#5fb0b4'],[1,'#1f5f78']);g.fillRect(0,0,W,H);const p=rough([[-9,-9],[151,-9],[149,40],[150,100],[118,102],[60,98],[-9,101],[-9,149],[60,147],[118,149],[150,150],[151,205],[149,260],[-9,260]],5,3,4);
  g.save();poly(g,p);g.fillStyle=fillTex(g,'grass',.2);g.fill();g.clip();g.fillStyle='rgba(82,124,60,.55)';g.fillRect(-9,-9,220,280);N(60).forEach(i=>{const x=R(i)*150,y=R(i+50)*H;if(Math.abs(y-124)<38)return;shadow(g,x+3,y+4,8,7,.6);g.fillStyle=['#335c3a','#3f6d44','#2b4f33'][i%3];g.beginPath();N(9).forEach(k=>{const a=k/9*6.283,q=(k%2?4.2:6.6)*(.8+R(i+9)*.5);g.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)});g.fill()});g.restore();poly(g,p);g.strokeStyle='rgba(236,214,160,.9)';g.lineWidth=3;g.stroke()})),0,0,W,H);
 const c=layer(g=>f.forEach(s=>{const L=spans(s);[...L].filter(q=>q.p).sort((a,b)=>b.b-a.b).forEach(q=>{const r=q.b-MOUTH+(q.b>630?20:0);g.save();g.beginPath();g.rect(MOUTH-4,0,W,H);g.clip();g.beginPath();const ry=112*(1-Math.exp(-r/130));for(let i=0;i<=40;i++){const a=-1.57+i/40*3.14,w=1+Math.sin(i*.55+q.k*2+q.p)*.022+Math.sin(i*1.3+q.k)*.012;g.lineTo(MOUTH+Math.cos(a)*r*w,125+Math.sin(a)*ry*w)}g.closePath();g.fillStyle=tileFill(g,q.k);g.fill();g.strokeStyle='rgba(20,30,36,.35)';g.lineWidth=1;g.stroke();g.restore()});
  L.filter(q=>!q.p).forEach(q=>{g.fillStyle=tileFill(g,q.k);g.fillRect(q.a,107,q.b-q.a,36)})}));
 g.drawImage(c,0,0,W,H);g.strokeStyle='#d9c48f';g.lineWidth=6;g.lineCap='round';for(const[a,b]of[[-6,100],[150,256]]){g.beginPath();for(let y=a;y<=b;y+=5)g.lineTo(MOUTH+Math.sin(y*.09)*2.5,y);g.stroke()}g.fillStyle=lin(g,MOUTH,0,W,0,[0,'rgba(60,150,165,.18)'],[1,'rgba(24,92,116,.4)']);g.fillRect(MOUTH,0,W,H);g.fillStyle='rgba(70,160,175,.2)';g.fillRect(0,103,MOUTH,44)}
function lake(c,{floods=[],now=0,t=0,place=null,end=false,top=false,core=false,label='',float=''}){const g=c.getContext('2d'),z=c.width/W;g.setTransform(z,0,0,z,0,0);
 if(top){above(g,floods);return}
 g.drawImage(scenery(),0,0,W,H);const f=floods.slice(0,now+1),s=f.at(-1),run=s!==undefined;
 // muddy water: strong in the river, fading as grains settle. What stays is the clay still floating.
 if(run){const left=PARTS[s][3][4]/10,a=mix(.62,left*.5,seg(t,.3,1))*seg(t,0,.12),x1=mix(60,W+60,seg(t,.08,.6));g.save();g.beginPath();g.rect(0,LEVEL,W,H);g.clip();g.beginPath();for(let x=0;x<=W;x+=8)g.lineTo(x,floorAt(x));g.lineTo(W,LEVEL);g.lineTo(0,LEVEL);g.closePath();g.clip();
  g.fillStyle=lin(g,0,0,x1,0,[0,`rgba(140,112,74,${a*(1-.8*seg(t,.5,1))})`],[.6,`rgba(134,112,80,${a})`],[1,`rgba(120,110,90,${t<.6?0:a})`]);g.fillRect(0,LEVEL,W,H);g.restore();}
 f.forEach((_,j)=>{const p=f.slice(0,j+1);if(j<now||t>=1)return g.drawImage(strip(p),0,0,W,H);if(t<TM)return;
  const lo=f.slice(0,j),sp=spans(s),q=x=>{let k=3,b=1e9;for(const e of sp){const d=x<e.a?e.a-x:x>e.b?x-e.b:0;if(d<b){b=d;k=e.k}}return landed(k,t)},xs=N(W/5+1).map(i=>i*5),P=xs.map(q);
  const sm=P.map((v,i)=>(P[Math.max(0,i-2)]+P[Math.max(0,i-1)]+v+P[Math.min(P.length-1,i+1)]+P[Math.min(P.length-1,i+2)])/5);
  g.save();g.beginPath();xs.forEach((x,i)=>g.lineTo(x,topAt(lo,x)-thick(s,x)*sm[i]));g.lineTo(W,H);g.lineTo(0,H);g.closePath();g.clip();g.drawImage(strip(p),0,0,W,H);g.restore()});
 if(run){
  if(t>0)moving(g,s,t,f);
  // streaks show the water speed: long and quick in the river, short and slow in the lake
  if(t>0&&t<1){const v=[.55,.85,1.25][s];g.strokeStyle='rgba(255,255,255,.75)';g.lineWidth=1.4;g.beginPath();N(9).forEach(i=>{const x=(R(i)+t*7*v)%1*150,y=LEVEL+6+R(i+4)*28,l=10+v*16;g.moveTo(x,y);g.lineTo(Math.max(0,x-l),y)});N(12).forEach(i=>{const u=(R(i+20)+t*1.1*v)%1,x=MOUTH+u*330,y=LEVEL+8+R(i+30)*(12+u*46),l=(10+v*14)*(1-u)**1.5;if(l>1.5){g.moveTo(x,y);g.lineTo(x-l,y)}});g.stroke()}}
 g.save();for(let k=0;k<3;k++){g.beginPath();for(let x=0;x<=W;x+=5)g.lineTo(x,LEVEL+k*2.4+Math.sin(x*.05-t*22+k*2)*1.1);g.strokeStyle=['rgba(255,255,255,.85)','rgba(210,240,240,.4)','rgba(20,60,70,.25)'][k];g.lineWidth=[1.8,2.2,2.6][k];g.stroke()}g.restore();
 g.setLineDash([4,5]);g.strokeStyle='rgba(255,255,255,.8)';g.lineWidth=1.3;g.beginPath();EDGE.slice(1,4).forEach(x=>{g.moveTo(x,LEVEL+6);g.lineTo(x,H)});g.stroke();g.setLineDash([]);
 if(core&&t>=1&&run){const y=topAt(f,COREX);g.fillStyle='rgba(255,255,255,.16)';g.strokeStyle='#111';g.lineWidth=3.6;g.beginPath();g.rect(COREX-9,y-14,18,207-y+14);g.fill();g.stroke();g.strokeStyle='#fff';g.lineWidth=1.7;g.stroke()}
 if(end&&float)plateL(g,430,96,float);if(end&&place!==null)lens(g,s,place,label)}
// Cores: tall samples from the middle of the lake. Each one is a list of river speeds, first to last, or null.
function drawCores(c,L,px){const w=c.clientWidth,h=c.clientHeight;c.width=w*2;c.height=h*2;const g=c.getContext('2d');g.scale(2,2);const cw=w/L.length,ink=getComputedStyle(c).color;
 L.forEach(({title,f},n)=>{const x=n*cw+4,y=24,bw=58,bh=(h-y-6)/3;g.fillStyle=ink;g.font=`700 ${px}px system-ui,"Segoe UI",Roboto,Arial,sans-serif`;g.textAlign='left';g.textBaseline='middle';g.fillText(title,x,10);
  if(!f){g.setLineDash([5,5]);g.strokeStyle=ink;g.lineWidth=1.6;g.strokeRect(x+1,y,bw,bh*3);g.setLineDash([]);return}
  g.save();g.beginPath();g.roundRect(x+1,y,bw,bh*3,7);g.clip();f.forEach((s,i)=>grains(g,coreSize(s),x,y+(2-i)*bh,bw+2,bh,2.2));g.fillStyle=lin(g,x,0,x+bw,0,[0,'rgba(0,0,0,.4)'],[.3,'rgba(255,255,255,.18)'],[.6,'rgba(0,0,0,0)'],[1,'rgba(0,0,0,.5)']);g.fillRect(x,y,bw+2,bh*3);g.restore();
  g.strokeStyle=ink;g.lineWidth=1.8;g.beginPath();g.roundRect(x+1,y,bw,bh*3,7);for(const i of[1,2]){g.moveTo(x+1,y+i*bh);g.lineTo(x+1+bw,y+i*bh)}g.stroke();
  g.font=`${px}px system-ui,"Segoe UI",Roboto,Arial,sans-serif`;g.fillStyle=ink;f.forEach((s,i)=>g.fillText(SIZES[coreSize(s)],x+bw+11,y+(2.5-i)*bh))})}
function sizePic(c,k){const g=c.getContext('2d');g.setTransform(2,0,0,2,0,0);grains(g,k,0,0,c.width/2,c.height/2,1.7)}
