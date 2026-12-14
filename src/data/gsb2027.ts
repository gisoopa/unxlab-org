/**
 * 2027학년도 경상국립대학교 창업대학원(창업학과 석사과정) 신입생 추가모집
 * 확인: 2026-12-15 · 포스터(첨부) + 창업대학원 공식 공지(2026.12.11 등록)
 *
 * 일정·문의를 고칠 때는 이 파일만 고치면 됩니다.
 * (홈 배너 · 창업대학원 페이지 · 미리보기 미니앱은 각자 값을 따로 갖고 있습니다.)
 */
export const gsb2027 = {
  anchor: 'gsb-2027',
  poster: '/images/gsb-2027-recruit.png',
  posterWidth: 891,
  posterHeight: 1260,
  officialNoticeUrl:
    'https://www.gnu.ac.kr/gsb/na/ntt/selectNttInfo.do?mi=2679&bbsId=1283&nttSn=9651585',
  applyUrl:
    'https://ais.gnu.ac.kr/nxui/launch.html?screenid=screen_simple&pgm=ege_0208_u01',

  tag: { ko: '모집 중 · 1. 4.~1. 8.', en: 'Now open · Jan 4–8, 2027' },

  title: {
    ko: '2027학년도 창업대학원(창업학과 석사과정) 신입생 추가모집',
    en: "2027 additional admission — Graduate School of Entrepreneurship (master's, Dept. of Entrepreneurship)",
  },
  titleFull: {
    ko: '2027학년도 경상국립대학교 창업대학원(창업학과 석사과정) 신입생 추가모집',
    en: '2027 Additional Admission to the Graduate School of Entrepreneurship, Gyeongsang National University — Master’s programme, Dept. of Entrepreneurship',
  },

  lead: {
    ko: '박상혁 교수가 겸무하는 창업대학원이 2027학년도 석사과정 신입생을 추가 모집합니다. 원서접수는 2027년 1월 4일(월) 09:00부터 1월 8일(금) 16:00까지이며, 접수와 전형은 모두 경상국립대학교 공식 시스템에서 진행됩니다.',
    en: 'The Graduate School of Entrepreneurship, where Prof. Park holds an affiliated appointment, is taking a second round of applications for its 2027 master’s intake. Applications run from Monday 4 January 2027, 09:00, to Friday 8 January, 16:00, and every step is handled on the university’s official system.',
  },

  shortLead: {
    ko: '박상혁 교수가 겸무하는 창업대학원이 2027학년도 석사과정 신입생을 추가 모집합니다. 원서접수 2027. 1. 4.(월) 09:00 ~ 1. 8.(금) 16:00.',
    en: 'The Graduate School of Entrepreneurship, where Prof. Park holds an affiliated appointment, is taking additional applications for 2027: 4 Jan (Mon) 09:00 – 8 Jan (Fri) 16:00.',
  },

  scheduleTitle: { ko: '전형 일정', en: 'Schedule' },
  schedule: [
    {
      label: { ko: '원서접수', en: 'Application' },
      period: {
        ko: '2027. 1. 4.(월) 09:00 ~ 1. 8.(금) 16:00',
        en: '4 Jan (Mon) 09:00 – 8 Jan (Fri) 16:00, 2027',
      },
      note: { ko: '인터넷 접수', en: 'Online only' },
    },
    {
      label: { ko: '서류제출', en: 'Documents' },
      period: {
        ko: '2027. 1. 4.(월) 09:00 ~ 1. 8.(금) 18:00',
        en: '4 Jan (Mon) 09:00 – 8 Jan (Fri) 18:00, 2027',
      },
      note: { ko: '방문 또는 우편', en: 'In person or by post' },
    },
    {
      label: { ko: '서류심사', en: 'Document review' },
      period: { ko: '2027. 1. 12.(화)', en: '12 Jan 2027 (Tue)' },
      note: { ko: '면접심사 없음', en: 'No interview' },
    },
  ],

  documentsTitle: { ko: '제출 서류', en: 'Documents to submit' },
  documents: [
    { ko: '입학원서', en: 'Application form' },
    { ko: '개인정보동의서', en: 'Consent to use personal information' },
    { ko: '수험표', en: 'Examination slip' },
    { ko: '졸업증명서 1부', en: 'Certificate of graduation (1 copy)' },
    { ko: '성적증명서 1부', en: 'Academic transcript (1 copy)' },
  ],

  contactsTitle: { ko: '문의', en: 'Enquiries' },
  contacts: [
    {
      label: { ko: '창업학과 사무실', en: 'Dept. of Entrepreneurship' },
      value: '055-772-3600',
      href: 'tel:+82557723600',
    },
    {
      label: { ko: '대학원 행정실', en: 'Graduate School office' },
      value: '055-772-3914',
      href: 'tel:+82557723914',
    },
  ],

  note: {
    ko: '접수·전형 세부 사항과 변경 여부는 창업대학원 공식 공지에서 확인하세요. 이 페이지는 학교 공식 안내를 대신하지 않습니다.',
    en: 'Details and any changes are announced by the graduate school itself. This page does not replace the official notice.',
  },

  actions: {
    detail: { ko: '모집 안내 자세히', en: 'Admission details' },
    apply: { ko: '원서접수 사이트', en: 'Application system' },
    notice: { ko: '공식 공지', en: 'Official notice' },
    intro: { ko: '창업대학원 소개', en: 'About the school' },
  },
} as const;

export type Gsb2027 = typeof gsb2027;
