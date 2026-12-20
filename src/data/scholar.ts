/**
 * 공개 연구 프로필 — Google Scholar 프로필(2026-12-15 확인)과 실제 게재 논문에서
 * 확인한 값만 둡니다. 새 논문·지표는 여기 한 곳만 고치면 홈·연구 페이지에 함께 반영됩니다.
 *
 * 확인 경로: https://scholar.google.com/citations?user=43mQTacAAAAJ
 *  · 프로필 이름 박상혁 (Park Sanghyeok) / 소속 경상국립대학교 / gnu.ac.kr 이메일 인증
 *  · 관심 분야 창업, 정보기술
 *  · 인용 924(2021년 이후 341) · h-index 10(7) · i10-index 11(6)
 *
 * 저서 서지 확인 경로 (2026-12-18 확인)
 *  · 『AI 창업 퍼실리테이터』 박상혁·이명관, 커뮤니케이션북스, 2026 — 원고 판권면
 *    (AI문고, 드라이브 `원고_AI 창업 퍼실리테이터.hwp`)
 *  · 『지브라와 유니콘: 기업의 경제, 사회, 지역 가치』 조희정·송인방·박상혁, 더가능연구소, 2025
 *    — 교보문고·국회도서관 서지(ISBN 9791199589902, 2025-12-20)
 *  · 『제3의 창업 시대: 로컬, 청년, 사회』 송인방·조희정·박상혁, 더가능연구소, 2022
 *    — 교보문고·국립청소년정책연구원 서지(ISBN 9791197529078, 2022-04-20)
 *
 * 영문 표기 원칙
 *  · 지은이 영문 이름은 `Park, S. H.`(사이트 표기 Sang Hyeok Park)처럼 성·이니셜로 적습니다.
 *  · 한국어 논문의 제목·학술지명은 이 페이지를 위해 옮긴 것이며, 공식 영문 제목이 아닙니다.
 *    (화면 하단에 그 사실을 한 줄로 밝힙니다.)
 */
import type { Lang } from './site';

type L = Record<Lang, string>;

export interface Publication {
  title: string;
  authors: string;
  venue: string;
  year: string;
  cites?: number;
  note?: L;
  featured?: boolean;
  /** 영문판 표기 — 한국어 논문의 제목·지은이·학술지명을 영문으로 옮긴 값 */
  titleEn?: string;
  authorsEn?: string;
  venueEn?: string;
}

export interface Book {
  yes24: string;
  isbn: string;
  published: string;
  width: number;
  title: string;
  subtitle?: string;
  authors: string;
  publisher: Partial<L>;
  year: string;
  series?: L;
  note?: L;
  titleEn?: string;
  subtitleEn?: string;
  authorsEn?: string;
}

export const scholar = {
  url: 'https://scholar.google.com/citations?user=43mQTacAAAAJ',
  label: 'Google Scholar',
  profileName: '박상혁 (Park Sanghyeok)',
  profileNameEn: 'Sang Hyeok Park',
  checked: { ko: '2026년 12월 확인', en: 'checked Dec 2026' },
  interests: {
    ko: ['창업', '정보기술', '기업가정신', '로컬창업 생태계', '디자인 씽킹·액션러닝'],
    en: [
      'Entrepreneurship',
      'Information technology',
      'Entrepreneurial mindset',
      'Local startup ecosystem',
      'Design thinking & action learning',
    ],
  } as Record<Lang, string[]>,
  metrics: [
    { label: { ko: '인용', en: 'Citations' } as L, all: 924, recent: 341 },
    { label: { ko: 'h-index', en: 'h-index' } as L, all: 10, recent: 7 },
    { label: { ko: 'i10-index', en: 'i10-index' } as L, all: 11, recent: 6 },
  ],
  publications: [
    {
      title:
        'Development of electronic commerce user-consumer satisfaction index (ECUSI) for Internet shopping',
      authors: 'N. Cho, S. Park',
      venue: 'Industrial Management & Data Systems 101(8), 400–406',
      year: '2001',
      cites: 553,
      featured: true,
      note: {
        ko: '국내 전자상거래 초기, 인터넷 쇼핑 이용자 만족도 지수를 설계한 연구. 인용 553회.',
        en: 'An early Korean e-commerce study that designed a user–consumer satisfaction index for internet shopping. 553 citations.',
      },
    },
    {
      title: '판교테크노밸리의 지속가능한 혁신 클러스터 영향요인에 관한 통합연구',
      titleEn:
        'An integrated study of the factors that sustain an innovation cluster: the case of Pangyo Techno Valley',
      authors: '박정선, 박상혁, 홍성신',
      authorsEn: 'J. Park, S. H. Park, S. Hong',
      venue: '벤처창업연구 15(1), 71–94',
      venueEn: 'Journal of Business Venturing Research 15(1), 71–94',
      year: '2020',
      cites: 28,
      note: {
        ko: '혁신 클러스터가 지속되는 조건을 판교테크노밸리에서 분석.',
        en: 'What keeps an innovation cluster sustainable, examined at Pangyo Techno Valley.',
      },
    },
    {
      title: '근거이론에 따른 창업교육 인식에 관한 고찰',
      titleEn: 'A grounded-theory study of how entrepreneurship education is perceived',
      authors: '설병문, 박상혁, 박종복, 김상표',
      authorsEn: 'B. Seol, S. H. Park, J. Park, S. Kim',
      venue: '벤처창업연구 9(3), 23–32',
      venueEn: 'Journal of Business Venturing Research 9(3), 23–32',
      year: '2014',
      cites: 25,
    },
    {
      title: '사회 혁신을 위한 디자인 씽킹과 액션러닝의 통합모형',
      titleEn: 'An integrated model of design thinking and action learning for social innovation',
      authors: '박상혁, 오승희, 박정선, 이명관',
      authorsEn: 'S. H. Park, S. Oh, J. Park, M. Lee',
      venue: '벤처창업연구 11(2), 89–100',
      venueEn: 'Journal of Business Venturing Research 11(2), 89–100',
      year: '2016',
      cites: 23,
      featured: true,
      note: {
        ko: '수업과 현장에서 쓰는 방식의 뼈대 — 디자인 씽킹과 액션러닝을 하나의 절차로 묶었습니다.',
        en: 'The backbone of the method used in class and in the field: design thinking and action learning as one procedure.',
      },
    },
    {
      title:
        'The role of universities for the change of a network structure in the regional business ecosystem',
      authors: 'C. Kim, S.H. Park, B.M. Seol',
      venue: 'Asia Pacific Journal of Innovation and Entrepreneurship 12(1), 77–89',
      year: '2018',
      cites: 19,
      note: {
        ko: '지역 비즈니스 생태계의 연결 구조가 바뀌는 데 대학이 하는 역할.',
        en: 'How universities change the network structure of a regional business ecosystem.',
      },
    },
    {
      title: '사회연결망분석을 통한 신협의 로컬창업 생태계 협력 거버넌스 구조연구',
      titleEn:
        'A social network analysis of cooperative governance in a credit union’s local startup ecosystem',
      authors: '이명관, 오승희, 박상혁',
      authorsEn: 'M. Lee, S. Oh, S. H. Park',
      venue: '창의정책(정책연구) 15, 140–163',
      venueEn: 'Creativity and Policy (policy research) 15, 140–163',
      year: '2026',
      featured: true,
      note: {
        ko: '아름다운마을연구소 이명관 선임연구원과 함께 낸 최근 논문 — 지역 금융협동조합이 로컬창업 생태계에서 맡는 중개 역할을 분석했습니다.',
        en: 'A recent paper with Dr Lee Myeong-gwan of the Beautiful Village Institute, on the brokering role local credit unions play in the startup ecosystem.',
      },
    },
  ] as Publication[],
};

export const featuredPublications = scholar.publications.filter((p) => p.featured);

/** 저서 — 출판사·연도까지 확인된 책만 싣습니다. 확인되지 않은 서지는 넣지 않습니다. */
export const books: Book[] = [
  {
    title: '로컬은 완성되지 않는다',
    subtitle: '지역에서 가능성을 발견한 청년들의 오늘과 내일',
    titleEn: 'Local Places Are Never Finished',
    subtitleEn: 'The present and future of young people who discover opportunity in their regions',
    authors: '박상혁, 조재희, 송인방',
    authorsEn: 'Park, S. H., Cho, J. H., & Song, I.',
    publisher: { ko: '소소문고', en: 'Soso Mungo' },
    year: '2026', published: '2026-12-15', yes24: '205603781', isbn: '9791122318203', width: 815,
    note: {
      ko: '청년은 지역에서 어떻게 일할 기회를 찾을까요? 진주를 비롯한 국내외 사례를 통해 창업가와 대학, 주민이 경험과 지식을 나누며 지역의 변화를 이어 가는 과정을 살펴봅니다.',
      en: 'Cases from Jinju and beyond explore how young founders, universities and residents share knowledge and create opportunities for local work.',
    },
  },
  {
    title: '관계기업, 기부로 지역을 만나다',
    subtitle: '일본 기업기부 10년의 득과 실',
    titleEn: 'How Corporate Giving Connects Companies and Communities',
    subtitleEn: 'A decade of corporate giving in Japan',
    authors: '조희정, 송인방, 박상혁',
    authorsEn: 'Cho, H., Song, I., & Park, S. H.',
    publisher: { ko: '더가능연구소' },
    year: '2026', published: '2026-11-20', yes24: '200789693', isbn: '9791199589988', width: 800,
    note: {
      ko: '일본의 기업판 고향납세 제도 10년을 분석합니다. 기업의 기부가 인력 교류와 기술 협력으로 이어진 사례를 살펴보고 세제 혜택의 효과와 한계를 짚습니다.',
      en: 'A decade of Japan’s corporate hometown tax program reveals how donations can lead to staff exchanges and technical partnerships, and where tax incentives fall short.',
    },
  },
  {
    published: '2026-07-13', yes24: '193448335', isbn: '9791143029577', width: 817,
    title: 'AI 창업 퍼실리테이터',
    titleEn: 'The AI Startup Facilitator',
    authors: '박상혁, 이명관',
    authorsEn: 'Park, S. H., & Lee, M.',
    publisher: { ko: '커뮤니케이션북스', en: 'CommunicationBooks' },
    series: { ko: 'AI문고', en: 'AI mungo series' },
    year: '2026',
    note: {
      ko: '생성형 AI를 사람의 자리를 대신하는 도구가 아니라 사고를 증폭하는 ‘협업 준노드’로 다루는 창업교육 방법을 정리했습니다.',
      en: 'A method for entrepreneurship education that treats generative AI as a collaborative quasi-node that widens human thinking rather than a substitute for the facilitator.',
    },
  },
  {
    published: '2025-12-20', yes24: '167537854', isbn: '9791199589902', width: 800,
    title: '지브라와 유니콘',
    subtitle: '기업의 경제, 사회, 지역 가치',
    titleEn: 'Zebras and Unicorns',
    subtitleEn: 'The economic, social and regional value of firms',
    authors: '조희정, 송인방, 박상혁',
    authorsEn: 'Cho, H., Song, I., & Park, S. H.',
    publisher: { ko: '더가능연구소' },
    year: '2025',
    note: {
      ko: '유니콘 신화 바깥의 기업 형태와, 지역에 유용한 기업이 하는 역할을 다룹니다. 2022년 『제3의 창업 시대』의 후속 저서입니다.',
      en: 'Firm forms beyond the unicorn story, and what locally useful companies do for a region — a sequel to “The Third Startup Era” (2022).',
    },
  },
  {
    published: '2022-04-20', yes24: '109558132', isbn: '9791197529078', width: 800,
    title: '제3의 창업 시대',
    subtitle: '로컬, 청년, 사회',
    titleEn: 'The Third Startup Era',
    subtitleEn: 'Local, youth, society',
    authors: '송인방, 조희정, 박상혁',
    authorsEn: 'Song, I., Cho, H., & Park, S. H.',
    publisher: { ko: '더가능연구소' },
    year: '2022',
    note: {
      ko: '제조업·IT 벤처에 이은 제3의 창업 주체로 로컬의 청년을 놓고, 지역에서 만들어지는 일곱 가지 창업 유형을 정리했습니다.',
      en: 'Puts young people in the regions at the center of a third wave of founding, and sets out seven types of local venture that emerged there.',
    },
  },
  {
    published: '2022-03-25', yes24: '108205478', isbn: '9788970937854', width: 877,
    title: '4차 산업혁명 시대의 경영정보시스템',
    titleEn: 'Management Information Systems in the Era of the Fourth Industrial Revolution',
    authors: '노규성, 조남재, 김의창, 남수현, 박상혁, 박성택, 이서령, 최광돈',
    authorsEn: 'Noh, K. S., Cho, N., Kim, E. C., Nam, S. H., Park, S. H., Park, S. T., Lee, S. R., & Choi, K. D.',
    publisher: { ko: '광문각', en: 'Kwangmoonkag' },
    year: '2022',
    note: {
      ko: '경영정보학을 처음 배우는 학생을 위한 교재입니다. 디지털 기술이 기업의 경쟁력과 가치 창출에 어떻게 기여하는지를 다룹니다.',
      en: 'An introductory textbook on management information systems, showing how digital technology contributes to a firm’s competitiveness and value creation.',
    },
  },
  {
    published: '2020-03-30', yes24: '89400823', isbn: '9791190444071', width: 877,
    title: '정보시스템 분석 및 설계',
    subtitle: 'e-Biz 시스템 개발 지침서',
    titleEn: 'Information Systems Analysis and Design',
    subtitleEn: 'A guide to developing e-business systems',
    authors: '정대율, 박상혁, 박기호, 오창규',
    authorsEn: 'Jeong, D. Y., Park, S. H., Park, K. H., & Oh, C. G.',
    publisher: { ko: '컴원미디어', en: 'Comone Media' },
    year: '2020',
    note: {
      ko: '시스템 분석가를 준비하는 학습자를 위한 교재입니다. 구조적 분석·설계 기법을 중심으로 정보공학, 객체지향, 웹 기반 개발 방법론을 함께 다룹니다.',
      en: 'A textbook for future systems analysts, centered on structured analysis and design and also covering information engineering, object-oriented and web-based development methods.',
    },
  },
];
