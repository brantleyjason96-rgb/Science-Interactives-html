/* ===== 5. ACTIVITY: choose, run, compare. Nothing is saved or sent. ===== */
const STEP_MS=24;let S;
const fresh=()=>({v:{rain:'light',rock:'soft',time:'medium'},trials:[],sim:null,after:false,busy:false});
const last=()=>S.trials[S.trials.length-1];
function paintPic(){const t=S.after&&last();$('pic').setAttribute('aria-label',t?T(`a_after:${t.worn},${t.land}`):T('a_before'))}
function render(o={}){const c=$('pic'),w=o.small?416:VW;if(c.width!==w){c.width=w;c.height=Math.round(300*w/VW)}drawLand(c,S.sim,{hard:{soft:0,medium:.5,hard:1}[S.v.rock],...o})}
function title(){put($('name'),S.busy?'running:'+(S.trials.length+1):S.after?'after:'+S.trials.length:'before');put($('go'),(S.busy?'running:':'run:')+(S.trials.length+1));paintPic()}
function table(){$('log').hidden=!S.trials.length;$('rows').replaceChildren(...S.trials.map((t,i)=>{const r=document.createElement('tr'),p=S.trials[i-1],cell=(tag,f,b)=>{const e=document.createElement(tag);f(e);if(b)e.className='changed';r.append(e)};
  cell('th',e=>{e.scope='row';e.textContent=i+1});for(const k in VARS)cell('td',e=>put(e,t[k]),p&&p[k]!==t[k]);for(const k of['worn','land'])cell('td',e=>{e.textContent=t[k].toLocaleString('en-US')});return r}));$('logbox').scrollTop=1e6}
// A new choice shows new land, before any rain.
function choose(k,x){S.v[k]=x;S.sim=startTrial(S.v);S.after=false;render();title()}
function controls(){$('vars').replaceChildren(...Object.entries(VARS).map(([k,list])=>{const f=document.createElement('fieldset'),g=document.createElement('legend');put(g,k);f.append(g,...list.map(x=>{const l=document.createElement('label'),i=document.createElement('input'),s=document.createElement('span');i.type='radio';i.name=k;i.value=x;i.checked=S.v[k]===x;i.onchange=()=>choose(k,x);put(s,x);l.append(i,s);return l}));return f}))}
// Every trial runs the same number of steps on every computer, so the same choices always give the same results.
$('go').onclick=()=>{if(S.busy)return;hush();S.sim=startTrial(S.v);S.after=false;S.busy=true;title();$('go').setAttribute('aria-disabled',true);$('vars').querySelectorAll('input').forEach(i=>i.disabled=true);
 const id=S,steps=stepsFor(S.v),all=steps+DRY,t0=performance.now();let n=0,frames=0,small=false;
 (function f(now){if(S!==id)return;const due=CALM?n+20:Math.min(n+2,Math.ceil((now-t0)/STEP_MS)+1);while(n<all&&n<due)tick(S.sim,n++,steps);
  if(++frames===8&&now-t0>260)small=true;
  if(n<all){if(!CALM)render({small,rain:n<steps?S.v.rain:null,time:now/1000});return requestAnimationFrame(f)}
  S.trials.push({...S.v,...results(S.sim)});S.after=true;S.busy=false;$('go').removeAttribute('aria-disabled');$('vars').querySelectorAll('input').forEach(i=>i.disabled=false);render();table();title()})(t0)};
$('form').onsubmit=e=>e.preventDefault();
let sure=0;const calmReset=()=>{clearTimeout(sure);sure=0;$('reset').dataset.t='reset';put($('reset'),'reset')};
$('reset').onclick=()=>{if(sure||!S.trials.length&&!S.busy){calmReset();return start()}$('reset').dataset.t='resetSure';put($('reset'),'resetSure');sure=setTimeout(calmReset,4000)};
function start(){hush();S=fresh();S.sim=startTrial(S.v);$('go').removeAttribute('aria-disabled');controls();render();table();title()}
S=fresh();setupHelp();start();repaint();
