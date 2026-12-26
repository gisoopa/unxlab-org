#!/usr/bin/env node
/* 2027 정부사업 10초 매칭기 — matcher.js 단위 테스트 (node scripts/test-match-2027-matcher.cjs) */
'use strict';
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const MATCHER_PATH = path.join(__dirname, '../public/ko/match-2027/matcher.js');
const __mod = { exports: {} };
new Function('module', 'exports', fs.readFileSync(MATCHER_PATH, 'utf8'))(__mod, __mod.exports);
const M = __mod.exports;

const data = JSON.parse(fs.readFileSync(path.join(__dirname, '../public/ko/match-2027/data.json'), 'utf8'));
const P = data.programs;
let passed = 0;
function ok(cond, msg) { assert.ok(cond, msg); passed++; }
function eq(a, b, msg) { assert.strictEqual(a, b, msg + ' (got ' + a + ', want ' + b + ')'); passed++; }

/* 1. 데이터 규모 */
eq(P.length, 644, 'total 644');
eq(data.meta.counts.sa_c, 110, '중앙부처 110');
eq(data.meta.counts.sa_l, 412, '지방정부 412');
eq(data.meta.counts.rnd_m, 88, '산업부 R&D 88');
eq(data.meta.counts.rnd_s, 34, '중기부 R&D 34');
eq(P.filter(p => p.src === 'sa_c').length, 110);
eq(P.filter(p => p.src === 'sa_l').length, 412);
eq(P.filter(p => p.src === 'rnd_m').length, 88);
eq(P.filter(p => p.src === 'rnd_s').length, 34);
const ids = new Set(P.map(p => p.id));
eq(ids.size, 644, 'id 유일');
for (const p of P) {
  ok(p.name && p.org, 'name/org 존재 ' + p.id);
  ok(p.link.includes('#' + p.id), '딥링크 ' + p.id);
  ok(p.st.every(s => M.STAGES.includes(s)), 'st 코드 ' + p.id);
  ok(p.ty.every(s => M.TYPES.includes(s)), 'ty 코드 ' + p.id);
  ok(p.rg.every(s => M.REGIONS.includes(s) && s !== 'all'), 'rg 코드 ' + p.id);
  ok(p.tc.every(s => M.TECHS.includes(s) && s !== 'all'), 'tc 코드 ' + p.id);
  ok(p.wh.every(s => ['soon', 'h1', 'h2'].includes(s)), 'wh 코드 ' + p.id);
}

/* 2. 기본 상태 */
const s0 = M.defaultState();
eq(M.filterPrograms(P, s0).length, 644, '기본 전체 644');
const t0 = M.topPrograms(P, s0, 5);
eq(t0.total, 644);
eq(t0.list.length, 5);
eq(M.toQuery(s0), '', '기본 상태 query 빈 문자열');
const t0b = M.topPrograms(P, s0, 5);
eq(t0.list.map(p => p.id).join(','), t0b.list.map(p => p.id).join(','), 'TOP5 결정적');
eq(new Set(t0.list.map(p => p.id)).size, 5, 'TOP5 중복 없음');

/* 3. 단계 단일 필터 — 2026-12-26 단계분류 검수표 반영(365건 오버라이드) + 미분류 27건 재검토 21건 = 386건 오버라이드 후 건수 */
const stageCounts = { pre: 279, early: 547, growth: 500, retry: 11, lab: 108 };
for (const [k, n] of Object.entries(stageCounts)) {
  const s = Object.assign(M.defaultState(), { stage: k });
  eq(M.filterPrograms(P, s).length, n, 'stage=' + k);
  ok(M.filterPrograms(P, s).every(p => p.st.includes(k)));
}
/* 재창업 단계에 재도전·재창업 사업이 실제로 있는지 */
{
  const s = Object.assign(M.defaultState(), { stage: 'retry' });
  const names = M.filterPrograms(P, s).map(p => p.name);
  ok(names.some(n => n.includes('재도전') || n.includes('재창업')), '재창업 표본');
}
/* 대학·연구기관: R&D 86건(대학·연구기관 85 + motir-75 비영리기관) 포함 */
{
  const s = Object.assign(M.defaultState(), { stage: 'lab' });
  eq(M.filterPrograms(P, s).filter(p => p.src.startsWith('rnd')).length, 86, 'lab R&D 86');
}
/* 초기 창업: R&D 중소기업 대상 112건 + 창업지원 435건 = 547, early×출처 탭 모두 0건 아님 */
{
  const s = Object.assign(M.defaultState(), { stage: 'early' });
  const m = M.filterPrograms(P, s);
  eq(m.filter(p => p.src.startsWith('rnd')).length, 112, 'early R&D 112');
  eq(m.filter(p => p.src === 'rnd_m').length, 79, 'early 산업부 R&D 79');
  eq(m.filter(p => p.src === 'rnd_s').length, 33, 'early 중기부 R&D 33');
  const cc = M.sourceCounts(P, s);
  ok(cc.startup > 0 && cc.motir > 0 && cc.mss > 0, 'early 출처 탭 모두 > 0');
  for (const pid of ['motir-80', 'motir-82', 'motir-83', 'motir-84', 'mss-14']) {
    ok(!m.some(p => p.id === pid), '초기 창업 명시 배제 R&D ' + pid);
  }
  for (const pid of ['mss-01', 'mss-02', 'mss-15', 'mss-16']) {
    ok(m.some(p => p.id === pid), '초기·창업 명시 R&D ' + pid);
  }
  /* 상혁 님 조건: 초기 창업 + (사업화 자금 OR R&D) + 전국·영남 + 산업부 R&D 탭 → 0건이 아님 */
  const user = M.parseQuery('?stage=early&types=biz,rnd&region=nation,yeongnam&source=motir');
  const ur = M.topPrograms(P, user, 5);
  eq(ur.total, 74, '초기 창업+사업화·R&D+전국·영남+산업부 R&D 탭 = 74건');
  ok(ur.list.every(p => p.src === 'rnd_m' && p.st.includes('early')), '상혁 님 조건 TOP5는 산업부 R&D·초기');
  const uc = M.sourceCounts(P, user);
  eq(uc.motir, 74, '상혁 님 조건 산업부 R&D 탭 건수 74');
  eq(uc.all, 197, '상혁 님 조건 전체 출처 건수 197 = 창업지원 90 + 산업부 74 + 중기부 33 (v6 미분류 재검토 5건 추가 포함)');
  eq(uc.startup, 90, '상혁 님 조건 창업지원 탭 90');
  eq(uc.startup + uc.motir + uc.mss, uc.all, '탭별 합 = 전체');
}

/* 4. 지원 성격 */
eq(M.filterPrograms(P, Object.assign(M.defaultState(), { types: ['rnd'] })).length, 133, 'types=rnd 133 (R&D 122 + 창업 R&D 11)');
eq(M.filterPrograms(P, Object.assign(M.defaultState(), { types: ['biz'] })).length, 212);
eq(M.filterPrograms(P, Object.assign(M.defaultState(), { types: ['space'] })).length, 123);
eq(M.filterPrograms(P, Object.assign(M.defaultState(), { types: ['ment'] })).length, 74);
eq(M.filterPrograms(P, Object.assign(M.defaultState(), { types: ['global'] })).length, 70);
eq(M.filterPrograms(P, Object.assign(M.defaultState(), { types: ['fin'] })).length, 22);
/* 복수 선택 = 합집합 */
{
  const s = Object.assign(M.defaultState(), { types: ['biz', 'space'] });
  const cnt = M.filterPrograms(P, s).length;
  ok(cnt === 212 + 123 || cnt < 212 + 123, 'biz+space 합집합');
  eq(cnt, P.filter(p => p.ty.includes('biz') || p.ty.includes('space')).length);
}

/* 5. 지역 — 선택 지역 + 전국 공통, 'nation'은 전국만 */
{
  const nat = M.filterPrograms(P, Object.assign(M.defaultState(), { region: 'nation' }));
  eq(nat.length, 223, '전국 223');
  ok(nat.every(p => p.rg.includes('nation')));
  const yn = M.filterPrograms(P, Object.assign(M.defaultState(), { region: 'yeongnam' }));
  eq(yn.length, 133 + 223 + 4, '영남 360 (영남 지자체 133 + 전국 223 + 영남권 한정 R&D 4)');
  const ynLocal = yn.filter(p => p.local);
  eq(ynLocal.length, 133, '영남 지방정부 133');
  ok(ynLocal.every(p => ['경남', '부산', '대구', '울산', '경북'].includes(p.local)), '영남 지자체만');
  ok(ynLocal.some(p => p.local === '경남') && ynLocal.some(p => p.local === '부산'), '경남·부산 포함');
  /* 진주시 13건 */
  eq(ynLocal.filter(p => p.org.includes('진주')).length, 13, '진주시 13건');
  eq(M.filterPrograms(P, Object.assign(M.defaultState(), { region: 'sudogwon' })).length, 115 + 223, '수도권 338');
  eq(M.filterPrograms(P, Object.assign(M.defaultState(), { region: 'chungcheong' })).length, 81 + 223 + 4, '충청·강원 308');
  eq(M.filterPrograms(P, Object.assign(M.defaultState(), { region: 'honam' })).length, 83 + 223 + 5, '호남·제주 311');
  /* 수도권에 경남 사업 혼입 없음 */
  const sw = M.filterPrograms(P, Object.assign(M.defaultState(), { region: 'sudogwon' }));
  ok(!sw.some(p => p.local === '경남'), '수도권에 경남 없음');
  /* R&D 지역제한 9건은 그 축에서만(전국에는 없음) */
  const rndReg = P.filter(p => p.src.startsWith('rnd') && !p.rg.includes('nation'));
  eq(rndReg.length, 9, 'R&D 지역제한 9건');
  ok(M.filterPrograms(P, Object.assign(M.defaultState(), { region: 'yeongnam' })).some(p => p.id === 'motir-67'), '동남권 R&D 영남에');
  ok(!nat.some(p => p.id === 'motir-67'), '동남권 R&D 전국에 없음');
}

/* 6. 분야 */
eq(M.filterPrograms(P, Object.assign(M.defaultState(), { tech: 'ai' })).length, 66, 'ai 66');
eq(M.filterPrograms(P, Object.assign(M.defaultState(), { tech: 'mfg' })).length, 72);
eq(M.filterPrograms(P, Object.assign(M.defaultState(), { tech: 'bio' })).length, 27);
eq(M.filterPrograms(P, Object.assign(M.defaultState(), { tech: 'semibat' })).length, 28);
eq(M.filterPrograms(P, Object.assign(M.defaultState(), { tech: 'carbon' })).length, 20);
eq(M.filterPrograms(P, Object.assign(M.defaultState(), { tech: 'robo' })).length, 22);
eq(M.filterPrograms(P, Object.assign(M.defaultState(), { tech: 'shipspace' })).length, 27);

/* 7. 공고 시기 — 상시 모집 57건은 어떤 시기를 골라도 포함하고 "상시" 칩 (2026-12-26 v5) */
eq(M.filterPrograms(P, Object.assign(M.defaultState(), { when: 'soon' })).length, 370, 'soon 370 (313 + 상시 57)');
eq(M.filterPrograms(P, Object.assign(M.defaultState(), { when: 'h1' })).length, 288, 'h1 288 (231 + 상시 57)');
{
  const soon = M.filterPrograms(P, Object.assign(M.defaultState(), { when: 'soon' }));
  ok(soon.every(p => p.wh.includes('soon') || M.isAlways(p)), 'soon 필터 결과 = soon 또는 상시');
  ok(!soon.some(p => p.id === 'motir-03'), '2027-04 공고 motir-03 은 soon 아님');
  const h1 = M.filterPrograms(P, Object.assign(M.defaultState(), { when: 'h1' }));
  const always = P.filter(M.isAlways);
  eq(always.length, 57, '상시 모집 57건');
  eq(always.length, P.filter(p => /^상시/.test(p.mtxt || '')).length, '상시 모집 = mtxt가 상시로 시작');
  ok(always.every(p => p.months.length === 0), '상시 모집은 공고월 없음');
  ok(always.every(p => soon.includes(p)), '상시 모집은 당장 시기에도 포함');
  ok(always.every(p => h1.includes(p)), '상시 모집은 상반기 시기에도 포함');
  ok(always.every(p => M.chips(p, Object.assign(M.defaultState(), { when: 'soon' })).some(c => c.k === 'when' && c.t === '상시')), '상시 모집은 "상시" 칩');
  ok(soon.every(p => M.chips(p, Object.assign(M.defaultState(), { when: 'soon' })).some(c => c.k === 'when')), '시기 필터 결과는 모두 when 칩(월 공고 또는 상시)');
  ok(!M.chips(P.find(p => p.id === 'c007'), M.defaultState()).some(c => c.k === 'when'), '공고 일정 확인 사업은 월 칩 없음');
  /* 상시 모집은 공고월이 없어 시기 가산점이 없다 */
  ok(M.effectiveMonth(always[0], Object.assign(M.defaultState(), { when: 'soon' })) === null, '상시 모집 effectiveMonth null');
}

/* 8. 출처 탭 */
{
  const c = M.sourceCounts(P, s0);
  eq(c.all, 644); eq(c.startup, 522); eq(c.motir, 88); eq(c.mss, 34);
  const s = Object.assign(M.defaultState(), { source: 'motir' });
  eq(M.filterPrograms(P, s).length, 88, '출처 탭 motir');
  ok(M.filterPrograms(P, s).every(p => p.src === 'rnd_m'));
  const s2 = Object.assign(M.defaultState(), { source: 'startup' });
  ok(M.filterPrograms(P, s2).every(p => p.src === 'sa_c' || p.src === 'sa_l'));
  const s3 = Object.assign(M.defaultState(), { source: 'mss' });
  eq(M.filterPrograms(P, s3).length, 34);
  /* 조건과 탭 결합: 탭 건수 합 = 전체 건수 */
  const cond = Object.assign(M.defaultState(), { stage: 'growth', types: ['rnd'] });
  const cc = M.sourceCounts(P, cond);
  eq(cc.startup + cc.motir + cc.mss, cc.all, '탭별 합 = 전체');
  eq(cc.all, M.filterPrograms(P, cond).length, 'sourceCounts.all = filterPrograms');
}

/* 9. 대표 시나리오 — 경남 예비창업자 · 사업화 · 당장 */
{
  const s = M.parseQuery('?stage=pre&types=biz&region=yeongnam&when=soon');
  const res = M.topPrograms(P, s, 5);
  ok(res.total > 0, '시나리오 매칭 있음');
  for (const p of res.list) {
    ok(p.st.includes('pre'), 'pre 일치');
    ok(p.ty.includes('biz'), 'biz 일치');
    ok(p.rg.includes('yeongnam') || p.rg.includes('nation'), '영남/전국');
    ok(p.wh.includes('soon'), 'soon');
  }
  const chips = M.chips(res.list[0], s).map(c => c.t);
  ok(chips.includes('예비') && chips.includes('사업화') && chips.some(t => t === '경남' || t === '전국') && chips.some(t => /월 공고/.test(t)), '일치 이유 칩: ' + chips.join(','));
  console.log('  시나리오 A(경남 예비·사업화·당장):', res.total, '건 →', res.list.map(p => p.name).join(' / '));
}

/* 10. 대표 시나리오 — 영남 성장기업 · AI · 상반기 + 산업부 R&D 탭 */
{
  const s = M.parseQuery('?stage=growth&tech=ai&region=yeongnam&when=h1&source=motir');
  const res = M.topPrograms(P, s, 5);
  ok(res.total > 0);
  for (const p of res.list) {
    eq(p.src, 'rnd_m', '산업부 R&D만');
    ok(p.tc.includes('ai'));
    ok(p.wh.includes('h1'));
    ok(p.st.includes('growth'));
    ok(p.rg.includes('yeongnam') || p.rg.includes('nation'));
  }
  console.log('  시나리오 B(영남 성장·AI·상반기·산업부):', res.total, '건 →', res.list.map(p => p.name.slice(0, 24)).join(' / '));
}

/* 11. 대학·연구기관 + R&D + 전국 */
{
  const s = M.parseQuery('?stage=lab&types=rnd&region=nation');
  const res = M.topPrograms(P, s, 5);
  ok(res.total > 80);
  for (const p of res.list) ok(p.st.includes('lab') && p.ty.includes('rnd') && p.rg.includes('nation'));
  console.log('  시나리오 C(대학·연구기관 R&D 전국):', res.total, '건 →', res.list.map(p => p.name.slice(0, 22)).join(' / '));
}

/* 12. URL round-trip */
{
  const q = 'stage=pre&types=biz,rnd&region=yeongnam&tech=ai&when=soon';
  const s = M.parseQuery('?' + q);
  eq(M.toQuery(s), q, 'query 순서 고정 round-trip');
  const s2 = M.parseQuery('?' + M.toQuery(s));
  eq(JSON.stringify(s2), JSON.stringify(s), 'parse(toQuery) 동일');
  const a = M.topPrograms(P, s, 5).list.map(p => p.id).join(',');
  const b = M.topPrograms(P, s2, 5).list.map(p => p.id).join(',');
  eq(a, b, '같은 조건 → 같은 TOP5');
  /* 잘못된 값은 무시 */
  const bad = M.parseQuery('?stage=nope&types=xx,biz,zz&region=mars&tech=&when=later&source=naver');
  eq(bad.stage.length, 0, '모르는 stage 무시'); eq(bad.types.join(','), 'biz'); eq(bad.region.length, 0, '모르는 region 무시'); eq(bad.tech.length, 0); eq(bad.when.length, 0); eq(bad.source, 'all');
  eq(M.toQuery(bad), 'types=biz', '모르는 값은 query에도 남지 않음');
  /* types 순서 정규화 */
  eq(M.parseQuery('?types=rnd,biz').types.join(','), 'biz,rnd', 'types 정규화 순서');
  eq(M.parseQuery('?source=startup&when=soon&region=nation').source, 'startup');
}

/* 13. 표기 헬퍼 */
{
  const c001 = P.find(p => p.id === 'c001');
  eq(M.budgetText(c001), '공고예산 4,221억 원 · 사업예산 4,411억 원');
  const noBudget = P.filter(p => !p.bn && !p.bt);
  ok(noBudget.length > 0 && noBudget.every(p => M.budgetText(p) === ''), '예산 없으면 표시 안 함');
  eq(M.fmtNum(35), '35'); eq(M.fmtNum(4221), '4,221'); eq(M.fmtNum(131.4), '131.4');
  /* 1억 원 미만은 반올림 만 원 단위 (v6) */
  eq(M.fmtNum(0.006), '60'); eq(M.fmtNum(0.02), '200'); eq(M.fmtNum(0.043), '430'); eq(M.fmtNum(0.53), '5,300');
  eq(M.fmtEok(0.006), '60만 원'); eq(M.fmtEok(0.02), '200만 원'); eq(M.fmtEok(0.043), '430만 원'); eq(M.fmtEok(1.63), '1.6억 원');
  const s = M.parseQuery('?stage=pre&types=biz&region=yeongnam&when=soon');
  eq(M.filledSteps(s), 4, '4단계 모두 채움');
  eq(M.filledSteps(M.defaultState()), 0);
  ok(M.condSummary(s).map(x => x.t).join('|').includes('예비창업자'));
  /* 시기 미선택 카드는 첫 공고월, 미정이면 월 칩 없음 */
  const none = P.find(p => p.months.length === 0);
  ok(!M.chips(none, M.defaultState()).some(c => c.k === 'when'), '공고월 없으면 월 칩 없음');
}

/* 14. 알 수 없는 데이터 없음 */
for (const p of P) {
  ok(M.budgetText(p) === '' || /(억 원|만 원)/.test(M.budgetText(p)), '예산 표기 형식 ' + p.id);
  ok(!/(^|\s)0억 원/.test(M.budgetText(p)), '0억 원 표기 없음 ' + p.id + ' → ' + M.budgetText(p));
  ok(typeof p.text === 'string' && p.text.length > 0, '요약 존재 ' + p.id);
}
/* 소액 예산 3건 실측 (v6): l037 0.006억 → 60만 원 / l085 0.02억 → 200만 원 / l304 0.043억 → 430만 원 */
{
  const l037 = P.find(p => p.id === 'l037'), l085 = P.find(p => p.id === 'l085'), l304 = P.find(p => p.id === 'l304');
  eq(l037.bn, 0.006, 'l037 공고예산 원문 0.006억'); eq(l037.bt, 0.006, 'l037 사업예산 원문 0.006억');
  eq(M.budgetText(l037), '공고예산 60만 원', 'l037 → 60만 원');
  eq(l085.bn, 0.02, 'l085 공고예산 원문 0.02억'); eq(l085.bt, 0.14, 'l085 사업예산 원문 0.14억');
  eq(M.budgetText(l085), '공고예산 200만 원 · 사업예산 1,400만 원', 'l085 → 200만 원 · 1,400만 원');
  eq(l304.bn, 0.043, 'l304 공고예산 원문 0.043억'); eq(l304.bt, 0.043, 'l304 사업예산 원문 0.043억');
  eq(M.budgetText(l304), '공고예산 430만 원', 'l304 → 430만 원');
  /* 1억 원 이상은 기존 억 원 표기 유지 */
  eq(M.budgetText(P.find(p => p.id === 'c001')), '공고예산 4,221억 원 · 사업예산 4,411억 원', 'c001 억 원 표기 유지');
}

/* 15. 복수 선택 — 그룹 안 OR */
{
  const s = Object.assign(M.defaultState(), { stage: ['pre', 'early'] });
  const m = M.filterPrograms(P, s);
  eq(m.length, 597, 'stage pre+early = 597 (OR 합집합)');
  ok(m.length < 279 + 547, 'stage pre+early 교집합은 한 번만');
  ok(m.every(p => p.st.includes('pre') || p.st.includes('early')), 'pre 또는 early');
  ok(m.some(p => p.st.includes('pre') && !p.st.includes('early')) && m.some(p => p.st.includes('early') && !p.st.includes('pre')), '양쪽 단독 항목 모두 포함');
  eq(M.filterPrograms(P, Object.assign(M.defaultState(), { stage: ['pre', 'growth'] })).length, 606, 'stage pre+growth = 606');
  /* 세 개 이상 */
  const three = M.filterPrograms(P, Object.assign(M.defaultState(), { stage: ['early', 'retry', 'lab'] }));
  eq(three.length, P.filter(p => p.st.includes('early') || p.st.includes('retry') || p.st.includes('lab')).length, 'stage 3개 OR');
}
{
  const s = Object.assign(M.defaultState(), { types: ['biz', 'rnd'] });
  const m = M.filterPrograms(P, s);
  eq(m.length, 345, 'types biz+rnd = 345 (OR 합집합)');
  ok(m.every(p => p.ty.includes('biz') || p.ty.includes('rnd')), 'biz 또는 rnd');
  eq(M.filterPrograms(P, Object.assign(M.defaultState(), { types: ['biz', 'space'] })).length, 335, 'types biz+space = 335');
}
{
  /* 지역: 영남+수도권 → 영남 ∪ 수도권 ∪ 전국 */
  const s = Object.assign(M.defaultState(), { region: ['yeongnam', 'sudogwon'] });
  const m = M.filterPrograms(P, s);
  eq(m.length, 475, 'region 영남+수도권 = 475 (영남 360 ∪ 수도권 338)');
  ok(m.every(p => p.rg.includes('nation') || p.rg.includes('yeongnam') || p.rg.includes('sudogwon')), '영남·수도권·전국만');
  ok(m.every(p => !p.local || p.rg.includes('yeongnam') || p.rg.includes('sudogwon')), '지역 지자체는 영남·수도권만');
  ok(m.some(p => p.local && ['경남', '서울', '경기'].includes(p.local)), '지역 지자체 사업 포함');
  /* 전국 + 영남 = 영남(전국이 영남에 포함되므로) */
  eq(M.filterPrograms(P, Object.assign(M.defaultState(), { region: ['nation', 'yeongnam'] })).length, 360, 'region 전국+영남 = 360');
  eq(M.filterPrograms(P, Object.assign(M.defaultState(), { region: ['chungcheong', 'honam'] })).length, 394, 'region 충청+호남 = 394');
}
{
  const s = Object.assign(M.defaultState(), { tech: ['ai', 'mfg'] });
  const m = M.filterPrograms(P, s);
  eq(m.length, 110, 'tech AI+제조·소재 = 110 (OR 합집합)');
  ok(m.every(p => p.tc.includes('ai') || p.tc.includes('mfg')), 'AI 또는 제조·소재');
  ok(m.some(p => p.tc.includes('ai') && !p.tc.includes('mfg')) && m.some(p => p.tc.includes('mfg') && !p.tc.includes('ai')), '양쪽 단독 항목 모두 포함');
  eq(M.filterPrograms(P, Object.assign(M.defaultState(), { tech: ['ai', 'bio'] })).length, 88, 'tech AI+바이오 = 88');
}
{
  /* 시기: 당장+상반기 = 공고월 있는 517건 + 상시 모집 57건 = 574 (하반기 h2 버킷은 v6에서 별도 추가) */
  const s = Object.assign(M.defaultState(), { when: ['soon', 'h1'] });
  const m = M.filterPrograms(P, s);
  eq(m.length, 574, 'when 당장+상반기 = 574 (공고월 517 + 상시 57)');
  eq(m.length, P.filter(p => p.wh.includes('soon') || p.wh.includes('h1') || M.isAlways(p)).length, 'when 두 창 = 공고월 보유 517 + 상시 57');
  eq(P.filter(p => p.wh.length > 0 || M.isAlways(p)).length, 592, '공고월 보유 535 + 상시 57 = 592 (하반기 포함)');
  ok(m.every(p => p.wh.includes('soon') || p.wh.includes('h1') || M.isAlways(p)), 'soon 또는 h1 또는 상시');
  /* 여러 창을 고르면 그 안에서 가장 빠른 공고월 */
  const both = P.find(p => p.months.some(x => M.SOON.includes(x)) && p.months.some(x => M.H1.includes(x)));
  ok(!!both, '두 창에 걸친 사업 존재');
  eq(M.effectiveMonth(both, s), '2027-02', '두 창 선택 시 가장 빠른 달(2027-02)');
  eq(M.effectiveMonth(both, Object.assign(M.defaultState(), { when: ['h1'] })), '2027-03', 'h1만 선택 시 h1 달(2027-03)');
  const h1Only = P.find(p => p.months.some(x => M.H1.includes(x)) && !p.months.some(x => M.SOON.includes(x)));
  eq(M.effectiveMonth(h1Only, s), M.effectiveMonth(h1Only, Object.assign(M.defaultState(), { when: ['h1'] })), 'h1 전용 사업은 두 창 선택에서도 h1 달');
}

/* 16. 그룹 간 AND — 다른 그룹은 모두 만족해야 */
{
  const s = Object.assign(M.defaultState(), { stage: ['pre', 'early'], types: ['rnd'] });
  const m = M.filterPrograms(P, s);
  eq(m.length, 122, 'stage 예비+초기 AND types R&D = 122 (창업지원 R&D 10 + R&D 초기 112; c053 AX혁신기업창의기술개발 포함)');
  ok(m.every(p => (p.st.includes('pre') || p.st.includes('early')) && p.ty.includes('rnd')), '두 그룹 모두 일치');
  eq(m.length, P.filter(p => (p.st.includes('pre') || p.st.includes('early')) && p.ty.includes('rnd')).length, '수동 OR/AND 계산과 동일');
  /* 5개 그룹 전부 복수 선택 + AND */
  const all = M.parseQuery('?stage=pre,early&types=biz,rnd&region=yeongnam,sudogwon&tech=ai,mfg&when=soon,h1');
  const man = P.filter(p =>
    (p.st.includes('pre') || p.st.includes('early')) &&
    (p.ty.includes('biz') || p.ty.includes('rnd')) &&
    (p.rg.includes('nation') || p.rg.includes('yeongnam') || p.rg.includes('sudogwon')) &&
    (p.tc.includes('ai') || p.tc.includes('mfg')) &&
    (p.wh.includes('soon') || p.wh.includes('h1')));
  const got = M.filterPrograms(P, all);
  eq(got.length, man.length, '5그룹 복수 선택 결과 = 수동 계산');
  ok(got.length > 0, '5그룹 복수 선택 표본 있음');
  const res = M.topPrograms(P, all, 5);
  ok(res.list.every(p => got.includes(p)), 'TOP5는 모두 조건 일치');
  const cc = M.sourceCounts(P, all);
  eq(cc.startup + cc.motir + cc.mss, cc.all, '복수 선택에서도 탭별 합 = 전체');
  eq(cc.all, got.length, '복수 선택 sourceCounts.all = filterPrograms');
  console.log('  시나리오 D(5그룹 복수 선택):', got.length, '건 →', res.list.map(p => p.name.slice(0, 22)).join(' / '));
}

/* 17. '전체'는 그룹 비우기(reset) — 상태에는 'all'이 남지 않는다 */
{
  eq(M.toList('all').length, 0, 'toList(all) = []');
  eq(M.toList(['all', 'ai']).join(','), 'ai', '배열 속 all은 버림');
  eq(M.toList(['ai', 'ai']).join(','), 'ai', '중복 제거');
  const cleared = M.parseQuery('?region=all&tech=all&when=all&stage=all');
  eq(M.toQuery(cleared), '', 'all만 있으면 빈 query');
  eq(M.filterPrograms(P, cleared).length, 644, 'all은 필터 없음과 동일');
  eq(M.filledSteps(cleared), 0, 'all은 단계 진행 0');
  /* 빈 배열 = 전체 */
  eq(M.filterPrograms(P, Object.assign(M.defaultState(), { region: [], tech: [], when: [], stage: [] })).length, 644, '빈 배열 = 전체 644');
  eq(M.matches(P[0], Object.assign(M.defaultState(), { region: 'all', tech: 'all', when: 'all' })), true, '문자열 all도 전체로');
}

/* 18. 복수 값 URL round-trip */
{
  const q = 'stage=pre,early&types=biz,rnd&region=yeongnam,sudogwon&tech=ai,mfg&when=soon,h1';
  const s = M.parseQuery('?' + q);
  eq(s.stage.join(','), 'pre,early'); eq(s.types.join(','), 'biz,rnd'); eq(s.region.join(','), 'yeongnam,sudogwon');
  eq(s.tech.join(','), 'ai,mfg'); eq(s.when.join(','), 'soon,h1');
  eq(M.toQuery(s), q, '복수 값 query 순서 고정 round-trip');
  eq(JSON.stringify(M.parseQuery('?' + M.toQuery(s))), JSON.stringify(s), '복수 값 parse(toQuery) 동일');
  /* 기존 단일 값 URL 그대로 호환 */
  const legacy = 'stage=pre&types=biz&region=yeongnam&tech=ai&when=soon&source=motir';
  eq(M.toQuery(M.parseQuery('?' + legacy)), legacy, '단일 값 URL 호환');
  eq(M.parseQuery('?' + legacy).stage.join(','), 'pre');
  /* 순서 정규화·중복 제거·모르는 값 제거 */
  eq(M.toQuery(M.parseQuery('?stage=early,pre')), 'stage=pre,early', 'stage 순서 정규화');
  eq(M.toQuery(M.parseQuery('?region=sudogwon,yeongnam')), 'region=yeongnam,sudogwon', 'region 순서 정규화');
  eq(M.toQuery(M.parseQuery('?tech=mfg,ai,ai')), 'tech=ai,mfg', 'tech 중복 제거 + 순서');
  eq(M.toQuery(M.parseQuery('?when=h1,soon,h1')), 'when=soon,h1', 'when 순서 + 중복');
  eq(M.toQuery(M.parseQuery('?stage=pre,nope&types=biz,zz')), 'stage=pre&types=biz', '모르는 값만 제거');
  /* 같은 조건 → 같은 TOP5 */
  const a = M.topPrograms(P, s, 5).list.map(p => p.id).join(',');
  const b = M.topPrograms(P, M.parseQuery('?' + M.toQuery(s)), 5).list.map(p => p.id).join(',');
  eq(a, b, '복수 값 조건 → 같은 TOP5');
}

/* 19. 복수 선택 표기 — 요약·일치 칩·진행 단계 */
{
  const s = M.parseQuery('?stage=pre,early&types=biz,rnd&region=yeongnam,sudogwon&tech=ai,mfg&when=soon,h1');
  const cs = M.condSummary(s).map(c => c.k + ':' + c.t);
  ok(cs.some(x => x.startsWith('stage:') && x.includes('예비') && x.includes('초기')), '요약 stage 예비·초기: ' + cs.join('|'));
  ok(cs.some(x => x.startsWith('region:') && x.includes('영남') && x.includes('수도권')), '요약 region 영남·수도권');
  ok(cs.some(x => x.startsWith('tech:') && x.includes('AI') && x.includes('제조·소재')), '요약 tech AI·제조·소재');
  ok(cs.some(x => x.startsWith('when:') && x.includes('당장') && x.includes('상반기')), '요약 when 당장·상반기');
  eq(M.filledSteps(s), 4, '복수 선택도 4단계 채움');
  /* 단일·복수 모두 같은 라벨 모드(전체 라벨 / 짧은 라벨), 복수는 ' · '로 묶음 */
  eq(M.condSummary(M.parseQuery('?stage=pre'))[0].t, '예비창업자', '단일 stage 긴 라벨');
  eq(M.condSummary(M.parseQuery('?stage=pre,early'))[0].t, '예비창업자 · 초기 창업 (3년 이내)', '복수 stage 긴 라벨 묶음');
  eq(M.condSummary(M.parseQuery('?stage=pre,early'), true)[0].t, '예비 · 초기', '짧은 요약은 짧은 라벨 묶음');
  /* 일치 칩: pre·early 둘 다 가진 사업은 칩 둘 다 */
  const both = P.find(p => p.st.includes('pre') && p.st.includes('early'));
  ok(!!both, '예비·초기 겹치는 사업 존재');
  const ch = M.chips(both, Object.assign(M.defaultState(), { stage: ['pre', 'early'] })).map(c => c.t);
  ok(ch.includes('예비') && ch.includes('초기'), 'stage 칩 예비·초기 둘 다: ' + ch.join(','));
  /* tech 칩: AI·제조·소재 둘 다 가진 사업 */
  const tm = P.find(p => p.tc.includes('ai') && p.tc.includes('mfg'));
  ok(!!tm, 'AI·제조 겹치는 사업 존재');
  const tch = M.chips(tm, Object.assign(M.defaultState(), { tech: ['ai', 'mfg'] })).map(c => c.t);
  ok(tch.includes('AI') && tch.includes('제조·소재'), 'tech 칩 AI·제조 둘 다: ' + tch.join(','));
  /* 지역 칩: 선택한 지자체가 맞으면 그 지역명, 전국 사업이면 '전국' */
  const yn = M.filterPrograms(P, M.parseQuery('?region=yeongnam,sudogwon'));
  const localHit = yn.find(p => p.local === '경남');
  ok(!!localHit && M.chips(localHit, M.parseQuery('?region=yeongnam,sudogwon')).some(c => c.k === 'region' && c.t === '경남'), '지역 칩 경남');
  const natOnly = yn.find(p => p.rg.join(',') === 'nation');
  ok(!!natOnly && M.chips(natOnly, M.parseQuery('?region=yeongnam,sudogwon')).some(c => c.k === 'region' && c.t === '전국'), '지역 칩 전국');
  /* 점수: 복수 지역·단계 중 하나라도 맞으면 가점 */
  const sc = M.score(localHit, M.parseQuery('?stage=pre,early&region=yeongnam,sudogwon'));
  ok(sc === sc && typeof sc === 'number', '복수 선택 점수 계산');
}

/* 20. 출처 탭 0건 자동 해제 · 0건 빈 결과 완화 안내 */
{
  const s = M.parseQuery('?stage=early&types=biz,rnd&region=nation,yeongnam&source=motir');
  eq(M.dropZeroSource(P, s), null, '상혁 님 조건은 0건 아님 → 자동 해제 없음');
  const z = Object.assign(M.defaultState(), { stage: 'retry', types: ['rnd'], source: 'motir' });
  const d = M.dropZeroSource(P, z);
  ok(d && d.dropped === 'motir', '재창업+R&D+산업부 R&D 탭 0건 → 자동 해제 대상');
  eq(d.all, M.sourceCounts(P, z).all, '해제 후 전체 출처 건수와 동일');
  eq(d.all, 0, '재창업+R&D는 전체 출처도 0건(검수표 반영으로 c002 재창업 태그 제거)');
  eq(M.dropZeroSource(P, Object.assign(M.defaultState(), { stage: 'retry', source: 'all' })), null, '전체 탭은 해제 대상 아님');
  /* 완화 안내 — 활성 그룹을 하나씩 비우면 몇 건인지(전체 출처 기준) */
  const r = M.relaxOptions(P, z);
  ok(r.length === 2 && r.every(x => x.count > 0), '재창업+R&D 0건: 빼기 안내 2개(단계·지원 성격)');
  eq(r.find(x => x.group === 'stage').count, M.filterPrograms(P, Object.assign(M.defaultState(), { types: ['rnd'] })).length, '단계 빼기 = R&D 전체 133');
  eq(r.find(x => x.group === 'types').count, 11, '지원 성격 빼기 = 재창업 전체 11');
  const r2 = M.relaxOptions(P, s);
  ok(r2.length > 0 && r2.every(x => x.count >= 74), '상혁 님 조건 완화 건수는 모두 74건 이상');
  eq(M.relaxOptions(P, Object.assign(M.defaultState(), { tech: ['ai'], source: 'mss' }))[0].count, 644, '완화 건수는 전체 출처 기준');
  eq(M.relaxOptions(P, M.defaultState()).length, 0, '조건 없으면 완화 안내 없음');
}

/* 21. 기준월(KST 이번 달) — 지난 공고월은 시기 가산점·"N월 공고" 표시 제외 (2026-12-26 v5) */
{
  /* monthOf: 한국 시간의 이번 달, 통합공고 2026-12 하한 */
  eq(M.monthOf(new Date('2026-12-31T14:59:00Z')), '2026-12', 'monthOf KST 2026-12-31 23:59 → 2026-12');
  eq(M.monthOf(new Date('2026-12-31T15:00:00Z')), '2027-01', 'monthOf KST 2027-01-01 00:00 → 2027-01');
  eq(M.monthOf(new Date('2026-10-01T00:00:00Z')), '2026-12', 'monthOf 2026-12 하한');
  eq(M.monthOf(new Date()), '2026-12', '오늘(2026-12-26) 기준월 2026-12');

  const def = M.defaultState();
  /* c003: 2027-01 공고만 있는 사업 — 기본 기준월에서는 1월 공고 칩 + 가산점 5.5 */
  const pJan = P.find(p => M.effectiveMonth(p, def) === '2027-01' && p.months.every(x => x < '2027-03'));
  ok(!!pJan, '2027-01 공고만 있는 사업 표본');
  const pMar = P.find(p => M.effectiveMonth(p, def) === '2027-03' && p.months.every(x => x >= '2027-03'));
  const pApr = P.find(p => M.effectiveMonth(p, def) === '2027-04' && p.months.every(x => x >= '2027-03'));
  ok(!!pMar && !!pApr, '2027-03·2027-04 공고 사업 표본');
  eq(M.effectiveMonth(pJan, def), '2027-01', '기본 기준월: c003 → 2027-01');
  ok(M.chips(pJan, def).some(c => c.k === 'when' && c.t === '1월 공고'), '기본 기준월: "1월 공고" 칩');
  const bJan = M.score(pJan, def), bMar = M.score(pMar, def), bApr = M.score(pApr, def);
  const always = P.filter(M.isAlways);
  const bAlways = M.score(always[0], def);

  /* 기준월을 2027-03으로 고정: 2026-12~2027-02 공고는 지난 공고 */
  M.setNowMonth('2027-03');
  eq(M.effectiveMonth(pJan, def), null, 'setNowMonth(2027-03): 2027-01 공고 → effectiveMonth null');
  ok(!M.chips(pJan, def).some(c => c.k === 'when'), 'setNowMonth(2027-03): 지난 공고 "N월 공고" 칩 없음');
  ok(Math.abs((bJan - M.score(pJan, def)) - 5.5) < 1e-9, 'setNowMonth(2027-03): 지난 공고 시기 가산점(5.5) 제외');
  eq(M.effectiveMonth(pMar, def), '2027-03', 'setNowMonth(2027-03): 2027-03 공고 유지');
  ok(M.chips(pMar, def).some(c => c.k === 'when' && c.t === '3월 공고'), 'setNowMonth(2027-03): "3월 공고" 칩');
  ok(Math.abs((M.score(pMar, def) - bMar) - 1.5) < 1e-9, 'setNowMonth(2027-03): 3월 공고 가산점 6(이전 4.5, +1.5)');
  ok(Math.abs((M.score(pApr, def) - bApr) - 1.5) < 1e-9, 'setNowMonth(2027-03): 4월 공고 가산점 5.5(이전 4, +1.5)');
  /* 상시 모집은 기준월과 무관하게 포함·"상시" 칩 유지 */
  const soonWhen = M.filterPrograms(P, Object.assign(M.defaultState(), { when: 'soon' }));
  eq(soonWhen.length, 370, 'setNowMonth(2027-03): 상시 포함 필터 건수 유지 370');
  ok(always.every(p => soonWhen.includes(p)), 'setNowMonth(2027-03): 상시 모집 모두 포함');
  ok(always.every(p => M.chips(p, def).some(c => c.k === 'when' && c.t === '상시')), 'setNowMonth(2027-03): 상시 칩 유지');
  ok(M.effectiveMonth(always[0], def) === null && Math.abs(M.score(always[0], def) - bAlways) < 1e-9, '상시 모집은 시기 가산점 없음(기준월 무관)');
  /* 기준월 복원 */
  M.setNowMonth(M.monthOf(new Date()));
  eq(M.effectiveMonth(pJan, def), '2027-01', '기준월 복원 후 c003 → 2027-01');
  ok(M.chips(pJan, def).some(c => c.k === 'when' && c.t === '1월 공고'), '기준월 복원 후 "1월 공고" 칩');
}

/* 22. 지역 표기 regionText — 시·도 → 전국 → 사업명 괄호 권역 → 비수도권 → 권역 라벨 */
{
  eq(M.regionText(P.find(p => p.local === '경남')), '경남', 'regionText 시·도(local) 우선');
  eq(M.regionText(P.find(p => p.rg.length === 1 && p.rg[0] === 'nation')), '전국', 'regionText 전국');
  eq(M.regionText(P.find(p => p.id === 'motir-67')), '동남권', 'regionText 사업명 괄호 동남권');
  eq(M.regionText(P.find(p => p.id === 'motir-65')), '강원도', 'regionText 사업명 괄호 강원도');
  eq(M.regionText(P.find(p => p.id === 'mss-28')), '비수도권', 'regionText 비수도권(영남+충청+호남)');
  eq(M.regionText({ local: null, rg: ['yeongnam'], name: '테스트 사업' }), '영남', 'regionText 권역 라벨 대체');
  /* 지역 필터를 골랐을 때 칩에도 regionText가 붙는다 */
  const ch = M.chips(P.find(p => p.id === 'motir-67'), Object.assign(M.defaultState(), { region: 'yeongnam' })).map(c => c.t);
  ok(ch.includes('동남권'), '지역 칩 regionText(동남권): ' + ch.join(','));
  const ch2 = M.chips(P.find(p => p.id === 'mss-28'), M.defaultState()).map(c => c.t);
  ok(ch2.includes('비수도권'), '기본 칩 regionText(비수도권): ' + ch2.join(','));
}

/* 23. 하반기(h2) 시기 필터 + 일정 미정 45건 (2026-12-26 v6) */
{
  ok(M.WHENS.includes('h2'), 'WHENS에 h2 포함');
  eq(M.LABELS.when.h2[0], '하반기 (7월~12월)', '하반기 긴 라벨');
  eq(M.LABELS.when.h2[1], '7~12월', '하반기 짧은 라벨');
  eq(M.H2.join(','), '2027-07,2027-08,2027-09,2027-10,2027-11,2027-12', 'H2 = 2027-07~12');
  /* 2027-07~12 공고월을 가진 사업 21건 + 상시 모집 57건 = 78건 */
  eq(P.filter(p => p.wh.includes('h2')).length, 21, 'wh h2 태깅 21건');
  eq(P.filter(p => p.months.length && p.months.every(m => M.H2.includes(m))).length, 18, '하반기 전용 18건');
  const h2 = M.filterPrograms(P, Object.assign(M.defaultState(), { when: 'h2' }));
  eq(h2.length, 78, 'when=h2 78 = 하반기 공고월 21 + 상시 57');
  ok(h2.every(p => p.wh.includes('h2') || M.isAlways(p)), 'h2 결과 = h2 월 공고 또는 상시');
  ok(P.filter(M.isAlways).every(p => h2.includes(p)), '상시 모집은 하반기에서도 포함');
  ok(!h2.some(p => p.id === 'motir-03'), '2027-04 공고 motir-03 은 h2 아님');
  ok(!h2.some(p => p.months.length && p.months.every(m => m < '2027-07')), 'h2 결과에 상반기 전용 사업 없음');
  /* h1+h2 = 상반기∪하반기 공고월 + 상시 */
  const h12 = M.filterPrograms(P, Object.assign(M.defaultState(), { when: ['h1', 'h2'] }));
  eq(h12.length, P.filter(p => p.wh.includes('h1') || p.wh.includes('h2') || M.isAlways(p)).length, 'h1+h2 = 수동 합집합');
  /* 상반기·하반기 걸친 사업은 h2에서도 하반기 월이 잡힌다 */
  const l155 = P.find(p => p.id === 'l155');
  ok(l155.wh.includes('h1') && l155.wh.includes('h2'), 'l155 상반기·하반기 양쪽 태깅');
  eq(M.effectiveMonth(l155, Object.assign(M.defaultState(), { when: ['h2'] })), '2027-07', 'l155 h2 선택 시 7월');
  ok(M.chips(l155, Object.assign(M.defaultState(), { when: ['h2'] })).some(c => c.k === 'when' && c.t === '7월 공고'), 'l155 h2 칩 "7월 공고"');
  const h2only = P.find(p => p.months.length && p.months.every(m => M.H2.includes(m)));
  eq(M.effectiveMonth(h2only, Object.assign(M.defaultState(), { when: ['h2'] })), h2only.months[0], 'h2 전용 사업 effectiveMonth = 첫 하반기 월');
  eq(M.effectiveMonth(h2only, Object.assign(M.defaultState(), { when: ['h1'] })), null, 'h2 전용 사업은 h1 선택 시 effectiveMonth null');
  ok(!M.chips(h2only, Object.assign(M.defaultState(), { when: ['h1'] })).some(c => c.k === 'when'), 'h2 전용 사업은 h1 칩 없음');
  /* URL round-trip */
  eq(M.parseQuery('?when=h2').when.join(','), 'h2', 'parseQuery when=h2');
  eq(M.toQuery(M.parseQuery('?when=h2')), 'when=h2', 'toQuery when=h2');
  eq(M.toQuery(M.parseQuery('?when=soon,h1,h2')), 'when=soon,h1,h2', 'when=soon,h1,h2 순서 고정');
  eq(M.toQuery(M.parseQuery('?when=h2,soon')), 'when=soon,h2', 'when 순서 정규화 h2');
  eq(JSON.stringify(M.parseQuery('?' + M.toQuery(M.parseQuery('?when=soon,h1,h2')))), JSON.stringify(M.parseQuery('?when=soon,h1,h2')), 'when h2 round-trip 동일');
  /* 세 시기 모두 = 공고월 보유 535 + 상시 57 = 592 */
  const all3 = M.filterPrograms(P, Object.assign(M.defaultState(), { when: ['soon', 'h1', 'h2'] }));
  eq(all3.length, 592, 'when 당장+상반기+하반기 = 592 (공고월 보유 535 + 상시 57)');
  eq(all3.length, P.filter(p => p.wh.length > 0 || M.isAlways(p)).length, '세 시기 합=공고월 보유+상시');
  /* 일정 미정 45건은 어떤 시기를 골라도 제외 — '전체'에서만 */
  const undecided = P.filter(p => !p.months.length && p.mtxt === '공고 일정 확인');
  eq(undecided.length, 45, '일정 미정 45건');
  ok(undecided.every(p => !all3.includes(p)), '일정 미정은 시기 필터 결과에 없음');
  eq(P.filter(p => !p.months.length && p.mtxt === '상시 모집').length, 57, '상시 모집 57건(일정 미정과 구분)');
  /* 시기 칩 요약 */
  eq(M.condSummary(M.parseQuery('?when=h2'), true)[0].t, '7~12월', '짧은 요약 하반기');
  eq(M.condSummary(M.parseQuery('?when=h1,h2'))[0].t, '상반기 (3월~6월) · 하반기 (7월~12월)', '복수 시기 요약');
  /* 점수: 하반기 사업도 임박도 가산점(기준월 2026-12, 2027-07 → 6-0.5*7=2.5) */
  const pJul = P.find(p => p.id === 'l155');
  const em = M.effectiveMonth(pJul, M.defaultState());
  ok(em === '2027-03', 'l155 기본(전체) effectiveMonth = 가장 빠른 2027-03');
  const scJul = M.score(h2only, Object.assign(M.defaultState(), { when: ['h2'] }));
  ok(scJul === scJul && typeof scJul === 'number', 'h2 점수 계산');
}

/* 24. 지난 공고 문구 — 모든 공고월이 기준월보다 이전이면 "… 공고 예정이었음 · 접수 여부 확인" (2026-12-26 v7) */
{
  /* 기준월 2026-12: 지난 공고 6건 */
  const past = P.filter(p => p.months.length && p.months.every(m => m < '2026-12'));
  eq(past.map(p => p.id).sort().join(','), 'l003,l008,l285,l286,l292,l391', '지난 공고 6건 = l003·l008·l285·l286·l292·l391');
  eq(M.announceText(P.find(p => p.id === 'l003')), '2026년 2월 공고 예정이었음 · 접수 여부 확인', 'l003 군포 2026-02');
  eq(M.announceText(P.find(p => p.id === 'l008')), '2026년 11월 공고 예정이었음 · 접수 여부 확인', 'l008 삼척 2026-11');
  eq(M.announceText(P.find(p => p.id === 'l285')), '2026년 11월 공고 예정이었음 · 접수 여부 확인', 'l285 디딤스페이스 2026-11');
  eq(M.announceText(P.find(p => p.id === 'l286')), '2026년 11월 공고 예정이었음 · 접수 여부 확인', 'l286 비상스페이스 2026-11');
  eq(M.announceText(P.find(p => p.id === 'l292')), '2026년 10월 공고 예정이었음 · 접수 여부 확인', 'l292 울주 꿈꾸는청년대장간 2026-10');
  eq(M.announceText(P.find(p => p.id === 'l391')), '2026년 4월 공고 예정이었음 · 접수 여부 확인', 'l391 CES 2026-04');
  for (const p of past) {
    ok(/공고 예정이었음 · 접수 여부 확인$/.test(M.announceText(p)), '지난 공고 6건 새 문구 ' + p.id + ' → ' + M.announceText(p));
    ok(!/공고 예정$/.test(M.announceText(p)), '지난 공고 6건 "공고 예정"으로 끝나지 않음 ' + p.id);
    ok(!/일정 확인 필요/.test(M.announceText(p)), '지난 공고 6건 옛 문구 없음 ' + p.id);
  }
  /* 여러 달이 지난 경우 — 예: 2026년 1월·2월 공고 예정이었음 · 접수 여부 확인 */
  eq(M.announceText({ months: ['2026-01', '2026-02'] }), '2026년 1월·2월 공고 예정이었음 · 접수 여부 확인', '여러 달 지난 공고 문구');
  /* 예정 공고월이 남은 사업은 기존처럼 "… 공고 예정" */
  for (const p of P.filter(x => x.months.length && x.months.some(m => m >= '2026-12'))) {
    ok(/공고 예정$/.test(M.announceText(p)), '예정 공고월 사업은 "공고 예정" ' + p.id + ' → ' + M.announceText(p));
    ok(!/공고 예정이었음/.test(M.announceText(p)), '예정 공고월 사업은 "공고 예정이었음" 없음 ' + p.id);
  }
  /* 공고월 없는 사업은 mtxt 그대로 (상시 / 공고 일정 확인 / 2027년 공고 없음) */
  for (const p of P.filter(x => !x.months.length)) eq(M.announceText(p), p.mtxt, '공고월 없는 사업 mtxt 유지 ' + p.id);
  eq(M.announceText(P.find(p => p.id === 'c001')), '2027년 2월·3월 공고 예정', 'c001 예정 표기 유지');
  /* 일부 지난 달이 섞인 사업(motir-64: 2026-02·2027-02)은 남은 달만 "공고 예정" */
  eq(M.announceText(P.find(p => p.id === 'motir-64')), '2027년 2월 공고 예정', 'motir-64 지난 달 제외하고 2027년 2월만');
  /* 기준월을 2027-03으로 고정하면 2027-02 이전 사업이 지난 공고로 바뀐다 */
  M.setNowMonth('2027-03');
  eq(M.announceText(P.find(p => p.id === 'c001')), '2027년 3월 공고 예정', '기준월 2027-03: c001 남은 달 3월만');
  const pFeb = P.find(p => p.months.length === 1 && p.months[0] === '2027-02');
  eq(M.announceText(pFeb), '2027년 2월 공고 예정이었음 · 접수 여부 확인', '기준월 2027-03: 2027-02 공고는 지난 공고');
  ok(!/공고 예정$/.test(M.announceText(pFeb)), '기준월 2027-03: "공고 예정"으로 끝나지 않음');
  eq(M.announceText(P.find(p => p.id === 'c022')), '2027년 1월·2월 공고 예정이었음 · 접수 여부 확인', '기준월 2027-03: c022 2027년 1월·2월 지난 공고 문구');
  eq(M.announceText({ months: ['2026-12', '2027-01'] }), '2026년 12월·2027년 1월 공고 예정이었음 · 접수 여부 확인', '기준월 2027-03: 연도 넘어가는 여러 달 문구(연도 바뀔 때만 연도 표기)');
  M.setNowMonth(M.monthOf(new Date()));
  eq(M.announceText(P.find(p => p.id === 'c001')), '2027년 2월·3월 공고 예정', '기준월 복원 후 c001 원래대로');
}

/* 25. 더보기 누적 확장 (20건 상한 해제) — TOP 5 → 20 → 40 → … → 전체 (2026-12-26 v6) */
{
  eq(M.PAGE, 20, 'PAGE 20');
  eq(M.nextShowCount(5, 279), 20, '5 → 20');
  eq(M.nextShowCount(20, 279), 40, '20 → 40');
  eq(M.nextShowCount(40, 279), 60, '40 → 60');
  eq(M.nextShowCount(260, 279), 279, '260 → 279 (남은 19건)');
  eq(M.nextShowCount(279, 279), 279, '이미 전체');
  eq(M.nextShowCount(5, 12), 12, '전체가 20 미만이면 전체까지');
  eq(M.nextShowCount(20, 20), 20, '20건짜리는 그대로');
  /* 예비 279건 — 20건 상한 없이 끝까지 (v6 미분류 재검토로 l276 합천군이 예비에 추가 → 279) */
  const pre = Object.assign(M.defaultState(), { stage: ['pre'] });
  const res = M.topPrograms(P, pre, 1000);
  eq(res.total, 279, '예비 279건');
  eq(res.list.length, 279, '예비 279건 전부 반환(상한 없음)');
  eq(res.list.slice(0, M.nextShowCount(20, res.total)).length, 40, '예비 20 → +20 → 40건');
  eq(res.list.slice(0, M.nextShowCount(278, res.total)).length, 279, '예비 278 → 마지막 1건까지 279');
  eq(new Set(res.list.map(p => p.id)).size, 279, '예비 279건 중복 없음');
  const all = M.topPrograms(P, M.defaultState(), 1000);
  eq(all.total, 644, '전체 644건');
  eq(all.list.length, 644, '전체 644건 전부 반환');
  eq(all.list.slice(0, M.nextShowCount(640, 644)).length, 644, '전체 640 → 644');
  ok(res.list.slice(0, 20).map(p => p.id).join(',') === M.topPrograms(P, pre, 20).list.map(p => p.id).join(','), '더보기 순서 = TOP 순위 순');
}

/* 26. 단계 미분류 재검토 결과 — 27건 중 21건 추가 반영, 6건만 미분류 (2026-12-26 v6) */
{
  const none = P.filter(p => !p.st.length).map(p => p.id).sort();
  eq(none.join(','), 'c078,c083,l277,l321,l341,l362', '단계 미분류 6건');
  eq(P.find(p => p.id === 'c053').st.join(','), 'early,growth', 'c053 AX혁신기업창의기술개발(중소·벤처기업) → 초기·성장');
  eq(P.find(p => p.id === 'l232').st.join(','), 'early,growth', 'l232 울주군 기술창업 생태계(창업 7년 이내) → 초기·성장');
  eq(P.find(p => p.id === 'l276').st.join(','), 'pre,early,growth', 'l276 합천군 청년·창업(창업 희망) → 예비·초기·성장');
  eq(P.find(p => p.id === 'l354').st.join(','), 'early,growth', 'l354 청년농업인 영농경력 5년 이하 → 초기·성장');
  eq(P.find(p => p.id === 'l407').st.join(','), 'early,growth', 'l407 3개월 이상 기술창업 → 초기·성장');
  /* 미분류는 단계 필터를 고르면 나타나지 않는다 ('전체'에서만) */
  for (const st of M.STAGES) {
    ok(!M.filterPrograms(P, Object.assign(M.defaultState(), { stage: [st] })).some(p => !p.st.length), 'stage=' + st + ' 결과에 미분류 없음');
  }
}

/* 27. 시기 필터 제외 건수 동적 계산 — 일정 미정 45 · 지난 공고 6 · 공고 없음 1 = 52건 (2026-12-26 v7) */
{
  const wx = M.whenExcluded(P);
  eq(wx.total, 52, '시기 필터 제외 52건');
  eq(wx.nodate, 45, '일정 미정 45건');
  eq(wx.past, 6, '지난 공고 6건');
  eq(wx.none, 1, '공고 없음 1건');
  /* when=soon·h1·h2 어느 것을 골라도 나오지 않는 사업 = 644 − 합집합 592 = 52 */
  const union = new Set();
  for (const w of ['soon', 'h1', 'h2']) {
    for (const p of M.filterPrograms(P, Object.assign(M.defaultState(), { when: [w] }))) union.add(p.id);
  }
  eq(union.size, 592, 'soon·h1·h2 합집합 592건');
  eq(P.length - union.size, 52, '644 − 592 = 제외 52건');
  eq(wx.total, P.length - union.size, 'whenExcluded == when 필터 밖 실제 건수');
  /* 상시 모집 57건은 어떤 시기를 골라도 포함 → 제외 대상 아님 */
  const always = P.filter(p => M.isAlways(p));
  eq(always.length, 57, '상시 모집 57건');
  eq(union.size - always.length, 535, '비상시 + 시기 매칭 535건 (644 − 57 − 52)');
  eq(P.length - always.length - wx.total, union.size - always.length, '상시 57 + 제외 52 + 시기 매칭 535 = 644');
  for (const w of ['soon', 'h1', 'h2']) {
    const hits = M.filterPrograms(P, Object.assign(M.defaultState(), { when: [w] }));
    ok(always.every(p => hits.includes(p)), 'when=' + w + ': 상시 모집 전부 포함');
  }
  eq(M.whenNoteText(P), '※ 일정 미정·지난 공고·공고 없음 52건은 ‘전체’에서만 표시됩니다', '시기 필터 제외 안내 문구 52건');
  /* 기준월이 2027-03으로 지나면 지난 공고가 292건으로 늘어 총 338건 — 동적 계산 */
  M.setNowMonth('2027-03');
  const wxMar = M.whenExcluded(P);
  eq(wxMar.total, 338, '기준월 2027-03: 시기 제외 338건');
  eq(wxMar.nodate, 45, '기준월 2027-03: 일정 미정 45건');
  eq(wxMar.past, 292, '기준월 2027-03: 지난 공고 292건');
  eq(wxMar.none, 1, '기준월 2027-03: 공고 없음 1건');
  eq(M.whenNoteText(P), '※ 일정 미정·지난 공고·공고 없음 338건은 ‘전체’에서만 표시됩니다', '기준월 2027-03: 안내 문구 338건');
  M.setNowMonth(M.monthOf(new Date()));
  eq(M.whenExcluded(P).total, 52, '기준월 복원 후 52건');
}

console.log('✅ matcher tests passed:', passed, 'assertions');
