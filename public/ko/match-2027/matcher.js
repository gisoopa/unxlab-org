/* 2027 정부사업 10초 매칭기 — 순수 매칭 로직(브라우저·Node 공용) · UnXLab.org
 * 데이터: /ko/match-2027/data.json (창업지원 522 + 산업부·중기부 R&D 122 = 644건)
 * 원칙: 원천 programs.json 문자열만 사용. 필터 코드(st·ty·rg·tc·wh)는 빌드 스크립트가 사전 계산.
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
  var WHENS = ['all', 'soon', 'h1'];
  var SOURCES = ['all', 'startup', 'motir', 'mss'];

  var SOON = ['2026-12', '2027-01', '2027-02'];
  var H1 = ['2027-03', '2027-04', '2027-05', '2027-06'];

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
      h1: ['상반기 (3월~6월)', '3~6월']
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

  function defaultState() {
    return { stage: '', types: [], region: 'all', tech: 'all', when: 'all', source: 'all' };
  }

  function isStage(v) { return STAGES.indexOf(v) >= 0; }
  function isType(v) { return TYPES.indexOf(v) >= 0; }
  function isRegion(v) { return REGIONS.indexOf(v) >= 0; }
  function isTech(v) { return TECHS.indexOf(v) >= 0; }
  function isWhen(v) { return WHENS.indexOf(v) >= 0; }
  function isSource(v) { return SOURCES.indexOf(v) >= 0; }

  /** URL query → state (모르는 값·중복은 무시/정규화) */
  function parseQuery(search) {
    var sp = (typeof search === 'string' ? new URLSearchParams(search.charAt(0) === '?' ? search.slice(1) : search) : search) || new URLSearchParams('');
    var s = defaultState();
    var st = sp.get('stage') || '';
    if (isStage(st)) s.stage = st;
    var ty = (sp.get('types') || '').split(',').map(function (x) { return x.trim(); }).filter(isType);
    s.types = TYPES.filter(function (t) { return ty.indexOf(t) >= 0; });
    var rg = sp.get('region') || '';
    if (isRegion(rg)) s.region = rg;
    var tc = sp.get('tech') || '';
    if (isTech(tc)) s.tech = tc;
    var wh = sp.get('when') || '';
    if (isWhen(wh)) s.when = wh;
    var sr = sp.get('source') || '';
    if (isSource(sr)) s.source = sr;
    return s;
  }

  /** state → 'stage=pre&types=biz,rnd&region=yeongnam&tech=ai&when=soon' (기본값 생략, 순서 고정, 쉼표 유지) */
  function toQuery(state) {
    var parts = [];
    if (state.stage) parts.push('stage=' + state.stage);
    if (state.types && state.types.length) parts.push('types=' + TYPES.filter(function (t) { return state.types.indexOf(t) >= 0; }).join(','));
    if (state.region && state.region !== 'all') parts.push('region=' + state.region);
    if (state.tech && state.tech !== 'all') parts.push('tech=' + state.tech);
    if (state.when && state.when !== 'all') parts.push('when=' + state.when);
    if (state.source && state.source !== 'all') parts.push('source=' + state.source);
    return parts.join('&');
  }

  function sourceTabOf(p) {
    if (p.src === 'sa_c' || p.src === 'sa_l') return 'startup';
    if (p.src === 'rnd_m') return 'motir';
    return 'mss';
  }

  /** 조건 일치 여부. opts.ignoreSource=true 면 출처 탭을 무시(탭별 건수 계산용) */
  function matches(p, state, opts) {
    if (!(opts && opts.ignoreSource)) {
      if (state.source && state.source !== 'all' && sourceTabOf(p) !== state.source) return false;
    }
    if (state.stage && p.st.indexOf(state.stage) < 0) return false;
    if (state.types && state.types.length) {
      var hit = false;
      for (var i = 0; i < state.types.length; i++) if (p.ty.indexOf(state.types[i]) >= 0) { hit = true; break; }
      if (!hit) return false;
    }
    if (state.region && state.region !== 'all') {
      if (state.region === 'nation') {
        if (p.rg.indexOf('nation') < 0) return false;
      } else if (p.rg.indexOf(state.region) < 0 && p.rg.indexOf('nation') < 0) {
        return false;
      }
    }
    if (state.tech && state.tech !== 'all' && p.tc.indexOf(state.tech) < 0) return false;
    if (state.when && state.when !== 'all' && p.wh.indexOf(state.when) < 0) return false;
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

  function monthIdx(m) { return (parseInt(m.slice(0, 4), 10) - 2026) * 12 + (parseInt(m.slice(5, 7), 10) - 12); }
  function firstMonth(p) { return p.months && p.months.length ? p.months[0] : null; }
  function budgetSort(p) {
    if (p.bn && p.bn > 0) return p.bn;
    if (p.bt && p.bt > 0) return p.bt;
    return 0;
  }
  /** 선택한 시기 창 안에서 가장 빠른 공고월(없으면 첫 공고월) */
  function effectiveMonth(p, state) {
    if (!p.months || !p.months.length) return null;
    if (state.when === 'soon') {
      for (var i = 0; i < p.months.length; i++) if (SOON.indexOf(p.months[i]) >= 0) return p.months[i];
      return null;
    }
    if (state.when === 'h1') {
      for (var j = 0; j < p.months.length; j++) if (H1.indexOf(p.months[j]) >= 0) return p.months[j];
      return null;
    }
    return p.months[0];
  }

  /** TOP 순위 점수: 예산(로그) + 공고 임박도 + 지역 일치 + 주분류 일치 − 모집공고 없음 */
  function score(p, state) {
    var s = 2.2 * Math.log10(1 + budgetSort(p));
    var em = effectiveMonth(p, state);
    if (em) s += Math.max(0, 6 - 0.5 * monthIdx(em));
    if (state.region && state.region !== 'all' && state.region !== 'nation' && p.rg.indexOf(state.region) >= 0) s += 4;
    if (state.stage && p.stp && p.stp.indexOf(state.stage) >= 0) s += 2;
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

  function fmtNum(n) {
    var v = Math.round(n * 10) / 10;
    var s = v.toFixed(1).replace(/\.0$/, '');
    var parts = s.split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return parts.join('.');
  }

  /** 예산 표기 — 실제 값이 있을 때만 */
  function budgetText(p) {
    var bn = p.bn || 0, bt = p.bt || 0;
    if (p.src === 'sa_c' || p.src === 'sa_l') {
      if (bn > 0 && bt > bn) return '공고예산 ' + fmtNum(bn) + '억 원 · 사업예산 ' + fmtNum(bt) + '억 원';
      if (bn > 0) return '공고예산 ' + fmtNum(bn) + '억 원';
      if (bt > 0) return '사업예산 ' + fmtNum(bt) + '억 원' + (p.recruit === false ? ' · 별도 모집공고 없음' : '');
      return '';
    }
    if (bn > 0 && bt > bn) return '신규예산 ' + fmtNum(bn) + '억 원 · 총사업비 ' + fmtNum(bt) + '억 원';
    if (bn > 0) return '신규예산 ' + fmtNum(bn) + '억 원';
    if (bt > 0) return '총사업비 ' + fmtNum(bt) + '억 원';
    return '';
  }

  /** 일치 이유 칩 — 화면에 표시된 필터 조건에만 근거 */
  function chips(p, state) {
    var out = [];
    var active = !!(state.stage || (state.types && state.types.length) || (state.region && state.region !== 'all') ||
      (state.tech && state.tech !== 'all') || (state.when && state.when !== 'all'));
    if (state.stage) out.push({ k: 'stage', t: LABELS.stage[state.stage][1] });
    if (state.types && state.types.length) {
      for (var i = 0; i < TYPES.length; i++) {
        var t = TYPES[i];
        if (state.types.indexOf(t) >= 0 && p.ty.indexOf(t) >= 0) out.push({ k: 'type', t: LABELS.type[t][1] });
      }
    } else if (!active) {
      for (var j = 0; j < p.ty.length && j < 2; j++) out.push({ k: 'type', t: LABELS.type[p.ty[j]][1] });
    }
    if (state.region && state.region !== 'all') {
      var local = (p.local && state.region !== 'nation' && p.rg.indexOf(state.region) >= 0) ? p.local : null;
      out.push({ k: 'region', t: local || '전국' });
    } else if (!active) {
      out.push({ k: 'region', t: p.local || '전국' });
    }
    if (state.tech && state.tech !== 'all') out.push({ k: 'tech', t: LABELS.tech[state.tech][1] });
    var em = effectiveMonth(p, state);
    if (em) out.push({ k: 'when', t: parseInt(em.slice(5, 7), 10) + '월 공고' });
    return out.slice(0, 5);
  }

  /** 상단 조건 요약(진행 표시). short=true면 짧은 라벨 */
  function condSummary(state, short) {
    var ix = short ? 1 : 0;
    var out = [];
    if (state.stage) out.push({ k: 'stage', t: LABELS.stage[state.stage][ix] });
    if (state.types && state.types.length) {
      out.push({ k: 'type', t: TYPES.filter(function (t) { return state.types.indexOf(t) >= 0; }).map(function (t) { return LABELS.type[t][ix]; }).join(' · ') });
    }
    if (state.region && state.region !== 'all') out.push({ k: 'region', t: LABELS.region[state.region][ix] });
    if (state.tech && state.tech !== 'all') out.push({ k: 'tech', t: LABELS.tech[state.tech][ix] });
    if (state.when && state.when !== 'all') out.push({ k: 'when', t: LABELS.when[state.when][ix] });
    if (state.source && state.source !== 'all') out.push({ k: 'source', t: LABELS.source[state.source][ix] });
    return out;
  }

  /** 진행 단계: 단계·성격·(지역/분야)·시기 중 채운 것 */
  function filledSteps(state) {
    var n = 0;
    if (state.stage) n++;
    if (state.types && state.types.length) n++;
    if ((state.region && state.region !== 'all') || (state.tech && state.tech !== 'all')) n++;
    if (state.when && state.when !== 'all') n++;
    return n;
  }

  return {
    STAGES: STAGES, TYPES: TYPES, REGIONS: REGIONS, TECHS: TECHS, WHENS: WHENS, SOURCES: SOURCES,
    LABELS: LABELS, SOON: SOON, H1: H1,
    defaultState: defaultState, parseQuery: parseQuery, toQuery: toQuery,
    sourceTabOf: sourceTabOf, matches: matches, filterPrograms: filterPrograms, sourceCounts: sourceCounts,
    score: score, topPrograms: topPrograms, effectiveMonth: effectiveMonth, firstMonth: firstMonth,
    budgetSort: budgetSort, fmtNum: fmtNum, budgetText: budgetText, chips: chips, condSummary: condSummary,
    filledSteps: filledSteps
  };
}));
