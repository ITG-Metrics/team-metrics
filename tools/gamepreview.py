"""First Time Right as one file to open anywhere (no site needed): python3 tools/gamepreview.py OUT.html"""
import base64,json,os,re,sys
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
R=lambda f:open(f,encoding='utf8').read()
D=lambda f,m:'data:'+m+';base64,'+base64.b64encode(open(f,'rb').read()).decode()
def css(t): return re.sub(r'url\(([^)]*\.woff2)\)',lambda m:'url('+D(m[1],'font/woff2')+')',t)
def page(f):
    h=re.sub(r'<link rel="(icon|stylesheet)" href="(https:|training)[^>]*>\n?','',R(f))
    h=re.sub(r'<link rel="stylesheet" href="([\w.-]+)\?v=\d+">',lambda m:'<style>'+css(R(m[1]))+'</style>',h)
    h=re.sub(r'<script src="([\w.-]+)\?v=\d+"></script>',lambda m:'<script>'+R(m[1]).replace('</script','<\\/script')+'</script>',h)
    return h
js=lambda o:json.dumps(o,ensure_ascii=False).replace('</','<\\/').replace('<!--','<\\!--')
docs={l:page(f).replace('<head>','<head><script>/*Q*/</script>',1) for l,f in(('en','trouble-call.html'),('es','trouble-call-es.html'))}
h=page('game.html').replace('avatars/dillon-switch.jpg',D('avatars/dillon-switch.jpg','image/jpeg')).replace('</head>','<script>window.FTR_DOC='+js(docs)+'</script></head>',1)
open(sys.argv[1],'w',encoding='utf8').write(h);print(len(h)//1024,'KB')
