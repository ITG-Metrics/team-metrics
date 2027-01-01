#!/usr/bin/env python3
"""data/kudos.json: each tech's newest good comments from promoters, for "What customers said" on Homerun (Dillon, Jan 1, 2027).

The surveys in data/<team>.js start over every fiscal month; this list doesn't, so a tech always has something real to read.
ingest.py calls update() on every Medallia file. Good = scored 9 or 10, a real sentence, about the tech or his work, no complaint in it.
By hand, from a JSON list of survey rows: python3 tools/kudos.py rows.json
"""
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PATH = os.path.join(ROOT, 'data', 'kudos.json')
KEEP = 6      # per tech; Homerun shows 3

GOOD = re.compile(r"profes|polite|knowledg|\bkind\b|friendly|courte|explain|helpful|respect|patient|caring|attentive|thorough|efficient|\bon time\b|punctual|prompt|quick|\bfast\b|"
                  r"excel|excep|great|amazing|wonderful|phenomenal|\bbest\b|above and beyond|went beyond|impress|pleasant|gracious|competent|personable|diligent|precis|worked (really|extra) hard|"
                  r"\bnice\b|identif|amable|r[aá]pid|puntual|resolvi|recomi|buen trat|muy buen|cuidado|encant", re.I)
# says something specific about how he works, so it counts even when it's short or doesn't say "technician"
STRONG = re.compile(r"profes|polite|knowledg|courte|friendly|respect|patient|attentive|thorough|efficient|punctual|puntual|\bon time\b|explain|diligent|precis|proficient|amable|concerned about", re.I)
WHO = re.compile(r"\btech|technic|technit|t[eé]cnic|\b(he|him|his)\b|install|gentlem|worker|young man|\bguy\b|muchacho|mec[aá]nico|\b(su|el) trabajo|fue (muy|un)|mr\.? ", re.I)
BAD = re.compile(r"\bbut\b|however|disappoint|unfortunat|\bwait(ed|ing)?\b|\bslow\b|\bworst\b|terribl|horribl|\bbad\b|\bwish\b|sorry (for|about|to)|\bnever\b|\blate\b|at&t|complain|frustrat|telephone rep|"
                 r"\bpero\b|lament|\bmalo?\b|demor|revise to", re.I)

# Picked by hand (Dillon, Jan 1): kept although the filter says no. Newer good comments push them down like any other.
PICKED = {
    'I04A': [
        {'id': '2220664300', 'date': '2026-12-29', 'score': '10', 'text': 'The technician was very courteous and polite. Easy fix.'},   # only the part about him; the rest is about the wait
        {'id': '2216404261', 'date': '2026-12-04', 'score': '10', 'text': 'Excellent service!'},   # "for now", he has few written comments
    ],
}


def good(score, comment):
    c = ' '.join(str(comment or '').split())
    try:
        if float(score) < 9:
            return False
    except (TypeError, ValueError):
        return False
    if BAD.search(c):
        return False
    if len(c) >= 24 and len(c.split()) >= 4 and STRONG.search(c):
        return True
    return len(c) >= 35 and len(c.split()) >= 6 and bool(GOOD.search(c)) and bool(WHO.search(c))


def trim(c, n=240):
    c = ' '.join(c.split())
    if len(c) > n:
        c = c[:n].rsplit(' ', 1)[0].rstrip(' ,.;') + '…'
    return c[:1].upper() + c[1:]


def update(rows, off=(), path=PATH):
    """Adds survey rows (date, tech_id, survey_id, score, comment). Returns how many good comments are kept."""
    try:
        cur = json.load(open(path, encoding='utf-8'))['techs']
    except (OSError, ValueError, KeyError):
        cur = {}
    by = {t: {k['id']: k for k in ks} for t, ks in cur.items()}
    for r in rows:
        t = r['tech_id'].strip().upper()
        if good(r['score'], r['comment']):
            by.setdefault(t, {})[r['survey_id']] = {'id': r['survey_id'], 'date': r['date'], 'score': str(int(float(r['score']))), 'text': trim(r['comment'])}
    for t, ks in PICKED.items():
        by.setdefault(t, {}).update({k['id']: k for k in ks})
    out = {t: sorted(ks.values(), key=lambda k: (k['date'], k['id']), reverse=True)[:KEEP] for t, ks in sorted(by.items()) if t not in off}
    with open(path, 'w', encoding='utf-8') as f:
        json.dump({'note': 'Newest good promoter comments per tech. Written by tools/kudos.py.', 'techs': out}, f, ensure_ascii=False, indent=0)
        f.write('\n')
    return sum(map(len, out.values()))


if __name__ == '__main__':
    print(update(json.load(open(sys.argv[1], encoding='utf-8')), off={'7026', '7189', 'I0QS', 'I0A2'}), 'kept')
