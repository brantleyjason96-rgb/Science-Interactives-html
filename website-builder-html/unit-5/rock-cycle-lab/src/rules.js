// W1 Rock Cycle Lab. One set of rules for the pictures, hints, map and key.
const PROCESSES={melt:'Melting',cool:'Cooling and crystallization',erode:'Weathering and erosion',build:'Deposition, compaction, cementation',heat:'Heat and pressure'};
const TYPES={magma:'Magma',igneous:'Igneous rock',sedimentary:'Sedimentary rock',metamorphic:'Metamorphic rock',sediment:'Sediment'};
// The page remembers the sample, so sandstone never turns into gneiss.
const SAMPLES={magma:['magma','Magma'],granite:['igneous','Granite'],sandstone:['sedimentary','Sandstone'],gneiss:['metamorphic','Gneiss'],quartzite:['metamorphic','Quartzite'],sand:['sediment','Sand']};
const START={magma:'magma',igneous:'granite',sedimentary:'sandstone',metamorphic:'gneiss',sediment:'sand'};
const ERODE='The rock was lifted to Earth’s surface. Water, wind and ice broke it into pieces and carried them away.',MELT='Deep inside Earth, the rock got so hot that it melted.';
const NEXT={
 magma:{cool:['granite','The magma lost heat. Crystals formed, and it hardened into igneous rock.']},
 granite:{melt:['magma',MELT],erode:['sand',ERODE],heat:['gneiss','Heat and pressure changed the rock deep inside Earth. It stayed solid.']},
 sandstone:{melt:['magma',MELT],erode:['sand',ERODE],heat:['quartzite','Heat and pressure changed the rock deep inside Earth. It stayed solid.']},
 gneiss:{melt:['magma',MELT],erode:['sand',ERODE],heat:['gneiss','More heat and pressure changed the rock again. It is still metamorphic rock.']},
 quartzite:{melt:['magma',MELT],erode:['sand',ERODE],heat:['quartzite','More heat and pressure changed the rock again. It is still metamorphic rock.']},
 sand:{erode:['sand','Water carried the sediment farther. It is still sediment.'],build:['sandstone','The sediment settled in layers. The layers were pressed and stuck together into rock.']}};
const SOLID={cool:'This rock is already solid. Only melted rock can cool into igneous rock.',build:'This rock is already one solid piece. Only loose sediment can be pressed and stuck together.'};
const HINT={
 magma:{melt:'Magma is already melted.',erode:'This magma is deep underground. Water, wind and ice break down rock at Earth’s surface.',build:'Magma is melted rock. Only loose sediment can be pressed and stuck together.',heat:'This process changes solid rock. Magma is melted.'},
 igneous:SOLID,sedimentary:SOLID,metamorphic:SOLID,
 sediment:{melt:'This sediment is loose. In this model, it must become rock before it can melt.',cool:'Sediment is not melted. Only melted rock can cool into igneous rock.',heat:'This sediment is loose. In this model, it must become rock first.'}};
const typeOf=s=>SAMPLES[s][0];
const run=(s,p)=>{const n=NEXT[s][p];return n?{to:n[0],text:n[1],kind:typeOf(n[0])===typeOf(s)?'stay':'change'}:{to:s,text:HINT[typeOf(s)][p],kind:'hint'}};
const POWER={sun:'Sun and gravity',inside:'Earth’s inside heat',leaves:'Heat leaves'};
const ENERGY={erode:'sun',build:'sun',melt:'inside',heat:'inside',cool:'leaves'};
const ENERGY_HINT={erode:'This happens at Earth’s surface. What moves water, wind and pieces of rock there?',build:'Sediment settles and piles up. What pulls it down?',melt:'This happens deep inside Earth. What is it like there?',heat:'This happens deep inside Earth. What is it like there?',cool:'Magma is very hot. What must change before it can harden?'};
const ENERGY_YES={erode:'Yes. The Sun powers wind and moving water. Gravity pulls pieces downhill.',build:'Yes. Gravity pulls sediment down, and the weight presses the layers. The Sun powers the water cycle that moves the water.',melt:'Yes. Earth is hot inside. Enough heat melts rock.',heat:'Yes. Earth is hot inside. The heat and the weight of rock above change it.',cool:'Yes. Heat leaves the magma, so it cools and hardens.'};
const PREDICT=[['metamorphic','erode'],['sedimentary','heat'],['magma','cool'],['sediment','build']];
const MISSIONS=[['igneous','sedimentary'],['sediment','igneous']],PATHS=['sedimentary','metamorphic'];
function shortest(a,b){let q=[[START[a],[]]];for(let d=0;d<9;d++){const hit=q.filter(x=>x[1].length&&typeOf(x[0])===b);if(hit.length)return hit.map(x=>x[1]);q=q.flatMap(([s,p])=>Object.keys(NEXT[s]).map(k=>[NEXT[s][k][0],[...p,k]]))}}
// Two paths count as different only if the real changes differ. "Stays" are ignored.
const changes=(s,path)=>path.filter(p=>{const r=run(s,p);s=r.to;return r.kind==='change'}).join();
const differ=(s,a,b)=>changes(s,a)!==changes(s,b);
if(typeof module!=="undefined")module.exports={PROCESSES,TYPES,SAMPLES,START,NEXT,HINT,run,typeOf,POWER,ENERGY,ENERGY_HINT,ENERGY_YES,PREDICT,MISSIONS,PATHS,shortest,differ};
