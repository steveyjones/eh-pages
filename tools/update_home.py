"""Refresh the trustee homepage from the current trustee report.

usage: EH_STATE_KEY=... python3 tools/update_home.py REPORT.html OUT_HOME.html
Reads the previous homepage data from home-state.enc (AES-GCM under EH_STATE_KEY, a data key
that only unlocks this working file; it is not the trustee password), takes the figures that
live in the report, writes the new state back, and rebuilds the page with tools/build_home.py.
Anything it cannot read from the report keeps its previous value; it prints what changed.
"""
import base64, datetime, html, json, os, re, subprocess, sys
from cryptography.hazmat.primitives.ciphers.aead import AESGCM

repo = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
report_path, out = sys.argv[1], sys.argv[2]
b = base64.b64decode
state_key = b(os.environ['EH_STATE_KEY'])
state_path = os.path.join(repo, 'home-state.enc')
st = json.load(open(state_path))
data = json.loads(AESGCM(state_key).decrypt(b(st['i']), b(st['c']), None).decode())
before = json.dumps(data, ensure_ascii=False, sort_keys=True)

# the policy register page: a card in the papers row, and the policies tile opens it
if not any(p.get('go') == 'policies' for p in data.get('papers', [])):
    data.setdefault('papers', []).append({'go': 'policies', 'icon': 'doc', 'kicker': 'Policies',
        'title': 'Policy register', 'desc': 'Every policy, its stage, owner, review date and where the current draft is.'})
for k in data.get('kpis', []):
    if k['k'] == 'Policies to sign off': k['go'] = 'policies'

r = open(report_path, encoding='utf-8').read()
def text(s): return ' '.join(html.unescape(re.sub(r'<[^>]+>', ' ', s)).split())
notes = []
def section(id_):
    m = re.search(r'<section id="%s">(.*?)</section>' % id_, r, re.S); return m.group(1) if m else ''
def kpi(go_k):
    for k in data.get('kpis', []):
        if k['k'] == go_k: return k

# data-to and meeting
m = re.search(r'<b>Data to</b>\s*\w+ (\d+ \w+ \d{4})', r)
year = None
report_d = None  # the report's own meeting date
if m:
    data['data_to'] = m.group(1); year = int(m.group(1)[-4:])
m = re.search(r'<b>Meeting</b>\s*\w+ (\d+) (\w+), ([^,<]+), ([^<]+)</span>', r)
if m and year:
    day, mon, tm, place = int(m.group(1)), m.group(2), m.group(3).strip(), m.group(4).strip()
    try:
        d = datetime.datetime.strptime(f'{day} {mon[:3]} {year}', '%d %b %Y')
        # the year comes from "Data to"; a meeting in January after December data is next year
        dt_mon = datetime.datetime.strptime(data['data_to'].split()[1][:3], '%b').month
        if d.month - dt_mon < -6:
            d = d.replace(year=year + 1)
        hh = re.match(r'(\d+)(?:[.:](\d+))?\s*(am|pm)', tm)
        h = int(hh.group(1)) % 12 + (12 if hh and hh.group(3) == 'pm' else 0) if hh else 10
        found = {'iso': d.strftime('%Y-%m-%dT') + f'{h:02d}:{int(hh.group(2) or 0) if hh else 0:02d}:00',
                 'label': d.strftime('%A %-d %B'), 'time': tm, 'place': place}
        data['report_meeting'] = found['label']; report_d = d
        # the report's own meeting only becomes "next meeting" if it is still ahead;
        # otherwise the next meeting set on the homepage stays
        if d.date() >= datetime.date.today():
            data['meeting'] = found
    except Exception as ex: notes.append(f'meeting not read: {ex}')

# year-ahead table (section 3): rows in a fixed order
money = section('money')
rows = re.findall(r'<tr><td>(.*?)</td><td class="num">(.*?)</td><td>(.*?)</td></tr>', money)
k = kpi('Year ahead')
# Steve, 16 Dec 2026: the year-ahead figures follow the report again (two residents at £700 and £660)
if 'Year ahead' in data.get('kpi_lock', []): data['kpi_lock'].remove('Year ahead')
if k and len(rows) >= 4 and 'Year ahead' not in data.get('kpi_lock', []):
    base, one, onev = rows[0][1], rows[1][1], rows[3][1]
    k['v'] = text(one)
    k['sub'] = f'With one more let at £660. Two residents alone: {text(base)}. One more let and the events: {text(onev)}.'
else: notes.append('year-ahead kept (locked or table not read)')

# forward book (section 2)
m = re.search(r'aria-label="Listed paid (?:hire|bookings) by month[^:]*: ([^"]+)"', r)
if m:
    months = []
    for mo, v in re.findall(r'([A-Za-z]+)\s*£([\d,]+)', m.group(1)):
        months.append([mo[:3], int(v.replace(',', ''))])
    past = len(re.findall(r'class="bar past"', section('forward')))
    data['forward'] = [[mo, v, i < past] for i, (mo, v) in enumerate(months)]
    nxt = months[past:past + 3]
    k = kpi('Hire booked, next 3 months')
    if k and nxt:
        k['v'] = f'£{sum(v for _, v in nxt) / 1000:.1f}k'
        low = [mo for mo, v in months[past:] if v < 1300]
        k['sub'] = ' · '.join(f'{mo} £{v / 1000:.1f}k' for mo, v in nxt) + (f'. {low[0]}–{low[-1]} have the most room to grow.' if len(low) > 1 else '.')
else: notes.append('forward book not read; kept')

# projects (section 5)
proj = section('projects')
pills = re.findall(r'<span class="pill [a-z]+">([^<]+)</span>', proj)
k = kpi('Development projects')
if k and pills:
    c = {p: pills.count(p) for p in dict.fromkeys(pills)}
    k['v'] = str(len(pills))
    k['sub'] = ' · '.join(f'{n} {p.lower()}' for p, n in c.items())

# compliance (section 6)
comp = section('compliance')
k = kpi('Compliance checks')
m = re.search(r'(\d+) repeat checks', comp)
if k and m:
    k['v'] = m.group(1)
    booking = []
    for row in re.findall(r'<tr>(.*?)</tr>', comp, re.S):
        cells = re.findall(r'<td[^>]*>(.*?)</td>', row, re.S)
        if len(cells) >= 4 and 'Booking now' in cells[3]: booking.append(re.split(r' and | \(', text(cells[1]))[0])
    k['sub'] = (f'{len(booking)} overdue renewal{"s" if len(booking) != 1 else ""} being booked: ' + ', '.join(x.lower() for x in booking)) if booking else 'Nothing overdue'

# policies (section 7)
m = re.search(r'sign-off on (\d+ \w+) \((\d+)(?: of \d+)?\) and the other half in (\w+) \((\d+)(?: of \d+)?\)', section('policies'))
k = kpi('Policies to sign off')
if k and m:
    k['v'] = f'{m.group(2)}/{int(m.group(2)) + int(m.group(4))}'; k['sub'] = f'{m.group(2)} on {m.group(1)}, the other {m.group(4)} in {m.group(3)}'
# the policy register (policies.html beside the report) is the source of truth: count papers, not register lines.
# Linked drafts (one file covering several register entries, or the P09-P11 data protection set) count as one paper.
reg_path = os.path.join(os.path.dirname(os.path.abspath(report_path)), 'policies.html')
if k and os.path.exists(reg_path):
    try:
        reg = json.loads(html.unescape(re.search(r'<script type="application/json" id="pr-data">(.*?)</script>', open(reg_path, encoding='utf-8').read(), re.S).group(1)))
        SETS = {k: 'data' for k in ('P09', 'P10', 'P11', 'P12', 'P13', 'P14', 'P15')}
        def paper(p): return SETS.get(p['id']) or (p.get('where') or p['id']).split('/')[-1]
        def mkey(mt):
            try: return datetime.datetime.strptime(mt, '%d %b %Y')
            except ValueError:
                try: return datetime.datetime.strptime(mt, '%b %Y')
                except ValueError: return None
        meets = {}
        for p in reg['policies']:
            if p.get('stage') == 'Current' or mkey(p.get('meeting', '')) is None: continue
            meets.setdefault(p['meeting'], []).append(p)
        order = sorted(meets, key=mkey)
        if order:
            first = meets[order[0]]
            seen, names = [], []
            for p in first:
                pp = paper(p)
                if pp in seen: continue
                seen.append(pp)
                if pp == 'data': names.append('data protection set (P09–P15)'); continue
                # a paper that covers several register entries (one combined document) is named by its file, not its first entry
                if sum(1 for q in first if paper(q) == pp) > 1:
                    stem = re.sub(r'^(P\d+(-P\d+)?\s+)+', '', os.path.splitext(pp)[0])
                    stem = re.sub(r'\s+-\s+DRAFT.*$', '', stem)
                    names.append(re.sub(r' Policy and Arrangements$', '', stem).lower().replace('ai ', 'AI ')); continue
                names.append(re.sub(r' (Policy|Policy and Reporting Procedure|and Conditions)$', '', p['policy']).lower().replace('ai ', 'AI '))
            later = [f'{len({paper(p) for p in meets[mt]})} in {mkey(mt).strftime("%B")}' for mt in order[1:]]
            d0 = mkey(order[0])
            total = sum(len({paper(p) for p in meets[mt]}) for mt in order)
            k['v'] = f'{len(seen)}/{total}'
            k['sub'] = f'papers on {d0.day} {d0.strftime("%B")} — ' + ', '.join(names) + ('. Then ' + ' and '.join(later) + '.' if later else '.')
            # the homepage is about the report's meeting: if no papers come to it, say so rather than lead with a later meeting
            if report_d and d0.date() > report_d.date():
                k['v'] = f'0/{total}'
                k['sub'] = (f'None for sign-off on {report_d.day} {report_d.strftime("%B")}: trustees are asked to agree '
                            f'the 2027 policy schedule, {total} papers at two or three a meeting.')
    except Exception as ex: notes.append(f'policy register not read: {ex}')

# key information: the safeguarding line follows the safeguarding row of the report's policies table (section 7)
row = next((r for r in re.findall(r'<tr>(.*?)</tr>', section('policies'), re.S) if '<b>Safeguarding</b>' in r), None)
if row:
    cells = [text(c) for c in re.findall(r'<td[^>]*>(.*?)</td>', row, re.S)]
    status, when = (cells[3], cells[5]) if len(cells) >= 6 else ('', '')
    try: when = datetime.datetime.strptime(when, '%d %b %Y').strftime('%-d %B').lstrip()
    except ValueError: pass
    # Steve, 16 Dec 2026: until it is approved, the line is simply that the policy is up for review
    if status.lower() in ('approved', 'current'): line = f'The Safeguarding Policy was approved on {when}.'
    else: line = 'Safeguarding Policy is up for review.'
    data.setdefault('keyinfo_notes', {})['Safeguarding'] = line
else: notes.append('safeguarding row not found in the policies table; key information line kept')

# key information: the workplan's milestones report to the report's own meeting
if report_d:
    data.setdefault('keyinfo_notes', {})['Workplan'] = f'Milestones now report to the {report_d.day} {report_d.strftime("%B")} meeting.'

# residents (Steve, 16 Dec 2026): two in mid-December, as one left and one arrived. Change here when it changes.
k = kpi('Residents')
if k:
    k['v'] = '2'
    k['sub'] = 'From mid-December: one resident left and one arrived. The plan needs one or two more.'

# good news: quotes from the report's Good news section
stories = re.findall(r'<figure class="story"><blockquote>(.*?)</blockquote><figcaption><b>(.*?)</b>\s*·\s*(.*?)</figcaption>', section('goodnews'), re.S)
if stories: data['good_news'] = [{'q': text(q), 'who': text(w), 'when': text(t)} for q, w, t in stories]
else: notes.append('good news not read; kept')

# task reporting: the report carries a small data block, refreshed every week by the scheduled task
m = re.search(r'<script type="application/json" id="eh-activity">(.*?)</script>', r, re.S)
if m:
    try:
        new = json.loads(m.group(1)); old_a = data.get('activity', {})
        # never lower a running total because of a bad read
        for f in ('tasks', 'emails', 'new_contacts'):
            if isinstance(old_a.get(f), int) and isinstance(new.get(f), int) and new[f] < old_a[f] and new.get('from') == old_a.get('from'):
                notes.append(f'activity {f} lower than before ({new[f]} < {old_a[f]}); kept'); new[f] = old_a[f]
        data['activity'] = new
    except Exception as ex: notes.append(f'activity not read: {ex}')
else: notes.append('activity block not in report; kept')

# trustee asks (section 8): everything except notes
asks = re.findall(r'<span class="tag">(\w+)</span><br><strong>(.*?)</strong><p>(.*?)</p>', section('asks'), re.S)
dec = []
for tag, head, para in asks:
    if tag.lower() == 'note': continue
    h = text(head).rstrip('.')
    prev = next((d for d in data.get('decisions', []) if d[0] == tag and (d[1].lower() in h.lower() or h.lower() in d[1].lower())), None)
    if prev: dec.append(prev); continue
    first = re.split(r'(?<=[.;])\s', text(para), maxsplit=1)[0].rstrip(';.')
    if len(first) > 90: first = first[:87].rsplit(' ', 1)[0] + '…'
    dec.append([tag, h.split(',')[0], first + ('' if first.endswith('…') else '.')])
if dec: data['decisions'] = dec
else: notes.append('trustee asks not read; kept')

# dates moved since the report was written (e.g. a meeting replaced): applied to text taken from the report
def fixdates(t):
    for a, b2 in data.get('date_fix', {}).items(): t = t.replace(a, b2)
    return t
for k in data.get('kpis', []): k['sub'] = fixdates(k['sub'])
data['decisions'] = [[t, fixdates(h), fixdates(p)] for t, h, p in data.get('decisions', [])]

after = json.dumps(data, ensure_ascii=False, sort_keys=True)
tmp = out + '.json'
json.dump(data, open(tmp, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
subprocess.run([sys.executable, os.path.join(repo, 'tools', 'build_home.py'), tmp, os.path.join(repo, 'tools', 'logo.txt'), out], check=True)
iv = os.urandom(12)
json.dump({'i': base64.b64encode(iv).decode(), 'c': base64.b64encode(AESGCM(state_key).encrypt(iv, after.encode(), None)).decode()}, open(state_path, 'w'))
print('home data changed' if after != before else 'home data unchanged')
for n in notes: print('note:', n)
