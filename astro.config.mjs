// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// UnXLab.org — 박상혁 연구실 (Sang Hyeok Park Lab)
// 정적 사이트(Astro) → Cloudflare Pages 배포. 자세한 배포 절차는 README.md 참고.
export default defineConfig({
  site: 'https://unxlab.org',
  output: 'static',

  integrations: [
    mdx(),
    sitemap({
      // public/에 둔 독립 페이지는 자동으로 잡히지 않아 직접 넣음
      customPages: ['https://unxlab.org/ko/local/', 'https://unxlab.org/ko/rnd-map-2027/', 'https://unxlab.org/ko/startup-map-2027/', 'https://unxlab.org/ko/match-2027/'],
      // 준비 중 페이지·404·옛 주소 리다이렉트는 검색엔진 색인 대상에서 제외
      filter: (page) =>
        !page.includes('/404') && !page.includes('/lab') && !/\/[a-z]{2}\/daily(\/|$)/.test(new URL(page).pathname),
      i18n: {
        defaultLocale: 'ko',
        locales: { ko: 'ko-KR', en: 'en-US' },
      },
    }),
  ],

  // 다국어: /ko/... , /en/... (기본 로케일도 접두어 사용)
  i18n: {
    defaultLocale: 'ko',
    locales: ['ko', 'en'],
    routing: {
      prefixDefaultLocale: true,
      redirectToDefaultLocale: false,
      fallbackType: 'redirect',
    },
  },

  // 루트(/)는 한국어 첫 화면으로 보냅니다.
  redirects: {
    '/': '/ko/',
    '/academics': '/ko/academics/',
    '/teaching': '/ko/teaching/',
    // 2026-2 실제 과목으로 교체하며 과목 주소(slug)를 바꿈 — 예전 주소로 들어오는 링크를 살림
    '/ko/teaching/2026-spring-sample': '/ko/teaching/2026-fall-consulting-research',
    '/en/teaching/2026-spring-sample': '/en/teaching/2026-fall-consulting-research',
  },

  markdown: {
    shikiConfig: { theme: 'github-light', wrap: true },
  },

  build: {
    format: 'directory',
  },
});
