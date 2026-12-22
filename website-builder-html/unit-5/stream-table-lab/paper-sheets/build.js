// Builds the Gen Ed and ML sheets from one outline. Choice names come from ../src/rules.js.
const path=require('path'),R=require('../src/rules.js');
const kit=require('../../paper-kit/kit.js')('Stream Table Lab','plan a fair test and explain how moving water carries and drops sand.');
const {T,first,pages,doc,cer,save,L,bl,opts,q,part,cap,frame}=kit;
const inline=(t,a)=>`<div style="display:flex;gap:24px;align-items:center">${t}${opts(a)}</div>`;
const how=['farther','less far','the same distance'];
// One test: plan, predict, record, pattern. n is the first question number.
const test=(ml,l,n,h)=>part(l,l==='A'?'Test 1':'Test 2')+
 `<p class="dir">${l==='A'?(ml?'<b>Choose</b> one variable to change. Keep the other one the same.':'<b>Plan</b> and <b>predict</b> before you run your trials.'):(ml?'<b>Test</b> the other variable. <b>Predict</b> before you run it.':'<b>Test</b> the other variable. <b>Predict</b> before you run your trials.')}</p>`+
 q(n,inline('I will change:',['Slope','Water flow'])+`<div style="margin-top:4px">I will keep the ${bl(150)} the same. I will set it to ${bl(130)}.</div>`)+
 q(n+1,`${ml?'<b>Say</b> your prediction to a partner. Then <b>fill in</b> one bubble.<br>'+'When it increases, the sand will move:'+opts(how):`<div style="display:flex;justify-content:space-between;align-items:center">When it increases, the sand will move:${opts(how).replace('class="opts"','class="opts" style="gap:18px"')}</div>`}`)+
 q(n+2,cap(`Table ${l==='A'?1:2}. My three fair trials <span style="font-weight:400">(For water speed, <b>write</b> the word after “Fastest.”)</span>`)+`<table><thead><tr><th style="width:56px">Trial</th><th style="width:210px">What I changed it to</th><th style="width:130px">Distance (cm)</th><th style="width:150px">Fastest water speed</th><th>Settled on the tray or in the pan?</th></tr></thead><tbody>${[1,2,3].map(i=>`<tr style="height:${h}px"><th scope="row">${i}</th>${'<td><br></td>'.repeat(4)}</tr>`).join('')}</tbody></table>`)+
 q(n+3,`<div style="line-height:28px">Pattern: As the ${bl(150)} increases, the sand moves ${bl(170)}.</div>`);
// Blank bar graph, 0 to 45 cm. Light lines every 5 cm
const graph=(w,h)=>{const x0=58,x1=w-12,y0=h-58,y=v=>y0-v/45*(y0-34),c=(x1-x0)/3;return`<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="Blank bar graph. The side shows distance moved from 0 to 45 centimeters. There is space for three bars." style="border:2px solid #111;display:block;font:15px AH,Verdana,sans-serif"><text x="12" y="22" font-weight="700">Distance moved (cm)</text>${[...Array(10)].map((_,i)=>`<line x1="${x0}" x2="${x1}" y1="${y(i*5)}" y2="${y(i*5)}" stroke="#9A9A9A"/>${i%2?'':`<text x="${x0-8}" y="${y(i*5)+5}" text-anchor="end">${i*5}</text>`}`).join('')}<path d="M${x0} ${y(45)}V${y0}H${x1}" fill="none" stroke="#111" stroke-width="2"/>${[0,1,2].map(i=>`<line x1="${x0+c*i+16}" x2="${x0+c*(i+1)-16}" y1="${y0+27}" y2="${y0+27}" stroke="#111" stroke-width="1.5"/>`).join('')}<text x="${x0}" y="${h-10}" font-weight="700">I changed the:</text><line x1="${x0+112}" x2="${x1-16}" y1="${h-8}" y2="${h-8}" stroke="#111" stroke-width="1.5"/></svg>`};
const G9=ml=>part('C','Graph')+`<p class="dir">${ml?'<b>Choose</b> one test to graph.':'<b>Graph</b> one of your tests.'}</p>`+
 q(9,`<div style="display:flex;gap:18px"><div>${graph(ml?430:420,258)}<p class="frame">Figure ${ml?2:1}. My results from Test ${bl(50)}</p></div><div style="flex:1">${ml?'Step 1. ':''}<b>Write</b> what you changed.<div style="height:8px"></div>${ml?'Step 2. ':''}<b>Name</b> the three bars.<div style="height:8px"></div>${ml?'Step 3. ':''}<b>Draw</b> one bar for each trial.<div style="height:8px"></div>${ml?'Step 4. ':''}<b>Write</b> the number above each bar.</div></div>`);
const G10=ml=>q(10,`Look at your farthest trial. Where did the sand settle, and why did it stop there?${ml?frame('Frame: “The sand settled ______ because the water ______.”'):''}${L(2)}`);
const E=ml=>part('D','Explain')+`<p class="dir">${ml?'<b>Use</b> your tables to help you.':'<b>Use</b> evidence from your tables.'}</p>`+
 q(11,`How does your variable change how far the sand moves? <b>Choose</b> one test.<div style="height:6px"></div>`+
 cer('Claim','What is the pattern?',(ml?frame('“When the ______ increases, the sand moves ______.”'):'')+L(ml?2:1))+
 cer('Evidence','Use two distances from your table',(ml?frame('“At ______, the sand moved ______ cm.”','“At ______, the sand moved ______ cm.”'):'')+L(ml?3:2))+
 cer('Reasoning','What did the water do?',(ml?frame('“The water moved ______, so it carried the sand ______.”','“When the water ______, the sand ______.”'):'')+L(ml?4:3)));
const bank=(t,w)=>`<div class="gray bank" style="padding:6px 12px"><b>${t}</b>${w.map(x=>`<span>${x}</span>`).join('')}</div>`;

// Machine-drafted translations: a fluent speaker must check them before printing.
const KW=[['<b>variable</b>','something you can change in a test','متغيّر','<b>varyab</b>','<b>variable</b>','<b>variable</b>','<b>variável</b>'],
['fair test','a test that changes only one variable','اختبار عادل','tès ki jis','prueba justa','test équitable','teste justo'],
['slope','how steep the tray is','انحدار','pant','pendiente','pente','inclinação'],
['<b>sediment</b>','small pieces of rock, such as sand and gravel','رواسب','<b>sediman</b>','<b>sedimento</b>','<b>sédiment</b>','<b>sedimento</b>'],
['<b>deposition</b>','water slows and drops sediment','ترسيب','depo sediman','<b>deposición</b>','<b>dépôt</b>','<b>deposição</b>']];
const kw=`<div class="gray"><b>Key words</b> (Bold = looks like the English word)<table class="key" style="font-size:15px;line-height:18px;table-layout:fixed;background:#fff"><thead><tr>${[['English',87],['In simple words',128],['Arabic',80],['Haitian Creole',97],['Spanish',103],['French',101],['Portuguese',100]].map(([t,w])=>`<th style="width:${w}px;padding:3px 4px">${t}</th>`).join('')}</tr></thead><tbody>${KW.map(r=>`<tr>${r.map((c,i)=>i===2?`<td dir="rtl" lang="ar">${c}</td>`:`<td lang="${['en','en','','ht','es','fr','pt'][i]}" style="padding:3px 4px">${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
// Side view of the tray. Dots = sand, wavy lines = water, gray = books
const tray=()=>{const X=150,Y=150,k=Math.tan(9*Math.PI/180),ty=x=>Y+(x-X)*k,x2=500;let dots='';for(let r=0;r<5;r++)for(let i=0;i<13-2*r;i++){const x=X-74+r*8+i*6.6;dots+=`<circle cx="${x}" cy="${ty(x)-5-r*6}" r="2.6"/>`}
 const lab=(x,y,t,a='start')=>`<text x="${x}" y="${y}" text-anchor="${a}" font-style="italic">${t}</text>`,ln=(a,b,c,d)=>`<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="#111" stroke-width="1.5"/>`;
 return`<svg width="720" height="290" viewBox="0 0 720 290" role="img" aria-label="Side view of a stream table. A tray leans on two books. Sand is at the high end, behind a tape line. A cup is above the sand. The low end of the tray is over a pan of water." style="border:2px solid #111;display:block;margin-top:12px;font:15px AH,Verdana,sans-serif">
 <path d="M30 235H${x2-6}" stroke="#111" stroke-width="3"/>${[0,1].map(i=>`<rect x="${70-i*5}" y="${192-i*42}" width="86" height="42" fill="#E9E9E9" stroke="#111" stroke-width="2"/><path d="M${84-i*5} ${192-i*42}v42" stroke="#111" stroke-width="1.5"/>`).join('')}
 <path d="M${X-84} ${ty(X-84)-30}V${ty(X-84)}L${x2} ${ty(x2)}" fill="none" stroke="#111" stroke-width="4"/>${dots}<path d="M${X+14} ${ty(X+14)-24}V${ty(X+14)+4}" stroke="#111" stroke-width="3.5"/>
 <path d="M${x2+2} ${ty(x2)-2}L${x2+10} 272H684L692 ${ty(x2)-2}" fill="none" stroke="#111" stroke-width="2.5"/>${[222,238,254].map(y=>`<path d="M${x2+12} ${y}q10-7 20 0${'t20 0'.repeat(7)}" fill="none" stroke="#808080" stroke-width="1.5"/>`).join('')}
 <g transform="translate(120 34) rotate(24)"><path d="M0 0H44L39 40H5Z" fill="#fff" stroke="#111" stroke-width="2"/><path d="M2 14H42" stroke="#111" stroke-width="1.5"/><path d="M0 8C-18 8-14 32 4 30" fill="none" stroke="#111" stroke-width="2"/></g>
 ${lab(184,46,'cup of water')}${lab(18,84,'sand')}${ln(48,90,86,112)}${lab(214,104,'tape line (0 cm)')}${ln(210,103,X+17,ty(X+14)-16)}${lab(352,150,'tray')}${ln(350,154,336,ty(336)-4)}${lab(180,222,'books')}${ln(176,217,158,214)}${lab(566,190,'pan of water')}${ln(606,196,602,216)}</svg>`};
const talk=tray()+`<p class="frame">Figure 1. The stream table before the water is poured. Dots = sand. Work with a partner before you start.</p>${frame('<b>Partner A says:</b> “When we pour the water, the sand will ______.”','<b>Partner B says:</b> “If we add more books, the water will ______.”')}`;
const words=bank('Water speed:',['none','slow','medium','fast'])+bank('Pattern:',how)+'';

const gen=doc(`${T} Gen Ed`,pages([first+test(0,'A',1,30)+test(0,'B',5,30),G9(0)+G10(0)+E(0)],'Gen Ed',1));
const ml=doc(`${T} ML`,pages([first+kw+talk,words+test(1,'A',1,40),test(1,'B',5,34)+G9(1),part('C','Graph, continued')+G10(1)+E(1)],'ML',1));
// The answer key is private. KEY=/path/to/teacher-key.js builds it in that private folder, never here.
(async()=>{await save(__dirname,'W2_Stream_Table_Lab_',[['Gen_Ed',gen],['ML',ml]]);
if(process.env.KEY)await save(path.dirname(process.env.KEY),'W2_Stream_Table_Lab_',[['Teacher_Key',require(process.env.KEY)({...kit,R})]])})();
