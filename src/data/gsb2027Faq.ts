/**
 * 창업대학원 2027학년도 추가모집 FAQ — 화면 본문과 FAQPage JSON-LD가 같은 문장을 씁니다.
 *
 * 답은 gsb2027.ts · site.ts · 공개 학과 소개에 있는 사실만으로 만듭니다.
 * 일정·연락처는 gsb2027을 그대로 인용하므로, 값이 바뀌면 FAQ도 함께 바뀝니다.
 * 지원 자격과 장학 안내는 2027학년도 추가모집 요강 기준입니다.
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
const deptPhone = gsb2027.contacts[0];
const officePhone = gsb2027.contacts[1];

export const gsb2027Faq: FaqItem[] = [
  {
    q: {ko:'창업학과 석사과정 지원 자격은 무엇인가요?',en:'Who is eligible for the Entrepreneurship master’s program?'},
    a: {ko:'국내외 4년제 정규대학 학사학위 취득자와 취득예정자, 법령상 동등 이상 학력 인정자가 지원할 수 있습니다. 국외대학 출신자와 외국인은 지원 전공 주임 추천서가 필요합니다. 외국인은 TOPIK 3급 이상 증빙도 제출합니다.',en:'Applicants must hold or expect a bachelor’s degree from a four-year university or have a legally recognized equivalent. Graduates of overseas universities and foreign nationals need a recommendation from the program head. Foreign nationals must also document TOPIK level 3 or higher.'},
    links:true,
  },
  {
    q:{ko:'신입생 장학 제도가 있나요?',en:'Are scholarships available?'},
    a:{ko:'창업학과 신입생 우수 특전 장학금은 자격 요건에 따라 입학 후 지급됩니다. 자퇴 시 반환해야 합니다. 지원 전 모집요강에서 해당 조건과 증빙서류를 확인하세요.',en:'Eligible Entrepreneurship entrants may receive a scholarship after enrollment. Withdrawal requires repayment. Check the guide for conditions and supporting documents.'},
    links:true,
  },
  {
    q: { ko: '창업대학원은 직장인도 다닐 수 있나요? 주·야간 수업이 가능한가요?', en: 'Can I study while working? Are daytime and evening classes both available?' },
    a: { ko: `주·야간 수업이 모두 가능합니다. 다만 개설 요일과 시작 시간, 출석 기준, 현장실습 일정은 학기마다 다르므로 창업학과 사무실(${deptPhone.value})에 해당 학기 시간표를 문의하세요. 특히 내동캠퍼스까지의 퇴근 후 이동 시간을 고려하세요.`, en: `Both daytime and evening classes are available. Class days, start times, attendance rules and fieldwork vary by semester, so ask the department (${deptPhone.value}) about the timetable for the term you plan to enter. Allow for the commute to Naedong Campus.` },
  },
  {
    q: { ko: '아직 사업을 시작하지 않았어도 공부할 수 있나요?', en: 'Is the program relevant before launching a venture?' },
    a: { ko: '예비창업자도 고객과 사업모델을 구체화하는 사례연구에 참여할 수 있습니다. 관심 있는 고객과 해결하고 싶은 문제를 한 문장으로 정리해 보세요. 지원 자격은 공식 모집요강에서 확인하세요.', en: 'Aspiring founders can explore customer needs and business models through case studies. Describe a customer and problem in one sentence, then check eligibility in the official notice.' },
  },
  {
    q: { ko: '지원 전에 AI를 활용한 수업을 살펴볼 수 있나요?', en: 'Can I preview a lesson on working with AI?' },
    a: { ko: '아래 박상혁 교수의 공개 강의에서 AI 요약을 원문과 대조하고 연구자료를 정리하는 방법을 살펴볼 수 있습니다. 실제 개설 과목은 해당 학기 시간표를 확인하세요.', en: 'The sample lesson below shows how to check AI summaries against original sources and organize research materials. Consult the semester timetable for actual offerings.' },
  },
  {
    q: {
      ko: '경상국립대 창업대학원 2027 추가모집 원서접수는 언제인가요?',
      en: 'When is the application period for the 2027 additional intake at Gyeongsang National University’s Graduate School of Entrepreneurship?',
    },
    a: {
      ko: `2027학년도 추가모집 원서접수는 ${apply.period.ko}까지이며 인터넷 접수만 합니다. 구비서류는 ${docs.period.ko}까지 제출합니다. 접수는 경상국립대학교 입학 시스템(ais.gnu.ac.kr)에서 처리하며, 접수 이후 전형 일정은 창업대학원 공식 공지에서 확인하시면 됩니다.`,
      en: `Applications run ${apply.period.en}, online only. Documents are due ${docs.period.en}. Apply online via the university's admissions system (ais.gnu.ac.kr), and the official graduate school notice carries the schedule after applications close.`,
    },
    links: true,
  },
  {
    q: {
      ko: '경상국립대 창업대학원은 어느 캠퍼스에 있나요?',
      en: 'Where is the Graduate School of Entrepreneurship, Gyeongsang National University, located?',
    },
    a: {
      ko: '창업대학원은 특수대학원 석사과정이고, 창업학과와 6차산업학과가 내동캠퍼스 5층에 있습니다. 창업학과 사무실은 내동캠퍼스 513호, 대학원 행정실은 칠암캠퍼스 23동입니다. 수업은 창업사례연구, 팀별 프로젝트, 현장실습, 해외연수를 함께 쓰는 방식이며, 세부 시간표와 운영 방식은 창업대학원 공식 안내에서 확인하실 수 있습니다.',
      en: 'The Graduate School of Entrepreneurship is a special graduate school master’s program. Its Department of Entrepreneurship and Department of the 6th Industry are on the 5th floor of Naedong Campus, with the department office in Room 513 there; the graduate school’s administrative office is in Building 23 on Chilam Campus. Teaching combines entrepreneurship cases, team projects, field practice and an overseas program; the official graduate school pages carry the timetable and further details.',
    },
  },
  {
    q: {
      ko: '어떤 사람이 지원하면 좋은가요?',
      en: 'Who is this program for?',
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
      en: 'Case studies let you read other ventures’ failures and successes first; a team project then tests your target customer and revenue model and pushes the idea into a business model. Field practice and the overseas program add on-the-ground experience. Prof. Park holds an affiliated appointment here and teaches design thinking and business model development, while his lab researches AI and AX, regional startup ecosystems, and personal knowledge management (PKM) with Obsidian. The public lesson for week 3 of Entrepreneurship Consulting Research shows the method in practice.',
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
    ko: '지원 일정과 수업, 직장 병행에 관한 질문을 모았습니다. 답은 이 사이트에 공개된 모집 안내와 학과 소개 범위 안에서 정리했고, 최종 기준은 창업대학원 공식 공지입니다.',
    en: 'Questions about applying and studying while working. Answers stay within the recruitment details and department description published here; the official graduate school notice remains the final authority.',
  },
  note: {
    ko: '일정·연락처가 바뀌면 이 페이지도 함께 갱신합니다. 기준일 2026년 12월.',
    en: 'This page is updated when dates or contacts change. Checked December 2026.',
  },
} as const;

export type Gsb2027Faq = typeof gsb2027Faq;
