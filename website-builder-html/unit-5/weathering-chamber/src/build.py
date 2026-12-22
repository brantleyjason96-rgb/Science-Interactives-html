# Joins the page, rules, drawings and textures into one file: ../weathering-chamber-source.html
import base64,json,pathlib
d=pathlib.Path(__file__).parent
tex={p.stem:'data:image/jpeg;base64,'+base64.b64encode(p.read_bytes()).decode() for p in sorted((d/'textures').glob('*.jpg'))}
h=(d/'page.html').read_text()
for k,v in {'__TEX__':json.dumps(tex),'__RULES__':(d/'rules.js').read_text(),'__ENGINE__':(d/'engine.js').read_text(),'__CHAMBER__':(d/'chamber.js').read_text()}.items():h=h.replace(k,v)
(d.parent/'weathering-chamber-source.html').write_text(h);print(len(h)//1024,'KB')
