"""Build the RF course's real-scan library (module 4.7).

tools/scan-cards.json   every card: status live | draft | rejected, text in en/es, curve ids or src keys
data/scan-archive.json  kept copy of every curve a card uses (data/signal-curves only keeps 14 days)
-> data/scan-library.json  live cards + their curves (what techs see)
-> data/scan-drafts.json   draft cards + their curves (the review page: training.html?review=1#realscans)

A card can have "img" (a photo shown once it is answered; imgAlt in en and es), used by r01.
A new card can name src/cmpsrc as tech|job|scan keys from data/signal-curves; the first build copies those
curves into the archive under neutral ids. Nothing about the tech, job, customer or address goes into the
library or drafts files.  Usage: python3 tools/build_scan_library.py
"""
import json, glob, os, datetime
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
P = lambda *a: os.path.join(R, *a)
spec = json.load(open(P('tools', 'scan-cards.json')))
arch = json.load(open(P('data', 'scan-archive.json'))) if os.path.exists(P('data', 'scan-archive.json')) else {}
raw = {}
for f in sorted(glob.glob(P('data', 'scan-pool', '*.json'))) + sorted(glob.glob(P('data', 'signal-curves', '*.json'))):
    raw.update(json.load(open(f))['scans'])   # the pool keeps teaching scans for good; signal-curves only 14 days

def grab(key, cid):
    if cid in arch: return cid
    v = raw.get(key)
    if not v: raise SystemExit(f'curve {key} not in data/scan-pool or data/signal-curves and not archived as {cid}')
    c = {'v': v['cs'] if 'cs' in v else v['ig']}
    for k in ('ds', 'us'):
        if v.get(k): c[k] = v[k]
    arch[cid] = c
    return cid

for c in spec['cards']:
    if c.get('src') and not c.get('curve'): c['curve'] = grab(c['src'], c['id'] + 'a')
    if c.get('cmpsrc') and not c.get('cmp'): c['cmp'] = grab(c['cmpsrc'], c['id'] + 'b')
    for k in ('src', 'cmpsrc'): c.pop(k, None)
    for L in ('en', 'es'):
        x = c[L]; assert x['t'] and x['q'] and len(x['o']) == 4 and x['a'], (c['id'], L)
        if c.get('cmp'): assert x.get('cmpT'), (c['id'], L)
    assert 0 <= c['ok'] < 4 and c['kind'] in ('cs', 'ig') and c['status'] in ('live', 'draft', 'rejected'), c['id']

def out(status, fn):
    cards = [{k: v for k, v in c.items() if k != 'status'} for c in spec['cards'] if c['status'] == status]
    used = sorted({c[k] for c in cards for k in ('curve', 'cmp') if c.get(k)})
    json.dump({'built': datetime.date.today().isoformat(), 'cards': cards, 'curves': {k: arch[k] for k in used}},
              open(P('data', fn), 'w'), ensure_ascii=False, separators=(',', ':'))
    return len(cards)
json.dump(spec, open(P('tools', 'scan-cards.json'), 'w'), ensure_ascii=False, indent=1)
json.dump(arch, open(P('data', 'scan-archive.json'), 'w'), separators=(',', ':'))
print('live', out('live', 'scan-library.json'), '· drafts', out('draft', 'scan-drafts.json'),
      '· rejected', sum(c['status'] == 'rejected' for c in spec['cards']), '· curves archived', len(arch))
