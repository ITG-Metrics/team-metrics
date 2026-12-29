"""Cuts Dillon's four fittings (photos on the warehouse board, Dec 29) out onto white, cable end down. Outlines traced by hand; nothing on the fittings is redrawn. The clear band is the zip tie that holds them to the board.
python3 tools/lessons/fitting_cutouts.py OUTDOOR.jpg INDOOR.jpg"""
import sys,numpy as np
from PIL import Image,ImageDraw,ImageFilter,ImageFont
P={
'o6':'371,359 377,358 400,359 403,361 410,357 505,357 507,362 551,362 555,340 609,340 612,350 660,349 662,335 667,333 718,333 720,347 770,347 805,352 811,358 814,405 813,455 806,490 795,494 720,500 718,515 712,516 668,513 662,502 625,502 612,498 610,526 556,526 550,489 508,489 506,493 502,489 404,489 400,493 378,490 370,470 364,430 363,400 367,372',
'o59':'375,1023 383,1021 392,1023 396,1031 415,1032 455,1027 496,1029 502,1034 500,1038 531,1038 532,1022 588,1022 590,1036 608,1037 612,1035 658,1037 661,1022 667,1018 712,1019 717,1024 718,1038 745,1040 800,1050 808,1056 813,1100 813,1150 810,1190 806,1200 795,1202 717,1206 713,1220 705,1222 664,1218 657,1205 655,1190 610,1191 605,1187 605,1203 600,1208 550,1207 543,1195 535,1171 493,1170 492,1174 486,1177 460,1175 420,1165 398,1158 385,1158 378,1166 365,1167 356,1158 350,1135 350,1110 354,1080 362,1050',
'i6':'396,208 410,207 414,209 420,206 505,201 508,190 512,187 554,185 558,196 570,196 600,197 604,196 609,184 613,183 650,181 656,190 672,191 697,188 701,201 703,235 703,280 700,306 678,308 662,310 660,319 610,320 606,318 604,312 568,316 570,334 525,334 517,318 500,319 435,326 427,327 405,326 400,315 396,290 391,240 392,220',
'i59':'412,845 424,843 429,846 431,853 445,854 490,846 520,845 522,832 567,832 571,846 610,847 612,851 618,851 619,842 625,837 668,837 672,846 710,846 714,858 717,890 717,935 715,960 674,963 671,969 622,968 618,960 573,961 572,974 567,977 530,976 524,970 520,961 470,959 440,955 431,954 427,961 412,963 407,955 404,925 404,890 407,865'}
T={'i6':3.6}
def cut(im,k):
    pts=[tuple(map(int,p.split(','))) for p in P[k].split()]; s=4; m=Image.new('L',(im.width*s,im.height*s)); ImageDraw.Draw(m).polygon([(x*s,y*s) for x,y in pts],fill=255)
    m=m.resize(im.size,Image.LANCZOS).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(.9)); a=np.asarray(im.convert('HSV')).copy(); h=a[...,0]; g=(h>28)&(h<75); a[...,1][g]=(a[...,1][g]*.25).astype(np.uint8)  # the board's yellow-green reflecting on the metal
    o=Image.fromarray(a,'HSV').convert('RGB').convert('RGBA'); o.putalpha(m); o=o.crop(m.getbbox()).rotate(90-T.get(k,0),Image.BICUBIC,expand=True); return o.crop(o.getbbox())
O,I=[Image.open(a).convert('RGB') for a in sys.argv[1:3]]; C={k:cut(O if k[0]=='o' else I,k) for k in P}
F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',52)
def fit(k,h): c=C[k]; return c.resize((round(c.width*h/c.height),h),Image.LANCZOS)
def save(S,n): S.save(f'training-img/stock-{n}.jpg',quality=90,optimize=True,progressive=True)
for k,n,h in(('o6','rg6-outdoor-fitting',760),('i6','rg6-indoor-fitting',620)):
    c=fit(k,h); S=Image.new('RGB',(700,820),'white'); S.paste(c,((700-c.width)//2,(820-c.height)//2),c); save(S,n)
for a,b,n,h in(('o6','o59','rg59-outdoor-fitting',760),('i6','i59','rg59-indoor-fitting',620)):
    x,y=fit(a,h),fit(b,h); S=Image.new('RGB',(800,h+140),'white'); d=ImageDraw.Draw(S)
    S.paste(x,(200-x.width//2,20),x); S.paste(y,(600-y.width//2,20),y)
    r=round(h*.115); q=S.resize((1600,2*S.height),Image.LANCZOS); d=ImageDraw.Draw(q); cy=20+h-round(h*.05); w=min(y.width//2+34,185); d.ellipse([2*(600-w),2*(cy-r//2-14),2*(600+w),2*(cy+r//2+14)],outline='#ff7a1a',width=16); S=q.resize(S.size,Image.LANCZOS); d=ImageDraw.Draw(S)
    for t,X,col in(('RG6',200,'#333'),('RG59',600,'#d85a00')): d.text((X,h+105),t,font=F,fill=col,anchor='mm')
    save(S,n)
