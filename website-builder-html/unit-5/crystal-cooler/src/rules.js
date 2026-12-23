/* ===== 1. RULES: the only place results are decided. Picture, sentences, hints and answers all read this. ===== */
const PLACES={deep:{cool:'slow',size:'large',rock:'granite',ms:7000},surface:{cool:'fast',size:'tiny',rock:'rhyolite',ms:2500},water:{cool:'veryfast',size:'none',rock:'obsidian',ms:700}};
// ms is how long the cooling picture runs, so students see slow, fast and very fast. It is not a real cooling time.
const IDS=Object.keys(PLACES), LARGEST='deep', PATTERN='larger';
const checkPattern=a=>a===PATTERN;
const checkMystery=(want,got)=>want===got?'ok':'hint_'+PLACES[want].size;   // the hint describes the evidence, not the answer
if(typeof module!=='undefined')module.exports={PLACES,IDS,LARGEST,PATTERN,checkPattern,checkMystery};
