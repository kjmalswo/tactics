"""Bundle the browser game and its art into a self-contained HTML file."""
import base64
import gzip
import json
import sys
from pathlib import Path

root = Path(__file__).resolve().parents[1]
html = (root / 'index.html').read_text(encoding='utf-8')
style = (root / 'style.css').read_text(encoding='utf-8')
html = html.replace('<link rel="stylesheet" href="style.css">', f'<style>{style}</style>')
for filename in ['game-db.js', 'engine.js', 'models.js', 'arena.js', 'ui.js']:
    source = (root / filename).read_text(encoding='utf-8')
    if filename == 'models.js':
        models = {p.stem: base64.b64encode(gzip.compress(p.read_bytes(),compresslevel=5,mtime=0)).decode()
                  for p in (root / 'models').glob('*.glb')}
        source = 'window.EmbeddedGLB=' + json.dumps(models) + ';' + source
    if filename == 'arena.js':
        images = {p.stem: 'data:image/png;base64,' + base64.b64encode(p.read_bytes()).decode()
                  for p in (root / 'art').glob('*.png')}
        source = source.replace("'art/'+id+'.png'", '(' + json.dumps(images) + ')[id]')
    html = html.replace(f'<script src="{filename}"></script>', f'<script>{source}</script>')
Path(sys.argv[1]).write_text(html, encoding='utf-8')
