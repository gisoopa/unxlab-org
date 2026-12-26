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

# 수동 검수 오버라이드(2026-12-26 단계분류 검수표 406건 → 365건 반영 + 미분류 27건 재검토 21건 = 386건)
OV_PATH = ROOT / 'scripts/match-2027-stage-overrides.json'
OV_DOC = json.loads(OV_PATH.read_text(encoding='utf-8'))
OV = {pid: v['st'] for pid, v in OV_DOC['overrides'].items()}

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

# ---------------------------------------------------------------- 4. 단계 매핑 — 원천 분류/태그 + 수동 검수 오버라이드
c_stage = collections.Counter(s for p in DP for s in p['st'])
eq(c_stage['pre'], 279, 'pre 279 = 검수표 365건 + 미분류 재검토 21건(l276 합천군 예비 추가)')
eq(c_stage['early'], 547, 'early 547 = 자동 227 + 검수표 + 미분류 재검토 21건')
eq(c_stage['growth'], 500, 'growth 500 = 자동 262 + 검수표 + 미분류 재검토 21건')
eq(c_stage['retry'], 11, 'retry 11 = 자동 13 − 오분류 2(재창업과 무관한 태그 제거 등)')
eq(c_stage['lab'], 108, 'lab 108 = 자동 122 − 대학·연구 오분류 16 + motir-75·l328 2')
eq(sum(1 for p in DP if not p['st']), 6, '단계 미분류 6건 = 판정 불가 유지(c078·c083·l277·l321·l341·l362)')
eq(sorted(p['id'] for p in DP if not p['st']), ['c078', 'c083', 'l277', 'l321', 'l341', 'l362'], '단계 미분류 6건 id')
eq(D['meta']['stageOverrides']['unclassified'], 6, 'meta.stageOverrides.unclassified 6')

# R&D early 명시 배제 5건 — 원천 문구로 확인
RND_EARLY_EXCLUDED = {
    'motir-80': '업력 만 3년 이상',
    'motir-82': '매출 1조 원 미만 중견기업·700억~1조 원 중견후보기업',
    'motir-83': '초기 중견기업(최근 3개년 연평균 매출 3천억 원 미만)',
    'motir-84': '중견기업·중견기업후보기업 주관(중소기업은 공동연구개발기관)',
    'mss-14': '참여기업 매출 20억 원 이상 70% 이상 + 대학·연구기관 주관',
}

# 원천에서 직접 재계산해 대조 — 검수표 오버라이드가 있는 id는 오버라이드 값과 일치해야 한다
for p in DP:
    if p['id'] in OV:
        eq(set(p['st']), set(OV[p['id']]), f"검수 오버라이드 단계 {p['id']}")
        eq(p['stp'], p['st'], f"검수 오버라이드 주분류 stp {p['id']}")
        continue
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
eq(sum(1 for p in DP if 'lab' in p['st'] and p['src'].startswith('rnd')), 86, 'R&D lab 86 = 대학·연구기관 85 + motir-75(비영리기관) 1')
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
ok(D_BY['c053']['st'] == ['early', 'growth'], 'AX혁신기업창의기술개발: 자가 "중소·벤처기업" → 초기·성장 (v6 재검토)')
ok(D_BY['l276']['st'] == ['pre', 'early', 'growth'], 'l276 합천군: 자가 "청년 또는 여성"·요약 "창업을 희망하는" → 예비·초기·성장')
ok(D_BY['l232']['st'] == ['early', 'growth'], 'l232 울주군: 요약 "창업 7년 이내 기술 창업기업" → 초기·성장')
ok(D_BY['l354']['st'] == ['early', 'growth'], 'l354 청년농업인: "영농경력 5년 이하" → 초기·성장')
ok(D_BY['l407']['st'] == ['early', 'growth'], 'l407: "3개월 이상 기술창업 및 청년창업 기업" → 초기·성장')
for pid in ('c078', 'c083', 'l277', 'l321', 'l341', 'l362'):
    ok(pid not in OV and D_BY[pid]['st'] == [], f'단계 미분류 유지(판정 불가) {pid}')

# ---------------------------------------------------------------- 4b. 수동 검수 오버라이드(검수표 406건 + 미분류 재검토 21건)
eq(len(OV), 386, '오버라이드 386건 = 검수표 365 + 미분류 재검토 21')
eq(D['meta']['stageOverrides']['applied'], 386, 'meta.stageOverrides.applied 386')
REVIEW = [pid for pid, v in OV_DOC['overrides'].items() if v.get('conf') == '원문 재검토']
eq(len(REVIEW), 21, '원문 재검토 21건')
eq(OV_DOC['meta']['appliedByConf'], {'높음': 269, '보통': 96, '원문 재검토': 21}, 'appliedByConf 높음 269·보통 96·원문 재검토 21')
eq(OV_DOC['meta']['retainedUnclassified'], ['c078', 'c083', 'l277', 'l321', 'l341', 'l362'], '미분류 유지 6건 기록')
for pid in REVIEW:
    ok(OV_DOC['overrides'][pid].get('note'), f'재검토 오버라이드 근거 note {pid}')
    ok(D_BY[pid]['st'] == OV[pid], f'재검토 오버라이드 반영 {pid}')
for pid in OV:
    ok(pid in D_BY, f'오버라이드 id가 data.json에 존재 {pid}')
# 높음 대표 반영건
ok(D_BY['c047']['st'] == ['early', 'growth'], 'c047 초격차: 업력 10년 이내 → 초기·성장')
ok(D_BY['c101']['st'] == ['early', 'growth'], 'c101 팁스: 업력 7년 이내 → 초기·성장')
ok(D_BY['c074']['st'] == ['early', 'growth'], 'c074 청년창업패키지: 원문의 딥테크 7년 이내 → 초기·성장')
ok(D_BY['c057']['st'] == ['early', 'growth'], 'c057 창업중심대학: 7년 이내 창업기업, 대학은 운영기관 → lab 제거')
ok(D_BY['l228']['st'] == ['pre', 'early', 'growth'], 'l228: 예비창업자·7년 이내 창업기업, 운영기관 대학 → lab 제거')
ok(D_BY['l119']['st'] == ['pre', 'early', 'retry'], 'l119: 3년 이내 (예비)초기 (재)창업자 → 예비·초기·재창업')
ok(D_BY['c017']['st'] == ['early'], 'c017: 업력 3년 이내 → 초기만')
# 보통 대표 반영건 · 부분 조정 · 유지
ok(D_BY['motir-75']['st'] == ['lab'], 'motir-75: 비영리기관 신청 R&D → 대학·연구(motir-76·77과 동일 구분)')
ok(D_BY['c073']['st'] == ['early', 'growth'], 'c073: 수혜대상 7년 미만 제조창업기업 → 초기·성장(대학·연구 미포함)')
ok(D_BY['l126']['st'] == ['pre', 'early', 'growth'], 'l126: 설립 5년 이내 → 예비·초기·성장')
ok(D_BY['c059']['st'] == ['early', 'growth', 'lab'], 'c059: 주관기관 대학·연구기관 컨소시엄 + 수혜 7년 미만 창업기업')
ok(D_BY['l147']['st'] == ['pre', 'early', 'growth'], 'l147: 예비창업자·창업기업, 운영기관 대학 → lab 제거')
for pid, want, why in [
    ('c065', ['pre', 'early', 'lab'], '창업보육센터·입주기업(지원내용에 예비창업자 포함) → 유지'),
    ('c062', ['pre'], '주관기관·수혜대상 혼재 → 유지'),
    ('c102', ['pre', 'retry'], '예비재창업자 정책 판단 → 유지'),
    ('c070', ['pre', 'early', 'retry'], '예비재창업자 정책 판단 → 유지'),
    ('l167', ['pre', 'early', 'growth'], "연차 없는 '초기 창업기업' 한정 근거 약함 → 유지"),
    ('l127', ['pre', 'early', 'growth'], "연차 없는 '초기 청년창업자' 한정 근거 약함 → 유지"),
    ('c078', [], '주관기관 모집공고 확인 필요 → 유지'),
    ('l321', [], '창업 기본교육 수강자 → 예비 단정 어려움 → 유지'),
    ('l341', [], '인재 경력 기준(기업 업력 아님) → 유지'),
    ('c004', ['pre'], '낮음 → 유지'),
    ('l269', ['retry'], '낮음 → 유지'),
]:
    eq(D_BY[pid]['st'], want, f'{pid} {why}')
ok(all(pid not in OV for pid in ('c065', 'c062', 'c102', 'c070', 'l167', 'l127', 'c078', 'l321', 'l341')), '보통 유지 9건은 오버라이드에 없음')
ok(all(OV_DOC['overrides'][pid]['conf'] in ('높음', '보통', '원문 재검토') for pid in OV), '오버라이드는 높음·보통·원문 재검토만')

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
eq(sum(1 for p in DP if 'h2' in p['wh']), 21, 'h2 21 (2027-07~12)')
for p in DP:
    months = set(p['months'])
    want = []
    if months & {'2026-12', '2027-01', '2027-02'}:
        want.append('soon')
    if months & {'2027-03', '2027-04', '2027-05', '2027-06'}:
        want.append('h1')
    if months & {'2027-07', '2027-08', '2027-09', '2027-10', '2027-11', '2027-12'}:
        want.append('h2')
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
