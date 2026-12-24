"""Spanish version of build_en.py: es_new.txt where the text differs from training-es.html, the page for the rest, with one word for each thing (bajada / subida)."""
import re,sys,os,build_en as B
B.PAGE=open(os.path.join(B.HERE,'../../training-es.html')).read();B.OV={}
for b in re.split(r'^@@',open(os.path.join(B.HERE,'es_new.txt')).read(),flags=re.M)[1:]:
    k,t=b.split('\n',1);B.OV[k.strip()]=t.strip()
FIX=[('adv-air',[('nuestros canales downstream bajos','nuestros canales de bajada más bajos'),('nodo high split','nodo high-split'),('dentro del upstream','dentro de la subida')]),
('adv-reflect',[('I-C-F-R','ICFR')]),
('adv-cases',[('Cada respuesta te dice qué módulo lo explica, así que si fallas uno, regresa y vuelve a leer ese módulo.','Cada respuesta te dice qué lección lo explica, así que si fallas uno, regresa y vuelve a leer esa lección.'),('son de R-F: ','son de RF: '),('no son de R-F para nada','no son de RF para nada')]),
('exp-upstream',[('SNR upstream','SNR de subida')]),('exp-funnel',[('En el downstream, el nodo','De bajada, el nodo'),('En el upstream, la señal','De subida, la señal'),('números upstream','números de subida'),('En el upstream, cada casa','En la subida, cada casa')]),
('exp-pnm',[('ecos upstream','ecos de subida')]),('xm-docsis',[('canales downstream','canales de bajada'),('El TX upstream','El TX de subida'),('MER upstream','MER de subida')]),
('xm-ofdm',[('bloque 3.1 downstream','bloque tres punto uno de bajada'),('bloque upstream','bloque de subida')]),('xm-drop',[('y el upstream.','y la subida.')]),
('xm-maint',[('ICFR upstream','ICFR de subida'),('señal upstream','señal de subida'),('canal upstream','canal de subida')]),
('pht',[('OFDM 2','OFDM dos'),('Rehaz los conectores de esa pierna','Rehaz los conectores de esa pata')]),
('leave',[('el ground block está aterrizado con etiqueta verde','el ground block tiene su bonding, con etiqueta verde')]),
('score',[('el ingress scan después','el escaneo de ingress después'),('Un scan de antes','Un escaneo de antes'),('tu ingress scan está hecho','tu escaneo de ingress está hecho'),('Haz el scan después','Haz el escaneo después')]),
('stock',[('un atajo o un repeat','un atajo o un trabajo repetido')])]
base=B.text
def text(k):
    t=base(k)
    for a,L in FIX:
        if a==k:
            for x,y in L: t=t.replace(x,y) # the page already has these since the Dec 24 recordings
    return t
B.text=text
H=['CABLE ACADEMY · TODAS LAS NARRACIONES · ESPAÑOL (ALL VOICEOVERS · SPANISH)','Prepared Dec 24, 2026 · %d recordings','','HOW TO SPLIT THIS FILE','- Every block is in Spanish. Use one Latin American Spanish voice and the same speed for all of them.','- Each recording starts with a line "=== FILE: <name> ===" and ends with "=== END ===".','- Make one separate audio file per block, named exactly as the FILE line says. They go in the es folder.','- Read only the text between those two lines. Do not read the FILE or END lines, or the lines that start with #.','- [pause] means a short pause of about one second. Do not read the word "pause".','- Read numbers the way they are written in words.','- Do not add a title, a number or an introduction to any recording.','']
G=dict(zip([g for g,_ in B.ORDER],['Para empezar','Cómo funciona el cable','Hazlo bien','Lee el medidor','Resuelve el problema','Ciérralo','Avanzado','Experto','Página de herramientas']))
if __name__=='__main__':
    n=sum(len(i.split()) for _,i in B.ORDER);o=[x%n if '%d' in x else x for x in H];tot=0
    for g,ids in B.ORDER:
        o+=['','# '+'-'*10+' '+G[g].upper()+' '+'-'*10,'']
        for k in ids.split():
            t=text(k);tot+=len(t.split());ti=B.title(k) if k not in('s3-ride','toolbox') and not k.startswith('bond-') else {'s3-ride':'Escena 3D: viaja con la señal','toolbox':'Herramientas de campo'}.get(k,'Clip de bonding '+k[-1])
            o+=['# '+ti,'=== FILE: es/%s.mp4 ==='%k,re.sub(r'\n\n+','\n[pause]\n',t),'=== END ===','']
    open(sys.argv[1],'w').write('\n'.join(o));print(n,'recordings',tot,'words')
