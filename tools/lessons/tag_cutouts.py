"""Cuts Dillon's ground tag and drop tag (photos on the warehouse board, Dec 29) out onto white: whole tag on top, the writing enlarged below.
python3 tools/lessons/tag_cutouts.py GROUND.jpg DROP.jpg"""
import sys,cv2,numpy as np
from PIL import Image
def cut(path,box,strap,kind):
    im=cv2.imread(path); h,w=im.shape[:2]; hsv=cv2.cvtColor(im,cv2.COLOR_BGR2HSV); H,S,V=cv2.split(hsv); m=np.full((h,w),cv2.GC_BGD,np.uint8); x0,y0,x1,y1=box
    zone=np.zeros((h,w),bool); zone[y0:y1,x0:x1]=1; a,b,yb=strap; zone[:yb-10,:a]=0; zone[:yb-10,b:]=0
    m[zone]=cv2.GC_PR_BGD; sure=((H>66)&(H<95)&(S>110)) if kind=='g' else ((S<70)&(V>120)); m[zone&sure]=cv2.GC_FGD
    yel=((H>20)&(H<(40 if kind=='g' else 48))&(S>120)); m[zone&yel]=cv2.GC_BGD
    cv2.grabCut(im,m,None,np.zeros((1,65)),np.zeros((1,65)),6,cv2.GC_INIT_WITH_MASK); k=((m==1)|(m==3)).astype(np.uint8)*255
    k=cv2.morphologyEx(k,cv2.MORPH_CLOSE,np.ones((9,9),np.uint8)); k=cv2.morphologyEx(k,cv2.MORPH_OPEN,np.ones((7,7),np.uint8)); c,_=cv2.findContours(k,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE); c=max(c,key=cv2.contourArea); k[:]=0; cv2.drawContours(k,[c],-1,255,-1)
    k=cv2.GaussianBlur(cv2.erode(k,np.ones((3,3),np.uint8)),(0,0),1.1); rgb=Image.fromarray(cv2.cvtColor(im,cv2.COLOR_BGR2RGB)); out=Image.new('RGBA',rgb.size); out.paste(rgb); out.putalpha(Image.fromarray(k)); return out
def make(cutout,ang,body,name,end):
    r=cutout.rotate(-90+ang,Image.BICUBIC,expand=True); r=r.crop(r.getbbox()); r=r.crop((0,0,round(r.width*end),r.height)); r=r.crop(r.getbbox()); W=900; S=Image.new('RGB',(W,720),'white')
    a=r.resize((W-60,round(r.height*(W-60)/r.width)),Image.LANCZOS); S.paste(a,(30,60),a)
    b=r.crop((0,0,round(r.width*body),r.height)); k=min((W-110)/b.width,440/b.height); b=b.resize((round(b.width*k),round(b.height*k)),Image.LANCZOS); S.paste(b,((W-b.width)//2,230),b)
    S.save(f'training-img/{name}.jpg',quality=88,optimize=True,progressive=True); print(name,a.size,b.size)
make(cut(sys.argv[1],(535,55,745,1345),(545,690,960),'g'),2.4,.335,'stock-ground-tag',.965)
make(cut(sys.argv[2],(505,95,720,1270),(540,665,945),'d'),0,.345,'stock-drop-tag',.868)
