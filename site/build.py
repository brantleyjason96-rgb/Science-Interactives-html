# Checks labs.json against the site rules, then builds the website in ../docs.
# GitHub Pages publishes ../docs. Run: python3 site/build.py
import hashlib, html, json, pathlib, re, shutil, sys
from urllib.parse import quote

HERE = pathlib.Path(__file__).parent
ROOT = HERE.parent
SRC = ROOT / 'website-builder-html'
DOCS = ROOT / 'docs'
URL = 'https://brantleyjason96-rgb.github.io/Science-Interactives-html/'
GOOGLE = 'https://sites.google.com/ccscards.org/mrbrantleysscienceclassroom/'
KINDS = {'Lab': 'Labs', 'Game': 'Games and projects', 'Project': 'Games and projects', 'Review': 'Study'}
SECTIONS = ['Labs', 'Games and projects', 'Study']
LANGS = [('en', 'English only'), ('es', 'Español'), ('ar', 'العربية'), ('ht', 'Kreyòl ayisyen'), ('fr', 'Français')]
SITE = json.loads((HERE / 'labs.json').read_text(encoding='utf-8'))
UNITS = {u['number']: u for u in SITE['units']}
ACTS = SITE['activities']
NOW = SITE['current_unit']
NAME = "Mr. Brantley's Science Classroom"
e = html.escape
LOOK = 'site.css?v=' + hashlib.md5((HERE / 'assets/site.css').read_bytes()).hexdigest()[:8]  # new styles reach returning visitors


def picture(a):
    return a.get('picture', a['address'])


def check():
    """The rules in RULES.md that a computer can check. Any problem stops the build."""
    bad, seen = [], set()
    for a in ACTS:
        n = a.get('title', '(no title)')

        def rule(ok, msg):
            if not ok:
                bad.append(f'{n}: {msg}')
        for key in ('unit', 'kind', 'address', 'title', 'students_do', 'students_learn'):
            rule(a.get(key), f'"{key}" is missing')
        if any(m.startswith(n + ':') for m in bad):
            continue
        rule(a['unit'] in UNITS, f'unit {a["unit"]} is not in the unit list')
        rule(a['kind'] in KINDS, 'kind must be Lab, Game, Project or Review')
        rule(re.fullmatch(r'[a-z0-9]+(-[a-z0-9]+)*', a['address']), 'address can only use small letters, numbers and dashes')
        rule(a['address'] not in seen, 'another activity already uses this address')
        seen.add(a['address'])
        rule(len(n) <= 30, 'title is over 30 characters')
        rule(len(a['students_do'].split()) <= 12, '"students_do" is over 12 words')
        rule(sum(k in a for k in ('file', 'google_page', 'link')) == 1, 'needs exactly one of "file", "google_page" or "link"')
        rule('work' in a or 'worksheet' in a, 'say how students turn it in ("work" or "worksheet")')
        rule((HERE / 'assets/pics' / f'{picture(a)}.jpg').exists(), f'picture {picture(a)}.jpg is not in site/assets/pics')
        for f in a.get('look', []):
            rule((HERE / f'look/{f}.css').exists(), f'look {f}.css is not in site/look')
        for f in ([a['file']] if 'file' in a else []) + a.get('extra_files', []):
            rule((SRC / f).exists(), f'cannot find {f}')
        if 'file' in a and (SRC / a['file']).exists():
            text = (SRC / a['file']).read_text(encoding='utf-8')
            rule(not re.search(r'notranslate|<(html|body)[^>]*translate="no"', text), 'this file turns off Chrome translation')
            rule('script.google.com' not in text, 'this file sends student work to a private sheet. Keep it on the Google Site')
            rule('studyisland.com' not in text, 'this file uses Study Island content. Keep it on the Google Site')
        for v in ('Gen_Ed', 'ML') if 'worksheet' in a else ():
            rule((SRC / f'unit-{a["unit"]}/worksheets/{a["worksheet"]}_{v}.pdf').exists(), f'cannot find the {v} worksheet')
    # Addresses are permanent, because they are in Google Classroom posts and emails.
    used = HERE / 'addresses.txt'
    old = set(used.read_text().split()) if used.exists() else set()
    for gone in sorted(old - seen):
        bad.append(f'{gone}: this address was used before. Keep it, so old links still work')
    if bad:
        sys.exit('Not built. Fix these first:\n- ' + '\n- '.join(bad))
    used.write_text('\n'.join(sorted(seen)) + '\n')


def page(path, title, body, here='', js=''):
    up = '../' * (len(pathlib.PurePosixPath(path).parts) - 1)
    nav = ''.join(f'<a href="{up}{h}"{" aria-current=page" if t == here else ""}>{t}</a>' for h, t in
                  [('index.html', 'Home'), ('labs/index.html', 'Labs'), ('resources.html', 'Resources'), ('scores.html', 'Team Scores'), ('teachers.html', 'For teachers')])
    out = DOCS / path
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(f'''<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{e(title)}</title><link rel="icon" href="{up}assets/icons/unit-2.png"><link rel="stylesheet" href="{up}assets/{LOOK}"></head><body>
<header class="top"><a class="brand" href="{up}index.html">Mr.&nbsp;Brantley's Science Classroom</a><nav aria-label="Main">{nav}</nav></header>
<main>{body}</main>{js}</body></html>
''', encoding='utf-8')


def clean():
    # Only removes what this script makes.
    for d in ['labs', 'assets', 'worksheets', 'unit-9'] + [u['folder'] for u in UNITS.values()]:
        shutil.rmtree(DOCS / d, ignore_errors=True)
    DOCS.mkdir(exist_ok=True)
    (DOCS / '.nojekyll').write_text('')
    shutil.copytree(HERE / 'assets', DOCS / 'assets')


def color(n):
    return f'style="--c:{UNITS[n]["color"]};--t:{UNITS[n]["text"]}"'


def icon(n, up=''):
    return f'<img class="icon" src="{up}assets/icons/unit-{n}.png" alt="" width="256" height="256">'


PIN = '<span class="pin"><svg width="18" height="23" viewBox="0 0 20 26" aria-hidden="true"><path d="M10 25Q0 14 0 10a10 10 0 0 1 20 0q0 4-10 15Z" fill="#ff5a4a"/><circle cx="10" cy="10" r="4" fill="#fff"/></svg><span>We are here</span></span>'


def acts(n, section=None):
    return [a for k in KINDS for a in ACTS if a['kind'] == k and a['unit'] == n and not a.get('hidden') and not a.get('ml_of') and section in (None, KINDS[k])]


def count(n):
    out = []
    for s, one, many in (('Labs', 'lab', 'labs'), ('Games and projects', 'game or project', 'games and projects'), ('Study', 'study tool', 'study tools')):
        c = len(acts(n, s))
        if c:
            out.append(f'{c} {one if c == 1 else many}')
    return ', '.join(out) or 'Opens later this year'


def tabs(cur, up, buttons=False):
    out = ''
    for n, u in UNITS.items():
        inside = f'<b>{n}</b><span>{e(u["name"])}</span>'
        if buttons:
            out += f'<button type="button" class="tab" data-unit="{n}" aria-pressed="{"true" if n == cur else "false"}" {color(n)}>{inside}</button>'
        else:
            out += f'<a class="tab" href="{up}{u["folder"]}/index.html"{" aria-current=true" if n == cur else ""} {color(n)}>{inside}</a>'
    return f'<nav class="tabs" aria-label="Units">{out}</nav>'


def card(a, up, small=False):
    away = 'google_page' in a
    more = '' if small else f'<span>{e(a["students_do"])}</span>' + ('<small>Use your school account.</small>' if away else '')
    return f'<a class="card" href="{up}labs/{a["address"]}/"{" target=_blank rel=noopener" if away else ""}><img src="{up}assets/pics/{picture(a)}.jpg" alt="" width="640" height="360" loading="lazy"><strong>{e(a["title"])}</strong>{more}</a>'


def home():
    rows = ''.join(f'<a class="row" href="{u["folder"]}/index.html" {color(n)}><b>{n}</b><span><strong>{e(u["name"])}</strong><span>{e(u["learn"])}</span>{PIN if n == NOW else ""}</span>{icon(n)}</a>' for n, u in UNITS.items())
    daily = ''.join(f'<a class="btn" href="{GOOGLE}{d["google_page"]}" target="_blank" rel="noopener" translate="no">{e(d["title"])}</a>' for d in SITE['every_day'])
    page('index.html', NAME, f'''<div class="frame welcome"><section {color(NOW)}><h1>Mr.&nbsp;Brantley's Science Classroom</h1><p>8th grade Earth Science</p><a class="btn big" href="labs/index.html">Go to the labs</a></section>
<div class="view" {color(NOW)}><img src="assets/pics/hero.jpg" alt="A tall, striped rock cliff in a green field."></div>
<section><h2>Every day</h2><p>Start class and finish class here.</p>{daily}</section><section><h2>Resources</h2><p>Word wall, notes and worksheets.</p><a class="btn" href="resources.html">Go to Resources</a></section><section><h2>Team Scores</h2><p>See which team is leading.</p><a class="btn" href="scores.html">See the scores</a></section></div>
<h2 class="big">What we will learn this year</h2><div class="frame year">{rows}</div>''', 'Home')


def labs_map():
    rooms = ''.join(f'<a class="room" href="../{u["folder"]}/index.html" {color(n)}><span class="head"><b>{n}</b>{icon(n, "../")}</span><span><strong>{e(u["name"])}</strong><span>{count(n)}</span></span></a>' for n, u in UNITS.items() if n != NOW)
    u = UNITS[NOW]
    now = f'<section class="now" {color(NOW)}><div class="title"><b>{NOW}</b><h2>{e(u["name"])}</h2>{PIN}</div><div class="cards two">{"".join(card(a, "../", True) for a in acts(NOW)[-4:])}</div><a class="btn" href="../{u["folder"]}/index.html">See everything in Unit {NOW}</a></section>'
    page('labs/index.html', 'Labs', f'<h1>Walk into a room</h1><p class="lead">Each room is a unit. Pick a room, then pick a lab.</p><div class="split"><div class="frame plan">{now}{rooms}</div>{tabs(NOW, "../")}</div>', 'Labs')


def papers(n, up):
    out = ''
    for a in acts(n):
        if 'worksheet' in a:
            f = f'{up}worksheets/{a["worksheet"]}'
            out += f'<div class="paper"><strong>{e(a["title"])}</strong><a href="{f}_Gen_Ed.pdf" target="_blank" rel="noopener">Worksheet</a><a href="{f}_ML.pdf" target="_blank" rel="noopener">Worksheet with word help</a></div>'
    return out


def rooms():
    for n, u in UNITS.items():
        body = ''
        for s in SECTIONS:
            found = acts(n, s)
            if found:
                body += f'<section><h2>{s}</h2><div class="cards">{"".join(card(a, "../") for a in found)}</div></section>'
        paper = papers(n, '../')
        if body:
            body += f'<section class="sheet"><h2>Notes and worksheets</h2>{paper}<p><a href="../resources.html#unit-{n}">{"See the word wall for this unit" if n in WORDS else "Go to Resources"}</a></p></section>'
        else:
            body = f'<section class="later"><h2>This room opens later this year.</h2><p>Labs show up here when the unit starts.</p><a class="btn light" href="../{UNITS[NOW]["folder"]}/index.html">Go to Unit {NOW}</a></section>'
        page(f'{u["folder"]}/index.html', f'Unit {n}: {u["name"]}', f'<div class="split"><div class="unit" {color(n)}><div class="title"><b>{n}</b><div><h1>{e(u["name"])}</h1><p>{e(u["learn"])}</p>{PIN if n == NOW else ""}</div>{icon(n, "../")}</div>{body}</div>{tabs(n, "../")}</div>', 'Labs')


ICON = 'content:"";display:inline-block;width:24px;height:24px;flex:none;background:currentColor;-webkit-mask:var(--i) center/24px no-repeat;mask:var(--i) center/24px no-repeat'
SHORT = {  # the shared parts a look file can ask for in one line, such as "@band header;"
    'band': '{0}{{position:relative;overflow:visible;border-bottom:0;padding-bottom:29px}}{0}::after{{content:"";position:absolute;left:50%;right:auto;top:auto;bottom:0;width:100vw;height:21px;margin:0 0 0 -50vw;background:var(--band)}}',
    'step': '{0}{{display:flex;gap:6px;align-items:center;padding:4px 10px;border:0;border-radius:3px;background:none;color:#111;font-size:15px;font-weight:400;opacity:1}}{0}::before{{' + ICON + '}}',
    'now': '{0}{{background:#111;color:#fff;font-weight:700}}{0} .l2{{color:inherit}}',
    'speak': '{0}{{width:44px;height:44px;min-width:44px;min-height:44px;padding:0;border:2px solid #111;border-radius:3px;background:#fff;color:#111;display:inline-grid;place-items:center;font-size:0;--i:var(--icon-speaker)}}{0}::before{{' + ICON + '}}',
    'mark': '{0}::before{{' + ICON.replace('24px', '20px') + ';margin-inline-end:5px;vertical-align:-4px}}',
}


def look_css(name):
    t = (HERE / f'look/{name}.css').read_text(encoding='utf-8')

    def part(m):
        return ''.join(SHORT[m[1]].format(s.strip()) for s in m[2].split(',')) + '\n'
    return re.sub(r'^@(' + '|'.join(SHORT) + r') ([^;]+);\n', part, t, flags=re.M)


def readable(rule):
    """No words smaller than 14px. Sizes that depend on the words around them get 14px as a floor."""
    def size(m):
        n, unit = float(m[2]), m[3]
        small = 0 < n < {'px': 14, 'rem': .875, 'em': 1}[unit]
        return m[0] if not small else m[1] + (f'max(14px,{m[2]}em)' if unit == 'em' else '14px')
    rule = re.sub(r'max\((?:\d|1[0-3])(?:\.\d+)?px,', 'max(14px,', rule)
    return re.sub(r'(\bfont(?:-size)?:\s*(?:(?:normal|bold|italic|\d{3})\s+)*)(\d*\.?\d+)(px|rem|em)\b', size, rule)


def strata(t, a):
    """Puts the shared look (site/look) on a lab. Only styles are added, so its rules, words and steps stay the same."""
    icons = json.loads((HERE / 'look/icons.json').read_text(encoding='utf-8'))
    names = ''.join(f'--icon-{k}:url("data:image/svg+xml,' + quote(f"<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='#000' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'>{v}</svg>", safe=" ='/:") + '");' for k, v in icons.items())
    css = ("@font-face{font-family:'Atkinson Hyperlegible Next';src:url(../../assets/atkinson-hyperlegible-next.woff2);font-weight:200 800;font-display:swap}\n:root{" + names + '}\n'
           + ''.join(look_css(f) for f in ['strata'] + a['look']))
    # Pages that a lab keeps inside itself as text get the same look.
    t = re.sub(r'\b((?:FRONTS|TRACKER)_HTML\s*=\s*)("(?:[^"\\]|\\.)*")', lambda m: m[1] + json.dumps(strata(json.loads(m[2]), {'look': ['kit', a['address'] + '-inside']}), ensure_ascii=False).replace('</', '<\\/'), t)
    # One light look for everyone, so a lab's own dark version never turns on.
    t = re.sub(r'\(prefers-color-scheme:\s*dark\)', '(width < 0px)', t)
    t = re.sub(r'\[data-theme=(["\']?)dark\1\]', '[data-theme="off"]', t)
    # Flat and square: no shadows, pills, round panels or all-capital labels in the lab's own styles. Circles (50%) stay.
    def flat(m):
        s = re.sub(r'border-radius:\s*(\d+)px(?=\s*[;}!])', lambda r: 'border-radius:' + ('0' if 11 < int(r[1]) < 26 else '3px'), m[0])
        s = re.sub(r'box-shadow:(?!\s*inset)[^;}]*', 'box-shadow:none', s)
        s = re.sub(r'body\.dark\b', 'body.off', s)
        s = re.sub(r'text-transform:\s*uppercase', 'text-transform:none', s)
        paper = []  # printed sheets keep their own sizes
        for p in re.finditer(r'@media print\s*\{', s):
            i, depth = p.end(), 1
            while depth and i < len(s):
                depth += {'{': 1, '}': -1}.get(s[i], 0)
                i += 1
            paper.append((p.start(), i))
        return re.sub(r'([^{}]*)\{([^{}]*)\}', lambda r: r[0] if any(x <= r.start(2) < y for x, y in paper) or re.search(r'\bfill:', r[2]) or re.search(r'\b(svg|text|tspan)\b', r[1]) else r[1] + '{' + readable(r[2]) + '}', s)
    scripts = [m.span() for m in re.finditer(r'<script\b[\s\S]*?</script>', t, re.I)]
    t = re.sub(r'<style\b[\s\S]*?</style>', lambda m: m[0] if any(x < m.start() < y for x, y in scripts) else flat(m), t, flags=re.I)
    # Last, so it wins: after the final <style> that is part of the page, not one written inside a script.
    scripts = [m.span() for m in re.finditer(r'<script\b[\s\S]*?</script>', t, re.I)]
    i = max(m.end() for m in re.finditer(r'</style>', t, re.I) if not any(x < m.start() < y for x, y in scripts))
    return t[:i] + f'<style media="screen">/* added by site/build.py: the shared look. Printed pages keep the lab\'s own print styles. */\n{css}</style>\n' + t[i:]


def lab_page(a, src, title, back, back_text):
    """The lab is the page itself, never inside a frame, because Chrome cannot translate a frame."""
    t = src.read_text(encoding='utf-8')
    if a.get('look'):
        t = strata(t, a)
    if not re.match(r'\s*<!doctype', t, re.I):
        t = '<!DOCTYPE html>\n' + t
    if not re.search(r'<html', t, re.I):
        t = re.sub(r'(<!doctype[^>]*>)', r'\1\n<html lang="en">', t, count=1, flags=re.I)
    elif not re.search(r'<html[^>]*\slang=', t, re.I):
        t = re.sub(r'<html', '<html lang="en"', t, count=1, flags=re.I)
    if 'charset' not in t[:3000].lower():
        t = re.sub(r'(<html[^>]*>)', r'\1<meta charset="utf-8">', t, count=1, flags=re.I)
    bar = f'''<script>/* added by site/build.py: the way back to the unit room */
(function(){{var d=document,a=d.createElement('a');a.href={json.dumps(back)};a.textContent={json.dumps(back_text)};a.id='site-back';
a.style.cssText='display:block;box-sizing:border-box;margin:0;background:#111;color:#fff;font:600 17px/1.3 "Atkinson Hyperlegible Next",Verdana,sans-serif;padding:4px 18px;text-decoration:underline;position:static;text-align:left';
d.documentElement.insertBefore(a,d.body);var s=d.createElement('style');s.textContent='@media print{{#site-back{{display:none!important}}}}';d.head.appendChild(s)}})();</script>'''
    if a.get('read_aloud'):
        bar += '<script>' + (SRC / 'shared/read-aloud.js').read_text(encoding='utf-8') + '</script>'
    i = t.lower().rfind('</body>')
    return t[:i] + bar + t[i:] if i > 0 else t + bar


def go_page(title, link):
    return f'''<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title}</title><meta http-equiv="refresh" content="0;url={link}"><link rel="stylesheet" href="../../assets/{LOOK}"></head><body>
<main><h1>{title}</h1><p><a class="btn" href="{link}">Open {title}</a></p></main></body></html>
'''


def labs():
    for a in ACTS:
        out, t, u = DOCS / 'labs' / a['address'], e(a['title']), UNITS[a['unit']]
        out.mkdir(parents=True)
        if 'file' not in a:
            (out / 'index.html').write_text(go_page(t, a.get('link') or GOOGLE + a['google_page']), encoding='utf-8')
            continue
        (out / 'index.html').write_text(lab_page(a, SRC / a['file'], a['title'], f'../../{u["folder"]}/index.html', f'Back to Unit {a["unit"]}'), encoding='utf-8')
        (out / 'lab.html').write_text(go_page(t, './'), encoding='utf-8')  # an older address
        for f in a.get('extra_files', []):
            shutil.copy(SRC / f, out)
        if 'worksheet' in a:
            (DOCS / 'worksheets').mkdir(exist_ok=True)
            for v in ('Gen_Ed', 'ML'):
                shutil.copyfile(SRC / f'unit-{a["unit"]}/worksheets/{a["worksheet"]}_{v}.pdf', DOCS / f'worksheets/{a["worksheet"]}_{v}.pdf')


def read_words():
    """The word wall comes from each unit's flashcard set, so words are only typed once."""
    words = {int(n): [dict(w, picture=f'assets/pics/{w["picture"]}.jpg') for w in ws] for n, ws in SITE['words'].items()}
    folder = DOCS / 'assets' / 'words'
    folder.mkdir(parents=True, exist_ok=True)
    for n, f in SITE['word_sets'].items():
        t = (SRC / f).read_text(encoding='utf-8')
        cards, _ = json.JSONDecoder().raw_decode(t, t.index('"cards":[') + 8)
        for c in cards:
            name = f'{n}-' + re.sub('[^a-z0-9]+', '-', c['term'].lower()).strip('-')
            # Hold the picture still: motion paths jump to their end, every other animation is removed.
            svg = re.sub(r'(<animateMotion\b[^>]*?)\s(?:dur|begin)="[^"]*"', r'\1', c['svg'])
            svg = re.sub(r'<animateMotion\b([^>]*?)\s(?:dur|begin)="[^"]*"', r'<animateMotion\1', svg)
            svg = svg.replace('repeatCount="indefinite"', 'fill="freeze"').replace('<animateMotion', '<animateMotion dur="0.01s"')
            svg = re.sub(r'<animate(Transform|Color)?\b(?!Motion)[^>]*?(/>|>[\s\S]*?</animate\1>)', '', svg)
            (folder / f'{name}.svg').write_text(svg if 'xmlns=' in svg[:300] else svg.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"', 1), encoding='utf-8')
            words.setdefault(int(n), []).append({'word': c['term'][0].upper() + c['term'][1:], 'means': c['plain'], 'picture': f'assets/words/{name}.svg', **{l: c['t'][l]['term'] for l in c['t']}})
    for ws in words.values():
        for w in ws:
            w.update(SITE.get('word_fixes', {}).get(w['word'], {}))
    return words


def resources():
    lang = ''.join(f'<button type="button" lang="{c}" translate="no" data-lang="{c}" aria-pressed="{"true" if c == "en" else "false"}">{t}</button>' for c, t in LANGS)
    out = ''
    for n, u in UNITS.items():
        cards = ''.join(f'<li><img src="{w["picture"]}" alt="" loading="lazy"{" class=fit" if w["picture"].endswith("svg") else ""}><div><strong translate="no" lang="en">{e(w["word"])}</strong>' + ''.join(f'<i lang="{c}" translate="no"{" dir=rtl" if c == "ar" else ""}>{e(w[c])}</i>' for c, _ in LANGS[1:] if w.get(c)) + f'<span>{e(w["means"])}</span></div></li>' for w in WORDS.get(n, []))
        paper = papers(n, '')
        out += f'<section id="unit-{n}" data-room="{n}"{"" if n == NOW else " hidden"}><div class="bar" {color(n)}><b>{n}</b><h2>{e(u["name"])}</h2>{icon(n)}</div><div class="in"><h3>Word wall</h3>{f"<ul class=words>{cards}</ul>" if cards else "<p>Words show up here when this unit has a flashcard set.</p>"}<h3>Notes and worksheets</h3>{paper or "<p>Nothing here yet.</p>"}</div></section>'
    page('resources.html', 'Resources', f'<h1>Resources</h1><p class="lead">Pick a unit. Find its words, notes and worksheets.</p><div class="langs" role="group" aria-label="Show words in">{lang}</div><div class="split"><div class="shelf" id="shelf" data-lang="en">{out}</div>{tabs(NOW, "", True)}</div>', 'Resources', '''
<script>
(function(){
  var shelf=document.getElementById('shelf');
  function unit(n){if(!document.getElementById('unit-'+n))return;
    document.querySelectorAll('[data-room]').forEach(function(s){s.hidden=s.dataset.room!==n});
    document.querySelectorAll('[data-unit]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.unit===n)})}
  function lang(l){shelf.dataset.lang=l;document.querySelectorAll('[data-lang][type]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.lang===l)});try{localStorage.setItem('words-lang',l)}catch(e){}}
  document.querySelectorAll('[data-unit]').forEach(function(b){b.onclick=function(){unit(b.dataset.unit);history.replaceState(null,'','#unit-'+b.dataset.unit)}});
  document.querySelectorAll('[data-lang][type]').forEach(function(b){b.onclick=function(){lang(b.dataset.lang)}});
  var h=/unit-(\\d+)/.exec(location.hash);if(h){unit(h[1]);scrollTo(0,0)}
  try{var l=localStorage.getItem('words-lang');if(document.querySelector('[data-lang="'+l+'"][type]'))lang(l)}catch(e){}
})();
</script>''')


def scores():
    js = (HERE / 'scores.js').read_text(encoding='utf-8').replace('SHEET_LINK', SITE['scores_csv'])
    page('scores.html', 'Team Scores', '<h1>Team Scores</h1><p class="lead" id="when" role="status">Loading the scores.</p><div class="langs" id="range" role="group" aria-label="Days"></div><div class="langs" id="hours" role="group" aria-label="Class hour"></div><ol class="frame scores" id="board"></ol>', 'Team Scores', f'\n<script>\n{js}</script>')


def teachers():
    rows = ''
    for n in [NOW] + [n for n in UNITS if n != NOW]:
        found = acts(n)
        if not found:
            continue
        rows += f'<tr><th colspan="4" {color(n)}>Unit {n}: {e(UNITS[n]["name"])}</th></tr>'
        for a in found:
            t, w = e(a['title']), a.get('worksheet')
            work = (f'<a href="worksheets/{w}_Gen_Ed.pdf" target="_blank" rel="noopener">Paper sheet</a>, <a href="worksheets/{w}_ML.pdf" target="_blank" rel="noopener">ML sheet</a>' if w else e(a['work']))
            ml = ''.join(f'<br><a href="labs/{m["address"]}/">ML version</a>' for m in ACTS if m.get('ml_of') == a['address'])
            rows += f'<tr><td><a href="labs/{a["address"]}/"><strong>{t}</strong></a>{ml}</td><td>{e(a["students_learn"])}</td><td>{work}</td><td><button type="button" class="btn" data-link="{URL}labs/{a["address"]}/" aria-label="Copy link to {t}">Copy link</button></td></tr>'
    tools = ''.join(f'<p><a href="{GOOGLE}{f["google_page"]}" target="_blank" rel="noopener"><strong>{e(f["title"])}</strong></a>: {e(f["about"])}</p>' for f in SITE['teacher_files'])
    page('teachers.html', 'For teachers', f'''<h1>Run a lab in three steps</h1><div class="frame steps"><div><b>1</b><div><h2>Copy the link</h2><p>Find the activity below. Paste its link into Google Classroom.</p></div></div><div><b>2</b><div><h2>Print the sheet</h2><p>If there is a paper sheet, print one for each student.</p></div></div><div><b>3</b><div><h2>Collect the work</h2><p>The Student work column says what students turn in.</p></div></div></div>
<h2>Help for multilingual students</h2><p>Students can use Google Translate in Chrome on this site and in its labs: right-click the page and choose Translate. Words inside pictures and diagrams stay in English. If a lab has its own language menu, try that first.</p>
<h2>Teacher tools</h2>{tools}
<h2>Every activity</h2><p id="said" role="status"></p><div class="scroll"><table><thead><tr><th>Activity</th><th>Students learn to</th><th>Student work</th><th>Share</th></tr></thead><tbody>{rows}</tbody></table></div>
<h2>If something goes wrong</h2><p><strong>One student is stuck:</strong> reload the page.</p><p><strong>It asks students to sign in:</strong> they need their school Google account for that activity.</p><p><strong>The whole class sees a blocked page:</strong> the school filter may be stopping it. Show the lab from your computer.</p><p><strong>You need an answer key:</strong> ask Mr. Brantley. Students can see this site, so keys are not posted here.</p>''', 'For teachers', '''
<script>
document.querySelectorAll('[data-link]').forEach(b=>b.onclick=async()=>{
  const link=b.dataset.link;let ok=false;
  try{await navigator.clipboard.writeText(link);ok=true}catch(err){
    const t=document.createElement('textarea');t.value=link;document.body.append(t);t.select();try{ok=document.execCommand('copy')}catch(e2){}t.remove();b.focus()}
  if(ok){b.textContent='Copied';document.getElementById('said').textContent='Link copied. Paste it into Google Classroom.';setTimeout(()=>b.textContent='Copy link',3000)}
  else{const i=document.createElement('input');i.value=link;i.readOnly=true;i.setAttribute('aria-label','Lab link');b.replaceWith(i);i.select()}
});
</script>''')


check()
clean()
WORDS = read_words()
home(); labs(); labs_map(); rooms(); resources(); scores(); teachers()
print('Built', len(ACTS), 'activities in', len(UNITS), 'units')
