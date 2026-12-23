// Reads the published points sheet: Date, Hour, one column per team, Note. No student names.
(function () {
  var LINK = 'SHEET_LINK', data = null, range = 'all', hour = 0;
  var FULL = { parrots: ['#AA55FF', 'Purple Parrots'], snakes: ['#AAAAAA', 'Silver Snakes'], monkeys: ['#55FF55', 'Green Monkeys'], jaguars: ['#FF0000', 'Red Jaguars'], iguanas: ['#FF5500', 'Orange Iguanas'], barracudas: ['#55AAFF', 'Blue Barracudas'] };
  var $ = function (id) { return document.getElementById(id); };
  function csv(t) {
    return t.split(/\r?\n/).filter(function (l) { return l.replace(/[,\s"]/g, ''); }).map(function (l) {
      return (l.match(/("([^"]|"")*"|[^,]*)(,|$)/g) || []).map(function (c) { return c.replace(/,$/, '').replace(/^"|"$/g, '').trim(); });
    });
  }
  function day(s) {
    var m = /^(\d{4})-(\d{1,2})-(\d{1,2})/.exec(s); if (m) return new Date(+m[1], m[2] - 1, +m[3]).getTime();
    m = /^(\d{1,2})\/(\d{1,2})\/(\d{2,4})/.exec(s); return m ? new Date(m[3] < 100 ? 2000 + +m[3] : +m[3], m[1] - 1, +m[2]).getTime() : 0;
  }
  function read(t) {
    var g = csv(t), h = g[0].map(function (x) { return x.toLowerCase(); }), d = h.indexOf('date'), hr = h.indexOf('hour'), teams = [];
    if (d < 0 || hr < 0) throw new Error('header');
    h.forEach(function (x, i) { if (x && i !== d && i !== hr && !/^notes?$/.test(x)) teams.push({ col: i, name: (FULL[x] || [])[1] || g[0][i], color: (FULL[x] || ['#ffc917'])[0] }); });
    return { teams: teams, rows: g.slice(1).map(function (r) { return { day: day(r[d] || ''), hour: parseInt((r[hr] || '').replace(/\D/g, ''), 10), pts: teams.map(function (t) { return parseFloat(r[t.col]) || 0; }) }; }).filter(function (r) { return r.day && r.hour; }) };
  }
  function buttons(id, list, now, set) {
    $(id).textContent = '';
    list.forEach(function (x) { var b = document.createElement('button'); b.type = 'button'; b.textContent = x[1]; b.setAttribute('aria-pressed', x[0] === now); b.onclick = function () { set(x[0]); draw(); $(id).querySelector('[aria-pressed=true]').focus(); }; $(id).append(b); });
  }
  function draw() {
    var all = data.rows, last = Math.max.apply(null, all.map(function (r) { return r.day; })), mon = new Date(); mon.setHours(0, 0, 0, 0); mon.setDate(mon.getDate() - (mon.getDay() + 6) % 7);
    var rows = all.filter(function (r) { return (range === 'all' || (range === 'day' ? r.day === last : r.day >= mon.getTime())) && (!hour || r.hour === hour); });
    var hrs = all.map(function (r) { return r.hour; }).filter(function (x, i, a) { return a.indexOf(x) === i; }).sort(function (a, b) { return a - b; });
    buttons('range', [['all', 'All days'], ['week', 'This week'], ['day', 'Latest day']], range, function (x) { range = x; });
    buttons('hours', [[0, 'All hours']].concat(hrs.map(function (h) { return [h, 'Hour ' + h]; })), hour, function (x) { hour = x; });
    var list = data.teams.map(function (t, i) { return { t: t, p: rows.reduce(function (s, r) { return s + r.pts[i]; }, 0) }; }).sort(function (a, b) { return b.p - a.p; }), max = Math.max(1, list[0].p);
    $('when').textContent = rows.length ? 'Newest scores: ' + new Date(last).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }) + '.' : 'No points for these days yet.';
    $('board').textContent = '';
    list.forEach(function (x) {
      var li = document.createElement('li'), rank = document.createElement('b'), mid = document.createElement('span'), name = document.createElement('strong'), bar = document.createElement('i'), p = document.createElement('b');
      rank.textContent = 1 + list.filter(function (y) { return y.p > x.p; }).length; name.textContent = x.t.name; p.textContent = x.p; bar.style.width = Math.max(1, x.p / max * 100) + '%'; bar.style.background = x.t.color;
      mid.append(name, bar); li.append(rank, mid, p); $('board').append(li);
    });
  }
  function load() {
    fetch(LINK + '&t=' + Date.now()).then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); }).then(function (t) { data = read(t); if (data.rows.length) draw(); else $('when').textContent = 'No points yet.'; })
      .catch(function () { if (!data) $('when').textContent = 'The scores did not load. Reload the page to try again.'; });
  }
  load(); setInterval(load, 60000);
})();
