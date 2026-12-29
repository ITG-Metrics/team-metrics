"""Light sharpen for old course pictures (Dillon, Dec 29): 2x size, a little edge contrast, nothing invented. Reads the originals from git (commit given), so it can be run again.
python3 tools/lessons/sharpen.py COMMIT"""
import subprocess,sys,io,os
from PIL import Image,ImageFilter
SCAN='spectrum bins fm scan10 sid-types sid-pass dropval dropval-config dropmeasure dsalign-setup dsalign usalign siggen noise heatmap noise-settings home-light preeq-real'.split()
TOOL='butt-set cable-caddy drill fish-tape hammer hard-hat harness-belt lanyard masonry-bit pedestal-key safety-glasses star-key terminator vest voltage-tester wrench lighter'.split()
F=[f'training-img/xm/{n}.jpg' for n in SCAN]+[f'training-img/tool-{n}.jpg' for n in TOOL]+['training-img/stock-ground-rod-clamp.jpg','training-img/stock-reel-bag.jpg']
for f in F:
    i=Image.open(io.BytesIO(subprocess.run(['git','show',f'{sys.argv[1]}:{f}'],capture_output=True,check=True).stdout)).convert('RGB'); a=os.path.getsize(f)//1024
    k=2 if i.width<1000 else 1.6
    # soften the JPEG speckle first, on the color only, then bring the edges up
    y,cb,cr=i.convert('YCbCr').split(); i=Image.merge('YCbCr',(y,cb.filter(ImageFilter.MedianFilter(3)),cr.filter(ImageFilter.MedianFilter(3)))).convert('RGB')
    o=i.resize((round(i.width*k),round(i.height*k)),Image.LANCZOS).filter(ImageFilter.UnsharpMask(1.8,95,3)); o.save(f,quality=84,optimize=True,progressive=True); print(f.split('/')[-1],o.size,a,'->',os.path.getsize(f)//1024,'KB')
