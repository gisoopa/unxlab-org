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
  ok(p.wh.every(s => ['soon', 'h1'].includes(s)), 'wh 코드 ' + p.id);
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

/* 3. 단계 단일 필터 */
const stageCounts = { pre: 294, early: 115, growth: 262, retry: 13, lab: 122 };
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
/* 대학·연구기관: R&D 대학·연구기관 85건 포함 */
{
  const s = Object.assign(M.defaultState(), { stage: 'lab' });
  eq(M.filterPrograms(P, s).filter(p => p.src.startsWith('rnd')).length, 85, 'lab R&D 85');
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

/* 7. 공고 시기 */
eq(M.filterPrograms(P, Object.assign(M.defaultState(), { when: 'soon' })).length, 313, 'soon 313');
eq(M.filterPrograms(P, Object.assign(M.defaultState(), { when: 'h1' })).length, 231, 'h1 231');
{
  const soon = M.filterPrograms(P, Object.assign(M.defaultState(), { when: 'soon' }));
  ok(soon.every(p => p.wh.includes('soon')));
  ok(!soon.some(p => p.id === 'motir-03'), '2027-04 공고 motir-03 은 soon 아님');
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
  eq(bad.stage, ''); eq(bad.types.join(','), 'biz'); eq(bad.region, 'all'); eq(bad.tech, 'all'); eq(bad.when, 'all'); eq(bad.source, 'all');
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
  eq(M.fmtNum(35), '35'); eq(M.fmtNum(4221), '4,221'); eq(M.fmtNum(0.53), '0.5'); eq(M.fmtNum(131.4), '131.4');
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
  ok(M.budgetText(p) === '' || /억 원/.test(M.budgetText(p)), '예산 표기 형식 ' + p.id);
  ok(typeof p.text === 'string' && p.text.length > 0, '요약 존재 ' + p.id);
}

console.log('✅ matcher tests passed:', passed, 'assertions');
