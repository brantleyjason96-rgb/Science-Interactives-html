/* The stream table, seen from the side. tray(canvas, {slope, flow, grain}, t) draws one moment, with t from 0 to 1.
   Distances come from the rules: the front of the grains is always at front(t) x trial(set).cm on the ruler. */
const CM=11,TOP=166,END=[388,162],BOOK=27,PX0=394,PX1=628,POOL=182,FLOOR=227;       // tray end, pan and pool, in drawing units
const POUR=-4.8;                // cm: the water lands on the back of the pile, so it runs through the sand
const tilt=s=>Math.atan((s+1)*BOOK/(END[0]-100));
// Water speed over time, from 0 to 1: it rises, holds, then drops to almost still at t = .8. The grains stop at t = .9.
const flowAt=t=>t<.05?0:t<.18?ease(seg(t,.05,.18)):t<.55?1:t<.8?mix(1,.06,ease(seg(t,.55,.8))):t<.9?mix(.06,0,seg(t,.8,.9)):0;
const TRAVEL=(()=>{const a=[0];for(let i=1;i<=400;i++)a.push(a[i-1]+flowAt(i/400));return a.map(v=>v/a[400])})();
const front=t=>TRAVEL[Math.round(Math.min(1,Math.max(0,t))*400)];
const onTray=(s,d,up=0)=>{const a=tilt(s),l=(PAN-d)*CM;return[END[0]-Math.cos(a)*l-Math.sin(a)*-up,END[1]-Math.sin(a)*l-Math.cos(a)*up]};
// Grain sets: radius in drawing units, and how many. Sizes are for comparing, not to scale.
const SET=[{r:1.9,n:150,tex:'sand',tint:[1.6,1.5,1.3]},{r:3.4,n:52,tex:'rock',tint:[1.05,.92,.78]},{r:6,n:17,tex:'rock',tint:[.86,.84,.84]},{r:11,n:6,tex:'rock',tint:[.74,.78,.84]}];
const sprites=k=>once('spr'+k,()=>N(k===3?9:8).map(i=>stone(i+20+k*9,SET[k].r,SET[k].tex,SET[k].tint.map(v=>v*(.86+R(i+k*5)*.28)))));
// Piles: each grain lands in a column, then rolls to a lower column beside it until the slope is gentle.
const pileOf=(k,cm)=>once('heap'+k+'-'+cm,()=>{const{r,n}=SET[k],col=r*1.8/CM,w=7.2;
 const pile=(back,want)=>{const cols=Math.max(1,Math.floor((-back-r/CM)/col)+1),ht=Array(cols).fill(0),cap=j=>Math.floor(j*.68)+1;   // column 0 is the front
  return want.map((x,i)=>{let j=Math.min(cols-1,Math.max(0,Math.round((-r/CM-x)/col)));if(i===0)j=0;
   for(let q=0;q<cols*2;q++){const h=ht[j],l=j?(ht[j-1]<cap(j-1)?ht[j-1]:99):99,m=j<cols-1?ht[j+1]:99;if(h<cap(j)&&h<=Math.min(l,m)+(k>1?0:1))break;if(l<h&&l<=m)j--;else if(j<cols-1&&(m<h||h>=cap(j)))j++;else break}
   const h=ht[j]++;return{x:-r/CM-(j+(i&&h%2&&j<cols-1?.5:0)+(i?(R(i+5)-.5)*.35:0))*col,h:h*r*1.5}})};
 const u=N(n).map(i=>i?(R(i)+R(i+77))/2:0).sort((p,q)=>p-q),A=pile(-w,u.map(v=>-r/CM-w*v)),B=pile(-w-cm,u.map(v=>-r/CM-w*v-cm*(1-Math.pow(1-v,.55))));
 return u.map((v,i)=>({i,s:A[i].x,h0:A[i].h,e:cm+B[i].x,h1:B[i].h}))});
const plate=(g,x,y,txt,px=15)=>{g.font=`700 ${px}px system-ui,"Segoe UI",Roboto,Arial,sans-serif`;g.textAlign='center';g.textBaseline='middle';const w=g.measureText(txt).width+12;g.fillStyle='#fff';g.strokeStyle='#111';g.lineWidth=1.5;g.beginPath();g.roundRect(x-w/2,y-px*.75,w,px*1.5,4);g.fill();g.stroke();g.fillStyle='#111';g.fillText(txt,x,y+.5)};
const ruler=(g,x,y,from,to,dir)=>{const w=(to-from)*CM;g.fillStyle='#f6e7b4';g.strokeStyle='#4b3d17';g.lineWidth=1;g.beginPath();g.rect(x,y,w,16);g.fill();g.stroke();g.beginPath();for(let c=from;c<=to;c++){const q=x+(c-from)*CM;g.moveTo(q,y);g.lineTo(q,y+(c%5?3.5:6))}g.stroke();
 g.fillStyle='#1c1608';g.font='600 12.5px system-ui,"Segoe UI",Roboto,Arial,sans-serif';g.textBaseline='middle';for(let c=from;c<=to;c+=5){g.textAlign=c===from&&dir?'left':c===to?'right':'center';if(!(c===from&&from===PAN))g.fillText(c,x+(c-from)*CM+(c===to?-2:c===from?2:0),y+11.2)}};
const sceneBack=s=>once('back'+s,()=>layer(g=>{
 g.fillStyle=lin(g,0,0,0,TOP,[0,'#cbd8da'],[1,'#eef2ef']);g.fillRect(0,0,W,H);
 soft(g,14,g=>{g.fillStyle='rgba(255,255,255,.8)';poly(g,[[330,-20],[470,-20],[400,170],[230,170]]);g.fill()});
 // table on the left, lower shelf for the pan on the right
 const wood=(x,y,w,h,a,b,seed)=>{g.save();g.beginPath();g.rect(x,y,w,h);g.clip();g.fillStyle=lin(g,0,y,0,y+h,[0,a],[1,b]);g.fillRect(x,y,w,h);N(26).forEach(i=>{const q=y+R(i+seed)*h;g.strokeStyle=`rgba(${i%2?'70,38,14':'255,222,170'},${.08+R(i+seed*2)*.14})`;g.lineWidth=.6+R(i)*1.2;g.beginPath();for(let k=x;k<=x+w;k+=14)g.lineTo(k,q+Math.sin(k*.018+i)*1.6);g.stroke()});g.restore()};
 g.fillStyle=lin(g,0,TOP,0,H,[0,'#8d9693'],[1,'#6d7674']);g.fillRect(0,TOP+16,W,H);
 wood(-5,TOP,392,22,'#c99561','#99663a',3);g.fillStyle='rgba(255,240,210,.55)';g.fillRect(-5,TOP,392,1.6);
 soft(g,5,g=>{g.fillStyle='rgba(12,16,18,.5)';g.fillRect(-5,TOP+22,392,12)});
 wood(376,FLOOR+5,270,24,'#b98553','#83552f',9);
 // books: the tray rests on their right edge
 N(s+1).forEach(i=>{const y=TOP-(i+1)*BOOK,x=24+[0,-6,5][i],w=100-x+[0,-3,0][i]*(i<s?1:0),c=[['#2f5f86','#1d3f5c'],['#8a3b34','#5d231f'],['#3d6b4a','#25452f']][i];
  shadow(g,x+w/2,TOP+1,w*.62,5,i?0:.5);g.fillStyle=lin(g,0,y,0,y+BOOK,[0,c[0]],[1,c[1]]);g.beginPath();g.roundRect(x,y,w,BOOK-.5,2);g.fill();g.fillStyle='#f1ead8';g.fillRect(x+7,y+3.5,w-9,BOOK-7.5);g.strokeStyle='rgba(120,104,72,.45)';g.lineWidth=.6;g.beginPath();for(let k=y+6;k<y+BOOK-5;k+=2.2){g.moveTo(x+7,k);g.lineTo(x+w-2,k)}g.stroke();g.fillStyle=c[0];g.fillRect(x,y,9,BOOK-.5)});
 const a=tilt(s);soft(g,4,g=>{g.fillStyle='rgba(20,14,8,.35)';poly(g,[[108,TOP],[384,TOP],[384,TOP+4],[130,TOP+7]]);g.fill()});
 // pan
 g.fillStyle='rgba(226,236,240,.55)';poly(g,[[PX0,170],[PX1,170],[PX1-3,FLOOR+5],[PX0+3,FLOOR+5]]);g.fill();
}));
const cup=(g,x,y,f,t)=>{const tip=f?ease(seg(t,0,.06))*(1-ease(seg(t,.58,.7))):0,an=tip*(.72+f*.1),left=f?1-seg(t,.05,.56):1;g.save();g.translate(x,y);g.rotate(an);g.scale(.86,.86);g.translate(-44,-8);
 // the lip is at (44, 8), so the water leaves from one fixed point
 g.beginPath();g.moveTo(3,4);g.lineTo(44,8);g.lineTo(39,44);g.lineTo(8,44);g.closePath();g.fillStyle='rgba(236,246,250,.62)';g.fill();g.save();g.clip();g.translate(24,44);g.rotate(-an);g.fillStyle='rgba(74,150,180,.75)';g.fillRect(-60,-34*left*(1-.35*tip),120,90);g.restore();
 g.strokeStyle='#47606b';g.lineWidth=1.8;g.stroke();g.beginPath();g.moveTo(5,12);g.quadraticCurveTo(-13,12,-10,26);g.quadraticCurveTo(-8,36,7,35);g.lineWidth=4;g.stroke();g.strokeStyle='#a3261d';g.lineWidth=1.3;g.beginPath();N(3).forEach(i=>{g.moveTo(27,17+i*8);g.lineTo(37,17+i*8)});g.stroke();g.restore()};
function tray(c,set,t){
 const g=c.getContext('2d'),z=c.width/W,s=set.slope??0,f=set.flow??0,k=set.grain??0,ready=set.slope!==undefined&&set.flow!==undefined&&set.grain!==undefined;
 const r=ready?trial({slope:s,flow:f,grain:k}):{level:0,cm:0},a=tilt(s),v=flowAt(t),D=r.cm*front(t),G=SET[k];const bg=once('bg'+s+c.width,()=>{const q=cv(c.width,c.height);q.getContext('2d').drawImage(sceneBack(s),0,0,c.width,c.height);return q});g.setTransform(1,0,0,1,0,0);g.drawImage(bg,0,0);g.setTransform(z,0,0,z,0,0);
 const run=f?TRAVEL[Math.round(t*400)]:0,wet=f?seg(t,.06,.06+.3/(1+r.level*.35)):0,th=(1.6+f*1.5)*(v?Math.max(.35,v):0);
 // pool
 const lift=f?4*seg(t,.12,.7):0,pool=POOL-lift;g.save();poly(g,[[PX0,170],[PX1,170],[PX1-3,FLOOR+5],[PX0+3,FLOOR+5]]);g.clip();g.fillStyle=lin(g,0,pool,0,FLOOR,[0,'rgba(120,184,196,.8)'],[1,'rgba(44,112,134,.88)']);g.fillRect(PX0,pool,PX1-PX0,60);
 // delta: sediment that reached the pan
 const inPan=(D-PAN)*CM;let wedge=null;if(inPan>0){const hgt=Math.min(FLOOR+3-POOL,inPan*.62);wedge={x0:END[0],x1:END[0]+inPan,h:hgt};const p=rough([[PX0-4,FLOOR+5],[PX0-4,FLOOR+3-hgt],[END[0]+inPan*.25,FLOOR+3-hgt*.86],[END[0]+inPan*.7,FLOOR+3-hgt*.32],[END[0]+inPan,FLOOR+3],[END[0]+inPan,FLOOR+5]],2,2,4);poly(g,p);g.fillStyle=k?fillTex(g,'rock',.3):fillTex(g,'sand',.3);g.fill();g.fillStyle=k?'rgba(120,100,78,.35)':'rgba(255,226,166,.28)';g.fill()}
 g.restore();
 // tray, with its ruler on the near side
 g.save();g.translate(END[0],END[1]);g.rotate(a);const x0=-PAN*CM;g.fillStyle=lin(g,0,0,0,5,[0,'#f7fafb'],[1,'#8c9ba1']);g.strokeStyle='#4d5b61';g.lineWidth=1;g.beginPath();g.moveTo(x0-88,-20);g.lineTo(x0-84,-20);g.lineTo(x0-82,0);g.lineTo(6,0);g.lineTo(6,4);g.lineTo(x0-85,4);g.closePath();g.fill();g.stroke();
 g.fillStyle='rgba(20,30,34,.12)';g.fillRect(x0-82,-1.5,-x0+88,1.5);ruler(g,x0,4,0,PAN,true);
 g.fillStyle='#b3261e';g.fillRect(x0-1.4,-10,2.8,14);
 // water sheet, behind the grains
 if(wet>0&&th>0){const p0=x0+POUR*CM,w=(-p0+6)*wet;g.save();g.beginPath();g.moveTo(p0,1);for(let x=0;x<=w;x+=6)g.lineTo(p0+x,-th-Math.sin(x*.16-run*60)*th*.16);g.lineTo(p0+w,1);g.closePath();g.fillStyle='rgba(70,150,182,.62)';g.fill();g.restore()}
 g.restore();
 // grains
 const spr=sprites(k),L=pileOf(k,r.cm),q=r.cm?D/r.cm:0,ca=Math.cos(a),sa=Math.sin(a),moving=v>0&&r.cm>0;
 if(set.grain!==undefined)for(let j=L.length-1;j>=0;j--){const m=L[j],go=m.e-m.s,d=mix(m.s,m.e,q),h=mix(m.h0,m.h1,q)+(moving&&go>r.cm*.25?Math.abs(Math.sin(t*46+m.i*1.7))*Math.min(6,G.r*.9)*v:0),e=d+G.r/CM;let x,y;
  if(e<=PAN||!wedge){[x,y]=onTray(s,d,G.r*.8+h)}else{x=END[0]+(d-PAN)*CM;const u=Math.min(1,Math.max(0,(d-PAN)/(D-PAN)));y=FLOOR+3-wedge.h*Math.pow(1-u,1.35)-G.r*.8-Math.min(h,G.r*2)*(1-u);if(d<PAN)y=mix(END[1]-G.r*.8,y,seg(e,PAN,PAN+G.r/CM*2))}
  const sp=spr[m.i%spr.length];if(G.r<2.5)g.drawImage(sp.c,x-sp.w/2,y-sp.h/2,sp.w,sp.h);   // sand is too small to see it turn
  else put(g,sp,x,y,m.i+(go>r.cm*.25?q*r.cm*CM/G.r*.35:0))}
 // moving water in front, with streaks that travel at the water speed
 g.save();g.translate(END[0],END[1]);g.rotate(a);if(wet>0&&th>0){const p0=x0+POUR*CM,w=(-p0+6)*wet;g.save();g.beginPath();g.rect(p0,-th-3,w,th+4);g.clip();g.fillStyle='rgba(120,196,218,.28)';g.fillRect(p0,-th,w,th);g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=1.2;g.beginPath();N(16).forEach(i=>{const x=((R(i)+run*(1+r.level*.75))%1)*(-p0+30),l=5+r.level*2.6;g.moveTo(p0+x,-th*(.25+R(i+5)*.8));g.lineTo(p0+x-l,-th*(.25+R(i+5)*.8))});g.stroke();g.restore()}g.restore();
 if(wet>=1&&th>0){g.fillStyle='rgba(120,190,210,.75)';poly(g,[[END[0]+3,END[1]-th],[END[0]+8+r.level*.8,END[1]+3],[END[0]+10+r.level,pool+1],[END[0]+4,pool+1]]);g.fill()}
 // pool surface, front glass and pan ruler
 g.save();g.beginPath();for(let x=PX0+1;x<=PX1-1;x+=5)g.lineTo(x,pool+Math.sin(x*.07-run*40)*(.4+1.6*v*(f/3)));g.strokeStyle='rgba(255,255,255,.9)';g.lineWidth=1.8;g.stroke();g.strokeStyle='#4d5b61';g.lineWidth=2;poly(g,[[PX0,170],[PX0+3,FLOOR+5],[PX1-3,FLOOR+5],[PX1,170]]);g.beginPath();g.moveTo(PX0,170);g.lineTo(PX0+3,FLOOR+5);g.lineTo(PX1-3,FLOOR+5);g.lineTo(PX1,170);g.stroke();g.restore();
 ruler(g,END[0],FLOOR+5,PAN,46,false);
 // pour
 const tp=onTray(s,POUR,0),lip=[tp[0]-3,tp[1]-[70,60,44][s]];if(f&&t>.045&&t<.6){const w=[0,2.2,4.6,7.6][f]*Math.min(1,seg(t,.045,.08),1-seg(t,.55,.6)),y1=mix(lip[1],tp[1]-2,seg(t,.045,.08));g.fillStyle=lin(g,lip[0]-w/2,0,lip[0]+w,0,[0,'rgba(200,232,242,.9)'],[1,'rgba(70,146,178,.85)']);poly(g,[[lip[0]-w*.4,lip[1]],[lip[0]+w*.6,lip[1]],[lip[0]+w*.7+1,y1],[lip[0]-w*.4+1,y1]]);g.fill()}
 cup(g,lip[0]+185*(f?1-ease(seg(t,0,.045)):1),lip[1],f,t);   // the cup waits beside the pile, then moves in to pour
 // where the front of the grains stopped
 if(t>=1&&ready){const x=r.pan?END[0]+(r.cm-PAN)*CM:onTray(s,r.cm)[0],y=r.pan?FLOOR+4:onTray(s,r.cm)[1],up=r.pan?74:r.cm<8?44:52,lx=x+(r.cm<8?26:0);g.strokeStyle='#fff';g.lineWidth=4;g.beginPath();g.moveTo(x,y);g.lineTo(x,y-up+22);g.lineTo(lx,y-up+8);g.stroke();g.strokeStyle='#111';g.lineWidth=1.8;g.stroke();plate(g,lx,y-up,r.cm+' cm')}
}
// Small size pictures for the grain choices. All four use the same scale.
function sizePic(c,k){const g=c.getContext('2d'),z=c.width/30;g.setTransform(z,0,0,z,0,0);const G=SET[k],n=[14,7,3,1][k],p=[[15,15],[8,20],[22,20],[15,24],[9,11],[22,10],[15,6],[4,15],[26,15],[12,17],[19,14],[6,25],[24,26],[19,24]];N(n).forEach(i=>{const q=k===2?[[9,20],[21,19],[15,9]][i]:p[i];put(g,sprites(k)[i%8],q[0],q[1],i)})}
