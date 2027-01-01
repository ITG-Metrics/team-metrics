#!/usr/bin/env python3
"""Take the Tampermonkey CSVs dropped in inbox/ and merge them into the site data.

Run by .github/workflows/inbox.yml whenever a file lands in inbox/ (also works by hand):
    python3 tools/ingest.py inbox/

Files it understands (recognized by name):
  ontrac_pull_through_<date>*.csv   BP-Ontrac Team Metrics pull -> both team pages (metrics, weekly,
                                    daily (month-to-date per day, script 0.1.6+), last 30 days, prev_pull, snapshot line), market leaders table and
                                    data/market.json (Tech Metrics page)
  medallia_surveys_<date>*.csv      Medallia tNPS surveys -> both team pages' Feedback
  qc_progress_<date>*.csv           Catalyst QC progress -> both team pages' Monthly QCs
  repeats_locked_<date>*.json       NSR FTR Detail repeats from the Tampermonkey script 0.2.0+, account numbers
                                    already locked with the site passcode -> both team pages' Repeats tab
  itg_report_<Market>_<date>.json   the Shift Calendar site's Performance & Metrics report (Tampermonkey rankings
                                    mirror) -> data/itg/<Market>.json (every report kept, shown as-is on the Tech
                                    Metrics page) and the market roster in data/market.json (adds and supervisor moves
                                    follow their report; nobody is removed)

Refused on purpose:
  ftr_repeats_*.csv / anything with an account number column -> customer account numbers must never be
                                    committed; send repeats to Claude instead (it locks them).
  roster_*.csv                      roster changes need a person to look them over; send to Claude.

Every file is checked before anything is written. A file that fails a check changes nothing and the
reason is written to inbox/LAST_RUN.md (the run also ends with an error so GitHub shows a red X).
Processed and refused files are removed from inbox/.
"""
import csv
import datetime as dt
import glob
import io
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, 'tools'))
import set_data as S  # noqa: E402
import kudos  # noqa: E402

TEAMS = {'27746': 'dillon', '28717': 'jim'}
MARKETS = {'28718': 'Broward', '28716': 'Dade'}
EXCLUDE = {'7026', '7189', 'I0QS', 'I0A2'}   # never shown (7189 termed Nov 23; I0QS, I0A2 termed Dec 2026: take a number out if ITG gives it to someone new)
NOT_ON = {'jim': {'7044'}}         # 7044 moved back to Dillon's team (Dec 5; was on Jim's from Nov 10)
CHECK = ['total_jobs', 'tnps_surveys', 'ftr_total_jobs', 'ftr_fail_jobs', 'promoters', 'detractors', 'tu_eligible', 'tu_result']
MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
QC_WHO = {'dillon': 'Dillon Defaria (and Jim Blanco Mitchell for 7044)', 'jim': 'Jim Blanco Mitchell'}


class Bad(Exception):
    pass


def now_et():
    # The sites' dates are Eastern time.
    from zoneinfo import ZoneInfo
    return dt.datetime.now(ZoneInfo('America/New_York'))


def today():
    return now_et().date()


def nice(d):
    if isinstance(d, str):
        d = dt.date.fromisoformat(d)
    return f'{MON[d.month - 1]} {d.day}, {d.year}'


def fiscal_start(iso):
    d = dt.date.fromisoformat(iso)
    if d.day >= 22:
        return dt.date(d.year, d.month, 22).isoformat()
    y, m = (d.year, d.month - 1) if d.month > 1 else (d.year - 1, 12)
    return dt.date(y, m, 22).isoformat()


def fiscal_end(iso):
    s = dt.date.fromisoformat(fiscal_start(iso))
    y, m = (s.year, s.month + 1) if s.month < 12 else (s.year + 1, 1)
    return dt.date(y, m, 21).isoformat()


def num(v):
    try:
        x = float(str(v or '').replace(',', '').replace('%', '').strip() or 0)
        return x if x == x and abs(x) != float('inf') else 0.0   # BP-Ontrac sends NaN for a rate with nothing under it (Dec 27)
    except ValueError:
        return 0.0


def read_csv(path):
    raw = open(path, 'rb').read().decode('utf-8-sig')
    rows = list(csv.DictReader(io.StringIO(raw)))
    cols = list(rows[0].keys()) if rows else (next(csv.reader(io.StringIO(raw)), []) or [])
    return rows, cols


def write_rows(cols, rows):
    """set_data reads CSV files, so hand it a temp CSV."""
    import tempfile
    f = tempfile.NamedTemporaryFile('w', suffix='.csv', delete=False, newline='', encoding='utf-8')
    w = csv.DictWriter(f, fieldnames=cols, lineterminator='\n', extrasaction='ignore')
    w.writeheader()
    w.writerows(rows)
    f.close()
    return f.name


def same_period(a, b):
    # qc_month_period differs only in its sync time when the QCs didn't change
    strip = lambda rs: [{k: v for k, v in r.items() if k != 'synced'} for r in rs]  # noqa: E731
    return strip(a) == strip(b)


class Page:
    """One data file (data/<team>.js), loaded once, saved once at the end."""
    def __init__(self, team):
        self.path = os.path.join(ROOT, 'data', team + '.js')
        self.team = team
        _, parts = S.load(self.path)
        self.raw = parts['SC_RAW'][0]
        self.stamp = parts['SC_STAMP'][0]
        self.sets = {}
        self.new_stamp = None

    def rows(self, key):
        return self.sets.get(key, self.raw.get(key, []))

    def cols(self, key):
        rs = self.raw.get(key) or []
        return list(rs[0].keys()) if rs else []

    def save(self):
        # Leave datasets that came out the same alone, so a file already on the site changes nothing.
        self.sets = {k: v for k, v in self.sets.items() if [dict(r) for r in v[1]] != [dict(r) for r in self.raw.get(k, [])]}
        if 'qc_month_period' in self.sets and 'qc_month' not in self.sets and same_period(self.sets['qc_month_period'][1], self.raw.get('qc_month_period', [])):
            del self.sets['qc_month_period']
        if self.new_stamp and self.stamp.startswith(f'Snapshot of {self.new_stamp[0]} to {self.new_stamp[1]},') and not self.sets:
            self.new_stamp = None
        if not self.sets and not self.new_stamp:
            return False
        args = []
        tmp = []
        for k, (cols, rows) in self.sets.items():
            if k == 'repeats_lock':   # a JSON list, not CSV rows
                import tempfile
                fd, p = tempfile.mkstemp(suffix='.json'); os.close(fd)
                json.dump(rows, open(p, 'w', encoding='utf-8'))
            else:
                p = write_rows(cols, rows)
            tmp.append(p)
            args.append(f'{k}={p}')
        if self.new_stamp:
            args += ['--stamp'] + list(self.new_stamp)
        S.main([self.path] + args)
        for p in tmp:
            os.unlink(p)
        return True


# ------------------------------------------------------------------ BP-Ontrac
def do_ontrac(path, pages, state, log):
    rows, cols = read_csv(path)
    need = {'team_id', 'period_kind', 'period_start', 'period_end', 'period_label', 'tech_id'} | set(CHECK)
    if not rows or not need <= set(cols):
        raise Bad('this is not a BP-Ontrac pull from the Tampermonkey script (columns missing).')
    # 1. Totals check, the same one the script does: each period's techs must add up to BP-Ontrac's Totals row.
    per = {}
    for r in rows:
        per.setdefault((r['team_id'], r['period_kind'], r['period_start'], r['period_end']), []).append(r)
    for k, rs in per.items():
        tot = [r for r in rs if r['tech_id'] == '_team']
        if len(tot) != 1:
            raise Bad(f'team {k[0]} {k[1]} {k[2]}–{k[3]} has no Totals row.')
        for c in CHECK:
            s = sum(num(r[c]) for r in rs if r['tech_id'] != '_team')
            if abs(s - num(tot[0][c])) > 1e-6:
                raise Bad(f'team {k[0]} {k[2]}–{k[3]}: {c} adds up to {s:g} but BP-Ontrac\'s Totals say {tot[0][c]}.')
    month_rows = [r for r in rows if r['period_kind'] == 'month']
    if not month_rows:
        raise Bad('no fiscal month in this pull (tick the month in the script).')
    through = max(r['period_end'] for r in month_rows)

    # 2. Team pages.
    for team_id, who in TEAMS.items():
        new = [r for r in rows if r['team_id'] == team_id and r['tech_id'] != '_team' and r['tech_id'] not in EXCLUDE
               and r['tech_id'] not in NOT_ON.get(who, set())
               and not all(num(r[c]) == 0 for c in ('tu_eligible', 'tnps_surveys', 'ftr_total_jobs'))]
        if not new:
            log.append(f'- {who.title()}: not in this pull, left as it was.')
            continue
        pg = pages[who]
        MC = pg.cols('metrics')
        proj = lambda r: {c: r.get(c, '') for c in MC}  # noqa: E731
        old = pg.rows('metrics')
        nm = [proj(r) for r in new if r['period_kind'] == 'month']
        starts = {r['period_start'] for r in nm}
        # A "(to date)" month older than the pull's months that the pull doesn't close would keep partial numbers.
        open_old = {r['period_start'] for r in old if r['period_label'].endswith('(to date)')}
        stale = sorted(s for s in open_old if s not in starts and nm and s < min(starts))
        if stale:
            raise Bad(f'{who.title()}: the fiscal month starting {stale[0]} is still "(to date)" on the site, and this pull '
                      'doesn\'t include it closed. Pull again with "Also last closed fiscal month" ticked.')
        if len(nm):
            # sanity: about as many techs as the month had before
            for s in starts:
                before = sum(1 for r in old if r['period_start'] == s)
                after = sum(1 for r in nm if r['period_start'] == s)
                if before >= 4 and after < before * 0.6:
                    raise Bad(f'{who.title()}: only {after} techs for the month starting {s} (the site has {before}). '
                              'The pull looks incomplete.')
            old_open = [r for r in old if r['period_label'].endswith('(to date)')]
            new_open_end = max((r['period_end'] for r in nm if r['period_label'].endswith('(to date)')), default='')
            if old_open and (not new_open_end or max(r['period_end'] for r in old_open) < new_open_end):
                pg.sets['prev_pull'] = (MC, [dict(r) for r in old_open])   # "change since the last update"
            merged = [r for r in old if r['period_start'] not in starts] + nm
            merged.sort(key=lambda r: (r['period_start'], r['tech_id']))
            pg.sets['metrics'] = (MC, merged)
        l30 = [proj(r) for r in new if r['period_kind'] == 'last30']
        if l30:
            old_top, new_top = top_tech(pg.rows('last30')), top_tech(l30)
            pg.sets['last30'] = (pg.cols('last30') or MC, sorted(l30, key=lambda r: r['tech_id']))
            if old_top != new_top:
                log.append(f'- {who.title()}: top tech (last 30 days) changed from {old_top or "no winner"} to {new_top or "no winner"}.')
        nw = [proj(r) for r in new if r['period_kind'] == 'week']
        if nw:
            ws = {r['period_start'] for r in nw}
            allw = [r for r in pg.rows('weekly') if r['period_start'] not in ws] + nw
            keep = sorted({r['period_start'] for r in allw})[-9:]
            allw = [r for r in allw if r['period_start'] in keep]
            allw.sort(key=lambda r: (r['period_start'], r['tech_id']))
            pg.sets['weekly'] = (pg.cols('weekly') or MC, allw)
        # Dec 15: for the Daily FTR/tNPS view, one fiscal-month-to-date range per day for the last 14 days (script 0.1.6,
        # kind 'mtd'). Older scripts sent 'wtd' (0.1.5) or single 'day' rows (0.1.4); the page only draws 'mtd'.
        # Each pull that has them replaces the days it covers; a pull without them keeps the set. Dec 27: earlier days stay
        # (35 days back, techs still on this team), because BP-Ontrac can run days behind and the Daily tab shows the last
        # 14 days that have jobs.
        DK = ('mtd', 'wtd', 'day')
        nd = [proj(r) for r in new if r['period_kind'] in DK]
        # the Totals row of each day too: it tells the page which days were pulled (an empty day has only this row)
        nd += [proj(r) for r in rows if r['team_id'] == team_id and r['period_kind'] in DK and r['tech_id'] == '_team']
        if any(r['team_id'] == team_id and r['period_kind'] in DK for r in rows):
            mtd = lambda r: str(r.get('period_label', '')).startswith('MTD ')  # noqa: E731
            if any(mtd(r) for r in nd):
                days = sorted(r['period_end'] for r in nd)
                floor = (dt.date.fromisoformat(days[-1]) - dt.timedelta(days=34)).isoformat()
                team_ids = {r['tech_id'] for r in new} | {'_team'}
                nd += [r for r in pg.rows('daily') if mtd(r) and floor <= r['period_end'] < days[0] and r['tech_id'] in team_ids]
            nd.sort(key=lambda r: (r['period_end'], r['tech_id']))
            pg.sets['daily'] = (pg.cols('daily') or MC, nd)
        m = re.match(r'Snapshot of (.+?) to (.+?), made (.+?)\.', pg.stamp)
        frm = m.group(1) if m else nice(min(r['period_start'] for r in pg.rows('metrics')))
        pg.new_stamp = (frm, nice(through), nice(today()))
        log.append(f'- {who.title()}: BP-Ontrac through {nice(through)} — {len(nm)} month rows, {len(nw)} week rows, '
                   f'{len(nd)} day rows, {len(l30)} last-30-day rows.')

    # 3. Market leaders (team pages) and data/market.json (Tech Metrics page).
    mrows = [r for r in month_rows if r['team_id'] in MARKETS]
    if not mrows:
        log.append('- Markets: not in this pull, left as they were.')
        return
    mj = state['market_json']
    _, mparts = S.load(os.path.join(ROOT, 'data', 'market-leaders.js'))
    mk = state.get('market_csv') or mparts['SC_MARKET'][0]
    F = list(mk[0].keys())
    # Dec 5: the roster in market.json is the source of truth for supervisors (so a tech moved between teams follows the
    # roster); the previous market rows only fill in techs that aren't on a roster any more.
    sup = {}
    for m in mj['markets']:
        for t in mj['markets'][m]['roster']:
            sup.setdefault((m, t['id']), t['sup'])
    for r in mk:
        sup.setdefault((r['market'], r['tech_id']), r['supervisor'])
    nmk = []
    for r in mrows:
        m = MARKETS[r['team_id']]
        if r['tech_id'] in ('_team',) or r['tech_id'] in EXCLUDE:
            continue
        o = {c: r.get(c, '') for c in F}
        o['market'] = m
        o['supervisor'] = sup.get((m, r['tech_id']), '')
        nmk.append(o)
    starts = {(o['market'], o['period_start']) for o in nmk}
    outm = [r for r in mk if (r['market'], r['period_start']) not in starts] + nmk
    outm.sort(key=lambda r: (r['market'], r['period_start'], r['tech_id']))
    state['market_csv'] = outm

    SRC = ["total_jobs", "installs", "tcs", "tu_result", "tu_eligible", "tool_usage", "promoters", "detractors",
           "tnps_surveys", "tnps_rate", "ftr_fail_jobs", "ftr_total_jobs", "ftr_pct", "pht_pass_pct",
           "total_appts", "met_appts", "met_rate", "rework_rate", "repeat_rate"]
    mdy = lambda iso: f'{iso[5:7]}/{iso[8:10]}/{iso[:4]}'  # noqa: E731
    for team_id, m in MARKETS.items():
        if m not in mj['markets']:
            continue
        mm = mj['markets'][m]
        ids = {t['id'] for t in mm['roster']}
        months = {f"{x['start'][6:]}-{x['start'][:2]}-{x['start'][3:5]}": x for x in mm['months']}
        got = [r for r in mrows if r['team_id'] == team_id]
        for s in sorted({r['period_start'] for r in got}):
            rs = [r for r in got if r['period_start'] == s]
            tot = [r for r in rs if r['tech_id'] == '_team'][0]
            months[s] = {'label': tot['period_label'].replace(' (to date)', '').strip(), 'start': mdy(s), 'end': mdy(tot['period_end']),
                         'team': [num(tot[c]) for c in SRC],
                         'techs': {r['tech_id']: [num(r[c]) for c in SRC] for r in sorted(rs, key=lambda r: r['tech_id'])
                                   if r['tech_id'] in ids}}
        # a month nobody has a job in yet (first days after the 22nd) isn't added: the pages open on the newest month (Dec 27)
        mm['months'] = [months[k] for k in sorted(months) if months[k]['techs'] and months[k]['team'][0]][-6:]
        log.append(f'- {m} market: through {nice(through)}, {len(mm["months"][-1]["techs"])} techs this month.')
    mj['pulled'] = nice(through)   # last day the BP-Ontrac data covers
    mj['made'] = nice(today())      # day the site was updated (market page: "Data through …, updated …")
    state['market_changed'] = True


def top_tech(rows):
    """The banner's winner: 40+ jobs, 5+ surveys, all three targets met; best FTR, then tNPS, then jobs."""
    best = None
    for r in rows:
        jobs, sv = num(r.get('total_jobs')), num(r.get('tnps_surveys'))
        tu_e, ftr_t = num(r.get('tu_eligible')), num(r.get('ftr_total_jobs'))
        if jobs < 40 or sv < 5 or not tu_e or not ftr_t:
            continue
        tu = num(r.get('tu_result')) / tu_e * 100
        tn = (num(r.get('promoters')) - num(r.get('detractors'))) / sv * 100
        ftr = (ftr_t - num(r.get('ftr_fail_jobs'))) / ftr_t * 100
        if tu < 99.5 or tn < 95 or ftr < 93:
            continue
        k = (ftr, tn, jobs)
        if best is None or k > best[0]:
            best = (k, r['tech_id'])
    return best[1] if best else None


# ------------------------------------------------------------------ Medallia
def do_medallia(path, pages, log):
    rows, cols = read_csv(path)
    if not rows or not {'date', 'tech_id', 'team', 'survey_id', 'score', 'comment'} <= set(cols):
        raise Bad('this is not a Medallia surveys file from the Tampermonkey script (columns missing).')
    for r in rows:
        if not re.match(r'^\d{4}-\d{2}-\d{2}$', r['date']) or not r['survey_id'].strip():
            raise Bad(f'a row has a bad date or no survey ID (survey {r.get("survey_id")!r}, date {r.get("date")!r}).')
        try:
            sc = int(r['score'])
        except ValueError:
            raise Bad(f'survey {r["survey_id"]} has a score that isn\'t a number ({r["score"]!r}).')
        if not 0 <= sc <= 10:
            raise Bad(f'survey {r["survey_id"]} has a score of {sc}.')
    # Dec 21: the team comes from the site's own roster (data/signal-roster.json), not the file's label, so an older
    # copy of the Tampermonkey script that still files 7044 under Jim can't drop his surveys from Dillon's page.
    try:
        _ros = {str(t['id']).strip().upper(): t['team'] for t in json.load(open(os.path.join(ROOT, 'data', 'signal-roster.json'), encoding='utf-8')).get('techs', [])}
    except Exception:
        _ros = {}
    for r in rows:
        t = _ros.get(r['tech_id'].strip().upper())
        if t in ('Dillon', 'Jim'):
            r['team'] = t
    for team, who in (('Dillon', 'dillon'), ('Jim', 'jim')):
        nn = [r for r in rows if r['team'] == team]
        if not nn:
            continue
        pg = pages[who]
        old = pg.rows('feedback')
        by = {r['survey_id']: dict(r) for r in old}
        added = 0
        for r in nn:
            sid = r['survey_id'].strip()
            if sid not in by:
                added += 1
            keep_c = by.get(sid, {}).get('comment', '')
            by[sid] = {'date': r['date'], 'tech_id': r['tech_id'].strip(), 'survey_id': sid, 'score': str(int(r['score'])),
                       'comment': r['comment'] if r['comment'] else keep_c}
        newest = max(r['date'] for r in by.values())
        frm = fiscal_start(newest)   # the Feedback tab is this fiscal month
        off = NOT_ON.get(who, set()) | EXCLUDE   # Dec 19: drop surveys for a tech who isn't on this page (7044 on Jim's)
        out = sorted((r for r in by.values() if r['date'] >= frm and r['tech_id'] not in off), key=lambda r: (r['date'], int(re.sub(r'\D', '', r['survey_id']) or 0)), reverse=True)
        pg.sets['feedback'] = (['date', 'tech_id', 'survey_id', 'score', 'comment'], out)
        log.append(f'- {team}: surveys through {nice(newest)} — {added} new, {len(out)} this fiscal month.')

    n = kudos.update(rows, off=EXCLUDE)   # the good comments don't start over on the 22nd (Homerun, "What customers said")
    log.append(f'- Good customer comments kept for Homerun: {n}.')


# ------------------------------------------------------------------ Catalyst QC progress
def do_qc(path, pages, log):
    rows, cols = read_csv(path)
    if not rows or not {'date', 'tech_id', 'page', 'qc_type'} <= set(cols):
        raise Bad('this is not a QC progress file from the Tampermonkey script (columns missing).')
    m = re.search(r'(\d{4}-\d{2}-\d{2})', os.path.basename(path))
    ref = m.group(1) if m else max(r['date'] for r in rows)
    start, end = fiscal_start(ref), fiscal_end(ref)
    for team, who in (('Dillon', 'dillon'), ('Jim', 'jim')):
        nn = [r for r in rows if r['page'] == team and start <= r['date'] <= end]
        pg = pages[who]
        before = len(pg.rows('qc_month')) if (pg.rows('qc_month_period') or [{}])[0].get('start') == start else 0
        if before >= 5 and len(nn) < before * 0.6:
            raise Bad(f'{team}: only {len(nn)} QCs this month in the file, the site has {before}. The pull looks incomplete.')
        out = sorted(({'date': r['date'], 'tech_id': r['tech_id'].strip(), 'qc_type': r['qc_type']} for r in nn),
                     key=lambda r: (r['date'], r['tech_id']), reverse=True)
        pg.sets['qc_month'] = (['date', 'tech_id', 'qc_type'], out)
        pg.sets['qc_month_period'] = (['start', 'end', 'synced', 'who'], [{
            'start': start, 'end': end, 'synced': dt.datetime.now(dt.timezone.utc).strftime('%Y-%m-%dT%H:%M:00Z'),
            'who': (pg.rows('qc_month_period') or [{}])[0].get('who') or QC_WHO[who]}])
        log.append(f'- {team}: {len(out)} QCs this fiscal month ({nice(start)} – {nice(end)}), {len(out) - before:+d}.')


# ------------------------------------------------------------------ Repeats (locked by the Tampermonkey script)
REP_COLS = ['rid', 'fm_label', 'fm_end', 'tech_id', 'ftr_type', 'wo1_date', 'wo1_job', 'wo1_fix', 'wo2_reason', 'wo2_fix', 'wo2_date', 'days', 'wo2_job']


def do_repeats(path, pages, log):
    try:
        f = json.load(open(path, encoding='utf-8-sig'))
    except Exception:
        raise Bad('this is not a locked repeats file from the Tampermonkey script (not readable).')
    if not isinstance(f, dict) or f.get('kind') != 'itg-repeats-locked' or not isinstance(f.get('teams'), dict):
        raise Bad('this is not a locked repeats file from the Tampermonkey script.')
    T = {}
    for who in ('dillon', 'jim'):
        t = f['teams'].get(who) or {}
        rows, lk = t.get('repeats'), t.get('lock')
        if not isinstance(rows, list) or not isinstance(lk, dict) or not all(isinstance(lk.get(k), str) and lk.get(k) for k in ('salt', 'iv', 'ct')):
            raise Bad(f'{who}: the file is missing its repeats or its lock.')
        for i, r in enumerate(rows):
            if not isinstance(r, dict) or list(r.keys()) != REP_COLS or r['rid'] != str(i):
                raise Bad(f'{who}: row {i + 1} doesn\'t have the expected columns.')
        if re.search(r'\d{12,}', json.dumps(rows)):
            raise Bad('a long number (possibly an account number) is in the rows. Nothing was used.')
        off = NOT_ON.get(who, set()) | EXCLUDE
        if any(r['tech_id'] in off for r in rows):
            raise Bad(f'{who}: the repeats include a tech who isn\'t on that team ({", ".join(sorted(off))}).')
        T[who] = (rows, {'salt': lk['salt'], 'iv': lk['iv'], 'ct': lk['ct'], 'iter': int(lk.get('iter') or 310000)})
    key = lambda r: (r['tech_id'], r['wo1_date'], r['wo2_date'], r['wo1_job'], r['wo2_reason'])  # noqa: E731
    for who, other in (('dillon', 'jim'), ('jim', 'dillon')):
        rows, lk = T[who]
        pg, old = pages[who], pages[who].rows('repeats')
        same_month = bool(rows) and bool(old) and rows[0]['fm_end'] == old[0].get('fm_end')
        if same_month and len(old) >= 10 and len(rows) < len(old) * 0.6:
            raise Bad(f'{who.title()}: only {len(rows)} repeats in the file, the site has {len(old)}. The pull looks incomplete.')
        oth = [dict({k: r[k] for k in REP_COLS[1:]}, rid='o' + r['rid'], team=other.title()) for r in T[other][0]]
        if [dict(r) for r in rows] != [dict(r) for r in old] or [dict(r) for r in oth] != [dict(r) for r in pg.rows('repeats_other')]:
            pg.sets['repeats'] = (REP_COLS, rows)
            pg.sets['repeats_other'] = (REP_COLS[1:] + ['rid', 'team'], oth)
            pg.sets['repeats_lock'] = (None, [lk])   # a fresh lock only when the rows changed (it's re-salted every pull)
        ok, nk = {key(r) for r in old} if same_month else set(), {key(r) for r in rows}
        through = max((r['wo2_date'] for r in rows), default='')
        log.append(f'- {who.title()}: {len(rows)} repeats' + (f' through {nice(through)}' if through else '') +
                   (f' ({len(nk - ok)} new, {len(ok - nk)} no longer in the report).' if same_month else ' (new fiscal month).'))


# ------------------------------------------------------------------ main
# ---------------------------------------------------------------- ITG website report (rankings mirror, Dec 15)
ITG_NUM = ['jobs', 'tu', 'prom', 'det', 'surveys', 'tnps', 'fails', 'ftr']
ITG_TECH = ['id', 'name', 'sup', 'area'] + ITG_NUM
ITG_SUP = ['sup', 'techs'] + ITG_NUM


def title_case(s):
    return re.sub(r"(^|[\s'-])(\S)", lambda m: m.group(1) + m.group(2).upper(), s.lower())


def itg_keep(reports):
    """Every report from the newest two fiscal months, then the last report of each older fiscal month."""
    dates = sorted(reports)
    if not dates:
        return reports
    months = sorted({fiscal_start(d) for d in dates})
    recent = set(months[-2:])
    keep = {d for d in dates if fiscal_start(d) in recent}
    for fm in months:
        if fm not in recent:
            keep.add(max(d for d in dates if fiscal_start(d) == fm))
    return {d: reports[d] for d in sorted(keep)}


def do_itg(path, state, log):
    name = os.path.basename(path)
    m = re.match(r'itg_report_(broward|dade)_(\d{4}-\d{2}-\d{2})', name.lower())
    if not m:
        raise Bad('an ITG report must be named itg_report_<Broward or Dade>_<YYYY-MM-DD>.json (the mirror script names it).')
    try:
        r = json.load(open(path, encoding='utf-8'))
    except Exception:
        raise Bad('this ITG report isn\'t valid JSON. Download it again from the Shift Calendar site.')
    market = 'Broward' if m.group(1) == 'broward' else 'Dade'
    if r.get('kind') != 'itg_report' or r.get('market') != market or r.get('reportDate') != m.group(2):
        raise Bad('the market or date inside the file doesn\'t match its name.')
    techs, sups, area = r.get('techs') or [], r.get('sups') or [], r.get('area') or {}
    if not techs or not sups:
        raise Bad('the report has no techs or no supervisors.')
    for t in techs:
        if not re.match(r'^[A-Z0-9]{3,6}$', str(t.get('id', ''))):
            raise Bad(f'tech number {t.get("id")!r} doesn\'t look like a tech number.')
        for k in ITG_NUM:
            v = t.get(k)
            if v is not None and not (isinstance(v, (int, float)) and -100 <= v <= 100000):
                raise Bad(f'{t["id"]}: {k} = {v!r} is out of range.')
        for k in ('tu', 'ftr'):
            if t.get(k) is not None and not 0 <= t[k] <= 100:
                raise Bad(f'{t["id"]}: {k} = {t[k]} is not a percentage.')
    if len({t['id'] for t in techs}) != len(techs):
        raise Bad('a tech number shows up twice in the report.')
    if area.get('jobs') is not None and sum(t.get('jobs') or 0 for t in techs) != area['jobs']:
        raise Bad(f'the techs\' jobs add up to {sum(t.get("jobs") or 0 for t in techs)}, not the area total {area["jobs"]}.')
    if any(r.get(k) for k in ('accountNumber', 'account_number')) or re.search(r'\b\d{12,}\b', json.dumps(r)):
        raise Bad('the file has a long number that could be an account number; nothing was used.')
    rep = {
        'date': r['reportDate'], 'file': str(r.get('filename', ''))[:120], 'by': str(r.get('savedBy', ''))[:40],
        'saved': str(r.get('savedAt', ''))[:30], 'site': str(r.get('site', ''))[:60],
        'area': {k: area.get(k) for k in ['name', 'techs'] + ITG_NUM},
        'sups': [[s.get(k) for k in ITG_SUP] for s in sups],
        'techs': [[t.get(k) for k in ITG_TECH] for t in techs if t['id'] not in EXCLUDE],
    }
    ipath = os.path.join(ROOT, 'data', 'itg', f'{market}.json')
    cur = json.load(open(ipath, encoding='utf-8')) if os.path.exists(ipath) else {
        'market': market, 'note': 'Performance & Metrics reports from the Shift Calendar site, as they showed them. Written by tools/ingest.py.',
        'tech_cols': ITG_TECH, 'sup_cols': ITG_SUP, 'reports': {}}
    same = cur['reports'].get(rep['date']) == rep
    cur['reports'][rep['date']] = rep
    cur['reports'] = itg_keep(cur['reports'])
    cur['latest'] = max(cur['reports'])
    if not same:
        os.makedirs(os.path.dirname(ipath), exist_ok=True)
        json.dump(cur, open(ipath, 'w', encoding='utf-8'), separators=(',', ':'))
        state.setdefault('itg_changed', []).append(f'data/itg/{market}.json')
    a = rep['area']
    log.append(f'- {market} report {nice(rep["date"])} ({rep["file"] or "no file name"}, uploaded by {rep["by"] or "?"}): '
               f'{len(rep["techs"])} techs, {a.get("jobs")} jobs, tool usage {a.get("tu")}%, tNPS {a.get("tnps")}%, FTR {a.get("ftr")}%.'
               + (' Already on the site.' if same else ''))
    log.append(f'- Reports kept for {market}: {len(cur["reports"])} (newest {nice(cur["latest"])}).')
    if rep['date'] != cur['latest']:
        log.append('- Older than the newest report on the site, so the roster was left alone.')
        return
    # Roster follows their report: new techs are added and supervisors follow theirs. Nobody is removed, and a tech is
    # never taken out of the other market: their two sites list some techs in both (Dec 15: 6125, I0KF, I0CW, I0QL).
    mj = state['market_json']
    mk = mj.setdefault('markets', {}).setdefault(market, {'team': market, 'roster': [], 'months': []})
    known = {}
    for mm in mj['markets'].values():
        for t in mm.get('roster', []):
            known[t['sup'].lower()] = t['sup']
    names = {t['id']: t['name'] for mm in mj['markets'].values() for t in mm.get('roster', [])}
    roster = mk.setdefault('roster', [])
    by_id = {t['id']: t for t in roster}
    moves = []
    for row in rep['techs']:
        tid, tname, tsup = row[0], row[1], row[2]
        if not tsup:
            continue
        sup = known.get(tsup.lower()) or title_case(tsup)
        known[sup.lower()] = sup
        if tid not in by_id:
            by_id[tid] = {'id': tid, 'name': names.get(tid) or title_case(tname), 'sup': sup}
            roster.append(by_id[tid])
            also = [om for om, omm in mj['markets'].items() if om != market and any(t['id'] == tid for t in omm.get('roster', []))]
            moves.append(f'{tid} {by_id[tid]["name"]}: added under {sup}' + (f' (also stays on {", ".join(also)}, as on their site)' if also else ''))
        elif by_id[tid]['sup'] != sup:
            moves.append(f'{tid} {by_id[tid]["name"]}: {by_id[tid]["sup"]} → {sup}')
            by_id[tid]['sup'] = sup
    if moves:
        roster.sort(key=lambda t: (t['sup'], t['name']))
        state['market_changed'] = True
        log.append(f'- {market} roster now follows their report ({len(moves)} change{"s" if len(moves) != 1 else ""}):')
        log += [f'  - {x}' for x in moves]
    gone = sorted(t['id'] for t in roster if t['id'] not in {row[0] for row in rep['techs']})
    if gone:
        log.append(f'- On our {market} roster but not on their report (kept; no jobs yet or gone): {", ".join(gone)}')


SIGNAL_KEEP = 45
SIGNAL_CURVES_KEEP = 14   # days of channel-scan / ingress curves kept
# level summaries per scan (name: allowed range)
SIGNAL_LEVELS = {'chN': (0, 400), 'rxMin': (-80, 80), 'rxMax': (-80, 80), 'rxAvg': (-80, 80), 'tilt': (-60, 60), 'dip': (0, 80), 'dipF': (0, 2000),
                 'txMax': (0, 80), 'txMin': (0, 80), 'snr': (0, 80), 'mer': (0, 80), 'mtr': (-80, 10), 'icfr': (0, 80),
                 'ing': (-120, 60), 'n': (0, 1000000)}   # days of XM signal checks kept


def do_signal(path, state, log):
    """xm_signal_<date>[_<date>].json from the XM signal check script: every job and meter scan of the roster techs."""
    name = os.path.basename(path)
    try:
        r = json.load(open(path, encoding='utf-8'))
    except Exception:
        raise Bad('this signal check file isn\'t valid JSON. Pull it again on XM.')
    if r.get('kind') != 'xm_signal' or not isinstance(r.get('days'), dict) or not r['days']:
        raise Bad('this isn\'t a signal check file from the XM script.')
    if re.search(r'\d{10,}', json.dumps(r.get('days'))):
        raise Bad('the file has a long number that could be an account number; nothing was used.')
    rpath = os.path.join(ROOT, 'data', 'signal-roster.json')
    ids = {t['id'] for t in json.load(open(rpath, encoding='utf-8'))['techs']} if os.path.exists(rpath) else set()
    clean, curves = {}, {}
    for d, rows in r['days'].items():
        if not re.match(r'^\d{4}-\d{2}-\d{2}$', d) or not isinstance(rows, list):
            raise Bad(f'day {d!r} doesn\'t look right.')
        out = []
        for row in rows:
            if not (isinstance(row, list) and len(row) in (4, 5)):
                raise Bad(f'{d}: a job row doesn\'t look right.')
            tid, job, typ, scans = row[:4]
            meta = row[4] if len(row) == 5 and isinstance(row[4], dict) else {}
            acode = str(meta.get('a', ''))
            if acode and not re.match(r'^[a-p]{16}$', acode):
                raise Bad(f'{d}: a repeat-match code on job {job} doesn\'t look right.')
            tid = str(tid)
            if ids and tid not in ids:
                raise Bad(f'{d}: tech {tid} isn\'t on the team-site roster.')
            if tid in EXCLUDE:
                continue
            if not re.match(r'^\d{0,9}$', str(job)):
                raise Bad(f'{d}: job number {job!r} doesn\'t look like a job number.')
            sc = []
            for x in scans or []:
                if not (isinstance(x, list) and len(x) in (3, 4) and isinstance(x[2], int) and -1 <= x[2] < 1440):
                    raise Bad(f'{d}: a scan on job {job} doesn\'t look right.')
                one = [str(x[0])[:20], str(x[1])[:24], x[2]]
                if len(x) == 4:   # levels (script 0.3.0+): only these numbers are kept
                    lv = {}
                    for ck, cap in (('cs', 400), ('ig', 200), ('ds', 64), ('us', 32)):   # curves (0.4.0+) go to data/signal-curves/<day>.json
                        cv = x[3].get(ck) if isinstance(x[3], dict) else None
                        if cv is None:
                            continue
                        if ck == 'ig' and isinstance(cv, list) and cv and all(isinstance(q, list) and len(q) == 2 and isinstance(q[0], (int, float)) for q in cv):
                            if max(q[0] for q in cv) > 2000:   # XM gives the ingress trace in Hz (script 0.4.0); keep MHz, about 1 point per MHz
                                cv = [[q[0] / 1e6, q[1]] for q in cv]
                            thin, last = [], -9.0
                            for q in sorted(cv, key=lambda q: q[0]):
                                if q[0] - last >= 1:
                                    thin.append(q); last = q[0]
                            cv = thin
                        if not (isinstance(cv, list) and len(cv) <= cap and all(isinstance(q, list) and len(q) in (2, 3) and all(isinstance(z, (int, float)) and not isinstance(z, bool) for z in q)
                                                                              and 0 <= q[0] <= 2000 and -120 <= q[1] <= 120 and (len(q) == 2 or 0 <= q[2] <= 80) for q in cv)):
                            raise Bad(f'{d}: a scan curve on job {job} doesn\'t look right.')
                        curves.setdefault(d, {}).setdefault(f'{tid}|{job}|{len(sc)}', {})[ck] = [[round(float(z), 1) for z in q] for q in cv]
                    for k, v in (x[3] or {}).items() if isinstance(x[3], dict) else []:
                        if k in SIGNAL_LEVELS and isinstance(v, (int, float)) and not isinstance(v, bool) and SIGNAL_LEVELS[k][0] <= v <= SIGNAL_LEVELS[k][1]:
                            lv[k] = round(float(v), 1) if k not in ('n', 'dipF', 'chN') else int(v)
                    if lv:
                        one.append(lv)
                sc.append(one)
            if not sc:
                continue  # jobs with no scans are left out
            out.append([tid, str(job), str(typ)[:40], sc] + ([{'a': acode}] if acode else []))
        clean[d] = out
    spath = os.path.join(ROOT, 'data', 'signal.json')
    cur = json.load(open(spath, encoding='utf-8')) if os.path.exists(spath) else {
        'note': 'XM signal checks: [tech, job, job type, [[scan type, location, minute of day (ET)], ...]] per day. Written by tools/ingest.py.', 'days': {}}
    before = json.dumps(cur['days'], sort_keys=True)
    for d, rows in clean.items():
        cur['days'][d] = {'pulled': str(r.get('made', ''))[:30], 'jobs': rows}
    keep = sorted(cur['days'])[-SIGNAL_KEEP:]
    cur['days'] = {d: cur['days'][d] for d in keep}
    cdir = os.path.join(ROOT, 'data', 'signal-curves')
    for d in clean:
        if d in curves and d in cur['days']:
            os.makedirs(cdir, exist_ok=True)
            json.dump({'note': 'Channel scans (cs) and ingress max traces (ig) per scan, keyed tech|job|scan index. Written by tools/ingest.py.', 'scans': curves[d]},
                      open(os.path.join(cdir, d + '.json'), 'w', encoding='utf-8'), separators=(',', ':'))
            cur['days'][d]['curves'] = True
            state.setdefault('itg_changed', []).append(f'data/signal-curves/{d}.json')
            try:   # keep the scans worth teaching from (RF course 4.7 library); never blocks the ingest
                import scan_pool
                pp, pn = scan_pool.pool_day(ROOT, d, clean[d], curves[d])
                state.setdefault('itg_changed', []).append(os.path.relpath(pp, ROOT))
                log.append(f'- {nice(d)}: {pn} scans kept for the training scan library.')
            except Exception as e:
                log.append(f'- {nice(d)}: scan library pool skipped ({e}).')
    ckeep = set(sorted(cur['days'])[-SIGNAL_CURVES_KEEP:])   # curves are big: only the newest days keep them
    for d in cur['days']:
        if d not in ckeep:
            cur['days'][d].pop('curves', None)
    if os.path.isdir(cdir):
        for f in os.listdir(cdir):
            if f.endswith('.json') and f[:-5] not in ckeep:
                os.unlink(os.path.join(cdir, f))
                state.setdefault('itg_changed', []).append(f'data/signal-curves/{f}')
    if json.dumps(cur['days'], sort_keys=True) != before:
        cur['latest'] = max(cur['days'])
        json.dump(cur, open(spath, 'w', encoding='utf-8'), separators=(',', ':'))
        state.setdefault('itg_changed', []).append('data/signal.json')
    for d in sorted(clean):
        rows = clean[d]
        log.append(f'- {nice(d)}: {len(rows)} jobs, {len({x[0] for x in rows})} techs.')
    if r.get('skipped'):
        log.append(f'- {r["skipped"]} XM team member(s) with jobs aren\'t on the team-site roster (left out by the script).')
    log.append(f'- Days kept: {len(cur["days"])} (newest {nice(max(cur["days"]))}).')


def main(inbox):
    files = sorted(f for f in glob.glob(os.path.join(inbox, '*')) if os.path.isfile(f) and not os.path.basename(f).upper().startswith(('README', 'LAST_RUN')))
    stamp = now_et()
    report = [f'# Last inbox run: {stamp:%b %d, %Y %I:%M %p} (Eastern)', '']
    if not files:
        print('inbox is empty')
        return 0
    pages = {w: Page(w) for w in ('dillon', 'jim')}
    mpath = os.path.join(ROOT, 'data', 'market.json')
    state = {'market_json': json.load(open(mpath, encoding='utf-8')) if os.path.exists(mpath) else {'markets': {}}}
    failed = 0
    # Oldest pulls first, so the newest file wins when several of the same kind are dropped together.
    for f in sorted(files, key=lambda p: (re.search(r'\d{4}-\d{2}-\d{2}', os.path.basename(p)) or re.search('', '')).group(0) + os.path.basename(p)):
        name = os.path.basename(f)
        low = name.lower()
        log = []
        try:
            head = open(f, 'rb').read(4096).decode('utf-8', 'replace').split('\n', 1)[0].lower()
            if low.startswith('ftr_repeats') or 'accountnumber' in head.replace(' ', '') or 'account_number' in head or 'account #' in head:
                raise Bad('this file has customer account numbers, which must never go on GitHub. It was removed from the '
                          'inbox without being used. Use the Tampermonkey repeats button that makes repeats_locked_….json, or send it to Claude.')
            if low.startswith('roster_'):
                raise Bad('roster files need a person to look over the changes. Send them to Claude.')
            if low.startswith('itg_report') and low.endswith('.json'):
                snap = json.dumps(state, default=str)
                try:
                    do_itg(f, state, log)
                except Exception:
                    state.clear(); state.update(json.loads(snap))
                    raise
                report.append(f'## ✅ {name}')
                report += log
                report.append('')
                os.remove(f)
                continue
            if low.startswith('xm_signal') and low.endswith('.json'):
                do_signal(f, state, log)
                report.append(f'## ✅ {name}')
                report += log
                report.append('')
                os.remove(f)
                continue
            if low.startswith('repeats_locked') and low.endswith('.json'):
                do_repeats(f, pages, log)
                report.append(f'## ✅ {name}')
                report += log
                report.append('')
                os.remove(f)
                continue
            if not low.endswith('.csv'):
                raise Bad('only the Tampermonkey CSV files (and repeats_locked_….json, itg_report_….json, xm_signal_….json) go in the inbox.')
            if low.startswith('ontrac_pull'):
                snap = (json.dumps({k: p.sets for k, p in pages.items()}, default=str), json.dumps(state, default=str))
                try:
                    do_ontrac(f, pages, state, log)
                except Exception:
                    for k, p in pages.items():   # undo anything this file set
                        p.sets = {kk: tuple(v) for kk, v in json.loads(snap[0])[k].items()}
                    state.clear(); state.update(json.loads(snap[1]))
                    raise
            elif low.startswith('medallia_surveys'):
                do_medallia(f, pages, log)
            elif low.startswith('qc_progress'):
                do_qc(f, pages, log)
            else:
                raise Bad('the name doesn\'t match a known file (ontrac_pull_through_…, medallia_surveys_…, qc_progress_…, repeats_locked_….json).')
            report.append(f'## ✅ {name}')
            report += log
        except Bad as e:
            failed += 1
            report += [f'## ❌ {name}', f'- Not used: {e}']
        except Exception as e:  # anything unexpected: report it, change nothing for this file
            failed += 1
            report += [f'## ❌ {name}', f'- Not used: unexpected problem ({type(e).__name__}: {e}). Send this file to Claude.']
        report.append('')
        os.remove(f)
    changed = []
    for w, p in pages.items():
        if p.save():
            changed.append(f'data/{w}.js')
    if state.get('market_csv') and state['market_csv'] == S.load(os.path.join(ROOT, 'data', 'market-leaders.js'))[1]['SC_MARKET'][0]:
        state['market_csv'] = None
    if state.get('market_changed') and os.path.exists(mpath) and json.load(open(mpath, encoding='utf-8')) == state['market_json']:
        state['market_changed'] = False
    if state.get('market_csv'):
        p = write_rows(list(state['market_csv'][0].keys()), state['market_csv'])
        S.main([os.path.join(ROOT, 'data', 'market-leaders.js'), f'market={p}'])
        os.unlink(p)
        changed.append('data/market-leaders.js')
    if state.get('market_changed'):
        txt = json.dumps(state['market_json'], separators=(',', ':'), allow_nan=False)   # NaN isn't JSON: browsers can't read the file at all
        open(mpath, 'w', encoding='utf-8').write(txt)
        changed.append('data/market.json')
    try:
        import signal_roster
        if signal_roster.write():
            changed.append('data/signal-roster.json')
    except Exception as e:   # never block the inbox on it
        report.append(f'- Signal roster not refreshed ({type(e).__name__}: {e}).')
    changed += state.get('itg_changed', [])
    report.append('Changed: ' + (', '.join(changed) if changed else 'nothing'))
    open(os.path.join(inbox, 'LAST_RUN.md'), 'w', encoding='utf-8').write('\n'.join(report) + '\n')
    print('\n'.join(report))
    if os.environ.get('GITHUB_STEP_SUMMARY'):
        open(os.environ['GITHUB_STEP_SUMMARY'], 'a', encoding='utf-8').write('\n'.join(report) + '\n')
    return 1 if failed else 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, 'inbox')))
