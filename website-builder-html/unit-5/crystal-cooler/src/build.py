# Joins the page, rules, words, support kit, picture and steps into one file: ../crystal-cooler-source.html
# A language stays hidden from students until its code is in REVIEWED in text.js, after a fluent speaker checks it.
import pathlib
d=pathlib.Path(__file__).parent
h=(d/'page.html').read_text(encoding='utf-8')
for n in ['rules','text','kit','picture','activity']:h=h.replace(f'__{n.upper()}__',(d/f'{n}.js').read_text(encoding='utf-8'))
(d.parent/'crystal-cooler-source.html').write_text(h,encoding='utf-8');print(len(h)//1024,'KB')
