"""Builds simple.js (the Simple branch of the course) from tools/simple/. Run it after any change there, then bump simple.js?v= in both training pages.
draw.js = pictures, s*.js = lessons by section (every text is [English, Spanish]; id = the lesson it stands in for), app.js = the screens and the Simple/Normal switch, simple.css = look (inside a shadow root)."""
import glob,json,os
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
r=lambda f:open('tools/simple/'+f).read()
out='/* Built by tools/mksimple.py from tools/simple/. Do not edit here. */\n(function(){\nif(!window.RFV2||!RFV2.groups||!document.body.attachShadow)return;\n'+r('draw.js')+'const LESSONS=[];\n'+''.join(open(f).read() for f in sorted(glob.glob('tools/simple/s*.js')))+'const CSS_TEXT='+json.dumps(r('simple.css'),ensure_ascii=False)+';\n'+r('app.js')+'})();\n'
open('simple.js','w').write(out); print('simple.js',len(out))
