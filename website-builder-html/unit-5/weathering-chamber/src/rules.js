/* W4 rules, approved at checkpoint 2 (Dec 22). The picture, bars, sentences, hints and answer key all read this file. */
const ROCKS=['Limestone','Sandstone','Granite'], CLIMATES=['Warm and wet','Freeze and thaw','Hot and dry','Always frozen'], YEARS=[0,100,1000,10000];
// Bar length after 10,000 years, from 0 to 20: [chemical, physical]
const FULL={
 'Warm and wet':   {Limestone:[20,2],Sandstone:[9,3],Granite:[6,2]},
 'Freeze and thaw':{Limestone:[6,12],Sandstone:[4,18],Granite:[2,8]},
 'Hot and dry':    {Limestone:[3,3],Sandstone:[2,4],Granite:[1,2]},
 'Always frozen':  {Limestone:[2,1],Sandstone:[1,2],Granite:[1,1]}};
const SHARE={0:0,100:.1,1000:.4,10000:1};           // simplified share of the full change
const word=v=>v===0?'none':v<5?'very little':v<13?'some':'a lot';
const run=(rock,climate,years)=>{const [c,p]=FULL[climate][rock].map(v=>Math.round(v*SHARE[years]*10)/10);return{chemical:c,physical:p,total:Math.round((c+p)*10)/10,words:[word(c),word(p)],why:years?WHY[climate][rock]:'No time has passed. The rock has not changed.'}};
const WHY={
 'Warm and wet':{Limestone:'Rainwater is a little acidic. It slowly dissolved the limestone.',Sandstone:'Water slowly changed the material that holds the sand grains together.',Granite:'Water slowly changed some minerals. Other minerals stayed hard.'},
 'Freeze and thaw':{Limestone:'Water froze in the cracks and pushed them wider.',Sandstone:'Water filled the tiny spaces. It froze and pushed the grains apart.',Granite:'Water froze in a few small cracks and pushed them wider.'},
 'Hot and dry':{Limestone:'There was little water, so the limestone changed slowly.',Sandstone:'There was little water. Heating and cooling loosened a few grains.',Granite:'There was little water, so the granite changed very slowly.'},
 'Always frozen':{Limestone:'The water stayed frozen. It could not flow into cracks.',Sandstone:'The water stayed frozen. It could not fill the tiny spaces again and again.',Granite:'The water stayed frozen, so the granite changed very slowly.'}};
const GOALS={
 ice:{name:'Most ice wedging',answer:['Sandstone','Freeze and thaw'],hint:{'Warm and wet':'This chamber has water. Does the water freeze?','Hot and dry':'Ice wedging needs water. How much water is here?','Always frozen':'There is ice here. Does it ever thaw and flow into cracks?',rock:'This climate works. Which rock has more spaces to hold water?'}},
 chemical:{name:'Most chemical weathering',answer:['Limestone','Warm and wet'],hint:{'Freeze and thaw':'Heat speeds up chemical weathering. Is this climate warm?','Hot and dry':'Chemical weathering needs water. How much water is here?','Always frozen':'Is there any liquid water here?',rock:'This climate works. Look back at your Predict results.'}},
 least:{name:'Least total weathering',answer:['Granite','Always frozen'],hint:{'Warm and wet':'Warm water speeds up weathering. How could you slow it down?','Freeze and thaw':'Water freezes and thaws here again and again. How could you stop that?','Hot and dry':'Weathering is slow here. Does heat speed up change or slow it down?',rock:'This climate works. Which rock usually has the shortest bars?'}}};
const checkGoal=(g,rock,climate)=>{const[r,c]=GOALS[g].answer;return climate!==c?{ok:false,msg:GOALS[g].hint[climate]}:rock!==r?{ok:false,msg:GOALS[g].hint.rock}:{ok:true,msg:run(rock,climate,10000).why}};
// Compare: which settings differ, and did both chambers come out the same?
const compare=(a,b)=>{const x=run(a.rock,a.climate,a.years),y=run(b.rock,b.climate,b.years);return{changed:['rock','climate','years'].filter(k=>a[k]!==b[k]),same:x.chemical===y.chemical&&x.physical===y.physical}};
if(typeof module!=='undefined')module.exports={ROCKS,CLIMATES,YEARS,FULL,SHARE,word,run,WHY,GOALS,checkGoal,compare};
