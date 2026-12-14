import { getCollection } from 'astro:content';
import type { Lang } from '../data/site';

/** "ko/industry-management" → "industry-management" */
export const slugOf = (id: string) => id.split('/').pop() ?? id;

export const academicHref = (lang: Lang, id: string) => `/${lang}/academics/${slugOf(id)}/`;
export const courseHref = (lang: Lang, id: string) => `/${lang}/teaching/${slugOf(id)}/`;
export const lessonHref = (lang: Lang, courseId: string, lessonId: string) =>
  `/${lang}/teaching/${slugOf(courseId)}/${slugOf(lessonId)}/`;

/** 두 언어의 정적 경로를 만듭니다. */
export const langPaths = () =>
  (['ko', 'en'] as const).map((lang) => ({ params: { lang }, props: { lang } }));

export async function academicsFor(lang: Lang) {
  const entries = await getCollection('academics', (entry) => entry.data.lang === lang);
  return entries.sort((a, b) => a.data.order - b.data.order);
}

export async function coursesFor(lang: Lang) {
  const entries = await getCollection('courses', (entry) => entry.data.lang === lang);
  return entries.sort((a, b) => a.data.semester.localeCompare(b.data.semester));
}

export async function lessonsFor(lang: Lang, courseSlug: string) {
  const entries = await getCollection(
    'lessons',
    (entry) => entry.data.lang === lang && entry.data.course === courseSlug,
  );
  return entries.sort((a, b) => a.data.week - b.data.week);
}
