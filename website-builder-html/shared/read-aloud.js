/* A Listen button for labs that have no read-aloud of their own. site/build.py adds it when labs.json says "read_aloud": true.
   While Listen is on, a tap reads the words and does nothing else, so hearing an answer never picks it. */
(function () {
  if (!('speechSynthesis' in window)) return;
  var d = document, on = false, lit = null, turn = 0;
  var BLOCKS = 'p,li,h1,h2,h3,button,label,summary,dt,dd,td,th,a,text,figcaption,option';
  var style = d.createElement('style');
  style.textContent = '#listen{min-height:44px;padding:4px 14px;border:2px solid #111;border-radius:3px;background:#fff;color:#111;font:700 16px/1.2 inherit;cursor:pointer}' +
    '#listen[aria-pressed=true]{background:#111;color:#fff}#listenNote{margin:0 8px;font-size:15px}' +
    'html.listening body *{cursor:pointer}.listen-lit{outline:3px solid #111!important;outline-offset:3px}@media print{#listenBox{display:none}}';
  d.head.appendChild(style);
  var box = d.createElement('span'), btn = d.createElement('button'), note = d.createElement('span');
  box.id = 'listenBox'; btn.id = 'listen'; btn.type = 'button'; note.id = 'listenNote'; note.setAttribute('role', 'status');
  btn.textContent = 'Listen'; btn.setAttribute('aria-pressed', 'false');
  box.append(btn, note);
  (d.querySelector('[data-listen]') || d.querySelector('header')).appendChild(box);

  function quiet() { turn++; speechSynthesis.cancel(); if (lit) lit.classList.remove('listen-lit'); lit = null; }
  function voice(lang) {
    var all = speechSynthesis.getVoices(), k = lang.toLowerCase().split('-')[0];
    return all.find(function (v) { return v.lang.toLowerCase().replace('_', '-') === lang.toLowerCase(); }) ||
      all.find(function (v) { return v.lang.toLowerCase().split(/[-_]/)[0] === k; });
  }
  function find(t) {
    var b = t.closest(BLOCKS);
    if (b) return b;
    // Loose words inside a box: read the box only if it is short, so a tap never reads the whole page.
    var s = (t.innerText || '').trim();
    return s && s.length < 400 ? t : null;
  }
  function read(el) {
    var same = el === lit;
    quiet();
    if (same) return;                       // a second tap stops it
    var s = (el.innerText || el.textContent || el.getAttribute('aria-label') || '').replace(/_{2,}/g, ' blank ').replace(/[\p{Extended_Pictographic}\uFE0F]/gu, '').replace(/→/g, ', ').replace(/\s+/g, ' ').trim();
    if (!s) return;
    var me = turn, parts = s.match(/[^.!?]+(?:[.!?]+(?=\s|$)|[.!?]|$)/g) || [s];
    // Chrome's Translate changes the page language, so translated words get a matching voice.
    var lang = d.documentElement.lang || 'en-US', v = voice(lang === 'en' ? 'en-US' : lang);
    // Decimal numbers such as 3.3 must stay in one piece.
    parts = parts.reduce(function (a, p) { var last = a[a.length - 1]; if (last && /\d\.$/.test(last) && /^\d/.test(p)) a[a.length - 1] += p; else a.push(p); return a; }, []);
    lit = el; el.classList.add('listen-lit');
    parts.forEach(function (p, i) {
      var u = new SpeechSynthesisUtterance(p.trim());
      u.lang = v ? v.lang : lang; if (v) u.voice = v; u.rate = .9;
      if (i === parts.length - 1) u.onend = function () { if (me === turn) quiet(); };
      speechSynthesis.speak(u);
    });
  }
  btn.onclick = function () {
    on = !on; quiet();
    btn.setAttribute('aria-pressed', on); btn.textContent = on ? 'Stop listening' : 'Listen';
    note.textContent = on ? 'Tap any words to hear them.' : '';
    d.documentElement.classList.toggle('listening', on);
  };
  d.addEventListener('click', function (ev) {
    if (!on || !ev.target.closest || ev.target.closest('#listenBox,#site-back')) return;
    if (ev.target.closest('input[type=range],input[type=text],input:not([type]),textarea,select')) return;
    var el = find(ev.target);
    ev.preventDefault(); ev.stopImmediatePropagation();
    if (el) read(el);
  }, true);
  addEventListener('pagehide', quiet);
})();
