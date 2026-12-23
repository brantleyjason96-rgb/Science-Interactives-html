# Joins the page, river model, rules, words, picture and steps into one file: ../rain-to-river-delta-source.html
import pathlib
d=pathlib.Path(__file__).parent
h=(d/'page.html').read_text(encoding='utf-8')
for n in ['engine','rules','text','picture','activity']:h=h.replace(f'__{n.upper()}__',(d/f'{n}.js').read_text(encoding='utf-8'))
(d.parent/'rain-to-river-delta-source.html').write_text(h,encoding='utf-8');print(len(h)//1024,'KB')
