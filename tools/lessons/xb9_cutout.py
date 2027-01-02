"""Dillon's XB9 photo (Jan 2, 2027) -> training-img/eq-xb9.jpg: cut out, tilt straightened, dust cleaned, 900x900 on white like the other gateways.
python3 tools/lessons/xb9_cutout.py <photo>"""
import sys,numpy as np,cv2
m=cv2.imread(sys.argv[1]).astype(np.float32)
# dust and scuffs: smooth the plain parts of the face, leave ports, slot, edges and vents alone
mask=np.zeros(m.shape[:2],np.uint8); cv2.fillPoly(mask,[np.array([(506,80),(842,84),(720,868),(504,860)])],255)
cv2.rectangle(mask,(586,526),(662,890),0,-1)
sm=cv2.GaussianBlur(cv2.medianBlur(m.astype(np.uint8),31),(0,0),6).astype(np.float32)
a=cv2.GaussianBlur(mask,(0,0),3).astype(np.float32)[...,None]/255; m=m*(1-a)+sm*a
S=4; sil=np.array([(496.8,69),(531.5,34.2),(722,36),(800,59.5),(850.5,73.5),(851,77),(725.5,880),(722.5,886.3),(497.5,875.6),(496.6,869)],np.float32)
al=np.zeros((m.shape[0]*S,m.shape[1]*S),np.uint8); cv2.fillPoly(al,[np.round(sil*S).astype(np.int32)],255); al=cv2.resize(al,(m.shape[1],m.shape[0]),interpolation=cv2.INTER_AREA)
m=m*np.array([238/211,237/214,236/218],np.float32); m=255-np.maximum(0,255-m)*1.04   # neutral white, like the XB10
H=cv2.getPerspectiveTransform(np.float32([(496,69),(852,73),(726,880),(496,869)]),np.float32([(309,112),(590,115),(572,838),(317,830)]))
W=1800; H2=np.diag([2,2,1]).astype(np.float64)@H
o=cv2.warpPerspective(m,H2,(W,W),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE); k=cv2.warpPerspective(al,H2,(W,W),flags=cv2.INTER_LINEAR)
o=cv2.addWeighted(o,1.35,cv2.GaussianBlur(o,(0,0),2.2),-.35,0)
bg=np.full((W,W),255,np.float32); sh=np.zeros((W,W),np.float32); cv2.fillPoly(sh,[np.int32([(645,1640),(1140,1655),(1165,1700),(655,1690)])],1); bg-=cv2.GaussianBlur(sh,(0,0),16)*62
k=k.astype(np.float32)[...,None]/255; o=np.clip(o,0,255)*k+bg[...,None]*(1-k)
cv2.imwrite('training-img/eq-xb9.jpg',cv2.resize(np.clip(o,0,255).astype(np.uint8),(900,900),interpolation=cv2.INTER_AREA),[cv2.IMWRITE_JPEG_QUALITY,90])
