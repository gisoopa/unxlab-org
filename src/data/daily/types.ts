/**
 * 데일리 웹신문 데이터 형식
 *
 * 호 하나 = 파일 하나(`src/data/daily/YYYY-MM-DD.ts`). 새 호를 낼 때는
 * 이 형식에 맞춘 파일을 같은 폴더에 추가하기만 하면 목록·최신호·아카이브가
 * 자동으로 따라옵니다(등록 파일에서 자동 수집).
 *
 * 원칙: `facts`에는 출처와 연도를 붙인 확인된 사실만, `views`에는 해석·관점만
 * 적습니다. 확인되지 않은 수치는 넣지 않습니다.
 */

export type Lang = 'ko' | 'en';

/** 오늘의 숫자 한 칸 */
export interface DailyFigure {
  /** 화면에 크게 보이는 값 (예: '30.1%') */
  value: string;
  /** 값이 무엇을 뜻하는지 한 줄 */
  label: string;
  /** 기준·출처·한계 (예: '산업통상부, 2026-08-04 · 42개 사업장 평균') */
  note: string;
}

/** 확인된 사실 한 줄 — 출처를 반드시 함께 적습니다. */
export interface DailyFact {
  text: string;
  source: string;
}

/** 한 사례: 확인된 사실과 해석·관점을 나눠 담습니다. */
export interface DailyCase {
  kicker: string;
  title: string;
  meta: string;
  facts: DailyFact[];
  views: string[];
  line?: string;
}

/** 1~4부 공통 형식 */
export interface DailySection {
  /** '1부' */
  no: string;
  title: string;
  /** 부제 한 줄 */
  strap: string;
  lead: string;
  /** 도입 문단 */
  body?: string[];
  cases?: DailyCase[];
  /** 사례 없이 정리하는 항목 */
  points?: { title: string; body: string }[];
  closing?: string;
}

export interface DailyEdition {
  /** '창간호' / 'Launch issue' */
  label: string;
  headline: string;
  deck: string;
  /** 오늘의 요약 4줄 */
  summary: string[];
  /** 오늘의 숫자 4개 */
  figures: DailyFigure[];
  sections: DailySection[];
  insight: {
    line: string;
    body: string[];
    links: { label: string; href: string; note: string }[];
  };
  /** 편집자 노트 — 신뢰 장치 */
  note: { title: string; body: string[] };
  sources: { group: string; items: { label: string; href?: string }[] }[];
}

export interface DailyIssue {
  /** 'YYYY-MM-DD' — 주소가 됩니다. */
  date: string;
  /** 호 번호 (1 = 창간호) */
  no: number;
  /** 발행 시각 (ISO) */
  publishedAt: string;
  ko: DailyEdition;
  en: DailyEdition;
}
