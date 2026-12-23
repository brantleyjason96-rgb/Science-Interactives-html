// Run: node tests/ice-over-michigan-rules.test.js
// Every state students can reach, checked against the approved table and the five science tests in the build plan.
const R=require('../ice-over-michigan/src/rules.js'),A=require('assert');const fs=require('fs');const T=(()=>{const m={};new Function('m',fs.readFileSync(__dirname+'/../ice-over-michigan/src/text.js','utf8')+';m.T=TEXT.en')(m);return m.T})();
const seen=new Set(),q=[R.freshLand()];let moves=0;const used=new Set();
while(q.length){const s=q.pop(),k=JSON.stringify(s);if(seen.has(k))continue;seen.add(k);const L=R.look(s);
 L.scratches.forEach((v,i)=>A.equal(v,R.PLACES[i]==='rock'&&i<=s.reached));A.equal(L.flow,s.front?'toward':'none');L.ridges.forEach((v,i)=>v&&A(i>=s.front));
 if(L.block==='kettle lake')A(s.reached>=4&&s.front<4);if(L.valley==='deep lake')A(s.reached>=2&&s.front<2);
 for(let i=1;i<=5;i++)R.lens(s,i).say.forEach(x=>{A(T[x],x);used.add(x)});
 for(const a of['forward','pause','back']){const n=R.act(s,a),w=R.changed(s,n,a);w.forEach(x=>{A(T[x],x);used.add(x)});if(n===s)continue;moves++;const M=R.look(n);
  n.ridge.forEach((v,i)=>v>s.ridge[i]&&A(a==='pause'&&i===s.front));if(M.block==='kettle lake'&&L.block!=='kettle lake'){A.equal(L.block,'buried ice');A(w.includes('b_kettle'))}else A(!w.includes('b_kettle'));
  if(w.includes('f_ridge'))A(s.ridge[s.front]>0&&!n.ridge[s.front]);if(w.includes('b_lake'))A(M.valley==='deep lake');M.scratches.forEach((v,i)=>A(v||!L.scratches[i]));q.push(n)}}
for(const l of R.LANDFORMS)for(const c of R.LANDFORMS){const r=R.checkMatch(l,'c_'+c);A.equal(r.startsWith('ok'),l===c);A(T[r])}
// Whenever the Test list is finished, all four landforms exist for the Mystery step.
for(const k of seen){const s=JSON.parse(k),L=R.look(s),t=R.TODO.test(s,3);if(Object.values(t).every(Boolean))A(L.scratches[1]&&L.valley==='deep lake'&&L.block==='kettle lake'&&L.ridges.some(Boolean))}
const run=t=>[...t].reduce((s,c)=>R.act(s,{f:'forward',p:'pause',b:'back'}[c]),R.freshLand());A(Object.values(R.TODO.build(run('ffffpbbpbb'))).every(Boolean));
const all=Object.keys(T).filter(k=>/^[fpbl]_|^x_/.test(k));console.log('states',seen.size,'moves',moves,'unused lines',all.filter(k=>!used.has(k)));
