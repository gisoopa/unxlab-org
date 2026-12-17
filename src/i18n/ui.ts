import type { Lang } from '../data/site';

export const languages: Record<Lang, string> = {
  ko: '한국어',
  en: 'English',
};

export const defaultLang: Lang = 'ko';

/** 로케일이 붙은 내부 경로를 만듭니다. path 는 '/academics/' 처럼 슬래시로 시작·끝나도 됩니다. */
export function localePath(lang: Lang, path = '/'): string {
  const clean = path.replace(/^\/+|\/+$/g, '');
  return clean ? `/${lang}/${clean}/` : `/${lang}/`;
}

/** 현재 경로에서 다른 언어의 같은 페이지 경로를 계산합니다. 로케일 접두어가 없는 페이지(404 등)는 그 언어 첫 화면으로 보냅니다. */
export function alternatePath(pathname: string, lang: Lang): string {
  const other: Lang = lang === 'ko' ? 'en' : 'ko';
  if (!/^\/(ko|en)(\/|$)/.test(pathname)) return `/${other}/`;
  return pathname.replace(/^\/(ko|en)(?=\/|$)/, `/${other}`);
}

const ui = {
  ko: {
    nav: {
      home: '홈',
      academics: '학과·대학원',
      teaching: '수업',
      research: '연구·프로젝트',
      weekly: '주간 웹신문',
      blog: '블로그',
      lab: 'Lab',
      about: '소개',
      menu: '메뉴',
      langLabel: '언어',
    },
    common: {
      comingSoon: '준비 중',
      preparing: '2차 오픈 예정',
      openSite: '공식 홈페이지 열기',
      readMore: '자세히 보기',
      backTo: '목록으로',
      week: '주차',
      weekShort: '주',
      lmsNote: '과제 제출·성적·공지는 대학 LMS에서만 운영합니다.',
      updated: '최종 정리',
      sample: '시범 운영',
      primary: '주 소속',
      affiliate: '겸무',
    },
    footer: {
      separation:
        'UNXLab.org는 경상국립대 박상혁 교수의 연구·교육·지역혁신 생태계 허브이며, 영리 기술창업·AX 사업화는 별도 법인 주식회사 언엑스랩(unxlab.kr)에서 수행합니다.',
      siteMap: '사이트',
      ecosystem: '생태계',
      university: '대학',
      principle: '논문·도서 PDF 직접 배포, 과제 제출, 성적, 수강생 개인정보는 대학 LMS에만 둡니다.',
      rights: '© 2026 UNXLab · 박상혁 연구실 (Sang Hyeok Park Lab)',
    },
    home: {
      eyebrow: '경상국립대학교 · 산업경영학과',
      title: '지역의 문제에서 시작해, 일하는 방식을 다시 설계합니다.',
      lead: 'UNXLab은 박상혁 교수의 연구·교육·철학과 지역혁신 활동을 한곳에 모은 생태계 허브입니다. 수업 자료, 학과 안내, 연구 기록을 학생과 동료 연구자가 바로 찾을 수 있도록 정리합니다.',
      ctaTeaching: '공개 수업 자료',
      ctaAcademics: '학과·대학원 보기',
      ctaEcosystem: '생태계 구조',
      ecosystemTitle: '하나의 생태계, 두 개의 운영 주체',
      ecosystemLead:
        '연구·교육·철학은 개방된 학술 허브(unxlab.org)에서, 영리 사업화는 별도 법인에서 운영합니다. 두 영역은 사람·계정·문의 창구를 분리해 기록의 성격이 섞이지 않게 합니다.',
      philosophyTitle: '철학 — 변혁의 세 축',
      philosophyLead:
        'Your Next Transformation. 데이터 기술로 기업 사이에 신뢰의 징검다리를 놓고, 한 사람과 AI 에이전트가 함께 일하는 방식을 설계합니다.',
      quickTitle: '바로가기',
      quickLead: '이번 학기에 실제로 쓰는 화면부터 엽니다.',
      teachingNow: '공개 수업',
      teachingNowLead: '모바일에서 공개 강의안과 LMS 제출 경로를 확인하세요.',
      profileTitle: '교수 소개',
      profileLead: '연구·교육·지역혁신을 잇는 실무형 연구를 합니다.',
      roadmapTitle: '확장 계획',
      roadmapLead: '1차 오픈 이후 순차적으로 문을 엽니다.',
    },
    academics: {
      title: '학과·대학원',
      lead: '박상혁 교수가 소속·겸무로 참여하는 경상국립대학교의 학부와 대학원입니다. 주 소속을 먼저, 겸무를 그다음에 두었습니다.',
      orderNote: '표시 순서: 주 소속 → 겸무',
      official: '학과 공식 안내',
      factsTitle: '한눈에 보기',
      role: '구분',
      program: '과정',
      location: '위치',
      contact: '연락처',
      focusTitle: '교육의 초점',
      teachingNote: '이 학과·대학원에서의 수업 자료는 상단의 수업 메뉴에서 확인할 수 있습니다.',
    },
    teaching: {
      title: '수업',
      lead: '2026학년도 2학기 대학원 창업컨설팅연구의 주차별 강의안·학습목표·활동·자료 링크를 공개합니다. 과제 제출과 성적은 대학 LMS에서만 다룹니다.',
      current: '현재 공개된 과목',
      weeks: '주차별 강의안',
      objectives: '학습목표',
      materials: '강의자료',
      activities: '수업 활동',
      submission: '제출·평가',
      nextWeek: '다음 주',
      prevWeek: '이전 주',
      courseInfo: '과목 정보',
      semester: '학기',
      code: '수업 시간·강의실',
      status: '상태',
      instructor: '담당',
      lmsTitle: '대학 LMS 안내',
      lmsBody:
        '과제 제출, 성적 확인, 공지사항, 출결은 대학 LMS에서만 운영합니다. 이 사이트는 강의안과 공개 가능한 자료 링크만 제공하며, 수강생 개인정보와 성적은 게시하지 않습니다.',
      copyrightTitle: '저작권·개인정보 원칙',
      copyrightBody:
        '논문·도서 PDF는 직접 배포하지 않고 대학 도서관·LMS 링크로 안내합니다. 외부 공개가 어려운 자료는 로그인이 필요한 LMS 안에서만 다룹니다.',
    },
    research: {
      title: '연구·프로젝트',
      lead:
        'Google Scholar에 공개된 논문·인용 지표와 대표 논문, 그리고 지역혁신 연구 프로젝트를 정리합니다. 전체 목록은 구글 스칼라 프로필에서 볼 수 있습니다.',
      soon: '일부 기록은 2차 오픈에서 공개합니다',
      whatTitle: '이 자리에 담길 것',
      interestsTitle: '연구 분야',
      metricsTitle: '구글 스칼라 지표',
      metricsAll: '전체',
      metricsRecent: '2021년 이후',
      metricsNote:
        '인용 수와 h-index는 구글 스칼라가 자동으로 계산하는 값으로, 확인 시점에 따라 달라집니다.',
      papersTitle: '대표 논문',
      papersLead: '인용 순 상위 논문과 최근 논문을 골랐습니다. 전체 목록과 인용 상세는 구글 스칼라에서 이어집니다.',
      citations: '인용',
      openScholar: 'Google Scholar에서 전체 보기',
      networkTitle: '지역 연구 네트워크',
      networkBody:
        '지역혁신·로컬창업 생태계 연구는 경상국립대학교 아름다운마을연구소와 함께 합니다. 공동 연구원으로 참여하며, 신협 거버넌스 연구·네팔 창업교육을 같이 했습니다.',
      openNetwork: '연구소 홈페이지',
      testbedTitle: '진행 중인 일',
    },
    blog: {
      title: '블로그',
      lead: 'AX 엔지니어와 DINO Engineering, AI 에이전트로 만든 것과 지역에서 배운 것을 글로 남깁니다. 전문은 네이버 블로그에 있고, 여기에는 골자와 카드뉴스, 원문 링크를 둡니다.',
      featured: '공개한 글',
      original: '네이버 블로그 원문 보기',
      allPosts: '네이버 블로그 전체 글',
      published: '발행',
      summaryTitle: '이 글의 골자',
      channelTitle: '글을 쓰는 곳',
      channelBody:
        '새 글은 네이버 블로그(blog.naver.com/gisoopa)에 먼저 올립니다. 이 페이지는 골자와 원문 링크만 남기고, 전문을 복제하지 않습니다.',
      policyTitle: '발행 방식',
      policyBody:
        '네이버 블로그와 드롭박스 원고는 요약과 원문 링크로 연결합니다. 공개 승인된 글만 이 사이트에 실립니다.',
      readFull: '네이버 블로그에서 전체 글 읽기',
      deckTitle: '카드뉴스 6장 보기',
      deckMeta: '6장 · 한국어',
      archiveLabel: '지난 글',
    },
    weekly: {
      masthead: 'UNXLab 주간 웹신문',
      tagline: '매주 수요일, 지역과 기술의 접점을 한 장에 정리합니다',
      title: '주간 웹신문',
      lead:
        '매주 수요일 한 호씩 발행하는 큐레이션 신문입니다. 1부 AI·AX와 개인지식관리(지원사업·R&D 레이더 포함), 2부 지역창업과 《AI 창업 퍼실리테이터》, 3부 논문에서 건진 개념, 4부 인사이트와 수업·사업 연결점을 확인된 사실과 해석으로 나눠 싣습니다.',
      latest: '이번 주 호',
      archive: '호 아카이브',
      archiveLead: '날짜를 누르면 그 주의 호가 열립니다. 발행일은 수요일입니다.',
      readIssue: '이 호 읽기',
      allIssues: '웹신문 목록',
      summary: '이번 주 요약',
      figures: '이번 주 숫자',
      fact: '확인된 사실',
      view: '해석·관점',
      sources: '출처',
      note: '편집자 노트',
      byline: '전하는 사람',
      bylineRole: '박상혁 교수 · 경상국립대학교 창업대학원 / UNXLab',
      newer: '다음 호',
      older: '지난 호',
      empty: '아직 발행된 호가 없습니다.',
      issueNo: (n: number) => `제${n}호`,
      readingTime: '약 18분',
      bannerNote: '이 신문은 경상국립대학교 창업대학원 2027학년도 추가모집과 연구실 활동을 함께 안내합니다.',
    },
    lab: {
      title: 'Lab · labs.unxlab.org',
      lead: 'AI API를 호출하는 실험 웹앱은 본 사이트와 분리된 서브도메인에서 운영합니다.',
      soon: '2차 오픈에서 연결합니다',
      whyTitle: '왜 분리하나',
      whyBody:
        '수업 허브의 안정성을 지키고 API 비용을 통제하기 위해, 서버 측 키 관리와 접속 코드·호출 한도를 갖춘 별도 프로젝트로 운영합니다.',
    },
    notFound: {
      title: '페이지를 찾을 수 없습니다',
      lead: '주소가 바뀌었거나 아직 공개되지 않은 페이지입니다.',
      home: '홈으로',
    },
  },

  en: {
    nav: {
      home: 'Home',
      academics: 'Academics',
      teaching: 'Teaching',
      research: 'Research',
      weekly: 'Weekly paper',
      blog: 'Blog',
      lab: 'Lab',
      about: 'About',
      menu: 'Menu',
      langLabel: 'Language',
    },
    common: {
      comingSoon: 'In preparation',
      preparing: 'Opening in phase 2',
      openSite: 'Open official site',
      readMore: 'Read more',
      backTo: 'Back to list',
      week: 'Week',
      weekShort: 'Wk',
      lmsNote: 'Submissions, grades and announcements are handled only on the university LMS.',
      updated: 'Last updated',
      sample: 'Sample course',
      primary: 'Primary appointment',
      affiliate: 'Affiliated appointment',
    },
    footer: {
      separation:
        'UNXLab.org is the research, teaching and regional-innovation hub of Prof. Sang Hyeok Park at Gyeongsang National University. For-profit technology venturing and AX commercialisation are carried out by the separate company UNXLab Co., Ltd. (unxlab.kr).',
      siteMap: 'Site',
      ecosystem: 'Ecosystem',
      university: 'University',
      principle:
        'PDFs of papers and books, assignment submission, grades and student personal data remain on the university LMS only.',
      rights: '© 2026 UNXLab · Sang Hyeok Park Lab',
    },
    home: {
      eyebrow: 'Gyeongsang National University · Dept. of Industrial Management',
      title: 'Starting from local problems, redesigning how we work.',
      lead: 'UNXLab is the hub where Prof. Sang Hyeok Park gathers research, teaching, philosophy and regional innovation work, so that students and fellow researchers can find course materials, department information and research notes in one place.',
      ctaTeaching: 'Public lesson materials',
      ctaAcademics: 'Departments & graduate schools',
      ctaEcosystem: 'How the ecosystem works',
      ecosystemTitle: 'One ecosystem, two operating entities',
      ecosystemLead:
        'Research, teaching and philosophy live in the open academic hub (unxlab.org); commercial work is run by a separate company. People, accounts and contact channels are kept apart so the two records never blur.',
      philosophyTitle: 'Philosophy — three transformations',
      philosophyLead:
        'Your Next Transformation: a stepping-stone path of trust between companies, and a way of working where one person and a team of AI agents act together.',
      quickTitle: 'Quick access',
      quickLead: 'The pages actually used this semester come first.',
      teachingNow: 'Public lesson',
      teachingNowLead: 'Find a public lesson plan and the LMS submission path on your phone.',
      profileTitle: 'About the professor',
      profileLead: 'Practice-oriented research linking education, research and regional innovation.',
      roadmapTitle: 'Roadmap',
      roadmapLead: 'Further sections open after the first release.',
    },
    academics: {
      title: 'Academics',
      lead: 'The undergraduate and graduate programmes of Gyeongsang National University where Prof. Park holds his primary and affiliated appointments — primary first, affiliated after.',
      orderNote: 'Order: primary → affiliated',
      official: 'Official department page',
      factsTitle: 'At a glance',
      role: 'Appointment',
      program: 'Programme',
      location: 'Location',
      contact: 'Contact',
      focusTitle: 'Teaching focus',
      teachingNote: 'Course materials for these programmes are under the Teaching menu.',
    },
    teaching: {
      title: 'Teaching',
      lead: 'Weekly lesson plans, objectives, activities and material links for Entrepreneurship Consulting Research, a graduate course taught in fall 2026. Submission and grades stay on the university LMS.',
      current: 'Published course',
      weeks: 'Weekly lesson plans',
      objectives: 'Learning objectives',
      materials: 'Materials',
      activities: 'In-class activities',
      submission: 'Submission & assessment',
      nextWeek: 'Next week',
      prevWeek: 'Previous week',
      courseInfo: 'Course information',
      semester: 'Semester',
      code: 'Class time & room',
      status: 'Status',
      instructor: 'Instructor',
      lmsTitle: 'University LMS',
      lmsBody:
        'Assignment submission, grades, announcements and attendance are handled only on the university LMS. This site provides lesson plans and links to material that may be shared publicly; it never publishes student personal data or grades.',
      copyrightTitle: 'Copyright & privacy',
      copyrightBody:
        'PDFs of papers and books are not redistributed; we link to the library or LMS instead. Material that cannot be public is handled only inside the LMS behind login.',
    },
    research: {
      title: 'Research & Projects',
      lead:
        'Papers and citation metrics as published on Google Scholar, selected publications, and regional innovation projects. The full list continues on the Scholar profile.',
      soon: 'Some records open in phase 2',
      whatTitle: 'What will be here',
      interestsTitle: 'Research areas',
      metricsTitle: 'Google Scholar metrics',
      metricsAll: 'All',
      metricsRecent: 'Since 2021',
      metricsNote:
        'Citation counts and the h-index are computed automatically by Google Scholar and move as the index updates.',
      papersTitle: 'Selected publications',
      papersLead: 'The most-cited papers plus the most recent one. The full list and citation detail continue on Google Scholar.',
      citations: 'cited',
      openScholar: 'Open the full list on Google Scholar',
      networkTitle: 'Regional research network',
      networkBody:
        'Regional innovation and local startup ecosystem research is done with the Beautiful Village Institute at Gyeongsang National University, where Prof. Park is a co-researcher — credit-union governance and entrepreneurship education in Nepal.',
      openNetwork: 'Institute website',
      testbedTitle: 'Work in progress',
    },
    blog: {
      title: 'Blog',
      lead: 'Essays on AX engineers, DINO Engineering, what AI agents build and what the region teaches — summarised here with card news, published in full on Naver Blog.',
      featured: 'Published writing',
      original: 'Read the original on Naver Blog',
      allPosts: 'All posts on Naver Blog',
      published: 'Published',
      summaryTitle: 'In short',
      channelTitle: 'Where the writing lives',
      channelBody:
        'New essays go up on Naver Blog (blog.naver.com/gisoopa) first. This page keeps the summary and the link to the original rather than copying the full text.',
      policyTitle: 'Publishing policy',
      policyBody:
        'Naver Blog and Dropbox drafts are linked as summaries plus the original text. Only approved, public pieces appear on this site.',
      readFull: 'Read full post on Naver Blog (Korean)',
      deckTitle: 'View 6-slide Korean visual deck',
      deckMeta: '6 cards · Korean',
      archiveLabel: 'Earlier post',
    },
    weekly: {
      masthead: 'UNXLab Weekly',
      tagline: 'Every Wednesday, where the region meets technology — in one issue',
      title: 'Weekly paper',
      lead:
        'A curated paper published every Wednesday: AI and AX with personal knowledge management (including the funding and R&D radar), local startups and “The AI Startup Facilitator”, concepts taken from recent papers, and the links back to teaching and projects — with facts and interpretation kept apart.',
      latest: 'This week’s issue',
      archive: 'Issue archive',
      archiveLead: 'Choose a date to open that week’s issue. Issues are published on Wednesdays.',
      readIssue: 'Read this issue',
      allIssues: 'All issues',
      summary: 'This week in four lines',
      figures: 'This week in numbers',
      fact: 'Confirmed facts',
      view: 'Interpretation',
      sources: 'Sources',
      note: 'Editor’s note',
      byline: 'Published by',
      bylineRole: 'Prof. Sang Hyeok Park · Graduate School of Entrepreneurship, GNU / UNXLab',
      newer: 'Next issue',
      older: 'Previous issue',
      empty: 'No issue has been published yet.',
      issueNo: (n: number) => `No. ${n}`,
      readingTime: 'about 18 min',
      bannerNote: 'This paper also carries the 2027 additional intake of the Graduate School of Entrepreneurship and the lab’s work.',
    },
    lab: {
      title: 'Lab · labs.unxlab.org',
      lead: 'Experimental web apps calling AI APIs run on a separate subdomain.',
      soon: 'Connected in phase 2',
      whyTitle: 'Why separate',
      whyBody:
        'To keep the course hub stable and API cost controlled, these run as a separate project with server-side key management, access codes and call limits.',
    },
    notFound: {
      title: 'Page not found',
      lead: 'The address has changed or the page is not public yet.',
      home: 'Go home',
    },
  },
} as const;

export function t(lang: Lang) {
  return ui[lang] ?? ui[defaultLang];
}
