"""One-file copy of Billing help (pictures, clip, voice inside) to look at before publishing: python3 tools/billing_preview.py out.html"""
import base64,re,sys
B='billing/'; u=lambda p,m:f'data:{m};base64,'+base64.b64encode(open(p,'rb').read()).decode()
h=open(B+'index.html').read(); a=open(B+'app.js').read()
def r(s,x,y):
    assert s.count(x)>=1,x; return s.replace(x,y)
a=r(a,'src="fuse/${i+1}.webp"','src="${PV[i+1]}"')
for n in('ok','back','cover'): a=r(a,f'fuse/{n}.webp',u(B+f'fuse/{n}.webp','image/webp'))
a=r(a,'fuse/billing.mp4',u(B+'fuse/billing.mp4','video/mp4'))
x=re.search(r"const vs='\.\./voice/'.*?\+VOV;",a)[0]; a=a.replace(x,"const vs=PVO[lang];")
a='const PV={'+','.join(f'{i}:"{u(B+f"fuse/{i}.webp","image/webp")}"' for i in range(1,8))+'},PVO={en:"'+u('voice/billing-help.mp4','audio/mp4')+'",es:"'+u('voice/es/billing-help.mp4','audio/mp4')+'"};\n'+a
h=r(h,'url(inter.woff2)','url('+u(B+'inter.woff2','font/woff2')+')'); h=r(h,'icon.svg',u(B+'icon.svg','image/svg+xml'))
h=re.sub(r'<link rel="apple-touch-icon"[^>]*>|<link rel="manifest"[^>]*>','',h); h=re.sub(r'<script defer src="\.\./cert[^<]*</script>|<script>if\(\'serviceWorker.*?</script>','',h)
h=re.sub(r'<script src="app\.js[^<]*</script>',lambda m:'<script>'+a.replace('</script','<\\/script')+'</script>',h)
h=r(h,'</body>',"<script>document.addEventListener('click',function(e){var l=e.target.closest('a[href^=\"#\"]');if(!l)return;var t=document.getElementById(l.getAttribute('href').slice(1));if(t){e.preventDefault();t.scrollIntoView({behavior:'smooth'})}})</script></body>")
open(sys.argv[1],'w').write(h)
