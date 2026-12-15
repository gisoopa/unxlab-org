/**
 * 주간 웹신문 데이터 형식
 *
 * 호 하나 = 파일 하나(`src/data/weekly/YYYY-MM-DD.ts`). 새 호를 낼 때는
 * 이 형식에 맞춘 파일을 같은 폴더에 추가하기만 하면 목록·최신호·아카이브가
 * 자동으로 따라옵니다(등록 파일에서 자동 수집).
 *
 * 발행일은 수요일입니다. 파일 이름(YYYY-MM-DD)이 주소가 됩니다.
 *
 * 원칙: `facts`에는 출처와 연도를 붙인 확인된 사실만, `views`에는 해석·관점만
 * 적습니다. 확인되지 않은 수치는 넣지 않습니다. 고객 컨설팅·멘토링 사례는
 * 비밀유지 대상이므로 고객사명·과업·계약·장부 수치를 싣지 않습니다.
 */

export type Lang = 'ko' | 'en';

/** 이번 주의 숫자 한 칸 */
export interface WeeklyFigure {
  /** 화면에 크게 보이는 값 (예: '30.1%') */
  value: string;
  /** 값이 무엇을 뜻하는지 한 줄 */
  label: string;
  /** 기준·출처·한계 (예: '산업통상부, 2026-08-04 · 42개 사업장 평균') */
  note: string;
}

/** 확인된 사실 한 줄 — 출처를 반드시 함께 적습니다. */
export interface WeeklyFact {
  text: string;
  source: string;
}

/** 한 사례: 확인된 사실과 해석·관점을 나눠 담습니다. */
export interface WeeklyCase {
  kicker: string;
  title: string;
  meta: string;
  facts: WeeklyFact[];
  views: string[];
  line?: string;
}

/** 1~4부 공통 형식 */
export interface WeeklySection {
  /** '1부' */
  no: string;
  title: string;
  /** 부제 한 줄 */
  strap: string;
  lead: string;
  /** 도입 문단 */
  body?: string[];
  cases?: WeeklyCase[];
  /** 사례 없이 정리하는 항목 */
  points?: { title: string; body: string }[];
  closing?: string;
}

export interface WeeklyEdition {
  /** '주간 창간호 · 제1호' / 'Weekly launch issue · No. 1' */
  label: string;
  headline: string;
  deck: string;
  /** 이번 주 요약 4줄 */
  summary: string[];
  /** 이번 주 숫자 4개 */
  figures: WeeklyFigure[];
  sections: WeeklySection[];
  insight: {
    line: string;
    body: string[];
    links: { label: string; href: string; note: string }[];
  };
  /** 편집자 노트 — 신뢰 장치 */
  note: { title: string; body: string[] };
  sources: { group: string; items: { label: string; href?: string }[] }[];
}

export interface WeeklyIssue {
  /** 'YYYY-MM-DD' — 주소가 됩니다. 수요일 발행. */
  date: string;
  /** 호 번호 (1 = 창간호) */
  no: number;
  /** 발행 시각 (ISO) */
  publishedAt: string;
  ko: WeeklyEdition;
  en: WeeklyEdition;
}
