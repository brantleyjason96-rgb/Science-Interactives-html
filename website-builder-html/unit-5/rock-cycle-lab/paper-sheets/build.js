// Builds the Gen Ed and ML sheets from one outline. Names of rocks and processes come from ../src/rules.js.
const path=require('path'),R=require('../src/rules.js');
const kit=require('../../paper-kit/kit.js')('Rock Cycle Lab','show how one rock can become another, and tell what powers each change.','MS-ESS2-1');
const {T,first,pages,doc,cer,save,L,bl,q,part,cap,frame}=kit;
const LET={melt:'M',cool:'C',erode:'W',build:'D',heat:'H'},P=R.PROCESSES,TY=R.TYPES,low=t=>TY[t].toLowerCase();
const dir=t=>`<p class="dir">${t}</p>`,bank=(t,w)=>`<div class="gray bank" style="padding:6px 12px"><b>${t}</b>${w.map(x=>`<span>${x}</span>`).join('')}</div>`;
// The map uses the same places as the website and the game board. links are drawn only on the example and the key.
const AT={magma:[360,24],igneous:[92,112],metamorphic:[360,112],sedimentary:[628,112],sediment:[360,200]};
const node=(k,f=1,w=164)=>{const x=AT[k][0],y=AT[k][1]*f;return`<rect x="${x-w/2}" y="${y-19}" width="${w}" height="38" rx="8" fill="#fff" stroke="#111" stroke-width="2"/><text x="${x}" y="${y+6}" text-anchor="middle" font-weight="700" font-size="17">${TY[k]}</text>`};
const badge=(x,y,l)=>`<circle cx="${x}" cy="${y}" r="12" fill="#fff" stroke="#111" stroke-width="1.8"/><text x="${x}" y="${y+5.5}" text-anchor="middle" font-weight="700">${l}</text>`;
const map=(links='',label='Blank rock cycle map with five materials and no arrows',f=1)=>`<svg width="720" height="${224*f}" viewBox="0 0 720 ${224*f}" role="img" aria-label="${label}" style="display:block;margin:4px 0;font:16px AH,Verdana,sans-serif"><defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z"/></marker></defs>${links}${Object.keys(AT).map(k=>node(k,f)).join('')}</svg>`;
const letters=`<div class="gray" style="padding:6px 12px;margin-top:6px"><b>Process letters:</b> ${Object.keys(P).map(k=>`<span style="white-space:nowrap"><b>${LET[k]}</b> = ${P[k].toLowerCase()}</span>`).join(' &nbsp; ')}</div>`;
const A=ml=>part('A','Explore')+(ml?dir('Step 1. <b>Make</b> a change with each process. Step 2. <b>Copy</b> the arrows from the website.'):'')+
 q(1,`${ml?'<b>Draw</b> an arrow for each change. <b>Write</b> the process letter on the arrow.':'<b>Make</b> a change with all five processes. <b>Draw</b> an arrow for each change. <b>Write</b> its process letter on the arrow.'}`)+letters+cap(`Figure ${ml?2:1}. My rock cycle map`)+(ml?map('',undefined,1.75):map())+
 q(2,`Find a process that did not fit. <b>Explain</b> why.${ml?frame('Frame: “______ did not change ______ because ______.”'):''}${L(2)}`);
const B=(ml,h)=>part('B','Predict')+(ml?dir('Step 1. <b>Write</b> your prediction. Step 2. <b>Run</b> it. Step 3. <b>Write</b> the result.'):'')+
 q(3,(ml?'':'<b>Predict</b> before you run each process.')+cap('Table 1. My predictions')+`<table class="key" style="table-layout:fixed;width:720px;margin-left:-28px"><thead><tr><th style="width:136px">Start</th><th style="width:196px">Process</th><th>I predict</th><th>Result</th><th style="width:130px">What powers it?</th></tr></thead><tbody>${R.PREDICT.map(([t,p])=>`<tr style="height:${h}px"><td class="given">${TY[t]}</td><td class="given">${P[p]}</td><td><br></td><td><br></td><td><br></td></tr>`).join('')}</tbody></table>`);
const steps=n=>`<div style="line-height:30px">I used ${bl(50)} steps.</div>`,arrows=ml=>ml?' Use arrows (→) between the processes.':'';
const C=ml=>part('C','Missions')+dir(`<b>Write</b> the processes in order.${arrows(ml)}`)+
 R.MISSIONS.map(([a,b],i)=>q(4+i,`Turn ${low(a)} into ${low(b)} in the fewest steps.${L(ml?2:1)}${steps()}`)).join('');
const D=ml=>part('D','Two paths')+dir(`Turn ${low(R.PATHS[0])} into ${low(R.PATHS[1])} in two different ways.`)+
 q(6,`<b>Write</b> the processes for each path.${[1,2].map(n=>`<div style="display:flex;gap:8px;align-items:${ml?'flex-start':'flex-end'}"><b style="padding-top:8px;white-space:nowrap">Path ${n}</b><div style="flex:1">${L(ml?2:n)}</div></div>`).join('')}`);
const E=ml=>part('E','Explain')+q(7,`Can a rock take more than one path? <b>Use</b> your two paths.<div style="height:6px"></div>`+
 cer('Claim','Can it?',(ml?frame('“A rock ______ take more than one path.”'):'')+L(1))+
 cer('Evidence','What steps are in each path?',(ml?frame('“In path 1, the process was ______.”','“In path 2, the processes were ______, ______ and ______.”'):'')+L(ml?4:3))+
 cer('Reasoning','Why can a rock change in different ways?',(ml?frame('“The same rock can ______ or ______.”','“What happens next depends on ______.”'):'')+L(ml?4:3)));
// Machine-drafted translations: a fluent speaker must check them before printing.
const KW=[['<b>magma</b>','melted rock under the ground','صهارة','<b>magma</b>','<b>magma</b>','<b>magma</b>','<b>magma</b>'],
['<b>sediment</b>','small pieces of rock, such as sand and clay','رواسب','<b>sediman</b>','<b>sedimento</b>','<b>sédiment</b>','<b>sedimento</b>'],
['igneous rock','melted rock that cooled and hardened','صخر ناري','wòch inye','roca ígnea','roche ignée','rocha ígnea'],
['<b>sedimentary</b> rock','sediment pressed and stuck together','صخر رسوبي','wòch <b>sedimantè</b>','roca <b>sedimentaria</b>','roche <b>sédimentaire</b>','rocha <b>sedimentar</b>'],
['<b>metamorphic</b> rock','rock changed by heat and pressure','صخر متحوّل','wòch <b>metamòfik</b>','roca <b>metamórfica</b>','roche <b>métamorphique</b>','rocha <b>metamórfica</b>']];
KW[2]=['<b>igneous</b> rock',KW[2][1],KW[2][2],'wòch <b>inye</b>','roca <b>ígnea</b>','roche <b>ignée</b>','rocha <b>ígnea</b>'];
const kw=`<div class="gray"><b>Key words</b> (Bold = looks like the English word)<table class="key" style="font-size:15px;line-height:18px;table-layout:fixed;background:#fff"><thead><tr>${[['English',101],['In simple words',114],['Arabic',68],['Haitian Creole',84],['Spanish',103],['French',121],['Portuguese',103]].map(([t,w])=>`<th style="width:${w}px;padding:3px 4px">${t}</th>`).join('')}</tr></thead><tbody>${KW.map(r=>`<tr>${r.map((c,i)=>i===2?`<td dir="rtl" lang="ar">${c}</td>`:`<td lang="${['en','en','','ht','es','fr','pt'][i]}" style="padding:3px 4px">${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
// Where the processes happen. Places only, no answers.
const view=()=>{const t=(x,y,s,o='')=>`<text x="${x}" y="${y}" ${o}>${s}</text>`;return`<svg width="720" height="250" viewBox="0 0 720 250" role="img" aria-label="Earth cut open. A mountain and a river are at the surface. A lake has flat layers under it. Solid rock is deep inside Earth, with magma at the bottom." style="border:2px solid #111;display:block;margin-top:12px;font:15px AH,Verdana,sans-serif"><defs><pattern id="mg" width="14" height="14" patternUnits="userSpaceOnUse"><rect width="14" height="14" fill="#fff"/><circle cx="4" cy="4" r="2.6"/><circle cx="11" cy="11" r="2.6"/></pattern></defs>
 <path d="M0 96L70 66L132 26L190 58L420 96L470 122H720V250H0Z" fill="#E9E9E9" stroke="#111" stroke-width="2"/><path d="M434 100H720" stroke="#111" stroke-width="2"/><path d="M160 41L190 56L420 92L440 101" fill="none" stroke="#111" stroke-width="5"/><path d="M162 42L190 56L420 92L438 100" fill="none" stroke="#fff" stroke-width="2"/>
 ${[0,1,2].map(i=>`<path d="M${470-i*6} ${122+i*18}H720V${140+i*18}H${464-i*6}Z" fill="${i%2?'#D0D0D0':'#fff'}" stroke="#111" stroke-width="1.5"/>`).join('')}
 <path d="M150 250C160 204 230 192 292 192S424 204 434 250Z" fill="url(#mg)" stroke="#111" stroke-width="2"/>
 <g font-style="italic">${t(206,28,'mountain')}${t(150,-9,'')}${t(300,64,'river')}${t(590,92,'lake','text-anchor="middle"')}${t(590,153,'flat layers','text-anchor="middle"')}${t(20,150,'solid rock')}</g><rect x="258" y="210" width="68" height="24" fill="#fff" stroke="#111" stroke-width="1.5"/>${t(292,227,'magma','text-anchor="middle" font-style="italic"')}
 <g font-weight="700">${t(12,24,'Earth’s surface')}${t(12,236,'Deep inside')}</g></svg>`};
const talk=view()+`<p class="frame">Figure 1. Earth, cut open (not to scale). Dots = magma. Stripes = layers of sediment.</p>${frame('<b>Partner A says:</b> “I see ______ in the picture. It is ______ (at the surface / deep inside Earth).”','<b>Partner B says:</b> “I think it could become ______ because ______.”')}`;
const procBank=bank('Processes:',Object.values(P).map(x=>x.toLowerCase()));
const gen=doc(`${T} Gen Ed`,pages([first+A(0)+B(0,37),C(0)+D(0)+E(0)],'Gen Ed',1));
const ml=doc(`${T} ML`,pages([first+kw+talk,bank('Materials:',Object.keys(TY).map(low))+A(1),procBank+B(1,46)+bank('Energy:',Object.values(R.POWER))+C(1),procBank+D(1)+bank('Word bank:',['can','cannot','melt','cool','break','heat','pressure','surface','deep'])+E(1)],'ML',1));
module.exports={map,badge,AT,LET};
// The answer key is private. KEY=/path/to/teacher-key.js builds it in that private folder, never here.
if(require.main===module)(async()=>{await save(__dirname,'W1_Rock_Cycle_Lab_',[['Gen_Ed',gen],['ML',ml]]);
if(process.env.KEY)await save(path.dirname(process.env.KEY),'W1_Rock_Cycle_Lab_',[['Teacher_Key',require(process.env.KEY)({...kit,R,map,badge,LET})]])})();
