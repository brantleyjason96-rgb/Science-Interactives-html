# Joins page.html, scenes.js and the textures into one file: ../break-move-or-drop-source.html
import base64,json,pathlib
d=pathlib.Path(__file__).parent
tex={p.stem:'data:image/jpeg;base64,'+base64.b64encode(p.read_bytes()).decode() for p in sorted((d/'textures').glob('*.jpg'))}
h=(d/'page.html').read_text().replace('__TEX__',json.dumps(tex)).replace('__SCENES__',(d/'scenes.js').read_text())
(d.parent/'break-move-or-drop-source.html').write_text(h);print(len(h)//1024,'KB')
