const {chromium}=require('playwright');const path=require('path'),D=require('os').tmpdir(),U='file://'+path.join(__dirname,'../break-move-or-drop/break-move-or-drop-source.html');
const J=process.argv[2];const res=[];const ok=(n,c,x='')=>{res.push(c);console.log((c?'PASS ':'FAIL ')+n+(x?' — '+x:''))};
const LAB={A:'W',B:'E',C:'D'};
const KEY={salt:'A',waves:'B',flood:'C',boulder:'A',root:'A',iron:'A',acid:'A',river:'B',wind:'B',glacier:'B',slide:'B',lake:'C',grass:'C',melt:'C',cliff:'C'}; // retyped from approved table
const HINT={AB:'Did the pieces move away? Look at where they are now.',AC:'Did something carry pieces here? Look at the rock itself.',BA:'Look at the pieces when the scene starts. Are they already loose?',BC:'Watch the end. What are the pieces doing?',CA:'Where did these pieces come from? Watch from the start.',CB:'Watch the end. Do the pieces keep moving?'};
const LH={W:'Weathering means rock breaks or changes in place. Does your evidence say that?',E:'Erosion means pieces move to a new place. Does your evidence say that?',D:'Deposition means pieces stop and settle. Does your evidence say that?'};
(async()=>{const b=await chromium.launch();
async function walk(opts,name,extra={}){
 const c=await b.newContext(opts),p=await c.newPage();const errs=[],net=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>m.type()==='error'&&errs.push(m.text()));p.on('request',r=>r.url().startsWith('data:')||net.push(r.url()));
 await p.goto(U);await p.waitForSelector('body[data-ready]',{timeout:15000});if(extra.offline)await c.setOffline(true);
 const fb=async()=>(await p.textContent('#fb')).trim();let bad=[],seen=[],over=0,low=[];
 const fit=async t=>{const m=await p.evaluate(()=>({o:document.documentElement.scrollWidth>innerWidth,b:document.querySelector('#check').getBoundingClientRect().bottom,h:innerHeight}));if(m.o)over++;if(m.b>m.h)low.push(t+':'+Math.round(m.b)+'/'+m.h)};
 const choose=async v=>{if(extra.kb){await p.focus('#a-'+v);await p.keyboard.press('Space');await p.keyboard.press('Tab');await p.keyboard.press('Enter')}else{await p.check('#a-'+v);await p.click('#check')}};
 for(let n=0;n<15;n++){
  const nm=(await p.textContent('#name')).split(': ')[1];const id=await p.evaluate(n=>Object.keys(SCENES).find(s=>T('n_'+s)===n),nm);seen.push(id);const k=KEY[id];await fit(id);
  await p.click('#check');if(!/Choose one/.test(await fb()))bad.push(id+' empty');
  for(const w of 'ABC')if(w!==k){await choose(w);if(await fb()!=='Not yet. '+HINT[k+w])bad.push(id+w+await fb());await fit(id+w)}
  await choose(k);await fit(id+' L');
  for(const w of 'WED')if(w!==LAB[k]){await choose(w);if(await fb()!=='Not yet. '+LH[w])bad.push(id+w);await fit(id+w)}
  await choose(LAB[k]);if(!(await fb()).startsWith('Yes.'))bad.push(id+' done');await fit(id+' done');
  if(extra.kb){if(await p.evaluate(()=>document.activeElement.id)!=='check')bad.push('focus');await p.keyboard.press('Enter')}else await p.click('#check')}
 ok(name+': 15 scenes, every wrong and right answer',!bad.length,bad.slice(0,3).join(' | '));
 ok(name+': no sideways scroll',!over);ok(name+': main button on screen',!low.length,low.slice(0,4).join(', '));
 ok(name+': examples first, 12 unique scenes',seen.slice(0,3).join()==='salt,waves,flood'&&new Set(seen).size===15);
 // story
 const ord=()=>p.$$eval('.card p',e=>e.map(x=>x.textContent[0]==='I'?'crack':x.textContent[0]==='A'?'carry':'settle'));
 ok(name+': story starts out of order',(await ord()).join()!=='crack,carry,settle');
 const set=async g=>{for(let i=0;i<3;i++){while((await ord()).indexOf(g[i])>i)if(extra.kb){await p.focus('#e-'+g[i]);await p.keyboard.press('Enter')}else await p.click('#e-'+g[i])}};
 const H=[['crack,settle,carry','How did'],['carry,crack,settle','What is the stream'],['carry,settle,crack','What is the stream'],['settle,crack,carry','Look at your first'],['settle,carry,crack','Look at your first'],['crack,carry,settle','Yes. Weathering made']];let sb=[];
 for(const[g,h]of H){await set(g.split(','));await p.click('#scheck');if(!(await p.textContent('#sfb')).includes(h))sb.push(g)}
 ok(name+': all 6 story orders',!sb.length,sb.join());
 ok(name+': 3 story pictures drawn',await p.evaluate(()=>{const c=[...document.querySelectorAll('#cards canvas')];return c.length===3&&new Set(c.map(x=>x.toDataURL().length)).size===3&&c.every(x=>x.getContext('2d').getImageData(640,320,1,1).data[3]===255)}));
 {const v=await p.evaluate(()=>{const r=document.querySelector('#sfb').getBoundingClientRect();return[r.bottom,innerHeight,document.documentElement.scrollWidth-innerWidth]});ok(name+': story and feedback fit screen',v[0]<=v[1]&&v[2]<=0,v.join('/'))}
 await p.screenshot({path:D+'/story-'+name+'.png',fullPage:true});
 await p.click('#reset');await p.click('#reset');ok(name+': start over returns to example 1',/^Example 1 of 3/.test(await p.textContent('#name')));
 ok(name+': no errors',!errs.length,errs[0]);ok(name+': no network, nothing stored',net.length===1&&await p.evaluate(()=>localStorage.length+sessionStorage.length+document.cookie.length)===0);
 await c.close();return seen}

const JOBS={chromebook:()=>walk({viewport:{width:1366,height:600}},'chromebook'),keyboard:()=>walk({viewport:{width:1366,height:600}},'keyboard-offline',{kb:1,offline:1}),narrow:()=>walk({viewport:{width:1000,height:600}},'sites-width'),calm:()=>walk({viewport:{width:1366,height:600},reducedMotion:'reduce'},'reduced-motion'),
rules:async()=>{const p=await b.newPage({reducedMotion:'reduce'});await p.goto(U);await p.waitForSelector('body[data-ready]');
 ok('rules match approved table',await p.evaluate(K=>JSON.stringify(SCENES)===JSON.stringify(K),KEY));
 const e=await p.evaluate(()=>{const c=document.createElement('canvas');c.width=1280;c.height=640;const bad=[];for(const k of Object.keys(SCENES)){const h=[0,.3,.7,1].map(t=>{draw(c,k,t);return c.toDataURL('image/jpeg',.5)});if(new Set(h).size!==4)bad.push(k)}return bad});ok('all 15 scenes draw and change over time',!e.length,e.join());
 await p.click('.spk[data-say=cap]');ok('missing voice shows note',/no voice/.test(await p.textContent('#voice')));
 await p.addInitScript(()=>{window.said=[];Object.defineProperty(window,'speechSynthesis',{value:{getVoices:()=>[{lang:'en-US'}],cancel(){},speak(u){said.push(u.text)}}});window.SpeechSynthesisUtterance=function(t){this.text=t}});await p.reload();await p.waitForSelector('body[data-ready]');await p.click('.spk[data-say=cap]');ok('read-aloud sends scene text',/^Salt crystals grow in sandstone\. Thin flakes break off\. Look inside/.test((await p.evaluate(()=>said))[0]));
 const f=await b.newPage({viewport:{width:1366,height:700}});await f.setContent('<iframe sandbox="allow-scripts" style="width:1200px;height:600px;border:0"></iframe>');await f.evaluate(h=>document.querySelector('iframe').srcdoc=h,require('fs').readFileSync(U.slice(7),'utf8'));const fr=f.frameLocator('iframe');await fr.locator('body[data-ready]').waitFor();await fr.locator('#check').click();ok('works in strict embed frame',/Choose one/.test(await fr.locator('#fb').textContent()))},
speed:async()=>{const p=await b.newPage({viewport:{width:1366,height:600},reducedMotion:'reduce'});await p.goto(U);await p.waitForSelector('body[data-ready]');const c=await p.context().newCDPSession(p);await c.send('Emulation.setCPUThrottlingRate',{rate:4});
 const o=await p.evaluate(()=>{const c=document.createElement('canvas');c.width=1280;c.height=640;const g=c.getContext('2d'),o={};for(const k of Object.keys(SCENES)){let s=performance.now();draw(c,k,0);g.getImageData(0,0,1,1);const b=performance.now()-s,a=[];for(let i=1;i<9;i++){s=performance.now();draw(c,k,i/9);g.getImageData(0,0,1,1);a.push(performance.now()-s)}a.sort((x,y)=>x-y);o[k]=[Math.round(b),Math.round(a[4])]}return o});console.log('4x slower CPU [first frame ms, each frame ms]',JSON.stringify(o))}};
await JOBS[J]();console.log(J,res.filter(x=>x).length+'/'+res.length);await b.close()})()