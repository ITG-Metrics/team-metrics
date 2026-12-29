"""Names in both languages for the Day one checklist's photo sheet (dayone.js). Run after adding or renaming a card in 0.6 or 0.7:
python3 tools/lessons/dayone_names.py   (then bump dayone-names.js?v= in both training pages)"""
import re,json,html
def names(f):
    s=open(f,encoding='utf-8').read(); t=lambda x:html.unescape(re.sub(r'<[^>]+>','',x)).strip(); o={}
    for k,n in re.findall(r'data-st="([^"]+)">.*?<b class="tl-n">(.*?)</b>',s): o['m-'+k]=t(n)
    a=s.index('id="m-equip"'); e=s[a:s.index('</section>',a)]
    for m in re.finditer(r'class="[^"]*\b(?:eq-card|pwx-wrap)\b',e):
        c=e[m.start():m.start()+6000]; i=re.search(r'<img[^>]*src="[^"]*?([^"/]+)\.\w+(?:\?[^"]*)?"[^>]*?alt="([^"]*)"',c); n=re.search(r'class="eq-n"[^>]*>(.*?)</',c); 
        if i: o['e-'+i[1]]=t(i[2]).replace('Xfinity ','') if 'pwx-wrap' in m[0] else t(n[1])
    return o
a,b=names('training.html'),names('training-es.html'); assert a.keys()==b.keys(),a.keys()^b.keys()
open('dayone-names.js','w',encoding='utf-8').write('/* made by tools/lessons/dayone_names.py */\nwindow.RF_DON='+json.dumps({k:[a[k],b[k]] for k in a},ensure_ascii=False)+';\n'); print(len(a)); print({k:(a[k],b[k]) for k in a if k[0]=='e'})
