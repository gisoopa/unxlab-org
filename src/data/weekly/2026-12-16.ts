import type { WeeklyIssue } from './types';

/**
 * 주간 창간호 · 2026-12-16 (수)
 *
 * 근거: 산업통상부·중소벤처기업부 공고, 언론 보도, 상혁 님이 직접 쓰고 공개한
 * 블로그 글(blog.naver.com/gisoopa), 그리고 이명관 박사와 함께 쓴
 * 『AI 창업 퍼실리테이터』(커뮤니케이션북스, 2026) 원고와 공저 논문.
 * 확인되지 않은 수치는 넣지 않았고, 계산으로 얻은 값은 '계산값'으로 표시했습니다.
 * 고객 컨설팅·멘토링 사례는 비밀유지 대상이므로 싣지 않았습니다.
 */
export const issue20261216: WeeklyIssue = {
  date: '2026-12-16',
  no: 1,
  publishedAt: '2026-12-16T05:00:00+09:00',

  ko: {
    label: '주간 창간호 · 제1호',
    headline: '기술은 증폭하고, 확산은 사람의 자리에서 결정된다',
    deck:
      '제조 AI의 성과는 숫자로 확인됐지만, 그 숫자는 옆 공장으로 건너가지 않습니다. 이번 주 호는 성과의 근거와 열려 있는 지원사업(1부), 상혁 님이 직접 쓴 지역 글과 이명관 박사와 함께 쓴 『AI 창업 퍼실리테이터』(2부), 그리고 논문을 개념 단위로 읽는 법(3부)을 한자리에 놓고 읽습니다. 오늘부터 웹신문은 매주 수요일 한 호씩 나옵니다.',

    summary: [
      'AI팩토리 42개 사업장은 생산성 평균 30.1% 향상, 불량률 평균 15.5% 감소를 기록했다(산업통상부, 2026-08-04). 같은 산업의 중소 제조기업 AI 활용률은 4.2%다(대한상공회의소 504개사, 2025-11).',
      '2027 스마트공장 「제조AI특화」는 500개사 규모·9개월·최대 2억 원이고, 접수는 2026-12-07부터 2027-01-06 17시까지다(중기부 공고 제2026-637호). Around X는 600억 원·400개사 내외, 2027년 2월 신청이다.',
      '60대 창업가 20명과 20대 대학생 22명이 AI 퍼실리테이터와 한 책상에 앉은 세대연합형 로컬창업교육에서 디지털 리터러시 평균은 2.607에서 4.250으로 올랐다(송인방 외, 2024 · n=42).',
      '3부는 논문을 통째로 읽는 대신 개념(C) 단위로 쪼개 읽는 법을 다룬다. 개념 하나 + 근거 + 경계조건 세 줄이면 다른 사람의 연구가 내 사업의 판단 도구가 된다.',
    ],

    figures: [
      {
        value: '30.1%',
        label: 'AI팩토리 42개 사업장 평균 생산성 향상',
        note: '산업통상부, 2026-08-04 · 지원 170여 곳 중 성과가 먼저 나타난 42곳',
      },
      {
        value: '4.2%',
        label: '중소 제조기업의 AI 활용률',
        note: '대한상공회의소 504개사 조사(2025-11) · 대기업 49.2%',
      },
      {
        value: '2.607→4.250',
        label: '세대연합 로컬창업교육의 디지털 리터러시 평균(사전→사후)',
        note: '송인방·박상혁·변충규·고세욱(2024), 《디지털산업정보학회 논문지》 20(4) · 참가 42명',
      },
      {
        value: '500개사',
        label: '2027 스마트공장 「제조AI특화」 지원 규모',
        note: '중소벤처기업부 공고 제2026-637호 · 총 지원예산 2,696억 원',
      },
    ],

    sections: [
      {
        no: '1부',
        title: 'AI·AX & 개인지식관리 — 지원사업·R&D 레이더 포함',
        strap: '성과의 근거, 확산의 병목, 그리고 지금 열려 있는 문을 같은 자리에 놓고 본다',
        lead:
          '제조 AI는 “될까”를 넘어 “얼마나”의 단계에 들어섰습니다. 다만 성과가 특정 공장의 담장 안에 머무는 동안, 나머지 공장은 여전히 사람의 눈과 손으로 버팁니다. 이번 주 1부는 세 개의 숫자, 한 개의 표준, 한 학기 수업 기록, 그리고 지금 접수 중인 두 개의 지원사업을 한자리에 놓습니다.',
        body: [
          '1부에서 확인하려는 것은 두 가지입니다. 첫째, 제조 AI의 성과가 실제로 얼마인가. 둘째, 그 성과가 왜 옆 공장으로 건너가지 않는가. 이 두 질문에 답하지 않으면 지원사업은 공고문이 되고, 수업은 도구 소개가 됩니다. 그래서 이번 호부터는 지원사업 소식을 1부 안으로 들여왔습니다. 기술의 성과와 그 성과를 살 돈과 사람이 같은 지면에서 만나야 판단이 서기 때문입니다.',
        ],
        cases: [
          {
            kicker: '제조 AI · 실측',
            title: '42개 공장의 성적표 — 생산성 30.1%, 불량률 15.5%',
            meta: '산업통상부 AI팩토리 선도 프로젝트 · 2026-08-04 업무보고',
            facts: [
              {
                text:
                  '170여 개 사업장의 AI 전환을 지원한 가운데, 먼저 착수해 성과가 나타난 42개 사업장을 점검한 결과 생산성은 평균 30.1% 높아지고 불량률은 평균 15.5% 낮아졌다.',
                source: '산업통상부, 2026-08-04',
              },
              {
                text:
                  '개별 사례도 공개됐다. 신한다이아몬드는 웨이퍼 연마 공정 소모품 자동검사로 품질검사 시간을 33% 줄였고, 아산성우하이텍은 전기차 배터리 무인 자율제조로 검사 시간을 90% 줄였다. 화신은 배터리 케이스 공정에 예지보전을 붙여 불량률을 20% 낮췄다.',
                source: '같은 자료',
              },
              {
                text:
                  '성과가 확인된 42곳은 지원 사업장 170여 곳의 약 4분의 1이고, 그 가운데서도 “성과가 먼저 나타난” 사업장이다.',
                source: '같은 자료 · 비율은 계산값',
              },
            ],
            views: [
              '이 숫자는 제조 AI의 효과를 증명하지만, 산업 전체의 평균이 되지는 않는다. 성과의 크기와 성과가 닿는 범위는 다른 질문이다.',
              '공통점은 “측정되는 공정”에서 시작했다는 것이다. 검사·용접·전력처럼 결과가 시간과 수치로 즉시 남는 자리부터 AI가 들어갔다.',
              '반대로 견적·정산·발주 판단·문서처럼 결과가 늦게, 또는 사람의 머릿속에만 남는 업무는 아직 비어 있다. 소상공인과 1인 기업에게는 이 빈자리가 더 크다.',
            ],
            line: '“성과는 측정되는 곳에서 먼저 나온다.”',
          },
          {
            kicker: '확산 격차',
            title: '대기업 49.2%, 중소기업 4.2% — 격차는 기술이 아니라 비용과 사람',
            meta: '대한상공회의소 504개 제조기업 조사(2025-11) · 언론 재인용',
            facts: [
              {
                text:
                  '국내 제조기업 82.3%가 AI를 경영에 활용하지 않는다고 답했다. 활용도는 대기업 49.2%, 중소기업 4.2%였다.',
                source: '대한상공회의소 조사(504개사, 2025-11) · 한국데이터경제신문 2026-10-05 재인용',
              },
              {
                text:
                  '도입하지 않는 이유로 투자 비용 부담 73.6%(중소기업 79.7%), AI 전문 인력 없음 80.7%가 꼽혔다. 도입 효과가 미미할 것이라는 응답(60.6%)이 효과가 클 것이라는 응답(39.4%)보다 많았다.',
                source: '같은 조사',
              },
            ],
            views: [
              '격차의 원인은 모델 성능이 아니다. 견적을 받을 사람, 데이터를 정리할 사람, 도입 후 예외를 처리할 사람이 없다는 문제다.',
              '그래서 지역 대학과 연구소의 쓸모는 “최신 모델 소개”가 아니라 “우리 공정의 어느 셀부터 손댈지”를 함께 정하는 일에 있다.',
            ],
          },
          {
            kicker: '지역 협력 · 성과공유회',
            title: '불량률 77.5%를 줄인 회사와, 그 옆에서 기술을 댄 지역 기업',
            meta: '중소벤처기업부 「모두의 AI+, 지역 주도 AI 전환 성과공유회」 · 2026-11-19, 청주',
            facts: [
              {
                text:
                  '대상을 받은 해농은 AI 비전검사로 품질 검사시간을 86% 단축하고 불량률을 77.5% 낮췄으며 생산효율이 47.6% 향상됐다.',
                source: '중소기업투데이 2026-11-19 · 중기부 발표',
              },
              {
                text:
                  '진양오일씰은 대구 지역 AI 기업 컴퓨터메이트와 협력해 시간당 생산량을 246개에서 295개로 19.9% 늘렸고, 검사 정확도는 82%에서 98%로, 제조원가는 5% 줄었다. 신규 인력 3명도 채용했다.',
                source: '같은 기사',
              },
              {
                text:
                  '케이와이는 빅웨이브에이아이와 함께 압축기 전력 최적화 AI 에이전트를 도입해 월 전력사용량을 60.3MWh에서 54.1MWh로 10.3% 줄였다. 생산성 6.0%, 시간가동률 9.6%가 함께 올랐다.',
                source: '같은 기사',
              },
            ],
            views: [
              '주목할 것은 알고리즘이 아니라 짝이다. 수요기업과 지역 공급기업이 몇 달 붙어 문제를 푸는 구조가 성과를 만들었다.',
              '지방정부가 공동 인프라와 인력 양성을 대는 방식은 우리가 지역에서 하려는 일과 같은 형태다. 다만 “지원사업이 있다는 걸 모르는 76.2%”를 어떻게 줄일지는 아래 지원사업 카드의 숙제로 남는다.',
            ],
          },
          {
            kicker: '표준 · 연결',
            title: 'MCP는 실험을 지나 운영 인프라로',
            meta: 'MCP 데브 서밋 2026(2026-08-13) · 연합뉴스(2026-12-08)',
            facts: [
              {
                text:
                  '앤트로픽이 2024년 11월 공개한 MCP는 2025년 12월 리눅스재단 산하 에이전틱 AI 재단(AAIF)에 기증됐고, 공개 MCP 서버는 1만 개를 넘어섰다. 챗GPT·제미나이·코파일럿 등이 채택했다.',
                source: '디지털데일리 2026-09-13',
              },
              {
                text:
                  '2026-08-13 MCP 데브 서밋에서 앤트로픽은 파이썬·타입스크립트·C# SDK의 월간 다운로드가 약 5억 건(전년 동기 13배), 누적 30억 6,000만 건이며 레지스트리 등록 항목이 2만 개를 넘었다고 밝혔다.',
                source: 'CIO 2026-08-18',
              },
              {
                text:
                  '2026-12-07(현지) 오픈AI·마이크로소프트·엔비디아·노션은 에이전트를 바꿔도 업무 맥락을 그대로 쓰도록 MCP·AGENTS.md·에이전트 스킬·에이전트 플러그인 등 기존 표준을 확대하자는 서한을 공개했다.',
                source: '연합뉴스 2026-12-08',
              },
            ],
            views: [
              '연결이 표준이 되면 경쟁의 축은 “어떤 모델을 쓰는가”에서 “무엇을 연결하고, 누가 승인하고, 무엇을 기록으로 남기는가”로 옮겨간다.',
              '권한과 기록 없는 연결은 자동화가 아니라 사고의 확장이다. 표준이 넓어질수록 사람의 승인 지점을 설계하는 일이 더 중요해진다.',
            ],
          },
          {
            kicker: '수업 기록 · PKM',
            title: '한 학기 동안 만든 것 — 원문·해석·산출물의 세 층',
            meta: '2026학년도 2학기 창업컨설팅연구(대학원) · 11회차 종강',
            facts: [
              {
                text:
                  '이 과목은 옵시디언과 Claude Code로 개인 연구공간을 세우고, 원문(_raw_)·지식(_wiki_)·산출물(outputs)의 3계층과 P(문헌)·E(경험)·C(개념) 노트를 쌓아 연구계획서까지 가는 구조로 운영됐다.',
                source: 'unxlab.org 수업 페이지, 2026',
              },
              {
                text:
                  '교재 코퍼스로는 이명관 박사와 함께 쓴 『AI 창업 퍼실리테이터』(커뮤니케이션북스, 2026)를 공통 원문으로 썼다. 중간고사는 구축한 LLM Wiki와 연구 에이전트, 기말고사는 그 체계로 쓴 연구계획서를 봤다.',
                source: '같은 페이지 · 강의 교안',
              },
              {
                text:
                  '인용 원문·AI 생성 요약·본인 해석의 구분과 원문 대조가 평가 기준이었다. 구조와 근거는 ingest·query·lint 세 루틴으로 학기 내내 점검했다.',
                source: '같은 페이지',
              },
            ],
            views: [
              '기업 AX와 개인 PKM은 같은 문제를 다룬다. 자료를 검증 가능한 지식으로 바꾸는 규율이 없으면 AI는 일을 빠르게 하되 신뢰는 느리게 만든다.',
              '수업에서 가르친 것은 도구가 아니라 승인 구조다. 무엇을 AI가 쓰고 무엇을 사람이 확인하는지 정하지 않으면, 기록은 자산이 아니라 부채가 된다.',
              '3부는 이 수업의 C노트를 신문 독자에게 풀어 놓은 지면이다. 개념을 한 단위씩 남기는 습관이 왜 실무에서 곧바로 쓰이는지 이어진다.',
            ],
          },
          {
            kicker: '지원사업 레이더 · 2027',
            title: '지금 열려 있는 문 — 스마트공장 12월 7일~1월 6일, Around X는 2월',
            meta: '중소벤처기업부 공고 제2026-637호(2026-11-23) · 제2026-667호(2026-12-11) · 중소기업중앙회 조사(2026-06-09)',
            facts: [
              {
                text:
                  '2027년 스마트공장 구축지원사업은 정부일반형·제조AI특화·자율형공장·상생형 AX선도모델 4개 사업을 한 공고로 통합했고, 총 지원예산은 2,696억 원이다. 신청은 2026-12-07(월)~2027-01-06(수) 17:00, 스마트공장 사업관리시스템(smart-factory.kr) 온라인 접수다.',
                source: '중소벤처기업부 공고 제2026-637호, 2026-11-23',
              },
              {
                text:
                  '제조AI특화는 500개사 규모로 AI공장구축은 9개월·최대 2억 원, 데이터 수집·검증 유형은 6개월·최대 5천만 원이다. 지원비율은 50~70%로 지역별 차등이며 AAS(제조데이터표준) 적용이 필수다. 2027년부터는 주관기관을 선택해 신청하고 한 기업은 한 사업만 수행하며, 제조DX멘토단 구축지도가 필수다.',
                source: '같은 공고',
              },
              {
                text:
                  'Around X(글로벌 기업 협업 프로그램)는 600억 원 규모 400개사 내외로 2027년 2월 K-Startup에서 접수한다. 신산업 분야는 업력 10년 이내가 기준이고, 기존 17개 협력사에 르노(자동차)·핀칸티에리(조선)를 추가할 예정이라고 공고에 적혀 있다.',
                source: '같은 공고',
              },
              {
                text:
                  '2027년 중소기업 수출지원사업 통합공고는 중소기업 11개·창업기업 4개·소상공인 2개, 모두 17개 사업이며 정부지원 비율은 40~80%다. 세부 내용은 사업별 모집공고에서 다시 확인해야 한다.',
                source: '중소벤처기업부 공고 제2026-667호, 2026-12-11',
              },
              {
                text:
                  '소상공인 500개사 조사에서 디지털 도구 활용은 80.0%였지만 수준은 기초·입문이 83.3%였다. AI 재고관리·자동발주는 3.3%, 가격 최적화는 2.2%였고, 정부 지원사업 참여 경험은 3.2%에 그쳤다. 미참여 이유는 76.2%가 “지원사업이 있다는 사실을 몰랐다”였다.',
                source: '중소기업중앙회 조사(2026-06-09 발표) · 연합뉴스',
              },
            ],
            views: [
              '공고를 읽을 때 먼저 볼 것은 지원금이 아니라 기준이다. AAS 의무, 데이터 수집·검증 단계, 주관기관 선택, 한 사업만 수행 — 이 네 줄이 사업계획서의 뼈대를 정한다.',
              '제조AI특화는 “데이터가 이미 있는 기업”과 “사전 검증이 필요한 기업”을 나눈다. 후자는 6개월·5천만 원으로 시작해 다음 단계에서 다시 평가를 받는다. 연계가 자동이 아니라는 점이 일정 설계를 좌우한다.',
              '경남권 지원비율은 공고가 말하는 50~70% 구간 안에서 지역별 차등이 적용된다. 진주·사천·창원의 정확한 비율은 공고 [참고2]와 주관기관 안내로 확인해야 한다. 이 신문은 확인되지 않은 비율을 단정하지 않는다.',
              '레이더의 진짜 표적은 76.2%다. 지원이 있다는 걸 모르는 사람에게 공고문을 더 잘 쓰는 것으로는 닿지 않는다. 공고를 “우리 공장의 언어”로 번역하는 일이 먼저다.',
            ],
            line: '“지원금보다 기준을 먼저 읽어야 사업계획서의 뼈대가 선다.”',
          },
        ],
        closing:
          '1부의 결론은 짧습니다. 성과는 측정되는 곳에서 먼저 나고, 확산은 기록되는 곳에서만 다음 공장으로 건너갑니다. 그리고 그 기록과 승인을 만드는 사람은 아직 공장 안에 있습니다.',
      },

      {
        no: '2부',
        title: '지역창업 & 『AI 창업 퍼실리테이터』',
        strap: '상혁 님이 직접 쓴 글 두 편, 그리고 이명관 박사와 함께 쓴 책 세 장',
        lead:
          '이번 2부는 상혁 님이 네이버 블로그(blog.naver.com/gisoopa)에 직접 공개한 글 두 편과, 이명관 박사와 함께 쓴 『AI 창업 퍼실리테이터』(커뮤니케이션북스, 2026 · AI문고)에서 가져왔습니다. 블로그는 지역을 보는 문법을, 책은 그 문법이 교육 현장에서 어떻게 작동하는지를 맡습니다.',
        body: [
          '블로그 두 편은 층이 다릅니다. 한 편은 정책이 쓰는 언어를 의심하고, 한 편은 진주에서 실제로 사업을 하는 사람의 말을 기록했습니다. 책 세 장은 그 두 편 사이에 놓입니다. 교집합에서 창의가 나오는 구조(1장), 결핍을 비용이 아니라 구조로 읽는 법(2장), 그리고 AI가 사람의 자리를 대체하지 않고 증폭한다는 경계(4장)입니다.',
          '세 재료를 겹쳐 놓으면 같은 문장이 남습니다. 지역은 이름이나 이미지가 아니라 관계와 거래의 흔적이고, AI는 그 흔적을 더 빨리 펼쳐 주는 동료이되 책임의 자리는 넘겨받지 않습니다.',
        ],
        cases: [
          {
            kicker: '지역 정책 · 비판',
            title: '힙한 거리 처방전이 독이 되는 이유 — 상징자본과 경제·사회자본',
            meta:
              '상혁 님 블로그 「힙하다는 말이 어떻게 지역을 죽이는가」(2025-09-25) · blog.naver.com/gisoopa/224021045756',
            facts: [
              {
                text:
                  '글은 ‘로컬 핫플’ 조성이 지역소멸의 처방처럼 유행하는 현상을 부르디외의 개념으로 설명한다. 미디어와 정책이 주입한 “힙하다”는 상징자본이고, 지역에 실제로 필요한 것은 임대료 안정과 꾸준한 매출 같은 경제자본, 주민과 상인이 서로 돕는 사회자본이라고 적었다.',
                source: '「힙하다는 말이 어떻게 지역을 죽이는가」(2025-09-25)',
              },
              {
                text:
                  '카페거리의 몰락을 네 단계로 정리했다. ① 낭만 — 저렴한 임대료를 찾아 젊은 창업가가 연다 ② 유입 — SNS와 미디어로 핫플이 되며 외부 방문객과 자본이 몰린다 ③ 폭등 — 건물주가 바뀌고 임대료가 올라 원조 크리에이터가 떠난다 ④ 소멸 — 프랜차이즈나 공실이 남고 원주민도 생활비 상승에 밀려난다.',
                source: '같은 글',
              },
              {
                text:
                  '도시재생과 로컬 크리에이터 지원 사업의 자금이 단기 성과를 포장하고 ‘힙한’ 이미지를 만드는 데 쓰이면, 그 선의가 부동산 투기꾼에게 보내는 투자 신호가 될 수 있다고 지적했다.',
                source: '같은 글',
              },
            ],
            views: [
              '이 비판은 지역을 팔 이미지로 보는 순간 무엇이 사라지는지 정확히 짚는다. 조명만으로는 무대를 지킬 수 없다.',
              '대안도 같은 글에 있다. 안정된 임대료와 지역 안에서 도는 자본, 주민과 상인의 연대, 그리고 지역 대학·기업 같은 앵커 기관의 실제 구매력이다.',
            ],
            line: '“지역은 이미지를 팔아 생존하지 않는다. 지역을 살리는 힘은 눈에 보이는 상징이 아니라, 보이지 않는 구조에 있다.”',
          },
          {
            kicker: '진주 · 로컬 창업 현장',
            title: '로컬 창업은 꿰는 일이다 — 여행사 대표 양정숙이 만든 70여 개의 프로그램',
            meta:
              '상혁 님 블로그 「로컬 창업은 꿰는 일이다 — 진주 아름다운동행 양정숙」(2026-07-11) · 2026-06-25 진주시지식산업센터 인터뷰(면담: 박상혁)',
            facts: [
              {
                text:
                  '㈜아름다운동행 양정숙 대표는 아버지에게 물려받은 아웃바운드 여행업을 25년째 해오고 있고, 코로나로 해외여행이 멈춘 2020년 2월 부가세 신고 매출은 1만 원이었다고 말했다.',
                source: '인터뷰 기록, 「로컬 창업은 꿰는 일이다」(2026-07-11)',
              },
              {
                text:
                  '같은 해 관광두레에 선정되며 로컬 관광을 시작했고, 로컬 프로그램을 70여 개 만들었으며 향유 인원은 누적 약 1만 3천 명이라고 밝혔다. 진주성 호롱불 밤마실, 무장애 여행 브랜드 ‘특별한 애인’, 로컬 관광 브랜드 ‘폴링인 진주’, 미식 여행 ‘면식범’, 진주 사투리 세계 선수권 대회 등이 그 목록에 있다.',
                source: '같은 인터뷰 · 대표 진술',
              },
              {
                text:
                  '매출이 바닥이던 2020년, 문체부의 국내여행 할인 지원이 열리자 무장애 여행 1박 2일 프로그램으로 단체여행이 허용된 3주 동안 매출 1억 5천만 원을 올렸다고 말했다.',
                source: '같은 인터뷰 · 대표 진술',
              },
              {
                text:
                  '협업은 평소 지역 사람들의 이력을 살펴두었다가 프로그램이 생기면 제안하는 방식이라고 설명했다. 50년이 넘은 극단과는 콘텐츠는 극단이, 모객·음향·이동·관광객 운영은 회사가 맡아 진주성을 걷는 야간 도보 공연 ‘스테이지 온 진주’를 만들었다.',
                source: '같은 인터뷰',
              },
              {
                text:
                  '목표는 업계 1등이 아니라 3등이라고 말했다. 서울·부산에서 경쟁하지 않고, 5년 뒤에는 직원이 한 달씩 쉬어 갈 해외 거점을 두는 꿈을 이야기했다.',
                source: '같은 인터뷰',
              },
            ],
            views: [
              '이 인터뷰에서 남는 것은 매출 곡선이 아니라 문장이다. “로컬은 하드웨어가 아니라 소프트웨어”, “사람이 로컬이다”.',
              '무장애를 기본값으로 두는 설계는 비용이 아니라 시장을 넓히는 결정이었다. 3주 1억 5천만 원은 그 결정이 위기의 회사를 일으켜 세운 기록으로 읽힌다.',
              '혼자 하면 2억짜리 용역이 최대지만 셋이 모이면 20억·30억짜리 일도 지역이 해낼 수 있다는 계산은, 연대를 감성 구호가 아니라 수주 구조의 문제로 놓는다.',
            ],
            line: '“로컬은 하드웨어가 아니라 소프트웨어다. 사람이 로컬이다.”',
          },
          {
            kicker: '책 · 1장 교집합',
            title: '창의는 혼자 떠오르지 않는다 — AI가 교집합의 너비를 넓히는 네 가지 결',
            meta: '『AI 창업 퍼실리테이터』 1장(박상혁·이명관, 커뮤니케이션북스, 2026) · 세대연합형 로컬 창업 부트캠프',
            facts: [
              {
                text:
                  '책은 1박 2일 세대연합형 로컬 창업 부트캠프에 경험과 자본은 있지만 디지털 도구가 낯선 60대 전후 창업가(이노베이터) 20명과, 도구는 빠르지만 사업 경험이 적은 20대 대학생(서포터즈) 22명이 한 책상에 앉았다고 기록한다. 두 집단은 각자 상대의 결핍을 정확히 갖고 있었다.',
                source: '『AI 창업 퍼실리테이터』 1장',
              },
              {
                text:
                  '사전·사후 설문에서 디지털 리터러시 평균은 2.607에서 4.250으로, 협업 및 의사소통은 3.660에서 4.392로, 창업의지는 3.577에서 4.119로 올랐다. 모두 통계적으로 유의한 변화였다.',
                source: '송인방·박상혁·변충규·고세욱(2024), 《디지털산업정보학회 논문지》 20(4), 149~161쪽',
              },
              {
                text:
                  '흥미로운 것은 만족도였다. 이노베이터 집단의 팀활동 만족도 평균 4.662가 서포터즈 집단 4.431보다 높았다. 새 도구를 즐기는 쪽이 아니라 경험이 쌓인 쪽이 다른 세대와 만나는 일에서 더 큰 가치를 보고했다.',
                source: '같은 논문 · 『AI 창업 퍼실리테이터』 1장',
              },
              {
                text:
                  '한 학기 39명의 학생 응답 분석에서 학생들은 AI를 네 가지 결로 부리고 있었다. ① 발산 — 아이템 후보군을 빠르게 펼치기 ② 구조화 — 흩어진 메모를 STP·페르소나 틀에 끼우기 ③ 언어화 — 막연한 가치 제안을 문장으로 빚기 ④ 관점 전환 — 다른 모델·다른 각도의 피드백으로 판단 재료 얻기.',
                source: '『AI 창업 퍼실리테이터』 1장',
              },
            ],
            views: [
              '교집합은 비슷한 사람끼리 빨리 합의하는 자리가 아니다. 서로 다른 사람이 쉽게 합의하지 못하는 데서 시작하고, 창의는 그 불편함을 통과할 때 생긴다.',
              'AI는 교집합의 한 칸을 새로 차지하는 것이 아니라 기존 칸들의 너비를 한 뼘씩 넓히는 자리다. 발산·구조화·언어화·관점 전환은 AI가 강하게 보완하는 영역이고, 방향·응원·마무리는 사람의 일로 남는다.',
              '그래서 AI를 회의에 앉히는 일은 일을 떠넘기는 행위가 아니라 사람과 사람의 만남을 더 깊게 만드는 행위에 가깝다.',
            ],
            line: '“AI는 교집합의 빈칸을 차지하지 않는다. 이미 있던 칸들의 너비를 넓힌다.”',
          },
          {
            kicker: '책 · 2장 결핍',
            title: '빈 점포는 누구에게는 쇠퇴, 누구에게는 실험 공간 — 결핍을 구조로 읽기',
            meta: '『AI 창업 퍼실리테이터』 2장 · 시스템 사고와 Cynefin 프레임',
            facts: [
              {
                text:
                  '책은 지역의 결핍을 다섯 층으로 나눈다. ① 인구의 결핍 — 사람이 줄고 특정 세대가 빠져나가 소비와 노동의 균형이 흔들린다 ② 공간의 결핍 — 빈 점포·유휴공간처럼 자리는 남았지만 쓰임이 사라진다 ③ 서비스의 결핍 — 대도시에서 당연한 배달·돌봄·문화·교육·이동이 드물거나 멀다 ④ 관계의 결핍 — 자원은 있지만 연결되지 않고 기관이 창업가의 언어로 번역되지 않는다 ⑤ 이야기의 결핍 — 오래된 자원이 왜 지금 필요한지 설명하는 문장이 없다.',
                source: '『AI 창업 퍼실리테이터』 2장',
              },
              {
                text:
                  '진단 도구로 Cynefin 프레임을 쓴다. 문제를 단순·복합·복잡·혼돈의 네 영역으로 가르는데, 지방 소멸·고령화·청년 유출 같은 지역 문제는 대부분 복잡 영역에 속한다. 정답을 미리 알기 어렵고, 같은 처방이 어떤 도시에서는 통하고 다른 도시에서는 통하지 않는다.',
                source: '같은 장 · Snowden, Nachbagauer(2021)',
              },
              {
                text:
                  '같은 결핍도 비용표로 보면 채워야 할 빈 칸이 되고, 구조도로 보면 다음 사업의 신호가 된다. 이 시선의 옮김을 책은 DINO CAMP에서 한 팀이 ‘진주의 콩’을 두고 새 사업의 출발점에 도달한 30분으로 보여 준다.',
                source: '같은 장',
              },
            ],
            views: [
              '“인구 5만 명 도시의 빈 점포는 누구에게는 도시의 쇠퇴이고, 누구에게는 낮은 임대료로 실험할 수 있는 공간이다.” 평가가 갈리는 까닭은 시선의 위치에 있다.',
              '실무에서는 이 다섯 층이 사업계획서의 문제 정의를 대신한다. “지역이 어렵다”는 문장 대신, 어느 층의 결핍을 어떤 근거로 채우는지 적는 순간 계획서의 뼈대가 바뀐다.',
              '다만 복잡 영역의 문제에는 정답이 없다. 그래서 계획서에는 “무엇을 만들겠다”보다 “무엇을 먼저 확인하고, 틀리면 어떻게 접을 것인가”가 함께 있어야 한다.',
            ],
          },
          {
            kicker: '책 · 4장 경계',
            title: '대체가 아니라 증폭 — 협업 준노드의 세 경계',
            meta: '『AI 창업 퍼실리테이터』 4장 · DINO CAMP(멘토 4명, 8개 팀 38명)',
            facts: [
              {
                text:
                  'DINO CAMP에서는 멘토 4명이 8개 팀 38명의 토론을 도왔지만 모든 팀의 모든 막힘에 닿을 수 없었다. 그 빈자리에 AI가 들어왔고, AI 리터러시 평균은 3.447에서 4.276으로, 기회발견능력은 3.506에서 4.315로, 협력적 자기조절능력은 3.855에서 4.473으로 올랐다(모두 p<.001).',
                source: '이명관·박상혁·변충규·송인방(2026), 《한국창업학회지》 21(1), 23~55쪽',
              },
              {
                text:
                  '책은 이 숫자를 “AI가 퍼실리테이터를 대신했다”는 뜻으로 읽지 말라고 못 박는다. AI가 발산과 반복의 일부를 맡았기 때문에 사람 퍼실리테이터가 분위기를 보고, 질문의 방향을 잡고, 막힌 학생에게 다시 시도할 힘을 주는 일에 집중할 수 있었다.',
                source: '『AI 창업 퍼실리테이터』 4장',
              },
              {
                text:
                  'AI를 ‘협업 준노드(quasi-node)’로 부른다. 동료처럼 같은 대화에 참여하지만 학습자의 질문 없이 스스로 토론을 시작하지 않고, 자신이 만든 산출물에 책임을 지지도 않는다. 그래서 세 가지 경계가 필요하다. 개시의 경계(사람이 질문을 연다), 판단의 경계(어느 답이 지금 이 팀의 맥락에 맞는지는 사람이 정한다), 책임의 경계(산출물을 사업계획서와 실행으로 옮기는 책임은 사람에게 있다).',
                source: '같은 장 · Seeber et al.(2020)',
              },
            ],
            views: [
              '결과물이 매끄러울수록 퍼실리테이터는 더 조심해야 한다. 말은 좋아졌지만 생각은 깊어졌는가, 문장은 정리됐지만 팀의 합의는 만들어졌는가.',
              'AI가 좋은 슬로건을 만들았다고 사업 방향이 정해진 것은 아니고, 고객 페르소나를 제시했다고 실제 고객이 검증된 것도 아니다. 이 세 경계가 흐려지면 AI는 파트너가 아니라 핑계가 된다.',
              '1부의 4.2%가 움직이지 않는 이유도 여기와 만난다. 도입을 막는 것은 모델이 아니라 “이 팀에 지금 이 말이 맞는가”를 판단할 사람의 부재다.',
            ],
            line: '“AI는 많이, 빨리, 지치지 않고 펼친다. 사람은 지금 이 팀에 필요한 것이 무엇인지 고른다.”',
          },
        ],
        closing:
          '블로그 두 편과 책 세 장의 공통점은 하나입니다. “지역”은 브랜드나 이미지가 아니라 관계와 거래의 흔적이고, 그 흔적을 남기는 일은 결국 사람입니다. AI는 그 사람의 손이 닿지 않던 자리를 펼쳐 줄 뿐, 책임의 자리까지 대신 앉지는 않습니다.',
      },

      {
        no: '3부',
        title: '논문 그래픽뷰 · C 단위로 읽기',
        strap: '한 편을 통째로 외우지 말고, 개념 하나씩 뜯어 내 사업의 판단 도구로 바꾼다',
        lead:
          '논문을 읽어도 남는 것이 없다는 말은 대학원 연구실에서 가장 자주 나오는 말입니다. 이번 3부는 그 이유를 독자 눈높이에서 풀고, 상혁 님이 수업에서 쓰는 “그래픽뷰 · C 단위” 읽기법을 세 줄 양식으로 정리합니다.',
        body: [
          '논문을 처음부터 끝까지 읽는 방식은 저자의 논리를 따라가는 데는 좋습니다. 그러나 창업가나 실무자에게 필요한 것은 저자의 결론이 아니라, 내 문제에 다시 쓸 수 있는 부품입니다. 논문 한 편은 대개 개념 3~5개로 이루어져 있고, 나머지는 그 개념을 지지하는 근거와 조건입니다. 그래서 읽는 단위를 바꿉니다. 한 편이 아니라 개념 하나. 이것이 C 단위입니다.',
          'C는 Concept, 곧 개념입니다. 상혁 님이 2026년 2학기 창업컨설팅연구에서 쓴 정의는 이렇습니다. “C_ 개념·주장 노트는 여러 근거를 비교해 재사용 가능한 개념·명제·경계조건으로 추상화한다. 작성 단위는 개념 또는 주장 1개다.” 근거는 문헌(P)과 경험(E)에서 모으고, 개념은 C에서 종합합니다. 논문 한 편을 P노트로 한 장 남기고, 그 안에서 건진 개념을 C노트로 하나씩 떼어 놓는 구조입니다.',
          '여기서 ‘그래픽뷰’는 논문을 한 장의 그림으로 다시 그려 보는 일입니다. 논문의 목차를 그대로 옮기는 요약이 아니라, 개념을 동그라미(노드)로 놓고 개념 사이의 관계를 화살표(엣지)로 잇고, 각 동그라미 아래에 “이 개념이 참이 되는 조건”을 한 줄 적는 방식입니다. 활자로 빽빽한 논문이 지도 한 장으로 바뀌면, 내 사업의 어느 지점에 어떤 부품을 꽂을지가 눈에 보이기 시작합니다.',
        ],
        points: [
          {
            title: '비유 ① 여행기와 핀 — 읽은 것을 지도 위에 꽂아 두기',
            body:
              '논문은 한 편의 여행기입니다. 읽는 동안은 생생하지만 덮으면 남는 것이 없습니다. C 단위는 그 여행기에서 “다시 찾아갈 만한 곳”에 핀을 꽂는 일입니다. 핀마다 세 줄을 적습니다. 무엇을 보았나(개념), 왜 그런가(근거), 어떤 조건에서만 그런가(경계조건). 핀이 다섯 개쯤 꽂히면 다음 논문을 읽을 때 새 핀이 기존 핀과 어떻게 이어지는지가 보입니다. 이것이 지식이 쌓인다는 말의 실제 모습입니다.',
          },
          {
            title: '비유 ② 요리책 통째 외우기와 레시피 카드',
            body:
              '요리책을 통째로 외우는 사람은 없습니다. 필요한 요리를 카드 한 장으로 옮겨 적고, 내 냉장고 사정에 맞게 고칩니다. 논문도 같습니다. “이 연구는 A 조건에서 B 효과가 있었다”를 카드 한 장으로 옮기면, 내 상황이 A에 해당하는지부터 확인하게 됩니다. 통째로 읽으면 결론만 남고, 카드로 옮기면 조건이 남습니다. 실무에서 사고를 막는 것은 결론의 부재가 아니라 조건의 착각입니다.',
          },
          {
            title: '실제 C 개념 ① 「협업 준노드」 — 이번 호 2부의 책에서',
            body:
              '정의 — AI는 같은 대화에 참여하는 동료이되, 스스로 토론을 시작하지 않고 산출물의 책임도 지지 않는 자리에 있다. 근거 — DINO CAMP에서 AI 리터러시 3.447→4.276, 기회발견능력 3.506→4.315로 올랐지만, 그 상승은 사람 퍼실리테이터가 방향·응원·마무리에 집중할 수 있었기 때문에 가능했다(이명관 외, 2026). 경계조건 — 개시·판단·책임의 세 경계가 지켜질 때만 이 개념이 성립한다. 경계가 흐려지면 AI는 파트너가 아니라 핑계가 된다. 오늘 쓸 자리 — 도구 도입 회의에서 “누가 승인하고, 누가 기록을 남기고, 실패했을 때 누가 책임지는가”를 먼저 정하는 안건으로 쓴다.',
          },
          {
            title: '실제 C 개념 ② 「결핍의 다섯 층」 — 같은 책 2장에서',
            body:
              '정의 — 지역의 결핍은 인구·공간·서비스·관계·이야기의 다섯 층으로 나뉘고, 같은 결핍도 비용표로 보면 빈 칸이, 구조도로 보면 신호가 된다. 근거 — Cynefin 프레임에서 지방 소멸·고령화 같은 문제는 대부분 복잡 영역에 속하고, 같은 처방이 지역마다 통하지 않는다는 진단(『AI 창업 퍼실리테이터』 2장). 경계조건 — 복잡 영역의 문제에는 정답이 없으므로, 계획서에는 “무엇을 만들겠다”보다 “무엇을 먼저 확인할 것인가”가 함께 있어야 한다. 오늘 쓸 자리 — 사업계획서의 문제 정의를 다섯 층으로 나눠 적고, 가장 근거가 약한 층 하나를 이번 주에 확인할 질문으로 바꾼다.',
          },
          {
            title: 'C 단위 3줄 양식 — 오늘부터 쓸 수 있는 카드',
            body:
              '① 개념 한 줄: “___은/는 ___이다.” (정의) ② 근거 두 개: 문헌 1개(P)와 내 경험 1개(E)를 나란히 적는다. ③ 경계조건 한 줄: “이 개념은 ___일 때만 참이다.” 여기에 한 줄을 더 붙이면 실무 도구가 됩니다. ④ 오늘 쓸 자리: “이번 주 ___ 회의에서 ___를 물어본다.” 개념이 행동으로 바뀌는 지점이 이 마지막 줄입니다.',
          },
          {
            title: '주의 — AI 요약으로 C를 만들면 C가 아니라 소문이 된다',
            body:
              'C노트는 AI가 요약해 준 문장을 옮겨 적는 것으로 완성되지 않습니다. 원문 대조 없이 만들어진 개념은 경계조건이 빠지고, 빠진 경계조건은 현장에서 그대로 사고가 됩니다. 수업에서도 인용 원문·AI 요약·본인 해석을 구분해 기록하는 것을 평가 기준으로 삼았습니다. 재질문하고, 조건을 붙이고, 다른 자료와 교차검증하는 세 가지 연습이 C노트의 품질을 결정합니다.',
          },
        ],
        closing:
          '3부의 결론도 짧습니다. 논문은 읽는 것이 아니라 뜯어 쓰는 것이고, 뜯는 최소 단위가 개념(C)입니다. 개념 하나에 근거 둘과 경계조건 하나가 붙으면, 남의 연구가 내 사업의 판단 도구가 됩니다.',
      },

      {
        no: '4부',
        title: '이번 주의 인사이트 · 수업/사업 연결점',
        strap: '네 재료를 한 줄로 묶고, 다음 학기와 다음 사업으로 넘긴다',
        lead:
          '성과는 측정되는 곳에서 먼저 나고, 확산은 사람의 자리에서 결정됩니다. 그 자리를 만드는 일이 교육이고, 그 자리를 남기는 일이 기록입니다.',
        body: [
          '이번 주 네 재료는 서로 다른 층을 말합니다. 1부는 기술이 어디까지 갔고 어디서 막히는지, 2부는 그 막힌 자리에서 사람이 무엇을 하는지, 3부는 그 사람의 판단을 어떤 단위로 남길 것인지를 보여줍니다.',
          '겹치는 지점은 “측정”과 “기록”입니다. 불량률·검사시간·매출과 참여 인원·재구매율·임대료 — 숫자로 남는 것만 다음 판단의 근거가 됩니다. 그리고 숫자만으로는 다음 사람에게 건너가지 않습니다. 개념과 경계조건으로 정리해 두어야 두 번째 공장, 두 번째 지역, 두 번째 학기가 같은 시행착오를 반복하지 않습니다.',
          '다음 호에서는 2027 스마트공장 접수에서 실제로 걸리는 지점(데이터 검증 단계, 주관기관 선택, 멘토단 자부담)을 다룹니다. 3부는 독자 질문을 받아 실제 논문 한 편을 C 단위로 뜯는 예시를 이어 갑니다.',
        ],
        closing:
          '이 신문의 편집 원칙도 같습니다. 확인된 사실에는 출처와 연도를 붙이고, 해석은 해석이라고 밝히고, 확인되지 않은 것은 확인되지 않았다고 씁니다.',
      },
    ],

    insight: {
      line: '확산은 사람의 자리에서 결정되고, 그 자리는 개념 단위의 기록으로 남는다.',
      body: [
        '수업은 그 기록을 만드는 훈련입니다. 2026년 2학기 창업컨설팅연구는 『AI 창업 퍼실리테이터』를 공통 코퍼스로 삼아 원문·해석·산출물의 3계층과 P·E·C 노트로 11회차를 마쳤습니다. 2027학기에는 같은 구조에 지역 현장 기록(변방의 북새통 인터뷰와 로컬 탐방기)을 E노트로 붙여, 학생이 자기 연구문제로 가져가게 할 계획입니다.',
        '사업은 그 기록을 쓰는 일입니다. 언엑스랩은 제조 AX 실증에서 같은 원칙을 씁니다. 먼저 집계 기준을 맞추고, 그다음 도구를 붙입니다. 도구를 먼저 붙이면 매끄러운 보고서는 나오지만 현장의 예외는 사라집니다.',
      ],
      links: [
        {
          label: '2026-2 창업컨설팅연구 · 공개 강의안',
          href: '/ko/teaching/2026-fall-consulting-research/',
          note: '3계층 구조와 C·P·E 노트, 11회차 흐름',
        },
        {
          label: '창업대학원 2027 추가모집',
          href: '/ko/academics/entrepreneurship/#gsb-2027',
          note: '접수 2027-01-04 09:00~01-08 16:00 · 서류심사 01-19 · 면접 없음',
        },
        {
          label: '연구·프로젝트',
          href: '/ko/research/',
          note: '지역혁신·창업생태계 연구와 DINO Engineering',
        },
      ],
    },

    note: {
      title: '편집자 노트 — 이 신문이 사실과 해석을 나누는 방식',
      body: [
        '확인된 사실에는 출처와 연도를 붙였습니다. 해석은 “해석·관점”으로 표시하고, 누가 해석했는지(현장에서 나온 진술인지, 이 신문의 판단인지)를 문장 안에서 구분했습니다.',
        '2부의 근거는 두 곳입니다. 상혁 님이 직접 쓰고 네이버 블로그에 공개한 글 원문, 그리고 이명관 박사와 함께 쓴 『AI 창업 퍼실리테이터』(커뮤니케이션북스, 2026) 원고와 그 근거 논문입니다. 인터뷰에서 대표가 한 진술은 장부 확인을 뜻하지 않으므로, 진술과 확인된 기록을 문장에서 구분했습니다.',
        '고객 컨설팅·멘토링 사례는 비밀유지 대상이므로 고객사명·과업·계약·장부 수치를 싣지 않았습니다. 확인되지 않은 수치와 출처는 쓰지 않았고, 비율·합계 가운데 계산으로 얻은 값은 “계산값”이라고 표시했습니다.',
        '이 신문은 2026-12-16부터 매주 수요일 한 호씩 발행합니다. 지난 호는 주소가 `/weekly/`로 바뀌었고, 옛 `/daily/` 주소는 자동으로 넘어갑니다.',
      ],
    },

    sources: [
      {
        group: '정부·공공',
        items: [
          {
            label: '산업통상부, 「AI 전환 사업장 생산성 30%↑ 불량률 16%↓」(2026-08-04)',
            href: 'https://www.motir.go.kr/kor/article/ATCL8764a1224/155119198/view',
          },
          {
            label: '중소벤처기업부, 2027년 스마트공장 구축지원사업 모집공고(제2026-637호, 2026-11-23)',
            href: 'https://www.bizinfo.go.kr/sii/siia/selectSIIA200Detail.do?pblancId=PBLN_000000000128085',
          },
          {
            label: '중소벤처기업부, 2027년 중소기업 수출지원사업 통합공고(제2026-667호, 2026-12-11)',
            href: 'https://www.mss.go.kr/site/smba/ex/bbs/View.do?bcIdx=1073228&cbIdx=310',
          },
        ],
      },
      {
        group: '보도',
        items: [
          {
            label: '연합뉴스, 「소상공인 10명 중 8명 AI 쓴다지만…대부분 기초·입문 단계」(2026-06-09)',
            href: 'https://www.yna.co.kr/view/AKR20260609042700030',
          },
          {
            label: '중소기업투데이, 「AI로 불량률 77.5% 줄인 해농…AX 우수사례 대상」(2026-11-19)',
            href: 'http://www.sbiztoday.kr/news/articleView.html?idxno=27493',
          },
          {
            label: 'CIO, 「MCP, 실험을 넘어 운영 인프라로」(2026-08-18)',
            href: 'https://www.cio.com/article/4210824',
          },
          {
            label: '연합뉴스, 「오픈AI·MS·엔비디아, AI에이전트간 데이터 호환 연합」(2026-12-08)',
            href: 'https://www.yna.co.kr/view/AKR20261208015600009',
          },
          {
            label: '디지털데일리, 「AI와 기업 시스템 잇는 공통 언어…MCP 생태계 확산」(2026-09-13)',
            href: 'https://www.ddaily.co.kr/page/view/2026091116525012011',
          },
          {
            label: '한국데이터경제신문, 제조 AI 도입 심층리포트 — 대한상의 504개사 조사 재인용(2026-10-05)',
            href: 'https://www.dataeconomy.co.kr/news/articleView.html?idxno=42981',
          },
        ],
      },
      {
        group: '책·논문',
        items: [
          {
            label: '박상혁·이명관, 『AI 창업 퍼실리테이터』, 커뮤니케이션북스, 2026 (AI문고)',
          },
          {
            label: '송인방·박상혁·변충규·고세욱, 「세대연합형 로컬창업교육에서 생성형 AI 퍼실리테이터의 활용 효과 분석」, 《디지털산업정보학회 논문지》 20(4), 2024',
            href: 'https://www.kci.go.kr/kciportal/ci/sereArticleSearch/ciSereArtiView.kci?sereArticleSearchBean.artiId=ART003149536',
          },
          {
            label: '이명관·박상혁·변충규·송인방, 「AI 기반 실행학습을 통한 창업교육 프로그램의 운영과 개선에 관한 실행연구: DINO CAMP 사례」, 《한국창업학회지》 21(1), 2026',
          },
        ],
      },
      {
        group: '블로그 원문 (blog.naver.com/gisoopa)',
        items: [
          {
            label: '「힙하다는 말이 어떻게 지역을 죽이는가」(2025-09-25)',
            href: 'https://blog.naver.com/gisoopa/224021045756',
          },
          {
            label: '「로컬 창업은 꿰는 일이다 — 진주 아름다운동행 양정숙」(2026-07-11)',
            href: 'https://blog.naver.com/gisoopa/224342988713',
          },
        ],
      },
      {
        group: '사이트',
        items: [
          { label: 'unxlab.org 수업·연구·창업대학원 안내(2026)', href: 'https://unxlab.org/ko/' },
        ],
      },
    ],
  },

  en: {
    label: 'Weekly launch issue · No. 1',
    headline: 'Technology amplifies. Diffusion is decided where people stand.',
    deck:
      'Manufacturing AI now has measured results, but those numbers do not cross the factory wall. This week’s issue puts the evidence and the funding windows that are open (Part 1), Prof. Park’s own writing on the region together with “The AI Startup Facilitator” written with Dr Lee Myeong-gwan (Part 2), and a way to read a paper in concept units (Part 3) on the same page. From today the paper appears every Wednesday.',

    summary: [
      'The 42 AI-factory sites audited by Korea’s Ministry of Trade, Industry and Energy averaged 30.1% higher productivity and 15.5% lower defect rates (4 August 2026). AI adoption among small and mid-sized manufacturers is 4.2% (KCCI survey of 504 manufacturers, Nov 2025).',
      'The 2027 “Manufacturing AI” smart-factory track covers 500 companies over 9 months, up to KRW 200m, with applications 7 Dec 2026 – 6 Jan 2027, 17:00 KST (MSS Notice 2026-637). Around X offers KRW 60bn for about 400 startups, applying in February 2027.',
      'In a generation-mixed local startup programme where 20 founders in their sixties and 22 university students shared a desk with an AI facilitator, average digital literacy rose from 2.607 to 4.250 (Song et al., 2024 · n=42).',
      'Part 3 explains reading a paper in C units instead of whole. One concept, its evidence and its boundary condition — three lines that turn someone else’s research into a tool for your own decisions.',
    ],

    figures: [
      {
        value: '30.1%',
        label: 'Average productivity gain at 42 AI-factory sites',
        note: 'MOTIE, 4 Aug 2026 · 42 of ~170 supported sites, first to show results',
      },
      {
        value: '4.2%',
        label: 'AI adoption at small and mid-sized manufacturers',
        note: 'KCCI survey of 504 manufacturers (Nov 2025) · large firms 49.2%',
      },
      {
        value: '2.607→4.250',
        label: 'Digital literacy before and after a generation-mixed local startup programme',
        note: 'Song, Park, Byun & Ko (2024), Journal of Digital Industry Information 20(4) · 42 participants',
      },
      {
        value: '500 firms',
        label: 'Scale of the 2027 “Manufacturing AI” smart-factory track',
        note: 'MSS Notice 2026-637 · total budget KRW 269.6bn',
      },
    ],

    sections: [
      {
        no: 'Part 1',
        title: 'AI·AX and personal knowledge management — with the funding and R&D radar',
        strap: 'Evidence of results, the bottleneck in diffusion, and the doors open right now, side by side',
        lead:
          'Manufacturing AI has moved from “will it work” to “how much”. But while the results stay inside one factory wall, the factory next door still runs on human eyes and hands. This week’s Part 1 places three numbers, one standard, one semester of teaching and the two funding programmes now open on the same page.',
        body: [
          'Two questions frame this part. How large are the results, really? And why do they not cross the wall? Without answers, a funding programme becomes a PDF and a course becomes a tool demo. That is why the funding radar now sits inside Part 1: the technology’s results and the money and people meant to buy them have to meet on the same page before a decision can stand.',
        ],
        cases: [
          {
            kicker: 'Manufacturing AI · measured',
            title: 'The report card of 42 factories — 30.1% productivity, 15.5% fewer defects',
            meta: 'MOTIE AI-factory leading project · briefing, 4 Aug 2026',
            facts: [
              {
                text:
                  'Of about 170 supported sites, the 42 that started early enough to show results averaged 30.1% higher productivity and 15.5% lower defect rates.',
                source: 'MOTIE, 4 Aug 2026',
              },
              {
                text:
                  'Individual cases were published too: Shindha Diamond cut inspection time by 33% with automated inspection of wafer-polishing consumables; Asan Sungwoo Hitech cut inspection time by 90% with unmanned battery-case manufacturing; Hwashin cut defects by 20% with predictive maintenance.',
                source: 'same release',
              },
              {
                text:
                  'The 42 sites are about a quarter of the supported sites, and they are the ones where results appeared first.',
                source: 'same release · ratio is a calculation',
              },
            ],
            views: [
              'These figures prove the effect; they are not the industry average. How large a result is and how far it reaches are different questions.',
              'What the cases share is that they began where outcomes are measured: inspection, welding, power — places where time and numbers record the result immediately.',
              'Quotation, settlement, purchasing judgement and documents — work whose result arrives late or only in someone’s head — remain empty. For micro-businesses and one-person firms that gap is larger.',
            ],
            line: '“Results appear first where they can be measured.”',
          },
          {
            kicker: 'Diffusion gap',
            title: '49.2% at large firms, 4.2% at SMEs — the gap is cost and people, not models',
            meta: 'KCCI survey of 504 manufacturers (Nov 2025) · cited in press',
            facts: [
              {
                text:
                  '82.3% of Korean manufacturers said they do not use AI in management. Adoption was 49.2% at large firms and 4.2% at SMEs.',
                source: 'KCCI (504 firms, Nov 2025) · cited by Korea Data Economy, 5 Oct 2026',
              },
              {
                text:
                  'Reasons given: investment cost 73.6% (SMEs 79.7%) and no AI specialists 80.7%. More firms expected little effect (60.6%) than a large effect (39.4%).',
                source: 'same survey',
              },
            ],
            views: [
              'The cause is not model quality. It is the absence of someone to write the brief, clean the data, and handle exceptions after go-live.',
              'That is where a regional university and research institute are useful: not introducing the newest model, but deciding together which cell of which process to touch first.',
            ],
          },
          {
            kicker: 'Regional pairing · results sharing',
            title: 'The firm that cut defects by 77.5%, and the regional supplier beside it',
            meta: 'MSS “Everyone’s AI+, region-led AI transition” event · 19 Nov 2026, Cheongju',
            facts: [
              {
                text:
                  'Grand prize winner Haenong cut inspection time by 86%, defect rates by 77.5% and raised production efficiency by 47.6% with AI vision inspection.',
                source: 'SMB Today, 19 Nov 2026 · MSS release',
              },
              {
                text:
                  'Jinyang Oil Seal worked with Daegu AI firm Computermate to raise hourly output from 246 to 295 units (+19.9%), lift inspection accuracy from 82% to 98% and cut manufacturing cost by 5%, hiring three more people.',
                source: 'same article',
              },
              {
                text:
                  'K-Wai worked with Bigwave AI on an agent that optimises compressor power, cutting monthly electricity from 60.3MWh to 54.1MWh (−10.3%), with productivity up 6.0% and uptime up 9.6%.',
                source: 'same article',
              },
            ],
            views: [
              'The pairing matters more than the algorithm. A buyer and a regional supplier working together for months produced the result.',
              'Public co-funded infrastructure and training is the same shape as what we are trying locally. What remains is the 76.2% who do not know the programme exists — the funding card below.',
            ],
          },
          {
            kicker: 'Standard · connection',
            title: 'MCP moves from experiment to operating infrastructure',
            meta: 'MCP Dev Summit 2026 (13 Aug 2026) · Yonhap (8 Dec 2026)',
            facts: [
              {
                text:
                  'MCP, published by Anthropic in November 2024, was donated to the Linux Foundation’s Agentic AI Foundation in December 2025. Public MCP servers passed 10,000, and ChatGPT, Gemini and Copilot adopted it.',
                source: 'Digital Daily, 13 Sep 2026',
              },
              {
                text:
                  'At the 13 August 2026 summit Anthropic reported about 500 million monthly downloads of its Python, TypeScript and C# SDKs (13× year on year), 3.06 billion cumulative, and more than 20,000 registry entries.',
                source: 'CIO, 18 Aug 2026',
              },
              {
                text:
                  'On 7 December 2026 OpenAI, Microsoft, NVIDIA and Notion published a letter to extend shared standards — MCP, AGENTS.md, agent skills, agent plugins — so work context survives switching agents.',
                source: 'Yonhap, 8 Dec 2026',
              },
            ],
            views: [
              'Once connection is standard, competition shifts from which model to what is connected, who approves it, and what is recorded.',
              'Connection without permission and record is not automation; it is an expanded surface for mistakes. The broader the standard, the more the human approval point has to be designed.',
            ],
          },
          {
            kicker: 'Course record · PKM',
            title: 'What one semester built — three layers of source, sense and output',
            meta: 'Entrepreneurship Consulting Research, graduate course, fall 2026 · 11 sessions, completed',
            facts: [
              {
                text:
                  'Students built a personal research space in Obsidian with Claude Code, on three layers — sources (_raw_), knowledge (_wiki_), outputs — and three note types: P (publication), E (experience), C (concept). The semester ended with a research proposal.',
                source: 'unxlab.org teaching page, 2026',
              },
              {
                text:
                  'The course used “The AI Startup Facilitator” (CommunicationBooks, 2026), written with Dr Lee Myeong-gwan, as its common corpus. The midterm assessed the LLM wiki and research agent they built; the final assessed a proposal written through it.',
                source: 'same page · lecture deck',
              },
              {
                text:
                  'Separating quotation, AI summary and the student’s own reading, and tracing a claim back to the source text, were grading criteria. Structure and evidence were checked all semester through three routines: ingest, query, lint.',
                source: 'same page',
              },
            ],
            views: [
              'Corporate AX and personal knowledge management face the same problem. Without the discipline of turning material into checkable knowledge, AI makes work faster and trust slower.',
              'What the course taught was an approval structure, not a tool. Without deciding what AI writes and what a person confirms, a record becomes a liability rather than an asset.',
              'Part 3 is that course’s C note, unpacked for readers: why keeping one concept at a time becomes a working tool immediately.',
            ],
          },
          {
            kicker: 'Funding radar · 2027',
            title: 'Doors open now — smart factory 7 Dec to 6 Jan, Around X in February',
            meta: 'MSS Notices 2026-637 (23 Nov 2026) and 2026-667 (11 Dec 2026) · KBIZ survey (9 Jun 2026)',
            facts: [
              {
                text:
                  'The 2027 smart-factory programme merges four tracks — general, manufacturing AI, autonomous factory, large–small AX model — into one notice with a total budget of KRW 269.6bn. Applications run 7 Dec 2026 – 6 Jan 2027, 17:00 KST, online at smart-factory.kr.',
                source: 'MSS Notice 2026-637, 23 Nov 2026',
              },
              {
                text:
                  'The manufacturing AI track covers 500 companies: 9 months and up to KRW 200m for factory building, or 6 months and up to KRW 50m for data collection and validation. Support covers 50–70% of cost varying by region, AAS (manufacturing data standard) is mandatory, applicants choose a managing institution, one company may run one project, and the manufacturing DX mentor programme is mandatory.',
                source: 'same notice',
              },
              {
                text:
                  'Around X (global company collaboration) offers KRW 60bn to about 400 startups, applying in February 2027 via K-Startup. New-industry startups must be under 10 years old; Renault (automotive) and Fincantieri (shipbuilding) are to join the 17 existing partners.',
                source: 'same notice',
              },
              {
                text:
                  'The 2027 integrated export-support notice lists 17 programmes — 11 for SMEs, 4 for startups, 2 for micro-businesses — with 40–80% public funding. Details must be re-checked in each programme’s own call.',
                source: 'MSS Notice 2026-667, 11 Dec 2026',
              },
              {
                text:
                  'In a survey of 500 micro-businesses, 80.0% used digital tools but 83.3% were at entry level. AI stock management and auto-ordering stood at 3.3%, price optimisation at 2.2%, and only 3.2% had joined a public support programme. Of non-participants, 76.2% did not know a programme existed.',
                source: 'KBIZ survey (released 9 Jun 2026) · Yonhap',
              },
            ],
            views: [
              'The lines that shape an application are not the subsidy amount but the conditions: AAS mandatory, the data-validation stage, choosing a managing institution, one project only.',
              'The manufacturing AI track separates firms that already hold data from those needing validation first; the latter start with six months and KRW 50m and are assessed again. That link is not automatic, and it drives the schedule.',
              'For Gyeongnam, the support rate varies by region within the 50–70% band. The exact rate for Jinju, Sacheon and Changwon must be confirmed in the notice’s annex and with the managing institution; this paper does not assert an unverified rate.',
              'The real target of the radar is the 76.2%. Better-written notices do not reach people who do not know a programme exists. Translating a notice into the language of a specific factory comes first.',
            ],
            line: '“Read the criteria before the money: they decide the shape of the application.”',
          },
        ],
        closing:
          'Part 1 ends briefly. Results appear where things are measured, and they cross to the next factory only where they are recorded. The people who make that record and approve it are still inside the factory.',
      },

      {
        no: 'Part 2',
        title: 'Local startups and “The AI Startup Facilitator”',
        strap: 'Two posts Prof. Park wrote himself, and three chapters of the book written with Dr Lee',
        lead:
          'This part draws on two posts Prof. Park published on his Naver blog (blog.naver.com/gisoopa) and on “The AI Startup Facilitator” (CommunicationBooks, 2026), written with Dr Lee Myeong-gwan. The posts supply the grammar for seeing a region; the book shows how that grammar works in a classroom.',
        body: [
          'The two posts sit at different layers: one distrusts the language policy uses, the other records a founder working in Jinju. The three chapters sit between them — how creativity emerges from an intersection (ch. 1), how to read a region’s deficits as structure rather than cost (ch. 2), and the boundary at which AI amplifies a person’s place instead of replacing it (ch. 4).',
          'Overlap them and one sentence remains: a region is not a name or an image but a trail of relationships and transactions; AI is a colleague that unfolds that trail faster, and it does not take over the seat of responsibility.',
        ],
        cases: [
          {
            kicker: 'Regional policy · critique',
            title: 'Why the “hip street” prescription poisons the patient — symbolic vs economic and social capital',
            meta:
              'Prof. Park’s blog, “How the word hip kills a region” (25 Sep 2025) · blog.naver.com/gisoopa/224021045756',
            facts: [
              {
                text:
                  'The post explains the fashion for building “local hot spots” in Bourdieu’s terms: “hip” is symbolic capital injected by media and policy, while what a region actually needs is rent stability and steady sales (economic capital) and residents and shopkeepers helping each other (social capital).',
                source: '“How the word hip kills a region” (25 Sep 2025)',
              },
              {
                text:
                  'It sets out a four-stage decline of a café street: romance (cheap rent draws young founders), inflow (social media turns it into a hot spot), surge (owners change, rents rise, the originals leave), disappearance (franchises or empty units remain, and residents are pushed out by living costs).',
                source: 'same post',
              },
              {
                text:
                  'Urban regeneration and local-creator grants, the post argues, can spend their goodwill on packaging short-term results and a “hip” image, which becomes an investment signal for property speculators.',
                source: 'same post',
              },
            ],
            views: [
              'The critique names exactly what disappears when a region is treated as an image to sell. Lighting alone cannot hold a stage.',
              'The alternative sits in the same post: stable rents, capital circulating inside the region, solidarity between residents and shopkeepers, and the real purchasing power of anchor institutions such as a regional university or a large employer.',
            ],
            line: '“A region does not survive by selling an image; what keeps it alive is the structure you cannot see.”',
          },
          {
            kicker: 'Jinju · local startup in the field',
            title: 'Local startup is stringing beads — 70-odd programmes from one Jinju travel company',
            meta:
              'Prof. Park’s blog, “Local startup is stringing beads — Jinju, Beautiful Companion, Yang Jeong-suk” (11 Jul 2026) · interview at the Jinju Knowledge Industry Centre, 25 Jun 2026 (interviewer: Park Sang-hyeok)',
            facts: [
              {
                text:
                  'Yang Jeong-suk, CEO of Beautiful Companion Co., has run the outbound travel business she inherited from her father for 25 years. In February 2020, with overseas travel stopped, her VAT return showed revenue of KRW 10,000, she said.',
                source: 'interview record, “Local startup is stringing beads” (11 Jul 2026)',
              },
              {
                text:
                  'That year the company was selected for the Gwangdure local-tourism programme and began local tours. It has built some 70 local programmes with about 13,000 participants in total, she said — among them the Jinjuseong lantern night walk, the accessible-travel brand “Special Lover”, the local tourism brand “Falling in Jinju”, the food tour “Myeonsikbeom” and a Jinju dialect championship.',
                source: 'same interview · founder’s account',
              },
              {
                text:
                  'In 2020, when the culture ministry opened a domestic-travel discount, an accessible two-day trip brought KRW 150 million during the three weeks group travel was allowed, she said.',
                source: 'same interview · founder’s account',
              },
              {
                text:
                  'Collaboration works by watching local people’s histories and proposing something when a programme fits, she explained. With a theatre company running more than 50 years, the company took booking, sound, transport and visitor operations while the theatre kept the content, producing the night walking performance “Stage on Jinju”.',
                source: 'same interview',
              },
              {
                text:
                  'Her goal is third place in the industry, not first: no competing in Seoul or Busan, and in five years a base abroad where staff can each rest for a month.',
                source: 'same interview',
              },
            ],
            views: [
              'What stays from the interview is not the revenue curve but the sentences: “local is not hardware but software”, “people are the local”.',
              'Making accessibility the default was a decision to widen the market, not a cost. Three weeks and KRW 150 million read as that decision lifting a company off the floor.',
              'The calculation that one firm can win a KRW 200 million contract at most while three together can take on KRW 2–3 billion treats solidarity as a question of contract structure, not sentiment.',
            ],
            line: '“Local is not hardware but software. People are the local.”',
          },
          {
            kicker: 'Book · ch. 1, the intersection',
            title: 'Creativity does not arrive alone — four ways AI widens the intersection',
            meta: '“The AI Startup Facilitator” ch. 1 (Park & Lee, CommunicationBooks, 2026) · generation-mixed local startup bootcamp',
            facts: [
              {
                text:
                  'The book records a two-day generation-mixed local startup bootcamp where 20 founders around their sixties (innovators), with experience and capital but less ease with digital tools, sat at one desk with 22 university students (supporters), quick with tools but short on business experience. Each group held exactly what the other lacked.',
                source: '“The AI Startup Facilitator”, ch. 1',
              },
              {
                text:
                  'In before-and-after surveys, average digital literacy rose from 2.607 to 4.250, collaboration and communication from 3.660 to 4.392, and entrepreneurial intention from 3.577 to 4.119 — all statistically significant.',
                source: 'Song, Park, Byun & Ko (2024), Journal of Digital Industry Information 20(4), 149–161',
              },
              {
                text:
                  'Satisfaction was the interesting part: the innovators’ average team-activity satisfaction of 4.662 exceeded the supporters’ 4.431. The group with accumulated experience, not the one fondest of new tools, reported greater value from meeting another generation.',
                source: 'same paper · ch. 1 of the book',
              },
              {
                text:
                  'Analysing 39 student responses over a semester, the authors found students using AI in four modes: divergence (rapidly unfolding candidate ideas), structuring (fitting scattered notes into STP or persona frames), verbalisation (turning a vague value proposition into a sentence), and perspective shift (using a different model or angle as material for judgement).',
                source: '“The AI Startup Facilitator”, ch. 1',
              },
            ],
            views: [
              'An intersection is not a place where similar people agree quickly. It begins where different people cannot easily agree, and creativity appears when that discomfort is passed through.',
              'AI does not take a new seat at the intersection; it widens the existing seats by a hand’s breadth. Divergence, structuring, verbalisation and perspective shift are where AI supplements strongly; direction, encouragement and closing remain human work.',
              'Putting AI at the table is therefore less about offloading work than about making the meeting between people deeper.',
            ],
            line: '“AI does not take the empty seat at the intersection. It widens the seats already there.”',
          },
          {
            kicker: 'Book · ch. 2, deficits',
            title: 'An empty shop is decline to one and a cheap laboratory to another — reading deficits as structure',
            meta: '“The AI Startup Facilitator” ch. 2 · systems thinking and the Cynefin framework',
            facts: [
              {
                text:
                  'The book divides a region’s deficits into five layers: population (people leave, a generation drains away, consumption and labour lose balance), space (empty shops and idle buildings remain while their use disappears), services (delivery, care, culture, education and transport that are routine in a city are rare or distant), relationships (resources exist but are unconnected, and institutions are not translated into a founder’s language), and story (old resources lack a sentence explaining why they matter now).',
                source: '“The AI Startup Facilitator”, ch. 2',
              },
              {
                text:
                  'It uses the Cynefin framework as a diagnostic: problems fall into simple, complicated, complex or chaotic domains, and regional issues such as shrinkage, ageing and youth outflow mostly sit in the complex domain, where answers cannot be known in advance and the same prescription works in one city and fails in another.',
                source: 'same chapter · Snowden, Nachbagauer (2021)',
              },
              {
                text:
                  'The same deficit becomes a blank to fill when read as a cost sheet and a signal for the next business when read as a structure diagram. The book shows that shift through a DINO CAMP team that reached a new business starting point over “Jinju’s beans” in 30 minutes.',
                source: 'same chapter',
              },
            ],
            views: [
              '“An empty shop in a city of 50,000 is urban decline to one person and a cheap place to experiment to another.” What differs is where the viewer stands.',
              'In practice these five layers replace the problem statement in a business plan. Writing which layer you are addressing, on what evidence, changes the spine of the plan more than the sentence “the region is struggling”.',
              'Complex problems have no correct answer, so a plan needs “what we will check first and how we will stop if wrong” as much as “what we will build”.',
            ],
          },
          {
            kicker: 'Book · ch. 4, boundaries',
            title: 'Amplification, not replacement — the three boundaries of the collaborative quasi-node',
            meta: '“The AI Startup Facilitator” ch. 4 · DINO CAMP (4 mentors, 8 teams, 38 students)',
            facts: [
              {
                text:
                  'At DINO CAMP four mentors supported discussions across 8 teams and 38 students but could not reach every block in every team. AI entered that gap: average AI literacy rose from 3.447 to 4.276, opportunity discovery from 3.506 to 4.315, and collaborative self-regulation from 3.855 to 4.473 (all p<.001).',
                source: 'Lee, Park, Byun & Song (2026), Journal of the Korean Entrepreneurship Society 21(1), 23–55',
              },
              {
                text:
                  'The book insists these numbers do not mean AI replaced the facilitator. Because AI took part of the divergence and repetition, the human facilitator could concentrate on reading the room, steering the direction of questions, and giving a stuck student the strength to try again.',
                source: 'ch. 4 of the book',
              },
              {
                text:
                  'It calls AI a “collaborative quasi-node”: it sits in the same conversation like a colleague, but it does not start a discussion without a learner’s question and takes no responsibility for what it produces. Hence three boundaries — initiation (a person opens the question), judgement (a person decides which answer fits this team now), and responsibility (a person carries the output into a plan and into execution).',
                source: 'same chapter · Seeber et al. (2020)',
              },
            ],
            views: [
              'The smoother the output, the more careful the facilitator must be: did the words improve while the thinking deepened, did the sentence get tidy while agreement was built?',
              'A good slogan from AI does not settle a business direction, and a persona from AI does not verify a customer. When the three boundaries blur, AI becomes an excuse rather than a partner.',
              'This is where Part 1’s 4.2% meets the book: what blocks adoption is not the model but the absence of someone who can judge whether this answer fits this team.',
            ],
            line: '“AI unfolds widely, quickly, without tiring. A person chooses what this team needs now.”',
          },
        ],
        closing:
          'The two posts and three chapters share one point. A region is not a brand or an image but a trail of relationships and transactions, and people leave that trail. AI unfolds the places a person’s hands could not reach; it does not take the seat of responsibility.',
      },

      {
        no: 'Part 3',
        title: 'Paper graphic view · reading in C units',
        strap: 'Do not memorise an issue whole — take one concept at a time and turn it into a tool for your decisions',
        lead:
          '“I read papers and nothing stays” is the sentence heard most often in a graduate lab. This part explains why, and sets out the “graphic view, C unit” reading method used in Prof. Park’s course as a three-line card.',
        body: [
          'Reading a paper front to back is good for following the author’s argument. But what a founder or a practitioner needs is not the author’s conclusion; it is a part that can be reused on their own problem. A paper usually holds three to five concepts, and the rest is evidence and conditions supporting them. So change the unit of reading: not one paper, but one concept. That is the C unit.',
          'C stands for Concept. The definition used in the fall 2026 Entrepreneurship Consulting Research course is this: “A C note abstracts multiple pieces of evidence into a reusable concept, proposition and boundary condition. Its unit of writing is one concept or one claim.” Evidence is collected from publications (P) and experience (E); the concept is synthesised in C. A paper becomes one P note, and the concepts taken from it become separate C notes.',
          'The “graphic view” here means redrawing a paper as one picture. Not a summary that copies its table of contents, but placing concepts as circles (nodes), connecting them with arrows (edges) for their relations, and writing one line under each circle for “the condition under which this concept holds”. When a dense paper becomes a single map, you begin to see which part plugs into which point of your own work.',
        ],
        points: [
          {
            title: 'Metaphor 1 — a travelogue and its pins',
            body:
              'A paper is a travelogue: vivid while you read, gone once closed. The C unit plants a pin at every place worth returning to — three lines per pin: what I saw (concept), why it holds (evidence), and under what condition only (boundary). After five pins, the next paper shows how new pins connect to the old ones. That is what “knowledge accumulates” actually looks like.',
          },
          {
            title: 'Metaphor 2 — memorising a cookbook vs a recipe card',
            body:
              'Nobody memorises a cookbook. You copy the dish you need onto one card and adjust it to your own kitchen. Papers work the same way: write “in condition A this study found effect B” on one card, and the first thing you check is whether your situation is A. Reading whole leaves the conclusion; a card leaves the condition. In practice it is not the missing conclusion that blocks thinking but a mistaken assumption about conditions.',
          },
          {
            title: 'A real C concept 1 — “the collaborative quasi-node”, from this issue’s book',
            body:
              'Definition — AI joins the same conversation as a colleague, but does not start the discussion and carries no responsibility for the output. Evidence — at DINO CAMP, AI literacy rose 3.447→4.276 and opportunity discovery 3.506→4.315, yet the rise was possible because the human facilitator could concentrate on direction, encouragement and closing (Lee et al., 2026). Boundary — the concept holds only while initiation, judgement and responsibility stay with people; when they blur, AI becomes an excuse rather than a partner. Where to use it today — open a tool-adoption meeting with who approves, who records, and who answers if it fails.',
          },
          {
            title: 'A real C concept 2 — “the five layers of deficit”, from chapter 2',
            body:
              'Definition — a region’s deficits divide into population, space, services, relationships and story; the same deficit is a blank on a cost sheet and a signal on a structure diagram. Evidence — in the Cynefin framework, shrinkage and ageing sit in the complex domain, where the same prescription does not travel between regions (“The AI Startup Facilitator”, ch. 2). Boundary — complex problems have no correct answer, so a plan must carry “what we check first” alongside “what we build”. Where to use it today — split your plan’s problem statement into the five layers and turn the weakest layer into a question to answer this week.',
          },
          {
            title: 'The three-line C card — usable from today',
            body:
              '1) One line of concept: “___ is ___.” 2) Two pieces of evidence: one publication (P) and one experience (E), side by side. 3) One line of boundary: “This concept holds only when ___.” Add a fourth line and it becomes a working tool: 4) Where to use it: “In this week’s ___ meeting I will ask ___.” That last line is where a concept becomes an action.',
          },
          {
            title: 'Caution — an AI summary makes a rumour, not a C note',
            body:
              'A C note is not finished by copying a sentence an AI summarised. A concept built without checking the source loses its boundary conditions, and a missing boundary becomes an incident in the field. The course graded the separation of quotation, AI summary and the student’s own reading. Three practices decide the quality of a C note: ask again, add conditions, cross-check against other sources.',
          },
        ],
        closing:
          'Part 3 ends briefly too. A paper is not to be read but taken apart, and the smallest unit of taking apart is the concept (C). One concept with two pieces of evidence and one boundary turns someone else’s research into a tool for your own decisions.',
      },

      {
        no: 'Part 4',
        title: 'This week’s insight · teaching and project links',
        strap: 'Four materials on one line, handed to the next semester and the next project',
        lead:
          'Results appear where things are measured, and diffusion is decided where people stand. Building that place is teaching; keeping it is recording.',
        body: [
          'This week’s four materials speak at different layers: how far the technology has come and where it catches, what people do in that caught place, and in what unit their judgement should be kept.',
          'The overlap is measurement and record. Defect rate, inspection time, revenue, participants, repeat orders, rent — only what is recorded becomes the basis of the next decision. And numbers alone do not cross to the next person: only concepts with boundary conditions keep a second factory, a second region or a second semester from repeating the same trial and error.',
          'The next issue follows where the 2027 smart-factory application actually catches — the data-validation stage, choosing a managing institution, the mentor programme’s self-funding. Part 3 continues with a real paper taken apart in C units, using a reader’s question.',
        ],
        closing:
          'The editorial rule is the same: facts carry a source and a year, interpretation is labelled as interpretation, and what was not confirmed is written as unconfirmed.',
      },
    ],

    insight: {
      line: 'Diffusion is decided where people stand, and that place is kept as a record in concept units.',
      body: [
        'Teaching is the training that produces that record. The fall 2026 course used “The AI Startup Facilitator” as its common corpus and finished 11 sessions on the three layers — sources, sense, outputs — with P·E·C notes. In 2027 the same structure will carry regional field records (Frontier Buksaetong interviews and local travel notes) as E notes, so students can take them into their own research questions.',
        'Business is where the record is used. UNXLab applies the same rule to manufacturing AX pilots: fix the counting standard first, then attach the tools. Attach the tools first and you get a smooth report while the exceptions at the shop floor disappear.',
      ],
      links: [
        {
          label: 'Entrepreneurship Consulting Research · public lesson plans',
          href: '/en/teaching/2026-fall-consulting-research/',
          note: 'Three layers, P·E·C notes, 11 sessions',
        },
        {
          label: 'Graduate School of Entrepreneurship · 2027 additional intake',
          href: '/en/academics/entrepreneurship/#gsb-2027',
          note: 'Apply 4–8 Jan 2027 · document review 19 Jan · no interview',
        },
        {
          label: 'Research & projects',
          href: '/en/research/',
          note: 'Regional innovation, startup ecosystems, DINO Engineering',
        },
      ],
    },

    note: {
      title: 'Editor’s note — how this paper separates fact from interpretation',
      body: [
        'Confirmed facts carry a source and a year. Interpretation is marked as such, and the text distinguishes what was said in the field from this paper’s own judgement.',
        'Part 2 rests on two sources: the text of posts Prof. Park wrote and published on his Naver blog, and “The AI Startup Facilitator” (CommunicationBooks, 2026), written with Dr Lee Myeong-gwan, together with the research behind it. A statement made by a founder in an interview is not a confirmed ledger figure, so the text marks which is which.',
        'Client consulting and mentoring cases are confidential: no client names, scopes, contracts or ledger figures appear. Unverified figures and sources are not used; ratios and totals obtained by calculation are marked as calculations.',
        'This paper has been published every Wednesday since 16 December 2026. Past issues moved to `/weekly/`, and old `/daily/` addresses redirect automatically.',
      ],
    },

    sources: [
      {
        group: 'Government and public',
        items: [
          {
            label: 'MOTIE, AI-factory sites: 30% productivity, 16% fewer defects (4 Aug 2026)',
            href: 'https://www.motir.go.kr/kor/article/ATCL8764a1224/155119198/view',
          },
          {
            label: 'MSS, 2027 smart-factory programme notice (No. 2026-637, 23 Nov 2026)',
            href: 'https://www.bizinfo.go.kr/sii/siia/selectSIIA200Detail.do?pblancId=PBLN_000000000128085',
          },
          {
            label: 'MSS, 2027 SME export support integrated notice (No. 2026-667, 11 Dec 2026)',
            href: 'https://www.mss.go.kr/site/smba/ex/bbs/View.do?bcIdx=1073228&cbIdx=310',
          },
        ],
      },
      {
        group: 'Press',
        items: [
          {
            label: 'Yonhap, 8 in 10 micro-businesses use AI, most at entry level (9 Jun 2026)',
            href: 'https://www.yna.co.kr/view/AKR20260609042700030',
          },
          {
            label: 'SMB Today, Haenong cuts defects 77.5% with AI (19 Nov 2026)',
            href: 'http://www.sbiztoday.kr/news/articleView.html?idxno=27493',
          },
          {
            label: 'CIO, MCP moves from experiment to operating infrastructure (18 Aug 2026)',
            href: 'https://www.cio.com/article/4210824',
          },
          {
            label: 'Yonhap, OpenAI, Microsoft, NVIDIA form agent interoperability group (8 Dec 2026)',
            href: 'https://www.yna.co.kr/view/AKR20261208015600009',
          },
          {
            label: 'Digital Daily, MCP ecosystem spreads (13 Sep 2026)',
            href: 'https://www.ddaily.co.kr/page/view/2026091116525012011',
          },
          {
            label: 'Korea Data Economy, manufacturing AI deep report citing KCCI 504-firm survey (5 Oct 2026)',
            href: 'https://www.dataeconomy.co.kr/news/articleView.html?idxno=42981',
          },
        ],
      },
      {
        group: 'Books and papers',
        items: [
          {
            label: 'Park Sang-hyeok & Lee Myeong-gwan, “The AI Startup Facilitator”, CommunicationBooks, 2026 (AI-mungo series)',
          },
          {
            label: 'Song In-bang, Park Sang-hyeok, Byun Chung-gyu & Ko Se-wook, “Effects of a generative AI facilitator in generation-mixed local startup education”, Journal of Digital Industry Information 20(4), 2024',
            href: 'https://www.kci.go.kr/kciportal/ci/sereArticleSearch/ciSereArtiView.kci?sereArticleSearchBean.artiId=ART003149536',
          },
          {
            label: 'Lee Myeong-gwan, Park Sang-hyeok, Byun Chung-gyu & Song In-bang, “An action research on running and improving an AI-based action-learning startup programme: the DINO CAMP case”, Journal of the Korean Entrepreneurship Society 21(1), 2026',
          },
        ],
      },
      {
        group: 'Blog originals (blog.naver.com/gisoopa)',
        items: [
          {
            label: '“How the word hip kills a region” (25 Sep 2025)',
            href: 'https://blog.naver.com/gisoopa/224021045756',
          },
          {
            label: '“Local startup is stringing beads — Jinju, Beautiful Companion, Yang Jeong-suk” (11 Jul 2026)',
            href: 'https://blog.naver.com/gisoopa/224342988713',
          },
        ],
      },
      {
        group: 'Site',
        items: [{ label: 'unxlab.org teaching, research and admissions pages (2026)', href: 'https://unxlab.org/en/' }],
      },
    ],
  },
};

export default issue20261216;
