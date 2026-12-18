"""Keep interesting XM scans for the RF course's real-scan library (module 4.7).

data/signal-curves only keeps 14 days. Each time a signal check file comes in, tools/ingest.py calls pool_day(),
which tags every scan of that day and copies the jobs worth teaching from (and every scan on those jobs, so tap vs
inside and before/after pairs stay together) to data/scan-pool/<day>.json, kept for good. Claude drafts cards from
the pool with tools/build_scan_library.py.
"""
import json, os, statistics as st

TEACH = {'suckout', 'rolloff', 'uptilt', 'hot_tap', 'low_inside', 'nosignal', 'ingress', 'hightx', 'lowsnr', 'echo', 'drop_inside'}


def place(loc):
    l = loc.replace('MHT-', '')
    return 'tap' if l == 'Tap' else 'gb' if l == 'Ground Block' else 'in'


def tags(v, loc, s):
    t, f = [], {}
    if 'cs' in v:
        sc = [p for p in v['cs'] if 105 <= p[0] <= 630]
        if len(sc) >= 10:
            lv = sorted(p[1] for p in sc); top = lv[int(len(lv) * .75)]
            rd = [p for p in sc if p[1] > top - 15]
            lo = [p[1] for p in rd if p[0] < 200]; hi = [p[1] for p in rd if p[0] >= 540]
            avg = st.mean(p[1] for p in rd); tilt = (st.median(hi) - st.median(lo)) if lo and hi else None
            f = {'avg': round(avg, 1), 'tilt': None if tilt is None else round(tilt, 1), 'n': len(rd), 'of': len(sc)}
            so = [sc[i][0] for i in range(3, len(sc) - 3)
                  if st.median([p[1] for p in sc[max(0, i - 8):i - 1] + sc[i + 2:i + 9]]) - sc[i][1] >= 6 and sc[i][1] > top - 30]
            run = best = 0
            for a, b in zip(so, so[1:]):
                run = run + 1 if b - a <= 6.5 else 0; best = max(best, run)
            if best >= 2 and avg > -35: t.append('suckout')
            if avg < -35: t.append('nosignal')
            if tilt is not None and avg > -35 and tilt <= -8: t.append('rolloff')
            if tilt is not None and tilt >= 9: t.append('uptilt')
            p = place(loc)
            if p == 'tap' and avg > 15: t.append('hot_tap')
            if p == 'in' and -35 < avg < -10: t.append('low_inside')
            if p == 'tap' and 3 <= avg <= 12 and tilt is not None and abs(tilt) < 3 and len(rd) > .9 * len(sc): t.append('clean_tap')
    if 'ig' in v:
        b = [p for p in v['ig'] if 5 <= p[0] <= 42]
        if b and max(p[1] for p in b) - st.median(p[1] for p in b) >= 15 and max(p[1] for p in b) > -30: t.append('ingress')
    if s.get('txMax', 0) >= 50: t.append('hightx')
    if s.get('snr') is not None and s['snr'] < 30: t.append('lowsnr')
    if s.get('icfr', 0) >= 5 or s.get('mtr', -99) > -15: t.append('echo')
    return t, f


def pool_day(root, day, rows, curves):
    """rows: that day's signal.json jobs; curves: {tech|job|i: {cs, ig, ds, us}}. Writes data/scan-pool/<day>.json."""
    keep, cleans = {}, 0
    for tid, job, typ, sc in (r[:4] for r in rows):
        sc_tags = []
        for i, x in enumerate(sc):
            k = f'{tid}|{job}|{i}'
            if k in curves:
                t, f = tags(curves[k], x[1], x[3] if len(x) > 3 else {})
                sc_tags.append((i, k, x, t, f))
        # a drop of 10+ dB from the tap / ground block to inside on the same job
        out = [s for s in sc_tags if place(s[2][1]) != 'in' and 'avg' in s[4]]
        for s in sc_tags:
            if place(s[2][1]) == 'in' and 'avg' in s[4] and out and max(o[4]['avg'] for o in out) - s[4]['avg'] >= 10:
                s[3].append('drop_inside')
        teach = any(set(s[3]) & TEACH for s in sc_tags)
        clean = not teach and cleans < 3 and any('clean_tap' in s[3] for s in sc_tags)
        if not (teach or clean):
            continue
        cleans += clean
        ing = any('ingress' in s[3] for s in sc_tags)
        for i, k, x, t, f in sc_tags:
            if 'cs' not in curves[k] and not ing:
                continue   # ingress traces only on jobs that show ingress (keeps the pool small)
            keep[k] = dict(curves[k], loc=x[1], min=x[2], jt=typ, s=x[3] if len(x) > 3 else {}, tags=t, f=f)
    d = os.path.join(root, 'data', 'scan-pool')
    os.makedirs(d, exist_ok=True)
    path = os.path.join(d, day + '.json')
    json.dump({'note': 'Scans worth teaching from, kept for the RF course scan library. Written by tools/ingest.py (tools/scan_pool.py).', 'scans': keep},
              open(path, 'w', encoding='utf-8'), separators=(',', ':'))
    return path, len(keep)
