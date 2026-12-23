/* ===== 3. SUPPORT KIT: reuse as is. Languages, read-aloud, key words, sentence help. ===== */
const $=id=>document.getElementById(id), Q=new URLSearchParams(location.search), CALM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const OPEN=Object.keys(LANGS).filter(l=>Q.has('preview')||REVIEWED.includes(l));
let lang='en',saying=null;
const T=(k,l='en')=>{const v=TEXT[l][k];if(v===undefined)throw Error(`Missing text: ${l}.${k}`);return v};
const span=(cls,l,s)=>{const e=document.createElement('span');e.className=cls;e.lang=l;if(LANGS[l]?.rtl)e.dir='rtl';e.textContent=s;return e};
// put(element, key, key...) writes English, then the student's language under it. Several keys make one paragraph.
function put(el,...keys){el.dataset.keys=keys.join(' ');el.replaceChildren(span('en','en',keys.map(k=>T(k)).join(' ')));if(lang!=='en')el.append(span('tr',lang,keys.map(k=>T(k,lang)).join(' ')))}
function repaint(){document.querySelectorAll('[data-t]').forEach(e=>put(e,e.dataset.t));document.querySelectorAll('[data-keys]:not([data-t])').forEach(e=>put(e,...e.dataset.keys.split(' ')));
 document.querySelectorAll('.spk').forEach(b=>{const s=lang==='en'?'':' / '+T('speak',lang);b.setAttribute('aria-label',T('speak')+s)});paintPic()}
const hush=()=>{window.speechSynthesis?.cancel();document.querySelectorAll('.reading').forEach(e=>e.classList.remove('reading'));document.querySelectorAll('.spk[aria-pressed]').forEach(b=>b.removeAttribute('aria-pressed'));saying=null};
function say(btn){if(saying===btn)return hush();hush();$('voice').textContent='';const S=window.speechSynthesis,box=btn.closest('[data-block]');
 const read=box.dataset.block==='q'?[box,$('opts')]:[box];
 const parts=read.flatMap(b=>[...b.querySelectorAll('.en,.tr')]).filter(e=>e.offsetParent&&!e.closest('button')).sort((a,b)=>a.classList.contains('tr')-b.classList.contains('tr'));
 if(!S)return put($('voice'),'noVoice');saying=btn;btn.setAttribute('aria-pressed','true');
 const voices=S.getVoices();let noted=false;const jobs=parts.filter(e=>{if(e.lang==='en'||!voices.length||voices.some(v=>v.lang.toLowerCase().startsWith(LANGS[e.lang].voice)))return true;if(!noted){noted=true;put($('voice'),'noVoice')}return false});
 if(!jobs.length)return hush();
 jobs.forEach((e,i)=>{const u=new SpeechSynthesisUtterance(e.textContent.replace(/_+/g,e.lang==='en'?'blank':'…'));u.lang=e.lang==='en'?'en-US':LANGS[e.lang].voice;u.rate=.9;const v=voices.find(v=>v.lang.toLowerCase().startsWith(u.lang.slice(0,2)));if(v)u.voice=v;
  u.onstart=()=>e.classList.add('reading');u.onend=u.onerror=()=>{e.classList.remove('reading');if(i===jobs.length-1&&saying===btn)hush()};S.speak(u)})}
// One icon per kind of step. Use the same icon for the same kind of step on every site and paper sheet.
const ICONS={predict:'<path d="M4 5h16v11h-9l-5 4v-4H4Z"/><path d="M9.5 9a2.5 2 0 1 1 3 2v1M12.4 13.8v.1"/>',test:'<path d="M9 3h6M10 3v6L4.5 19a1.6 1.6 0 0 0 1.5 2h12a1.6 1.6 0 0 0 1.5-2L14 9V3M7.5 15h9"/>',explain:'<circle cx="7" cy="8" r="3"/><path d="M2 20v-3a5 5 0 0 1 9-3M13 4h9v8h-5l-3 3v-3h-1Z"/>',mystery:'<circle cx="10" cy="10" r="6.5"/><path d="M15 15l6 6"/>',compare:'<path d="M12 3v18M7 21h10M4 7h16M4 7l-2.5 6h5ZM20 7l-2.5 6h5Z"/>',build:'<path d="M3 21h18M5 21v-6h6v6M13 21v-6h6v6M9 15V9h6v6M12 9V3M9.500 5.500L12 3l2.500 2.500"/>'};
const STEP_ICONS=['predict','test','explain','mystery'];
const icon=k=>{const s=document.createElement('span');s.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[k]}</svg>`;return s.firstChild};
const MARK={yes:'<path d="M4 13l5 5L20 6"/>',no:'<path d="M20 12a8 8 0 1 1-2.500-5.800M20 3v5h-5"/>'};
const SPK='<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l6 5V4L7 9Z" fill="currentColor"/><path d="M16 8q3 4 0 8M19 5q5 7 0 14" fill="none" stroke="currentColor" stroke-width="2"/></svg>';
document.addEventListener('click',e=>{const b=e.target.closest('.spk');if(b)say(b)});
function toggle(btn,box,on){btn.setAttribute('aria-pressed',on);box.hidden=!on}
function setupHelp(){
 [['en',null],...OPEN.map(l=>[l,LANGS[l]])].forEach(([l,d])=>{const b=document.createElement('button');b.type='button';b.dataset.lang=l;b.lang=l;b.textContent=d?d.name:T('english');b.setAttribute('aria-pressed',l===lang);b.onclick=()=>{hush();lang=l;$('voice').textContent='';delete $('voice').dataset.keys;$('langs').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));repaint()};$('langs').append(b)});
 $('langs').hidden=!OPEN.length;
 $('words').innerHTML=Object.entries(WORDS).map(([w,s])=>`<div class="word" data-block="w"><svg viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="5" fill="#fff"/>${s}</svg><div><b data-t="w_${w}"></b><span data-t="d_${w}"></span></div><button class="spk" type="button"></button></div>`).join('');
 $('helpBtn').onclick=()=>{const o=$('help').hidden;$('help').hidden=!o;$('helpBtn').setAttribute('aria-expanded',o)};
 $('wordsBtn').onclick=()=>toggle($('wordsBtn'),$('words'),$('words').hidden);
 $('framesBtn').onclick=()=>toggle($('framesBtn'),$('frameBox'),$('frameBox').hidden);
 // A teacher can share one link with help already on: ?help=1 or ?help=1&lang=es. Nothing on screen labels a student.
 if(Q.has('help')){toggle($('wordsBtn'),$('words'),true);toggle($('framesBtn'),$('frameBox'),true)}
 if(OPEN.includes(Q.get('lang')))lang=Q.get('lang');$('langs').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang===lang));
 document.querySelectorAll('.spk').forEach(b=>b.innerHTML=SPK)}
