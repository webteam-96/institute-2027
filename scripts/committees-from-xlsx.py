"""Write src/data/committees.js from the committee workbook.

    python scripts/committees-from-xlsx.py "path/to/Goa Institute Commitee.xlsx"

Reads the 'Committee' sheet: column A is the designation, C the name, and a
peach-filled row in A starts a new committee. The first five sections (Core
team, Institute Chair, Secretary, Treasurer, Advisor) are one committee, the
Core Team; every other section is its own. A yellow "Lenny" in the name column
is a placeholder the committee has not filled and is left out, and so is any
row that names Lenny or is marked red (the committee's "do not publish").
"""
import re
import sys

import openpyxl

HEADING = {'FFFFC599', 'FFF9CB9C'}   # peach: a section, or a sub-section
PLACEHOLDER = 'FFFFFF00'             # yellow
RED = {'FFFF0000', 'FFFFC7CE'}       # red fill, or Excel's red "bad" style
CORE = ['Core team', 'Institute Chair', 'Secretary', 'Treasurer', 'Advisor']
# spellings the committee has corrected since the workbook was sent
# Core Team posts the sheet leaves blank but the committee has confirmed
KEEP = {'Secretary': 'Dr Lenny Da Costa'}
# The Core Team is set in rows, each starting on a new line: the three leaders,
# then the advisors and counsellors in this order, then the co- and vice-chairs,
# then everyone else (secretaries and treasurers) in sheet order.
LEADERS = ['Convenor', 'Co-Convenor', 'Chairman']
ELDERS = ['Raja Saboo', 'Kalyan Banerjee', 'K R Ravindran', 'Dr. Bharat Pandya', 'T N Subramanian', 'Anirudha Roy Chowdhury']

def core_rows(members):
    lead = sorted([m for m in members if m['role'] in LEADERS], key=lambda m: LEADERS.index(m['role']))
    elders = sorted([m for m in members if m['name'] in ELDERS], key=lambda m: ELDERS.index(m['name']))
    chairs = [m for m in members if m['role'].startswith(('Co-Chair', 'Vice-Chair'))]
    used = {id(m) for m in lead + elders + chairs}
    return [lead, elders, chairs, [m for m in members if id(m) not in used]]

# The leads on the first line, everyone else from the next
def lead_rows(*roles):
    def rows(members):
        top = [m for m in members if m['role'] in roles]
        return [top, [m for m in members if m not in top]]
    return rows

ROWS = {
    'Core Team': core_rows,
    'Sergeant-at-Arms': lead_rows('Chief', 'Deputy Chief'),
    'Registration': lead_rows('Chair', 'Co-Chair'),
    'Promotion': lead_rows('Chair', 'Co-Chair'),
    'Aides': lead_rows('Chair', 'Co-Chair'),
}

# Committees whose members the committee wants in a set order (by name);
# anyone not named keeps the sheet's order after them
ORDER = {'GNLS': ['Sam Movva', 'Vidhya Subramanian', 'Kumud Golyan']}
# Committees whose heading already names the post, so the role drops it
# ("Rotaract Seminar Chair" -> "Chair" under "Rotaract Seminar")
# Districts the committee has given since the sheet (blank or unclear there)
DISTRICT = {'Mahmood Fazal': '3191', 'Chetan Kamani': '3192'}
ROLE_TRIM = {'Rotaract': 'Rotaract Seminar ', 'GELS': 'GELS ', 'GNLS': 'GNLS ', 'DLF': 'DLFS ', 'COL': 'COL '}

# Section headings spelled out, the short form kept in brackets (no "Seminar",
# and TRF stays short, as the committee asked)
FULL = {
    'GELS': 'Governors Elect Learning (GELS)',
    'GNLS': 'Governors Nominee Learning (GNLS)',
    'DLF': 'District Learning Facilitators (DLF)',
    'COL': 'Council on Legislation (COL)',
    'F&B Committee': 'Food & Beverage (F&B) Committee',
    'AKS Induction Committee': 'Arch Klumph Society (AKS) Induction Committee',
    'Facilitators for COL': 'Facilitators for Council on Legislation (COL)',
    'Facilitators for DLF': 'Facilitators for District Learning Facilitators (DLF)',
    'Rotaract': 'Rotaract Seminar',
}

# sections kept in the data source but not shown on the page
HIDE = {'Facilitators for GELS/GNLS'}
# (committee as headed in the sheet, member) the committee asked to take off
REMOVE = {('Aides', 'Shriram Duvvuri'), ('F&B Committee', 'Kishore Rathi'), ('Sergeant-at-Arms', 'Ghanshayam Kansal'), ('Resources & Sponsorships', 'Manjit Singh Arora'), ('Printing & Publications', 'Rahul Shrivastava')}
SPELL = {'Mannjoo Phadke': 'Manjoo Phadke', 'R B S Mani': 'Subramani Ramanujam', 'Sandeep Chouhan': 'Sandeep Chauhan', "Coney D'cruz": "Coney D'Cruz"}

def fill(cell):
    f = cell.fill
    return f.fgColor.rgb if f is not None and f.fill_type == 'solid' else None

def tidy(s):
    s = re.sub(r'\s+', ' ', str(s)).strip()
    s = re.sub(r'\s*-\s*', '-', s)                     # "Co - Chair" -> "Co-Chair"
    s = s.replace('Co Chair', 'Co-Chair')
    s = s.replace('Resourse', 'Resources').replace('F& B', 'F&B').replace('Facilitaor', 'Facilitator')
    s = s.replace('Social media', 'Social Media')
    # "Vice-Chair-Technology" / "Jt. Secretary-Finance": the second hyphen joins a
    # post to its remit, and reads as a dash
    s = re.sub(r'^(Vice-Chair|Jt\. Secretary)-', r'\1 – ', s)
    return s

def name(s):
    s = re.sub(r'\s+', ' ', str(s)).strip()
    s = re.sub(r'\s*\(.*?\)\s*$', '', s)              # "( current DG )" is a note, not a name
    if s.isupper():                                    # PRABIR CHATTERJEE
        s = ' '.join(w if len(w) <= 2 else w.capitalize() for w in s.split(' '))
    s = re.sub(r'\.(?=[A-Za-z])', '. ', s)             # "H.BORSADWALA", "J.karthik"
    s = ' '.join(w if w == 'de' else w[0].upper() + w[1:] for w in s.split(' '))
    if ',' in s:                                       # "Sivasundaram, P"
        last, first = [p.strip() for p in s.split(',', 1)]
        s = f'{first}. {last}' if len(first) == 1 else f'{first} {last}'
    return SPELL.get(s, s)

def district(v):
    if v is None or str(v).strip() == '':
        return ''
    return str(int(v)) if isinstance(v, (int, float)) else re.sub(r'\s+', ' ', str(v)).strip()

def main(path):
    ws = openpyxl.load_workbook(path)['Committee -  ']
    groups = []
    for r in range(2, ws.max_row + 1):
        a, b, c = (ws.cell(r, i) for i in (1, 2, 3))
        if a.value is not None and fill(a) in HEADING and c.value is None:
            title = tidy(a.value)
            if title in CORE:
                if not groups or groups[0]['title'] != 'Core Team':
                    groups.insert(0, {'title': 'Core Team', 'members': []})
                current = groups[0]
            else:
                current = {'title': title, 'members': []}
                groups.append(current)
            continue
        if c.value is None and a.value is not None and current['title'] == 'Core Team' and tidy(a.value) in KEEP:
            current['members'].append({'role': tidy(a.value), 'name': KEEP[tidy(a.value)], 'district': district(ws.cell(r, 4).value)})
            continue
        if c.value is None:
            if a.value is not None and b.value is None and groups and current['title'] != 'Core Team':   # a note under the heading
                current['note'] = tidy(a.value)
            continue
        if fill(c) == PLACEHOLDER and str(c.value).strip() == 'Lenny':
            continue
        row = [ws.cell(r, i) for i in range(1, 7)]
        if any(fill(x) in RED for x in row) or any('lenny' in str(x.value).lower() for x in row[:3] if x.value):
            continue
        if isinstance(c.value, (int, float)):            # stray notes below the sheet: a district number, not a name
            continue
        role = tidy(a.value) if a.value is not None else ''
        bval = tidy(b.value) if b.value is not None else ''
        if bval.startswith('Aide to'):
            role = f'Aide to {name(a.value)}'          # A has the full name, B a short form
        elif bval.startswith('Facilitator'):
            role = 'Facilitator'
        elif isinstance(a.value, (int, float)):
            role = f'District {int(a.value)}'
        trim = ROLE_TRIM.get(current['title'])
        if trim and role.startswith(trim):
            role = role[len(trim):]
        # the committee asked for these designations to be left off the cards
        if current['title'] == 'Aides' and role.startswith('Aide to'):
            role = ''
        if current['title'].startswith('Facilitators for') and role == 'Facilitator':
            role = ''
        who = name(c.value)
        if (current['title'], who) in REMOVE:
            continue
        current['members'].append({'role': role, 'name': who, 'district': DISTRICT.get(who) or district(ws.cell(r, 4).value)})

    def js(s):
        return "'" + s.replace("\\", "\\\\").replace("'", "\\'") + "'"
    out = ['/* GENERATED by scripts/committees-from-xlsx.py from the committee workbook.',
           ' * Re-run that script on a new sheet rather than editing this file by hand. */',
           '',
           '/** Every committee, in the order the workbook lists them: a title, an',
           ' *  optional note, and its members as designation, name and district (the',
           ' *  Core Team as rows, each starting a new line on the page). */',
           'export const committees = [']
    groups = [g for g in groups if g['title'] not in HIDE]
    for g in groups:
        if g['title'] in ORDER:
            want = ORDER[g['title']]
            g['members'].sort(key=lambda m: want.index(m['name']) if m['name'] in want else len(want))
    for g in groups:
        out.append('  {')
        out.append(f"    title: {js(FULL.get(g['title'], g['title']))},")
        if g.get('note'):
            out.append(f"    note: {js(g['note'])},")
        def member(m, pad):
            d = f", district: {js(m['district'])}" if m['district'] else ''
            out.append(f"{pad}{{ role: {js(m['role'])}, name: {js(m['name'])}{d} }},")
        if g['title'] in ROWS:
            out.append('    rows: [')
            for row in ROWS[g['title']](g['members']):
                out.append('      [')
                for m in row:
                    member(m, '        ')
                out.append('      ],')
            out.append('    ],')
        else:
            out.append('    members: [')
            for m in g['members']:
                member(m, '      ')
            out.append('    ],')
        out.append('  },')
    out.append(']')
    out.append('')
    with open('src/data/committees.js', 'w', encoding='utf-8', newline='\n') as f:
        f.write('\n'.join(out))
    print(f"{len(groups)} committees, {sum(len(g['members']) for g in groups)} members; core rows {[len(r) for r in core_rows(groups[0]['members'])]}")

if __name__ == '__main__':
    main(sys.argv[1])
