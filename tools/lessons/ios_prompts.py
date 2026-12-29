"""Redraws the blurry iPhone permission screens (training-img/xm/settings.jpg) as crisp pictures. Same words as the original; the map streets are made up.
python3 tools/lessons/ios_prompts.py OUTDIR -> ios-location.png, ios-network.png, ios-settings.png"""
import sys,asyncio
from playwright.async_api import async_playwright
OUT=sys.argv[1]
I=dict(loc='<path d="M20 4 4 11l7 2 2 7z" fill="#fff"/>',net='<g fill="none" stroke="#fff" stroke-width="1.6"><circle cx="12" cy="12" r="8"/><ellipse cx="12" cy="12" rx="3.6" ry="8"/><path d="M4.6 9h14.8M4.6 15h14.8"/></g>',
siri='<circle cx="12" cy="12" r="8.5" fill="#1b1b2b"/><path d="M5 12c3-6 5 6 7 0s4 6 7 0" fill="none" stroke="#6fd3ff" stroke-width="1.8"/><path d="M5 12c3 5 5-5 7 0s4-5 7 0" fill="none" stroke="#ff5fa8" stroke-width="1.5"/>',
note='<rect x="5" y="7" width="12" height="12" rx="3" fill="none" stroke="#fff" stroke-width="2"/><circle cx="17.5" cy="6.8" r="3.2" fill="#fff"/>',
gear='<g fill="none" stroke="#d8d8dc" stroke-width="1.8"><circle cx="12" cy="12" r="3.2"/><circle cx="12" cy="12" r="6.6"/><path d="M12 3v2.6M12 18.400v2.6M3 12h2.600M18.400 12H21M5.600 5.600l1.900 1.900M16.500 16.500l1.900 1.900M5.600 18.400l1.900-1.900M16.500 7.500l1.900-1.900"/></g>',
cell='<g fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round"><path d="M12 11v9M8.600 14a4.800 4.800 0 1 1 6.800 0M6 16.500a8.300 8.300 0 1 1 12 0"/></g><circle cx="12" cy="10.500" r="1.700" fill="#fff"/>')
def row(ic,bg,name,end,sub='',dim=0): return f'<div class="r{" dim" if dim else ""}"><i style="background:{bg}"><svg viewBox="0 0 24 24">{I[ic]}</svg></i><div class="n"><span>{name}{f"<small>{sub}</small>" if sub else ""}</span>{end}</div></div>'
CH='<svg class="ch" viewBox="0 0 10 16"><path d="m2 2 6 6-6 6" fill="none" stroke="#77777d" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/></svg>'
SW='<b class="sw"></b>'
road=''.join(f'<path d="M{x} 0V180"/>' for x in(18,58,92,126,160,194,228,262))+''.join(f'<path d="M0 {y}H300"/>' for y in(24,52,148))+'<path d="M228 100H300"/>'
MAP=f'<svg class="map" viewBox="0 0 300 180" preserveAspectRatio="xMidYMid slice"><rect width="300" height="180" fill="#2b2c30"/><rect x="232" y="104" width="68" height="40" fill="#22362f"/><g stroke="#45474d" stroke-width="5" fill="none">{road}</g><circle cx="160" cy="92" r="24" fill="#3478f6" opacity=".22"/><circle cx="160" cy="92" r="10" fill="#fff"/><circle cx="160" cy="92" r="7.500" fill="#3478f6"/></svg>'
H=f'''<style>*{{box-sizing:border-box}}body{{margin:0;font-family:Inter,sans-serif;background:#101114;-webkit-font-smoothing:antialiased}}
.p{{width:380px;height:560px;display:flex;align-items:center;justify-content:center;background:radial-gradient(circle at 50% 40%,#1c1e22,#0c0d10)}}
.a{{width:300px;border-radius:16px;overflow:hidden;background:#2a2a2d;color:#fff;text-align:center;position:relative}}.a h1{{margin:22px 20px 8px;font-size:19px;line-height:1.28;font-weight:600;letter-spacing:-.02em}}.a p{{margin:0 20px 18px;font-size:14.500px;line-height:1.35;color:#e8e8ec;letter-spacing:-.01em}}
.map{{display:block;width:100%;height:172px}}.pr{{position:absolute;left:12px;margin-top:10px;padding:6px 12px;border-radius:16px;background:#1b2c4a;color:#5ea1ff;font-size:13px;font-weight:500}}
.b{{display:flex;align-items:center;justify-content:center;height:50px;border-top:1px solid #434347;color:#4a9bff;font-size:18px;letter-spacing:-.02em;position:relative}}.two{{display:grid;grid-template-columns:1fr 1fr}}.two .b+.b{{border-left:1px solid #434347}}
.hit{{font-weight:600}}.hit:after{{content:"";position:absolute;inset:3px;border:3px solid #35b6f0;border-radius:9px}}
.s{{width:560px;height:560px;padding:0 30px;display:flex;flex-direction:column;justify-content:center;background:radial-gradient(circle at 50% 40%,#1c1e22,#0c0d10)}}.s h2{{margin:0 0 9px 18px;font-size:15px;font-weight:400;color:#98989f;letter-spacing:.01em}}.l{{border-radius:13px;background:#242427;color:#fff;overflow:hidden}}
.r{{display:flex;align-items:center;gap:15px;padding-left:16px;height:64px}}.r i{{flex:none;width:36px;height:36px;border-radius:9px;display:flex;align-items:center;justify-content:center}}.r i svg{{width:28px}}.n{{flex:1;display:flex;align-items:center;justify-content:space-between;height:100%;padding-right:16px;border-top:1px solid #3b3b40;font-size:20px;letter-spacing:-.02em}}.r:first-child .n{{border:0}}.n small{{display:block;margin-top:2px;font-size:14px;color:#98989f}}.dim .n span{{color:#77777d}}.dim .sw,.dim i{{opacity:.5}}
.v{{display:flex;align-items:center;gap:10px;color:#a5a5ad}}.ch{{width:10px}}.sw{{width:56px;height:34px;border-radius:17px;background:#34c759;position:relative}}.sw:after{{content:"";position:absolute;right:2px;top:2px;width:30px;height:30px;border-radius:50%;background:#fff}}
.h{{outline:3px solid #35b6f0;outline-offset:6px;border-radius:6px}}.sw.h{{border-radius:17px;outline-offset:4px}}</style>
<div class="p" id="ios-location"><div class="a"><h1>Allow “XM Beta” to use your location?</h1><p>This app will use your location to auto select jobs based on proximity and to geolocate your meter readings.</p><span class="pr">➤ Precise: On</span>{MAP}<div class="b">Allow Once</div><div class="b hit">Allow While Using App</div><div class="b">Don’t Allow</div></div></div>
<div class="p" id="ios-network"><div class="a"><h1>“XM Beta” would like to find and connect to devices on your local network.</h1><p>This app will be able to discover and connect to devices on the networks you use.</p><div class="two"><div class="b">Don’t Allow</div><div class="b hit">OK</div></div></div></div>
<div class="s" id="ios-settings"><h2>ALLOW XM TO ACCESS</h2><div class="l">{row('loc','#1f7bf2','Location',f'<div class="v h">While Using {CH}</div>')}{row('net','#1f7bf2','Local Network','<b class="sw h"></b>')}{row('siri','#111118','Siri &amp; Search',CH)}{row('note','#eb4d3d','Notifications',CH,'Off')}{row('gear','#6e6e74','Background App Refresh',SW,'',1)}{row('cell','#34c759','Cellular Data',SW)}</div></div>'''
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':700,'height':1800},device_scale_factor=2.5); await pg.set_content(H); await pg.wait_for_timeout(400)
        for i in('ios-location','ios-network','ios-settings'): await (await pg.query_selector('#'+i)).screenshot(path=f'{OUT}/{i}.png')
        await b.close()
asyncio.run(main())
