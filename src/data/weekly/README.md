# 주간 웹신문 — 새 호 추가하는 방법

이 폴더의 호 파일 하나가 `/ko/weekly/YYYY-MM-DD/` 와 `/en/weekly/YYYY-MM-DD/` 두 페이지가 됩니다.
등록 파일은 자동으로 모이므로(`index.ts`의 `import.meta.glob`), 목록·최신호·이전/다음 호가 함께 갱신됩니다.
**발행일은 매주 수요일**입니다. 이전 `/daily/` 주소는 `/weekly/`로 자동 이동(meta refresh)합니다.

## 1. 파일 만들기

`src/data/weekly/2026-12-23.ts` 처럼 **발행일(수요일)** 이름으로 파일을 만들고, `types.ts`의 `WeeklyIssue` 형식을 채웁니다.
`2026-12-16.ts`를 복사해 내용만 바꾸는 것이 가장 빠릅니다.

```ts
import type { WeeklyIssue } from './types';

export const issue20261223: WeeklyIssue = {
  date: '2026-12-23',
  no: 2,                                  // 호 번호 (1 = 주간 창간호)
  publishedAt: '2026-12-23T05:00:00+09:00',
  ko: { label: '제2호', headline: '…', deck: '…', summary: [/* 4줄 */], figures: [/* 4개 */], sections: [/* 4부 */], insight: {…}, note: {…}, sources: [/* … */] },
  en: { /* 같은 구조의 영문판 */ },
};

export default issue20261223;
```

## 2. 고정 4부 구조

| 부 | 제목 | 담는 것 |
| --- | --- | --- |
| 1부 | AI·AX & 개인지식관리 (+ 지원사업·R&D 레이더) | 제조 AX 실측·확산 격차·표준(MCP)·수업 기록, 그리고 접수 중인 지원사업 카드 |
| 2부 | 지역창업 & 『AI 창업 퍼실리테이터』 | 블로그 공개 글 + 이명관 박사와 함께 쓴 책·공저 논문의 개념과 현장 적용 |
| 3부 | 논문에서 건진 개념 | **공개 지면에는 개념과 논문 근거만 씁니다.** 내부 소스는 드롭박스 `gisoopa vault/Human Vault`의 개념 노트(`30_Resources/Papers/digests/concepts/`의 `C_*.md`, `T_*.md`)이지만, 폴더 구조·`level`·`papers` 수·노트 양식·`C 단위` 같은 내부 용어는 독자에게 싣지 않고, 그 노트가 인용한 논문(저자·연도·제목·쪽수)을 확인해 정의·근거·경계조건·오늘 쓸 자리로 풀어 씁니다. |
| 4부 | 이번 주의 인사이트 · 수업/사업 연결점 | 1~3부를 한 줄로 묶고 다음 학기·다음 사업으로 넘기기 |

## 3. 지켜야 하는 것

- **사실과 해석의 분리**: `facts`에는 출처·연도를 붙인 확인된 사실만, `views`에는 해석·관점만 적습니다.
- **없는 수치는 쓰지 않습니다.** 계산으로 얻은 비율·합계는 문장에 "계산값"이라고 표시합니다.
- 2부는 연구실 주인이 직접 쓰고 공개한 블로그 원문(`blog.naver.com/gisoopa`)과 『AI 창업 퍼실리테이터』(커뮤니케이션북스, 2026)를 근거로 하고, 인터뷰 진술과 확인된 기록을 구분합니다. **고객 컨설팅·멘토링 사례는 비밀유지 대상이므로 고객사명·과업·계약·장부 수치를 싣지 않습니다.**
- 1부의 지원사업 카드는 접수 기간·지원 조건을 공고문 그대로 옮기고, 확인하지 못한 값(예: 지역별 지원비율)은 단정하지 않습니다.
- 3부의 개념은 원문 대조를 거친 것만 씁니다. AI 요약만으로 만든 개념은 경계조건이 빠져 현장에서 사고가 됩니다.
- **공개 지면의 호칭**: 발행인을 3인칭으로 부르지 않습니다(예: "상혁 님이 ~했다", "박상혁 교수가 ~했다" 금지). 본문은 1인칭("제가", "연구실에서") 또는 무인칭 저널 문체로 쓰고, `박상혁`은 출처·서지 표기(`박상혁·이명관(2026)`, `Oh & Park(2026)`)에만 씁니다.
- **내부 지침은 공개하지 않습니다**: 고객 컨설팅·멘토링 비공개 원칙, 노트 체계 설명, "지난 호" 같은 내부 맥락은 웹페이지·`llms.txt`·`llms-full.txt`에 싣지 않습니다(이 문서에만 남깁니다).
- 3부의 소스는 **드롭박스 볼트의 논문 그래프 노트**입니다. `30_Resources/Papers/digests/concepts/`의 `C_*.md`(개념 허브: frontmatter의 `level`·`papers`·근거 상태)와 `30_Resources/T_*.md`(주제 노트, `type: topic-map`)에서 고르고, 인용은 노트가 적어 둔 논문 노트(`Papers/digests/*.md`의 서지정보·쪽수)로 확인합니다. 고객 컨설팅·멘토링 비공개 노트는 소스에서 제외합니다.
- 확인된 사실이 4개 이상이면 `figures`는 그중 가장 중요한 4개만 고릅니다.

## 4. 확인

```bash
export PATH=/workspace/.local/node-v22.11.0-linux-x64/bin:$PATH
NODE_OPTIONS="--import file:///workspace/localhost-shim.mjs" npm run build
```

`dist/ko/weekly/`·`dist/ko/weekly/2026-12-23/` 이 생성됐는지 확인한 뒤 커밋·푸시하면
Cloudflare Pages가 자동 배포합니다.

## 5. 손대지 않아도 되는 것

- 내비게이션·푸터 링크: `/ko/weekly/`·`/en/weekly/` 로 고정 (`SiteHeader.astro`, `SiteFooter.astro`)
- 목록·아카이브, 최신호 표시, 이전/다음 호: `src/data/weekly/index.ts`가 자동 계산
- 옛 주소 리다이렉트: `src/pages/[lang]/daily/index.astro`·`[date].astro`가 발행된 호 날짜만큼 자동 생성
- `public/llms.txt`·`llms-full.txt`: 호가 늘면 "최근 호" 문구만 갱신하면 됩니다.
