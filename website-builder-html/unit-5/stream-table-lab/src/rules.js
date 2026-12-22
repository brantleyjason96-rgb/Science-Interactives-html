/* Approved rules, Dec 22. Everything on screen comes from here: picture, speed bar, table, graph, sentences and hints. */
const VARS={slope:['1 book','2 books','3 books'],flow:['None','Slow','Medium','Fast'],grain:['Sand','Small gravel','Pebbles','Stone']};
// The variables students can use now. The tray always holds sand. To add grain size later, put 'grain' in this list.
const READY=['slope','flow'];
const LEVEL=[[0,1,3,5],[0,2,6,7],[0,4,8,9]];                         // water speed: [slope][flow]
const DIST=[[0,4,7,10,12,16,18,27,30,42],[0,0,3,5,7,10,12,19,22,32],[0,0,0,2,3,5,7,12,15,24],[0,0,0,0,0,0,0,3,5,10]]; // cm: [grain][water speed]
const PAN=25;                                                       // cm from the tape line to the pan
const speedWord=l=>l===0?'none':l<4?'slow':l<7?'medium':'fast';
function trial(s){const level=LEVEL[s.slope][s.flow],cm=DIST[s.grain][level],g=VARS.grain[s.grain].toLowerCase();
 return{level,word:speedWord(level),cm,pan:cm>=PAN,why:!level?'No water was poured, so nothing moved.':!cm?`The water was too slow to move the ${g}. 0 cm is a real result.`:cm>=PAN?`The water carried the ${g} ${cm} cm. The water slowed in the pan, and the ${g} settled there.`:`The water carried the ${g} ${cm} cm. Then the water slowed, and the ${g} settled on the tray.`}}
// Second sentence: compares a fair trial (b) with the fair trial before it (a). v is the test variable.
function compareTrials(a,b,v){const A=trial(a),B=trial(b),g=VARS.grain[b.grain].toLowerCase(),up=b[v]>a[v];
 if(!A.cm&&!B.cm)return'Nothing moved in both trials.';
 if(!A.level||!B.level)return`Water has to move to carry the ${g}.`;
 if(v==='slope')return up?`The steeper tray made the water faster. It carried the ${g} farther.`:`The less steep tray made the water slower. It did not carry the ${g} as far.`;
 if(v==='flow')return up?`The faster pour made the water faster. It carried the ${g} farther.`:`The slower pour made the water slower. It did not carry the ${g} as far.`;
 return'The water speed stayed the same. '+(up?'The larger grains did not move as far.':'The smaller grains moved farther.')}
const PATTERN={slope:'farther',flow:'farther',grain:'less'};
if(typeof module!=='undefined')module.exports={VARS,READY,LEVEL,DIST,PAN,trial,compareTrials,PATTERN,speedWord};
