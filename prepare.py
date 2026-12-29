from pathlib import Path
import json
p=Path('public/index.html')
s=p.read_text(encoding='utf8').replace('href="/style.css"','href="style.css"').replace('src="/app.js"','src="app.js"')
p.write_text(s,encoding='utf8')
p=Path('public/app.js')
p.write_text(p.read_text(encoding='utf8').replace("fetch('/models.json')","fetch('models.json')"),encoding='utf8')
p=Path('public/models.json')
d=json.loads(p.read_text(encoding='utf8'))
for m in d:
 m['source']=m['source'].replace('/street/cb750-hornet/','/street/hornet/').replace('/scooter/pcx125/','/scooter/pcx-125/')
p.write_text(json.dumps(d,ensure_ascii=False,indent=2),encoding='utf8')
