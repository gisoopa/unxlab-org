/**
 * 창업대학원 2027학년도 추가모집 FAQ — 화면 본문과 FAQPage JSON-LD가 같은 문장을 씁니다.
 *
 * 답은 gsb2027.ts · site.ts · 공개 학과 소개에 있는 사실만으로 만듭니다.
 * 일정·연락처는 gsb2027을 그대로 인용하므로, 값이 바뀌면 FAQ도 함께 바뀝니다.
 * 등록금 액수·장학금·지원 자격 세부 기준처럼 사이트에 없는 값은 넣지 않습니다.
 */
import { gsb2027 } from './gsb2027';
import type { Lang } from './site';

export interface FaqItem {
  q: Record<Lang, string>;
  a: Record<Lang, string>;
  /** 답 아래에 원서접수·공식 공지 링크를 함께 보여 줄지 */
  links?: boolean;
}

const apply = gsb2027.schedule[0];
const docs = gsb2027.schedule[1];
const review = gsb2027.schedule[2];
const deptPhone = gsb2027.contacts[0];
const officePhone = gsb2027.contacts[1];

export const gsb2027Faq: FaqItem[] = [
  {
    q: {
      ko: '2027학년도 추가모집 접수 일정과 방법이 어떻게 되나요?',
      en: 'When and how do I apply for the 2027 additional intake?',
    },
    a: {
      ko: `원서접수는 ${apply.period.ko}까지이며 인터넷 접수만 합니다. 구비서류는 ${docs.period.ko}까지 제출하고, 서류심사는 ${review.period.ko}에 진행되며 면접심사는 없습니다. 접수와 전형은 모두 경상국립대학교 입학 시스템(ais.gnu.ac.kr)에서 처리합니다.`,
      en: `Applications run ${apply.period.en}, online only. Documents are due ${docs.period.en}, the document review takes place on ${review.period.en}, and there is no interview. Every step is handled on the university's admissions system (ais.gnu.ac.kr).`,
    },
    links: true,
  },
  {
    q: {
      ko: '수업은 어떤 형태이고 캠퍼스는 어디인가요?',
      en: 'How are classes run, and where is the campus?',
    },
    a: {
      ko: '창업대학원은 특수대학원 석사과정이고, 창업학과와 6차산업학과가 내동캠퍼스 5층에 있습니다. 창업학과 사무실은 내동캠퍼스 513호, 대학원 행정실은 칠암캠퍼스 23동입니다. 수업은 창업사례연구, 팀별 프로젝트, 현장실습, 해외연수를 함께 쓰는 방식이며, 세부 시간표와 운영 방식은 창업대학원 공식 안내에서 확인하실 수 있습니다.',
      en: 'The Graduate School of Entrepreneurship is a special graduate school master’s programme. Its Department of Entrepreneurship and Department of the 6th Industry are on the 5th floor of Naedong Campus, with the department office in Room 513 there; the graduate school’s administrative office is in Building 23 on Chilam Campus. Teaching combines entrepreneurship cases, team projects, field practice and an overseas programme; the official graduate school pages carry the timetable and further details.',
    },
  },
  {
    q: {
      ko: '어떤 사람이 지원하면 좋은가요?',
      en: 'Who is this programme for?',
    },
    a: {
      ko: '창업을 준비하는 예비창업자, 이미 초기 사업을 운영하는 초기창업자, 창업을 가르치거나 컨설팅하는 창업 전문가에게 맞는 과정입니다. 아이디어를 사업모델로 구체화하려는 분이라면 사례연구와 팀 프로젝트 중심의 수업 방식이 특히 도움이 됩니다.',
      en: 'It suits people preparing to start a venture, early-stage founders already running a small business, and entrepreneurship professionals who teach or consult. If you want to turn an idea into a business model, the case-study and team-project format is especially useful.',
    },
  },
  {
    q: {
      ko: '무엇을 배우고, 박상혁 교수와는 어떻게 연결되나요?',
      en: 'What will I study, and how is Prof. Park involved?',
    },
    a: {
      ko: '창업사례연구로 다른 기업의 실패와 성공을 먼저 읽고, 팀 프로젝트로 내 아이디어의 고객과 수익구조를 검토해 사업모델로 발전시킵니다. 현장실습과 해외연수로 현장 감각을 더합니다. 박상혁 교수는 창업대학원에 겸무로 참여해 디자인씽킹과 비즈니스모델 개발을 가르치고, 연구실에서는 AI·AX, 지역 창업 생태계, 옵시디언 기반 개인지식관리(PKM)를 연구합니다. 공개 강의 「창업컨설팅연구」 3주차 강의안에서 실제 수업 방식을 볼 수 있습니다.',
      en: 'Case studies let you read other ventures’ failures and successes first; a team project then tests your target customer and revenue model and pushes the idea into a business model. Field practice and the overseas programme add on-the-ground experience. Prof. Park holds an affiliated appointment here and teaches design thinking and business model development, while his lab researches AI and AX, regional startup ecosystems, and personal knowledge management (PKM) with Obsidian. The public lesson for week 3 of Entrepreneurship Consulting Research shows the method in practice.',
    },
  },
  {
    q: {
      ko: '공식 모집요강과 문의처는 어디에서 확인하나요?',
      en: 'Where do I find the official admissions notice and contacts?',
    },
    a: {
      ko: `공식 모집요강은 창업대학원 공지에서 확인하실 수 있습니다. 전화 문의는 ${deptPhone.label.ko} ${deptPhone.value}, ${officePhone.label.ko} ${officePhone.value}입니다. 이 페이지는 학교 공식 안내를 대신하지 않으므로 지원 전 원문을 확인하세요.`,
      en: `The official notice is published by the Graduate School of Entrepreneurship. Enquiries: ${deptPhone.value} (${deptPhone.label.en}), ${officePhone.value} (${officePhone.label.en}). This page does not replace the official notice, so check the original before applying.`,
    },
  },
];

/** 섹션 제목·머리말 — 화면과 구조화 데이터가 함께 씁니다. */
export const gsb2027FaqIntro = {
  title: { ko: '자주 묻는 질문', en: 'Frequently asked questions' },
  lead: {
    ko: '지원 전에 가장 많이 확인하는 다섯 가지를 모았습니다. 답은 이 사이트에 공개된 모집 안내와 학과 소개 범위 안에서 정리했고, 최종 기준은 창업대학원 공식 공지입니다.',
    en: 'The five things applicants check most. Answers stay within the recruitment details and department description published here; the official graduate school notice remains the final authority.',
  },
  note: {
    ko: '일정·연락처가 바뀌면 이 페이지도 함께 갱신합니다. 기준일 2026년 12월.',
    en: 'This page is updated when dates or contacts change. Checked December 2026.',
  },
} as const;

export type Gsb2027Faq = typeof gsb2027Faq;
