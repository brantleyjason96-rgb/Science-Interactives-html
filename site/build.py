# Checks labs.json against the site rules, then builds the website in ../docs.
# GitHub Pages publishes ../docs. Run: python3 site/build.py
import html, json, pathlib, re, shutil, sys

HERE = pathlib.Path(__file__).parent
ROOT = HERE.parent
SRC = ROOT / 'website-builder-html'
DOCS = ROOT / 'docs'
URL = 'https://brantleyjason96-rgb.github.io/Science-Interactives-html/'
GOOGLE = 'https://sites.google.com/ccscards.org/mrbrantleysscienceclassroom/'
KINDS = {'Lab': 'Labs', 'Game': 'Games', 'Project': 'Projects', 'Review': 'Review'}  # page order
SITE = json.loads((HERE / 'labs.json').read_text(encoding='utf-8'))
UNITS = {u['number']: u for u in SITE['units']}
ACTS = SITE['activities']
e = html.escape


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
        rule(('file' in a) != ('google_page' in a), 'needs a "file" or a "google_page", not both')
        rule('work' in a or 'worksheet' in a, 'say how students turn it in ("work" or "worksheet")')
        rule((HERE / 'assets' / f'{picture(a)}.png').exists(), f'picture {picture(a)}.png is not in site/assets')
        for f in ([a['file']] if 'file' in a else []) + a.get('extra_files', []):
            rule((SRC / f).exists(), f'cannot find {f}')
        for v in ('Gen_Ed', 'ML') if 'worksheet' in a else ():
            rule((SRC / f'unit-5/worksheets/{a["worksheet"]}_{v}.pdf').exists(), f'cannot find the {v} worksheet')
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
    nav = ''.join(f'<a href="{up}{h}"{" aria-current=page" if k == here else ""}>{t}</a>' for k, h, t in
                  [('home', 'index.html', 'Home'), ('teachers', 'teachers.html', 'For teachers')])
    out = DOCS / path
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(f'''<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{e(title)}</title><link rel="stylesheet" href="{up}assets/site.css"></head><body>
<header class="site"><a class="brand" href="{up}index.html">Mr. Brantley's Science Classroom</a><nav aria-label="Main">{nav}</nav></header>
<main>{body}</main>{js}</body></html>
''', encoding='utf-8')


def clean():
    # Only removes what this script makes.
    for d in ['labs', 'assets', 'worksheets'] + [u['folder'] for u in UNITS.values()]:
        shutil.rmtree(DOCS / d, ignore_errors=True)
    DOCS.mkdir(exist_ok=True)
    (DOCS / '.nojekyll').write_text('')
    shutil.copytree(HERE / 'assets', DOCS / 'assets')


def filled():
    """Units with at least one activity. Empty units stay hidden, so no button leads nowhere."""
    return [u for n, u in UNITS.items() if any(a['unit'] == n for a in ACTS)]


def home():
    cur = UNITS[SITE['current_unit']]
    tiles = ''.join(f'<a class="tile" href="{u["folder"]}/index.html"><img src="assets/{u["picture"]}.png" alt=""><span>Unit {u["number"]}</span><strong>{e(u["name"])}</strong></a>' for u in filled())
    page('index.html', "Mr. Brantley's Science Classroom", f'''
<section class="hero"><div><h1>Find your lab</h1><p>We are in Unit {cur["number"]}: {e(cur["name"])}.</p><a class="btn big" href="{cur["folder"]}/index.html">Go to Unit {cur["number"]}</a></div></section>
<section class="wrap"><h2>Or pick a unit</h2><div class="tiles">{tiles}</div></section>''', 'home')


def units():
    for u in filled():
        n, body = u['number'], ''
        for kind, plural in KINDS.items():
            acts = [a for a in ACTS if a['unit'] == n and a['kind'] == kind]
            cards = ''
            for a in acts:
                out = 'google_page' in a
                note = '<small>Opens in a new tab. Use your school account.</small>' if out else ''
                cards += f'<article><img src="../assets/{picture(a)}.png" alt=""><h3>{e(a["title"])}</h3><p>{e(a["students_do"])}</p><a class="btn" href="../labs/{a["address"]}/index.html"{" target=_blank rel=noopener" if out else ""} aria-label="Open {e(a["title"])}">Open</a>{note}</article>'
            if acts:
                body += f'<h2>{plural}</h2><div class="cards">{cards}</div>'
        page(f'{u["folder"]}/index.html', f'Unit {n}: {u["name"]}', f'<section class="band"><div><h1>Unit {n}: {e(u["name"])}</h1><p>Pick the one your teacher tells you.</p></div></section><section class="wrap">{body}</section>')


def labs():
    for a in ACTS:
        out, t, u = DOCS / 'labs' / a['address'], e(a['title']), UNITS[a['unit']]
        out.mkdir(parents=True)
        if 'google_page' in a:  # still on the Google Site: this address passes students along to it
            link = GOOGLE + a['google_page']
            (out / 'index.html').write_text(f'''<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{t}</title><meta http-equiv="refresh" content="0;url={link}"><link rel="stylesheet" href="../../assets/site.css"></head><body>
<main class="wrap"><h1>{t}</h1><p><a class="btn" href="{link}">Open {t}</a></p></main></body></html>
''', encoding='utf-8')
            continue
        shutil.copyfile(SRC / a['file'], out / 'lab.html')
        for f in a.get('extra_files', []):
            shutil.copy(SRC / f, out)
        (out / 'index.html').write_text(f'''<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{t}</title><link rel="stylesheet" href="../../assets/site.css"></head><body class="lab">
<header class="labbar"><a href="../../{u["folder"]}/index.html">Back to Unit {a["unit"]}</a><h1>{t}</h1><a href="lab.html" target="_blank" rel="noopener">Full screen</a></header>
<iframe src="lab.html" title="{t}" allow="fullscreen; autoplay; clipboard-write"></iframe></body></html>
''', encoding='utf-8')
        if 'worksheet' in a:
            (DOCS / 'worksheets').mkdir(exist_ok=True)
            for v in ('Gen_Ed', 'ML'):
                shutil.copyfile(SRC / f'unit-5/worksheets/{a["worksheet"]}_{v}.pdf', DOCS / f'worksheets/{a["worksheet"]}_{v}.pdf')


def teachers():
    out, cur = '', SITE['current_unit']
    for u in sorted(filled(), key=lambda u: (u['number'] != cur, u['number'])):
        rows = ''
        for a in [a for k in KINDS for a in ACTS if a['kind'] == k and a['unit'] == u['number']]:
            t, w = e(a['title']), a.get('worksheet')
            work = (f'<a href="worksheets/{w}_Gen_Ed.pdf" target="_blank" rel="noopener">Paper sheet</a><br><a href="worksheets/{w}_ML.pdf" target="_blank" rel="noopener">ML sheet</a> (draft translations)'
                    if w else e(a['work']))
            rows += f'<tr><td><a href="labs/{a["address"]}/index.html"{" target=_blank rel=noopener" if "google_page" in a else ""}>{t}</a></td><td>{e(a["students_learn"])}</td><td>{work}</td><td><button type="button" data-link="{URL}labs/{a["address"]}/" aria-label="Copy link to {t}">Copy link</button></td></tr>'
        out += f'<h2>Unit {u["number"]}: {e(u["name"])}</h2><div class="scroll"><table><thead><tr><th>Activity</th><th>Students learn to</th><th>Student work</th><th>Share</th></tr></thead><tbody>{rows}</tbody></table></div>'
    tools = ''.join(f'<li><a href="{GOOGLE}{p["google_page"]}" target="_blank" rel="noopener">{e(p["title"])}</a></li>' for p in SITE['teacher_pages'])
    page('teachers.html', 'For teachers', f'''
<section class="band"><div><h1>Run a lab in three steps</h1><p>Students open one link. There is nothing to install.</p></div></section>
<section class="wrap narrow"><ol class="steps"><li><h2>Copy the link</h2><p>Find the activity below. Press Copy link and paste it into Google Classroom.</p></li><li><h2>Print the sheet</h2><p>If there is a paper sheet, print one for each student, on both sides.</p></li><li><h2>Collect the work</h2><p>The Student work column says what students turn in.</p></li></ol>
<p id="said" role="status"></p>{out}
<h2>Teacher tools</h2><ul>{tools}</ul>
<h2>If something goes wrong</h2><p><strong>One student is stuck:</strong> reload the page.</p><p><strong>It asks students to sign in:</strong> they need their school Google account for that activity.</p><p><strong>The whole class sees a blocked page:</strong> the school filter may be stopping it. Show the lab from your computer and work through it together.</p><p><strong>You need an answer key:</strong> ask Mr. Brantley. Keys are not posted here because students can see this site.</p></section>''', 'teachers', '''
<script>
document.querySelectorAll('[data-link]').forEach(b=>b.onclick=async()=>{
  const link=b.dataset.link;let ok=false;
  try{await navigator.clipboard.writeText(link);ok=true}catch(err){
    const t=document.createElement('textarea');t.value=link;document.body.append(t);t.select();try{ok=document.execCommand('copy')}catch(e2){}t.remove();b.focus()}
  if(ok){b.textContent='Copied';document.getElementById('said').textContent='Link copied. Paste it into Google Classroom.';setTimeout(()=>b.textContent='Copy link',3000)}
  else{const i=document.createElement('input');i.value=link;i.readOnly=true;i.setAttribute('aria-label','Lab link');b.replaceWith(i);i.select()}
});
</script>''')


check(); clean(); home(); units(); labs(); teachers()
print('Built', len(ACTS), 'activities in', len(filled()), 'units')
