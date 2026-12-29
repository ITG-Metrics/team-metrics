# Bad OFDMA screens for 6.15, worked out from one simulated echo (93 ft, 8.3 dB down) on top of the good line's own shapes. Labelled EXAMPLE in the picture.
import numpy as np
from playwright.sync_api import sync_playwright
rng=np.random.default_rng(4)
f=np.linspace(39.9,84.3,889); W=f[-1]-f[0]; d0=93; sp=418/d0; r=10**(-8.3/20)
E=1/(1+r*np.exp(-2j*np.pi*f/sp))           # the modem's correction for one echo
def smooth(n,k): v=rng.normal(size=n+k); return np.convolve(v,np.ones(k)/k,'same')[:n]*np.sqrt(k)
fine=.10*smooth(len(f),14)
def stats(y):
    p=np.polyfit(f,y,1); u=y-np.polyval(p,f); return p,y.max()-y.min(),u.max()-u.min()
ic=20*np.log10(abs(E))+.07*(f-f.mean())+fine; ic-=ic.mean(); pI,tI,uI=stats(ic)
notch=7.5*np.exp(-((f-48)/1.5)**2)-9.5*np.exp(-((f-51.2)/1.1)**2)+.16*(f-f.mean())+fine; notch-=notch.mean(); pN,tN,uN=stats(notch)
print('echo',tI,uI,pI[0],'notch',tN,uN,pN[0],'spacing',sp)
# impulse response: the good line's curve read off its picture
D=np.arange(0,3001,3.); B=np.interp(D,[0,12,30,70,150,300,500,750,1000,1500,2000,3000],[58.6,50,40,31.5,28.5,22.5,18.6,15,12.3,9,6.5,3.4])
def base(x): return np.interp(abs(x),D,B)
amp=10**(base(D)/20)
for n in range(1,7): amp=amp+10**((base(D-d0*n)-8.3*n)/20)*np.where(D>=d0*n-60,1,.25)
ir=20*np.log10(amp); ir+=58.6-ir[0]; ir[1:]+=.35*smooth(len(D),3)[1:]*np.clip(D[1:]/900,.2,1)
near=lambda x:ir[np.argmin(abs(D-x))]
print('ir',[round(near(d0*n),1) for n in(0,1,2,3)])
# group delay: good line's climb + echo ripple + noise
climb=np.interp(f,[40,48,58,66,72,78,82,84.3],[-48,-62,-45,-15,12,55,100,150])
ph=np.unwrap(np.angle(E)); gde=-np.gradient(ph,f)/(2*np.pi)*1000
gd=climb+gde+rng.normal(size=len(f))*16
up=np.interp(f,[40,45,50,55,60,65,68,71,74.5,78,80,82,84.3],[150,30,-65,-165,-235,-300,-322,-338,-336,-300,-255,-190,-100])
k=np.ones(41)/41; up=np.convolve(np.pad(up,20,'edge'),k,'valid')+np.degrees(ph)
wp=np.mod(up+10-0,360)
def ch(t,seg,xs,yl,X,Y,xr,yr,col,rows,extra='',dash=None,rowsy=1190):
    x0,x1,y0,y1=122,716,226,1040; px=lambda v:x0+(v-xr[0])/(xr[1]-xr[0])*(x1-x0); py=lambda v:y1-(v-yr[0])/(yr[1]-yr[0])*(y1-y0)
    s='<rect width="760" height="1560" fill="#000"/><rect width="760" height="112" fill="#3a3a3c"/><text x="380" y="62" text-anchor="middle" font-size="34" font-weight="600" fill="#fff">OFDMA</text>'
    s+='<rect x="212" y="78" width="336" height="44" rx="22" fill="#ff9a5c"/><text x="380" y="109" text-anchor="middle" font-size="25" font-weight="700" fill="#10202a">EXAMPLE · EJEMPLO</text>'
    s+=f'<text x="122" y="178" font-size="31" fill="#fff">{t}</text>'+(f'<text x="716" y="178" text-anchor="end" font-size="26" fill="#c7c7cc">{seg}</text>' if seg else '')
    for v,l in xs: s+=f'<path d="M{px(v):.1f} {y0}V{y1}" stroke="#4a4a4a" stroke-width="1.6"/><text x="{px(v):.1f}" y="{y1+34}" text-anchor="middle" font-size="22" fill="#e5e5ea">{l}</text>'
    for v,l in yl: s+=f'<path d="M{x0} {py(v):.1f}H{x1}" stroke="#4a4a4a" stroke-width="1.6"/><text x="{x0-10}" y="{py(v)+7:.1f}" text-anchor="end" font-size="22" fill="#e5e5ea">{l}</text>'
    s+=f'<path d="M{x0} {y0}V{y1}H{x1}" fill="none" stroke="#8a8a8a" stroke-width="2"/><clipPath id="c"><rect x="{x0}" y="{y0-4}" width="{x1-x0}" height="{y1-y0+8}"/></clipPath>'
    L=lambda A,B2:'M'+'L'.join(f'{px(a):.1f} {py(b):.1f}' for a,b in zip(A,B2))
    if dash is not None: s+=f'<path clip-path="url(#c)" d="{L(X,dash)}" fill="none" stroke="#e5484d" stroke-width="3"/>'
    s+=f'<path clip-path="url(#c)" d="{L(X,Y)}" fill="none" stroke="{col}" stroke-width="3.4" stroke-linejoin="round"/>'+(extra(px,py) if extra else '')
    for n,(a,b) in enumerate(rows): s+=f'<text x="122" y="{rowsy+n*46}" font-size="28" fill="#fff">{a}</text><text x="640" y="{rowsy+n*46}" text-anchor="end" font-size="28" fill="{"#ff9a5c" if b[0]=="!" else "#fff"}">{b.strip("!")}</text>'
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 1560" width="760" height="1560" font-family="Inter,Helvetica,Arial,sans-serif">{s}</svg>'
XF=[(v,f'{v}') for v in(40,50,60,70,80)]; dbs=lambda *a:[(v,f'{v} dB') for v in a]
def mark(a,b,y,l): 
    return lambda px,py:f'<path d="M{px(a):.0f} {py(y)+34:.0f}V{py(y):.0f}H{px(b):.0f}V{py(y)+34:.0f}" fill="none" stroke="#ffd27a" stroke-width="3.5"/><text x="{(px(a)+px(b))/2:.0f}" y="{py(y)-12:.0f}" text-anchor="middle" font-size="26" font-weight="700" fill="#ffd27a">{l}</text>'
det=ic-np.polyval(pI,f); pk=[i for i in range(20,len(f)-20) if det[i]==det[i-20:i+21].max()]; 
S={}
S['icfr']=ch('ICFR','',XF,dbs(-6,-4,-2,0,2,4,6,8),f,ic,(39,86),(-7,9),'#8fce5a',[('Tilted Peak to Valley',f'{tI:.1f} dB'),('Untilted Peak to Valley',f'!{uI:.1f} dB'),('Channel Tilt',f'{pI[0]:.2f} dB per MHz')],mark(f[pk[4]],f[pk[5]],7.0,'4.5 MHz'),np.polyval(pI,f))
S['notch']=ch('ICFR','',XF,dbs(-12,-10,-8,-6,-4,-2,0,2,4,6,8),f,notch,(39,86),(-13,9),'#8fce5a',[('Tilted Peak to Valley',f'{tN:.1f} dB'),('Untilted Peak to Valley',f'!{uN:.1f} dB'),('Channel Tilt',f'{pN[0]:.2f} dB per MHz')],None,np.polyval(pN,f))
XD=[(v,f'{v} ft') for v in(0,300,600,900,1200,1500)]; e=np.arange(0,1501,3.); h=np.zeros(len(e))
for p,a in((93,16),(186,9),(279,4.2),(378,1.3),(498,5.2),(630,.9),(735,1),(1236,2)): h=np.maximum(h,a*np.clip(1-abs(e-p)/9,0,1))
lab=lambda px,py:''.join(f'<text x="{px(x)+dx:.0f}" y="{py(y)-12:.0f}" font-size="{z}" font-weight="700" fill="#ffd27a">{t}</text>' for x,y,t,z,dx in((93,16,'93 ft',30,-14),(186,9,'186',25,-8),(279,4.2,'279',25,-6)))
S['etdr']=ch('eTDR','1,500 ft.',XD,[(v,'') for v in(0,3,6,9,12,15)],e,h,(-20,1500),(-.6,18),'#4fb3bf',[],lab)
XI=[(v,f'{v} ft') for v in(0,300,600,900,1200,1500)]; q=D<=1500
lab2=lambda px,py:''.join(f'<text x="{px(x)+14:.0f}" y="{py(y)-6:.0f}" font-size="{z}" font-weight="700" fill="#ffd27a">{t}</text>' for x,y,t,z in((93,near(93),'93 ft',30),(186,near(186),'186',25),(279,near(279),'279',25)))
S['ir']=ch('Impulse Response','3,000 ft.',[(v,f'{v} ft') for v in(0,1000,2000,3000)],dbs(0,10,20,30,40,50,60),D,ir,(-40,3000),(-2,64),'#4fb3bf',[],lab2)
S['gd']=ch('Group Delay','',XF,[(v,f'{v} ns') for v in(-200,-100,0,100,200,300)],f,gd,(39,86),(-240,330),'#f0b64a',[],None,climb)
S['wp']=ch('Wrapped Phase','',XF,[(v,f'{v}°') for v in(0,72,180,288,360)],f,wp,(39,86),(-15,375),'#e08a3c',[])
S['up']=ch('Unwrapped Phase','',XF,[(v,f'{v}°') for v in(-300,-200,-100,0,100)],f,up,(39,86),(-400,200),'#b03fc4',[])
from PIL import Image
OUT='/home/claude/fresh/team-metrics/training-img/xm/p/'
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={'width':760,'height':1560})
    for n,s in S.items():
        hgt=1560 if n in('icfr','notch') else 1560
        pg.set_content('<body style="margin:0;background:#000">'+s); pg.screenshot(path=f'/tmp/oa/{n}.png'); Image.open(f'/tmp/oa/{n}.png').convert('RGB').save(OUT+f'oa-{n}-bad.jpg',quality=86,optimize=True)
s=Image.new('RGB',(7*370,760)); [s.paste(Image.open(f'/tmp/oa/{n}.png').convert('RGB').resize((365,750)),(i*370,0)) for i,n in enumerate(S)]; s.save('/tmp/v.png')
