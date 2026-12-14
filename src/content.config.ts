import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const lang = z.enum(['ko', 'en']);

/** 학과·대학원: 파일 경로가 곧 주소가 됩니다. 예) ko/industry-management.md → /ko/academics/industry-management/ */
const academics = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/academics' }),
  schema: z.object({
    lang,
    order: z.number().default(99),
    role: z.enum(['primary', 'affiliate']),
    title: z.string(),
    titleEn: z.string().optional(),
    subtitle: z.string(),
    program: z.string(),
    location: z.string(),
    contact: z.string().optional(),
    officialUrl: z.string(),
    summary: z.string(),
    highlights: z.array(z.string()).default([]),
    focus: z.array(z.string()).default([]),
  }),
});

/** 과목: ko/2026-fall-consulting-research.md → /ko/teaching/2026-fall-consulting-research/ */
const courses = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/courses' }),
  schema: z.object({
    lang,
    title: z.string(),
    /** 수업 시간·강의실 또는 과목 코드 */
    code: z.string(),
    semester: z.string(),
    status: z.string(),
    instructor: z.string().default('박상혁'),
    summary: z.string(),
    isSample: z.boolean().default(false),
    lmsNote: z.string().optional(),
    assessment: z
      .array(z.object({ label: z.string(), weight: z.string() }))
      .default([]),
  }),
});

/** 주차별 강의안: ko/{과목폴더}/week-01.md → /ko/teaching/{과목}/week-01/ */
const lessons = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/lessons' }),
  schema: z.object({
    lang,
    course: z.string(),
    week: z.number().int().min(1).max(16),
    title: z.string(),
    summary: z.string(),
    objectives: z.array(z.string()).default([]),
    materials: z
      .array(
        z.object({
          label: z.string(),
          href: z.string().optional(),
          note: z.string().optional(),
        }),
      )
      .default([]),
    activities: z.array(z.string()).default([]),
    submission: z.string().optional(),
    reading: z.array(z.string()).default([]),
    nextWeek: z.string().optional(),
  }),
});

export const collections = { academics, courses, lessons };
