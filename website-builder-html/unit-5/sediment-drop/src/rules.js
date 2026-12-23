/* Approved rules, Dec 23. The picture, table, magnifier, cores, sentences and hints all come from here. */
const SIZES=['Gravel','Sand','Silt','Clay'],SPEEDS=['Slow','Medium','Fast'],PLACES=['In the river','Near the river','Middle','Far','Still floating'];
// Parts out of 10: [river speed][size][place]
const PARTS=[
 [[10,0,0,0,0],[4,6,0,0,0],[0,7,3,0,0],[0,0,6,3,1]],
 [[3,7,0,0,0],[0,8,2,0,0],[0,1,7,2,0],[0,0,1,6,3]],
 [[0,9,1,0,0],[0,3,7,0,0],[0,0,2,7,1],[0,0,0,4,6]]];
const most=(s,k)=>PARTS[s][k].indexOf(Math.max(...PARTS[s][k]));                 // where most of a size ended up
const mainAt=(s,p)=>{const m=Math.max(...PARTS[s].map(r=>r[p]));return m?[0,1,2,3].filter(k=>PARTS[s][k][p]>m/2):[]}; // main sizes at a place
const coreSize=s=>mainAt(s,2)[0];                                                // the core comes from the middle of the lake
const WHY=['The slow river dropped its gravel before the lake. In the lake, the water slowed even more, and the sand and silt settled near the river.',
 'The water slowed in the lake. Most of the gravel and sand settled near the river. Smaller grains went farther.',
 'The fast river carried all of its gravel into the lake. The water slowed there, and the gravel dropped first. Most of the clay is still floating.'];
const CORES=[[1,0,2],[0,2,1]];                                                   // river speeds, first flood to last
const fastest=f=>[0,1,2].filter(i=>f[i]===Math.max(...f));                        // which floods were fastest (ties allowed)
const compareCore=(want,got)=>want.every((s,i)=>s===got[i])?'match':want.every((s,i)=>s===got[2-i])?'flip':'diff';
if(typeof module!=='undefined')module.exports={SIZES,SPEEDS,PLACES,PARTS,most,mainAt,coreSize,WHY,CORES,fastest,compareCore};
