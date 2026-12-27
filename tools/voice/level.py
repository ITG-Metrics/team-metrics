import subprocess,re,os,sys
# Usage: python3 tools/voice/level.py voice/tools.mp4=/path/new.mp3 [voice/es/tools.mp4=/path/new_es.mp3 ...]
# Levels each recording to -18 LUFS, true peak -1 dB or lower (AAC, mono, 72k) and writes it in place. Never run it on a file already leveled.
NEW=dict(a.split('=',1) for a in sys.argv[1:])
def meas(p):
    e=subprocess.run(['ffmpeg','-hide_banner','-nostats','-i',p,'-vn','-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr.split('Summary')[-1]
    return float(re.search(r'I:\s+(-?[\d.]+)',e)[1]),float(re.search(r'Peak:\s+(-?[\d.]+)',e)[1])
def pr(p,k): return subprocess.run(['ffprobe','-v','error','-select_streams','a:0','-show_entries',k,'-of','csv=p=0',p],capture_output=True,text=True).stdout.strip()
def go(n):
    src=NEW[n];out=n;w=out[:-4]+'.wav';sr=pr(src,'stream=sample_rate');i,p0=meas(src);g=-18-i
    for _ in range(4):
        subprocess.run(['ffmpeg','-v','error','-y','-i',src,'-vn','-af',f'volume={g:.2f}dB,aresample=176400,alimiter=level=false:limit=0.76:attack=3:release=60,aresample={sr}','-ac','1','-c:a','pcm_f32le',w],check=True)
        a,_p=meas(w)
        if abs(a+18)<=.1: break
        g+=-18-a
    best=None
    for o in(['-b:a','72k'],['-b:a','72k','-aac_pns','0','-aac_tns','0'],['-b:a','72k','-aac_coder','fast'],['-b:a','80k'],['-b:a','88k','-aac_pns','0']):
        t=out+'.t.mp4';subprocess.run(['ffmpeg','-v','error','-y','-i',w,'-map_metadata','-1','-c:a','aac',*o,'-movflags','+faststart',t],check=True)
        a,p=meas(t)
        if best is None or p<best[1]: best=(a,p);os.replace(t,out)
        else: os.remove(t)
        if p<=-1: break
    os.remove(w)
    d0,d1=float(pr(src,'format=duration') or subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',src],capture_output=True,text=True).stdout),float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',out],capture_output=True,text=True).stdout)
    return f'{n}\t{i}\t{p0}\t{best[0]}\t{best[1]}\t{d1-d0:.3f}'
for n in NEW: print(go(n))
