"""Full English voiceover script, one block per recording. Rules: claude/voiceover-rules.md (no lesson numbers, no titles, no position words).
OV = the text to record where it differs from the script card in training.html. Everything else comes from the page. Usage: build_en.py out.txt"""
import re,html,sys,os
HERE=os.path.dirname(os.path.abspath(__file__));PAGE=open(os.path.join(HERE,'../../training.html')).read()
OV={}
for b in re.split(r'^@@',open(os.path.join(HERE,'en_new.txt')).read(),flags=re.M)[1:]:
    k,t=b.split('\n',1);OV[k.strip()]=re.sub(r'\n{2,}','\n\n',t.strip())
AL={'impairments':'imp','localize':'loc','realscans':'rsx'}
ORDER=[('Get started','start uniform ladder maps tools stock score xm-setup xm-home'),('How cable works','basics decibel rx-tx talk quality s3-ride equip xm-jobs xm-docsis'),
('Build it right','drop bond bond-1 bond-2 bond-3 bond-4 bond-5 bond-6 qcx ug mdu moca xm-drop'),('Read the meter','windows tap scan split iscan pht xm-spectrum xm-ofdm xm-ingress xm-settings'),
('Troubleshoot','impairments localize pixel upstream fdx wifi wifical calls realscans xm-speed'),('Close it out','leave quiz'),
('Advanced','adv-fec adv-reflect adv-cause adv-intermit adv-leak adv-node adv-ip adv-latency adv-wifi adv-plant adv-fdx adv-air adv-cases xm-maint'),
('Expert','exp-math exp-ofdm exp-upstream exp-preeq exp-funnel exp-match exp-amps exp-temp exp-pnm exp-drills'),('Field tools page','toolbox')]
def text(k):
    if k in OV: return OV[k]
    b=re.search(r'<div class="script" id="s-'+re.escape(AL.get(k,k))+r'">(.*?)</div>',PAGE,re.S)[1]
    b=re.sub(r'<span class="lbl">.*?</span>','',b,flags=re.S);t=html.unescape(re.sub(r'<[^>]+>','',re.sub(r'</p>\s*','\n\n',b))).strip()
    return t.replace('’',"'").replace('“','"').replace('”','"')
def title(k):
    m=re.search(r'id="m-'+re.escape(k)+r'" data-title="([^"]*)"',PAGE)
    return html.unescape(m[1]) if m else {'s3-ride':'3D scene: ride the signal','toolbox':'Field tools'}.get(k,'Bonding clip '+k[-1])
if __name__=='__main__':
    n=sum(len(i.split()) for _,i in ORDER);out=['CABLE ACADEMY · ALL VOICEOVERS · ENGLISH','Prepared Dec 24, 2026 · %d recordings'%n,'','HOW TO SPLIT THIS FILE','- Each recording starts with a line "=== FILE: <name> ===" and ends with "=== END ===".','- Make one separate audio file per block, named exactly as the FILE line says.','- Use the same voice and speed for every block.','- Read only the text between those two lines. Do not read the FILE or END lines, or the lines that start with #.','- [pause] means a short pause of about one second. Do not read the word "pause".','- Read numbers the way they are written in words.','- Do not add a title, a number or an introduction to any recording.','']
    tot=0
    for g,ids in ORDER:
        out+=['','# '+'-'*10+' '+g.upper()+' '+'-'*10,'']
        for k in ids.split():
            t=text(k);tot+=len(t.split());out+=['# '+title(k),'=== FILE: %s.mp4 ==='%k,re.sub(r'\n\n+','\n[pause]\n',t),'=== END ===','']
    open(sys.argv[1],'w').write('\n'.join(out));print(n,'recordings',tot,'words, about',round(tot/146),'min')
