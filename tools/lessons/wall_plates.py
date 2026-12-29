"""Straightens Dillon's two wall plates (photo on the warehouse board, Dec 29) onto light gray.
python3 tools/lessons/wall_plates.py PHOTO.jpg"""
import sys,cv2,numpy as np
im=cv2.imread(sys.argv[1]); W,H=550,900
for n,q in(('single',[(399,68),(826,45),(806,739),(420,733)]),('dual',[(417,878),(795,885),(783,1432),(440,1410)])):
    M=cv2.getPerspectiveTransform(np.float32(q),np.float32([(0,0),(W,0),(W,H),(0,H)])); p=cv2.warpPerspective(im,M,(W,H),flags=cv2.INTER_CUBIC)[5:-5,5:-5]
    p=cv2.convertScaleAbs(p,alpha=1.1)
    S=np.full((H+90,W+90,3),(232,226,221),np.uint8); m=np.zeros(S.shape[:2],np.float32); cv2.rectangle(m,(56,60),(56+W-20,60+H-10),.35,-1); m=cv2.GaussianBlur(m,(0,0),14)[...,None]; S=(S*(1-m)).astype(np.uint8)
    y,x=45,45; S[y:y+p.shape[0],x:x+p.shape[1]]=p; cv2.imwrite(f'training-img/stock-wall-plate-{n}.jpg',S,[cv2.IMWRITE_JPEG_QUALITY,88])
