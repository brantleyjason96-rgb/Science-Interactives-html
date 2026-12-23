// Rain to River Delta rules test: every single change of one variable moves both results the right way. Run: node tests/rain-to-river-delta-rules.test.js
(0,eval)(require('fs').readFileSync(__dirname+'/../rain-to-river-delta/src/engine.js','utf8')+';Object.assign(globalThis,{step,createSim,resolveParams})');
const R=require('../rain-to-river-delta/src/rules.js'),V=R.VARS,out={};const run=v=>{const s=R.startTrial(v),n=R.stepsFor(v);for(let i=0;i<n+R.DRY;i++)R.tick(s,i,n);if(!s.b.every(isFinite))throw'bad';return R.results(s)};
for(const rain of V.rain)for(const rock of V.rock)for(const time of V.time){const r=out[[rain,rock,time]]=run({rain,rock,time});console.log(rain,rock,time,r.worn,r.land)}
let bad=0;for(const k in out){const v=k.split(',');['rain','rock','time'].forEach((n,i)=>{const at=V[n].indexOf(v[i]);if(at<2){const w=[...v];w[i]=V[n][at+1];const a=out[k],b=out[w],s=n==='rock'?-1:1;for(const m of['worn','land'])if((b[m]-a[m])*s<=0){bad++;console.log('WRONG WAY',n,k,'->',w.join(),m,a[m],b[m])}}})}
console.log(bad?bad+' problems':'ok  all 54 single changes go the right way for both results');process.exit(bad?1:0)
