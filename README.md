# UnXLab.org — UnXLab · 박상혁 교수 연구실 (경상국립대학교 창업대학원 / 산업경영학과)

**UnXLab · 박상혁 교수 연구실**은 경상국립대학교 창업대학원(창업학과)과 산업경영학과에서 기업가정신·AI 전환(AX)·디자인씽킹·지역혁신을 연구하고 가르치는 **연구·교육·철학·지역혁신 생태계 허브**입니다. 공개 홈페이지: **https://unxlab.org** (한국어 `/ko/` · English `/en/`)

**UnXLab · Sanghyeok Park Lab** is the research, teaching and philosophy platform of Prof. Sanghyeok Park at Gyeongsang National University, Korea (Graduate School of Entrepreneurship · Dept. of Industrial Management) — entrepreneurship, AI transformation (AX), design thinking and regional innovation.

`unxlab.org`는 학술·교육 허브이고, 영리 기술창업·AX 사업화는 별도 법인 **주식회사 언엑스랩**(`unxlab.kr` · `unxlab.co.kr`)이 맡습니다. 이 사이트의 첫 화면과 모든 페이지 하단에 이 관계가 표기되어 있습니다.

- 기술 스택: **Astro 5 + Markdown/MDX(Content Collections) + 내장 i18n + Cloudflare Pages**
- 언어: 한국어 `/ko/…` · 영어 `/en/…` (루트 `/`는 `/ko/`로 이동)
- 디자인: Pretendard 기반, 딥 네이비 + 웜 페이퍼 + 틸·앰버 포인트, 모바일 우선 반응형

## 핵심 공개 페이지

| 페이지 | 내용 | 주소 |
| --- | --- | --- |
| 홈페이지 (한국어) | 연구실 첫 화면 — 창업대학원 입학 안내, 기업가정신·AX 연구, 주간 웹신문 | https://unxlab.org/ko/ |
| Home (English) | The same lab hub in English | https://unxlab.org/en/ |
| 2027 정부 R&D 기회지도 | 산업통상부·중소벤처기업부 R&D 통합공고 122개 세부사업 — 기회지도 8장, 일정·예산·한도 검색 | https://unxlab.org/ko/rnd-map-2027/ |
| 2027 창업지원 기회지도 | 중소벤처기업부·지방정부 창업지원 통합공고 521개 사업 — 기회지도 8장, 통합 검색 | https://unxlab.org/ko/startup-map-2027/ |
| 2027 정부사업 10초 매칭기 | 창업지원 522 + 산업부·중기부 R&D 122 = 644건 — 4단계 원탭 필터로 내 조건 TOP 5, 조건 URL 공유 (`public/ko/match-2027/`, 데이터 재생성: `python3 scripts/build-match-2027-data.py`) | https://unxlab.org/ko/match-2027/ |
| 경상국립대 창업대학원 2027 추가모집 | 창업학과 석사과정 추가모집 안내 — 원서접수 2027. 1. 4.(월)~1. 8.(금) (KST) | https://unxlab.org/ko/academics/entrepreneurship/ · [EN](https://unxlab.org/en/academics/entrepreneurship/) |
| 주간 웹신문 | 매주 수요일 발행 — AI·AX, 지역창업, 논문 그래픽뷰, 인사이트 4부 | https://unxlab.org/ko/weekly/ · [EN](https://unxlab.org/en/weekly/) |
| 로컬탐방기 | 진주·경남, 호주(시드니·멜버른), 네팔 포카라, 중국 충칭에서 만난 사람과 장소 기록 20편 | https://unxlab.org/ko/local/ |
| DINO Engineering | 발견력·혁신력·연결력·최적화력·현장력 — 박상혁 교수의 현장 문제해결 방법론 | https://unxlab.org/ko/dino/ |
| 연구·프로젝트 | 논문·인용 지표, 대표 논문, 지역혁신 연구 프로젝트 | https://unxlab.org/ko/research/ · [EN](https://unxlab.org/en/research/) |
| 교수 소개 | 박상혁 교수 프로필 | https://unxlab.org/ko/professor/ · [EN](https://unxlab.org/en/professor/) |

---

> 아래는 이 저장소(사이트 소스)의 개발·운영 안내입니다.

## 1. 빠른 시작

```bash
# Node.js 20 이상 (권장 22, .nvmrc 참고)
npm install
npm run dev      # http://localhost:4321 — 수정하면 바로 반영
npm run build    # 정적 사이트 생성 → dist/
npm run preview  # 빌드 결과를 로컬에서 확인
```

`npm run check`(TypeScript 검사)는 `@astrojs/check`를 설치한 경우에만 동작합니다.

---

## 2. 폴더 구조

```
unxlab-org/
├── astro.config.mjs          # 사이트 주소·다국어·리다이렉트·사이트맵
├── package.json
├── tsconfig.json
├── .nvmrc / .gitignore
├── public/                   # 그대로 복사되는 정적 파일
│   ├── favicon.svg
│   ├── robots.txt            # 검색엔진·AI 봇 허용 규칙
│   ├── llms.txt / llms-full.txt   # AI 검색용 사이트 요약(요약본·상세본)
│   └── images/og-unxlab.png  # 기본 공유 이미지(1200×630)
├── scripts/make-og-image.py  # 공유 이미지를 다시 만들 때만 사용
└── src/
    ├── data/site.ts          # 이름·소속·연락처·외부 링크 (한 곳에서 관리)
    ├── data/weekly/          # 주간 웹신문 호 데이터(YYYY-MM-DD.ts) · types.ts · index.ts
    ├── i18n/ui.ts            # 화면에 나오는 모든 문구 (ko/en)
    ├── styles/global.css     # 디자인 시스템 (색·타이포·레이아웃)
    ├── layouts/BaseLayout.astro
    ├── components/
    │   ├── SiteHeader.astro / SiteFooter.astro
    │   ├── EcosystemMap.astro   # .org ↔ .kr 관계도
    │   ├── WeeklyEdition.astro   # 주간 웹신문 지면
    │   └── PageHead.astro
    ├── lib/content.ts        # 콘텐츠 조회·경로 생성 도우미
    ├── content.config.ts     # 컬렉션 스키마(검증 규칙)
    ├── content/
    │   ├── academics/{ko,en}/*.md     # 학과·대학원
    │   ├── courses/{ko,en}/*.md       # 과목
    │   └── lessons/{ko,en}/{과목}/week-01.md …  # 주차별 강의안
    └── pages/
        ├── 404.astro
        └── [lang]/            # lang = ko | en
            ├── index.astro
            ├── academics/index.astro · [slug].astro
            ├── teaching/index.astro · [course].astro · [course]/[week].astro
            ├── weekly/index.astro · [date].astro   # 주간 웹신문 (매주 수요일)
            ├── daily/index.astro · [date].astro    # 옛 데일리 주소 → /weekly/ 로 넘김
            ├── research.astro · blog.astro · lab.astro
```

---

## 3. 콘텐츠 추가·수정 (개발자 없이)

### 3-1. 다음 주 강의안 추가 — 가장 자주 하는 일

1. 옵시디언에서 강의안 노트를 작성합니다.
2. 아래 경로에 `.md` 파일로 저장합니다. **파일 이름이 곧 주소**가 됩니다.

   ```
   src/content/lessons/ko/2026-fall-consulting-research/week-04.md
   → https://unxlab.org/ko/teaching/2026-fall-consulting-research/week-04/
   ```

3. 파일 맨 위에 아래 머리말(frontmatter)을 붙입니다. **`week` 숫자만 바꾸면 순서가 자동 정렬**됩니다.

```markdown
---
lang: ko
course: 2026-fall-consulting-research
week: 4
title: 실험 결과 공유와 다음 학기 과제 연결
summary: 한 줄 요약 — 목록과 검색 결과에 표시됩니다.
objectives:
  - 학습목표 1
  - 학습목표 2
materials:
  - label: 4주차 강의안 (PDF)
    note: 대학 LMS 강의자료실에서 내려받기
  - label: 공공데이터포털
    href: https://www.data.go.kr
    note: 공개 데이터
activities:
  - 수업 중 활동 1
submission: LMS 과제함에 제출 (일요일 23:59)
reading:
  - 읽기 자료 (LMS 게시판 링크)
---

## 수업 개요

본문은 평범한 Markdown으로 씁니다. 표·목록·인용 모두 그대로 변환됩니다.
```

4. 영어판이 필요하면 같은 내용을 `src/content/lessons/en/2026-fall-consulting-research/week-04.md`에 `lang: en`으로 저장합니다.
5. `npm run dev`로 확인 → `git push` → Cloudflare Pages가 자동 배포합니다.

> **PDF 파일은 저장소에 넣지 마세요.** 강의안 PDF·논문·도서는 대학 LMS나 도서관 링크로 안내합니다(`materials`의 `href` 또는 `note`).

### 3-2. 새 과목 추가 (다음 학기 실제 과목)

1. `src/content/courses/ko/2027-spring-ax.md` 를 만들고 머리말을 채옵니다.

```markdown
---
lang: ko
title: AI 서비스 설계와 업무자동화
code: UNX-201
semester: 2027학년도 1학기
status: 개설 예정
instructor: 박상혁
summary: 한 줄 소개
isSample: false
assessment:
  - label: 수업 참여
    weight: "20%"
  - label: 주차 과제
    weight: "30%"
  - label: 최종 프로젝트
    weight: "50%"
---
```

2. `src/content/lessons/ko/2027-spring-ax/week-01.md` … 를 추가합니다.
3. 과목 페이지는 `/ko/teaching/2027-spring-ax/` 로 자동 생성됩니다.

> 현재 `coursesFor()`는 언어별 **첫 번째 과목**을 대표 과목으로 사용합니다. 한 학기에 과목이 여러 개라면 `src/lib/content.ts`의 `coursesFor` 정렬 기준을 학기·과목 코드로 조정하면 됩니다.

### 3-3. 학과·대학원 소개 수정

`src/content/academics/ko/*.md` 의 본문을 고치거나 머리말 값을 바꿉니다.

| 필드 | 설명 |
| --- | --- |
| `order` | 목록 순서 (1 = 주 소속) |
| `role` | `primary`(주 소속) 또는 `affiliate`(겸무) — 배지 색이 달라집니다 |
| `officialUrl` | 학과 공식 홈페이지 |
| `focus`, `highlights` | 카드·상세 옆 패널의 목록 |

### 3-4. 이름·연락처·링크 바꾸기

- 소속·연락처·외부 링크: `src/data/site.ts`
- 화면 문구(버튼·안내문): `src/i18n/ui.ts` (ko/en 두 벌)
- 색·여백·타이포: `src/styles/global.css` 상단 `:root` 변수

### 3-5. 주간 웹신문 새 호 내기 (매주 수요일)

1. `src/data/weekly/2026-12-23.ts` 처럼 발행일(수요일) 이름으로 파일을 만듭니다. `2026-12-16.ts`를 복사해 내용만 바꾸는 것이 가장 빠릅니다.
2. 고정 4부 구조를 지킵니다. ① AI·AX & 개인지식관리(+ 지원사업·R&D 레이더) ② 지역창업 & 『AI 창업 퍼실리테이터』 ③ 논문 그래픽뷰 — C 단위로 읽기 ④ 이번 주의 인사이트·수업/사업 연결점.
3. `npm run build`로 확인하고 커밋·푸시하면 Cloudflare Pages가 자동 배포합니다.

목록·아카이브·이전/다음 호·옛 `/daily/` 리다이렉트는 자동으로 따라옵니다. 더 자세한 규칙은 `src/data/weekly/README.md`에 있습니다.

> **발행 원칙 — 2부의 근거는 두 곳뿐입니다.** 상혁 님이 직접 쓰고 네이버 블로그에 공개한 글 원문, 그리고 이명관 박사와 함께 쓴 『AI 창업 퍼실리테이터』(커뮤니케이션북스, 2026)와 그 근거 논문입니다. 고객 컨설팅·멘토링 사례는 비밀유지 대상이므로 고객사명·과업·계약·장부 수치를 싣지 않습니다.

---

## 4. 발행 원칙 (반드시 지킬 것)

- 논문·도서 **PDF 직접 배포 금지** → 도서관·LMS 링크로 안내
- 과제 제출, 성적, 출결, 공지 → **대학 LMS에서만**
- 수강생 이름·학번·연락처 등 **개인정보 게시 금지** (예시·익명 처리)
- 외부 공개가 어려운 기업 자료·계약 정보 → 공개 페이지에 올리지 않음
- 공개 승인된 Markdown만 이 저장소에 커밋 (옵시디언·드롭박스 원본과 분리)

---

## 5. Cloudflare Pages 배포

### 5-1. Git 연동(권장, 1회 설정 후 자동 배포)

1. GitHub에 저장소를 만들고 이 폴더를 올립니다.

   ```bash
   git init && git add . && git commit -m "UnXLab.org 1차 골격"
   git branch -M main
   git remote add origin git@github.com:<계정>/unxlab-org.git
   git push -u origin main
   ```

2. Cloudflare 대시보드 → **Workers & Pages → Create → Pages → Connect to Git** → 저장소 선택
3. 빌드 설정
   - Framework preset: **Astro**
   - Build command: `npm run build`
   - Build output directory: `dist`
   - 환경 변수: `NODE_VERSION = 22`
4. 배포가 끝나면 `https://<project>.pages.dev` 에서 확인합니다.
5. **Custom domains** → `unxlab.org` 추가 → Cloudflare가 안내하는 DNS 레코드(또는 네임서버 이전)를 적용합니다.
   `www.unxlab.org`도 함께 추가하면 자동으로 대표 주소로 리다이렉트됩니다.
6. 이후 `main` 브랜치에 push할 때마다 자동으로 다시 배포됩니다.

### 5-2. 명령줄로 바로 올리기(임시 확인용)

```bash
npm run build
npx wrangler pages deploy dist --project-name unxlab-org
```

### 5-3. 배포 후 확인

- `/` → `/ko/` 로 이동하는지
- `/ko/`, `/en/`, `/ko/teaching/2026-fall-consulting-research/week-01/` 가 열리는지
- 휴대폰에서 상단 메뉴(☰)와 언어 전환(KO/EN)이 동작하는지
- `https://unxlab.org/sitemap-index.xml` 이 생성되는지

---

## 6. 2차 확장 예정

| 섹션 | 상태 | 할 일 |
| --- | --- | --- |
| Research & Projects | 한·영 공개 | 필요시 논문·프로젝트별 `research` 컬렉션 추가 |
| Blog | 한·영 공개 (대표글 1편 + 네이버 원문 연결) | Markdown 컬렉션으로 글 추가 |
| Lab (`labs.unxlab.org`) | 준비 중 페이지 | Next.js 등 별도 프로젝트로 분리 후 링크 연결 |

`astro.config.mjs`의 `sitemap.filter`와 `public/robots.txt`는 준비 중 페이지를 색인에서 제외하고 있습니다. 공개로 전환할 때 두 곳을 함께 고쳐 주세요.

---

## 7. 문제 해결

| 증상 | 확인 |
| --- | --- |
| 빌드 오류 `InvalidContentEntryDataError` | `.md` 머리말의 필수 필드(`lang`, `title`, `summary` 등) 누락 |
| 주차가 순서대로 안 보임 | `week`가 숫자인지 확인 (문자열 `"4"` 금지) |
| 언어 전환이 404 | 해당 언어의 `.md`가 없음 — ko/en 두 벌을 맞춰 주세요 |
| 스타일이 안 먹음 | `src/styles/global.css` 저장 후 개발 서버 재시작 |
| 한글 폰트가 다르게 보임 | Pretendard CDN 차단 환경이면 시스템 폰트로 자동 대체됩니다 |

---

## 8. 검색·AI 노출 (SEO·GEO)

| 파일 | 역할 | 고칠 때 |
| --- | --- | --- |
| `public/robots.txt` | 검색엔진(Googlebot·bingbot·Yeti·Daumoa)과 생성형 AI 봇(GPTBot·OAI-SearchBot·ChatGPT-User·ClaudeBot·PerplexityBot·Google-Extended·Applebot-Extended·cohere-ai 등)에게 `Allow: /`, 준비 중인 `/ko/lab/`·`/en/lab/`만 `Disallow` | 봇 목록 추가·삭제, Lab 공개 시 `Disallow` 두 줄 제거 |
| `public/llms.txt` | AI가 인물·사이트 지도·모집 일정을 한눈에 인용하는 요약본 | 사이트 구조·모집 일정이 바뀌면 함께 갱신 |
| `public/llms-full.txt` | 같은 내용의 상세본(논문 목록·FAQ·수업 11회차·인용 유의) | 위와 같음 |
| `public/images/og-unxlab.png` | 페이지가 따로 지정하지 않을 때 쓰는 기본 공유 이미지 | `python3 scripts/make-og-image.py` (PIL 필요) |
| `src/layouts/BaseLayout.astro` | `og:image`·`twitter:card=summary_large_image` 기본값, `extraSchemas` prop으로 페이지별 JSON-LD 출력 | — |
| `src/data/gsb2027Faq.ts` | 창업대학원 FAQ 문장(한/영). 화면 본문과 `FAQPage` JSON-LD가 이 파일 하나를 같이 읽음 | 답을 고치면 `gsb2027.ts`의 일정·연락처가 자동 반영됨 |

- 창업대학원 페이지(`/ko|en/academics/entrepreneurship/`)는 `Person` + `EducationalOccupationalProgram` + `FAQPage` 세 가지 구조화 데이터를 함께 냅니다.
- llms.txt에는 **사이트에 있는 검증된 사실만** 적습니다(학비·장학금처럼 확인되지 않은 값은 쓰지 않음). 일정은 `src/data/gsb2027.ts`와 같은 값이어야 합니다.
