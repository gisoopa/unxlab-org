import type { DailyIssue, Lang } from './types';

/**
 * 발행된 호 목록 — `src/data/daily/YYYY-MM-DD.ts` 파일을 자동으로 모읍니다.
 * 새 호를 낼 때는 파일 하나만 추가하면 목록·최신호·아카이브가 함께 갱신됩니다.
 */
const modules = import.meta.glob<{ default: DailyIssue }>('./20*.ts', { eager: true });

export type { DailyIssue, DailyEdition, DailySection, DailyCase, DailyFigure, DailyFact } from './types';

export const issues: DailyIssue[] = Object.values(modules)
  .map((mod) => mod.default)
  .filter((issue): issue is DailyIssue => Boolean(issue?.date))
  .sort((a, b) => b.date.localeCompare(a.date));

export const latestIssue: DailyIssue | undefined = issues[0];

export const issueByDate = (date: string): DailyIssue | undefined =>
  issues.find((issue) => issue.date === date);

/** 목록에서 바로 앞(더 최근)·뒤(더 오래된) 호 */
export function neighbours(date: string): { newer?: DailyIssue; older?: DailyIssue } {
  const index = issues.findIndex((issue) => issue.date === date);
  if (index === -1) return {};
  return { newer: issues[index - 1], older: issues[index + 1] };
}

const weekdayKo = ['일', '월', '화', '수', '목', '금', '토'];

/** '2026-12-16' → '2026년 12월 16일 (수)' / 'Wednesday, 16 December 2026' */
export function formatIssueDate(date: string, lang: Lang): string {
  const [y, m, d] = date.split('-').map(Number);
  if (!y || !m || !d) return date;
  if (lang === 'ko') {
    const weekday = weekdayKo[new Date(Date.UTC(y, m - 1, d)).getUTCDay()];
    return `${y}년 ${m}월 ${d}일 (${weekday})`;
  }
  return new Intl.DateTimeFormat('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(Date.UTC(y, m - 1, d)));
}

/** '2026-12-16' → '12.16' (아카이브 목록용) */
export const shortDate = (date: string) => date.slice(5).replace('-', '.');

export const dailyHref = (lang: Lang, date?: string) =>
  date ? `/${lang}/daily/${date}/` : `/${lang}/daily/`;
