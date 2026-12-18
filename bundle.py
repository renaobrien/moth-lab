"""Build moth-lab.html: the whole course in one file people can download and open offline.
Run: python3 bundle.py"""
from pathlib import Path
import base64
root=Path(__file__).resolve().parent
html=(root/'index.html').read_text()
for f,mime in [('moth.svg','image/svg+xml'),('wings.png','image/png')]:
    html=html.replace('="'+f+'"','="data:'+mime+';base64,'+base64.b64encode((root/f).read_bytes()).decode()+'"')
html=html.replace('<link rel="stylesheet" href="lab.css">','<style>'+(root/'lab.css').read_text()+'</style>')
for f in ['engine.js','lessons.js','quantum.js','app.js']:
    html=html.replace('<script src="'+f+'"></script>','<script>\n'+(root/f).read_text()+'\n</script>')
(root/'moth-lab.html').write_text(html)
print('wrote moth-lab.html',len(html)//1024,'KB')
