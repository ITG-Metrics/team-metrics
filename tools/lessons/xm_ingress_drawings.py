import random,math
def make(kind,out):
    r=random.Random(7 if kind!='fm' else 11);W,H=1200,900;L,R,T,B=90,1170,120,800
    X=lambda f:L+(f-5)/120*(R-L);Y=lambda d:T+(10-d)/70*(B-T)
    fs=[5+i*120/540 for i in range(541)]
    def base(f):
        if kind!='fm': return -50+(14*math.exp(-(f-5)/7.5) if f<40 else 0)
        v=-39+3*math.sin(f/6)+2*math.sin(f/2.3)
        if 12<f<36: v=max(v,-24+7*math.sin(f*0.9)-abs(f-24)*.35)
        if 40<f<62: v-=4
        if 88<=f<=108: v=-13+6*math.sin(f*2.1)+4*math.sin(f*5.3)-(8 if int(f*1.7)%5==0 else 0)
        return v
    mx=[base(f)+r.uniform(-.5,.7)+(r.uniform(0,2.5) if kind=='fm' else 0) for f in fs]
    av=[m-(1.2+r.uniform(0,.8) if kind!='fm' else 5+r.uniform(0,3)) for m in mx]
    P=lambda a:'M'+'L'.join('%.1f %.1f'%(X(f),Y(max(v,-59.5))) for f,v in zip(fs,a))
    t=lambda x,y,s,c='#c9ccd3',z=22,a='middle',w=400:f'<text x="{x}" y="{y}" fill="{c}" font-size="{z}" text-anchor="{a}" font-weight="{w}">{s}</text>'
    o=[f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}" font-family="-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif"><defs><linearGradient id="g" gradientUnits="userSpaceOnUse" x1="0" y1="{Y(-20):.0f}" x2="0" y2="{Y(-52):.0f}"><stop offset="0" stop-color="#e5383e" stop-opacity=".85"/><stop offset=".45" stop-color="#b8343a" stop-opacity=".6"/><stop offset=".85" stop-color="#2f8f46" stop-opacity=".65"/><stop offset="1" stop-color="#2a8a42" stop-opacity=".7"/></linearGradient></defs><rect width="{W}" height="{H}" fill="#0b0c0f"/>',t(W/2,46,'Ingress','#fff',30,w=600)]
    for f in(5,25,45,65,85,105,125): o.append(f'<path d="M{X(f):.0f} {T}V{B}" stroke="#ffffff" stroke-opacity=".14"/>'+t(f'{min(X(f),R-14):.0f}',T-14,f'{f} MHz' if f==5 else str(f)))
    for d in range(10,-61,-10): o.append(f'<path d="M{L} {Y(d):.0f}H{R}" stroke="#fff" stroke-opacity=".14"/>'+t(L-12,f'{Y(d)+8:.0f}',str(d).replace('-','−'),a='end'))
    if kind=='fm': o.append(f'<rect x="{X(88):.0f}" y="{T}" width="{X(108)-X(88):.0f}" height="{B-T}" fill="#e5383e" fill-opacity=".2" stroke="#ff5c61" stroke-dasharray="8 6"/>'+t(f'{X(98):.0f}',T+34,'FM noise','#ff8a8e',26,w=700)+t(f'{X(98):.0f}',T+62,'88–108','#ff8a8e',22))
    o.append(f'<path d="{P(mx)}L{R} {B}L{L} {B}Z" fill="url(#g)"/><path d="{P(mx)}" fill="none" stroke="#f2f3f5" stroke-width="2"/><path d="{P(av)}" fill="none" stroke="#9aa3af" stroke-width="1.6"/>')
    if kind=='hump': o.append(f'<circle cx="{X(10):.0f}" cy="{Y(-45):.0f}" r="92" fill="none" stroke="#4db8ff" stroke-width="5"/><path d="M{X(35):.0f} {Y(-22):.0f}L{X(20.5):.0f} {Y(-37):.0f}" stroke="#4db8ff" stroke-width="6" fill="none"/><path d="M{X(20.5)-4:.0f} {Y(-37)+4:.0f}l8 -34l24 26z" fill="#4db8ff"/>')
    o.append(f'<rect x="{L}" y="838" width="18" height="18" fill="#f2f3f5"/>'+t(L+28,854,'Max',a='start')+f'<rect x="{L+100}" y="838" width="18" height="18" fill="#9aa3af"/>'+t(L+128,854,'Avg',a='start')+t(R,854,'dBmV · '+('133' if kind!='fm' else '55')+' samples',a='end')+'</svg>')
    open(out,'w').write('\n'.join(o))
D='training-img/xm/'
make('clean',D+'ingress-clean.svg');make('fm',D+'ingress-fm.svg');make('hump',D+'ingress-hump.svg')
