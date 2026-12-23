# Joins the page, rules, words, picture and steps into one file: ../ice-over-michigan-source.html
# A language stays hidden from students until its code is in REVIEWED in text.js, after a fluent speaker checks it.
import pathlib
d=pathlib.Path(__file__).parent
h=(d/'page.html').read_text(encoding='utf-8')
for n in ['rules','text','picture','data','activity']:h=h.replace(f'__{n.upper()}__',(d/f'{n}.js').read_text(encoding='utf-8'))
(d.parent/'ice-over-michigan-source.html').write_text(h,encoding='utf-8');print(len(h)//1024,'KB')
