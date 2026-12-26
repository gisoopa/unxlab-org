#!/usr/bin/env node
/* 2027 정부사업 10초 매칭기 — 0건 함정 전수 스캔
 * 실행: node scripts/scan-match-2027-coverage.cjs
 *
 * 모든 (stage × single type) 조합과 (stage × source) 조합(전체·창업지원·산업부 R&D·중기부 R&D)을
 * 실제 matcher.js로 계산해 0건이 나오는 조합을 목록화하고,
 * 원천 구조상 정상적인 0건(EXPECTED_ZERO)과 비정상 0건(UNEXPECTED)을 구분한다.
 * 비정상 0건이 하나라도 있으면 exit 1.
 */
'use strict';
const fs = require('fs');
const path = require('path');

const __mod = { exports: {} };
new Function('module', 'exports', fs.readFileSync(path.join(__dirname, '../public/ko/match-2027/matcher.js'), 'utf8'))(__mod, __mod.exports);
const M = __mod.exports;
const data = JSON.parse(fs.readFileSync(path.join(__dirname, '../public/ko/match-2027/data.json'), 'utf8'));
const P = data.programs;

const SOURCES = ['all', 'startup', 'motir', 'mss'];
const SRC_KO = { all: '전체', startup: '창업지원', motir: '산업부 R&D', mss: '중기부 R&D' };
const STAGE_KO = { pre: '예비창업자', early: '초기 창업', growth: '도약·성장', retry: '재창업', lab: '대학·연구기관' };
const TYPE_KO = { biz: '사업화', rnd: 'R&D', space: '공간·보육', global: '글로벌', ment: '멘토링·교육', fin: '융자·보증' };

/* 원천 데이터 구조상 정상적으로 0건인 조합과 사유 */
const EXPECTED_ZERO = {
  'stage:pre|type:rnd': '예비창업자 단계 × R&D: R&D 122건은 모두 사업자(중소기업·대학·연구기관 등) 대상, 예비창업자 신청 대상 R&D 없음(창업지원 R&D 2건은 예비 포함)',
  'stage:retry|type:space': '재창업 11건 중 공간·보육 유형 없음(재창업은 사업화·글로벌·멘토링·융자)',
  'stage:retry|type:rnd': '재창업 11건 중 R&D 유형 없음 — 재창업 전용 R&D 사업 없음(실험실창업탐색지원 c002는 2026-12-26 검수표에서 재창업 태그 제거: 원문은 대학원생·연구원 예비창업팀)',
  'stage:pre|source:motir': '예비창업자 × 산업부 R&D: R&D는 사업자 대상, 예비창업자 신청 불가',
  'stage:pre|source:mss': '예비창업자 × 중기부 R&D: R&D는 사업자(「중소기업기본법」 제2조 중소기업) 대상, 예비창업자 신청 불가',
  'stage:retry|source:motir': '재창업 × 산업부 R&D: 재창업 전용 R&D 없음',
  'stage:retry|source:mss': '재창업 × 중기부 R&D: 재창업 전용 R&D 없음',
};

function count(state) {
  return M.filterPrograms(P, Object.assign(M.defaultState(), state)).length;
}

const zeros = [];
const unexpected = [];

function note(key, label, n) {
  if (n === 0) {
    const reason = EXPECTED_ZERO[key] || null;
    zeros.push({ key, label, expected: !!reason, reason });
    if (!reason) unexpected.push(key);
  }
}

console.log('=== 2027 매칭기 0건 전수 스캔 ===');
console.log('데이터:', data.meta.counts);

console.log('\n[1] (stage × source) — 행: 단계, 열: 출처 탭');
console.log('  ' + ['stage', ...SOURCES.map(s => SRC_KO[s])].map(x => x.padEnd(10)).join(' '));
for (const st of M.STAGES) {
  const cells = SOURCES.map(src => count({ stage: [st], source: src }));
  console.log('  ' + [STAGE_KO[st], ...cells].map(x => String(x).padEnd(10)).join(' '));
  SOURCES.slice(1).forEach((src, i) => note(`stage:${st}|source:${src}`, `${STAGE_KO[st]} × ${SRC_KO[src]}`, cells[i + 1]));
}

console.log('\n[2] (stage × single type) — 행: 단계, 열: 지원 성격(단일)');
console.log('  ' + ['stage', ...M.TYPES.map(t => TYPE_KO[t])].map(x => x.padEnd(10)).join(' '));
for (const st of M.STAGES) {
  const cells = M.TYPES.map(ty => count({ stage: [st], types: [ty] }));
  console.log('  ' + [STAGE_KO[st], ...cells].map(x => String(x).padEnd(10)).join(' '));
  M.TYPES.forEach((ty, i) => note(`stage:${st}|type:${ty}`, `${STAGE_KO[st]} × ${TYPE_KO[ty]}`, cells[i]));
}

console.log('\n[3] (type × source) — 참고: R&D 탭은 모두 rnd 유형(교차 유형은 원천 구조상 0)');
console.log('  ' + ['type', ...SOURCES.map(s => SRC_KO[s])].map(x => x.padEnd(10)).join(' '));
for (const ty of M.TYPES) {
  const cells = SOURCES.map(src => count({ types: [ty], source: src }));
  console.log('  ' + [TYPE_KO[ty], ...cells].map(x => String(x).padEnd(10)).join(' '));
}

/* 상혁 님 조건 */
const user = M.parseQuery('?stage=early&types=biz,rnd&region=nation,yeongnam&source=motir');
const uc = M.sourceCounts(P, user);
console.log('\n[4] 상혁 님 재현 조건 — 초기 창업 + 사업화·R&D + 전국·영남 + 산업부 R&D 탭');
console.log('   탭별:', JSON.stringify(uc), '→ 현재 보기:', M.filterPrograms(P, user).length, '건');

/* 결과 */
console.log('\n=== 0건 조합 요약 ===');
const expected = zeros.filter(z => z.expected);
console.log(`총 ${zeros.length}개 · 정상(원천 구조상) ${expected.length}개 · 비정상 ${unexpected.length}개`);
for (const z of zeros) {
  console.log(`  - ${z.key}: ${z.expected ? '정상 — ' + z.reason : '⚠ 비정상'}`);
}
if (unexpected.length) {
  console.log('\n❌ 비정상 0건 조합이 남아 있습니다:', unexpected.join(', '));
  process.exit(1);
}
console.log('\n✅ 비정상 0건 조합 없음');
