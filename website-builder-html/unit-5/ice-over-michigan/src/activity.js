/* ===== 5. ACTIVITY: predict, test, mystery, explain, then build for fast finishers. Nothing is saved or sent. ===== */
const PICTURE={scratches:['scratches'],lake:['valley'],ridge:['ridge'],kettle:['kettle']};
const ACTS=['forward','pause','back'],ACT_ICONS={forward:'<path d="M3 12H20M13 5l7 7-7 7"/>',pause:'<path d="M8 5V19M16 5V19"/>',back:'<path d="M21 12H4M11 5l-7 7 7 7"/>'};
const WAY={toward:ACT_ICONS.forward,away:ACT_ICONS.back,still:'<path d="M6 12H18"/>'};
const shuffle=a=>a.map(v=>[Math.random(),v]).sort((p,q)=>p[0]-q[0]).map(v=>v[1]);
const START=['forward','forward','forward','pause','pause','pause'].reduce(act,freshLand());   // opening picture: a glacier beside its ridge
let S;const fresh=()=>({step:0,land:START,run:0,why:['w_start'],lens:0,seen:new Set(),shown:null,order:shuffle(LANDFORMS),causes:shuffle(LANDFORMS),m:0,pick:null,mine:null,busy:false,ready:false});
const lab=()=>S.step===1||S.step===4;
const alt=()=>[S.step===2?T(S.order[S.m])+'. '+T('a_close'):S.step===3?T('a_map'):T('a'+S.land.front),...(S.step===2?[]:S.why.map(k=>T(k)))].join(' ');
function paintPic(){$('pic').setAttribute('aria-label',alt())}
function render(){const c=$('pic'),h=S.step===0||S.step===3?465:375;if(c.height!==h||c.width!==960){c.width=960;c.height=h}
 if(S.step===2){const[k]=PICTURE[S.order[S.m]];return drawClose(c,view(S.mine),k,k==='ridge'?S.mine.ridge.findIndex(r=>r>0):undefined)}
 if(S.step===3)return drawMap(c,S.pick,view(S.mine));
 const v=view(S.land,S.run);if(CALM&&S.step===0&&S.ready)v.arrows=1;drawScene(c,v);
 if(S.lens){const L=lens(S.land,S.lens);if(L.pic)drawLens(c,v,S.lens,L.pic)}}
const chosen=()=>$('opts').querySelector(':checked')?.value;
function ask(q,opts,go,strip=''){hush();put($('q'),q);$('opts').replaceChildren(...opts.map(o=>{const l=document.createElement('label'),i=document.createElement('input'),s=document.createElement('span');i.type='radio';i.name='a';i.value=o;i.onchange=()=>{tell();if(S.step===3){S.pick=o.slice(2);S.why=['w_map'];talk(0);render();scene()}};put(s,o);l.append(i,s);
  if(WAY[o]){const w=icon('predict');w.innerHTML=WAY[o];w.classList.add('way');l.append(w)}return l}));put($('go'),go);$('fs').disabled=false;$('fs').hidden=!opts.length;delete $('fs').dataset.done;S.ready=false;tell()}
function tell(ok,...keys){const f=$('fb');f.replaceChildren();$('fbrow').classList.toggle('ok',ok===true);$('fbrow').querySelector('.spk').hidden=ok===undefined;if(ok===undefined)return;
 if(ok!==null){const b=document.createElement('b'),s=document.createElement('span');put(s,ok?'yes':'no');b.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true">${MARK[ok?'yes':'no']}</svg>`;b.append(s);f.append(b)}const p=document.createElement('p');put(p,...keys);f.append(p)}
function talk(n){$('talk').hidden=!n;if(!n)return;put($('talkText'),'talk'+n);$('frameBox').innerHTML='<p class="frame"></p><div class="bank"></div>';put($('frameBox').firstChild,'frame'+n);
 T('bank'+n).split(', ').forEach((w,i)=>{const s=document.createElement('span');s.append(span('en','en',w));if(lang!=='en')s.append(span('tr',lang,T('bank'+n,lang).split(/[,،] /)[i]));$('frameBox').lastChild.append(s)})}
const list=()=>S.step===1?TODO.test(S.land,S.seen.size):TODO.build(S.land), finished=()=>Object.values(list()).every(Boolean);
function scene(){put($('name'),S.step===2?S.order[S.m]:'n'+S.step);$('why').parentElement.hidden=!S.why.length;if(S.why.length)put($('why'),...S.why);paintPic();
 $('steps').replaceChildren(...(S.step===4?[0,1,2,3,4]:[0,1,2,3]).map(i=>{const l=document.createElement('li'),s=document.createElement('span');put(s,'s'+i);l.append(icon(STEP_ICONS[i]),s);if(i===S.step)l.setAttribute('aria-current','step');return l}));
 $('lab').hidden=$('tray').hidden=!lab();if(!lab())return;
 $('todo').replaceChildren(...Object.entries(list()).map(([k,ok])=>{const l=document.createElement('li'),s=document.createElement('span');put(s,k);l.innerHTML=`<svg viewBox="0 0 24 24" role="img" aria-label="${T(ok?'isDone':'notDone')}"><rect x="2" y="2" width="20" height="20"/>${ok?'<path d="M6 12l4 5 8-10"/>':''}</svg>`;l.append(s);if(ok)l.dataset.ok=1;return l}));
 $('places').querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',S.lens===i+1))}
function setupLab(){$('acts').replaceChildren(...ACTS.map(a=>{const b=document.createElement('button'),s=document.createElement('span');b.type='button';b.dataset.act=a;s.dataset.t=a;b.append(icon('predict'),s);b.firstChild.innerHTML=ACT_ICONS[a];b.onclick=()=>doAct(a);return b}));
 $('places').replaceChildren(...[1,2,3,4,5].map(i=>{const b=document.createElement('button');b.type='button';b.dataset.t='pl'+i;b.onclick=()=>useLens(i);return b}));
 $('clear').onclick=()=>{if(S.busy)return;hush();S.land=freshLand();S.run=0;S.lens=0;S.seen.clear();S.why=['w_land'];after()}}
const lock=on=>{S.busy=on;[$('go'),...$('acts').children,...$('places').children,$('clear')].forEach(b=>on?b.setAttribute('aria-disabled',true):b.removeAttribute('aria-disabled'))};
function play(to,ms,end){const a=view(S.land,S.run),b=view(to,S.run+120),t0=performance.now(),id=S;S.lens=0;if(CALM)ms=0;lock(true);
 let frames=0;const f=n=>{if(S!==id)return;
  // On a slow device, draw smaller while moving. The full picture comes back when the ice stops.
  if(++frames===5&&n-t0>240){const c=$('pic');c.height=Math.round(c.height*2/3);c.width=640}
  const t=ms?clamp((n-t0)/ms):1;if(t<1){drawScene($('pic'),blend(a,b,t),{step:2});return requestAnimationFrame(f)}S.land=to;S.run+=120;lock(false);end()};ms?requestAnimationFrame(f):f(t0)}
function after(){render();scene();const ok=finished();if(ok&&!S.ready)tell(null,S.step===1?'done':'built');else if(!ok)S.step===4&&S.land.reached===5?tell(null,'u_late'):tell();S.ready=ok;put($('go'),ok&&S.step===4?'again':'next')}
function doAct(a){if(S.busy)return;hush();const to=act(S.land,a),why=changed(S.land,to,a);if(to===S.land){S.why=why;S.lens=0;return after()}
 play(to,2600,()=>{if(a==='forward')S.seen.clear();S.why=why;after()})}
function useLens(i){if(S.busy)return;hush();const L=lens(S.land,i);S.lens=i;S.why=L.say;if(L.pic&&S.land.reached>=4&&S.land.front===0)S.seen.add(i);after()}
function go(step){S.step=step;document.body.dataset.step=step;talk(0);S.lens=0;
 if(step===0)ask('qPredict',['toward','away','still'],'goPredict');
 if(step===1||step===4){S.land=freshLand();S.run=0;S.seen.clear();S.why=['w_land'];ask(step===1?'qTest':'qBuild',[],'next')}
 if(step===2){S.mine??=S.land;S.why=[];ask('qMatch',S.causes.map(c=>'c_'+c),'goCheck')}
 if(step===3){S.why=['w_map'];S.pick=null;ask('qExplain',LANDFORMS.map(l=>'m_'+l),'goShow')}
 render();scene();$('q').focus({preventScroll:true})}
$('go').onclick=()=>{if(S.busy)return;hush();const a=chosen();
 if(lab()){if(!finished())return tell(null,'todo');return S.step===1?go(2):start()}
 if(S.ready){if(S.step===0)return go(1);if(S.step===2)return ++S.m<4?go(2):go(3);return go(4)}
 if(!a)return tell(null,'pick');
 if(S.step===0){$('fs').disabled=true;const flow=look(S.land).flow;return play(act(S.land,'back'),5000,()=>{S.ready=true;S.why=['w_flow'];render();scene();tell(null,a===flow?'match':'differ');put($('go'),'next')})}
 if(S.step===2){const r=checkMatch(S.order[S.m],a);if(r.startsWith('hint'))return tell(false,r);tell(true,r);S.ready=true;$('fs').disabled=true;$('fs').dataset.done='1';put($('go'),'next')}
 if(S.step===3){S.pick=a.slice(2);S.why=['v_'+S.pick];render();scene();talk(1);S.ready=true;$('fs').disabled=true;$('fs').dataset.done='1';document.body.dataset.done='1';put($('go'),'goBuild')}};
$('form').onsubmit=e=>e.preventDefault();
let sure=0;$('reset').onclick=()=>{if(sure){clearTimeout(sure);sure=0;$('reset').dataset.t='reset';put($('reset'),'reset');return start()}$('reset').dataset.t='resetSure';put($('reset'),'resetSure');sure=setTimeout(()=>{sure=0;$('reset').dataset.t='reset';put($('reset'),'reset')},4000)};
function start(){S=fresh();lock(false);delete document.body.dataset.done;go(0)}
// When the language changes, the word bank must be rebuilt too.
const basePaint=repaint;repaint=()=>{basePaint();const n=$('talkText').dataset.keys;if(n&&!$('talk').hidden)talk(n.slice(-1))};
loadTex().then(()=>{S=fresh();setupLab();setupHelp();start();repaint();document.fonts?.ready.then(()=>render());
 // Prepare the close-up rock while students read the first question.
 setTimeout(()=>rockTile(true),700);setTimeout(()=>rockTile(false),1400)});
