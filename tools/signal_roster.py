"""Writes data/signal-roster.json: the techs on Dillon's and Jim's team pages (newest metrics period),
with full names for matching XM users. The XM signal check script reads it; ingest.py reruns it."""
import json, os, re, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, 'tools'))
import set_data as S

def build():
    mj = json.load(open(os.path.join(ROOT, 'data', 'market.json'), encoding='utf-8'))
    full = {t['id']: t['name'] for m in mj['markets'].values() for t in m.get('roster', [])}
    techs = []
    for team, page, data in (('Dillon', 'index.html', 'dillon'), ('Jim', 'jim.html', 'jim')):
        html = open(os.path.join(ROOT, page), encoding='utf-8').read()
        m = re.search(r'SC\.names\s*=\s*(\{[^}]*\})', html)
        names = json.loads(m.group(1)) if m else {}
        raw = S.load(os.path.join(ROOT, 'data', f'{data}.js'))[1]['SC_RAW'][0]
        rows = raw.get('metrics') or []
        last = max(r['period_end'] for r in rows)
        for tid in sorted({r['tech_id'] for r in rows if r['period_end'] == last}):
            techs.append({'id': tid, 'team': team, 'name': full.get(tid) or names.get(tid) or tid, 'short': names.get(tid) or full.get(tid) or tid})
    return {'note': "Techs on Dillon's and Jim's team pages (newest metrics period). Written by tools/signal_roster.py.", 'techs': techs}

def write():
    path = os.path.join(ROOT, 'data', 'signal-roster.json')
    new = build()
    old = json.load(open(path, encoding='utf-8')) if os.path.exists(path) else None
    if old == new:
        return False
    json.dump(new, open(path, 'w', encoding='utf-8'), indent=1, ensure_ascii=False)
    return True

if __name__ == '__main__':
    print('changed' if write() else 'same')
    print(open(os.path.join(ROOT, 'data', 'signal-roster.json'), encoding='utf-8').read())
