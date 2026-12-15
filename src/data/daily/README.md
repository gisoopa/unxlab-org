# 데일리 웹신문 — 새 호 추가하는 방법

이 폴더의 호 파일 하나가 `/ko/daily/YYYY-MM-DD/` 와 `/en/daily/YYYY-MM-DD/` 두 페이지가 됩니다.
등록 파일은 자동으로 모이므로(`index.ts`의 `import.meta.glob`), 목록·최신호·이전/다음 호가 함께 갱신됩니다.

## 1. 파일 만들기

`src/data/daily/2026-12-17.ts` 처럼 **날짜 이름**으로 파일을 만들고, `types.ts`의 `DailyIssue` 형식을 채웁니다.
`2026-12-16.ts`를 복사해 내용만 바꾸는 것이 가장 빠릅니다.

```ts
import type { DailyIssue } from './types';

export const issue20261217: DailyIssue = {
  date: '2026-12-17',
  no: 2,                                  // 호 번호 (1 = 창간호)
  publishedAt: '2026-12-17T05:00:00+09:00',
  ko: { label: '제2호', headline: '…', deck: '…', summary: [/* 4줄 */], figures: [/* 4개 */], sections: [/* 4부 */], insight: {…}, note: {…}, sources: [/* … */] },
  en: { /* 같은 구조의 영문판 */ },
};

export default issue20261217;
```

## 2. 지켜야 하는 것

- **사실과 해석의 분리**: `facts`에는 출처·연도를 붙인 확인된 사실만, `views`에는 해석·관점만 적습니다.
- **없는 수치는 쓰지 않습니다.** 계산으로 얻은 비율·합계는 문장에 "계산값"이라고 표시합니다.
- 2부(지역창업)는 상혁 님이 직접 쓰고 공개한 블로그 원문(`blog.naver.com/gisoopa`)을 근거로 하고, 인터뷰 진술과 확인된 기록을 구분합니다. **고객 컨설팅·멘토링 사례는 비밀유지 대상이므로 고객사명·과업·계약·장부 수치를 싣지 않습니다.**
- 3부(지원사업)는 접수 기간·지원 조건을 공고문 그대로 옮기고, 확인하지 못한 값(예: 지역별 지원비율)은 단정하지 않습니다.
- 확인된 사실이 4개 이상이면 `figures`는 그중 가장 중요한 4개만 고릅니다.

## 3. 확인

```bash
export PATH=/workspace/.local/node-v22.11.0-linux-x64/bin:$PATH
NODE_OPTIONS="--import file:///workspace/localhost-shim.mjs" npm run build
```

`http://localhost` 기준 `/ko/daily/`·`/ko/daily/2026-12-17/` 이 생성됐는지 `dist`에서 확인한 뒤 커밋·푸시하면
Cloudflare Pages가 자동 배포합니다.

## 4. 손대지 않아도 되는 것

- 내비게이션·푸터 링크: `/ko/daily/`·`/en/daily/` 로 고정 (`SiteHeader.astro`, `SiteFooter.astro`)
- 목록·아카이브, 최신호 표시, 이전/다음 호: `src/data/daily/index.ts`가 자동 계산
- `public/llms.txt`·`llms-full.txt`: 호가 늘면 "최근 호" 문구만 갱신하면 됩니다.
