/* ===== 1. RULES: the only place results are decided. Picture, sentences, hints and answers all read this. =====
   Approved December 23. Five places, north (1) to south (5). front = the last place the ice covers; 0 = no ice on this land. */
const PLACES=[null,'rock','valley','rock','flat','rock'],LAST=5;
const freshLand=()=>({front:0,reached:0,ridge:[0,0,0,0,0,0],deep:0,since:null});
const can=(s,a)=>a==='forward'?s.front<LAST:s.front>0;             // 'pause' and 'back' need ice on the land
function act(s,a){if(!can(s,a))return s;const n={...s,ridge:[...s.ridge]};
 if(a==='forward'){n.ridge[s.front]=0;n.front++;n.reached=Math.max(n.reached,n.front);if(n.front>=4)n.since=null}   // ice flattens a ridge it moves over
 if(a==='pause')n.ridge[s.front]=Math.min(3,s.ridge[s.front]+1);
 if(a==='back'){n.front--;if(s.front===4)n.since=0}                // a block of ice is left behind and buried at place 4
 if(n.since!==null&&!(a==='back'&&s.front===4))n.since=Math.min(2,n.since+1);
 if(n.front>=2)n.deep=Math.min(3,n.deep+1);
 return n}
const look=s=>({
 flow:s.front?'toward':'none',                                     // the ice inside never moves backward
 scratches:PLACES.map((p,i)=>p==='rock'&&i<=s.reached),
 ridges:s.ridge.map((h,i)=>i&&h?h:0),
 block:s.since===null?'none':s.since<2?'buried ice':'kettle lake',
 valley:s.front>=2?'under ice':s.deep?'deep lake':'low valley with a river'});
// One sentence (or two) about what just changed. These are names of lines in the TEXT section.
function changed(a,b,did){const A=look(a),B=look(b),out=[];
 if(a===b)return[did==='forward'?'x_edge':'x_noice'];
 if(did==='forward')out.push(a.ridge[a.front]?'f_ridge':A.block!=='none'&&B.block==='none'?'f_block':'f_'+PLACES[b.front]);
 if(did==='pause')out.push(b.ridge[b.front]===1?'p_new':a.ridge[a.front]===3?'p_max':'p_tall');
 if(did==='back')out.push(a.front===4?'b_block':b.front===1&&B.valley==='deep lake'?'b_lake':'b_melt');
 if(B.block==='kettle lake'&&A.block!=='kettle lake')out.push('b_kettle');
 return out}
// What the hand lens shows at a place.
function lens(s,i){const L=look(s);if(i<=s.front)return{pic:null,say:['l_ice']};
 const p=PLACES[i],r=p==='rock'?(L.scratches[i]?['scratches','l_scratches']:['plain','l_plain']):p==='valley'?['valley',L.valley==='deep lake'?'l_lake':'l_river']:['flat',L.block==='kettle lake'?'l_kettle':L.block==='buried ice'?'l_block':'l_flat'];
 return{pic:r[0],say:L.ridges[i-1]?[r[1],'l_ridge']:[r[1]]}}
const LANDFORMS=['scratches','lake','ridge','kettle'];
const checkMatch=(landform,cause)=>cause==='c_'+landform?'ok_'+landform:'hint_'+landform;   // the hint points to evidence, never the answer
// Lists to finish in Test and in Build.
const ridgeCount=s=>s.ridge.filter(Boolean).length;
const TODO={test:(s,seen)=>({t_cover:s.reached>=4,t_pause:ridgeCount(s)>0,t_back:s.reached>=4&&s.front===0,t_look:seen>=3}),
 build:s=>({u_two:ridgeCount(s)>=2,u_kettle:look(s).block==='kettle lake',u_five:s.reached>0&&!look(s).scratches[5],u_back:s.reached>0&&s.front===0})};
if(typeof module!=='undefined')module.exports={PLACES,LAST,freshLand,can,act,look,changed,lens,LANDFORMS,checkMatch,TODO};
