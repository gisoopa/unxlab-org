/* 2027 정부사업 10초 매칭기 — 순수 매칭 로직(브라우저·Node 공용) · UnXLab.org
 * 데이터: /ko/match-2027/data.json (창업지원 522 + 산업부·중기부 R&D 122 = 644건)
 * 원칙: 원천 programs.json 문자열만 사용. 필터 코드(st·ty·rg·tc·wh)는 빌드 스크립트가 사전 계산.
 * 상태: stage·types·region·tech·when은 모두 배열(그룹 안 OR · 그룹 간 AND), source만 단일 탭.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.Match2027 = factory();
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var STAGES = ['pre', 'early', 'growth', 'retry', 'lab'];
  var TYPES = ['biz', 'rnd', 'space', 'global', 'ment', 'fin'];
  var REGIONS = ['all', 'nation', 'yeongnam', 'sudogwon', 'chungcheong', 'honam'];
  var TECHS = ['all', 'ai', 'mfg', 'bio', 'semibat', 'carbon', 'robo', 'shipspace'];
  var WHENS = ['all', 'soon', 'h1', 'h2'];
  var SOURCES = ['all', 'startup', 'motir', 'mss'];

  var SOON = ['2026-12', '2027-01', '2027-02'];
  var H1 = ['2027-03', '2027-04', '2027-05', '2027-06'];
  var H2 = ['2027-07', '2027-08', '2027-09', '2027-10', '2027-11', '2027-12'];

  var LABELS = {
    stage: {
      pre: ['예비창업자', '예비'],
      early: ['초기 창업 (3년 이내)', '초기'],
      growth: ['도약·성장 기업', '성장'],
      retry: ['재창업', '재창업'],
      lab: ['대학·연구기관', '대학·연구']
    },
    type: {
      biz: ['사업화 자금', '사업화'],
      rnd: ['기술개발(R&D)', 'R&D'],
      space: ['공간·보육', '공간·보육'],
      global: ['글로벌 진출', '글로벌'],
      ment: ['멘토링·교육', '멘토링·교육'],
      fin: ['융자·보증', '융자·보증']
    },
    region: {
      all: ['전체', '전체'],
      nation: ['전국 (중앙부처 포함)', '전국'],
      yeongnam: ['영남 (부산·경남·대구·울산·경북)', '영남'],
      sudogwon: ['수도권 (서울·경기·인천)', '수도권'],
      chungcheong: ['충청·강원', '충청·강원'],
      honam: ['호남·제주', '호남·제주']
    },
    tech: {
      all: ['전체', '전체'],
      ai: ['AI', 'AI'],
      mfg: ['제조·소재', '제조·소재'],
      bio: ['바이오·의료', '바이오·의료'],
      semibat: ['반도체·배터리', '반도체·배터리'],
      carbon: ['탄소·에너지', '탄소·에너지'],
      robo: ['로봇·모빌리티', '로봇·모빌리티'],
      shipspace: ['조선·우주·방산', '조선·우주·방산']
    },
    when: {
      all: ['전체', '전체'],
      soon: ['당장 (12월~2월)', '12~2월'],
      h1: ['상반기 (3월~6월)', '3~6월'],
      h2: ['하반기 (7월~12월)', '7~12월']
    },
    source: {
      all: ['전체', '전체'],
      startup: ['창업지원', '창업지원'],
      motir: ['산업부 R&D', '산업부 R&D'],
      mss: ['중기부 R&D', '중기부 R&D']
    },
    srcBadge: {
      sa_c: '창업지원·중앙',
      sa_l: '창업지원·지방',
      rnd_m: '산업부 R&D',
      rnd_s: '중기부 R&D'
    }
  };

  /** 복수 선택 상태는 모두 배열. 모든 그룹이 빈 배열이면 '조건 없음(전체)'. */
  function defaultState() {
    return { stage: [], types: [], region: [], tech: [], when: [], source: 'all' };
  }

  /**
   * 문자열·배열 무엇이 들어와도 정규화된 배열로.
   * 'all'·빈 값·모르는 값은 버리고, allowed 순서로 정렬한다.
   */
  function toList(v, allowed) {
    if (v == null || v === '' || v === 'all') return [];
    var arr = Array.isArray(v) ? v : [v];
    var picked = [];
    for (var i = 0; i < arr.length; i++) {
      var x = arr[i];
      if (x == null || x === '' || x === 'all') continue;
      if (allowed && allowed.indexOf(x) < 0) continue;
      if (picked.indexOf(x) < 0) picked.push(x);
    }
    if (!allowed) return picked;
    return allowed.filter(function (a) { return picked.indexOf(a) >= 0; });
  }

  function isStage(v) { return STAGES.indexOf(v) >= 0; }
  function isType(v) { return TYPES.indexOf(v) >= 0; }
  function isRegion(v) { return REGIONS.indexOf(v) >= 0; }
  function isTech(v) { return TECHS.indexOf(v) >= 0; }
  function isWhen(v) { return WHENS.indexOf(v) >= 0; }
  function isSource(v) { return SOURCES.indexOf(v) >= 0; }

  function splitCsv(raw) {
    return (raw || '').split(',').map(function (x) { return x.trim(); });
  }

  /** URL query → state. 쉼표로 복수 값(예: ?stage=pre,early)을 받는다. 모르는 값·중복은 무시/정규화. */
  function parseQuery(search) {
    var sp = (typeof search === 'string' ? new URLSearchParams(search.charAt(0) === '?' ? search.slice(1) : search) : search) || new URLSearchParams('');
    var s = defaultState();
    s.stage = toList(splitCsv(sp.get('stage')), STAGES);
    s.types = toList(splitCsv(sp.get('types')), TYPES);
    s.region = toList(splitCsv(sp.get('region')), REGIONS);
    s.tech = toList(splitCsv(sp.get('tech')), TECHS);
    s.when = toList(splitCsv(sp.get('when')), WHENS);
    var sr = sp.get('source') || '';
    if (isSource(sr)) s.source = sr;
    return s;
  }

  /** state → 'stage=pre,early&types=biz,rnd&region=yeongnam,sudogwon&tech=ai,mfg&when=soon,h1' (기본값 생략, 순서 고정) */
  function toQuery(state) {
    var parts = [];
    var st = toList(state.stage, STAGES);
    if (st.length) parts.push('stage=' + st.join(','));
    var ty = toList(state.types, TYPES);
    if (ty.length) parts.push('types=' + ty.join(','));
    var rg = toList(state.region, REGIONS);
    if (rg.length) parts.push('region=' + rg.join(','));
    var tc = toList(state.tech, TECHS);
    if (tc.length) parts.push('tech=' + tc.join(','));
    var wh = toList(state.when, WHENS);
    if (wh.length) parts.push('when=' + wh.join(','));
    if (state.source && state.source !== 'all' && isSource(state.source)) parts.push('source=' + state.source);
    return parts.join('&');
  }

  function sourceTabOf(p) {
    if (p.src === 'sa_c' || p.src === 'sa_l') return 'startup';
    if (p.src === 'rnd_m') return 'motir';
    return 'mss';
  }

  /**
   * 조건 일치 여부. opts.ignoreSource=true 면 출처 탭을 무시(탭별 건수 계산용).
   * 그룹 안: 선택한 값 중 하나라도 맞으면 통과(OR). 그룹 사이: 모두 맞아야(AND).
   */
  function matches(p, state, opts) {
    if (!(opts && opts.ignoreSource)) {
      if (state.source && state.source !== 'all' && sourceTabOf(p) !== state.source) return false;
    }
    var stages = toList(state.stage, STAGES);
    if (stages.length) {
      var hitStage = false;
      for (var i = 0; i < stages.length; i++) if (p.st.indexOf(stages[i]) >= 0) { hitStage = true; break; }
      if (!hitStage) return false;
    }
    var types = toList(state.types, TYPES);
    if (types.length) {
      var hitType = false;
      for (var j = 0; j < types.length; j++) if (p.ty.indexOf(types[j]) >= 0) { hitType = true; break; }
      if (!hitType) return false;
    }
    var regs = toList(state.region, REGIONS);
    if (regs.length) {
      /* 선택 지역은 전국 공통 사업까지 포함, 'nation'만 고르면 전국 사업만 */
      var hitRegion = false;
      for (var k = 0; k < regs.length; k++) {
        var r = regs[k];
        if (r === 'nation') { if (p.rg.indexOf('nation') >= 0) { hitRegion = true; break; } }
        else if (p.rg.indexOf(r) >= 0 || p.rg.indexOf('nation') >= 0) { hitRegion = true; break; }
      }
      if (!hitRegion) return false;
    }
    var techs = toList(state.tech, TECHS);
    if (techs.length) {
      var hitTech = false;
      for (var m = 0; m < techs.length; m++) if (p.tc.indexOf(techs[m]) >= 0) { hitTech = true; break; }
      if (!hitTech) return false;
    }
    var whens = toList(state.when, WHENS);
    if (whens.length) {
      var hitWhen = false;
      /* 상시 모집은 언제든 신청할 수 있으므로 어떤 시기를 골라도 포함 */
      if (isAlways(p)) hitWhen = true;
      for (var n = 0; !hitWhen && n < whens.length; n++) if (p.wh.indexOf(whens[n]) >= 0) hitWhen = true;
      if (!hitWhen) return false;
    }
    return true;
  }

  function filterPrograms(progs, state) {
    var out = [];
    for (var i = 0; i < progs.length; i++) if (matches(progs[i], state)) out.push(progs[i]);
    return out;
  }

  /** 현재 조건에서 출처 탭별 매칭 건수 (출처 필터만 빼고 계산) */
  function sourceCounts(progs, state) {
    var base = { all: 0, startup: 0, motir: 0, mss: 0 };
    var noSrc = { stage: state.stage, types: state.types, region: state.region, tech: state.tech, when: state.when, source: 'all' };
    for (var i = 0; i < progs.length; i++) {
      var p = progs[i];
      if (!matches(p, noSrc, { ignoreSource: true })) continue;
      base.all++;
      base[sourceTabOf(p)]++;
    }
    return base;
  }

  /**
   * 출처 탭이 선택돼 있는데 그 탭의 매칭이 0건이면 자동 해제 대상.
   * 반환: { dropped: 'motir', all: N } 또는 null
   */
  function dropZeroSource(progs, state) {
    if (!state.source || state.source === 'all') return null;
    var c = sourceCounts(progs, state);
    if (c[state.source] === 0) return { dropped: state.source, all: c.all };
    return null;
  }

  var RELAX_LABELS = { stage: '단계', types: '지원 성격', region: '지역', tech: '관심 분야', when: '공고 시기' };
  var RELAX_GROUPS = ['stage', 'types', 'region', 'tech', 'when'];

  /**
   * 0건 빈 결과 안내용 — 활성 그룹을 하나씩 비우면 몇 건이 나오는지 (전체 출처 기준).
   * 반환: [{ group, label, count }, ...] (count > 0 인 것만)
   */
  function relaxOptions(progs, state) {
    var out = [];
    var base = {
      stage: toList(state.stage, STAGES), types: toList(state.types, TYPES), region: toList(state.region, REGIONS),
      tech: toList(state.tech, TECHS), when: toList(state.when, WHENS), source: 'all'
    };
    for (var i = 0; i < RELAX_GROUPS.length; i++) {
      var g = RELAX_GROUPS[i];
      if (!base[g].length) continue;
      var s = { stage: base.stage, types: base.types, region: base.region, tech: base.tech, when: base.when, source: 'all' };
      s[g] = [];
      var n = filterPrograms(progs, s).length;
      if (n > 0) out.push({ group: g, label: RELAX_LABELS[g], count: n });
    }
    return out;
  }

  function monthIdx(m) { return (parseInt(m.slice(0, 4), 10) - 2026) * 12 + (parseInt(m.slice(5, 7), 10) - 12); }
  /** 상시 모집 사업(공고월 없음) */
  function isAlways(p) { return /^상시/.test(p.mtxt || ''); }

  /** 기준월: 한국 시간의 이번 달. 통합공고가 나온 2026-12보다 앞으로 가지 않는다. */
  var BASE_MONTH = '2026-12';
  function monthOf(date) {
    var m = new Date(date.getTime() + 9 * 3600 * 1000).toISOString().slice(0, 7);
    return m < BASE_MONTH ? BASE_MONTH : m;
  }
  var nowMonth = monthOf(new Date());
  /** 시험용: 기준월을 고정한다. 예: setNowMonth('2027-03') */
  function setNowMonth(m) { nowMonth = m; }

  function firstMonth(p) { return p.months && p.months.length ? p.months[0] : null; }
  function budgetSort(p) {
    if (p.bn && p.bn > 0) return p.bn;
    if (p.bt && p.bt > 0) return p.bt;
    return 0;
  }
  /** 이번 달 이후의 가장 빠른 공고월. 시기를 골랐으면 그 기간 안에서 찾는다. 남은 공고가 없으면 null */
  function effectiveMonth(p, state) {
    if (!p.months || !p.months.length) return null;
    var whens = toList(state.when, WHENS);
    var best = null, bestIdx = null;
    for (var i = 0; i < p.months.length; i++) {
      var m = p.months[i];
      if (m < nowMonth) continue;
      var inSoon = SOON.indexOf(m) >= 0 && whens.indexOf('soon') >= 0;
      var inH1 = H1.indexOf(m) >= 0 && whens.indexOf('h1') >= 0;
      var inH2 = H2.indexOf(m) >= 0 && whens.indexOf('h2') >= 0;
      if (whens.length && !inSoon && !inH1 && !inH2) continue;
      var mi = monthIdx(m);
      if (bestIdx === null || mi < bestIdx) { bestIdx = mi; best = m; }
    }
    return best;
  }

  /** TOP 순위 점수: 예산(로그) + 공고 임박도 + 지역 일치 + 주분류 일치 − 모집공고 없음 */
  function score(p, state) {
    var s = 2.2 * Math.log10(1 + budgetSort(p));
    var em = effectiveMonth(p, state);
    if (em) s += Math.max(0, 6 - 0.5 * (monthIdx(em) - monthIdx(nowMonth)));
    var regs = toList(state.region, REGIONS);
    for (var i = 0; i < regs.length; i++) {
      if (regs[i] !== 'nation' && p.rg.indexOf(regs[i]) >= 0) { s += 4; break; }
    }
    var stages = toList(state.stage, STAGES);
    if (stages.length && p.stp) {
      for (var j = 0; j < stages.length; j++) if (p.stp.indexOf(stages[j]) >= 0) { s += 2; break; }
    }
    if (p.recruit === false) s -= 3;
    return s;
  }

  function rank(scored) {
    scored.sort(function (a, b) {
      if (b.score !== a.score) return b.score - a.score;
      var d = budgetSort(b.p) - budgetSort(a.p);
      if (d !== 0) return d;
      return a.p.id < b.p.id ? -1 : a.p.id > b.p.id ? 1 : 0;
    });
    return scored;
  }

  function topPrograms(progs, state, limit) {
    var m = filterPrograms(progs, state);
    var scored = m.map(function (p) { return { p: p, score: score(p, state) }; });
    rank(scored);
    return { total: m.length, list: scored.slice(0, limit == null ? 5 : limit).map(function (x) { return x.p; }) };
  }

  /** 더보기 한 페이지 = 20건. TOP 5 → 20건 → 40건 → 60건 … 마지막은 total */
  var PAGE = 20;
  function nextShowCount(shown, total) {
    if (shown >= total) return total;
    if (shown < PAGE) return Math.min(total, PAGE);
    return Math.min(total, shown + PAGE);
  }

  /** 월 목록 → '2026년 12월·1월·2027년 5월' (연도가 바뀔 때만 연도 표기) */
  function monthLabel(months) {
    var out = [], lastYear = null;
    for (var i = 0; i < months.length; i++) {
      var y = parseInt(months[i].slice(0, 4), 10);
      var mm = parseInt(months[i].slice(5, 7), 10);
      out.push(y !== lastYear ? y + '년 ' + mm + '월' : mm + '월');
      lastYear = y;
    }
    return out.join('·');
  }

  /**
   * 카드의 '공고' 줄 표기 (2026-12-26 v7).
   * - 공고월이 모두 기준월(nowMonth)보다 이전이면 "2026년 11월 공고 예정이었음 · 접수 여부 확인"
   *   (여러 달이면 "2026년 1월·2월 공고 예정이었음 · 접수 여부 확인")
   * - 남은 공고월이 있으면 그 달만 "… 공고 예정"으로 보여준다 (이미 지난 달은 뺀다)
   * - 공고월이 없는 상시·미정 사업은 데이터의 mtxt 그대로
   */
  function announceText(p) {
    var months = p.months || [];
    if (!months.length) return p.mtxt || '공고 일정 확인';
    var upcoming = [];
    for (var i = 0; i < months.length; i++) if (months[i] >= nowMonth) upcoming.push(months[i]);
    if (!upcoming.length) return monthLabel(months) + ' 공고 예정이었음 · 접수 여부 확인';
    return monthLabel(upcoming) + ' 공고 예정';
  }

  /**
   * 시기 필터(soon·h1·h2) 어느 것을 골라도 나오지 않는 사업 (2026-12-26 v7).
   * 기준월(nowMonth)과 상시 모집 여부로 계산한다 — 상시 모집은 어떤 시기를 골라도 포함된다.
   * 반환: { total, nodate(일정 미정), past(지난 공고), none(공고 없음) }
   */
  function whenExcluded(progs) {
    var out = { total: 0, nodate: 0, past: 0, none: 0 };
    for (var i = 0; i < progs.length; i++) {
      var p = progs[i];
      if (isAlways(p)) continue;
      var months = p.months || [];
      if (!months.length) {
        out.total++;
        if (/공고 없음/.test(p.mtxt || '')) out.none++; else out.nodate++;
        continue;
      }
      var upcoming = false;
      for (var j = 0; j < months.length; j++) {
        var m = months[j];
        if (m < nowMonth) continue;
        if (SOON.indexOf(m) >= 0 || H1.indexOf(m) >= 0 || H2.indexOf(m) >= 0) { upcoming = true; break; }
      }
      if (!upcoming) { out.total++; out.past++; }
    }
    return out;
  }

  /** 시기 필터 제외 안내 1줄 — '※ 일정 미정·지난 공고·공고 없음 52건은 ‘전체’에서만 표시됩니다' */
  function whenNoteText(progs) {
    var wx = whenExcluded(progs);
    if (!wx.total) return '';
    var parts = [];
    if (wx.nodate) parts.push('일정 미정');
    if (wx.past) parts.push('지난 공고');
    if (wx.none) parts.push('공고 없음');
    return '※ ' + parts.join('·') + ' ' + wx.total.toLocaleString('ko-KR') + '건은 ‘전체’에서만 표시됩니다';
  }

  function fmtNum(n) {
    if (n > 0 && n < 1) return String(Math.round(n * 10000)).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    var v = Math.round(n * 10) / 10;
    var s = v.toFixed(1).replace(/\.0$/, '');
    var parts = s.split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return parts.join('.');
  }

  /** 억 원 단위 수치 → 단위 포함 표기. 1억 원 미만은 반올림 만 원으로 (0.006 → 60만 원, 0.043 → 430만 원) */
  function fmtEok(n) {
    if (n > 0 && n < 1) return fmtNum(n) + '만 원';
    return fmtNum(n) + '억 원';
  }

  /** 예산 표기 — 실제 값이 있을 때만 */
  function budgetText(p) {
    var bn = p.bn || 0, bt = p.bt || 0;
    if (p.src === 'sa_c' || p.src === 'sa_l') {
      if (bn > 0 && bt > bn) return '공고예산 ' + fmtEok(bn) + ' · 사업예산 ' + fmtEok(bt);
      if (bn > 0) return '공고예산 ' + fmtEok(bn);
      if (bt > 0) return '사업예산 ' + fmtEok(bt) + (p.recruit === false ? ' · 별도 모집공고 없음' : '');
      return '';
    }
    if (bn > 0 && bt > bn) return '신규예산 ' + fmtEok(bn) + ' · 총사업비 ' + fmtEok(bt);
    if (bn > 0) return '신규예산 ' + fmtEok(bn);
    if (bt > 0) return '총사업비 ' + fmtEok(bt);
    return '';
  }

  /** 지역 표기: 시·도 이름 → 전국 → 사업명 괄호 속 권역(예: 서남권) → 비수도권 → 권역 이름 */
  function regionText(p) {
    if (p.local) return p.local;
    if (!p.rg.length || p.rg.indexOf('nation') >= 0) return '전국';
    var m = /\(([^()]+(?:권|도))\)/.exec(p.name);
    if (m) return m[1];
    if (p.rg.length === 3 && p.rg.indexOf('sudogwon') < 0) return '비수도권';
    return p.rg.map(function (r) { return LABELS.region[r][1]; }).join('·');
  }

  /** 일치 이유 칩 — 화면에 표시된 필터 조건에만 근거 */
  function chips(p, state) {
    var out = [];
    var stages = toList(state.stage, STAGES);
    var types = toList(state.types, TYPES);
    var regs = toList(state.region, REGIONS);
    var techs = toList(state.tech, TECHS);
    var whens = toList(state.when, WHENS);
    var active = !!(stages.length || types.length || regs.length || techs.length || whens.length);
    for (var i = 0; i < stages.length; i++) {
      if (p.st.indexOf(stages[i]) >= 0) out.push({ k: 'stage', t: LABELS.stage[stages[i]][1] });
    }
    if (types.length) {
      for (var t = 0; t < TYPES.length; t++) {
        var ty = TYPES[t];
        if (types.indexOf(ty) >= 0 && p.ty.indexOf(ty) >= 0) out.push({ k: 'type', t: LABELS.type[ty][1] });
      }
    } else if (!active) {
      for (var j = 0; j < p.ty.length && j < 2; j++) out.push({ k: 'type', t: LABELS.type[p.ty[j]][1] });
    }
    if (regs.length) {
      out.push({ k: 'region', t: regionText(p) });
    } else if (!active) {
      out.push({ k: 'region', t: regionText(p) });
    }
    if (techs.length) {
      for (var c = 0; c < TECHS.length; c++) {
        var tc = TECHS[c];
        if (techs.indexOf(tc) >= 0 && p.tc.indexOf(tc) >= 0) out.push({ k: 'tech', t: LABELS.tech[tc][1] });
      }
    }
    var em = effectiveMonth(p, state);
    if (em) out.push({ k: 'when', t: parseInt(em.slice(5, 7), 10) + '월 공고' });
    else if (isAlways(p)) out.push({ k: 'when', t: '상시' });
    return out.slice(0, 6);
  }

  /** 상단 조건 요약(진행 표시). short=true면 짧은 라벨. 한 그룹의 복수 선택은 ' · '로 묶는다. */
  function condSummary(state, short) {
    var ix = short ? 1 : 0;
    var out = [];
    function joined(keys, map) {
      return keys.map(function (k) { return map[k][ix]; }).join(' · ');
    }
    var stages = toList(state.stage, STAGES);
    if (stages.length) out.push({ k: 'stage', t: joined(stages, LABELS.stage) });
    var types = toList(state.types, TYPES);
    if (types.length) out.push({ k: 'type', t: joined(types, LABELS.type) });
    var regs = toList(state.region, REGIONS);
    if (regs.length) out.push({ k: 'region', t: joined(regs, LABELS.region) });
    var techs = toList(state.tech, TECHS);
    if (techs.length) out.push({ k: 'tech', t: joined(techs, LABELS.tech) });
    var whens = toList(state.when, WHENS);
    if (whens.length) out.push({ k: 'when', t: joined(whens, LABELS.when) });
    if (state.source && state.source !== 'all') out.push({ k: 'source', t: LABELS.source[state.source][ix] });
    return out;
  }

  /** 진행 단계: 단계·성격·(지역/분야)·시기 중 채운 것 */
  function filledSteps(state) {
    var n = 0;
    if (toList(state.stage, STAGES).length) n++;
    if (toList(state.types, TYPES).length) n++;
    if (toList(state.region, REGIONS).length || toList(state.tech, TECHS).length) n++;
    if (toList(state.when, WHENS).length) n++;
    return n;
  }

  return {
    STAGES: STAGES, TYPES: TYPES, REGIONS: REGIONS, TECHS: TECHS, WHENS: WHENS, SOURCES: SOURCES,
    LABELS: LABELS, SOON: SOON, H1: H1, H2: H2, PAGE: PAGE,
    defaultState: defaultState, toList: toList, parseQuery: parseQuery, toQuery: toQuery,
    sourceTabOf: sourceTabOf, matches: matches, filterPrograms: filterPrograms, sourceCounts: sourceCounts,
    dropZeroSource: dropZeroSource, relaxOptions: relaxOptions, RELAX_LABELS: RELAX_LABELS,
    score: score, topPrograms: topPrograms, effectiveMonth: effectiveMonth, firstMonth: firstMonth,
    isAlways: isAlways, monthOf: monthOf, setNowMonth: setNowMonth, regionText: regionText,
    budgetSort: budgetSort, fmtNum: fmtNum, fmtEok: fmtEok, budgetText: budgetText, chips: chips, condSummary: condSummary,
    filledSteps: filledSteps, announceText: announceText, monthLabel: monthLabel, nextShowCount: nextShowCount,
    whenExcluded: whenExcluded, whenNoteText: whenNoteText
  };
}));
