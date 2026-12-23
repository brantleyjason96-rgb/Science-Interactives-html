/* ===== 1. RULES: the land, the rain and the measurements. Picture, sentences, hints and answers all read this. ===== */
if(typeof module!=='undefined'&&typeof step==='undefined')Object.assign(globalThis,require('./engine.test.js'));
const GW=128,GH=92,SEA=7,TIME={short:90,medium:160,long:240},DRY=50;                              // the back of the land is y=0, the sea is at the front
const hash=(i,j)=>{const x=Math.sin(i*127.1+j*311.7+11.7)*43758.5453;return x-Math.floor(x)};
const vn=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),u=x-i,v=y-j,s=u*u*(3-2*u),w=v*v*(3-2*v),a=hash(i,j),b=hash(i+1,j),c=hash(i,j+1),d=hash(i+1,j+1);return a+(b-a)*s+(c-a)*w+(a-b-c+d)*s*w};
const fb=(x,y)=>vn(x,y)*.52+vn(x*2.1+7,y*2.1)*.27+vn(x*4.3,y*4.3+3)*.14+vn(x*8.7+2,y*8.7)*.07;
const PLACES={west:26,middle:66,east:104};                       // where each valley reaches the sea
const clamp01=t=>t<0?0:t>1?1:t;
const smooth01=t=>t<=0?0:t>=1?1:t*t*(3-2*t);
// Three valleys with ridges between them. The top of the east valley bends west, so the nearest mountain is not always the right one.
const valleyX=(k,t)=>({west:26+10*Math.sin(t*3),middle:66+7*Math.sin(t*4+1),east:104-14*t+6*Math.sin(t*5)})[k];
function makeLand(){const b=new Float32Array(GW*GH);for(let y=0;y<GH;y++)for(let x=0;x<GW;x++){
  const coast=62+(fb(x/17,3)-.5)*13,t=(coast-y)/62;                // 0 at the shore, 1 at the back
  let near=99;for(const k in PLACES)near=Math.min(near,Math.abs(x-valleyX(k,Math.max(0,t))));
  const ridge=smooth01(near/19),up=Math.max(0,t);
  let h=SEA+(t>0?.6+up*13+ridge*(1.5+up*15)*(.55+fb(x/11,y/11)*.9)+(fb(x/5,y/5)-.5)*4.5*(.25+up):-.7+t*9+(fb(x/9,y/9)-.5)*.5);
  b[y*GW+x]=Math.max(.5,h)}return b}
const LAND=makeLand();
const RAIN={light:.0008,medium:.0017,heavy:.003},ROCK={soft:0,medium:.82,hard:1};
// A storm is a rain amount, a kind of rock, and where the rain falls (everywhere, or over one mountain).
function newRun({rock='soft',land=LAND}={}){const sim=createSim(GW,GH);sim.b.set(land);sim.hard.fill(ROCK[rock]);sim.land=land;
  sim.p=resolveParams({dt:.2,seaLevel:SEA,evaporation:.012,openEdges:false,erosion:2.6,capacity:1.6,depthRamp:.25,maxErode:.06,hardResist:.95,thermal:.5,talus:1.6});return sim}
function rainOn(sim,{rain='light',at=null}){if(at===null){sim.spring.fill(0);sim.p.rain=0;for(let y=0;y<GH;y++)sim.spring.fill(RAIN[rain]*clamp01((58-y)/14),y*GW,y*GW+GW);return sim}
  sim.p.rain=0;sim.spring.fill(0);const [cx,cy]=at;for(let y=0;y<GH;y++)for(let x=0;x<GW;x++){const d=Math.hypot(x-cx,y-cy);if(d<11&&y<60)sim.spring[y*GW+x]=.07*(1-d/11)}return sim}
// After the storm the rain stops and most of the water runs off, so students can see the land.
const tick=(sim,n,steps)=>{if(n===steps){sim.p.rain=0;sim.spring.fill(0);sim.p.evaporation=.12}step(sim,sim.p)};
// How much land the water wore away, how much new sediment sits in the sea, and how much new land there is near a place on the coast.
function measure(sim,x0=0,x1=GW-1){let worn=0,sea=0,land=0,deep=0,carried=0;for(let y=0;y<GH;y++)for(let x=x0;x<=x1;x++){const i=y*GW+x,was=sim.land[i],d=sim.b[i]-was;
  if(was>=SEA){if(d<0){worn-=d;if(-d>deep)deep=-d}}else{if(d>0)sea+=d;if(sim.b[i]>=SEA)land++}}return{worn,sea,land,deep}}
// Three variables, three choices each. Every trial starts with the same new land.
const VARS={rain:['light','medium','heavy'],rock:['soft','medium','hard'],time:['short','medium','long']};
const startTrial=v=>rainOn(newRun(v),v), stepsFor=v=>TIME[v.time];
const results=sim=>({worn:Math.round(measure(sim).worn/50)*50,land:Math.round(measure(sim).land/10)*10});   // rounded, because this is a model
if(typeof module!=='undefined')module.exports={VARS,startTrial,stepsFor,results,tick,DRY,LAND};
