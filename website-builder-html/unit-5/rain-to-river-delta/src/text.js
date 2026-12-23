/* ===== 2. TEXT: every word on screen. English only until the page is approved. ===== */
const REVIEWED=[];
const LANGS={};                          // add es, ht and ar here and in TEXT later
const TEXT={en:{title:'Rain to River Delta',help:'Help',reset:'Start over',resetSure:'Press again to erase your trials',words:'Key words',english:'English only',speak:'Read aloud',noVoice:'This device has no voice for this language. Please read the text.',
note:'This is a model. A real river takes thousands of years to do this.',
rain:'Rain',rock:'Rock',time:'Time',light:'light',medium:'medium',heavy:'heavy',soft:'soft',hard:'hard',short:'short',long:'long',
run:'Run trial {x}',running:'Running trial {x}',trial:'Trial',worn:'Rock worn away (cubes)',land:'New land (squares)',bold:'Bold shows what changed from the trial before.',
before:'Before the rain',after:'After trial {x}',a_before:'Green mountains with three valleys. The sea is in front.',a_after:'Rock worn away: {x} cubes. New land in the sea: {y} squares.',
w_erosion:'erosion',d_erosion:'water, wind or ice moves pieces of rock away',w_deposition:'deposition',d_deposition:'moving water slows down and drops sediment',w_delta:'delta',d_delta:'new land where a river meets the sea'}};
const WORDS={erosion:'<path d="M2 36V10L14 14L24 28L38 32V36Z" fill="#808080" stroke="#111" stroke-width="2"/><path d="M17 8L29 21M29 21V13M29 21H21" fill="none" stroke="#111" stroke-width="2.5"/><circle cx="33" cy="25" r="2" fill="#111"/>',deposition:'<path d="M2 12H38" stroke="#111" stroke-width="2"/><path d="M20 15V25M16 21L20 26L24 21" fill="none" stroke="#111" stroke-width="2.5"/><path d="M4 37Q20 22 36 37Z" fill="#808080" stroke="#111" stroke-width="2"/>',delta:'<path d="M20 2V16" stroke="#111" stroke-width="4"/><path d="M20 14L36 34Q20 41 4 34Z" fill="#bbb" stroke="#111" stroke-width="2"/><path d="M20 16L12 34M20 16V36M20 16L28 34" stroke="#111" stroke-width="2"/>'};
