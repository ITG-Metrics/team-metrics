"""iPhone screens for "Keep your phone on its own data" in 0.4 (Dillon, Jan 2, from a video of a supervisor's phone). Redrawn: made-up meter name and address.
python3 tools/lessons/phone_data.py -> training-img/xm/p/ip-*.jpg"""
import asyncio,io,os
from PIL import Image
from playwright.async_api import async_playwright
O='training-img/xm/p/'; IP,GW,MK='172.25.25.10','172.25.25.1','255.255.255.0'; NET='CGNDP3M-1234'
CH='<svg class="ch" viewBox="0 0 10 16"><path d="m2 2 6 6-6 6" fill="none" stroke="#6b6b70" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
CK='<svg class="ck" viewBox="0 0 24 24"><path d="m4 13 5.500 6L20 5" fill="none" stroke="#1e90ff" stroke-width="2.800" stroke-linecap="round" stroke-linejoin="round"/></svg>'
BK='<i class="rb"><svg viewBox="0 0 10 16"><path d="m8 2-6 6 6 6" fill="none" stroke="#fff" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/></svg></i>'
WF='<svg class="wf" viewBox="0 0 24 24"><path d="M2.500 9.500a13.500 13.500 0 0 1 19 0M6 13.200a8.500 8.500 0 0 1 12 0" fill="none" stroke="#fff" stroke-width="2.600" stroke-linecap="round"/><path d="m12 20-3.200-3.600a4.500 4.500 0 0 1 6.400 0z" fill="#fff"/></svg>'
LK='<svg class="lk" viewBox="0 0 24 24"><rect x="5" y="10.500" width="14" height="10.500" rx="2.500" fill="#fff"/><path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none" stroke="#fff" stroke-width="2.200"/></svg>'
IN='<svg class="inf" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9.500" fill="none" stroke="#1e90ff" stroke-width="1.700"/><path d="M12 10.800v6" stroke="#1e90ff" stroke-width="2.200" stroke-linecap="round"/><circle cx="12" cy="7.400" r="1.400" fill="#1e90ff"/></svg>'
def nav(t,r=''): return f'<div class="nav">{BK}<b>{t}</b>{r or "<span></span>"}</div>'
def R(n,v='',c=''): return f'<div class="r {c}"><span>{n}</span><em>{v}</em></div>'
def L(*a): return '<div class="l">'+''.join(a)+'</div>'
def info(cfg='',ip='',pop=''): return nav(NET)+'<h2>IPv4 Address</h2>'+L(R('Configure IP','Automatic'+CH,cfg),R('IP Address',IP+pop,ip),R('Subnet Mask',MK),R('Router',GW))
def man(ip,mk,gw,a='',b='',c='',save=''): return nav('Configure IPv4',save)+L(R('Automatic'),R('Manual',CK),R('BootP'))+'<h2>Manual IP</h2>'+L(R('IP Address',ip,a),R('Subnet Mask',mk,b),R('Router',gw,c))
S={'ip-info':'<div class="l top">'+f'<div class="r"><span>Wi-Fi</span><em><u></u></em></div><div class="r"><span>{CK}{NET}</span><em>{LK}{WF}<s class="bx">{IN}</s></em></div></div><h2>Networks</h2>'+L(R('Home-WiFi',LK+WF+IN),R('Other...')),
 'ip-copy':info(ip='bx',pop='<div class="pop">Copy</div>'),
 'ip-configure':info(cfg='bx'),
 'ip-manual':nav('Configure IPv4')+L(R('Automatic',CK),R('Manual','','bx'),R('BootP'))+'<div style="height:22px"></div>'+L(R('Client ID')),
 'ip-fill':man(IP,MK,f'<q>{GW}</q>','bx','bx'),
 'ip-router':man(IP,MK,GW.rsplit('.',1)[0]+'.<mark>1</mark>',c='bx',save='<b class="save bx">Save</b>')}
CSS='''*{box-sizing:border-box}body{margin:0;background:#000;font-family:Inter,sans-serif;color:#fff;letter-spacing:-.012em}.s{width:380px;background:#000;padding:12px 14px 18px;margin-bottom:14px;overflow:hidden}
.nav{display:grid;grid-template-columns:74px 1fr 74px;align-items:center;height:46px;margin-bottom:12px}.nav>b{text-align:center;font-size:17px;font-weight:600}.rb{width:38px;height:38px;border-radius:50%;background:#1f1f22;display:flex;align-items:center;justify-content:center}.rb svg{width:10px;margin-right:2px}.nav .save{justify-self:end;padding:8px 15px;border-radius:20px;background:#1f1f22;color:#1e90ff;font-size:16px}
h2{margin:18px 0 8px 16px;font-size:15px;font-weight:600;color:#98989f}.l{border-radius:22px;background:#1c1c1e}.r{position:relative;display:flex;align-items:center;justify-content:space-between;min-height:50px;margin:0 16px;border-top:1px solid #323236;font-size:17px}.l>.r:first-child{border:0}.r>span{display:flex;align-items:center;gap:10px}em{font-style:normal;color:#a3a3aa;display:flex;align-items:center;gap:9px;font-variant-numeric:tabular-nums}
.ch{width:8px}.ck{width:21px}.wf,.lk{width:20px}.lk{width:16px}.inf{width:27px;display:block}s{text-decoration:none;display:block;border-radius:50%}u{width:58px;height:27px;border-radius:14px;background:#30d158;position:relative}u:after{content:"";position:absolute;right:2px;top:2px;width:36px;height:23px;border-radius:12px;background:#fff}
.bx{outline:3px solid #ff8a1f}.r.bx{outline:0}.r.bx:after{content:"";position:absolute;inset:3px -12px;border:3px solid #ff8a1f;border-radius:14px}s.bx{outline-offset:4px}.r.bx em{color:#fff}q{quotes:none;color:#55555b}mark{background:#ff8a1f;color:#1d0d02;font-weight:700;padding:1px 5px;border-radius:5px;margin-left:-6px}
.pop{position:absolute;right:20px;top:-32px;padding:8px 18px;border-radius:18px;background:#4a4a50;color:#fff;font-size:15px;font-weight:500;z-index:3}.pop:after{content:"";position:absolute;left:50%;bottom:-7px;margin-left:-7px;border:7px solid transparent;border-bottom:0;border-top-color:#4a4a50}.top{margin-top:4px}'''
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':600,'height':900},device_scale_factor=2)
        await pg.set_content(f'<style>{CSS}</style>'+''.join(f'<div class="s" id="{k}">{v}</div>' for k,v in S.items())); await pg.wait_for_timeout(300)
        for k in S:
            i=Image.open(io.BytesIO(await (await pg.query_selector('#'+k)).screenshot())).convert('RGB'); i.save(O+k+'.jpg',quality=88,optimize=True,progressive=True); print(k,i.size,os.path.getsize(O+k+'.jpg')//1024,'KB')
        await b.close()
    i=Image.open(O+'data-mode.jpg'); i.crop((0,0,760,215)).save(O+'auto.jpg',quality=90,optimize=True)
asyncio.run(main())
