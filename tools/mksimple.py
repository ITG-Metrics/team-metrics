"""Builds simple.js (the Simple branch of the course) from tools/simple/. Run it after any change there, then bump simple.js?v= in both training pages.
draw.js = pictures, s*.js = lessons by section (every text is [English, Spanish]; id = the lesson it stands in for), app.js = the screens and the Simple/Normal switch, simple.css = look (inside a shadow root)."""
import glob,json,os
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
r=lambda f:open('tools/simple/'+f).read()
import re
from PIL import Image
# pictures: P('name') / F('name') / shots ['name',...]. One that isn't in training-img/simple yet is made from training-img/xm/p/<name>.jpg or training-img/<name>.jpg, 520 wide
SRC=''.join(open(f).read() for f in sorted(glob.glob('tools/simple/s*.js')))
for n in sorted(set(re.findall(r"\b(?:[PF]|hl)\('([\w-]+)'",SRC))|{x for g in re.findall(r"\b[PF]\(\[([^\]]+)\]",SRC) for x in re.findall(r"'([\w-]+)'",g)}|set(re.findall(r"\['([\w-]+)',(?:\[\d|null)",SRC))):
    o='training-img/simple/'+n+'.jpg'
    if os.path.exists(o): continue
    q=[x for x in ('training-img/xm/p/'+n+'.jpg','training-img/xm/r/'+n+'.jpg','training-img/'+n+'.jpg','training-img/'+n+'.png','training-img/'+n+'.webp') if os.path.exists(x)]
    if not q: raise SystemExit('no picture: '+n)
    m=Image.open(q[0]).convert('RGB'); w=min(520,m.width); m.resize((w,round(m.height*w/m.width))).save(o,quality=84); print('made',o)
SH={os.path.basename(f)[:-4]:list(Image.open(f).size) for f in sorted(glob.glob('training-img/simple/*.jpg'))}
out='/* Built by tools/mksimple.py from tools/simple/. Do not edit here. */\n(function(){\nif(!window.RFV2||!RFV2.groups||!document.body.attachShadow)return;\n'+r('draw.js')+'const LESSONS=[],SH='+json.dumps(SH)+';\n'+''.join(open(f).read() for f in sorted(glob.glob('tools/simple/s*.js')))+'const CSS_TEXT='+json.dumps(r('simple.css'),ensure_ascii=False)+';\n'+r('app.js')+'})();\n'
open('simple.js','w').write(out); print('simple.js',len(out))
