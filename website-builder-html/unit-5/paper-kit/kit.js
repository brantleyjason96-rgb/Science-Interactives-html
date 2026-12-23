// Shared worksheet layout for Unit 5 paper sheets: styles, page frame, question helpers and PDF output.
// Use: const kit=require('../../paper-kit/kit.js')('Sheet title','I can ... sentence');
const fs=require('fs'),path=require('path'),{chromium}=require('playwright');
const f64=n=>fs.readFileSync(path.join(__dirname,'../weathering-chamber/paper-sheets/fonts',n)).toString('base64');
const css=`@font-face{font-family:AH;src:url(data:font/woff2;base64,${f64('atkinson-hyperlegible-next-latin-wght-normal.woff2')});font-weight:200 800}
@font-face{font-family:AH;font-style:italic;src:url(data:font/woff2;base64,${f64('atkinson-hyperlegible-next-latin-wght-italic.woff2')});font-weight:200 800}
@font-face{font-family:AR;src:url(data:font/woff2;base64,${f64('noto-naskh-arabic-arabic-400-normal.woff2')})}
@page{size:8.5in 11in;margin:0}*{box-sizing:border-box}body{margin:0;font:16px/22px AH,Verdana,sans-serif;color:#111;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.page{width:816px;height:1056px;position:relative;padding:44px 48px 0;overflow:hidden;break-after:page}.page:last-child{break-after:auto}
p{margin:0}h1{font-size:29px;line-height:34px;margin:12px 0 6px}.hd{display:flex;gap:18px}.hd span{display:flex;gap:6px;align-items:end}.hd i{flex:1;border-bottom:1.5px solid #111;min-width:60px}.hd span:first-child{flex:1}
.strata b{display:block;height:5px;margin-bottom:3px}.strata b:nth-child(1){background:#111}.strata b:nth-child(2){background:#808080}.strata b:nth-child(3){border:1.5px solid #111}.short{width:140px;margin-top:6px}.short b{height:4px;margin-bottom:2px}
.gray{background:#E9E9E9;padding:8px 12px;margin-top:10px}.part{display:flex;gap:10px;align-items:center;border-bottom:4px double #111;padding-bottom:5px;margin:14px 0 5px;font-size:19px;font-weight:700}.part span{background:#111;color:#fff;font-size:15px;padding:2px 9px}
.dir{font-style:italic;margin-bottom:6px}.q{display:flex;gap:8px;margin-top:10px}.q>b{min-width:20px}.q>div{flex:1}
.ln{border-bottom:1.5px solid #111;height:30px}.opts{display:flex;gap:30px;margin:4px 0}.opts span{display:flex;gap:7px;align-items:center}.opts u{width:18px;height:18px;border:1.5px solid #111;border-radius:50%}
table{border-collapse:collapse;width:100%;font-size:15px;line-height:19px;margin-top:4px}th,td{border:1.5px solid #111;padding:4px 6px;text-align:left;vertical-align:middle}thead th{background:#BFBFBF}tbody th,.given{background:#EEE}.cap{font-weight:700;font-size:15px;line-height:22px}
.bank{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.bank span{background:#fff;border:1.5px solid #111;padding:1px 9px}.frame{font-size:15px;line-height:21px;margin-top:4px}.cer{border:2px solid #111;display:flex;margin-top:-2px}.cer>div:first-child{width:112px;padding:7px 9px;background:#EEE;border-right:2px solid #111;font-weight:700}.cer small{display:block;font:15px/18px AH;color:#555}.cer>div:last-child{flex:1;padding:4px 12px 12px}
.bl{display:inline-block;border-bottom:1.5px solid #111;height:24px;vertical-align:bottom}.ft{position:absolute;left:48px;right:48px;top:1010px;border-top:1.5px solid #111;padding-top:4px;display:grid;grid-template-columns:1fr auto 1fr;font-size:13px;line-height:17px;color:#555}.ft span:last-child{text-align:right}
[lang=ar]{font:16px/22px AR,serif;text-align:right}.key td,.key th{padding:3px 6px}.ans li{margin-bottom:5px}.ans{margin:4px 0 0;padding-left:22px}.a{font-weight:700}`;
const L=n=>'<div class="ln"></div>'.repeat(n),bl=w=>`<span class="bl" style="width:${w}px"></span>`,opts=a=>`<div class="opts">${a.map(x=>`<span><u></u>${x}</span>`).join('')}</div>`,q=(n,h)=>`<div class="q"><b>${n}.</b><div>${h}</div></div>`,part=(l,t)=>`<div class="part"><span>PART ${l}</span>${t}</div>`,cap=t=>`<p class="cap">${t}</p>`,frame=(...a)=>a.map(t=>`<p class="frame">${t}</p>`).join('');
const strata=s=>`<div class="strata ${s?'short':''}"><b></b><b></b><b></b></div>`;
module.exports=(T,can,std='MS-ESS2-2')=>{
const first=`<div class="hd"><span>Name<i></i></span><span>Date<i style="min-width:90px"></i></span><span>Hour<i></i></span></div><h1>${T}</h1>${strata()}<div class="gray"><b>I can</b> ${can}</div>`;
const run2=`<div class="hd"><b>${T}</b><span style="flex:1;justify-content:flex-end">Name<i style="flex:0 0 260px"></i></span></div>${strata(1)}`;
const pages=(ps,label,over)=>ps.map((h,i)=>`<section class="page"><div class="body">${i?(label==='Teacher Key, do not copy'?`<b>${T}${T.endsWith('?')?'':':'} Teacher Key</b>${strata(1)}`:run2):''}${h}</div><div class="ft"><span>Unit 5 | ${std}</span><span>${label}</span><span>${over&&i%2===0&&i<ps.length-1?'Turn over | ':''}Page ${i+1} of ${ps.length}</span></div></section>`).join('');
const doc=(t,b)=>`<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>${t}</title><style>${css}</style></head><body>${b}</body></html>`;
const cer=(a,b,h)=>`<div class="cer"><div>${a}<small>${b}</small></div><div>${h}</div></div>`;
// files: [[name, html]]. Writes the HTML in dir and the PDF in ../worksheets (a key stays in dir), and stops if a page runs over or a cell is too wide.
const save=async(dir,prefix,files)=>{const b=await chromium.launch();let bad=0;await Promise.all(files.map(async([n,h])=>{const p=await b.newPage({viewport:{width:816,height:1056}});await p.setContent(h);await p.evaluate(()=>document.fonts.ready);
 const m=await p.evaluate(()=>[...document.querySelectorAll('.page')].map(s=>({bottom:Math.round(s.querySelector('.body').getBoundingClientRect().bottom-s.getBoundingClientRect().top),wide:[...s.querySelectorAll('.body *')].filter(e=>e.scrollWidth>e.clientWidth+1&&e.clientWidth&&!e.closest('svg')).map(e=>e.textContent.slice(0,30))})));
 console.log(n,JSON.stringify(m));if(m.some(x=>x.bottom>985||x.wide.length))bad++;const f=path.join(dir,prefix+n);fs.writeFileSync(f+'.html',h);await p.pdf({path:(/Key/.test(n)?f:path.join(__dirname,'../worksheets',prefix+n))+'.pdf',preferCSSPageSize:true,printBackground:true})}));await b.close();if(bad){console.log('PAGE TOO FULL');process.exitCode=1}};
return{T,first,strata,pages,doc,cer,save,L,bl,opts,q,part,cap,frame}};
