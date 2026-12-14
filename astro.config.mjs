// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// UNXLab.org — 박상혁 연구실 (Sang Hyeok Park Lab)
// 정적 사이트(Astro) → Cloudflare Pages 배포. 자세한 배포 절차는 README.md 참고.
export default defineConfig({
  site: 'https://unxlab.org',
  output: 'static',

  integrations: [
    mdx(),
    sitemap({
      // 준비 중 페이지·404는 검색엔진 색인 대상에서 제외
      filter: (page) => !page.includes('/404') && !page.includes('/research') && !page.includes('/lab'),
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
  },

  markdown: {
    shikiConfig: { theme: 'github-light', wrap: true },
  },

  build: {
    format: 'directory',
  },
});
