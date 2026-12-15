import type { DailyIssue } from './types';

/**
 * 창간호 · 2026-12-16
 *
 * 근거: 산업통상부·중소벤처기업부 공고, 언론 보도, 그리고 상혁 님이 직접
 * 쓰고 공개한 블로그 글(blog.naver.com/gisoopa).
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
      '제조 AI의 성과는 숫자로 확인됐습니다. 문제는 그 숫자가 옆 공장으로 건너가는 속도입니다. 오늘 호는 성과의 근거, 상혁 님이 직접 쓴 지역 글 네 편, 그리고 지금 열려 있는 두 개의 문을 한자리에 놓고 읽습니다.',

    summary: [
      '산업통상부가 점검한 AI팩토리 42개 사업장은 생산성 평균 30.1% 향상, 불량률 평균 15.5% 감소를 기록했다(2026-08-04).',
      '같은 산업의 중소 제조기업 AI 활용률은 4.2%다. 대기업은 49.2%였다(대한상공회의소 504개사 조사, 2025-11).',
      '진주 아름다운동행은 로컬 프로그램 70여 개를 만들고 누적 약 1만 3천 명을 모았다. 코로나로 해외여행이 멈춘 2020년 2월 매출은 1만 원이었다(박상혁 블로그 인터뷰, 2026-07-11).',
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
        value: '70여 개',
        label: '진주 아름다운동행이 만든 로컬 프로그램',
        note: '박상혁 블로그 「로컬 창업은 꿰는 일이다」(2026-07-11) · 대표 진술, 누적 향유 약 1만 3천 명',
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
        strap: '상혁 님이 직접 쓰고 공개한 글 네 편에서 — 현장의 말과 해석을 나눠서',
        lead:
          '이번 2부는 상혁 님이 2025~2026년에 직접 쓰고 네이버 블로그(blog.naver.com/gisoopa)에 공개한 글 네 편에서 가져왔습니다. 글마다 다룬 현장과 시점이 다르고, 인터뷰에서 나온 진술은 진술이라고 밝혔습니다.',
        body: [
          '네 편은 층이 다릅니다. 한 편은 정책이 쓰는 언어를 의심하고, 한 편은 진주에서 실제로 사업을 하는 사람의 말을 기록했고, 한 편은 소멸을 묻는 질문 자체를 바꾸고, 마지막 한 편은 개인과 지역이 설 자리를 다시 그립니다.',
          '네 편을 겹쳐 놓으면 같은 문장이 남습니다. 지역은 이름이나 이미지가 아니라 관계와 거래의 흔적이고, 그 흔적을 남기는 일은 결국 사람이 합니다.',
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
                  '상징자본만 부풀고 경제·사회자본이 고갈되면 ‘힙함’이 상징폭력으로 돌변해, 실패한 창업자와 밀려난 주민이 스스로를 탓하게 만들고 그 뒤의 구조적 문제는 아무도 말하지 않게 된다고 진단했다.',
                source: '같은 글',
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
              '그래서 2부의 나머지 세 편은 그 구조가 현장에서 어떻게 세워지는지를 보여주는 순서가 된다.',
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
                  '아직 꿰지 않은 구슬로 진양호 까꼬실(수자원 보호구역)과 구도심 옥봉을 꼽았고, 미식 여행 ‘면식범’은 로컬 30선에 올랐으며 장옷을 표현한 진주 실크 소품은 인천공항 입점을 목표로 상품 등록을 마쳤다고 밝혔다.',
                source: '같은 인터뷰 · 대표 진술',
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
              '“1등이 아니라 3등”은 성장 서사의 반대편에 서는 선언이다. 지역에서 기업을 한다는 것의 다른 정의가 여기에 있다.',
            ],
            line: '“로컬은 하드웨어가 아니라 소프트웨어다. 사람이 로컬이다.”',
          },
          {
            kicker: '질문 다시 세우기',
            title: '소멸은 정말 나쁜 일인가 — 막는 대신 ‘소멸 이후’를 묻는다',
            meta:
              '상혁 님 블로그 「소멸은 정말 나쁜 일인가? — 북새통 이야기」(2025-07-13) · blog.naver.com/gisoopa/223931720469',
            facts: [
              {
                text:
                  '글은 모든 지역이 ‘지금 이대로’ 유지되어야 한다는 전제를 의심한다. 역사적으로 기능을 다한 지역은 흥망을 거듭했고 새로운 중심이 끊임없이 형성됐다는 것이다.',
                source: '「소멸은 정말 나쁜 일인가?」(2025-07-13)',
              },
              {
                text:
                  '맥락을 읽지 못한 창업지원제도·청년유입사업·공간 재생이 지역마다 반복되면, 지역의 실질적 필요는 뒤로 밀리고 형식과 성과 중심의 사업이 주민을 피로하게 해 공동체 내부의 신뢰를 약화시킨다고 진단했다.',
                source: '같은 글',
              },
              {
                text:
                  '그 질문에서 세 층이 생겼다. 매달 한 권의 책을 함께 읽는 북새통, 쌓은 사유로 지역 문제를 실험하는 북새통플러스, 중심 밖의 사람과 장소를 찾아 기록하는 변방의 북새통이다.',
                source: '같은 글',
              },
            ],
            views: [
              '생각하고·실험하고·기록하는 느린 순환은 행정과 전문가가 설계한 해법이 아니라, 지역 내부에서 발생하는 대화와 합의를 전제로 한다.',
              '“소멸을 막자”를 “소멸 이후를 어떻게 살아갈 것인가”로 바꾸면, 성과를 재는 자리도 인구 수에서 사람의 관계로 옮겨간다.',
              '이 관점은 3부의 결론과 만난다. 지원사업이 있다는 걸 모르는 사람에게 공고문을 더 잘 쓰는 일은 답이 아니다.',
            ],
            line: '“소멸을 막자는 말 대신, 이제는 이렇게 묻고 싶다. 소멸 이후를 어떻게 살아갈 것인가.”',
          },
          {
            kicker: '구조 · 세 가지 대안',
            title: '거대한 균열의 시대, 해답은 로컬에 있다 — 개인·경계·연대',
            meta:
              '상혁 님 블로그 「거대한 균열의 시대, 해답은 로컬에 있다」(2025-09-21) · blog.naver.com/gisoopa/224016556100',
            facts: [
              {
                text:
                  '글은 미국의 공장 유치와 인력 부족, 비자 정책의 움직임, 중국의 공급망 재편을 배경으로, 인구 절벽·자본 유출·생산성 저하를 겪는 한국이 과거의 대기업 성장 공식에만 의존할 수 없다고 진단하고 세 가지 대안을 제시한다.',
                source: '「거대한 균열의 시대, 해답은 로컬에 있다」(2025-09-21)',
              },
              {
                text:
                  '첫째는 심플라이프와 솔로프리너다. 솔로프리너를 “조직에 기대기보다 자신의 전문성과 디지털 리터러시로 지역 문제를 풀어내는 작은 창업가”로 정의하고, 이들이 많아질수록 지역 생태계의 체력이 강해진다고 썼다.',
                source: '같은 글',
              },
              {
                text:
                  '둘째는 글로벌 로컬이다. 경남의 로컬 창업 모델을 동남아·중동 신흥국 창업 생태계와 연결하는 일, 연구실이 네팔 창업생태계 구축을 이어온 일을 예로 들었다.',
                source: '같은 글',
              },
              {
                text:
                  '셋째는 연대다. AI·바이오·전력 인프라 같은 혁신 기술을 로컬 창업가·소상공인·농어민이 활용하고, 반대로 지역이 기술이 뿌리내릴 토양과 데이터를 제공하는 선순환을 말한다.',
                source: '같은 글',
              },
              {
                text:
                  '글 말미에 붙은 사후 검토 메모(2026-10-09)는 잠재성장률 수치, H-1B 수수료의 적용 범위, 부채와 국방비의 비교, 중국 제조업 지위에 관한 표현을 원문과 다른 기준으로 정정했다. 이 신문은 정정된 기준을 따랐다.',
                source: '같은 글 말미 검토 메모',
              },
            ],
            views: [
              '세 대안의 공통 전제는 해답이 중앙에서 내려오지 않는다는 것이다. 개인과 지역이 먼저 서고, 그 위에 연결이 얹힌다.',
              '1부의 확산 논의와 겹친다. 중소 제조기업의 AI 활용률 4.2%를 움직이는 것도 결국 그 공장의 사람과 지역의 짝이다.',
              '거시 진단은 그 글의 것이고, 이 신문은 그 진단을 수치로 다시 확인하지 않은 채 사실로 옮기지 않았다. 해석은 해석으로 남긴다.',
            ],
            line: '“해답은 멀리 있지 않다. 우리 안과, 우리 곁에 있다.”',
          },
        ],
        closing:
          '네 편의 공통점은 하나입니다. “지역”은 브랜드나 이미지가 아니라 관계와 거래의 흔적이고, 그 흔적을 남기는 일은 결국 사람입니다. 임대료와 매출, 반복 주문, 협력 업체에 남은 돈, 그리고 그 기록을 읽는 사람 — 이 네 가지가 없으면 이름은 마케팅 문구로 남습니다.',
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
          '오늘 세 재료는 서로 다른 층을 말합니다. 1부는 기술이 어디까지 갔는지, 2부는 지역에서 사업이 버티는 조건이 무엇인지, 3부는 새 사업에 어떤 문이 열려 있는지를 보여줍니다.',
          '겹치는 지점은 “측정”입니다. 불량률·검사시간·매출과 참여 인원·재구매율·임대료 — 숫자로 남는 것만 다음 판단의 근거가 됩니다. 숫자가 없는 주장은 다음 회의에서 다시 처음부터 시작됩니다.',
          '그래서 이 신문의 편집 원칙도 같습니다. 확인된 사실에는 출처와 연도를 붙이고, 해석은 해석이라고 밝힙니다. 확인되지 않은 것은 확인되지 않았다고 씁니다.',
        ],
        closing:
          '다음 호에서는 2027 스마트공장 접수에서 실제로 걸리는 지점과, 이번 호에 담지 못한 지역 기록을 이어서 다룹니다.',
      },
    ],

    insight: {
      line: '지역의 경쟁력은 브랜드가 아니라 기록이다.',
      body: [
        '수업은 그 기록을 만드는 훈련입니다. 2026년 2학기 창업컨설팅연구는 원문·해석·산출물을 나누는 3계층 구조로 11회차를 마쳤습니다. 2027학기에는 같은 구조에 지역 현장 기록(변방의 북새통 인터뷰와 로컬 탐방기)을 E노트로 붙여, 학생이 자기 연구문제로 가져가게 할 계획입니다.',
        '사업은 그 기록을 쓰는 일입니다. 언엑스랩은 제조 AX 실증에서 같은 원칙을 씁니다. 먼저 집계 기준을 맞추고, 그다음 도구를 붙입니다.',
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
        '2부의 근거는 상혁 님이 직접 쓰고 네이버 블로그에 공개한 글 원문입니다. 인터뷰에서 대표가 한 진술은 장부 확인을 뜻하지 않으므로, 진술과 확인된 기록을 문장에서 구분했습니다.',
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
          {
            label: '「소멸은 정말 나쁜 일인가? — 북새통 이야기」(2025-07-13)',
            href: 'https://blog.naver.com/gisoopa/223931720469',
          },
          {
            label: '「거대한 균열의 시대, 해답은 로컬에 있다」(2025-09-21)',
            href: 'https://blog.naver.com/gisoopa/224016556100',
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
    label: 'Launch issue',
    headline: 'Results came from 42 factories. Diffusion stops at 4.2%.',
    deck:
      'Manufacturing AI now has measured results. What it does not have is a way over the factory wall. This issue reads the evidence, four regional posts Prof. Park wrote himself, and the two funding windows that are open right now.',

    summary: [
      'The 42 AI-factory sites audited by Korea’s Ministry of Trade, Industry and Energy averaged 30.1% higher productivity and 15.5% lower defect rates (4 August 2026).',
      'AI adoption among small and mid-sized manufacturers is 4.2%, against 49.2% at large firms (Korea Chamber of Commerce and Industry survey of 504 manufacturers, Nov 2025).',
      'Jinju’s Beautiful Companion has built some 70 local programmes drawing about 13,000 participants; its February 2020 revenue was KRW 10,000 (Park Sang-hyeok’s blog interview, 11 Jul 2026).',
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
        value: '70-odd',
        label: 'Local programmes built by Jinju’s Beautiful Companion',
        note: 'Prof. Park’s blog interview, 11 Jul 2026 · founder’s account; about 13,000 participants',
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
        strap: 'From four posts Prof. Park wrote and published — field voice and reading kept apart',
        lead:
          'This part draws on four posts Prof. Park wrote and published on his Naver blog (blog.naver.com/gisoopa) in 2025 and 2026. Each comes from a different field and a different moment, and statements made in interviews are marked as statements.',
        body: [
          'The four sit at different layers. One distrusts the language policy uses; one records a founder working in Jinju; one changes the question about shrinkage; the last redraws where a person and a region can stand.',
          'Overlap them and one sentence remains: a region is not a name or an image but a trail of relationships and transactions, and people leave that trail.',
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
                  'When symbolic capital inflates while economic and social capital run dry, “hip” turns into symbolic violence: failed founders and displaced residents blame themselves, and nobody names the structure behind it.',
                source: 'same post',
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
              'The other three posts in this part show how that structure is built in the field.',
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
                  'As beads not yet strung she named Kkakkosil in Jinyang Lake, a water-source protection zone, and the old downtown neighbourhood of Okbong. The food tour “Myeonsikbeom” made a local top-30 list, and a Jinju silk piece expressing the jangot had completed product registration toward a shop at Incheon Airport, she said.',
                source: 'same interview · founder’s account',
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
              '“Third, not first” is a declaration against the growth story, and it offers a different definition of running a company in a region.',
            ],
            line: '“Local is not hardware but software. People are the local.”',
          },
          {
            kicker: 'Re-framing the question',
            title: 'Is shrinkage really bad? Asking “what comes after” instead of stopping it',
            meta:
              'Prof. Park’s blog, “Is shrinkage really bad? — the Buksaetong story” (13 Jul 2025) · blog.naver.com/gisoopa/223931720469',
            facts: [
              {
                text:
                  'The post questions the premise that every region must be kept exactly as it is, noting that historically places that had served their function rose and fell while new centres kept forming.',
                source: '“Is shrinkage really bad?” (13 Jul 2025)',
              },
              {
                text:
                  'When startup grants, youth-inflow schemes and space regeneration repeat everywhere without reading the context, the region’s real needs are pushed aside, and format- and output-driven projects tire residents and weaken trust inside the community.',
                source: 'same post',
              },
              {
                text:
                  'Three layers grew from that question: Buksaetong, reading one book a month together; Buksaetong Plus, testing regional problems with the thinking built up; and Frontier Buksaetong, visiting and recording people and places outside the centre.',
                source: 'same post',
              },
            ],
            views: [
              'Thinking, testing and recording form a slow loop that assumes conversation and agreement inside the region, not a solution designed by administration and experts.',
              'Turning “stop shrinkage” into “how do we live after shrinkage” moves the measure of success from population counts to people’s relationships.',
              'That meets Part 3’s conclusion: better-written notices do not reach people who do not know a programme exists.',
            ],
            line: '“Instead of saying we must stop shrinkage, I want to ask: how do we live after it?”',
          },
          {
            kicker: 'Structure · three responses',
            title: 'In an age of fracture, the answer is local — the individual, the border, the alliance',
            meta:
              'Prof. Park’s blog, “In an age of great fracture, the answer is local” (21 Sep 2025) · blog.naver.com/gisoopa/224016556100',
            facts: [
              {
                text:
                  'Against US factory recruitment short of workers, visa policy moves and China’s supply-chain reshuffle, the post argues that Korea — facing a population cliff, capital outflow and weak productivity — cannot rely on the old large-firm growth formula, and offers three responses.',
                source: '“In an age of great fracture, the answer is local” (21 Sep 2025)',
              },
              {
                text:
                  'The first is simple life and the solopreneur, defined as “a small founder who solves regional problems with their own expertise and digital literacy rather than depending on an organisation”; the more of them there are, the stronger the region’s ecosystem.',
                source: 'same post',
              },
              {
                text:
                  'The second is global local: linking Gyeongnam’s local startup model to emerging ecosystems in Southeast Asia and the Middle East, and the lab’s continuing work building Nepal’s startup ecosystem.',
                source: 'same post',
              },
              {
                text:
                  'The third is alliance: local founders, micro-businesses and farmers using AI, bio and power infrastructure, while the region supplies the ground and the data where that technology takes root.',
                source: 'same post',
              },
              {
                text:
                  'A post-publication review note (9 Oct 2026) appended to the post corrects its wording on the potential growth rate, the scope of the H-1B fee, the debt-versus-defence comparison and China’s manufacturing position. This paper follows the corrected reading.',
                source: 'review note appended to the same post',
              },
            ],
            views: [
              'All three assume the answer does not come down from the centre. The individual and the region stand first, and connection is laid on top.',
              'It meets Part 1: what moves AI adoption beyond 4.2% at SMEs is, in the end, the people in that factory and the partner beside them.',
              'The macro diagnosis is the post’s own; this paper does not restate it as verified fact, and keeps the reading a reading.',
            ],
            line: '“The answer is not far away. It is in us and beside us.”',
          },
        ],
        closing:
          'The common thread: a region is not a brand or an image but a trail of relationships and transactions, and people leave that trail. Stable rents and sales, repeat orders, money left with local partners, and someone who reads the record — without these, the name stays marketing copy.',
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
          'The three materials speak at different layers: how far the technology has come, what lets a business hold on in a region, and which doors are open to a new venture.',
          'The overlap is measurement. Defect rate, inspection time, revenue and participants, repeat orders, rent — only what is recorded becomes the basis of the next decision. A claim without a number restarts from zero at the next meeting.',
          'So the editorial rule is the same: facts carry a source and a year, interpretation is labelled as interpretation, and what was not confirmed is written as unconfirmed.',
        ],
        closing:
          'The next issue follows the points where the 2027 smart-factory application actually catches, and the regional records this issue could not carry.',
      },
    ],

    insight: {
      line: 'A region’s competitiveness is not its brand; it is its record.',
      body: [
        'Teaching is the training that produces that record. The fall 2026 course finished 11 sessions on a three-layer structure of sources, sense and outputs. In 2027 the same structure will carry regional field records — Frontier Buksaetong interviews and local travel notes — as E-notes, so students can take them into their own research questions.',
        'Business is where the record is used. UNXLab applies the same rule to its manufacturing AX pilots: fix the counting standard first, then attach the tools.',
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
        'The basis for Part 2 is the text of posts Prof. Park wrote and published on his Naver blog. A statement made by a founder in an interview is not a confirmed ledger figure, so the text marks which is which.',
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
          {
            label: '“Is shrinkage really bad? — the Buksaetong story” (13 Jul 2025)',
            href: 'https://blog.naver.com/gisoopa/223931720469',
          },
          {
            label: '“In an age of great fracture, the answer is local” (21 Sep 2025)',
            href: 'https://blog.naver.com/gisoopa/224016556100',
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
