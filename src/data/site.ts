/**
 * 사이트 전역 설정 — 이름·소속·링크를 여기서 한 번에 관리합니다.
 * 값을 바꾸면 헤더·푸터·구조화 데이터에 모두 반영됩니다.
 */
export const site = {
  name: 'UNXLab',
  fullName: {
    ko: 'UNXLab · 박상혁 연구실',
    en: 'UNXLab · Sang Hyeok Park Lab',
  },
  professor: {
    ko: '박상혁',
    en: 'Sang Hyeok Park',
  },
  // 대외 공개 프로필 — 2026-12-15 확인한 주소만 둡니다.
  profiles: {
    scholar: {
      label: 'Google Scholar',
      url: {
        ko: 'https://scholar.google.com/citations?user=43mQTacAAAAJ&hl=ko',
        en: 'https://scholar.google.com/citations?user=43mQTacAAAAJ&hl=en',
      },
      note: { ko: '논문·인용 지표', en: 'Papers and citations' },
    },
    facebook: {
      label: 'Facebook',
      url: {
        ko: 'https://www.facebook.com/gisoopa',
        en: 'https://www.facebook.com/gisoopa',
      },
      note: { ko: '현장 기록·지역 활동', en: 'Field notes and regional activity' },
    },
    youtube: {
      label: 'YouTube',
      url: {
        ko: 'https://www.youtube.com/c/ParkSangHyeok',
        en: 'https://www.youtube.com/c/ParkSangHyeok',
      },
      note: { ko: '강의·모임 기록', en: 'Lectures and archive' },
    },
    naverBlog: {
      label: '네이버 블로그',
      labelEn: 'Naver Blog',
      url: {
        ko: 'https://blog.naver.com/gisoopa',
        en: 'https://blog.naver.com/gisoopa',
      },
      note: { ko: '글 원문·지역 기록', en: 'Original essays and field notes' },
    },
  },
  // 브랜드 — 로고 파일과 슬로건 원문 (주식회사 언엑스랩 사업계획서 v1.0·IR 2026)
  brand: {
    slogan: 'Your Next Transformation',
    sloganKo: '데이터 기술로 기업 사이에 신뢰의 징검다리를 놓는 UnXLab입니다.',
    sloganEn: 'UnXLab lays a stepping-stone path of trust between companies with data technology.',
    lab: { ko: '당신의 변혁을 돕는 실험실', en: 'A lab for your next transformation' },
    logo: '/images/unxlab-logo.png',
    logoWhite: '/images/unxlab-logo-white.png',
    mark: '/images/unxlab-mark.png',
  },
  url: 'https://unxlab.org',
  email: 'spark@gnu.ac.kr',
  phone: '055-772-3664',
  office: {
    ko: '경상국립대학교 가좌캠퍼스 202동 624호',
    en: 'Room 624, Bldg. 202, Gajwa Campus, Gyeongsang National University',
  },
  university: {
    ko: '경상국립대학교',
    en: 'Gyeongsang National University',
  },
  // 이중 구조: 생태계(.org) ↔ 영리 법인(.kr)
  // 아직 사이트가 열리지 않은 도메인은 링크(href)로 두지 않고,
  // 클릭되지 않는 텍스트 + 이모티콘 배지로만 표기합니다.
  company: {
    name: '주식회사 언엑스랩',
    nameEn: 'UNXLab Co., Ltd.',
    domains: ['unxlab.kr', 'unxlab.co.kr'],
    badge: {
      emoji: '🏢',
      label: { ko: '간판 다는 중!', en: 'Building the storefront!' },
      note: { ko: '준비 중', en: 'Coming soon' },
      tail: '🚧',
    },
    badgeAlias: {
      emoji: '🚪',
      label: { ko: '같은 집, 다른 문', en: 'Same house, second door' },
      note: { ko: '준비 중', en: 'Coming soon' },
      tail: '🚧',
    },
  },
  lab: {
    name: 'labs.unxlab.org',
    domain: 'labs.unxlab.org',
    badge: {
      emoji: '🧪',
      label: { ko: '비커 닦는 중!', en: 'Warming up the beakers!' },
      note: { ko: '오픈 준비', en: 'Coming soon' },
      tail: '🔬',
    },
  },
  // 지역 연구 네트워크 — 공동 연구·학술 교류로 이어진 기관
  network: {
    beautifulVillage: {
      name: {
        ko: '경상국립대학교 아름다운마을연구소',
        en: "Beautiful Village Institute, Gyeongsang National University",
      },
      short: { ko: '아름다운마을연구소', en: 'Beautiful Village Institute' },
      url: 'https://www.gnu.ac.kr/local/main.do',
    },
  },
  // 학과·대학원 공식 홈페이지
  schools: {
    industry: {
      ko: 'https://www.gnu.ac.kr/industry/main.do',
      en: 'https://www.gnu.ac.kr/industry/main.do',
    },
    entrepreneurship: {
      ko: 'https://www.gnu.ac.kr/gsb/main.do',
      en: 'https://www.gnu.ac.kr/engsb/main.do',
    },
    mot: {
      ko: 'https://www.gnu.ac.kr/mot/main.do',
      en: 'https://www.gnu.ac.kr/mot/main.do',
    },
  },
} as const;

export type Lang = 'ko' | 'en';
