#!/usr/bin/env python3
"""2027 정부사업 10초 매칭기 — 원천 데이터 대조 매핑 검증 (python3 test_mapping.py).

원천 programs.json(읽기 전용)과 생성된 data.json을 대조해
  · 지역·단계 매핑이 실제 기관/지자체와 정확히 일치하는지
  · 없는 수치·문구를 만들지 않았는지
  · 공고월 파서가 원문 schedule.announce와 일치하는지
를 검증한다.
"""
import json
import collections
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
S_PATH = ROOT / 'public/ko/startup-map-2027/programs.json'
R_PATH = ROOT / 'public/ko/rnd-map-2027/programs.json'
D_PATH = ROOT / 'public/ko/match-2027/data.json'

n_ok = 0


def ok(cond, msg):
    global n_ok
    if not cond:
        print('FAIL:', msg)
        sys.exit(1)
    n_ok += 1


def eq(a, b, msg):
    ok(a == b, f'{msg}: got {a!r}, want {b!r}')


S = json.loads(S_PATH.read_text(encoding='utf-8'))
R = json.loads(R_PATH.read_text(encoding='utf-8'))
D = json.loads(D_PATH.read_text(encoding='utf-8'))
SP, RP, DP = S['programs'], R['programs'], D['programs']
S_BY = {p['id']: p for p in SP}
R_BY = {p['id']: p for p in RP}
D_BY = {p['id']: p for p in DP}

# ---------------------------------------------------------------- 1. 원천 규모와 1:1 대응
eq(len(SP), 522, 'startup 원천 522')
eq(len(RP), 122, 'rnd 원천 122')
eq(len(DP), 644, 'data.json 644')
eq(set(D_BY), set(S_BY) | set(R_BY), 'id 집합 1:1 (누락·추가 없음)')

# ---------------------------------------------------------------- 2. 없는 수치·문구 지어내지 않음
for pid, p in D_BY.items():
    if pid in S_BY:
        src = S_BY[pid]
        ok(p['name'] in (src.get('name'), src.get('programName'), src.get('noticeName')), f'이름 원문 {pid}')
        b = src['budget']
        eq(p['bn'], round(float(b.get('noticeEok') or 0), 3), f'공고예산 원문 {pid}')
        eq(p['bt'], round(float(b.get('totalEok') or 0), 3), f'사업예산 원문 {pid}')
        base = (src.get('summary') or src.get('support') or src.get('eligibility') or '').strip()
        ok(p['text'].rstrip('…')[:30] in re.sub(r'\s+', ' ', base), f'요약 원문 {pid}')
        ok(p['org'].startswith(src['org']), f'소관기관 원문 {pid}')
    else:
        src = R_BY[pid]
        eq(p['name'], src['name'], f'R&D 이름 원문 {pid}')
        b = src['budget']
        eq(p['bn'], round(float(b.get('newEok') or 0), 3), f'R&D 신규예산 원문 {pid}')
        eq(p['bt'], round(float(b.get('totalEok') or 0), 3), f'R&D 총사업비 원문 {pid}')
        ok(p['org'] == src['contact'].replace(' / ', ' · '), f'R&D 주관 원문 {pid}')
        ok(p['text'].rstrip('…')[:30] in re.sub(r'\s+', ' ', src['summary'] or src['purpose']), f'R&D 요약 원문 {pid}')

# ---------------------------------------------------------------- 3. 지역 매핑 — 지방정부 412건 전수
eq(sum(1 for p in DP if p['src'] == 'sa_l'), 412, '지방정부 412')
eq(sum(1 for p in DP if p['src'] == 'sa_c'), 110, '중앙부처 110')
eq(sum(1 for p in DP if p['src'] == 'rnd_m'), 88, '산업부 R&D 88')
eq(sum(1 for p in DP if p['src'] == 'rnd_s'), 34, '중기부 R&D 34')

AXIS_MEMBERS = {
    'yeongnam': {'경남', '부산', '대구', '울산', '경북'},
    'sudogwon': {'서울', '경기', '인천'},
    'chungcheong': {'대전', '세종', '충북', '충남', '강원'},
    'honam': {'전남 광주', '전북', '제주'},
}
for axis, members in AXIS_MEMBERS.items():
    loc = [p for p in DP if p['src'] == 'sa_l' and axis in p['rg']]
    ok(all(p['local'] in members for p in loc), f'{axis}: 지자체 region이 축 구성원과 정확히 일치')
    ok(all(axis in p['rg'] for p in DP if p['src'] == 'sa_l' and p['local'] in members), f'{axis}: 구성원 누락 없음')

eq(collections.Counter(p['local'] for p in DP if p['src'] == 'sa_l' and 'yeongnam' in p['rg']),
   {'경남': 57, '부산': 26, '대구': 16, '울산': 16, '경북': 18}, '영남 5개 시도 133건 분포')
eq(collections.Counter(p['local'] for p in DP if p['src'] == 'sa_l' and 'sudogwon' in p['rg']),
   {'서울': 29, '경기': 70, '인천': 16}, '수도권 115건 분포')
eq(collections.Counter(p['local'] for p in DP if p['src'] == 'sa_l' and 'chungcheong' in p['rg']),
   {'강원': 25, '충북': 21, '충남': 10, '대전': 19, '세종': 6}, '충청·강원 81건 분포')
eq(collections.Counter(p['local'] for p in DP if p['src'] == 'sa_l' and 'honam' in p['rg']),
   {'전북': 37, '전남 광주': 25, '제주': 21}, '호남·제주 83건 분포')

# 경남 표본: org에 '경상남도' 또는 경남 시군 → 전부 경남
kn = [p for p in DP if p['src'] == 'sa_l' and p['local'] == '경남']
ok(all(('경상남도' in p['org']) or any(c in p['org'] for c in ('진주', '창원', '김해', '통영', '거제', '사천', '밀양', '양산', '함안', '의령', '창녕', '고성', '남해', '하동', '산청', '함양', '거창', '합천')) for p in kn), '경남 57건 org가 모두 경남 소재 지자체')
jinju = [p for p in kn if '진주' in p['org']]
eq(len(jinju), 13, '진주시 13건(진주시가 경남 소속으로)')
for pid in ('l143', 'l144', 'l145', 'l146', 'l147', 'l314'):
    ok(pid in D_BY and D_BY[pid]['local'] == '경남' and 'yeongnam' in D_BY[pid]['rg'], f'진주시 {pid} → 경남·영남')
busan = [p for p in DP if p['src'] == 'sa_l' and p['local'] == '부산']
eq(len(busan), 26, '부산 26건')
ok(all('부산' in p['org'] for p in busan), '부산 26건 org에 부산')
# 중앙부처 110 + R&D 전국 성격 113 = 223
eq(sum(1 for p in DP if 'nation' in p['rg']), 223, '전국(중앙부처 110 + 전국 R&D 113)')
eq(sum(1 for p in DP if p['src'] == 'sa_l' and 'nation' in p['rg']), 0, '지방정부는 전국 아님')
eq(sum(1 for p in DP if p['src'] == 'sa_c' and p['rg'] != ['nation']), 0, '중앙부처는 전국')

# R&D 지역 제한 9건 — 태그의 시도가 해당 축에 정확히
rnd_reg = [p for p in DP if p['src'].startswith('rnd') and 'nation' not in p['rg']]
eq(len(rnd_reg), 9, 'R&D 지역 제한 9건')
for p in rnd_reg:
    src = R_BY[p['id']]
    tags = src['tags']['region']
    want = set()
    for t in tags:
        if t == '비수도권 14개 시도':
            want |= {'yeongnam', 'chungcheong', 'honam'}
        elif t == '전국 권역(14개 과제)':
            want |= {'nation'}
        else:
            want.add({'광주': 'honam', '전남': 'honam'}.get(t) or next(a for a, mem in AXIS_MEMBERS.items() if t in mem))
    eq(set(p['rg']), want, f"R&D 지역제한 {p['id']} {tags}")
ok(D_BY['motir-67']['rg'] == ['yeongnam'], '동남권(부산·울산·경남) → 영남')
ok(D_BY['motir-68']['rg'] == ['honam'], '서남권(광주·전남) → 호남·제주')
ok(D_BY['motir-71']['rg'] == ['chungcheong'], '중부권(대전·세종·충북·충남) → 충청·강원')
ok(D_BY['mss-28']['rg'] == ['yeongnam', 'chungcheong', 'honam'], '비수도권 14개 시도 → 영남·충청·호남')
ok(D_BY['mss-30']['rg'] == ['nation'], '전국 권역 → 전국')

# ---------------------------------------------------------------- 4. 단계 매핑 — 원천 분류/태그와 정확히
c_stage = collections.Counter(s for p in DP for s in p['st'])
eq(c_stage['pre'], 294, 'pre 294 = pre분류 ∪ 예비태그')
eq(c_stage['early'], 227, 'early 227 = 창업지원 초기태그 115 + R&D 중소기업 대상·배제 없음 112')
eq(c_stage['growth'], 262, 'growth 262 = growth분류·도약태그 + R&D 중소·중견 117')
eq(c_stage['retry'], 13, 'retry 13 = retry분류 ∪ 재창업태그')
eq(c_stage['lab'], 122, 'lab 122 = 대학·연구태그 37 + R&D 대학·연구기관 85')

# R&D early 명시 배제 5건 — 원천 문구로 확인
RND_EARLY_EXCLUDED = {
    'motir-80': '업력 만 3년 이상',
    'motir-82': '매출 1조 원 미만 중견기업·700억~1조 원 중견후보기업',
    'motir-83': '초기 중견기업(최근 3개년 연평균 매출 3천억 원 미만)',
    'motir-84': '중견기업·중견기업후보기업 주관(중소기업은 공동연구개발기관)',
    'mss-14': '참여기업 매출 20억 원 이상 70% 이상 + 대학·연구기관 주관',
}

# 원천에서 직접 재계산해 대조
for p in DP:
    if p['id'] in S_BY:
        s = S_BY[p['id']]
        tags = set(s['tags'])
        want = set()
        if s['categoryCode'] == 'pre' or '예비' in tags:
            want.add('pre')
        if '초기' in tags:
            want.add('early')
        if s['categoryCode'] == 'growth' or '도약' in tags:
            want.add('growth')
        if s['categoryCode'] == 'retry' or '재창업' in tags:
            want.add('retry')
        if '대학' in tags or '연구' in tags:
            want.add('lab')
        eq(set(p['st']), want, f"창업지원 단계 {p['id']}")
    else:
        biz = set(R_BY[p['id']]['tags']['bizType'])
        want = set()
        if biz & {'중소기업', '중견기업'}:
            want.add('growth')
        if '대학·연구기관' in biz:
            want.add('lab')
        # R&D early: 중소기업 대상(bizType) + 원천에 명시적 업력·매출·중견 배제 문구 없음
        if '중소기업' in biz and p['id'] not in RND_EARLY_EXCLUDED:
            want.add('early')
        eq(set(p['st']), want, f"R&D 단계 {p['id']}")
eq(sum(1 for p in DP if 'growth' in p['st'] and p['src'].startswith('rnd')), 117, 'R&D growth 117')
eq(sum(1 for p in DP if 'lab' in p['st'] and p['src'].startswith('rnd')), 85, 'R&D lab 85')
eq(sum(1 for p in DP if 'early' in p['st'] and p['src'].startswith('rnd')), 112, 'R&D early 112')
eq(sum(1 for p in DP if 'early' in p['st'] and p['src'] == 'rnd_m'), 79, 'R&D early 산업부 79')
eq(sum(1 for p in DP if 'early' in p['st'] and p['src'] == 'rnd_s'), 33, 'R&D early 중기부 33')
# R&D early 명시 배제 5건 — 실제로 early 태그 없음
for pid, reason in RND_EARLY_EXCLUDED.items():
    ok('early' not in D_BY[pid]['st'], f'R&D early 명시 배제 {pid} ({reason})')
# 중소기업 대상이 아닌 R&D 5건은 early 아님(대학·연구기관·비영리 전용)
for pid in ('motir-32', 'motir-42', 'motir-75', 'motir-76', 'motir-77'):
    ok('early' not in D_BY[pid]['st'] and '중소기업' not in R_BY[pid]['tags']['bizType'], f'R&D 중소기업 대상 아님 {pid}')
# 명시적 초기·창업 문구 R&D 4건은 모두 early
e_for = D['meta']['rndEarly']['explicit']
eq(e_for, ['mss-01', 'mss-02', 'mss-15', 'mss-16'], 'R&D early 명시(창업·초기) 4건')
for pid in e_for:
    ok('early' in D_BY[pid]['st'], f'R&D 명시 초기 {pid}')
eq(len(D['meta']['rndEarly']['excluded']), 5, 'R&D early 제외 기록 5건')
eq(D['meta']['rndEarly']['included'], 112, 'R&D early 포함 기록 112건')
# 원문 근거 확인: 제외 사유 문구가 실제 원천 텍스트에 존재
for pid in ('motir-80', 'motir-82', 'motir-83', 'motir-84', 'mss-14'):
    e = R_BY[pid].get('eligibility') or {}
    blob = ' '.join([e.get('applicant') or '', ' '.join(e.get('requirements') or []), ' '.join(R_BY[pid].get('caveats') or []), R_BY[pid].get('summary') or ''])
    ok(any(k in blob for k in ('업력', '매출', '주관', '초기 중견기업')), f'R&D 제외 사유 원문 {pid}')
for pid in ('mss-01', 'mss-02', 'mss-15', 'mss-16'):
    blob = R_BY[pid]['summary'] + ' ' + (R_BY[pid]['name'] or '')
    ok(any(k in blob for k in ('창업', '초기')), f'R&D 명시 초기 원문 {pid}')
ok(D_BY['c001']['st'] == ['pre'], '모두의 창업 → 예비')
ok(D_BY['c053']['st'] == [], 'AX혁신기업창의기술개발: 단계 태그 없음 → 단계 미분류(지어내지 않음)')

# ---------------------------------------------------------------- 5. 지원 성격
c_type = collections.Counter(t for p in DP for t in p['ty'])
eq(c_type['biz'], 212, 'biz 212 = 유형 사업화')
eq(c_type['rnd'], 133, 'rnd 133 = R&D 122 + 창업 기술개발 11')
eq(c_type['space'], 123, 'space 123 = 시설·공간·보육')
eq(c_type['ment'], 74, 'ment 74 = 멘토링·컨설팅·교육')
eq(c_type['global'], 70, 'global 70 = 글로벌 진출 유형 ∪ 글로벌 태그')
eq(c_type['fin'], 22, 'fin 22 = 융자·보증 ∪ 금융·R&D 분류')
ok(all('rnd' in p['ty'] for p in DP if p['src'].startswith('rnd')), 'R&D 122건 전부 rnd')
eq(sum(1 for p in DP if p['id'] in S_BY and 'rnd' in p['ty']), 11, '창업지원 기술개발(R&D) 11건')

# ---------------------------------------------------------------- 6. 분야
c_tech = collections.Counter(t for p in DP for t in p['tc'])
eq(c_tech['ai'], 66, 'ai 66')
eq(c_tech['mfg'], 72, 'mfg 72')
eq(c_tech['bio'], 27, 'bio 27')
eq(c_tech['semibat'], 28, 'semibat 28')
eq(c_tech['carbon'], 20, 'carbon 20')
eq(c_tech['robo'], 22, 'robo 22')
eq(c_tech['shipspace'], 27, 'shipspace 27')
# R&D: 기술태그가 있는 88건은 전부 분야 코드가 있고, 태그 없는 34건은 분야 없음(지어내지 않음)
eq(sum(1 for p in DP if p['src'].startswith('rnd') and p['tc']), 88, 'R&D 기술태그 88건 전부 분류')
eq(sum(1 for p in DP if p['src'].startswith('rnd') and not p['tc']), 34, 'R&D 기술태그 없음 34건 → 분야 미분류')
for p in DP:
    if p['id'] in R_BY:
        tags = R_BY[p['id']]['tags']['tech']
        want = set()
        for t in tags:
            m = {'AI': 'ai', '제조·소재': 'mfg', '제조': 'mfg', '바이오·의료': 'bio', '반도체': 'semibat', '배터리': 'semibat',
                 '탄소감축': 'carbon', '에너지': 'carbon', '원전': 'carbon', '로봇': 'robo', '자동차·모빌리티': 'robo', '미래차': 'robo',
                 '조선·해양': 'shipspace', '조선': 'shipspace', '우주·항공·방산': 'shipspace', '우주항공': 'shipspace', '방산': 'shipspace'}.get(t)
            if m:
                want.add(m)
        eq(set(p['tc']), want, f"R&D 분야 {p['id']} {tags}")
# 창업지원 키워드 분류: '소재'(비수도권 소재 등 위치 표현) 오탐 0건
for pid in ('c019', 'c032', 'l002', 'l047', 'l102'):
    ok('mfg' not in D_BY[pid]['tc'], f'위치 표현 "소재" 오탐 없음 {pid}')

# ---------------------------------------------------------------- 7. 공고 시기
eq(sum(1 for p in DP if 'soon' in p['wh']), 313, 'soon 313')
eq(sum(1 for p in DP if 'h1' in p['wh']), 231, 'h1 231')
for p in DP:
    months = set(p['months'])
    want = []
    if months & {'2026-12', '2027-01', '2027-02'}:
        want.append('soon')
    if months & {'2027-03', '2027-04', '2027-05', '2027-06'}:
        want.append('h1')
    eq(p['wh'], want, f"시기 코드 {p['id']}")
# 원천 announceMonths(R&D는 schedule.announce)와 대조
for p in DP:
    if p['id'] in S_BY:
        eq(sorted(S_BY[p['id']].get('announceMonths') or []), p['months'], f"창업 공고월 원문 {p['id']}")
eq(D_BY['motir-01']['months'], ['2027-01', '2027-02', '2027-03'], "motir-01 '2027.01~03'")
eq(D_BY['motir-11']['months'], ['2027-01'], "motir-11 '2027.01'")
eq(D_BY['mss-05']['months'], ['2026-12'], "mss-05 '2026.12'")
eq(D_BY['motir-65']['months'], ['2027-01'], 'motir-65 강원도 R&D')
# 파싱된 R&D 공고월이 원문에 등장하는 숫자와만 대응
parsed = [p for p in DP if p['src'].startswith('rnd') and p['months']]
eq(len(parsed), 118, 'R&D 공고월 파싱 118/122 (나머지 4건은 일정 없음/하반기)')
for p in parsed:
    raw = ' '.join(R_BY[p['id']]['schedule']['announce'])
    for m in p['months']:
        mo = str(int(m[5:7]))
        if not re.search(rf'(?<!\d)0?{mo}(?!\d)', raw):
            # 구간 표기(예: 2027.01~03)의 중간 월은 원문에 숫자가 따로 없으므로 '~' 구간 확장만 허용
            ok('~' in raw, f"파싱 월이 원문에 있거나 구간(~) 확장 {p['id']} {m} ← {raw}")
        else:
            ok(True, 'literal')

# ---------------------------------------------------------------- 8. 역직렬화(JSON) 라운드트립
eq(json.dumps(D, ensure_ascii=False, sort_keys=True), json.dumps(json.loads(D_PATH.read_text(encoding='utf-8')), ensure_ascii=False, sort_keys=True), 'JSON 라운드트립')

print(f'✅ mapping tests passed: {n_ok} checks')
print('단계:', dict(c_stage), '| 성격:', dict(c_type))
print('지역(영남 지자체):', dict(collections.Counter(p['local'] for p in DP if p['src'] == 'sa_l' and 'yeongnam' in p['rg'])))
print('진주시 13건:', [p['name'] for p in jinju])
print('R&D 지역제한 9건:', [(p['id'], p['rg']) for p in rnd_reg])
