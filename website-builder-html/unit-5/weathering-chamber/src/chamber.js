/* The weathering chamber. chamber(canvas, {rock, climate}, chemical, physical, t) draws one moment.
   chemical and physical are the final bar amounts (0 to 20) and t runs from 0 to 1, so the picture always follows the rules. */
const SHAPE=[[206,238],[198,190],[214,138],[256,98],[318,86],[376,96],[420,134],[440,186],[434,238],[320,246]];
const SKIN={Limestone:{tex:'limestone',tint:[1.02,1.03,1.05],aged:[.72,.68,.58],bump:.02,ts:1.1},Sandstone:{tex:'sandstone',tint:[.98,.9,.82],aged:[.66,.5,.4],bump:.022,ts:.9},Granite:{tex:'granite',tint:[1,.98,.97],aged:[.8,.68,.52],bump:.004,ts:.8}};
const bodyOf=(rock,old)=>once(rock+old,()=>{const s=SKIN[rock],b=bakeRock(SHAPE,{tex:s.tex,tint:old?s.aged:s.tint,bump:s.bump,ts:s.ts,seed:11,faces:22,edge:7,slope:.85,k:.4});
 if(rock==='Sandstone'){const g=cx(b.c);g.globalCompositeOperation='source-atop';N(12).forEach(i=>{g.strokeStyle=`rgba(${i%2?'112,58,24':'255,226,184'},${.14+R(i)*.16})`;g.lineWidth=2+R(i+3)*5;g.beginPath();for(let x=180;x<=460;x+=6){const y=96+i*13+Math.sin(x*.02+i)*3;x>180?g.lineTo(x,y):g.moveTo(x,y)}g.stroke()});g.globalCompositeOperation='source-over'}
 return b});
const chips=rock=>once('chips'+rock,()=>N(9).map(i=>stone(i+30,7+R(i)*7,SKIN[rock].tex,SKIN[rock].tint)));
// Six cracks, in the order they open.
const CRACKS=[[[322,80],[314,112],[326,144],[312,178],[322,214]],[[262,92],[270,122],[258,150],[268,176]],[[386,96],[376,126],[388,152],[374,186]],[[214,140],[236,152],[250,176],[246,200]],[[432,154],[410,166],[402,192],[408,212]],[[344,86],[352,108],[346,132],[356,156]]].map((c,i)=>{let p=c;for(let k=0;k<2;k++){const o=[];p.forEach((a,j)=>{o.push(a);const b=p[j+1];if(b)o.push([(a[0]+b[0])/2+(R(i*9+j+k*5)-.5)*7,(a[1]+b[1])/2])});p=o}return p});
// Places along the outline where pieces break off, and where each lands beside the rock.
const BREAK=[[434,150],[212,146],[404,112],[440,196],[200,190],[250,100],[424,222],[288,90],[206,222],[362,92],[438,172],[230,118],[330,86],[418,132],[202,168],[388,100]].map(([x,y],i)=>({x,y,r:9+R(i+4)*8,lx:x>318?456+(i*37%74):184-(i*41%78),ly:238-(i%3)*3}));
const crackPath=(g,p,w,len)=>{const n=Math.max(2,Math.ceil(p.length*len)),q=p.slice(0,n);g.beginPath();q.forEach(([x,y],i)=>{const h=w*(1-i/(n-1||1))/2;i?g.lineTo(x-h,y):g.moveTo(x-h,y)});q.slice().reverse().forEach(([x,y],i)=>g.lineTo(x+w*(i/(n-1||1))/2,y));g.closePath()};

const BOX=[184,70,270,186];
const sized=(rock,old,z)=>once('sized'+rock+old+z,()=>{const b=bodyOf(rock,old),c=cv(BOX[2]*z,BOX[3]*z),g=c.getContext('2d');g.setTransform(z,0,0,z,-BOX[0]*z,-BOX[1]*z);g.drawImage(b.c,b.x,b.y,b.w,b.h);return c});
function rockNow(g,rock,chemEnd,physEnd,t,ice,s,own){
 const chem=chemEnd*t,phys=physEnd*t,pieces=physEnd?Math.max(1,Math.min(BREAK.length,Math.round(physEnd*.9))):0,m=t*pieces;   // every piece has landed when t = 1
 // Work on a small canvas that holds only the rock, at the size it is shown.
 const z=Math.round(s*100)/100,c=own?own.c??=cv(BOX[2]*z,BOX[3]*z):once('work'+z,()=>cv(BOX[2]*z,BOX[3]*z)),o=c.getContext('2d'),q=chem/20;
 // Side by side, the slow rock is redrawn about 12 times a second. Weather and falling pieces still move every frame.
 if(!own||own.t===undefined||t===0||t===1||Math.abs(t-own.t)>=1/60){if(own)own.t=t;
 o.setTransform(1,0,0,1,0,0);o.globalCompositeOperation='copy';o.globalAlpha=1;o.drawImage(sized(rock,0,z),0,0);o.globalCompositeOperation='source-over';if(q>.01){o.globalAlpha=Math.min(1,q*1.1);o.drawImage(sized(rock,1,z),0,0);o.globalAlpha=1}
 o.setTransform(z,0,0,z,-BOX[0]*z,-BOX[1]*z);
 // chemical: holes and pits
 N(46).forEach(i=>{const r=Math.min(1,Math.max(0,q*1.9-R(i)*.9))*(3+R(i+7)*8);if(r<.5)return;const x=222+R(i+11)*200,y=106+R(i+23)*126;o.save();o.globalCompositeOperation='source-atop';o.beginPath();o.ellipse(x+.9,y+1.1,r*1.12,r*.86,0,0,7);o.fillStyle='rgba(255,250,236,.7)';o.fill();o.beginPath();o.ellipse(x,y,r*1.1,r*.82,0,0,7);o.fillStyle=lin(o,x-r,y-r,x+r,y+r,[0,'rgba(34,28,20,.95)'],[1,'rgba(120,106,84,.9)']);o.fill();o.restore()});
 // physical: cracks
 const n=phys>0?Math.min(6,1+Math.floor(phys/3.2)):0;o.globalCompositeOperation='source-atop';
 N(n).forEach(i=>{const s=Math.min(1,(phys-i*2.6)/8+.12);if(s<=0)return;const w=1.2+s*(i?5:11)*Math.min(1,phys/12+.15),l=Math.min(1,.35+s*.8);crackPath(o,CRACKS[i],w+2.4,l);o.fillStyle='rgba(14,12,10,.85)';o.fill();if(ice!==null&&w>1.6){crackPath(o,CRACKS[i],w,l);o.fillStyle=ice>.5?'#dff2f9':'#3f8ba3';o.fill()}});
 // edges: chemical wear rounds them, physical breaks notches
 o.globalCompositeOperation='destination-out';SHAPE.slice(1,8).forEach(([x,y],i)=>{const r=q*(12+R(i)*9);if(r>1){o.beginPath();o.arc(x+(x-320)*.05,y-6,r,0,7);o.fill()}});
 BREAK.forEach((k,i)=>{const s=Math.min(1,Math.max(0,m-i));if(s>0){o.beginPath();N(7).forEach(j=>{const an=j/7*6.283,r=k.r*(.8+R(i*7+j)*.5)*Math.min(1,s*3);o.lineTo(k.x+Math.cos(an)*r,k.y+Math.sin(an)*r)});o.fill()}});
 o.globalCompositeOperation='source-over'}
 shadow(g,322,241,136,10,.5);g.drawImage(c,BOX[0],BOX[1],c.width/z,c.height/z);
 const st=chips(rock);BREAK.forEach((k,i)=>{const s=Math.min(1,Math.max(0,m-i));if(s<=0)return;if(s>=1)shadow(g,k.lx+2,244,k.r*1.2,4,.4);put(g,st[i%9],mix(k.x,k.lx,ease(s)),mix(k.y,k.ly,s*s),s*4+i,k.r/13)});
 if(rock==='Sandstone'&&phys>0){g.fillStyle='#b98a52';N(Math.round(phys*7)).forEach(i=>{const d=i%2?1:-1;g.beginPath();g.arc(320+d*(116+R(i)*78),243-R(i+2)*4,1.1+R(i+5),0,7);g.fill()})}
}
const SKY={'Warm and wet':['#6f9a93','#d5e4d4'],'Freeze and thaw':['#8ba3ba','#e6edf2'],'Hot and dry':['#e2b36a','#fbecc8'],'Always frozen':['#5d83a8','#cfe2ee'],none:['#b9c7cc','#e6ecee']};
const backOf=cl=>once('back'+cl,()=>layer(g=>{const[a,b]=SKY[cl];g.fillStyle=lin(g,0,0,0,230,[0,a],[1,b]);g.fillRect(0,0,W,H);
 if(cl==='Warm and wet'){clouds(g,.5);land(g,[[-20,236],[W+20,236],[W+20,H+30],[-20,H+30]],'soil',.4,{dark:'rgba(20,14,6,.3)'})}
 else if(cl==='Hot and dry'){land(g,[[-20,236],[W+20,236],[W+20,H+30],[-20,H+30]],'sand',.35,{tint:'rgba(255,226,168,.5)',dark:'rgba(80,52,16,.3)'})}
 else if(cl==='none'){g.fillStyle='#9aa6a8';g.fillRect(0,236,W,40)}
 else land(g,[[-20,236],[W+20,236],[W+20,H+30],[-20,H+30]],cl==='Always frozen'?'snow':'soil',.5,cl==='Always frozen'?{tint:'rgba(255,255,255,.6)',dark:'rgba(120,160,200,.25)'}:{dark:'rgba(20,14,6,.3)'})}));

const snowOf=()=>once('snowground',()=>{const c=cv(W*1.6,(H-225)*1.6),g=c.getContext('2d');g.scale(1.6,1.6);g.translate(0,-225);land(g,[[-20,235],[W+20,235],[W+20,H+30],[-20,H+30]],'snow',.5,{amp:1,dark:'rgba(120,160,200,.25)'});return c});
// view = how many of the 640 units to show, centered on the rock
function chamber(c,set,chem,phys,t,view=W){
 const g=c.getContext('2d'),s=c.width/view;g.setTransform(s,0,0,s,-(W-view)/2*s,0);const cl=set.climate||'none',x0=(W-view)/2;
 const bg=once('bg'+cl+view+c.width,()=>{const k=cv(c.width,c.height),q=k.getContext('2d');q.setTransform(s,0,0,s,-x0*s,0);q.drawImage(backOf(cl),0,0,W,H);return k});g.setTransform(1,0,0,1,0,0);g.drawImage(bg,0,0);g.setTransform(s,0,0,s,-x0*s,0);
 const cyc=(1-Math.cos(t*Math.PI*2*3))/2,cold=cl==='Freeze and thaw'?1-cyc:cl==='Always frozen'?1:0;   // three slow freeze and thaw cycles
 if(cl==='Freeze and thaw'){g.globalAlpha=cold;g.fillStyle='rgba(120,170,215,.35)';g.fillRect(0,0,W,H);g.drawImage(snowOf(),0,225,W,H-225);g.globalAlpha=1;if(cold<.9){g.fillStyle=`rgba(110,170,190,${.7*(1-cold)})`;g.beginPath();g.ellipse(330,247,215,5,0,0,7);g.fill()}}
 if(cl==='Hot and dry'){const x=x0+view*(.16+.1*t),q=g.createRadialGradient(x,50,4,x,50,70);q.addColorStop(0,'rgba(255,252,226,1)');q.addColorStop(.28,'rgba(255,240,170,.95)');q.addColorStop(.36,'rgba(255,230,150,.4)');q.addColorStop(1,'rgba(255,230,150,0)');g.fillStyle=q;g.fillRect(x-70,0,140,130)}
 if(set.rock)rockNow(g,set.rock,chem,phys,t,cold>0||cl==='Freeze and thaw'?cold:cl==='Warm and wet'?0:null,s,view<W?c.own??={}:null);
 if(cl==='Warm and wet'){g.fillStyle='rgba(120,176,186,.6)';g.beginPath();g.ellipse(330,250,230,5,0,0,7);g.fill();rainOn(g,t,90)}
 if(cold>.02){g.fillStyle='#fff';N(cl==='Always frozen'?26:46).forEach(i=>{const y=((R(i+40)+t*(.5+R(i)*.7))%1)*240;g.globalAlpha=cold*(.5+R(i+5)*.5);g.beginPath();g.arc((R(i)*W+Math.sin(t*6+i)*6+W)%W,y,1+R(i+5)*1.6,0,7);g.fill()});g.globalAlpha=1}
 // glass and frame
 g.fillStyle=lin(g,x0,0,x0+view,H,[0,'rgba(255,255,255,.3)'],[.14,'rgba(255,255,255,.05)'],[.15,'rgba(255,255,255,0)'],[.8,'rgba(255,255,255,0)'],[.81,'rgba(255,255,255,.12)'],[.9,'rgba(255,255,255,0)']);g.fillRect(x0,0,view,H);
 g.lineWidth=14;g.strokeStyle='#2b3a41';g.strokeRect(x0+5,5,view-10,H-10);g.lineWidth=2;g.strokeStyle='#8fa3ab';g.strokeRect(x0+11.5,11.5,view-23,H-23);
}
