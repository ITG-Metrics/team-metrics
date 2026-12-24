import sys,shutil,os;sys.path.insert(0,'/tmp')
from sil import *
O='/home/claude/voice-orig/'
S=dict(basics=(2.97,3.76),bond=(2.54,2.53),calls=(3.55,4.08),decibel=(2.86,2.82),drop=(3.73,3.81),equip=(2.95,2.67),fdx=(3.36,3.81),impairments=(3.54,3.44),iscan=(3.01,3.43),localize=(3.35,3.81),maps=(3.95,4.00),pixel=(3.71,4.05),quality=(3.60,3.90),tap=(3.00,2.66),scan=(3.76,4.30),tools=(2.96,3.53),upstream=(3.56,4.43))
S['rx-tx']=(3.95,3.49)
def dur(p): return float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',p],capture_output=True,text=True).stdout)
def enc(src,flt,dst):
    r=subprocess.run(['ffmpeg','-v','error','-y','-i',src,'-filter_complex',flt,'-map','[o]','-map_metadata','-1','-c:a','aac','-b:a','112k','-ar','24000','-ac','1','-movflags','+faststart',dst]);assert r.returncode==0
for n,D in enumerate(('','es/')):
    for k in list(S)+['adv-cause']:
        f=D+k+'.mp4';o=O+f
        if not os.path.exists(o): shutil.copy(R+f,o)
        if k=='adv-cause':
            a,b=((49.26,51.36),(47.36,49.34))[n];fl=f'[0:a]asplit[x][y];[x]atrim=0:{a},afade=t=out:st={a-.03}:d=0.03[p];[y]atrim={b},asetpts=PTS-STARTPTS,afade=t=in:d=0.02[q];[p][q]concat=n=2:v=0:a=1[o]';cut=b-a
        else:
            c=S[k][n]-.13;fl=f'[0:a]atrim={c},asetpts=PTS-STARTPTS,afade=t=in:d=0.03[o]';cut=c
        enc(o,fl,R+f)
        d0,d1=dur(o),dur(R+f);x=pcm(R+f,8);sg=segs(x)[:2]
        h=hear(x[:int(5*16000)]) if not n and k!='adv-cause' else ''
        print(f,f'{d0:.1f}->{d1:.1f}', 'OK' if abs(d0-cut-d1)<.12 else 'LEN?',f'speech starts {sg[0][0]:.2f}',h[:70],'| script:',' '.join(sc.get(('es' if n else 'en')+'|'+k,['','?'])[1].split()[:7]))
for D,a in(('',48),('es/',46)):
    x=pcm(R+D+'adv-cause.mp4',200);y=x[int(a*16000):int((a+6)*16000)];print(D,'join',segs(y,mn=.12),hear(y) if not D else '')
