/* Six drawn materials, then one cutaway of Earth where the sample moves as each process runs. */
const Z=300,cl=v=>Math.max(0,Math.min(1,v)),h2=(a,b)=>{let h=Math.imul(a+11,374761393)^Math.imul(b+7,668265263);h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
// Crystals or grains: every pixel belongs to its nearest seed. Edges wrap, so the picture tiles.
function cells(cell,sx,sd,f){const nx=Math.round(Z/cell/sx),ny=Math.round(Z/cell),w=Z/nx,h=Z/ny;const tau=6.2832/Z;for(let y0=0;y0<Z;y0++)for(let x0=0;x0<Z;x0++){const s=cell*.09,x=(x0+s*(Math.sin(tau*(y0*13+x0*3))+.7*Math.sin(tau*(x0*19-y0*7)+1)+.5*Math.sin(tau*(y0*37+x0*11)))+Z)%Z,y=(y0+s*(Math.sin(tau*(x0*12-y0*4)+2)+.7*Math.sin(tau*(y0*17+x0*8))+.5*Math.sin(tau*(x0*41-y0*9)))+Z)%Z,i=Math.min(nx-1,x/w|0),j=Math.min(ny-1,y/h|0);let a=1e9,b=1e9,id=0,cy=0;
 for(let q=-1;q<2;q++)for(let p=-1;p<2;p++){const u=(i+p+nx)%nx,v=(j+q+ny)%ny,k=u*131+v,X=(i+p+.5+(h2(k,sd)-.5)*.9)*w,Y=(j+q+.5+(h2(k,sd+1)-.5)*.9)*h,d=Math.hypot((x-X)/sx,y-Y);if(d<a){b=a;a=d;id=k;cy=Y}else if(d<b)b=d}
 f(y0*Z+x0,id,a/cell,(b-a)/cell,x0,y0,(cy+Z)%Z)}}
const rgb=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)),PAL={granite:['#d9a898','#cf9c8c','#e6dfd4','#efeae2','#a9a7a5','#bdbab6','#33312f','#4a4643'],light:['#e3ddd3','#d8d0c6','#cfc6bf','#e9e4dc'],dark:['#3c3a3b','#4b484a','#5a5657','#6b6564'],quartz:['#efe7df','#e6dad0','#ddd0c8','#f4efe9','#d6cbc6'],sand:['#d6ae78','#c99c64','#e0c08f','#b98a55','#e8d2a8']};
for(const k in PAL)PAL[k]=PAL[k].map(rgb);
const band=(x,y)=>Math.sin(6.2832*(y/Z*4+.16*Math.sin(6.2832*x/Z)+.05*Math.sin(12.566*x/Z+1)));
const PAINT={
 granite(o){cells(17,1.1,3,(i,id,a,e)=>{const c=PAL.granite[h2(id,9)*8|0],v=(e<.05?.84:1)*(.93+h2(id,4)*.12-a*.07);o(i,c,v)})},
 gneiss(o){cells(13,2.6,5,(i,id,a,e,x,y,cy)=>{const l=band(x,cy)+(h2(id,8)-.5)*.5>-.15,c=PAL[l?'light':'dark'][h2(id,9)*4|0];o(i,c,(e<.05?.92:1)*(.93+h2(id,4)*.14))})},
 quartzite(o){cells(15,1.15,7,(i,id,a,e)=>o(i,PAL.quartz[h2(id,9)*5|0],(e<.045?.9:1)*(.9+h2(id,4)*.16-a*.05)))},
 sandstone(o){cells(12,1,11,(i,id,a,e,x,y)=>{const c=PAL.sand[h2(id,9)*5|0],b=.93+.1*Math.sin(6.2832*(y/Z*5+.03*Math.sin(6.2832*x/Z)));o(i,c,(e<.12?.7:1.04-a*.22)*b)})},
 sand(o){cells(16,1,13,(i,id,a,e)=>{const c=PAL.sand[h2(id,9)*5|0];e<.26?o(i,[58,44,30],.9+e):o(i,c,1.16-a*.6)})},
 magma(o){cells(74,1.3,17,(i,id,a,e,x,y)=>{const n=.5+.25*Math.sin(6.2832*(x/Z*2+y/Z))+.25*Math.sin(6.2832*(y/Z*3-x/Z)+2),q=cl(.25+n*.55+(1-Math.min(1,e*2.2))*.35);o(i,[mix(196,255,q),mix(40,196,q*q),mix(12,70,q*q*q)],1)})}};
function bakeMaterials(){for(const k in PAINT){const c=cv(Z,Z),g=c.getContext('2d',{willReadFrequently:true}),m=g.createImageData(Z,Z),D=m.data;PAINT[k]((i,c,v)=>{const n=1+(h2(i,3)-.5)*.07;D[i*4]=c[0]*v*n;D[i*4+1]=c[1]*v*n;D[i*4+2]=c[2]*v*n;D[i*4+3]=255});g.putImageData(m,0,0);TEX[k]={im:c,w:Z,h:Z,d:D}}
 // When each pixel changes: crystals grow outward, cracks open first, layers harden from the bottom.
 const F=()=>new Float32Array(Z*Z);WHEN={cool:F(),melt:F(),erode:F(),build:F(),heat:F()};
 cells(17,1.1,3,(i,id,a)=>WHEN.cool[i]=cl(h2(id,21)*.45+a*.62));cells(58,1,23,(i,id,a,e)=>{WHEN.erode[i]=cl(e*1.1);WHEN.melt[i]=cl(h2(id,2)*.4+a*.5)});
 cells(13,2,29,(i,id)=>WHEN.heat[i]=h2(id,6));for(let i=0;i<Z*Z;i++)WHEN.build[i]=cl(1-(i/Z|0)/Z+(h2(i,5)-.5)*.05)}
let WHEN;
const lensC=once('lens',()=>cv(Z,Z)),lensM=lensC.getContext('2d').createImageData(Z,Z);
function blend(a,b,p,t){const A=TEX[a].d,B=TEX[b].d,W=WHEN[p],D=lensM.data;for(let i=0;i<Z*Z;i++){const m=cl((t*1.16-W[i])/.16),j=i*4;D[j]=A[j]+(B[j]-A[j])*m;D[j+1]=A[j+1]+(B[j+1]-A[j+1])*m;D[j+2]=A[j+2]+(B[j+2]-A[j+2])*m;D[j+3]=255}lensC.getContext('2d').putImageData(lensM,0,0);return lensC}
const SHAPE=[[-15,3],[-11,-9],[0,-13],[12,-9],[16,2],[9,11],[-7,12]],token=s=>once('tok'+s,()=>bakeRock(SHAPE,{tex:s,ts:1.5,seed:5,edge:3,faces:7,bump:.004,slope:.7,k:.7}));
const SITE={magma:[196,214],granite:[104,176],gneiss:[268,176],quartzite:[268,176],sandstone:[352,136],sand:[352,104]},PEAK=[92,52];
const LENS=[534,125,102];
const ground=x=>x<92?mix(74,44,ease(x/92)):x<290?mix(44,88,Math.pow((x-92)/198,.72)):x<330?mix(88,106,ease((x-290)/40)):106+(x>420?0:0);
const world=()=>once('world',()=>layer(g=>{
 g.fillStyle=lin(g,0,0,0,96,[0,'#6fabd4'],[1,'#dfecee']);g.fillRect(0,0,W,H);
 soft(g,5,g=>N(30).forEach(i=>{g.fillStyle=`rgba(255,255,255,${.12+R(i)*.3})`;g.beginPath();g.ellipse(150+(i%3)*120+(R(i+3)-.5)*90,18+R(i%3)*10+(R(i+9)-.6)*10,14+R(i+4)*22,4+R(i+5)*5,0,0,7);g.fill()}));
 g.fillStyle=lin(g,0,84,0,110,[0,'#7fbcbe'],[1,'#2d7080']);g.fillRect(286,84,W,30);
 const xs=N(W/4+1).map(i=>i*4),top=xs.map(x=>[x,ground(x)+(x<290?(R(x)-.5)*4:0)]);
 poly(g,[...top,[W,H],[0,H]]);g.fillStyle=fillTex(g,'rock',.42);g.fill();g.save();g.clip();
 g.fillStyle=lin(g,0,60,0,H,[0,'rgba(120,112,100,.05)'],[.5,'rgba(40,24,20,.35)'],[.8,'rgba(96,26,8,.5)'],[1,'rgba(190,54,10,.62)']);g.fillRect(0,0,W,H);
 // Layers of sedimentary rock under the lake
 ['#caa26c','#b48655','#d9b985','#a5774a'].forEach((c,i)=>{const y=106+i*13;poly(g,[...N(41).map(k=>[296+k*9-i*4,y+(k<5?-(5-k)*1.5:0)+Math.sin(k*.5+i)*1.1]),[W,y+13],[290-i*4,y+13]]);g.fillStyle=c;g.globalAlpha=.86;g.fill();g.globalAlpha=1;g.strokeStyle='rgba(60,36,16,.6)';g.lineWidth=1;g.stroke()});
 g.restore();
 // Grass and a river down the slope
 g.save();poly(g,[...top.filter(p=>p[0]>150&&p[0]<294),...top.filter(p=>p[0]>150&&p[0]<294).reverse().map(p=>[p[0],p[1]+5])]);g.fillStyle=fillTex(g,'grass',.3);g.fill();g.restore();
 g.beginPath();for(let x=108;x<=298;x+=4)g.lineTo(x,ground(x)+1.5);g.strokeStyle='#8fd0dc';g.lineWidth=3;g.stroke();
 g.fillStyle='rgba(255,255,255,.92)';poly(g,[[70,56],[80,49],[92,41],[106,47],[118,54],[104,52],[96,58],[86,52]]);g.fill();
 // Magma chamber
 soft(g,9,g=>{g.fillStyle='rgba(255,120,30,.75)';g.beginPath();g.ellipse(196,226,104,30,0,0,7);g.fill()});
 g.save();g.beginPath();g.moveTo(96,H);g.bezierCurveTo(100,204,150,196,196,196);g.bezierCurveTo(246,196,292,206,298,H);g.clip();g.fillStyle=fillTex(g,'magma',.45);g.fillRect(80,180,230,80);g.restore()}));
const arrow=(g,x,y,a,l)=>{g.save();g.translate(x,y);g.rotate(a);g.beginPath();g.moveTo(-l,-3);g.lineTo(0,-3);g.lineTo(0,-8);g.lineTo(11,0);g.lineTo(0,8);g.lineTo(0,3);g.lineTo(-l,3);g.closePath();g.fillStyle='#fff';g.strokeStyle='#111';g.lineWidth=1.6;g.fill();g.stroke();g.restore()};
const blob=(g,x,y,r,s)=>{g.save();g.beginPath();g.arc(x,y,r,0,7);g.clip();g.fillStyle=fillTex(g,s,.28);g.fillRect(x-r,y-r,r*2,r*2);g.restore()};
const pile=(g,x,y,sp,n=16)=>N(n).forEach(i=>{const a=R(i+3)*6.28,q=Math.sqrt(R(i+40))*sp;g.fillStyle=['#e8d2a8','#c99c64','#f0dcb4','#b98a55'][i%4];g.strokeStyle='rgba(50,32,16,.8)';g.lineWidth=.6;g.beginPath();g.arc(x+Math.cos(a)*q*1.5,y+Math.sin(a)*q*.5,2.3,0,7);g.fill();g.stroke()});
/* One moment. a: sample before. b: sample after. p: process, or none when resting. t: 0 to 1. */
function crust(c,{a,b=a,p=null,t=1}){const g=c.getContext('2d'),k=c.width/W;g.setTransform(k,0,0,k,0,0);g.drawImage(world(),0,0,W,H);
 const A=SITE[a],B=SITE[b],go=(u,v,q)=>[mix(u[0],v[0],q),mix(u[1],v[1],q)];let pos=B,look=b,m=1,squeeze=0;
 if(p&&t<1){
  if(p==='erode'){m=a===b?1:seg(t,.38,.72);const s0=a==='sand'?.3:.62,up=a==='sand'?1:ease(seg(t,0,.36)),q=ease(seg(t,a==='sand'?0:.58,.97));look=t>=.58||a==='sand'?'sand':a;const x=mix(a==='sand'?190:PEAK[0],B[0],q);pos=look==='sand'?[x,ground(x)-2+(x>300?0:-1)]:go(A,PEAK,up);
   if(look==='sand')N(24).forEach(i=>{const f=(R(i)+t*1.7)%1,X=mix(PEAK[0],B[0],f),v=Math.min(1,q*2);g.fillStyle=`rgba(214,174,120,${v})`;g.fillRect(X,ground(X)-1.5-R(i+7)*3,2.4,2.4)})}
  else if(p==='build'){m=seg(t,.3,.95);pos=go(A,B,ease(seg(t,.2,.85)));look=t<.55?'sand':b;N(40).forEach(i=>{const f=(R(i)+t*2)%1;if(t<.6){g.fillStyle='#e8c998';g.fillRect(310+R(i+5)*88,86+f*19,2,2)}});const d=ease(seg(t,.1,.8));['#d9b985','#c39862','#e2c795'].forEach((c,i)=>{const v=cl(d*3-i);g.fillStyle=c;g.fillRect(314,106-(i+1)*5*v*(1-seg(t,.86,1)),78,5*v)});squeeze=.12*ease(seg(t,.25,.9))}
  else if(p==='cool'){m=seg(t,.12,.95);pos=go(A,B,ease(seg(t,0,.6)));look=t<.5?'magma':b}
  else if(p==='melt'){m=seg(t,.35,.95);pos=go(A,B,ease(seg(t,0,.55)));look=t<.62?a:'magma'}
  else{m=seg(t,.35,.95);pos=go(A,B,ease(seg(t,0,.45)));look=t<.65?a:b;squeeze=.14*Math.sin(Math.PI*seg(t,.3,1))}}
 const[x,y]=pos,[lx,ly,lr]=LENS,glow=p==='heat'&&t<1?seg(t,.2,.5)*(1-seg(t,.85,1)):0;
 if(glow)shadowGlow(g,x,y,34,glow);
 if(look==='magma')blob(g,x,y,13,'magma');else if(look==='sand')pile(g,x,y,9);else put(g,token(look),x,y,0,.95);
 if(glow>.05){const o=22+6*(1-glow);arrow(g,x,y-o-6,Math.PI/2,12);arrow(g,x,y+o+6,-Math.PI/2,12)}
 g.beginPath();g.arc(x,y,20,0,7);g.strokeStyle='#111';g.lineWidth=4.2;g.stroke();g.strokeStyle='#fff';g.lineWidth=2.2;g.stroke();
 // The magnifier
 const an=Math.atan2(ly-y,lx-x);for(const[c,w]of[['#111',3.6],['#fff',1.8]]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();for(const s of[-1,1]){g.moveTo(x+Math.cos(an+s*1.45)*20,y+Math.sin(an+s*1.45)*20);g.lineTo(lx+Math.cos(Math.PI+an-s*1.05)*lr,ly+Math.sin(Math.PI+an-s*1.05)*lr)}g.stroke()}
 g.save();g.beginPath();g.arc(lx,ly,lr,0,7);g.clip();g.fillStyle=p==='build'?'#2d7080':'#5a3426';g.fillRect(lx-lr,ly-lr,lr*2,lr*2);
 const im=m>=1?TEX[b].im:m<=0?TEX[a].im:blend(a,b,p,m),dh=lr*2*(1-squeeze),sl=p==='erode'&&a===b&&t<1?((t*150)%200):0;g.drawImage(im,lx-lr-sl,ly+lr-dh-(p==='heat'?(lr*2-dh)/2:0),lr*2,dh);if(sl)g.drawImage(im,lx+lr-sl,ly+lr-dh,lr*2,dh);
 if(glow){g.fillStyle=`rgba(255,96,20,${glow*.3})`;g.fillRect(lx-lr,ly-lr,lr*2,lr*2)}
 const s=g.createRadialGradient(lx-30,ly-36,20,lx,ly,lr);s.addColorStop(0,'rgba(255,255,255,.14)');s.addColorStop(.6,'rgba(0,0,0,0)');s.addColorStop(1,'rgba(0,0,0,.42)');g.fillStyle=s;g.fillRect(lx-lr,ly-lr,lr*2,lr*2);g.restore();
 g.beginPath();g.arc(lx,ly,lr,0,7);g.strokeStyle='#111';g.lineWidth=7;g.stroke();g.strokeStyle='#fff';g.lineWidth=3.6;g.stroke()}
const shadowGlow=(g,x,y,r,a)=>{const s=g.createRadialGradient(x,y,4,x,y,r);s.addColorStop(0,`rgba(255,170,60,${a*.9})`);s.addColorStop(1,'rgba(255,90,10,0)');g.fillStyle=s;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
/* The sample card: a photo when there is one, or a drawing. */
const PH={};
async function loadPhotos(){await Promise.all(Object.entries(PHOTOS).map(async([k,s])=>{const i=new Image();i.src=s;await i.decode();PH[k]=i}))}
const BIG=[[-66,14],[-54,-34],[-14,-50],[34,-44],[66,-10],[52,34],[10,48],[-44,42]];
function sampleCard(c,s){const g=c.getContext('2d'),w=c.width,h=c.height;g.setTransform(1,0,0,1,0,0);
 if(PH[s]){const i=PH[s],q=Math.max(w/i.width,h/i.height);g.drawImage(i,(w-i.width*q)/2,(h-i.height*q)/2,i.width*q,i.height*q);return}
 g.fillStyle='#e8e6e1';g.fillRect(0,0,w,h);const z=w/160;g.scale(z,z);if(s==='magma'||s==='sand'){g.fillStyle=fillTex(g,s,s==='sand'?.3:.55);g.fillRect(0,0,160,120);return}
 shadow(g,84,104,70,13,.5);put(g,once('big'+s,()=>bakeRock(BIG,{tex:s,ts:1.5,seed:8,edge:10,faces:10,bump:.004,slope:.6})),80,58,0,.98)}
