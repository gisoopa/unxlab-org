#!/usr/bin/env python3
"""2027 정부사업 10초 매칭기 — 데이터 빌더 + 매핑 검증.

실행: python3 scripts/build-match-2027-data.py  (data.json 재생성 + 커버리지 리포트 출력)

원천(읽기 전용):
  - public/ko/startup-map-2027/programs.json  (522행)
  - public/ko/rnd-map-2027/programs.json      (122행)

출력:
  - public/ko/match-2027/data.json  (슬림 644건: 필터 코드 사전 계산)
  - 매핑 커버리지 리포트(stdout)

규칙 원칙: 원천의 문자열(분류·유형·지역·태그·요약·예산·공고월)만 사용해 결정적으로 분류한다.
없는 수치·자격·마감일은 만들지 않는다.

수동 검수 반영(단계 st):
  - scripts/match-2027-stage-overrides.json (2026-12-26 단계분류 검수표 406건 검수 결과)
  - 확신도 높음 269건 전원 + 보통 105건 중 원문상 명백한 96건(그중 3건은 원문 재확인 후 조정) +
    R&D motir-75 1건 = 365건. 보통 유지 9건 · 낮음 31건 · 원문 확인 1건은 기존 분류 유지.
  - 2차 재검토(2026-12-26 v6): 단계 미분류 27건 전수의 eligibility/summary 원문을 확인해
    원문상 단계를 판독할 수 있는 21건 추가(초기·성장 20 + 예비·초기·성장 1). 판정 불가 6건
    (c078·c083·l277·l321·l341·l362)만 미분류로 유지.
  - 이 파일은 자동 분류(classify_startup·classify_rnd) 결과를 덮어쓴다. 빌더를 다시 돌려도 유지된다.
"""
from __future__ import annotations

import argparse
import collections
import json
import re
from pathlib import Path

# ---------------------------------------------------------------- 지역 매핑
# 창업지원 지방정부 `region` 값(16개 시도 표기) → 5개 지역 축
REGION_TO_AXIS = {
    '경남': 'yeongnam', '부산': 'yeongnam', '대구': 'yeongnam', '울산': 'yeongnam', '경북': 'yeongnam',
    '서울': 'sudogwon', '경기': 'sudogwon', '인천': 'sudogwon',
    '대전': 'chungcheong', '세종': 'chungcheong', '충북': 'chungcheong', '충남': 'chungcheong', '강원': 'chungcheong',
    '전남 광주': 'honam', '전북': 'honam', '제주': 'honam',
}
# R&D `tags.region` 표기 → 축
RND_REGION_TAG = {
    '강원': ['chungcheong'],
    '대구': ['yeongnam'], '경북': ['yeongnam'], '부산': ['yeongnam'], '울산': ['yeongnam'], '경남': ['yeongnam'],
    '광주': ['honam'], '전남': ['honam'], '전북': ['honam'], '제주': ['honam'],
    '대전': ['chungcheong'], '세종': ['chungcheong'], '충북': ['chungcheong'], '충남': ['chungcheong'],
    '비수도권 14개 시도': ['yeongnam', 'chungcheong', 'honam'],
    '전국 권역(14개 과제)': ['nation'],
}
REGION_AXES = ['nation', 'yeongnam', 'sudogwon', 'chungcheong', 'honam']

# ---------------------------------------------------------------- R&D 기술태그 → 7개 분야
RND_TECH = {
    'AI': 'ai',
    '제조·소재': 'mfg', '제조': 'mfg',
    '바이오·의료': 'bio',
    '반도체': 'semibat', '배터리': 'semibat',
    '탄소감축': 'carbon', '에너지': 'carbon', '원전': 'carbon',
    '로봇': 'robo', '자동차·모빌리티': 'robo', '미래차': 'robo',
    '조선·해양': 'shipspace', '조선': 'shipspace', '우주·항공·방산': 'shipspace', '우주항공': 'shipspace', '방산': 'shipspace',
}
# 표에 없는 태그(그대로 두고 '전체'에서만 보임) — 디스플레이
RND_TECH_UNMAPPED = {'디스플레이'}

# ---------------------------------------------------------------- 창업지원 키워드 분야 분류
# (공식 기술 태그가 없는 창업지원 사업은 사업명·요약·지원내용·자격 원문 키워드로만 분류)
KW_STARTUP = {
    'ai': [r'(?<![A-Za-z])AI(?![A-Za-z])', r'인공지능', r'초거대', r'(?<![A-Za-z])LLM(?![A-Za-z])', r'생성형',
           r'머신러닝', r'딥러닝', r'(?<![A-Za-z])AX(?![A-Za-z])'],
    'mfg': [r'제조', r'신소재', r'소재·부품', r'소재부품', r'핵심소재', r'첨단소재', r'화학소재', r'소재산업',
            r'소재\s?산업', r'소재\s?기술', r'소재\s?분야', r'금형', r'뿌리산업', r'스마트공장'],
    'bio': [r'바이오', r'의료', r'헬스케어', r'제약', r'의약', r'의료기기'],
    'semibat': [r'반도체', r'배터리', r'이차전지'],
    'carbon': [r'탄소', r'에너지', r'신재생', r'태양광', r'풍력', r'수소', r'원전'],
    'robo': [r'로봇', r'모빌리티', r'자율주행', r'전기차', r'미래차', r'드론', r'(?<![A-Za-z])UAM(?![A-Za-z])'],
    'shipspace': [r'조선', r'우주', r'항공', r'방산', r'국방', r'위성', r'발사체'],
}
KW_STARTUP_TAGS = {'방산': 'shipspace'}

STAGES = ['pre', 'early', 'growth', 'retry', 'lab']
TYPES = ['biz', 'rnd', 'space', 'global', 'ment', 'fin']
TECHS = ['ai', 'mfg', 'bio', 'semibat', 'carbon', 'robo', 'shipspace']
WHENS = ['soon', 'h1', 'h2']
SOURCES = ['sa_c', 'sa_l', 'rnd_m', 'rnd_s']

SOON_MONTHS = {'2026-12', '2027-01', '2027-02'}
H1_MONTHS = {'2027-03', '2027-04', '2027-05', '2027-06'}
H2_MONTHS = {'2027-07', '2027-08', '2027-09', '2027-10', '2027-11', '2027-12'}

MONTH_RE = re.compile(r'^(\d{4})-(\d{2})$')


def _clean_num(x):
    if x is None:
        return None
    try:
        f = float(x)
    except (TypeError, ValueError):
        return None
    return round(f, 3)


def parse_rnd_months(arr):
    """R&D schedule.announce 문자열 목록 → ['YYYY-MM', ...] (결정적 파서)."""
    out = set()
    for tok in arr or []:
        t = re.sub(r'\([^)]*\)', '', str(tok)).strip()
        if not t:
            continue
        # '2027.01~03', '2027.01~', '2026.12~2027.01', '2~3월', '3월', '2026.12월', '2027.01'
        m = re.match(r'^(?:(\d{4})\.)?(\d{1,2})(?:월)?\s*~\s*(?:(\d{4})\.)?(\d{1,2})?월?$', t)
        if m:
            y1 = int(m.group(1) or 2027)
            mo1 = int(m.group(2))
            if m.group(4):
                y2 = int(m.group(3) or y1)
                mo2 = int(m.group(4))
            else:  # '2027.01~' → 시작 월만
                y2, mo2 = y1, mo1
            y, mo = y1, mo1
            if (y, mo) > (y2, mo2):
                y2, mo2 = y1, mo1  # 잘못된 역순 표기는 첫 값만
            guard = 0
            while (y, mo) <= (y2, mo2) and guard < 24:
                out.add(f'{y:04d}-{mo:02d}')
                mo += 1
                if mo > 12:
                    y, mo = y + 1, 1
                guard += 1
            continue
        m = re.match(r'^(?:(\d{4})\.)?(\d{1,2})월?$', t)
        if m:
            y = int(m.group(1) or 2027)
            out.add(f'{y:04d}-{int(m.group(2)):02d}')
            continue
        # '하반기' 등 월이 없는 표현은 일정 확인 대상(빈 값 유지)
    return sorted(out)


def when_codes(months):
    s = set(months)
    wh = []
    if s & SOON_MONTHS:
        wh.append('soon')
    if s & H1_MONTHS:
        wh.append('h1')
    if s & H2_MONTHS:
        wh.append('h2')
    return wh


def clamp_text(s, n=220):
    s = re.sub(r'\s+', ' ', str(s or '')).strip()
    return s if len(s) <= n else s[: n - 1].rstrip() + '…'


def classify_startup(p):
    tags = set(p.get('tags') or [])
    cat = p.get('categoryCode')
    typ = p.get('type')
    scope = p.get('scope')

    # 1) 단계
    st = []
    if cat == 'pre' or '예비' in tags:
        st.append('pre')
    if '초기' in tags:
        st.append('early')
    if cat == 'growth' or '도약' in tags:
        st.append('growth')
    if cat == 'retry' or '재창업' in tags:
        st.append('retry')
    if '대학' in tags or '연구' in tags:
        st.append('lab')

    # 2) 지원 성격
    ty = []
    if typ == '사업화':
        ty.append('biz')
    if typ == '기술개발(R&D)':
        ty.append('rnd')
    if typ == '시설·공간·보육':
        ty.append('space')
    if typ == '글로벌 진출' or '글로벌' in tags:
        ty.append('global')
    if typ == '멘토링·컨설팅·교육':
        ty.append('ment')
    if typ == '융자·보증' or cat == 'finance':
        ty.append('fin')

    # 3) 지역
    if scope == '중앙부처':
        rg = ['nation']
    else:
        axis = REGION_TO_AXIS.get(p.get('region'))
        if not axis:
            raise ValueError(f"지역 미매핑: {p['id']} region={p.get('region')!r}")
        rg = [axis]

    # 4) 분야(키워드)
    text = ' '.join(str(p.get(k) or '') for k in ('name', 'summary', 'support', 'eligibility'))
    tc = []
    for code, pats in KW_STARTUP.items():
        if any(re.search(pat, text) for pat in pats):
            tc.append(code)
    for tag, code in KW_STARTUP_TAGS.items():
        if tag in tags and code not in tc:
            tc.append(code)
    tc = [c for c in TECHS if c in tc]

    # 6) 주분류(정렬 보너스용): 분류 코드로 직접 그 단계에 속하는지
    stp = []
    if cat in ('pre', 'growth', 'retry'):
        stp.append(cat)
    if '초기' in tags:
        stp.append('early')
    if '도약' in tags and 'growth' not in stp:
        stp.append('growth')

    # 5) 공고 시기
    months = sorted(m for m in (p.get('announceMonths') or []) if MONTH_RE.match(m))

    return st, ty, rg, tc, months, stp


def _rnd_elig_blob(p):
    """R&D 원천 텍스트(applicant·requirements·caveats·summary)를 한 덩어리로."""
    e = p.get('eligibility') or {}
    return ' | '.join([
        str(e.get('applicant') or ''),
        ' '.join(str(x) for x in (e.get('requirements') or [])),
        ' '.join(str(x) for x in (p.get('caveats') or [])),
        str(p.get('summary') or ''),
    ])


# 초기 창업(3년 이내) 배제 문구 — 원천에 명백히 적힌 업력·매출·중견 제한만 판별한다.
RND_EARLY_EXCLUDE = [
    (re.compile(r'업력\s*(?:만\s*)?\d+\s*년\s*이상'), '업력 N년 이상 요건'),
    (re.compile(r'매출[^.)\n]{0,20}?(?:이상|미만)'), '매출 기준 요건(매출 … 이상/미만)'),
    (re.compile(r'초기\s*중견기업'), '초기 중견기업 전용(매출 기준 중견기업)'),
    (re.compile(r'중견기업[^.\n]{0,16}?주관'), '중견기업·중견후보기업 주관(중소기업은 공동참여만)'),
]
# 초기 창업 성격이 원문에 직접 적힌 R&D (창업성장기술개발·TIPS 등) — 참고 표시용
RND_EARLY_EXPLICIT_RE = re.compile(r'창업|초기')


def rnd_early(p, biz):
    """R&D 122건의 early(초기 창업) 태깅 판정.

    반환: (include: bool, reason: str|None, explicit: bool)
      - 중소기업이 신청 가능 대상(bizType)이고
      - 업력·매출·중견 등 명시적 배제 문구가 없으면 early 포함.
      - 문구가 있으면 정직하게 제외하고 사유 문자열을 남긴다.
    """
    if '중소기업' not in biz:
        return False, None, False  # 중소기업 대상 아님(대학·연구기관·비영리 전용 등) — early 후보 아님
    blob = _rnd_elig_blob(p)
    for rx, reason in RND_EARLY_EXCLUDE:
        if rx.search(blob):
            return False, reason, False
    explicit = bool(RND_EARLY_EXPLICIT_RE.search(' '.join([
        str(p.get('name') or ''), str(p.get('summary') or ''), str((p.get('eligibility') or {}).get('applicant') or ''),
    ])))
    return True, None, explicit


def classify_rnd(p):
    tags = p.get('tags') or {}
    biz = set(tags.get('bizType') or [])

    st = []
    if '중소기업' in biz or '중견기업' in biz:
        st.append('growth')
    if '대학·연구기관' in biz:
        st.append('lab')
    early_ok, _early_reason, _early_explicit = rnd_early(p, biz)
    if early_ok:
        st.append('early')
    st = [s for s in STAGES if s in st]

    ty = ['rnd']

    rtags = tags.get('region') or []
    if rtags:
        rg = []
        for t in rtags:
            if t not in RND_REGION_TAG:
                raise ValueError(f"R&D 지역태그 미매핑: {p['id']} {t!r}")
            for a in RND_REGION_TAG[t]:
                if a not in rg:
                    rg.append(a)
    else:
        rg = ['nation']
    rg = [a for a in REGION_AXES if a in rg]

    tc = set()
    for t in tags.get('tech') or []:
        if t in RND_TECH:
            tc.add(RND_TECH[t])
    tc = [c for c in TECHS if c in tc]

    months = parse_rnd_months((p.get('schedule') or {}).get('announce') or [])

    stp = []
    if '중소기업' in biz or '중견기업' in biz:
        stp.append('growth')
    if '대학·연구기관' in biz:
        stp.append('lab')

    return st, ty, rg, tc, months, stp


def fmt_org_startup(p):
    org = (p.get('org') or '').strip()
    agency = (p.get('agency') or '').strip()
    if agency in ('', '-', '공모예정'):
        return org
    return f'{org} · {agency}'


def fmt_org_rnd(p):
    c = (p.get('contact') or '').strip()
    return c.replace(' / ', ' · ')


def month_label(months):
    """['2027-02','2027-03'] → '2027년 2월·3월 공고 예정' / ['2026-12','2027-05'] → '2026년 12월·2027년 5월 공고 예정'"""
    out, last_year = [], None
    for m in months:
        mo = MONTH_RE.match(m)
        if not mo:
            continue
        y, mm = int(mo.group(1)), int(mo.group(2))
        out.append(f'{y}년 {mm}월' if y != last_year else f'{mm}월')
        last_year = y
    return ('·'.join(out) + ' 공고 예정') if out else ''


# ---------------------------------------------------------------- 수동 검수 오버라이드
OVERRIDES_PATH = Path(__file__).resolve().parent / 'match-2027-stage-overrides.json'


def load_stage_overrides(path: Path):
    """검수표 오버라이드 JSON → {id: {'st': [...], ...}}. 형식 오류는 즉시 실패."""
    doc = json.loads(path.read_text(encoding='utf-8'))
    raw = doc.get('overrides') if isinstance(doc, dict) and 'overrides' in doc else doc
    out = {}
    for pid, val in raw.items():
        st = val.get('st') if isinstance(val, dict) else val
        if not isinstance(st, list) or not st:
            raise ValueError(f'오버라이드 단계 비어 있음: {pid} {st!r}')
        bad = [s for s in st if s not in STAGES]
        if bad:
            raise ValueError(f'오버라이드 단계 코드 미인식: {pid} {bad!r}')
        out[pid] = {'st': [s for s in STAGES if s in st], 'conf': val.get('conf') if isinstance(val, dict) else None,
                    'note': val.get('note') if isinstance(val, dict) else None}
    return out


def build(startup_path: Path, rnd_path: Path, overrides=None):
    S = json.loads(startup_path.read_text(encoding='utf-8'))
    R = json.loads(rnd_path.read_text(encoding='utf-8'))
    Sprogs, Rprogs = S['programs'], R['programs']
    assert len(Sprogs) == 522 and len(Rprogs) == 122, (len(Sprogs), len(Rprogs))

    out = []
    for p in Sprogs:
        st, ty, rg, tc, months, stp = classify_startup(p)
        scope = p.get('scope')
        src = 'sa_c' if scope == '중앙부처' else 'sa_l'
        budget = p.get('budget') or {}
        notice, total = _clean_num(budget.get('noticeEok')), _clean_num(budget.get('totalEok'))
        status = p.get('announceStatus') or ''
        if months:
            month_txt = month_label(months)
        elif status == '상시':
            month_txt = '상시 모집'
        elif status == '27년 없음':
            month_txt = '2027년 공고 없음'
        else:
            month_txt = '공고 일정 확인'
        rec = {
            'id': p['id'],
            'src': src,
            'name': p.get('name') or p.get('programName') or p.get('noticeName') or '',
            'org': fmt_org_startup(p),
            'months': months,
            'mtxt': month_txt,
            'status': status,
            'bn': notice,
            'bt': total,
            'text': clamp_text(p.get('summary') or p.get('support') or p.get('eligibility'), 200),
            'st': st, 'stp': stp, 'ty': ty, 'rg': rg, 'tc': tc, 'wh': when_codes(months),
            'local': None if scope == '중앙부처' else p.get('region'),
            'recruit': bool(p.get('recruit')),
            'shaded': bool(p.get('shaded')),
            'link': f'/ko/startup-map-2027/#{p["id"]}',
        }
        out.append(rec)

    early_rnd = {'included': [], 'explicit': [], 'excluded': [], 'notSmallBiz': []}
    for p in Rprogs:
        st, ty, rg, tc, months, stp = classify_rnd(p)
        _biz = set((p.get('tags') or {}).get('bizType') or [])
        _ok, _reason, _explicit = rnd_early(p, _biz)
        if 'early' in st:
            early_rnd['included'].append(p['id'])
            if _explicit:
                early_rnd['explicit'].append(p['id'])
        elif _reason:
            early_rnd['excluded'].append({'id': p['id'], 'name': p.get('name') or '', 'reason': _reason})
        elif '중소기업' not in _biz:
            early_rnd['notSmallBiz'].append(p['id'])
        code = p.get('ministryCode')
        src = 'rnd_m' if code == 'motir' else 'rnd_s'
        if code not in ('motir', 'mss'):
            raise ValueError(f"R&D ministryCode 미인식: {p['id']} {code}")
        budget = p.get('budget') or {}
        new, total = _clean_num(budget.get('newEok')), _clean_num(budget.get('totalEok'))
        rec = {
            'id': p['id'],
            'src': src,
            'name': p.get('name') or p.get('shortName') or '',
            'org': fmt_org_rnd(p),
            'months': months,
            'mtxt': month_label(months) if months else '공고 일정 확인',
            'status': '예정' if months else '',
            'bn': new,
            'bt': total,
            'text': clamp_text(p.get('summary') or p.get('purpose'), 200),
            'st': st, 'stp': stp, 'ty': ty, 'rg': rg, 'tc': tc, 'wh': when_codes(months),
            'local': None,
            'recruit': True,
            'shaded': False,
            'link': f'/ko/rnd-map-2027/#{p["id"]}',
        }
        out.append(rec)

    # 수동 검수(검수표) 단계 오버라이드 — 자동 분류 결과를 덮어쓴다(주분류 stp도 함께 갱신).
    applied_overrides = 0
    if overrides:
        known = {x['id']: x for x in out}
        unknown = [pid for pid in overrides if pid not in known]
        if unknown:
            raise ValueError(f'오버라이드 id가 원천에 없음: {unknown[:5]}')
        for pid, ov in overrides.items():
            rec = known[pid]
            rec['st'] = list(ov['st'])
            rec['stp'] = list(ov['st'])
            applied_overrides += 1

    meta = {
        'title': '2027 정부사업 10초 매칭기 — 통합 데이터 (창업지원 522 + R&D 122)',
        'generatedAt': '2026-12-26',
        'basis': {
            'startup': S['meta'].get('basis'),
            'rnd': R['meta'].get('basis'),
        },
        'counts': {
            'total': len(out),
            'startup': len(Sprogs), 'rnd': len(Rprogs),
            'sa_c': sum(1 for x in out if x['src'] == 'sa_c'),
            'sa_l': sum(1 for x in out if x['src'] == 'sa_l'),
            'rnd_m': sum(1 for x in out if x['src'] == 'rnd_m'),
            'rnd_s': sum(1 for x in out if x['src'] == 'rnd_s'),
        },
        'rndEarly': {
            'included': len(early_rnd['included']),
            'explicit': early_rnd['explicit'],
            'excluded': early_rnd['excluded'],
            'notSmallBiz': len(early_rnd['notSmallBiz']),
        },
        'stageOverrides': {
            'file': 'scripts/match-2027-stage-overrides.json',
            'applied': applied_overrides,
            'basis': '2026-12-26 단계분류 검수표 406건 — 높음 269 전원 + 보통 96(motir-75 포함) 반영 + 미분류 27건 재검토로 원문 판독 가능 21건 추가(원문 재검토), 판정 불가 6건 유지',
            'unclassified': sum(1 for x in out if not x['st']),
        },
    }
    return {'meta': meta, 'programs': out}


def report(data):
    progs = data['programs']
    rep = {}
    print('=== 2027 정부사업 10초 매칭기 — 매핑 커버리지 리포트 ===')
    print('총 건수:', len(progs), data['meta']['counts'])

    def tally(key):
        c = collections.Counter()
        for p in progs:
            for v in p[key]:
                c[v] += 1
        return dict(c)

    for key, name in (('st', '단계'), ('ty', '지원 성격'), ('rg', '지역'), ('tc', '분야'), ('wh', '공고 시기')):
        t = tally(key)
        print(f'[{name}]', {k: t.get(k, 0) for k in (STAGES if key == 'st' else TYPES if key == 'ty' else REGION_AXES if key == 'rg' else TECHS if key == 'tc' else WHENS)})
        rep[key] = t

    # 무분류
    no_st = [p['id'] for p in progs if not p['st']]
    print('단계 미분류 id:', no_st)
    no_ty = [p['id'] for p in progs if not p['ty']]
    no_tc = [p['id'] for p in progs if not p['tc']]
    no_wh = [p['id'] for p in progs if not p['wh']]
    print(f'단계 미분류 {len(no_st)}건 · 성격 미분류(행사·인력) {len(no_ty)}건 · 분야 미분류 {len(no_tc)}건 · 시기 밖/미정 {len(no_wh)}건')

    # R&D early(초기 창업) 태깅 결과
    re_meta = data['meta'].get('rndEarly') or {}
    r_early = [p for p in progs if p['src'].startswith('rnd') and 'early' in p['st']]
    r_total = sum(1 for p in progs if p['src'].startswith('rnd'))
    print(f"\n[R&D early 태깅] 포함 {len(r_early)}/{r_total}건 (명시적 초기·창업 {len(re_meta.get('explicit') or [])}건: {', '.join(re_meta.get('explicit') or [])})")
    print(f"   중소기업 대상 아님 {re_meta.get('notSmallBiz')}건 · 명시 배제 {len(re_meta.get('excluded') or [])}건")
    for x in re_meta.get('excluded') or []:
        print(f"   제외 {x['id']} {x['name'][:40]} — {x['reason']}")
    print('   R&D early 출처별:', dict(collections.Counter(p['src'] for p in r_early)))
    rep['unclassified'] = {'st': len(no_st), 'ty': len(no_ty), 'tc': len(no_tc), 'wh': len(no_wh)}

    # R&D 공고월 파싱
    r = [p for p in progs if p['src'].startswith('rnd')]
    parsed = sum(1 for p in r if p['months'])
    print(f'R&D 공고월 파싱 성공 {parsed}/{len(r)}건 · 시기(soon+h1) 해당 {sum(1 for p in r if p["wh"])}/{len(r)}건')
    rep['rnd_months_parsed'] = parsed

    # 지역 검증 샘플
    print('\n[지역 축별 건수] — 창업지원(지방정부)/전국(중앙부처+R&D)')
    for axis in REGION_AXES:
        c = collections.Counter(p['src'] for p in progs if axis in p['rg'])
        print(' ', axis, dict(c), '합', sum(c.values()))
        rep.setdefault('region_by_src', {})[axis] = dict(c)

    # 경남·진주·부산·영남 샘플 확인
    print('\n[영남 지역 표본] 지방정부 region 분포:', dict(collections.Counter(p['local'] for p in progs if p['local'] and 'yeongnam' in p['rg'])))
    print('[진주시 사업]', sum(1 for p in progs if p['local'] == '경남' and '진주' in p['org']), '건')
    for p in [x for x in progs if x['local'] == '경남' and '진주' in x['org']][:6]:
        print('   ', p['id'], p['name'], '|', p['org'], '| st', p['st'], '| ty', p['ty'], '| wh', p['wh'])
    print('[영남 지방정부 외 지역 혼입 점검]', sum(1 for p in progs if 'yeongnam' in p['rg'] and p['src'] == 'sa_l' and p['local'] not in ('경남', '부산', '대구', '울산', '경북')))
    print('[수도권 축 지방정부]', dict(collections.Counter(p['local'] for p in progs if p['src'] == 'sa_l' and 'sudogwon' in p['rg'])))
    print('[충청·강원 축 지방정부]', dict(collections.Counter(p['local'] for p in progs if p['src'] == 'sa_l' and 'chungcheong' in p['rg'])))
    print('[호남·제주 축 지방정부]', dict(collections.Counter(p['local'] for p in progs if p['src'] == 'sa_l' and 'honam' in p['rg'])))
    for p in [x for x in progs if x['src'].startswith('rnd') and x['rg'] != ['nation']]:
        print('   R&D 지역제한:', p['id'], p['name'][:36], p['rg'])
    print('\n[지방정부 412건 지역 매핑 누락]', sum(1 for p in progs if p['src'] == 'sa_l' and not p['rg']))
    print('[분야: 창업지원 키워드 매칭 건수]', {c: sum(1 for p in progs if p['src'].startswith('sa') and c in p['tc']) for c in TECHS})
    print('[분야: R&D 태그 매칭 건수]', {c: sum(1 for p in progs if p['src'].startswith('rnd') and c in p['tc']) for c in TECHS})
    print('[R&D 분야 태그 미매핑(전체에서만 표시)]', sum(1 for p in progs if p['src'].startswith('rnd') and not p['tc']), '건')
    for p in [x for x in progs if x['src'].startswith('rnd') and not x['tc']][:3]:
        print('   ', p['id'], p['name'][:40])
    # 확인: 진주시(경남)만 정확히
    other = [p for p in progs if p['src'] == 'sa_l' and '진주' in p['org'] and p['local'] != '경남']
    print('[진주시 org인데 경남 아님]', len(other))
    rep['checks'] = {
        'sa_l_no_region': sum(1 for p in progs if p['src'] == 'sa_l' and not p['rg']),
        'yeongnam_mixed': sum(1 for p in progs if 'yeongnam' in p['rg'] and p['src'] == 'sa_l' and p['local'] not in ('경남', '부산', '대구', '울산', '경북')),
        'jinju_count': sum(1 for p in progs if p['local'] == '경남' and '진주' in p['org']),
    }
    return rep


def main():
    root = Path(__file__).resolve().parent.parent
    ap = argparse.ArgumentParser(description='2027 정부사업 10초 매칭기 data.json 재생성 (원천 programs.json 읽기 전용)')
    ap.add_argument('--startup', default=str(root / 'public/ko/startup-map-2027/programs.json'))
    ap.add_argument('--rnd', default=str(root / 'public/ko/rnd-map-2027/programs.json'))
    ap.add_argument('--out', default=str(root / 'public/ko/match-2027/data.json'))
    ap.add_argument('--overrides', default=str(OVERRIDES_PATH), help='수동 검수 단계 오버라이드 JSON')
    ap.add_argument('--report', default='')
    args = ap.parse_args()

    overrides = load_stage_overrides(Path(args.overrides)) if args.overrides else None
    data = build(Path(args.startup), Path(args.rnd), overrides)
    print('stage overrides applied:', data['meta']['stageOverrides']['applied'])
    rep = report(data)
    outp = Path(args.out)
    outp.write_text(json.dumps(data, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
    print('wrote', outp, outp.stat().st_size, 'bytes')
    if args.report:
        Path(args.report).write_text(json.dumps(rep, ensure_ascii=False, indent=1), encoding='utf-8')


if __name__ == '__main__':
    main()
