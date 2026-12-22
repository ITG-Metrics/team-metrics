"""Keeps the CSS inside the course pages on one small scale (run after adding or generating CSS; safe to run twice).
Corners of 9 to 30 px become 8 px, weights of 650 and up become 600, type of 11-13.9 px becomes 13 and 14-15.9 becomes 15, and capitals go back to normal case.
Rules for svg or text selectors only get the corner change. Until Dec 22, 2026 the page did this in the browser on every visit."""
import re,sys,os
HERE=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def split(s,ch):
    out,d,q,cur=[],0,'',''
    for c in s:
        if q: q='' if c==q else q
        elif c in '"\'': q=c
        elif c=='(': d+=1
        elif c==')': d-=1
        if c==ch and d==0 and not q: out.append(cur); cur=''
        else: cur+=c
    return out+[cur]
def size(z): return 13 if 11<=z<14 else 15 if 14<=z<16 else z
def decls(body,sel):
    ds=[x for x in split(body,';')]; caps=False; out=[]
    for d in ds:
        m=re.match(r'^(\s*(?:/\*.*?\*/\s*)*)([\w-]+)(\s*:\s*)(.*?)(\s*!important)?(\s*)$',d,re.S)
        if not m: out.append(d); continue
        a,p,c,v,imp,e=m.groups(); imp=imp or ''; p2=p.lower()
        if p2=='border-radius' and 'px' in v: v=re.sub(r'([\d.]+)px',lambda x:'8px' if 9<=float(x[1])<=30 else x[0],v)
        if not re.search('svg|text|tspan',sel):
            if p2=='font-weight' and re.fullmatch(r'[\d.]+',v) and float(v)>=650: v='600'
            if p2=='font-size' and re.fullmatch(r'[\d.]+px',v): z=float(v[:-2]); n=size(z); v=v if n==z else f'{n}px'
            if p2=='font' and 'var(' not in v:
                v=re.sub(r'^((?:(?:italic|normal)\s+)*)(\d{3})(?=\s)',lambda x:x[1]+('600' if int(x[2])>=650 else x[2]),v)
                v=re.sub(r'(?<![\w./-])([\d.]+)px(?=\s|/)',lambda x:x[0] if size(float(x[1]))==float(x[1]) else f'{size(float(x[1]))}px',v,count=1)
            if p2=='text-transform' and v=='uppercase': v='none';imp='';caps=True
        out.append(a+p+c+v+imp+e)
    r=';'.join(out)
    if caps:
        r=re.sub(r'letter-spacing\s*:\s*[^;]*',"letter-spacing:normal",r) if 'letter-spacing' in r else r.rstrip().rstrip(';')+';letter-spacing:normal'
    return r
def css(t):
    out,i,start=[],0,0; n=len(t)
    def block(j):
        d=0;q=''
        while j<n:
            if t.startswith('/*',j) and not q: j=t.index('*/',j)+2; continue
            c=t[j]
            if q: q='' if c==q else q
            elif c in '"\'': q=c
            elif c=='{': d+=1
            elif c=='}':
                d-=1
                if d==0: return j
            j+=1
        return n
    while i<n:
        if t.startswith('/*',i): i=t.index('*/',i)+2; continue
        if t[i] in '"\'':
            i=t.index(t[i],i+1)+1; continue
        if t[i]==';' : i+=1; continue
        if t[i]=='{':
            e=block(i); sel=t[start:i]; body=t[i+1:e]; plain=re.sub(r'/\*.*?\*/','',sel,flags=re.S).strip()
            out.append(sel+'{'+(css(body) if '{' in re.sub(r'/\*.*?\*/','',body,flags=re.S) else decls(body,'' if re.match(r'^(from|to|[\d.%, ]+)$',plain) else plain))+'}'); start=i=e+1; continue
        i+=1
    return ''.join(out)+t[start:]
def page(s): return re.sub(r'(<style[^>]*>)(.*?)(</style>)',lambda m:m[1]+css(m[2])+m[3],s,flags=re.S)
if __name__=='__main__':
    for f in sys.argv[1:] or ['training.html','training-es.html']:
        p=os.path.join(HERE,f); s=open(p,encoding='utf-8').read(); n=page(s)
        if n!=s: open(p,'w',encoding='utf-8').write(n)
        print(f,'changed' if n!=s else 'already fine')
