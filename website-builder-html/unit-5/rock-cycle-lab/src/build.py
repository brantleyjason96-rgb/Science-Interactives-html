# Joins the page, rules, drawings, textures and sample photos into one file: ../rock-cycle-lab-source.html
import base64,json,pathlib
d=pathlib.Path(__file__).parent
jpg=lambda f:{p.stem:'data:image/jpeg;base64,'+base64.b64encode(p.read_bytes()).decode() for p in sorted((d/f).glob('*.jpg'))}
h=(d/'page.html').read_text();photos=jpg('photos')
for k,v in {'__TEX__':json.dumps(jpg('textures')),'__PHOTOS__':json.dumps(photos),'__RULES__':(d/'rules.js').read_text(),'__ENGINE__':(d/'engine.js').read_text(),'__CRUST__':(d/'crust.js').read_text()}.items():h=h.replace(k,v)
(d.parent/'rock-cycle-lab-source.html').write_text(h);print(len(h)//1024,'KB; photos:',', '.join(photos) or 'none yet (drawings shown)')
