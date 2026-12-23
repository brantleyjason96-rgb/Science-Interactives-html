/* ===== 4. PICTURE: draws whatever the rules say. ===== */
/* A block of land, cut open at the front so students can see inside. North is on the left. One light from the upper left.
   Units are 640 wide. The page scales them. */
const R=(a,b=0)=>{const x=Math.sin(a*127.1+b*311.7+11.7)*43758.5453;return x-Math.floor(x)},mix=(a,b,t)=>a+(b-a)*t,clamp=v=>Math.min(1,Math.max(0,v)),smooth=v=>{v=clamp(v);return v*v*(3-2*v)},N=n=>[...Array(n).keys()];
const vnoise=x=>{const i=Math.floor(x);return mix(R(i),R(i+1),smooth(x-i))};
const TEX={};let patFor=null,PATS={};
async function loadTex(){await Promise.all(Object.entries(TEXDATA).map(async([k,s])=>{const im=new Image();im.src=s;await im.decode();TEX[k]=im}))}
const pat=(g,k,s=.4)=>{const id=k+s;if(!PATS[id]){const p=g.createPattern(TEX[k],'repeat');p.setTransform(new DOMMatrix().scale(s));PATS[id]=p}return PATS[id]};
const EDGE=8,WIDE=118,DX=24,DY=-32,OFF=-110;                        // place width, and how far the land goes back
const frontX=k=>k<=0?OFF:k<1?mix(OFF,EDGE+WIDE,k):EDGE+WIDE*k, midX=i=>EDGE+WIDE*(i-.5), placeOf=x=>Math.min(5,Math.max(1,Math.floor((x-EDGE)/WIDE)+1));
const bell=u=>Math.abs(u)>=1?0:(1-u*u)*(1-u*u), trough=u=>Math.abs(u)>=1?0:1-u*u*u*u*(2-u*u*u*u);
const TALL=[0,17,29,39], tall=h=>mix(TALL[Math.floor(h)],TALL[Math.ceil(h)],h%1);
// Turn a state from the rules into numbers the picture can blend between.
const view=(s,run=0)=>{const L=look(s);return{front:s.front,reached:s.reached,ridge:L.ridges.slice(),deep:s.deep,lake:L.valley==='deep lake'?1:0,block:L.block==='buried ice'?1:0,sink:L.block==='kettle lake'?1:0,run,arrows:0}};
const blend=(a,b,t)=>{const m=k=>mix(a[k],b[k],t);return{front:m('front'),reached:Math.max(a.reached,Math.min(b.reached,m('front'))),ridge:a.ridge.map((v,i)=>mix(v,b.ridge[i],t)),deep:m('deep'),lake:mix(a.lake,b.lake,smooth((t-.4)/.6)),
 block:b.block>a.block?(t>.5?1:0):mix(a.block,b.block,t),sink:m('sink'),run:m('run'),arrows:Math.sin(Math.PI*clamp(t))}};
const stoneTones=['#8d8782','#6f665e','#a59b8e','#5d5a5a','#b3a898','#7d6a58'];
const paintStone=(g,x,y,r,i)=>{g.beginPath();for(let k=0;k<7;k++){const a=k/7*6.283+R(i,k)*.6,q=r*(.75+R(i,k+9)*.4);g.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q*.8)}g.closePath();g.fillStyle=stoneTones[i%6];g.fill();if(r>1.6){g.save();g.clip();g.fillStyle='rgba(255,250,240,.38)';g.beginPath();g.ellipse(x-r*.35,y-r*.45,r*.75,r*.5,0,0,7);g.fill();g.fillStyle='rgba(15,15,25,.3)';g.beginPath();g.ellipse(x+r*.4,y+r*.55,r*.9,r*.4,0,0,7);g.fill();g.restore()}};
// Each stone is painted once, then reused. This keeps the motion smooth on a Chromebook.
const skies={},stones=[];const stone=(g,x,y,r,i)=>{const k=i%30;if(!stones[k]){const c=document.createElement('canvas');c.width=c.height=48;paintStone(c.getContext('2d'),24,24,17,k);stones[k]=c}const q=r*24/17;g.drawImage(stones[k],x-q,y-q,q*2,q*2)};
function drawScene(c,v,{zoom=null,plates=true,step=1}={}){
 const g=c.getContext('2d');if(patFor!==g){patFor=g;PATS={}}
 const W=640,z=c.width/W,H=c.height/z,G=H-72,IH=(G-34)*.93;g.setTransform(1,0,0,1,0,0);
 if(zoom){const[cx,cy,s]=zoom;g.setTransform(z*s,0,0,z*s,(W/2-cx*s)*z,(H/2-(G+cy)*s)*z)}else g.setTransform(z,0,0,z,0,0);
 // ---- shape of the ground
 const fx=v.front>=1?frontX(v.front):mix(OFF,frontX(1),v.front), rx=v.reached>=1?frontX(v.reached):mix(OFF,frontX(1),v.reached), VC=midX(2),KC=midX(4);
 const vd=13+v.deep*13, rough=x=>(vnoise(x/17)-.5)*3+(vnoise(x/5+40)-.5)*1.2;
 const bed=x=>{const p=(x-EDGE)/WIDE,i=placeOf(x),u=p-i+.5+.5;let y=G+rough(x);if(PLACES[i]==='rock')y-=5*bell((x-midX(i))/62);return y+vd*trough((x-VC)/56)+v.sink*21*bell((x-KC)/40)-v.block*3*bell((x-KC)/40)};
 const ridgeAt=x=>{let h=0;v.ridge.forEach((r,k)=>{if(r>0)h=Math.max(h,tall(r)*bell((x-frontX(k)-21)/(25+r*2))*(.86+vnoise(x/6+k*9)*.28))});return h};
 const A=[],B=[];for(let x=-30;x<=670;x+=2){const b=bed(x);B.push(b);A.push(b-ridgeAt(x))}
 const at=(a,x)=>{const q=(x+30)/2,i=Math.max(0,Math.min(a.length-2,Math.floor(q)));return mix(a[i],a[i+1],q-i)},top=x=>at(A,x);
 // ---- sky and far land
 // Painted once for each size, because the sky never changes.
 const farLand=g=>{const sky=g.createLinearGradient(0,-40,0,G-20);sky.addColorStop(0,'#8fb0c6');sky.addColorStop(1,'#e6ebe8');g.fillStyle=sky;g.fillRect(-60,-120,760,G+120);
 for(let k=0;k<2;k++){g.beginPath();g.moveTo(-40,G);for(let x=-40;x<=680;x+=6)g.lineTo(x,G-34-(k?4:11)-vnoise(x/60+k*7)*(k?6:12)-vnoise(x/14+k)*2);g.lineTo(680,G);g.fillStyle=k?'#97a398':'#afbcbd';g.fill()}};
 if(zoom)farLand(g);else{const k=[c.width,c.height].join();if(!skies[k]){const q=skies[k]=document.createElement('canvas');q.width=c.width;q.height=c.height;const o=q.getContext('2d');o.setTransform(z,0,0,z,0,0);farLand(o)}g.save();g.setTransform(1,0,0,1,0,0);g.drawImage(skies[k],0,0);g.restore()}
 // ---- top of the land, drawn in thin slices so slopes catch the light
 const covered=x=>x<rx;
 // Slices with the same surface are joined into one shape, because many small shapes are slow to paint.
 const runs=(list,paint)=>{let last=null,path=null;for(const[key,q]of[...list,[null]]){if(key!==last){if(path&&last!=='')paint(last,path);path=new Path2D();last=key}if(q){path.moveTo(q[0],q[1]);path.lineTo(q[2],q[3]);path.lineTo(q[2]+DX,q[3]+DY);path.lineTo(q[0]+DX,q[1]+DY);path.closePath()}}};
 const KIND={rockIce:['granite',.3,'rgba(205,208,212,.30)'],rock:['granite',.3,'rgba(92,98,74,.38)'],hill:['sand',.4,'rgba(120,112,104,.42)'],mixed:['sand',.4,'rgba(150,140,122,.45)'],grass:['soil',.4,'rgba(92,118,52,.62)']};
 const surfaces=[],shades=[];for(let i=0;i+step<A.length;i+=step){const wide=2*step,x=i*2-30,y=A[i],y2=A[i+step],hill=B[i]-A[i],wob=(vnoise(x/4)-.5)*10,cov=covered(x+wob),rock=PLACES[placeOf(x+wob*.8)]==='rock'&&hill<2.5,q=[x,y+.5,x+wide+.6,y2+.5];
  surfaces.push([rock?cov?'rockIce':'rock':hill>=2.5?'hill':cov?'mixed':'grass',q]);const s=(y2-y)/wide,n=Math.round((s>0?Math.min(.5,s*.42):-Math.min(.4,-s*.3))*20);shades.push([n?String(n):'',q])}
 runs(surfaces,(k,path)=>{const[t,z,tint]=KIND[k];g.fillStyle=pat(g,t,z);g.fill(path);g.fillStyle=tint;g.fill(path)});
 runs(shades,(k,path)=>{g.fillStyle=k>0?`rgba(12,16,28,${k/20})`:`rgba(255,250,235,${-k/20})`;g.fill(path)});
 const spot=(x,d)=>[x+DX*d,top(x)+DY*d];                        // a point on the top of the land, d from front (0) to back (1)
 // plants where ice has not been
 const tufts=[new Path2D(),new Path2D()];for(let i=0;i<260;i++){const x=R(i,3)*690-30,d=R(i,4);if(covered(x+6)||PLACES[placeOf(x)]==='rock'||ridgeAt(x)>1||(v.sink>.3&&Math.abs(x-KC)<34)||Math.abs(x-VC)<20)continue;const[a,b]=spot(x,d);const q=tufts[i%3?0:1];q.moveTo(a-1,b-3);q.lineTo(a,b);q.lineTo(a+1.2,b-3.4)}
 g.lineWidth=.8;tufts.forEach((q,i)=>{g.strokeStyle=i?'rgba(128,146,66,.75)':'rgba(58,84,30,.7)';g.stroke(q)});
 // scratches: only on hard rock that ice has covered
 const cuts=[new Path2D(),new Path2D()];for(const i of[1,3,5])for(let k=0;k<34;k++){const d=.04+R(k,i)*.92,x=midX(i)-56+R(k,i+20)*70,l=16+R(k,i+40)*46;const e=Math.min(x+l,midX(i)+56,rx-2);if(!look({...freshLand(),reached:Math.round(v.reached>=i?v.reached:v.reached>i-1&&x<rx?i:0)}).scratches[i]||x>rx-6||e<=x)continue;
  if(ridgeAt(x)>2||ridgeAt(e)>2)continue;const line=(n,o)=>{for(let q=x;q<=e;q+=8){const[a,b]=spot(q,d);q===x?cuts[n].moveTo(a,b+o):cuts[n].lineTo(a,b+o)}};line(0,0);line(1,.9)}
 g.strokeStyle='rgba(38,40,46,.62)';g.lineWidth=.9;g.stroke(cuts[0]);g.strokeStyle='rgba(255,255,255,.6)';g.lineWidth=.6;g.stroke(cuts[1]);
 // thin, uneven layer of mixed rock where ice melted without a pause
 for(let i=0;i<150;i++){const x=R(i,7)*690-30,d=R(i,8);if(!covered(x)||(PLACES[placeOf(x)]==='rock'&&i%4)||Math.abs(x-VC)<44&&v.lake>.2||v.sink>.3&&Math.abs(x-KC)<26)continue;const[a,b]=spot(x,d);stone(g,a,b,.8+R(i,9)**4*4.2,i)}
 v.ridge.forEach((r,k)=>{if(r>.15)for(let i=0;i<46;i++){const x=frontX(k)+21+(R(i,k+31)-.5)*48,d=R(i,k+32);if(ridgeAt(x)<3)continue;const[a,b]=spot(x,d);stone(g,a,b,(.8+R(i,k+33)**3*4.6)*Math.min(1,r),i)}});
 // ---- the cut front: solid rock, then loose layers
 const face=(a,b,x0,x1)=>{g.beginPath();for(let x=x0;x<=x1;x+=2)g.lineTo(x,a(x));for(let x=x1;x>=x0;x-=2)g.lineTo(x,b(x));g.closePath()};
 const floor=()=>H+90;face(x=>at(A,x),floor,-30,668);g.fillStyle=pat(g,'granite',.36);g.fill();const dk=g.createLinearGradient(0,G,0,H);dk.addColorStop(0,'rgba(70,68,72,.38)');dk.addColorStop(1,'rgba(28,28,36,.66)');g.fillStyle=dk;g.fill();
 g.save();g.clip();for(let k=0;k<5;k++){g.strokeStyle='rgba(18,18,26,.32)';g.lineWidth=1.1;g.beginPath();for(let x=-30;x<=670;x+=8)g.lineTo(x,G+30+k*17+Math.sin(x*.012+k)*4+vnoise(x/20+k*5)*4+vd*.35*bell((x-VC)/90));g.stroke()}g.restore();
 const soilBase=x=>at(B,x)+(PLACES[placeOf(x)]==='rock'?0:5+vnoise(x/11)*3);
 face(x=>at(B,x),soilBase,-30,668);g.fillStyle=pat(g,'soil',.3);g.fill();
 const sandD=x=>G+34*trough((x-KC)/66)+rough(x);const sandy=x=>Math.max(at(B,x),sandD(x));face(x=>at(B,x),sandy,KC-64,KC+64);g.fillStyle=pat(g,'sand',.4);g.fill();g.fillStyle='rgba(214,188,132,.34)';g.fill();
 g.save();g.clip();for(let i=0;i<90;i++)stone(g,KC-60+R(i,51)*120,G+R(i,52)*34,.7+R(i,53)*1.3,i);g.restore();
 // the ice block that is left behind
 if(v.block>.03){const s=Math.sqrt(v.block),bx=KC,by=G+16+v.sink*8;g.beginPath();N(12).forEach(k=>{const a=k/12*6.283,q=.86+R(k,61)*.24;g.lineTo(bx+Math.cos(a)*31*q*s,by+Math.sin(a)*11.5*q*s)});g.closePath();g.fillStyle='#d9edf4';g.fill();g.save();g.clip();g.globalAlpha=.4;g.fillStyle=pat(g,'ice',.3);g.fillRect(bx-50,by-30,100,60);g.globalAlpha=1;g.fillStyle='rgba(255,255,255,.5)';g.fillRect(bx-40,by-14,80,7);g.restore();g.strokeStyle='rgba(40,62,76,.75)';g.lineWidth=1;g.stroke()}
 // ridge inside: rock pieces of every size, mixed together
 v.ridge.forEach((r,k)=>{if(r<.03)return;const x0=frontX(k)-10,x1=frontX(k)+54;face(x=>at(A,x),x=>at(B,x)+.5,x0,x1);g.fillStyle=pat(g,'soil',.35);g.fill();g.fillStyle='rgba(152,140,122,.46)';g.fill();g.save();g.clip();for(let i=0;i<110;i++){const x=x0+R(i,k+71)*64;stone(g,x,at(B,x)-R(i,k+72)*tall(r)*1.1,.8+R(i,k+73)**3*5.4,i)}g.restore()});
 g.strokeStyle='rgba(255,250,238,.45)';g.lineWidth=.8;g.beginPath();for(let x=-30;x<=668;x+=2)g.lineTo(x,at(A,x));g.stroke();
 // ---- water
 const water=(cx,hw,wl,al=1)=>{let a=cx,b=cx;while(a>cx-hw&&top(a)>wl)a-=1;while(b<cx+hw&&top(b)>wl)b+=1;if(b-a<3)return;g.save();g.globalAlpha=al;
  g.beginPath();g.moveTo(a,wl);for(let x=a;x<=b;x+=2)g.lineTo(x,Math.max(wl,top(x)));g.lineTo(b,wl);g.closePath();const w=g.createLinearGradient(0,wl,0,wl+50);w.addColorStop(0,'rgba(70,140,166,.93)');w.addColorStop(1,'rgba(18,62,92,.97)');g.fillStyle=w;g.fill();
  g.beginPath();g.moveTo(a,wl);g.lineTo(b,wl);for(let q=0;q<=1;q+=.1)g.lineTo(b+DX*q+(vnoise(q*7+cx)-.5)*4*Math.sin(q*3.1),wl+DY*q);for(let q=1;q>=0;q-=.1)g.lineTo(a+DX*q+(vnoise(q*7+cx+30)-.5)*4*Math.sin(q*3.1),wl+DY*q);g.closePath();
  const s=g.createLinearGradient(a,wl+DY,b,wl);s.addColorStop(0,'#b7d3dc');s.addColorStop(.45,'#6fa3b6');s.addColorStop(1,'#4b859d');g.fillStyle=s;g.fill();g.save();g.clip();g.lineWidth=.7;for(let i=0;i<34;i++){const d=R(i,81),x=a+DX*d+R(i,82)*(b-a),l=4+R(i,83)*13;g.strokeStyle=i%2?'rgba(255,255,255,.5)':'rgba(20,70,96,.3)';g.beginPath();g.moveTo(x,wl+DY*d);g.lineTo(x+l,wl+DY*d);g.stroke()}g.restore();
  g.strokeStyle='rgba(255,255,255,.75)';g.lineWidth=1;g.beginPath();g.moveTo(a,wl);g.lineTo(b,wl);g.stroke();g.restore()};
 if(fx<VC-54)water(VC,58,G+mix(vd-2.2,5,v.lake));
 else if(fx<VC+56&&v.lake>0)water(VC,58,G+mix(vd-2.2,5,v.lake));
 if(v.sink>.45)water(KC,40,G+mix(20,6.5,smooth((v.sink-.45)/.55)));
 // ---- the ice sheet
 if(fx>-30){const surf=x=>G+3-IH*Math.pow(clamp((fx-x)/330),.4)-(vnoise(x/21)-.5)*5*clamp((fx-x)/40);
  const xs=[];for(let x=-30;x<fx;x+=x>fx-14?1:3)xs.push(x);xs.push(fx);
  // top of the ice
  const snow=[],steeps=[];for(let i=0;i<xs.length-1;i++){const x=xs[i],n=xs[i+1],y=Math.min(surf(x),top(x)),y2=Math.min(surf(n),top(n)),q=[x,y+.6,n+.7,y2+.6];snow.push(['snow',q]);steeps.push(['s'+Math.round(clamp((y2-y)/(n-x)/3)*14),q])}
  runs(snow,(k,path)=>{g.fillStyle=pat(g,'snow',.5);g.fill(path)});
  runs(steeps,(k,path)=>{const e=k.slice(1)/14;g.fillStyle=`rgba(${mix(255,92,e)|0},${mix(255,136,e)|0},${mix(255,164,e)|0},${mix(.28,.6,e)})`;g.fill(path)});
  for(let i=0;i<13;i++){const x=fx-9-i*i*1.5-R(i,91)*7;if(x<-20)break;const y=surf(x);g.strokeStyle='rgba(52,96,124,.55)';g.lineWidth=1.2;g.beginPath();for(let q=.06;q<=.94;q+=.11)g.lineTo(x+DX*q+(R(i,q*50|0)-.5)*3,y+DY*q);g.stroke()}
  // inside the ice
  g.beginPath();xs.forEach(x=>g.lineTo(x,Math.min(surf(x),top(x))));for(let i=xs.length-1;i>=0;i--)g.lineTo(xs[i],top(xs[i])+.8);g.closePath();
  const q=g.createLinearGradient(0,G-IH,0,G+20);q.addColorStop(0,'#e2f0f5');q.addColorStop(.55,'#a5cbdb');q.addColorStop(1,'#6796ad');g.fillStyle=q;g.fill();g.save();g.clip();g.globalAlpha=.24;g.fillStyle=pat(g,'ice',.5);g.fillRect(-30,-60,700,H+100);g.globalAlpha=1;
  for(let k=1;k<9;k++){g.strokeStyle=k%2?'rgba(255,255,255,.4)':'rgba(44,88,116,.22)';g.lineWidth=k%2?1.3:1;g.beginPath();xs.forEach((x,i)=>{if(i%2===0||i===xs.length-1)g.lineTo(x,mix(top(x),surf(x),k/9.4+.02*Math.sin(x/31+k)))});g.stroke()}
  g.beginPath();xs.forEach(x=>g.lineTo(x,mix(top(x),surf(x),.055+.04*vnoise(x/9))));for(let i=xs.length-1;i>=0;i--)g.lineTo(xs[i],top(xs[i])+2);g.closePath();g.fillStyle='rgba(62,52,44,.62)';g.fill();
  // rocks stuck in the ice always move toward the front
  for(let i=0;i<150;i++){const x=((R(i,101)*760+v.run)%760)-60,h=i<95?R(i,102)*.1:.1+R(i,102)*.42;if(x>fx-3)continue;stone(g,x,mix(top(x),surf(x),h)-1,i<95?1+R(i,103)**2*3.4:2+R(i,103)*3.2,i)}
  g.restore();g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=1.3;g.beginPath();xs.forEach(x=>g.lineTo(x,Math.min(surf(x),top(x))));g.stroke();
  const sh=g.createLinearGradient(fx,0,fx+26,0);sh.addColorStop(0,'rgba(14,20,34,.38)');sh.addColorStop(1,'rgba(14,20,34,0)');g.beginPath();g.moveTo(fx,top(fx));g.lineTo(fx+26,top(fx+26));g.lineTo(fx+26+DX,top(fx+26)+DY);g.lineTo(fx+DX,top(fx)+DY);g.closePath();if(ridgeAt(fx+21)<4){g.fillStyle=sh;g.fill()}
  if(v.arrows>.02){g.globalAlpha=v.arrows;for(const[f,h]of[[.72,.52],[.42,.44]]){const x=Math.max(12,fx)*f+4;if(fx<90&&f<.7)continue;const y=mix(top(x),surf(x),h),l=Math.min(40,fx*.22);g.fillStyle='#fff';g.strokeStyle='#111';g.lineWidth=1.6;g.beginPath();[[-l/2,-4],[l/2-9,-4],[l/2-9,-10],[l/2+6,0],[l/2-9,10],[l/2-9,4],[-l/2,4]].forEach(([a,b])=>g.lineTo(x+a,y+b));g.closePath();g.fill();g.stroke()}g.globalAlpha=1}
 }
 if(plates&&!zoom){for(let i=1;i<=5;i++)plate(g,midX(i),H-13,i);
  g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=1.2;g.setLineDash([4,4]);for(let i=1;i<5;i++){g.beginPath();g.moveTo(EDGE+WIDE*i,H-26);g.lineTo(EDGE+WIDE*i,H);g.stroke()}g.setLineDash([])}
}
const plate=(g,x,y,txt,px=15)=>{g.font=`700 ${px}px "Atkinson Hyperlegible Next",Verdana,sans-serif`;g.textAlign='center';g.textBaseline='middle';const w=Math.max(g.measureText(txt).width+12,22);g.fillStyle='#fff';g.strokeStyle='#111';g.lineWidth=1.5;g.fillRect(x-w/2,y-px*.72,w,px*1.44);g.strokeRect(x-w/2,y-px*.72,w,px*1.44);g.fillStyle='#111';g.fillText(txt,x,y+1)};
// A close look at hard rock from above, with or without scratches. Worked out once, then kept.
const kept={};
function rockTile(scratched){if(kept[scratched])return kept[scratched];const W=480,H=234,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d',{willReadFrequently:true});g.fillStyle=(()=>{const p=g.createPattern(TEX.granite,'repeat');p.setTransform(new DOMMatrix().scale(.8));return p})();g.fillRect(0,0,W,H);
 const im=g.getImageData(0,0,W,H),D=im.data,h=new Float32Array(W*H),n2=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),u=smooth(x-i),w=smooth(y-j);return mix(mix(R(i,j),R(i+1,j),u),mix(R(i,j+1),R(i+1,j+1),u),w)};
 const cuts=scratched?N(46).map(k=>({y:R(k,201)*(H+30)-15,x0:R(k,202)*W*.7-90,l:150+R(k,203)*420,w:.8+R(k,204)**3*5.5,d:.8+R(k,205)*1.9,s:(R(k,206)-.5)*.035})):[];
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){let v=scratched?n2(x/90,y/70)*9+n2(x/14,y/14)*.8:n2(x/60,y/44)*16+n2(x/19,y/17)*9+n2(x/6,y/6)*3.4;for(const q of cuts){if(x<q.x0||x>q.x0+q.l)continue;const e=(y-q.y-(x*q.s)-n2(x/40,q.w)*1.5)/q.w;if(e>-1.6&&e<1.6)v-=q.d*Math.exp(-e*e*2.4)*Math.min(1,(x-q.x0)/22,(q.x0+q.l-x)/22)}h[y*W+x]=v}
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x,j=i*4,a=h[i+(x<W-1?1:0)]-h[i-(x?1:0)],b=h[i+(y<H-1?W:0)]-h[i-(y?W:0)],l=.93+(a*.16+b*.24)*(scratched?1.15:.85);for(let k=0;k<3;k++)D[j+k]=Math.min(255,Math.max(0,(scratched?mix(D[j+k],168,.35):D[j+k]*[.9,.9,.82][k])*l))}
 g.putImageData(im,0,0);return kept[scratched]=c}
const coverFit=(g,im,x,y,w,h)=>{const s=Math.max(w/im.width,h/im.height),a=w/s,b=h/s;g.drawImage(im,(im.width-a)/2,(im.height-b)/2,a,b,x,y,w,h)};
// Close-up views used by the hand lens and the mystery step: [center x, center y below the ground line, zoom]
const FOCUS={ridge:k=>[frontX(k)+32,-16,3.1],valley:()=>[midX(2)+10,14,2.5],kettle:()=>[midX(4)+12,2,3.3],flat:()=>[midX(4)+12,2,3.3],rock:i=>[midX(i)+10,-4,2.8]};
function drawClose(c,v,kind,k){const g=c.getContext('2d');if(kind==='scratches'||kind==='plain'){g.setTransform(1,0,0,1,0,0);coverFit(g,rockTile(kind==='scratches'),0,0,c.width,c.height)}else drawScene(c,v,{zoom:FOCUS[kind](k)})}
let lensPad=null;
function drawLens(c,v,i,kind){lensPad??=document.createElement('canvas');lensPad.width=460;lensPad.height=300;drawClose(lensPad,v,kind,i);patFor=null;
 const g=c.getContext('2d'),z=c.width/640,H=c.height/z,x=Math.min(566,Math.max(74,midX(i)+DX*.5)),y=70,r=61;g.setTransform(z,0,0,z,0,0);const tx=midX(i)+DX/2,ty=H-72-14;
 g.strokeStyle='#111';g.lineWidth=2;g.beginPath();g.ellipse(tx,ty,30,12,0,0,7);g.stroke();g.beginPath();g.moveTo(tx,ty-12);g.lineTo(x,y+r);g.lineWidth=5;g.strokeStyle='#fff';g.stroke();g.lineWidth=2.4;g.strokeStyle='#111';g.stroke();
 g.save();g.beginPath();g.arc(x,y,r,0,7);g.clip();coverFit(g,lensPad,x-r*1.2,y-r,r*2.4,r*2);g.restore();g.lineWidth=7;g.strokeStyle='#111';g.beginPath();g.arc(x,y,r,0,7);g.stroke();g.lineWidth=2;g.strokeStyle='#fff';g.stroke()}
// The real state. Shapes come from the U.S. Census Bureau and Natural Earth (both public domain).
function drawMap(c,pick,v){const g=c.getContext('2d'),z=c.width/640,H=c.height/z;patFor=null;PATS={};
 const closeW=330,cc=drawMap.pad??=document.createElement('canvas');
 g.setTransform(1,0,0,1,0,0);g.fillStyle='#dfe0dc';g.fillRect(0,0,c.width,c.height);const s=H/310;g.setTransform(z*s,0,0,z*s,0,0);const wide=310*1;
 g.save();g.beginPath();g.rect(0,0,wide,310);g.clip();g.lineWidth=.8;g.fillStyle='#e9e9e4';g.strokeStyle='#8c8c88';let p=new Path2D(MAP.others);g.fill(p);g.stroke(p);g.fillStyle='#7fabbd';g.fill(new Path2D(MAP.lk));p=new Path2D(MAP.mi);g.save();g.clip(p);g.fillStyle=pat(g,'soil',.5);g.fillRect(0,0,310,310);g.fillStyle='rgba(128,154,88,.72)';g.fillRect(0,0,310,310);g.restore();g.strokeStyle='#2c3324';g.lineWidth=1;g.stroke(p);
 for(const[k,[x,y]]of Object.entries(MAP.spot)){const on=k===pick;g.beginPath();g.arc(x,y,on?8:5.5,0,7);g.fillStyle=on?'#111':'#fff';g.fill();g.strokeStyle=on?'#fff':'#111';g.lineWidth=2.2;g.stroke();if(on){g.beginPath();g.arc(x,y,10.5,0,7);g.strokeStyle='#111';g.lineWidth=2;g.stroke()}}g.restore();
 g.strokeStyle='#111';g.lineWidth=2;g.beginPath();g.moveTo(wide,0);g.lineTo(wide,310);g.stroke();
 const x0=Math.round(wide*s*z)+Math.round(z),w=c.width-x0;if(pick){cc.width=w;cc.height=c.height;const[kind,k]=PICTURE[pick];drawClose(cc,v,kind,kind==='ridge'?v.ridge.findIndex(r=>r>0):k);patFor=null;g.setTransform(1,0,0,1,0,0);g.drawImage(cc,x0,0)}}
