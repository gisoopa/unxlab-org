/**
 * 2027학년도 경상국립대학교 창업대학원(창업학과 석사과정) 신입생 추가모집
 * 확인: 2026-12-15 · 포스터(첨부) + 창업대학원 공식 공지(2026.12.11 등록)
 *
 * 일정·문의를 고칠 때는 이 파일만 고치면 됩니다.
 * 홈 배너와 창업대학원 상세는 이 데이터를 공유합니다.
 */
export const gsb2027 = {
  anchor: 'gsb-2027',
  opensAt: '2027-01-04T09:00:00+09:00',
  closesAt: '2027-01-08T16:00:00+09:00',
  officialNoticeUrl:
    'https://www.gnu.ac.kr/gsb/na/ntt/selectNttInfo.do?mi=2679&bbsId=1283&nttSn=9651585',
  applyUrl:
    'https://ais.gnu.ac.kr/nxui/launch.html?screenid=screen_simple&pgm=ege_0208_u01',

  tag: { ko: '원서접수 1. 4.~1. 8.', en: 'Applications: 4–8 January 2027 (KST)' },

  title: {
    ko: '경상국립대 창업대학원 창업학과 석사 추가모집',
    en: "Additional master’s intake · Graduate School of Entrepreneurship, Gyeongsang National University",
  },
  shareDescription: {
    ko: '2027년 1월 4~8일 원서접수. 접수 일정, 창업학과 문의처, 박상혁 교수의 공개 수업 사례를 한곳에서 확인하세요.',
    en: 'Applications: 4–8 January 2027 (KST). See key dates, the department contact, and a sample lesson by Prof. Park.',
  },
  programSummary: {
    ko: '창업사례와 팀 프로젝트를 통해 아이디어를 구체화하는 경상국립대학교 특수대학원 석사과정입니다.',
    en: 'A master’s programme at Gyeongsang National University that develops ideas through entrepreneurship cases and team projects.',
  },
  lead: {
    ko: '창업사례를 읽고, 팀 프로젝트로 아이디어를 사업모델로 구체화합니다. 접수와 전형은 경상국립대학교 공식 시스템에서 진행합니다.',
    en: 'Study entrepreneurship cases and develop an idea into a business model through a team project. Apply through the university’s official system.',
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
      note: { ko: '제출 방법은 공식 공지 확인', en: 'See the official notice for submission instructions' },
    },
    {
      label: { ko: '서류심사', en: 'Document review' },
      period: { ko: '2027. 1. 19.(화)', en: '19 Jan 2027 (Tue)' },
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
    apply: { ko: '원서접수 바로가기', en: 'Apply on the university website' },
    notice: { ko: '공식 모집요강 보기', en: 'Official admissions notice' },
    intro: { ko: '창업대학원 소개', en: 'About the school' },
  },
} as const;

export type Gsb2027 = typeof gsb2027;
