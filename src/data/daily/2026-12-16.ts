import type { DailyIssue } from './types';

/**
 * 창간호 · 2026-12-16
 *
 * 근거: 산업통상부·중소벤처기업부 공고, 언론 보도, 그리고 드롭박스
 * `gisoopa vault/Human Vault/10_Projects`의 상혁 님 프로젝트 문서.
 * 확인되지 않은 수치는 넣지 않았고, 계산으로 얻은 값은 '계산값'으로 표시했습니다.
 */
export const issue20261216: DailyIssue = {
  date: '2026-12-16',
  no: 1,
  publishedAt: '2026-12-16T05:00:00+09:00',

  ko: {
    label: '창간호',
    headline: '성과는 42개 공장에서 나왔고, 확산은 4.2%에서 멈춰 있다',
    deck:
      '제조 AI의 성과는 숫자로 확인됐습니다. 문제는 그 숫자가 옆 공장으로 건너가는 속도입니다. 오늘 호는 성과의 근거, 지역 현장 세 곳의 기록, 그리고 지금 열려 있는 두 개의 문을 한자리에 놓고 읽습니다.',

    summary: [
      '산업통상부가 점검한 AI팩토리 42개 사업장은 생산성 평균 30.1% 향상, 불량률 평균 15.5% 감소를 기록했다(2026-08-04).',
      '같은 산업의 중소 제조기업 AI 활용률은 4.2%다. 대기업은 49.2%였다(대한상공회의소 504개사 조사, 2025-11).',
      '진주 「문화진주」 플랫폼에서는 상위 3개 브랜드가 온라인 매출의 60.3%를 만들고, 나머지 14개 업체는 7.8%에 머물렀다(2026 컨설팅보고서).',
      '2027 스마트공장 「제조AI특화」는 500개사 규모로, 접수는 2026-12-07부터 2027-01-06 17시까지다(중기부 공고 제2026-637호).',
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
        value: '60.3%',
        label: '문화진주 온라인 매출에서 상위 3개 브랜드가 만든 비중',
        note: '「문화진주 플랫폼 성장전략」 3장, 2026 · 상위 10곳은 92.2%',
      },
      {
        value: '2,696억원',
        label: '2027년 스마트공장 구축지원사업 총 지원예산',
        note: '중소벤처기업부 공고 제2026-637호, 2026-11-23',
      },
    ],

    sections: [
      {
        no: '1부',
        title: 'AI·AX & 개인지식관리',
        strap: '성과의 근거와 확산의 병목을 같은 자리에 놓고 본다',
        lead:
          '제조 AI는 “될까”를 넘어 “얼마나”의 단계에 들어섰습니다. 다만 성과가 특정 공장의 담장 안에 머무는 동안, 나머지 공장은 여전히 사람의 눈과 손으로 버팁니다. 이 간극을 세 개의 숫자, 한 개의 표준, 그리고 한 학기 수업 기록으로 좁혀 봅니다.',
        body: [
          '오늘 1부에서 확인하려는 것은 두 가지입니다. 첫째, 제조 AI의 성과가 실제로 얼마인가. 둘째, 그 성과가 왜 옆 공장으로 건너가지 않는가. 이 두 질문에 답하지 않으면 지원사업은 공고문이 되고, 수업은 도구 소개가 됩니다.',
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
              '지방정부가 공동 인프라와 인력 양성을 대는 방식은 우리가 지역에서 하려는 일과 같은 형태다. 다만 “사업이 있다는 걸 모르는 76.2%”를 어떻게 줄일지는 3부의 숙제로 남는다.',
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
                  '중간고사는 구축한 LLM Wiki와 연구 에이전트, 기말고사는 그 체계로 쓴 연구계획서를 봤다. 인용 원문·AI 생성 요약·본인 해석의 구분과 원문 대조가 평가 기준이었다.',
                source: '같은 페이지',
              },
            ],
            views: [
              '기업 AX와 개인 PKM은 같은 문제를 다룬다. 자료를 검증 가능한 지식으로 바꾸는 규율이 없으면 AI는 일을 빠르게 하되 신뢰는 느리게 만든다.',
              '수업에서 가르친 것은 도구가 아니라 승인 구조다. 무엇을 AI가 쓰고 무엇을 사람이 확인하는지 정하지 않으면, 기록은 자산이 아니라 부채가 된다.',
            ],
          },
        ],
        closing:
          '1부의 결론은 짧습니다. 성과는 측정되는 곳에서 먼저 나고, 확산은 기록되는 곳에서만 다음 공장으로 건너갑니다.',
      },

      {
        no: '2부',
        title: '지역창업 & 로컬혁신',
        strap: '드롭박스에 남은 2026년 현장 기록에서 — 확인된 사실과 해석을 나눠서',
        lead:
          '이번 2부는 상혁 님이 2026년에 직접 수행하거나 멘토한 기록에서 가져왔습니다. 근거는 드롭박스 `gisoopa vault`의 프로젝트 문서입니다. 회의에서 들은 진술과 장부로 확인된 수치를 구분했고, 확인되지 않은 것은 확인되지 않았다고 적었습니다.',
        body: [
          '세 건은 업종이 다르지만 같은 질문을 남깁니다. “지역”이라는 이름이 사업의 값이 되려면 무엇이 있어야 하는가. 답은 매번 같은 자리에서 나왔습니다. 거래 기록, 원료 구매, 반복 주문, 그리고 그 기록을 읽는 사람입니다.',
        ],
        cases: [
          {
            kicker: '진주 · 플랫폼 컨설팅',
            title: '문화진주 — 상위 3개 브랜드가 60.3%, 나머지 14곳이 7.8%',
            meta:
              '진주문화관광재단·㈜유니드 재용역, ㈜언엑스랩 수행 · 2026 · 오늘(12-16) 성과공유회 50분 발표',
            facts: [
              {
                text:
                  '과업은 진주문화관광재단의 지역문화상품 플랫폼 「문화진주」 성장전략 컨설팅이고, 계약 상대는 운영사 ㈜유니드와의 재용역 구조다. 제안금액은 1,500만원이며 부가세 포함 여부는 협의 사항으로 남아 있다.',
                source: '프로젝트 폴더 00_README(2026-11-07 갱신)',
              },
              {
                text:
                  '산출물은 12월 4일 전자파일, 12월 중순 공개용 인쇄보고서, 비공개 기업별 진단서, 성과공유회 2시간 교육이다.',
                source: '같은 문서',
              },
              {
                text:
                  '재단 제공 업체·상품 목록은 34개 업체·107행, 스마트스토어 화면 정리 자료는 12개 업체·53개 상품이다. 두 자료는 기준일과 채널이 달라 그대로 비교하지 않았다.',
                source: '같은 문서의 원자료 표',
              },
              {
                text:
                  '세 갈래 조사에서 36개 이슈를 뽑아 과제 26개로 정리했다. 온라인 매출은 상위 3개 브랜드가 60.3%, 상위 10곳이 92.2%, 나머지 14곳이 7.8%였다.',
                source: '컨설팅보고서 3장',
              },
              {
                text:
                  '업체 30곳 가운데 17곳은 상품을 한두 개만 올렸다. 매거진 게시물 한 건은 조회 228,045회에 링크 클릭이 6회였고, 콘텐츠 캠페인 9건은 모두 비용 기록이 없었다.',
                source: '보고서 2·3장',
              },
              {
                text:
                  '10월 온라인 매출의 53.5%가 11번가에서 나왔고, 7월 21~25일 「문화진주」 검색 클릭 489회는 여덟 달 전체의 21.6%였다. 그때 늘어난 방문 가운데 광고 유입은 0.9%였다.',
                source: '보고서 3장',
              },
            ],
            views: [
              '플랫폼의 다음 역할은 상품을 올리고 광고를 집행하는 일이 아니라, 상인이 스스로 브랜드를 운영하도록 돕고 성과를 돌려주는 일이다.',
              '“모두 인플루언서가 되자”는 말은 현장에서 “일이 또 늘어난다”로 들린다. 팔로워가 아니라, 내 상품을 내 목소리로 설명하고 그 글에서 바로 살 수 있게 하는 사람이 되자는 말이어야 한다.',
              '도시브랜드가 먼저라는 주장에는 반대 근거가 있다. 주민 인지도 64%를 얻고도 온라인몰 7개월 매출이 첫해 목표의 약 17%에 그친 사례, 공예 도시의 전통공예 생산액이 102억엔에서 73억엔으로 줄어든 사례가 보고서 1장에 함께 적혀 있다. 이름만으로는 팔리지 않았다.',
              '진주에는 문화도시(200억원), 원도심 도시재생(약 670억원), 백년시장·로컬테마상권(70억원)이 같은 시기에 움직인다. 합계 약 940억원은 서로 다른 사업의 계산값이고 플랫폼 예산이 아니다. 새 예산을 달라기보다 이미 움직이는 사업을 한 이름으로 묶자는 제안이 설득력이 크다.',
            ],
            line: '“도시가 이름을 만들고, 상인이 이야기를 만들고, 플랫폼이 둘을 판매로 잇는다.”',
          },
          {
            kicker: '하동 · 전통주',
            title: '다른파도 — 매장 70%, 온라인 4천만 원, 그리고 “하동”이라는 이름',
            meta: '2026 경남자원연계형 로컬창업 활성화 지원사업 멘토링 · 화상면담 분석(2026-11-24)',
            facts: [
              {
                text:
                  '대표는 작년 자체 술 매출을 약 2억 원으로 설명했고, 사업계획서에는 2025년 261백만 원·2026년 목표 500백만 원이 적혀 있다. 집계 범위가 같다는 확인 전에는 성장률을 계산하지 않았다.',
                source: '다른파도 화상멘토링 분석 1절',
              },
              {
                text:
                  '온라인은 이미 약 4천만 원 매출, 12월까지 7천만 원 목표다. 채널은 매장 약 70%, 마트 약 15%, 나머지 온라인이며 화개장터 비중이 높다.',
                source: '같은 문서',
              },
              {
                text:
                  '제품 가격대는 19,000~45,000원이고 정규직은 매장 포함 4명이다. 쌀·배는 하동산, 다른 풍미 원료는 인근 지역도 쓴다.',
                source: '같은 문서',
              },
              {
                text:
                  '대표가 요청한 것은 지역 이름을 쓰는 브랜드의 역할, 산학협력·인턴십, 기술 활용이었다. 「하동주조」 같은 상위 브랜드는 검토 단계이며 확정되거나 상표가 확보된 것은 아니다.',
                source: '같은 문서 2·6절',
              },
            ],
            views: [
              '지역 이름을 쓰는 일은 선언이 아니라 거래 기록이다. 원료 구매금액, 협력 농가에 지급한 금액, 지역 인력의 일과 학습 기회로 설명되어야 한다.',
              '이름을 바꾸는 것으로 사업 문제가 해결된다고 가정하면 안 된다. 새 이름의 인지 비용과 기존 고객의 혼란을 같은 화면·라벨 수준에서 비교한 뒤에 정할 일이다.',
              '다음 과제는 매장에서 맛본 고객의 재구매를 겨울 온라인으로 옮기는 것이다. 매장 경험 고객과 처음 접하는 고객을 나눠야 광고가 무엇을 하고 있는지 보인다.',
              '세트는 매출이 커도 포장·작업비 때문에 남는 금액이 단품과 비슷하다. 판단 기준은 매출이 아니라 주문당 공헌이익이어야 한다.',
            ],
            line: '“매장에서 경험한 고객이 온라인으로 돌아오는 흐름이 보입니다. 겨울에 이 흐름을 얼마나 키울 수 있는지 먼저 확인합시다.”',
          },
          {
            kicker: '진주·산청 · 한방 발효',
            title: '하니마루 — MOU 농가는 있지만, 실제 조달은 도매다',
            meta: '같은 지원사업 멘토링 · 화상면담 분석(2026-11-24)',
            facts: [
              {
                text:
                  '현재 매출은 세트당 20만~30만 원의 환 제품에서 나오고, 약 8만 원대 신제품은 출시를 준비 중이다. 미국 한의원 2곳과 지인·소개 구매자 약 100명이 판매 기반이다.',
                source: '하니마루 화상멘토링 분석 1절',
              },
              {
                text:
                  '크리스마스 예정분을 포함해 연간 약 7,700만 원이라고 설명했으나, 현재 실현 매출은 통신 끊김으로 확인되지 않았다. 2026년 목표는 사업계획서 기준 1억 원이다(3억 원은 2027년 목표).',
                source: '같은 문서',
              },
              {
                text:
                  '인건비 포함 순이익 약 45%, 올해 재구매율 약 68%라고 답했다. 산식과 대상 고객은 검증 전이다.',
                source: '같은 문서',
              },
              {
                text:
                  '흡수율 15~25%는 개별 연구자료를 조합한 내부 추정이며 제품 시험성적서는 없다고 확인했다. 지리산·경남 MOU 농가는 있으나 실제 조달은 도매 대량 구매 중심이다.',
                source: '같은 문서',
              },
            ],
            views: [
              'MOU는 계약재배·수매 실적이 아니다. 지역 연계는 실제 구매 자료로만 증명된다.',
              '효능 수치는 주장·현재 근거·필요한 시험·가능한 표현을 한 표로 만든 뒤에 말해야 한다. 확인되지 않은 효능과 “부작용 제로” 같은 단정은 판매 문구로 확정할 수 없다.',
              'OEM 비교는 같은 발주 조건에서 해야 한다. 원료 제공 범위, 최소 발주량, 수율, 포장, 검사, 납기를 맞춘 견적이 아니면 “지역 업체가 비싸다”는 진술만으로 원가 문제를 판단할 수 없다.',
              '기존 환과 신제품은 두 개의 사업 단위다. 기존 제품의 가격·수익률·재구매율을 신제품에 그대로 옮길 근거는 없다.',
            ],
            line: '“기존 환 판매에서 확인된 강점을 신제품에도 옮길 수 있는지 먼저 살펴보겠습니다.”',
          },
          {
            kicker: '연구 · 창업생태계',
            title: '집계는 “어디서”만 답한다 — 3쌍의 이탈 사례를 현장으로',
            meta: '소멸위험·청년유출 지역 로컬창업 이탈사례 질적연구(가제) · 2026-10-22 착수',
            facts: [
              {
                text:
                  '선행 연구에서 229개 시군구를 소멸위험과 청년 순이동으로 유형화하고, 같은 유형 안에서 순창업률이 대조 지역보다 높은 3쌍(가평–연천, 음성–제천, 강화–의성)을 골랐다.',
                source: '프로젝트 문서(2026-10-22)',
              },
              {
                text:
                  '출발점은 그 연구의 한계다. “집계 순증과 개인 정착 사례가 어떤 관계인지는 이번 문헌으로 답할 수 없다.”',
                source: '같은 문서, 문헌검토 종합표 인용',
              },
            ],
            views: [
              '창업률 표는 어디서 차이가 나는지까지만 말한다. 어떻게 유지되는지는 로컬 창업자·커뮤니티·외부 연결을 현장에서 들어야 알 수 있다.',
              '이 연구는 오늘 2부의 세 사례와 같은 질문을 공유한다. 지역에서 사업이 버티는 조건은 자금이 아니라 관계와 기록일 수 있다.',
            ],
          },
        ],
        closing:
          '세 사례의 공통점은 하나입니다. “지역”은 브랜드가 아니라 거래의 흔적입니다. 원료 구매, 반복 주문, 협력 업체에 남은 돈, 그리고 그 기록을 읽는 사람 — 이 네 가지가 없으면 이름은 마케팅 문구로 남습니다.',
      },

      {
        no: '3부',
        title: '지원사업·R&D 레이더',
        strap: '지금 열려 있는 두 개의 문 — 2027 스마트공장과 2027 수출지원',
        lead:
          '접수 기간과 조건을 공고문 그대로 옮겼습니다. 확인이 필요한 부분은 확인이 필요하다고 적었습니다. 지원사업은 돈보다 기준을 먼저 읽어야 사업계획서의 뼈대가 섭니다.',
        points: [
          {
            title: '2027년 스마트공장 구축지원사업 — 12월 7일부터 1월 6일 17시까지',
            body:
              '중소벤처기업부 공고 제2026-637호(2026-11-23). 신청은 2026-12-07(월)~2027-01-06(수) 17:00, 스마트공장 사업관리시스템(smart-factory.kr) 온라인 접수. 정부일반형·제조AI특화·자율형공장·상생형 AX선도모델 4개 사업을 한 공고로 통합했고, 총 지원예산은 2,696억 원이다.',
          },
          {
            title: '제조AI특화 — 500개사, AI공장구축 9개월·최대 2억 원',
            body:
              '데이터 수집·검증 유형은 6개월·최대 5천만 원이며, 지원비율은 50~70%로 지역별 차등이다. AAS(제조데이터표준) 적용이 필수다. 2027년부터는 주관기관을 선택해 신청하고, 한 기업은 한 사업만 수행한다. 제조DX멘토단 구축지도가 필수이고 그 자부담은 사업비의 50%로 안내됐다.',
          },
          {
            title: '2027년 중소기업 수출지원사업 통합공고 — 17개 사업, 정부지원 40~80%',
            body:
              '중소벤처기업부 공고 제2026-667호(2026-12-11). 중소기업 11개·창업기업 4개·소상공인 2개 사업이다. 세부 내용은 사업별 모집공고에서 다시 확인해야 한다.',
          },
          {
            title: 'Around X(글로벌 기업 협업 프로그램) — 600억 원, 400개사 내외',
            body:
              '신청은 2027년 2월, K-Startup 온라인 접수다. 신산업 분야는 업력 10년 이내가 기준이다. 구글·엔비디아 등 기존 17개 협력사에 르노(자동차)·핀칸티에리(조선)를 추가할 예정이라고 공고에 적혀 있다.',
          },
          {
            title: '소상공인 AX 실태 — 활용은 80.0%, 수준은 기초·입문 83.3%',
            body:
              '중소기업중앙회가 소상공인 500개사를 조사했다(2026-06-09 발표). AI 재고관리·자동발주 3.3%, 가격 최적화 2.2%. 정부 지원사업 참여 경험은 3.2%였고, 미참여 이유는 76.2%가 “지원사업이 있다는 사실을 몰랐다”였다.',
          },
        ],
        body: [
          '공고를 읽을 때 먼저 볼 것은 지원금이 아니라 기준입니다. AAS 의무, 데이터 수집·검증 단계, 주관기관 선택, 한 사업만 수행 — 이 네 줄이 사업계획서의 뼈대를 정합니다.',
          '제조AI특화는 “데이터가 이미 있는 기업”과 “사전 검증이 필요한 기업”을 나눕니다. 후자는 6개월·5천만 원으로 시작해 다음 단계에서 다시 평가를 받습니다. 연계가 자동이 아니라는 점이 일정 설계를 좌우합니다.',
          '경남권 지원비율은 공고가 말하는 50~70% 구간 안에서 지역별 차등이 적용됩니다. 진주·사천·창원의 정확한 비율은 공고 [참고2]와 주관기관 안내로 확인해야 합니다. 이 신문은 확인되지 않은 비율을 단정하지 않습니다.',
        ],
        closing:
          '지원사업 레이더의 진짜 표적은 76.2%입니다. 지원이 있다는 걸 모르는 사람에게 공고문을 더 잘 쓰는 것으로는 닿지 않습니다. 지역 대학·연구소·멘토가 공고를 “우리 공장의 언어”로 번역하는 일이 먼저입니다.',
      },

      {
        no: '4부',
        title: '오늘의 인사이트 · 수업/사업 연결점',
        strap: '세 재료를 한 줄로 묶고, 다음 학기와 다음 사업으로 넘긴다',
        lead:
          '성과는 상위 몇 곳에서 먼저 나고, 확산은 기록과 연결에서 막힙니다. 지역의 일은 그 막힌 자리를 함께 여는 일입니다.',
        body: [
          '오늘 세 재료는 서로 다른 층을 말합니다. 1부는 기술이 어디까지 갔는지, 2부는 지역에서 그 기술과 자본이 어떻게 만나는지, 3부는 그 만남에 어떤 문이 열려 있는지를 보여줍니다.',
          '겹치는 지점은 “측정”입니다. 불량률·검사시간·주문당 공헌이익·원료 구매액·반복 주문 — 숫자로 남는 것만 다음 판단의 근거가 됩니다. 숫자가 없는 주장은 다음 회의에서 다시 처음부터 시작됩니다.',
          '그래서 이 신문의 편집 원칙도 같습니다. 확인된 사실에는 출처와 연도를 붙이고, 해석은 해석이라고 밝힙니다. 확인되지 않은 것은 확인되지 않았다고 씁니다.',
        ],
        closing:
          '다음 호에서는 오늘 18시 30분 성과공유회에서 나온 질문과, 2027 스마트공장 접수에서 실제로 걸리는 지점을 이어서 다룹니다.',
      },
    ],

    insight: {
      line: '지역의 경쟁력은 브랜드가 아니라 기록이다.',
      body: [
        '수업은 그 기록을 만드는 훈련입니다. 2026년 2학기 창업컨설팅연구는 원문·해석·산출물을 나누는 3계층 구조로 11회차를 마쳤습니다. 2027학기에는 같은 구조에 지역 현장 사례(문화진주·다른파도·하니마루)를 E노트로 붙여, 학생이 자기 연구문제로 가져가게 할 계획입니다.',
        '사업은 그 기록을 쓰는 일입니다. 언엑스랩은 문화진주 후속 과업과 제조 AX 실증에서 같은 원칙을 씁니다. 먼저 집계 기준을 맞추고, 그다음 도구를 붙입니다.',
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
        '확인된 사실에는 출처와 연도를 붙였습니다. 해석은 “해석·관점”으로 표시하고, 누가 해석했는지(상혁 님의 컨설팅·멘토링 기록인지, 이 신문의 판단인지)를 문장 안에서 구분했습니다.',
        '드롭박스 `gisoopa vault`의 프로젝트 문서에서 가져온 수치는 그 문서가 밝힌 기준을 함께 적었습니다. 회의에서 들은 진술은 장부 확인을 뜻하지 않습니다.',
        '확인되지 않은 수치와 출처는 쓰지 않았습니다. 비율·합계 가운데 계산으로 얻은 값은 “계산값”이라고 표시했습니다.',
        '보도와 공고는 발표일 기준입니다. 지원사업 일정·조건은 원문 공고와 주관기관 안내로 다시 확인해야 합니다.',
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
        group: '자체 기록 (드롭박스 gisoopa vault/Human Vault/10_Projects)',
        items: [
          { label: '「문화진주 플랫폼 성장전략」 컨설팅보고서·발표기획(2026-12-16), 00_README(2026-11-07)' },
          { label: '2026 경남자원연계형 로컬창업지원사업 — 다른파도·하니마루 화상멘토링 분석(2026-11-24)' },
          { label: '소멸위험지역 로컬창업 이탈사례 질적연구 프로젝트 문서(2026-10-22)' },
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
    label: 'Launch issue',
    headline: 'Results came from 42 factories. Diffusion stops at 4.2%.',
    deck:
      'Manufacturing AI now has measured results. What it does not have is a way over the factory wall. This issue reads the evidence, three regional field records, and the two funding windows that are open right now.',

    summary: [
      'The 42 AI-factory sites audited by Korea’s Ministry of Trade, Industry and Energy averaged 30.1% higher productivity and 15.5% lower defect rates (4 August 2026).',
      'AI adoption among small and mid-sized manufacturers is 4.2%, against 49.2% at large firms (Korea Chamber of Commerce and Industry survey of 504 manufacturers, Nov 2025).',
      'On Jinju’s Culture Jinju platform, three brands produced 60.3% of online sales while the remaining 14 sellers shared 7.8% (2026 consulting report).',
      'The 2027 “Manufacturing AI” smart-factory track covers 500 companies; applications run 7 Dec 2026 – 6 Jan 2027, 17:00 KST (MSS Notice 2026-637).',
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
        value: '60.3%',
        label: 'Share of Culture Jinju online sales taken by the top 3 brands',
        note: 'Culture Jinju growth strategy, ch. 3, 2026 · top 10 = 92.2%',
      },
      {
        value: 'KRW 269.6bn',
        label: 'Total 2027 smart-factory support budget',
        note: 'MSS Notice 2026-637, 23 Nov 2026',
      },
    ],

    sections: [
      {
        no: 'Part 1',
        title: 'AI·AX and personal knowledge management',
        strap: 'Evidence of results and the bottleneck in diffusion, side by side',
        lead:
          'Manufacturing AI has moved from “will it work” to “how much”. But while the results stay inside one factory wall, the factory next door still runs on human eyes and hands. Three numbers, one standard and one semester of teaching narrow that gap.',
        body: [
          'Two questions frame this part. How large are the results, really? And why do they not cross the wall? Without answers, a funding programme becomes a PDF and a course becomes a tool demo.',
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
              'Public co-funded infrastructure and training is the same shape as what we are trying locally. What remains is the 76.2% who do not know the programme exists — Part 3.',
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
                  'The midterm assessed the LLM wiki and research agent they built; the final assessed a proposal written through it. Separating quotation, AI summary and the student’s own reading was a grading criterion.',
                source: 'same page',
              },
            ],
            views: [
              'Corporate AX and personal knowledge management face the same problem. Without the discipline of turning material into checkable knowledge, AI makes work faster and trust slower.',
              'What the course taught was an approval structure, not a tool. Without deciding what AI writes and what a person confirms, a record becomes a liability rather than an asset.',
            ],
          },
        ],
        closing:
          'Results appear where things are measured. They cross to the next factory only where they are recorded.',
      },

      {
        no: 'Part 2',
        title: 'Local startups & regional innovation',
        strap: 'From 2026 field records in Dropbox — facts and interpretation kept apart',
        lead:
          'This part draws on projects Prof. Park ran or mentored in 2026, using the project documents in Dropbox `gisoopa vault`. Statements heard in meetings are distinguished from figures confirmed in records; what was not confirmed is marked as such.',
        body: [
          'Three different sectors, one question: what makes the name of a region worth something in a business? The answer came from the same place every time — purchase records, repeat orders, money paid to local partners, and someone who reads those records.',
        ],
        cases: [
          {
            kicker: 'Jinju · platform consulting',
            title: 'Culture Jinju — three brands at 60.3%, fourteen sellers at 7.8%',
            meta:
              'Jinju Culture & Tourism Foundation · subcontracted by Unid · delivered by UNXLab · 2026 · 50-minute presentation at today’s results-sharing event',
            facts: [
              {
                text:
                  'The task is a growth strategy for the foundation’s local-product platform Culture Jinju, subcontracted by operator Unid. The proposed fee is KRW 15 million, with VAT treatment still to be agreed.',
                source: 'project README (updated 7 Nov 2026)',
              },
              {
                text:
                  'Deliverables: electronic file on 4 December, a public print report in mid-December, confidential per-company diagnostics, and a two-hour training session at the results-sharing event.',
                source: 'same document',
              },
              {
                text:
                  'The foundation’s product list holds 34 companies and 107 rows; the store-screen compilation holds 12 companies and 53 products. They were not compared directly because their dates and channels differ.',
                source: 'source-data table in the same document',
              },
              {
                text:
                  'Three research strands produced 36 issues, narrowed to 26 tasks. Online sales: the top 3 brands 60.3%, the top 10 92.2%, the remaining 14 sellers 7.8%.',
                source: 'consulting report, ch. 3',
              },
              {
                text:
                  '17 of 30 sellers listed only one or two products. One magazine post drew 228,045 views and 6 link clicks; none of the nine content campaigns carried a cost record.',
                source: 'report, ch. 2–3',
              },
              {
                text:
                  '53.5% of October online sales came through 11st. The 489 clicks on “Culture Jinju” searches on 21–25 July were 21.6% of the eight-month total, and advertising brought only 0.9% of the extra visits.',
                source: 'report, ch. 3',
              },
            ],
            views: [
              'The platform’s next role is not listing products and buying ads, but helping sellers run their own brand and returning the results to them.',
              '“Everyone should be an influencer” sounds like more work in the field. The point is not followers: it is being able to explain your own product in your own voice, with a way to buy in the same place.',
              'City branding first has counter-evidence in the report: a district character known to 64% of residents whose online mall reached about 17% of its first-year target in seven months; a craft city whose traditional craft output fell from JPY 10.2bn to 7.3bn. A name alone did not sell.',
              'Jinju is running a culture-city project (KRW 20bn), original-downtown regeneration (about KRW 67bn) and traditional-market/local-theme districts (KRW 7bn) at the same time. The KRW 94bn total is a calculation across separate projects, not a platform budget. Binding existing work under one name is more persuasive than asking for new money.',
            ],
            line: '“The city makes the name, the seller makes the story, and the platform joins both to a sale.”',
          },
          {
            kicker: 'Hadong · traditional liquor',
            title: 'Different Wave — 70% of sales in stores, KRW 40m online, and the name “Hadong”',
            meta: 'Mentoring under the 2026 Gyeongnam resource-linked local startup programme · video session analysis, 24 Nov 2026',
            facts: [
              {
                text:
                  'The founder described last year’s own-liquor sales as about KRW 200m; the business plan states KRW 261m for 2025 and a 2026 target of KRW 500m. No growth rate was calculated until the two figures are confirmed to cover the same scope.',
                source: 'mentoring analysis, §1',
              },
              {
                text:
                  'Online already accounts for about KRW 40m, with a target of KRW 70m by December. Channels: stores about 70%, supermarkets about 15%, the rest online, with Hwagae market a large share.',
                source: 'same document',
              },
              {
                text:
                  'Prices run KRW 19,000–45,000; there are four full-time staff including the store. Rice and pears come from Hadong; other flavour ingredients also from nearby areas.',
                source: 'same document',
              },
              {
                text:
                  'The founder asked about the role of a region-named brand, industry-academic projects and internships, and technology. An umbrella brand such as “Hadong Brewery” is under review, not decided, and no trademark is secured.',
                source: 'same document, §2 and §6',
              },
            ],
            views: [
              'Using a region’s name is a transaction record, not a declaration: ingredient purchases, payments to partner farms, local jobs and learning opportunities.',
              'Renaming is not a fix for a business problem. Compare the cost of awareness and the confusion to existing customers at the level of the same label before deciding.',
              'The next task is moving store-tasting customers into winter online repeat purchase. Splitting store-experienced and first-time customers is what makes advertising measurable.',
              'A set can raise revenue while leaving about the same contribution as a single bottle after packing and labour. Judge on contribution per order, not revenue.',
            ],
            line: '“Customers who tasted it in the store are coming back online. Let us first see how much that flow can grow this winter.”',
          },
          {
            kicker: 'Jinju · Sancheong · herbal fermentation',
            title: 'Hanimaru — the MOU farms exist, the actual sourcing is wholesale',
            meta: 'Same programme · video session analysis, 24 Nov 2026',
            facts: [
              {
                text:
                  'Current revenue comes from herbal pill sets at KRW 200,000–300,000; a new product around KRW 80,000 is in preparation. The base is two US oriental-medicine clinics and about 100 acquaintances and referrals.',
                source: 'mentoring analysis, §1',
              },
              {
                text:
                  'The founder described about KRW 77m for the year including Christmas orders, but realised revenue could not be confirmed because the call dropped. The 2026 target in the plan is KRW 100m (KRW 300m is the 2027 target).',
                source: 'same document',
              },
              {
                text:
                  'Net margin including labour was given as about 45% and this year’s repurchase rate as about 68%. Neither formula nor customer base has been verified.',
                source: 'same document',
              },
              {
                text:
                  'The 15–25% absorption figure is an internal estimate combining separate studies; there is no product test certificate. Jirisan/Gyeongnam MOU farms exist, but actual sourcing is bulk wholesale.',
                source: 'same document',
              },
            ],
            views: [
              'An MOU is not a contract-cultivation record. Regional linkage is proven only by purchase documents.',
              'Efficacy numbers need one table of claim, current evidence, required test and permitted wording. Unverified claims and “zero side effects” cannot be fixed as sales copy.',
              'OEM quotes must share the same brief: who supplies material, minimum order, yield, packing, inspection, lead time. Otherwise “local suppliers are expensive” cannot diagnose the cost problem.',
              'The existing pills and the new product are two business units. The old product’s price, margin and repurchase rate cannot simply be transferred.',
            ],
            line: '“Let us first see whether the strengths proven in the existing product can carry over.”',
          },
          {
            kicker: 'Research · startup ecosystems',
            title: 'Aggregates answer only “where” — three pairs of departure cases go to the field',
            meta: 'Qualitative study of local startups in shrinking, youth-outflow regions (working title) · started 22 Oct 2026',
            facts: [
              {
                text:
                  'The preceding study classified 229 municipalities by shrinkage risk and net youth migration, then selected three pairs (Gapyeong–Yeoncheon, Eumseong–Jecheon, Ganghwa–Uiseong) where net startup rates were higher than their matched counterparts.',
                source: 'project document (22 Oct 2026)',
              },
              {
                text:
                  'It starts from that study’s limit: “what relation aggregate net increase has to individual settlement cannot be answered with this literature.”',
                source: 'same document, citing the literature review table',
              },
            ],
            views: [
              'A startup-rate table says where the difference is. How it is sustained can only be heard in the field, from founders, communities and outside connections.',
              'This is the same question as the three cases above: what lets a business hold on may be relationships and records rather than money.',
            ],
          },
        ],
        closing:
          'The common thread: a region is not a brand but a trail of transactions. Ingredient purchases, repeat orders, money left with local partners, and someone who reads the record — without these, the name stays marketing copy.',
      },

      {
        no: 'Part 3',
        title: 'Funding & R&D radar',
        strap: 'Two doors are open now — 2027 smart factory and 2027 export support',
        lead:
          'Deadlines and conditions are copied from the notices. Where something needs checking, it says so. Read the criteria before the money: they decide the shape of the application.',
        points: [
          {
            title: '2027 smart-factory programme — 7 December to 6 January, 17:00',
            body:
              'MSS Notice 2026-637 (23 Nov 2026). Applications 7 Dec 2026 – 6 Jan 2027, 17:00 KST, online at smart-factory.kr. Four tracks — general, manufacturing AI, autonomous factory, large–small AX model — are merged into one notice, with a total budget of KRW 269.6bn.',
          },
          {
            title: 'Manufacturing AI — 500 companies, 9 months, up to KRW 200m',
            body:
              'The data collection/validation type runs 6 months with up to KRW 50m. Support covers 50–70% of cost, varying by region. AAS (manufacturing data standard) is mandatory. From 2027 applicants choose a managing institution and may run only one project; the manufacturing DX mentor programme is mandatory, with its 50% self-funding noted.',
          },
          {
            title: '2027 SME export support — 17 programmes, 40–80% public funding',
            body:
              'MSS Notice 2026-667 (11 Dec 2026): 11 SME, 4 startup and 2 micro-business programmes. Details must be re-checked in each programme’s own call.',
          },
          {
            title: 'Around X (global company collaboration) — KRW 60bn, ~400 startups',
            body:
              'Applications in February 2027 via K-Startup; new-industry startups must be under 10 years old. Renault (automotive) and Fincantieri (shipbuilding) are to join the 17 existing partners including Google and NVIDIA.',
          },
          {
            title: 'Micro-business AX — 80.0% use digital tools, 83.3% at entry level',
            body:
              'Korea Federation of SMEs survey of 500 micro-businesses (9 Jun 2026): AI stock management/auto-ordering 3.3%, price optimisation 2.2%. Only 3.2% had joined a public support programme; 76.2% of non-participants did not know one existed.',
          },
        ],
        body: [
          'The lines that shape an application are not the subsidy amount but the conditions: AAS mandatory, the data-validation stage, choosing a managing institution, one project only.',
          'The manufacturing AI track separates firms that already hold data from those needing validation first; the latter start with six months and KRW 50m and are assessed again. That link is not automatic, and it drives the schedule.',
          'For Gyeongnam, the support rate varies by region within the 50–70% band. The exact rate for Jinju, Sacheon and Changwon must be confirmed in the notice’s annex and with the managing institution; this paper does not assert an unverified rate.',
        ],
        closing:
          'The real target of the radar is the 76.2%. Better-written notices do not reach people who do not know a programme exists. Translating notices into the language of a specific factory is the first job of a regional university, institute or mentor.',
      },

      {
        no: 'Part 4',
        title: 'Today’s insight · teaching and business links',
        strap: 'One line from three materials, handed to the next semester and next project',
        lead:
          'Results appear in a few places first; diffusion stops where records and connections stop. Regional work is opening that blocked place together.',
        body: [
          'The three materials speak at different layers: how far the technology has come, how technology and capital actually meet in a region, and which doors are open to that meeting.',
          'The overlap is measurement. Defect rate, inspection time, contribution per order, ingredient purchases, repeat orders — only what is recorded becomes the basis of the next decision. A claim without a number restarts from zero at the next meeting.',
          'So the editorial rule is the same: facts carry a source and a year, interpretation is labelled as interpretation, and what was not confirmed is written as unconfirmed.',
        ],
        closing:
          'The next issue follows the questions from tonight’s results-sharing event and the points where the 2027 smart-factory application actually catches.',
      },
    ],

    insight: {
      line: 'A region’s competitiveness is not its brand; it is its record.',
      body: [
        'Teaching is the training that produces that record. The fall 2026 course finished 11 sessions on a three-layer structure of sources, sense and outputs. In 2027 the same structure will carry regional field cases as E-notes, so students can take them into their own research questions.',
        'Business is where the record is used. UNXLab applies the same rule to the Culture Jinju follow-up and manufacturing AX pilots: fix the counting standard first, then attach the tools.',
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
        'Confirmed facts carry a source and a year. Interpretation is marked as such, and the text distinguishes the professor’s consulting or mentoring record from this paper’s own judgement.',
        'Figures taken from Dropbox `gisoopa vault` project documents keep the basis those documents state. A statement heard in a meeting is not a confirmed ledger figure.',
        'Unverified figures and sources are not used. Ratios and totals obtained by calculation are marked as calculations.',
        'Press reports and notices are dated by publication. Deadlines and conditions must be re-checked against the original notice and the managing institution.',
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
        group: 'Internal records (Dropbox gisoopa vault/Human Vault/10_Projects)',
        items: [
          { label: 'Culture Jinju platform growth strategy — consulting report and presentation plan (16 Dec 2026); README (7 Nov 2026)' },
          { label: '2026 Gyeongnam resource-linked local startup programme — Different Wave and Hanimaru mentoring analyses (24 Nov 2026)' },
          { label: 'Local startups in shrinking regions — qualitative research project document (22 Oct 2026)' },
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
