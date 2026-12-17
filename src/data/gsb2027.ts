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
  documentsCloseAt: '2027-01-08T18:00:00+09:00',
  closesAt: '2027-01-08T16:00:00+09:00',
  officialNoticeUrl:
    'https://www.gnu.ac.kr/gsb/na/ntt/selectNttInfo.do?mi=2679&bbsId=1283&nttSn=9651585',
  applyUrl:
    'https://ais.gnu.ac.kr/nxui/launch.html?screenid=screen_simple&pgm=ege_0208_u01',

  tag: { ko: '2027. 1. 4.~1. 8. 원서접수', en: 'Applications: 4–8 January 2027 (KST)' },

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
    en: 'A master’s program at Gyeongsang National University that develops ideas through entrepreneurship cases and team projects.',
  },
  lead: {
    ko: '창업사례를 읽고, 팀 프로젝트로 아이디어를 사업모델로 구체화합니다. 접수와 전형은 경상국립대학교 공식 시스템에서 진행합니다.',
    en: 'Study entrepreneurship cases and develop an idea into a business model through a team project. Apply through the university’s official system.',
  },

  /**
   * 홍보 쇼츠 — 2026-12-16 01:43 게시, 유튜브 채널 @ParkSangHyeok.
   * 확인: 2026-12-16 oEmbed(제목·작성자) + 영상 페이지(lengthSeconds 23).
   * 화면 임베드와 VideoObject JSON-LD가 이 값을 함께 씁니다.
   */
  promoVideo: {
    id: 'lKJJv_T1XMM',
    watchUrl: 'https://youtube.com/shorts/lKJJv_T1XMM',
    embedUrl: 'https://www.youtube-nocookie.com/embed/lKJJv_T1XMM',
    schemaEmbedUrl: 'https://www.youtube.com/embed/lKJJv_T1XMM',
    thumbnailUrl: 'https://i.ytimg.com/vi/lKJJv_T1XMM/hqdefault.jpg',
    uploadDate: '2026-12-16T01:43:00+09:00',
    duration: 'PT23S',
    /** 유튜브에 올린 실제 영상 제목 (구조화 데이터 name에 그대로 씁니다). */
    title: '경상국립대 창업대학원 2027 추가모집 안내 (1.4~1.8 접수)',
    description: {
      ko: '2027학년도 경상국립대학교 창업대학원 창업학과 석사과정 추가모집을 23초로 알리는 홍보 쇼츠입니다. 원서접수는 2027년 1월 4일 09:00부터 2027년 1월 8일 16:00까지 인터넷으로 받습니다.',
      en: 'A 23-second Short announcing the 2027 additional master’s intake in the Department of Entrepreneurship, Graduate School of Entrepreneurship, Gyeongsang National University. Applications are accepted online from 09:00 on 4 January to 16:00 on 8 January 2027.',
    },
    sectionTitle: { ko: '모집 홍보 영상', en: 'Admissions video' },
    heading: { ko: '23초로 보는 2027 추가모집', en: 'The 2027 intake in 23 seconds' },
    lead: {
      ko: '2027학년도 추가모집을 알리는 23초 쇼츠입니다. 접수 일정과 문의처는 아래 표에서 다시 확인하세요.',
      en: 'A 23-second Short announcing the 2027 additional intake. The table below repeats the dates and contact numbers.',
    },
    caption: { ko: '박상혁 유튜브 채널의 공식 홍보 쇼츠', en: 'Official Short on Prof. Park’s YouTube channel' },
    linkLabel: { ko: '유튜브에서 보기', en: 'Watch on YouTube' },
  },

  scheduleTitle: { ko: '전형 일정', en: 'Schedule' },
  schedule: [
    {
      label: { ko: '원서접수', en: 'Application' },
      period: {
        ko: '2027. 1. 4.(월) 09:00 ~ 2027. 1. 8.(금) 16:00',
        en: '4 Jan (Mon) 09:00 – 8 Jan (Fri) 16:00, 2027',
      },
      note: { ko: '인터넷 접수 후 기간 내 본인 명의로 전형료 5만 원을 입금해야 접수가 완료됩니다.', en: 'Apply online and pay KRW 50,000 in your own name during the application period to complete the application.' },
    },
    {
      label: { ko: '서류제출', en: 'Documents' },
      period: {
        ko: '2027. 1. 4.(월) 09:00 ~ 2027. 1. 8.(금) 18:00',
        en: '4 Jan (Mon) 09:00 – 8 Jan (Fri) 18:00, 2027',
      },
      note: { ko: '방문 또는 우편 제출 · 마감 시각까지 도착 기준', en: 'Deliver in person or by post. Documents must arrive by the deadline.' },
    },
  ],

  documentsTitle: { ko: '제출 서류', en: 'Documents to submit' },
  documents: [
    { ko: '입학원서와 개인정보동의서 각 1부 · 출력 후 서명 또는 날인', en: 'Print and sign or seal the application and consent forms, one copy each' },

    { ko: '수험표 출력 · 제출 여부는 학과 공지 확인', en: 'Print the examination slip and check the departmental notice for submission instructions' },
    { ko: '학위등록번호가 있는 학사학위증명서 또는 졸업예정증명서 1부', en: 'Bachelor’s degree certificate with registration number or proof of expected graduation (1 copy)' },
    { ko: '백분율 총점이 기재된 성적증명서 1부 · 편입생은 편입 이후 성적', en: 'Transcript with overall percentage (1 copy). Transfer students submit grades after transfer.' },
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
    ko: '원서접수 이후 전형 일정과 세부 사항은 창업대학원 공식 공지에서 확인하세요. 이 페이지는 학교 공식 안내를 대신하지 않습니다.',
    en: 'The schedule after applications close, and any changes, are announced by the graduate school itself. This page does not replace the official notice.',
  },

  actions: {
    detail: { ko: '모집 안내 자세히', en: 'Admission details' },
    apply: { ko: '원서접수 바로가기', en: 'Apply on the university website' },
    notice: { ko: '공식 모집요강 보기', en: 'Official admissions notice' },
    intro: { ko: '창업대학원 소개', en: 'About the school' },
  },
} as const;

export type Gsb2027 = typeof gsb2027;
