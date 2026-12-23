/* ===== 5. ACTIVITY: predict, test, explain, mystery. Nothing is saved or sent. ===== */
let S;const fresh=()=>({step:0,guess:null,done:[],now:null,name:'melt',why:['hot'],mystery:[...IDS].sort(()=>Math.random()-.5),m:0,busy:false,ready:false});
const alt=()=>[T(S.name),S.step===3?'':S.now?T('why_'+S.now):T('hot')].filter(Boolean).join('. ');   // names the mystery rock only after a correct answer
function paintPic(){$('pic').setAttribute('aria-label',alt())}
const chosen=()=>$('opts').querySelector(':checked')?.value;
function ask(q,opts,go){hush();put($('q'),q);$('opts').replaceChildren(...opts.map(o=>{const l=document.createElement('label'),i=document.createElement('input'),s=document.createElement('span');i.type='radio';i.name='a';i.value=o;i.onchange=()=>tell();put(s,o);l.append(i,s);return l}));put($('go'),go);$('fs').disabled=false;delete $('fs').dataset.done;S.ready=false;tell()}
function tell(ok,...keys){const f=$('fb');f.replaceChildren();$('fbrow').classList.toggle('ok',ok===true);$('fbrow').querySelector('.spk').hidden=ok===undefined;if(ok===undefined)return;
 if(ok!==null){const b=document.createElement('b'),s=document.createElement('span');put(s,ok?'yes':'no');b.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true">${MARK[ok?'yes':'no']}</svg>`;b.append(s);f.append(b)}const p=document.createElement('p');put(p,...keys);f.append(p)}
function talk(n){$('talk').hidden=!n;if(!n)return;put($('talkText'),'talk'+n);$('frameBox').innerHTML='<p class="frame"></p><div class="bank"></div>';put($('frameBox').firstChild,'frame'+n);
 T('bank'+n).split(', ').forEach((w,i)=>{const s=document.createElement('span');s.append(span('en','en',w));if(lang!=='en')s.append(span('tr',lang,T('bank'+n,lang).split(/[,،] /)[i]));$('frameBox').lastChild.append(s)})}
function scene(){put($('name'),S.name);$('why').hidden=!S.why;if(S.why)put($('why'),...S.why);$('why').nextElementSibling.hidden=!S.why;paintPic();
 $('steps').replaceChildren(...[0,1,2,3].map(i=>{const l=document.createElement('li'),s=document.createElement('span');put(s,'s'+i);l.append(icon(STEP_ICONS[i]),s);if(i===S.step)l.setAttribute('aria-current','step');return l}));
 $('tray').replaceChildren(...S.done.map(p=>{const d=document.createElement('div'),c=document.createElement('canvas'),s=document.createElement('p');c.width=320;c.height=155;c.setAttribute('aria-hidden','true');draw(c,p,1);put(s,p,'n_'+p);d.append(c,s);return d}))}
function go(step){S.step=step;document.body.dataset.step=step;talk(0);
 if(step===0)ask('qPredict',IDS,'goPredict');
 if(step===1)ask('qTest',IDS,'goTest');
 if(step===2)ask('qPattern',['smaller','larger','same'],'goCheck');
 if(step===3){S.now=S.mystery[S.m];S.name='mystery';S.why=null;draw($('pic'),S.now,1);ask('qMystery',IDS,'goCheck')}
 scene();$('q').focus({preventScroll:true})}
function run(place,end){const t0=performance.now(),ms=CALM?0:PLACES[place].ms;S.busy=true;$('go').setAttribute('aria-disabled',true);const id=S;
 (function f(n){if(S!==id)return;const t=ms?Math.min(1,(n-t0)/ms):1;draw($('pic'),place,t);t<1?requestAnimationFrame(f):(S.busy=false,$('go').removeAttribute('aria-disabled'),end())})(t0)}
$('go').onclick=()=>{if(S.busy)return;const a=chosen();
 if(S.ready){if(S.step===1)return S.done.length<3?go(1):go(2);if(S.step===2)return go(3);if(++S.m<3)return go(3);return start()}
 if(!a)return tell(null,'pick');
 if(S.step===0){S.guess=a;return go(1)}
 if(S.step===1){if(S.done.includes(a))return tell(null,'repeat');S.now=null;S.name='melt';S.why=['hot'];scene();$('fs').disabled=true;
  return run(a,()=>{S.now=a;S.name='is_'+a;S.why=['why_'+a];S.done.push(a);scene();S.ready=true;put($('go'),'next');tell(null,...(S.done.length<3?['why_'+a]:[S.guess===LARGEST?'match':'differ']))})}
 if(S.step===2){if(!checkPattern(a))return tell(false,'hintPattern');tell(true,'okPattern');talk(1)}
 if(S.step===3){const r=checkMystery(S.now,a);if(r!=='ok')return tell(false,r);S.name='is_'+S.now;scene();tell(true,'okMystery');if(S.m===2){talk(2);document.body.dataset.done='1'}}
 S.ready=true;$('fs').disabled=true;$('fs').dataset.done='1';put($('go'),S.step===3&&S.m===2?'again':'next')};
$('form').onsubmit=e=>e.preventDefault();
let sure=0;$('reset').onclick=()=>{if(sure){clearTimeout(sure);sure=0;$('reset').dataset.t='reset';put($('reset'),'reset');return start()}$('reset').dataset.t='resetSure';put($('reset'),'resetSure');sure=setTimeout(()=>{sure=0;$('reset').dataset.t='reset';put($('reset'),'reset')},4000)};
function start(){S=fresh();$('go').removeAttribute('aria-disabled');delete document.body.dataset.done;draw($('pic'),null,0);go(0)}
// When the language changes, the word bank must be rebuilt too.
const basePaint=repaint;repaint=()=>{basePaint();const n=$('talkText').dataset.keys;if(n&&!$('talk').hidden)talk(n.slice(-1))};
S=fresh();setupHelp();start();repaint();
// Prepare the other pictures while students read the first question.
IDS.forEach((p,i)=>setTimeout(()=>surface(PLACES[p].size,640,310),400*(i+1)));
