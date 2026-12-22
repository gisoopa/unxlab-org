import type { WeeklyIssue } from './types';

/**
 * 주간 웹신문 · 제2호 — 2026-12-23 (수)
 *
 * 근거: 2026-12-22 기준 공고·보도자료, 직접 쓰고 공개한 블로그 글
 * (blog.naver.com/gisoopa), 2026-12-18 진주시 정책자문단 공개 발제 자료,
 * 이명관 박사와 함께 쓴 『AI 창업 퍼실리테이터』(커뮤니케이션북스, 2026),
 * 그리고 원문을 확인한 논문(Granovetter 1973, Nahapiet & Ghoshal 1998)만.
 * 확인되지 않은 수치는 넣지 않았고, 계산으로 얻은 값은 '계산값'으로 표시했습니다.
 * 고객 컨설팅·멘토링 사례는 싣지 않았습니다(자세한 원칙은 README.md).
 */
export const issue20261223: WeeklyIssue = {
  date: '2026-12-23',
  no: 2,
  publishedAt: '2026-12-23T05:00:00+09:00',

  ko: {
    label: '주간 웹신문 · 제2호',
    headline: '실행자는 바뀌어도 기억은 남는다 — 이어지게 두었을 때만',
    deck:
      '도구가 바뀌어도 기억은 남습니다. 다만 그 기억이 누구나 읽는 텍스트로, 도시의 이야기로, 사람 사이의 느슨한 연결로 이어져 있을 때만. 제2호는 에이전트 시대의 기억 저장소와 지금 열린 2027년의 문(1부), 진주정신과 충칭의 두 가지 기억법, 그리고 진주 원도심 상권의 변화(2부), 논문 두 편에서 건진 연결의 개념(3부), 그 네 재료가 만나는 자리(4부)를 한 지면에 놓습니다.',

    summary: [
      '「닷츠를 보며 피클을 고른 이유」(2026-12-19)는 기억을 내가 있는 곳이 아니라 에이전트가 닿을 수 있는 곳 — 누구나 읽는 마크다운 텍스트와 클라우드 폴더 — 에 두어야 한다고 적었다. 옵시디언과 드롭박스를 고른 까닭은 기능이 아니라 파일 형식이다.',
      '지금 접수 중인 2027년 수출바우처는 총 949억 원(산업바우처 525억·긴급대응바우처 424억)으로 2026-12-21~2027-01-08 18:00이다. 스마트공장 「제조AI특화」는 500개사·최대 2억 원으로 2027-01-06 17:00 마감이며, 경남 18개 시군의 정부 지원비율은 60~70%로 확대됐다.',
      '진주정신은 공유된 현실 → 집단기억 → 정신으로 이어진다. 충칭은 어얼창(약 9,000만 위안)과 〈충칭 1949〉(약 8억 위안)라는 두 가지 기억법으로 기억을 인쇄하고 팔았고, 2026-12-18 정책자문단 발제는 10년 사이 28.6% 줄어든 중앙동 주민과 14개 동 평균의 2.17배인 소매업 특화도를 나란히 놓으며 “길을 잇고, 정신을 잇고, 기억을 잇다”로 끝났다.',
      '3부는 논문 두 편에서 개념을 건진다. 이직자 282명 조사에서 접촉을 통해 일자리를 찾은 54명 가운데 55.6%가 “가끔” 보는 사람에게서 정보를 얻었고(Granovetter, 1973), 사회적 자본은 구조·관계·인지의 세 차원으로 지식 창출을 돕는다(Nahapiet & Ghoshal, 1998).',
    ],

    figures: [
      {
        value: '949억 원',
        label: '2027년 수출바우처 총예산 — 2026-12-21~2027-01-08 18:00 접수',
        note: '산업통상부·KOTRA(2026-12-21) · 산업바우처 525억·긴급대응바우처 424억',
      },
      {
        value: '4,411억 원',
        label: '2027년 「모두의 창업」 확정 예산',
        note: '2026-12-02 국회 본회의 의결 · 중기부 2026-12-03 브리핑 · 연 2회 총 2만 명 규모',
      },
      {
        value: '60~70%',
        label: '경남 18개 시군 2027 스마트공장 정부 지원비율',
        note: '중기부 공고 제2026-637호 · 경남도 2026-12-10 안내 · 창원·진주·사천·김해·거제·양산 60%, 나머지 12개 시군 70%',
      },
      {
        value: '−28.6%',
        label: '진주 중앙동 주민 수 변화(2014년 말→2024년 말)',
        note: 'KOSIS 경상남도주민등록인구통계 · 진주시 정책자문단 발제(2026-12-18) · 4,144명 감소',
      },
    ],

    sections: [
      {
        no: '1부',
        title: 'AI·AX & 개인지식관리 — 에이전트 시대의 기억 저장소, 그리고 지금 열린 2027의 문',
        strap: '도구를 바꾸는 일보다 기억이 머물 자리를 정하는 일이 먼저다',
        lead:
          'AI를 바꿀 때마다 처음부터 다시 설명하지 않으려면, 기억이 어디에 머무는지를 먼저 정해야 합니다. 이번 주 1부는 에이전트 시대에 기억을 클라우드의 텍스트로 두는 이유를 정리하고, 2026-12-22 기준으로 열려 있거나 곧 열리는 2027년 주요 사업 다섯 개를 한자리에 놓습니다.',
        body: [
          '1부가 묻는 것은 두 가지입니다. 여러 에이전트가 함께 읽을 기억을 어디에 둘 것인가, 그리고 그 기억으로 무엇을 준비할 것인가. 첫째 질문에는 “누구나 읽는 파일 형식과 누구나 닿는 클라우드 폴더”라는 답이 이미 나와 있습니다. 둘째 질문은 공고문의 날짜와 조건으로 답을 찾습니다.',
          '기억과 사업은 멀어 보이지만 같은 문제를 다룹니다. 무엇을 남기고, 어디에 두고, 누가 다시 찾을 수 있게 할 것인가. 지난 이력을 다시 찾을 수 있게 정리해 둔 팀만이 1월의 문 앞에서 서류를 새로 쓰지 않고, 이미 쓴 것을 고쳐 냅니다.',
        ],
        cases: [
          {
            kicker: '개인지식관리 · 기억 저장소',
            title: '닷츠를 보며 피클을 고른 이유 — 기억은 내가 있는 곳이 아니라 에이전트가 닿는 곳에',
            meta:
              '블로그 「닷츠를 보며 피클을 고른 이유 — 에이전트 시대, 왜 기억을 클라우드에 두는가」(2026-12-19) · blog.naver.com/gisoopa/224522482752',
            facts: [
              {
                text:
                  '글은 2026-10-11 「Dots를 보며 다시 생각한 AI 시대의 실력」에서 “실행자는 계속 바뀌지만 좋은 데이터와 좋은 프로세스는 남는다”고 쓴 문제의식을 이어받는다. 그때는 모든 노트를 마크다운(.md)으로 남겨 AI 밖에 두어야 한다고 썼지만, 남긴 데이터를 어디에 두고 어떤 일꾼들이 읽게 할 것인가에는 답이 없었다.',
                source: '「닷츠를 보며 피클을 고른 이유」(2026-12-19)',
              },
              {
                text:
                  '10월 25일 AI 비서 ‘피클’을 시작해 이름을 ‘사이먼’이라 붙였고, 두 달 뒤에는 총괄 하나를 축으로 본부 다섯과 외부 셋(클로드의 루크, 챗GPT의 다니엘, 메타의 앤드류)이 각자의 방에서 일하게 됐다. 질문은 “어떤 AI가 똑똑한가”에서 “여러 AI가 함께 읽을 기억을 어디에 두는가”로 옮겨 갔다.',
                source: '같은 글',
              },
              {
                text:
                  '12월 초에는 노션 워크스페이스 세 개(파일 87개), 워크플로위 6,177줄, 2011년부터 쌓인 에버노트 노트북 87개를 옵시디언 한 볼트로 옮기고, 에버노트 구독은 해지하고 워크플로위 계정은 지웠다. 옵시디언을 고른 까닭은 기능이 아니라 파일 형식(.md)이다.',
                source: '같은 글',
              },
              {
                text:
                  '기억의 정본은 드롭박스 ‘gisoopa vault / Human Vault’다. 이 폴더 하나를 맥북과 맥미니, 클라우드의 에이전트가 동시에 본다. 외부 에이전트는 지정된 inbox에만 쓰고, 사람의 마지막 결정은 총괄이 받아 메인 파일에 적는다. 파일을 자동으로 고치는 훅은 동기화 폴더 밖, 맥미니 로컬에만 둔다.',
                source: '같은 글 · 글에 적힌 운영 규칙',
              },
              {
                text:
                  '매일 밤 23시 59분에는 그날의 대화 중 의사결정과 아이디어를 요약해 남기고, 외부 셋이 보낸 산출물은 inbox에 모여 매일 아침 7시 22분 브리핑 때 수거된다. 첫 파일이 들어온 것은 12월 14일이었다.',
                source: '같은 글',
              },
            ],
            views: [
              '옵시디언 앱이 없어도 메모장으로 열리고, 특별한 연동 없이 어떤 AI 모델이든 그대로 읽는다. 회사가 문을 닫거나 요금을 올려도 기억은 내 폴더에 남는다.',
              '기억은 ‘내가 있는 곳’이 아니라 ‘에이전트가 닿을 수 있는 곳’에 있어야 한다. 아침 7시 22분 브리핑을 만드는 에이전트는 낮에만 켜지는 사무실 PC의 하드디스크를 읽을 방법이 없다.',
              '여럿이 되면 공용 폴더는 편지함이 된다. 클로드와 챗GPT와 메타는 실시간으로 서로 대화할 수 없고, 한쪽이 남긴 문서를 다른 쪽이 나중에 읽는다.',
              '에이전트 시대에 가장 오래 남는 것은 가장 똑똑한 모델이 아니라, 어떤 모델이 와도 읽을 수 있게 정리해 둔 기억의 구조다.',
            ],
            line: '“실행자는 바뀌어도 기억은 남는다 — 단, 그 기억이 클라우드의 텍스트로 남아 있을 때만.”',
          },
          {
            kicker: '지원사업 레이더 · 2027',
            title: '지금 열린 문 — 수출바우처 1월 8일, 스마트공장 1월 6일, 나머지는 1~2월',
            meta:
              '산업통상부·KOTRA(2026-12-21) · 중기부 공고 제2026-637호 · 중기부 2026-12-03 브리핑 · 중소벤처기업부 공고 제2026-646호',
            facts: [
              {
                text:
                  '2027년 수출지원기반활용사업(수출바우처)은 총 949억 원 규모다. 산업바우처가 525억 원(기업당 최대 2억 원, 기존 1억 원에서 상향), 긴급대응바우처가 424억 원(최대 1.5억 원)이다. 참여기업 모집은 2026-12-21(월)부터 2027-01-08(금) 18:00까지, 수출바우처 홈페이지(exportvoucher.com)에서 온라인으로 받는다.',
                source: '산업통상부·KOTRA 보도자료(2026-12-21) · 산업통상부 공고 제2026-756호',
              },
              {
                text:
                  '2027년 스마트공장 구축지원사업의 「제조AI특화」는 500개사 규모다. AI공장 구축은 9개월·최대 2억 원, 데이터 수집·검증은 6개월·최대 5,000만 원이다. 접수는 2026-12-07(월)~2027-01-06(수) 17:00, 스마트공장 사업관리시스템(smart-factory.kr) 온라인 접수다.',
                source: '중소벤처기업부 공고 제2026-637호(2026-11-23)',
              },
              {
                text:
                  '2027년부터 정부일반형과 제조AI특화의 정부 지원비율이 기존 50%에서 지역에 따라 50~70%로 차등 적용된다. 이에 따라 경남 18개 시군의 지원비율이 60~70%로 확대됐다. 창원·진주·사천·김해·거제·양산이 60%, 통영·밀양·의령·함안·창녕·고성·남해·하동·산청·함양·거창·합천이 70%다.',
                source: '경상남도, 2026-12-10 안내',
              },
              {
                text:
                  '「모두의 창업」(구 예비창업패키지 통합)은 2027년 예산 4,411억 원으로 확정됐고, 연 2회 총 2만 명 규모로 확대된다. 2026-12-02 국회 본회의에서 의결돼 2026-12-03 중기부 브리핑에서 확인됐다.',
                source: '국회 본회의 의결(2026-12-02) · 중기부 브리핑(2026-12-03)',
              },
              {
                text:
                  '2027년 초기창업패키지는 예산 469억 2,000만 원(정부안 기준), 520개사(일반형 400·마일스톤형 120) 규모다. 딥테크 트랙은 폐지되고 5극 3특 권역이 적용되며, 기업 공고는 2027년 1~2월로 예고됐다.',
                source: '2027년 초기창업·창업도약 패키지 주관기관 모집공고(2026-11) · 2027년 1~2월 공고 예고',
              },
              {
                text:
                  '2027년 창업중심대학은 정부안 기준 1,083억 원(2026년 883억 원 대비 확대)이다. 2026-12-02 신규 주관기관 모집공고가 게시됐고(접수 2026-12-02~12-23 16:00), 창업기업 선발 공고는 2027년 2월 중으로 예고됐다.',
                source: '중소벤처기업부 공고 제2026-646호(2026-12-02)',
              },
            ],
            views: [
              '지금 바로 접수할 수 있는 문은 두 개다. 수출바우처가 1월 8일 18시, 스마트공장 제조AI특화가 1월 6일 17시에 닫힌다. 나머지 문은 2027년 1~2월에 열린다.',
              '경남의 지원비율 확대는 지역 기업에 실질적인 변화다. 같은 사업비라도 정부 부담이 60~70%면 기업이 대는 현금은 줄어든다. 다만 지원과제 수와 지원조건은 예산 심사 등 사정에 따라 달라질 수 있다는 단서를 함께 확인해야 한다.',
              '창업중심대학 공고는 주관기관을 뽑는 공고이지 창업기업의 신청서가 아니다. 대학이 주관기관으로 정해진 뒤 나오는 별도 공고를 기다려야 한다.',
              '문이 열리는 순간은 정해져 있지만, 준비가 끝나는 순간은 사람마다 다르다. 지난 사업의 결과와 비용, 고객과 거래의 기록을 다시 찾을 수 있게 정리해 둔 팀이 1월의 문 앞에서 유리하다.',
            ],
            line: '“문이 열리는 시각은 정해져 있다. 준비를 끝내는 시각은 스스로 정할 수 있다.”',
          },
        ],
        closing:
          '1부의 결론은 짧습니다. 기억은 가장 똑똑한 모델이 아니라 어떤 모델이 와도 읽을 수 있는 형식과 자리에 남습니다. 그리고 그 기억을 다시 찾을 수 있어야 1월의 공고 앞에서 다음 문장을 쓸 수 있습니다.',
      },

      {
        no: '2부',
        title: '지역창업 & 『AI 창업 퍼실리테이터』 — 기억은 도시를 만들고, 정신은 미래를 설계한다',
        strap: '진주정신에서 충칭의 두 가지 기억법, 원도심 상권의 변화까지 — 기억은 편집되고 운영될 때 다음 세대로 건너간다',
        lead:
          '제가 네이버 블로그(blog.naver.com/gisoopa)에 직접 쓴 글과 2026-12-18 진주시 정책자문단에서 공개한 발제 자료, 그리고 이명관 박사와 함께 쓴 『AI 창업 퍼실리테이터』(커뮤니케이션북스, 2026)에서 가져왔습니다. 진주정신은 기억이 도시의 정신이 되는 과정을, 충칭 연작은 기억이 공간과 무대로 편집되는 두 가지 방식을, 정책자문단 발제는 그 기억을 상권에서 운영하는 질문을 맡습니다.',
        body: [
          '네 재료는 층이 다릅니다. 진주정신은 시간의 층을, 충칭의 두 가지 기억법은 공간과 자본의 층을, 진주 원도심 상권 발제는 오늘의 가게와 시장의 층을, 책은 창업가가 자기 지역의 기억을 사업의 언어로 바꾸는 층을 보여 줍니다.',
          '겹치는 문장은 하나입니다. 기억은 저절로 건너가지 않습니다. 누군가 편집하고, 비용을 대고, 다시 이야기해야 다음 사람에게 이어집니다. 진주에서는 김장하 선생과 지수초등학교가, 충칭에서는 위층의 임대료와 8억 위안의 극장이, 중앙시장에서는 한 가게 주인과 단골의 이야기가 그 비용을 댑니다.',
        ],
        cases: [
          {
            kicker: '진주정신 · 기억의 문법',
            title: '공유된 현실 → 집단기억 → 정신 — 도시를 도시답게 만드는 세 축',
            meta:
              '블로그 「진주정신: 기억은 도시를 만들고, 정신은 미래를 설계한다」(2025-04-10) · blog.naver.com/gisoopa/223828321815',
            facts: [
              {
                text:
                  '글은 도시를 도시답게 만드는 것이 건물도 인구도 산업도 아니라, 사람들이 함께 살아낸 경험(공유된 현실)이고, 세대가 공유하는 기억(집단기억)이며, 지속적으로 실천되는 정신이라고 정의한다.',
                source: '「진주정신」(2025-04-10)',
              },
              {
                text:
                  '집단기억은 경험이 세대를 건너가며 이야기로 전해지고, 상징으로 남고, 행동으로 반복되는 것을 말한다. 진주는 이 두 축을 통해 도시 전체가 하나의 인격처럼 작동해 왔고, 그 정신적 아카이브에 남명 조식, 진주성 전투, 형평운동, 지수초등학교와 K-기업가정신센터, 김장하 선생의 장학과 기부가 있다.',
                source: '같은 글',
              },
              {
                text:
                  '남명 조식(1501~1572)은 학문이 곧 삶이어야 한다고 믿었고, 경(敬)과 의(義)를 핵심으로 삼았다. 제자들은 그 철학을 임진왜란과 정유재란의 현장에서 몸으로 증명하며 의병장이 되어 싸웠다. 진주는 전쟁에서 성을 한 번은 지키고 한 번은 잃었지만, 정신은 한 번도 무너지지 않았다고 글은 적는다.',
                source: '같은 글',
              },
              {
                text:
                  '1923년 형평운동은 ‘백정’이라 불린 이들이 주축이 되어 차별 없는 사회를 요구한 운동이다. 강상호·신현수 등 양반 출신 지식인들도 함께했고, 그 메시지는 진주의 집단기억으로 깊이 새겨졌다.',
                source: '같은 글',
              },
              {
                text:
                  '지수초등학교는 삼성 이병철, LG 구인회, 효성 조홍제, GS 허만정이 자란 곳이다. 그 자리에 세워진 K-기업가정신센터는 공동체 기반의 윤리적 기업가정신을 이어 가는 거점이다. 김장하 선생은 “내가 사회에서 받은 걸 너에게 준 것이다. 갚고 싶으면 이 사회에 갚아라”라는 문장을 남겼고, 글은 “정신이 살아 있는 도시는 결코 사라지지 않는다”고 쓴다.',
                source: '같은 글',
              },
            ],
            views: [
              '이 글의 뼈대는 유행어가 아니라 3단 논리다. 경험 → 기억 → 정신. 도시의 정체성을 이미지나 슬로건에서 찾지 않고, 함께 살아낸 경험과 그것을 전하는 방식에서 찾는다.',
              '진주의 기억은 박물관에 박제된 과거가 아니라 오늘도 장학금과 기부, 조용한 실천으로 반복된다. 반복되는 기억이야말로 정신이 된다.',
            ],
            line: '“정신이 살아 있는 도시는 결코 사라지지 않는다.”',
          },
          {
            kicker: '충칭 연작 · 기억 산업',
            title: '테스트베드2와 〈충칭 1949〉 — 기억에는 두 가지 인쇄 방식이 있다',
            meta:
              '블로그 연작 「충칭의 두 가지 기억법」 1·2편(2026-11-22) · 충칭 어링 얼창(贰厂)과 츠치커우 〈충칭 1949〉 대극장',
            facts: [
              {
                text:
                  '테스트베드2(어얼창)의 전신은 1937년 세워진 중앙은행 인쇄창이다. 1953년 ‘충칭인쇄2창’으로 바뀐 뒤에는 지폐 대신 량표(粮票)·유표(油票) 같은 배급표를, 그다음에는 담배·술·의약 상표와 포장지를 찍었다. 2012년 공장이 문을 닫자 2015년 약 9,000만 위안을 들여 보호성 개발에 들어갔고, 표어는 ‘기억재생(记忆重生)’이다.',
                source: '「충칭의 두 가지 기억법」 1편(2026-11-22)',
              },
              {
                text:
                  '1편은 이 공간을 ‘시험대’와 ‘샌드위치’로 읽는다. 구역 이름이 TESTHOTEL·TESTART·TESTDESIGN·TESTFOOD처럼 TEST—로 시작하고, 옛 건물 위에 작은 구조를 덧대는 기생건축과 비싼 1층·싼 위층이라는 단면의 임대 설계가 창작자를 붙잡아 둔다. 굿즈 매장의 청년 작가 소개판에는 “시각 화면은 손그림 오리지널을 고집하며, 저가 소재나 AI 생성을 쓰지 않는다”는 문장이 붙어 있었다.',
                source: '같은 1편',
              },
              {
                text:
                  '〈충칭 1949〉는 1,497석·2만 5천㎡ 극장에 약 8억 위안이 들어간 70분짜리 공연이다. 5개의 고리가 각각 360도 회전하고, 4·5환은 객석 자체가 돈다. 연평균 900회 이상 공연에 누적 400만 관객, 청년 70%·외국인 1/5이 찾았다고 2편은 기록한다.',
                source: '「충칭의 두 가지 기억법」 2편(2026-11-22)',
              },
              {
                text:
                  '2편은 이념 갈등을 세 형제의 가족 갈등으로 번역하고, 고통→희생→숭고로 끝나는 70분에 기억을 압축한다고 분석한다. 두 편을 나란히 놓으면 어얼창은 기억을 하루 동선에 길게 심어 다시 오게 만들고, 〈충칭 1949〉는 기억을 70분으로 압축해 한 번에 오래 남게 만든다.',
                source: '같은 2편',
              },
              {
                text:
                  '두 곳의 회계도 다르다. 어얼창의 기억은 임대료와 관광 매출로, 〈충칭 1949〉의 기억은 티켓과 관광 패키지로 환산된다. 글은 “집단기억은 공짜로 건너가지 않는다. 누군가 매일 비용을 대야 건너간다”고 쓴다.',
                source: '같은 1·2편',
              },
            ],
            views: [
              '어얼창은 작은 층위의 기억법이다. 상인과 창작자가 기억의 주인이 되고, 관객은 하루 동선을 걸으며 소비한다. 〈충칭 1949〉는 거대한 스케일의 기억법이다. 도시와 국가가 서사를 설계하고, 관객은 사건 한가운데 초대된 증인이 된다.',
              '2편은 “국가는 숫자로 기록하지만, 도시는 얼굴로 기억한다”는 문장을 호시어 레인의 사례로 다시 꺼낸다. 누가 편집권을 쥐고, 관객을 소비자로 둘 것인가 증인으로 세울 것인가가 남는 질문이다.',
            ],
            line: '“집단기억은 공짜로 건너가지 않는다. 누군가 매일 비용을 대야 건너간다.”',
          },
          {
            kicker: '진주 원도심 상권 · 정책자문단 발제',
            title: '중앙시장, 무엇을 이어 갈 것인가 — 28.6%와 2.17배를 나란히 놓다',
            meta:
              '「진주 원도심 상권의 변화 — 중앙시장, 무엇을 이어 갈 것인가」 · 2026년 진주시 정책자문교수단 정책과제 발표(2026-12-18, 진주시청)',
            facts: [
              {
                text:
                  '2014~2024년 진주 시내 14개 동의 연말 인구는 신규 주택 공급 4개 동(충무공동·가호동·초장동·판문동)이 48,053명 늘고 나머지 10개 동이 42,425명 줄어, 전체로는 5,628명 늘었다. 판문동은 2016년 하반기 정점 이후 13.0%, 초장동은 2020년 상반기 정점 이후 5.3% 줄었다.',
                source: '발제 자료 2~4쪽 · KOSIS 경상남도주민등록인구통계',
              },
              {
                text:
                  '중앙시장 인근의 중앙동 주민은 2014년 말과 2024년 말 사이 28.6%(4,144명) 줄어 가장 크게 감소했고, 성북동은 22.9%(2,896명) 줄었다. 중앙동의 세대당 인구는 2.11명에서 1.69명으로(2013년 상반기→2024년 하반기), 65세 이상 주민 비중은 19.5%에서 41.8%로(2013년 상반기→2025년) 올랐다. 2025년 진주시 전체의 65세 이상 비중은 22.1%다.',
                source: '발제 자료 4~5쪽 · KOSIS',
              },
              {
                text:
                  '그런데 중앙동의 업종별 사업체 비중을 14개 동 평균 1로 두면, 소매업이 2.17배, 도매·상품중개업이 1.57배, 보건업이 1.78배다. 소매업 비중은 2020년에도 2.18배로, 사업체 수가 줄어도 집적은 유지됐다.',
                source: '발제 자료 13쪽 · 2024년 업종별 사업체 비중',
              },
              {
                text:
                  '2026년 원도심 현장 탐방 2회에 회당 14명이 참여했다. 의견은 평소의 생활권, 주말 행사 이후의 골목, 접근과 볼거리로 모였고, 진주성 축석문에서 중앙시장까지는 약 790m·걸어서 13분 안팎이다(지도 경로 기준, 현장 실측 전).',
                source: '발제 자료 11·14쪽 · 도보 경로 조회(2026-12-12)',
              },
              {
                text:
                  '발제의 핵심 질문은 “주민에게 필요한 가계를 지키면서, 다음 세대에 무엇을 건넬까요?”다. 정책 제안은 진주성 방문객이 중앙시장에 머물 이유를 만들자 — 시장 식당에서 한 끼를 먹으며 주인과 단골의 이야기를 듣는다 — 이고, 한 가게에서 주인과 단골에게 묻고 다음 주인과 약속 하나를 고르는 방식이다.',
                source: '발제 자료 12·16·19쪽',
              },
              {
                text:
                  '일정은 2027년 상반기 동별 지표·사후 점검과 시범 구간 준비, 2027~2029년 한 보행권에서 공동사업 1호 운영, 2029년 이후 운영 경험이 쌓인 거점 검토로 이어진다. 발제의 마지막 문장은 “길을 잇고, 정신을 잇고, 기억을 잇다”다.',
                source: '발제 자료 27·29쪽',
              },
            ],
            views: [
              '두 숫자는 모순이 아니다. 사람은 줄었지만 다른 동 주민이 찾아올 판매 기능은 남아 있다. 발제는 중앙동의 소매업·도소매·보건업 집적이 14개 동 평균을 웃도는 점을 들어 “다른 동 주민도 찾을 판매 기능이 남았고, 전문 소매·도매 공동 판매의 출발점”이라고 해석한다.',
              '정책의 초점은 임대료나 물리적 정비만이 아니라 ‘한 가게의 이야기’다. 가게 주인이 후계자와 함께 일하며 손맛과 단골을 대하는 법을 전하고, 그 이야기를 보행 지도의 QR코드로 듣게 하는 제안은 기억을 상권의 자산으로 다루는 일이다.',
              '다만 방문객 규모와 시장 방문 비율은 아직 자료가 없다. 발제도 “두 가지 길을 나눠 시험하며 확인한다”고 밝히고 있어, 추정 수치를 먼저 세우지 않는다.',
              '진주정신의 “기억은 도시를 만들고 정신은 미래를 설계한다”는 문장이 시장의 언어로 번역된 자리다. 길을 잇는 일은 결국 점을 선으로 잇고, 선을 면으로 넓히는 일이다.',
            ],
            line: '“길을 잇고, 정신을 잇고, 기억을 잇다.”',
          },
          {
            kicker: '책 · 연결의 언어',
            title: '같은 것은 방법이고, 달라야 하는 것은 재료다 — 지역의 기억을 사업의 언어로 구조화하기',
            meta: '『AI 창업 퍼실리테이터』 2·6·9장(박상혁·이명관, 커뮤니케이션북스, 2026)',
            facts: [
              {
                text:
                  '2장은 기회로 번역하는 질문이 세 방향으로 움직인다고 말한다. 대상을 바꾸고(“이 자원을 가장 새롭게 느낄 사람은 누구인가?”), 상황을 바꾸고(“어떤 순간에 선물하고 싶은가?”), 의미를 바꾸는 질문(“지역의 기억과 건강, 돌봄의 이미지를 담을 수 있는 재료인가?”)이다.',
                source: '『AI 창업 퍼실리테이터』 2장',
              },
              {
                text:
                  'DINO CAMP의 한 팀은 진주의 콩으로 무엇을 할 수 있는지 생성형 AI에게 물었다가 흔한 메뉴 목록을 받고, “선물용으로 패키징하기 좋은 보관성 높은 제품으로 다시 추천해 줘”처럼 질문을 다시 짜 ‘RE:GAM, 다시 고마운 간식’이라는 슬로건에 닿았다. 책은 “오래된 재료는 건강한 간식의 근거가 되고, 지역의 이름은 선물의 이야기가 된다”고 적는다.',
                source: '같은 2장 · 이명관 외(2026: 44) 재인용',
              },
              {
                text:
                  '6장은 지역 수익모델이 단일한 판매 방식보다 ‘관계의 묶음’으로 작동한다고 본다. 제품 판매에서 시작해 정기배송으로 이어지고, 체험으로 연결되고, 기관 납품이나 지역 행사와 만나고, 다시 로컬 브랜드의 이야기로 돌아온다. “누가 쓰는가”와 “누가 돈을 내는가”를 나누어 보라는 것이 이 장의 조언이다.',
                source: '같은 6장',
              },
              {
                text:
                  '9장은 한 지역의 해법이 다른 지역으로 옮겨갈 때 “표준화되어야 할 것은 답이 아니라 절차”라고 적는다. “같은 것은 방법이고, 달라야 하는 것은 재료다.” 진주에서 콩이 출발점이었다면 다른 곳에서는 차·향신료·직물·관광자원이나 청년의 이동 경험이 출발점이 될 수 있다.',
                source: '같은 9장',
              },
            ],
            views: [
              '지역이 가진 오래된 재료는 대개 너무 익숙해서 저평가된다. 책은 이 익숙함을 부정하지 않고, 질문을 바꿔 신뢰와 이야기로 번역하는 일을 보여 준다.',
              '기억을 구조화한다는 것은 옛것을 포장하는 일이 아니다. 누가 왜 다시 찾는지, 누가 돈을 내는지, 어떤 관계로 이어지는지를 밝히는 일이다. “마음이 구조를 만나고, 구조가 수익을 만나고, 수익이 다시 지역의 관계를 살릴 때” 지역에 남는 기업이 만들어진다.',
            ],
            line: '“같은 것은 방법이고, 달라야 하는 것은 재료다.”',
          },
        ],
        closing:
          '진주정신의 시간, 충칭의 공간, 중앙시장의 가게, 책의 질문은 같은 자리에서 만납니다. 기억은 그냥 남지 않습니다. 누군가 편집하고, 누군가 비용을 대고, 누군가 다음 사람에게 건넬 때만 다음 세대로 건너갑니다.',
      },

      {
        no: '3부',
        title: '논문에서 건진 두 가지 개념 — 약한 연결, 그리고 사회적 자본의 세 차원',
        strap: '좋은 논문은 결론이 아니라 다음 판단에 쓸 수 있는 개념 하나를 남긴다',
        lead:
          '이번 주 3부는 연결에 관한 논문 두 편을 펼칩니다. 하나는 “가끔 보는 사람이 더 다른 정보를 준다”는 약한 연결의 논리이고, 다른 하나는 사회적 자본을 구조·관계·인지의 세 차원으로 나누는 틀입니다. 각각 정의 한 줄, 근거 둘, 경계조건 하나로 정리됩니다.',
        body: [
          '두 논문은 같은 말 — 연결, 네트워크 — 를 쓰지만 다른 것을 잽니다. Granovetter(1973)는 한 사람과 그가 아는 사람 사이의 연결 강도를 재고, Nahapiet과 Ghoshal(1998)은 그 연결망을 자본으로 보고 지식이 어떻게 새로 만들어지는지를 봅니다.',
          '나란히 놓으면 한 질문이 남습니다. “내가 아는 사람은 충분한가, 아니면 내가 아는 사람들이 서로 다른 세계를 알고 있는가.” 1부의 기억 저장소도, 2부의 진주정신과 중앙시장도 결국 이 질문을 다른 언어로 묻고 있습니다.',
        ],
        cases: [
          {
            kicker: '개념 ① · 약한 연결',
            title: '가끔 보는 사람이 낯선 소식을 나른다',
            meta: 'Granovetter(1973), 《American Journal of Sociology》 78(6), 1360–1380',
            facts: [
              {
                text:
                  '연결의 강도는 시간, 정서적 강도, 친밀함(서로 속을 터놓는 정도), 상호 제공하는 서비스의 조합으로 정의된다. 강한 연결이 많을수록 두 사람의 친구 관계망은 겹치고, 약한 연결은 서로 다른 집단 사이를 잇는 다리가 된다.',
                source: 'Granovetter(1973), pp. 1361–1362',
              },
              {
                text:
                  '보스턴 교외의 전문·기술·관리직 이직자 282명을 조사한 연구에서, 접촉을 통해 일자리를 찾은 54명에게 그 접촉을 얼마나 자주 보았는지 물었다. 자주(주 2회 이상) 16.7%, 가끔(연 1회 초과~주 2회 미만) 55.6%, 드물게(연 1회 이하) 27.8%였다.',
                source: '같은 논문, p. 1371 · N=54',
              },
              {
                text:
                  '일자리 정보가 어디서 왔는지 추적한 결과, 이미 아는 고용주에게서 직접 온 경우가 39.1%, 중개인 한 명을 거친 경우가 45.3%, 두 명을 거친 경우가 12.5%, 셋 이상을 거친 경우가 3.1%였다.',
                source: '같은 논문, p. 1372 · N=64',
              },
              {
                text:
                  '경계조건 — 약한 연결이 늘 유리한 것은 아니다. 글은 “한 사람의 연결 대부분이 원래 약한 연결이라 약한 연결을 통한 정보가 많을 수 있다”는 반론을 각주로 소개하며, 지인 관계망의 기저 자료가 없어 이 반론은 미결이라고 적는다. 강한 연결은 동기와 신뢰를, 약한 연결은 다른 정보를 줍니다.',
                source: '같은 논문, p. 1372 · 각주 18',
              },
            ],
            views: [
              '약한 연결의 힘은 사람을 많이 아는 데서 나오지 않는다. 내 친구들끼리 서로 아는 좁은 원을 벗어나, 다른 원에 속한 사람과 닿은 다리 하나에서 나온다.',
              '이 논문은 정보가 긴 사슬을 타고 오기보다 한두 단계 안에서 온다는 것도 보여 준다. 그러므로 “누구를 내 연결에 넣을 것인가”는 “얼마나 많은 사람에게 연락할 수 있는가”와 다른 질문이다.',
              '지역 창업가에게도 같은 결론이 적용된다. 동업자나 친한 동료의 조언보다, 오래 연락이 끊겼다가 다시 만난 사람이 새로운 고객·채널·지역의 소식을 가져오는 경우가 많다.',
            ],
            line: '“강한 연결은 등을 두드려 주고, 약한 연결은 다른 세계의 소식을 가져온다.”',
          },
          {
            kicker: '개념 ② · 사회적 자본의 세 차원',
            title: '누구를 만날 수 있는가, 얼마나 믿는가, 같은 말을 아는가',
            meta: 'Nahapiet & Ghoshal(1998), 《Academy of Management Review》 23(2), 242–266',
            facts: [
              {
                text:
                  '사회적 자본은 “개인 또는 사회적 단위가 가진 관계의 틀 안에 묻혀 있고, 그 틀을 통해 닿을 수 있으며, 그 틀에서 파생되는 실제 및 잠재 자원의 합”으로 정의된다. 관계망 자체와 그 관계망을 통해 움직일 수 있는 자산을 모두 포함한다.',
                source: 'Nahapiet & Ghoshal(1998), p. 243',
              },
              {
                text:
                  '첫째, 구조적 차원은 행위자들 사이의 연결 패턴 전체, 즉 “누구에게 닿고, 어떻게 닿는가”다. 둘째, 관계적 차원은 관계를 통해 만들어지고 쓰이는 자산 — 신뢰, 규범과 제재, 의무와 기대, 정체성 — 이다. 셋째, 인지적 차원은 “당사자들이 공유하는 표상, 해석, 의미 체계”로, 공유 언어·코드·이야기를 포함한다.',
                source: '같은 논문, p. 244',
              },
              {
                text:
                  '논문의 주장은 세 가지다. 사회적 자본은 새로운 지적 자본의 창출을 돕고, 조직은 사회적 자본이 높은 수준으로 발달하기 좋은 제도적 배경이며, 따라서 기업은 어느 한계 안에서 시장보다 지적 자본을 만들고 나누는 데 유리하다.',
                source: '같은 논문, p. 242 (초록)',
              },
              {
                text:
                  '경계조건 — 세 차원은 분석을 위해 나눈 것이며 실제로는 서로 깊이 얽혀 있다. 또 사회적 자본은 관계 당사자들이 공동으로 소유하는 것이라 사고팔 수 없다. “우정과 의무는 한 사람에게서 다른 사람에게 쉽게 건너가지 않는다.”',
                source: '같은 논문, pp. 243–244',
              },
            ],
            views: [
              '이 틀은 2부의 진주정신과 겹쳐 읽힌다. 공유된 현실과 집단기억은 인지적 차원의 “공유된 이야기”이고, 김장하 선생의 장학과 신뢰는 관계적 차원이며, 형평운동과 지수초등학교 같은 장소와 제도는 구조적 차원이다.',
              '사회적 자본은 개인이 양도할 수 없는 자산이다. 그래서 기억을 구조화해 두는 일은 나 혼자 빨라지는 일이 아니라, 다음 사람이 이 자산에 닿을 수 있게 하는 일이다.',
              'AI에게 매번 처음부터 설명하지 않으려면 인지적 차원이 필요하다. 같은 언어와 이야기를 공유하는 에이전트와 사람은 적은 질문으로 같은 판단에 닿는다.',
            ],
            line: '“우정과 의무는 한 사람에게서 다른 사람에게 쉽게 건너가지 않는다.”',
          },
          {
            kicker: '읽는 법 · 두 논문 나란히 보기',
            title: '같은 단어 “네트워크”, 다른 질문 — 원문에서 확인한 차이',
            meta: '두 논문의 원문과 대조한 기록',
            facts: [
              {
                text:
                  'Granovetter(1973)는 연결의 강도를 시간·정서적 강도·친밀함·상호 서비스로 정의하지만, 실제 연구에서는 “그 사람을 얼마나 자주 보았는가”를 연결 강도의 측정값으로 썼다. 글은 이것이 네 차원 가운데 첫 번째 차원에 해당하는 대리 지표라고 각주에 밝힌다.',
                source: 'Granovetter(1973), pp. 1361, 1371 · 각주 15',
              },
              {
                text:
                  'Nahapiet과 Ghoshal(1998)은 네트워크가 주는 자원의 예로 “약한 연결”(Granovetter, 1973)을 직접 인용하며, 구성원이 우월한 정보와 기회에 접근할 수 있다고 적는다. 구조적·관계적 차원의 구분은 Granovetter(1992)의 구조적·관계적 내포성 논의를 따른다고 밝힌다.',
                source: 'Nahapiet & Ghoshal(1998), pp. 243–244',
              },
              {
                text:
                  '두 논문의 질문은 다르다. Granovetter는 “사람들이 어디서 일자리 정보를 얻는가”를, Nahapiet과 Ghoshal은 “사회적 자본이 어떤 과정을 거쳐 새로운 지적 자본이 되는가”를 묻고 가설적 관계의 모형을 제시한다.',
                source: '각 논문의 연구 질문과 초록 대조',
              },
            ],
            views: [
              '개념 이름이 비슷하다고 같은 것을 재는 것은 아니다. 연결의 빈도를 재는 연구와, 관계망이 지식을 만드는 과정을 설명하는 연구는 인용할 때 다르게 다뤄야 한다.',
              '원문을 대조하면 논문이 실제로 무엇을 측정했는지가 남는다. AI 요약은 이 차이를 매끄럽게 지워 버린다. 요약은 읽는 데, 인용은 원문 확인에 쓴다.',
            ],
            line: '“이름이 같은 개념도 논문마다 다른 것을 잰다.”',
          },
        ],
        closing:
          '좋은 논문은 결론을 남기지 않고 개념을 남깁니다. 정의 하나에 근거 둘, 경계조건 하나가 붙으면 남의 연구가 내 판단 도구가 됩니다. 이번 주 두 개념은 연결의 양과 질을 함께 보게 합니다. 사람을 많이 아는 것보다, 다른 세계와 닿은 다리가 있는지가 먼저입니다.',
      },

      {
        no: '4부',
        title: '이번 주의 인사이트 — 연결력은 기억을 이어 주는 설계다',
        strap: '네 재료를 한 줄로 묶고, 다음 학기와 다음 사업으로 넘긴다',
        lead:
          'AI에게 매번 처음부터 설명하지 않으려면, 기억이 머물 자리와 이어지는 길을 먼저 만들어 두어야 합니다. DINO Engineering의 N(Network)이 묻는 것이 바로 그 자리입니다.',
        body: [
          '이번 주 네 재료는 한 질문에서 만납니다. 1부의 기억 저장소는 기억을 누구나 읽는 형식으로 두는 일을, 2부의 진주정신·충칭·중앙시장은 기억을 편집하고 운영하는 일을, 3부의 약한 연결과 사회적 자본은 그 기억이 어느 연결을 타고 건너가는지를 보여 줍니다.',
          'DINO Engineering의 N(Network, 연결력)은 “다음 사람이 판단의 근거를 찾을 수 있는가?”를 묻습니다. 실험 경험을 다시 쓸 수 있는 지식망으로 엮고, 고객과 실무자, 협력기관이 서로의 역할을 이해하고 함께 판단하도록 사람도 연결합니다. 가게의 주문 기록과 연구실의 검증표, 도시의 기억을 같은 형식으로 남겨 두면, AI에게 매번 처음부터 설명하지 않아도 다음 사람과 다음 에이전트가 그 근거를 찾습니다.',
          '연구실의 두 논문도 같은 질문을 다뤘습니다. 김철·박상혁·설병문(2018)은 지역 비즈니스 생태계의 연결 구조가 바뀌는 데 대학이 하는 역할을, 이명관·오승희·박상혁(2026)은 지역 금융협동조합이 로컬창업 생태계에서 맡는 중개 역할을 살펴봤습니다. 3부의 약한 연결은 연구실 안의 연결에도 그대로 적용됩니다.',
          '2027학년도 경상국립대학교 창업대학원 창업학과 석사과정 추가모집은 2027-01-04 09:00부터 1월 8일 16:00까지 원서접수입니다. 창업대학원은 특수대학원 석사과정이고 창업학과는 내동캠퍼스 5층에 있습니다. 주·야간 수업이 모두 가능하며, 수업은 창업사례연구와 팀별 프로젝트, 현장실습, 해외연수를 함께 씁니다. 수업에서 다루는 것은 결국 자기 지역과 자기 사업의 기억을 사업의 언어로 구조화하는 일입니다.',
          '2027년 사업 준비도 같습니다. 지원사업의 조건을 읽기 전에, 우리가 지난 3년 동안 어떤 데이터를 검증했고 어떤 실패를 기록했는지부터 찾을 수 있게 정리해 둡니다. 문이 열리는 시각은 정해져 있지만, 그 문 앞에 무엇을 가지고 갈지는 미리 정해 둘 수 있습니다.',
        ],
        closing:
          '확인된 사실에는 출처와 연도를 붙이고, 해석은 해석이라고 밝히고, 확인되지 않은 것은 확인되지 않았다고 씁니다. 이 신문이 지키는 원칙도 같은 자리에서 나옵니다.',
      },
    ],

    insight: {
      line: '연결력은 많이 아는 힘이 아니라, 다음 사람이 근거를 다시 찾게 만드는 힘이다.',
      body: [
        '수업은 그 연결을 만드는 훈련입니다. 2026년 2학기 창업컨설팅연구는 『AI 창업 퍼실리테이터』를 공통 교재로 삼아, 인용한 원문과 AI가 만든 요약, 자기 해석을 가르는 일을 11회차에 걸쳐 연습했습니다. 2027학기에는 여기에 지역 현장의 인터뷰와 탐방 기록을 더해, 학생이 자기 연구문제로 가져가게 할 계획입니다.',
        '창업대학원 2027학년도 추가모집은 2027-01-04 09:00~2027-01-08 16:00 원서접수입니다. 특수대학원 석사과정으로 주·야간 수업이 모두 가능하고, 창업학과는 내동캠퍼스 5층에 있습니다. 수업은 창업사례연구와 팀별 프로젝트, 현장실습, 해외연수를 함께 씁니다.',
        '사업은 그 기록을 쓰는 일입니다. 2027년 수출바우처(1월 8일 18:00)와 스마트공장 제조AI특화(1월 6일 17:00)의 문이 곧 닫힙니다. 그 전에 준비할 것은 공고문을 새로 읽는 일이 아니라, 지난 사업의 결과와 비용, 고객과 거래의 기록을 다시 찾을 수 있게 정리해 두는 일입니다.',
      ],
      links: [
        {
          label: 'DINO Engineering — 다섯 역량',
          href: '/ko/dino/',
          note: '발견력·혁신력·연결력·최적화력·현장력',
        },
        {
          label: '창업대학원 2027 추가모집',
          href: '/ko/academics/entrepreneurship/#gsb-2027',
          note: '접수 2027-01-04 09:00~2027-01-08 16:00 · 특수대학원 석사과정 · 주·야간 모두 가능 · 내동캠퍼스 5층',
        },
        {
          label: '2026-2 창업컨설팅연구 · 공개 강의안',
          href: '/ko/teaching/2026-fall-consulting-research/',
          note: '11회차 수업 흐름과 공개 강의안',
        },
      ],
    },

    note: {
      title: '편집자 노트 — 이 신문이 사실과 해석을 나누는 방식',
      body: [
        '확인된 사실에는 출처와 연도를 붙였습니다. 해석은 “해석·관점”으로 표시하고, 누가 해석했는지(현장에서 나온 진술인지, 이 신문의 판단인지)를 문장 안에서 구분했습니다.',
        '2부의 근거는 세 곳입니다. 제가 직접 쓰고 네이버 블로그에 공개한 글 원문(진주정신, 충칭 연작), 2026-12-18 진주시 정책자문단에서 공개한 발제 자료, 그리고 이명관 박사와 함께 쓴 『AI 창업 퍼실리테이터』(커뮤니케이션북스, 2026)입니다.',
        '지원사업의 금액과 일정은 공고문과 정부 보도자료를 그대로 옮겼습니다. 국회 확정과 정부안을 구분했고, 확인되지 않은 값은 단정하지 않았습니다. 비율·합계 가운데 계산으로 얻은 값은 “계산값”이라고 표시했습니다.',
        '3부의 두 논문은 원문을 확인해 저자·연도·쪽수를 대었고, 논문이 실제로 측정한 것과 인용한 문헌을 대조했습니다.',
        '이 신문은 2026-12-16 창간호를 시작으로 매주 수요일 한 호씩 발행합니다.',
      ],
    },

    sources: [
      {
        group: '정부·공공 자료',
        items: [
          {
            label: '산업통상부·KOTRA, 「“더 크게, 더 빠르게 지원” 949억 원 규모 2027년 수출바우처 지원」(2026-12-21)',
            href: 'https://www.motir.go.kr/kor/article/ATCL3f49a5a8c/172567/view?mno=&pageIndex=1',
          },
          {
            label: '산업통상부 공고 제2026-756호, 「2027년도 수출지원기반활용사업 참여기업 모집공고(긴급대응바우처 1차)」(2026-12-21)',
            href: 'https://www.motir.go.kr/kor/article/ATCL7d1e8393f/213892/view?mno=&pageIndex=1',
          },
          {
            label: '기업마당, 「2027년 수출지원기반활용사업 참여기업 모집 공고(산업(패키지)바우처)」(2026-12-21)',
            href: 'https://www.bizinfo.go.kr/sii/siia/selectSIIA200Detail.do?pblancId=PBLN_000000000128485',
          },
          {
            label: '중소벤처기업부 공고 제2026-637호, 「2027년 스마트공장 구축지원사업 모집공고」(2026-11-23)',
            href: 'https://www.bizinfo.go.kr/sii/siia/selectSIIA200Detail.do?pblancId=PBLN_000000000128085',
          },
          {
            label: '경상남도, 「2027년 스마트공장 구축 지원사업 설명회 개최 — 경남 18개 시군 지원비율 60~70%」(2026-12-10)',
            href: 'https://gyeongnampost.com/post/4DIyNB6B',
          },
          {
            label: '중소벤처기업부, 「‘27년 중기부 예산 18.3조 원 규모로 국회 통과」(2026-12-03)',
          },
          {
            label: '중소벤처기업부 공고 제2026-646호, 「2027년 창업중심대학 신규 주관기관 모집공고」(2026-12-02)',
            href: 'https://www.bizinfo.go.kr/sii/siia/selectSIIA200Detail.do?pblancId=PBLN_000000000128233',
          },
          {
            label: '「진주 원도심 상권의 변화 — 중앙시장, 무엇을 이어 갈 것인가」, 2026년 진주시 정책자문교수단 정책과제 발표 자료(2026-12-18)',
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
            label:
              'Granovetter, M. S., 「The Strength of Weak Ties」, 《American Journal of Sociology》 78(6), 1360–1380, 1973',
            href: 'https://www.jstor.org/stable/2776392',
          },
          {
            label:
              'Nahapiet, J., & Ghoshal, S., 「Social Capital, Intellectual Capital, and the Organizational Advantage」, 《Academy of Management Review》 23(2), 242–266, 1998',
            href: 'https://doi.org/10.2307/259373',
          },
          {
            label:
              '김철·박상혁·설병문, 「The role of universities for the change of a network structure in the regional business ecosystem」, 《Asia Pacific Journal of Innovation and Entrepreneurship》 12(1), 77–89, 2018',
          },
          {
            label:
              '이명관·오승희·박상혁, 「사회연결망분석을 통한 신협의 로컬창업 생태계 협력 거버넌스 구조연구」, 《창의정책》 15, 140–163, 2026',
          },
          {
            label:
              '이명관·박상혁·변충규·송인방, 「AI 기반 실행학습을 통한 창업교육 프로그램의 운영과 개선에 관한 실행연구: DINO CAMP 사례」, 《한국창업학회지》 21(1), 23–55, 2026',
          },
        ],
      },
      {
        group: '블로그 원문 (blog.naver.com/gisoopa)',
        items: [
          {
            label: '「닷츠를 보며 피클을 고른 이유 — 에이전트 시대, 왜 기억을 클라우드에 두는가」(2026-12-19)',
            href: 'https://blog.naver.com/gisoopa/224522482752',
          },
          {
            label: '「Dots를 보며 다시 생각한 AI 시대의 실력」(2026-10-11)',
            href: 'https://blog.naver.com/gisoopa/224438285502',
          },
          {
            label: '「진주정신: 기억은 도시를 만들고, 정신은 미래를 설계한다」(2025-04-10)',
            href: 'https://blog.naver.com/gisoopa/223828321815',
          },
          {
            label: '「지폐 찍던 공장이 도시의 기억을 인쇄하다 — 충칭 테스트베드2 로컬 탐방기」(2026-11-22)',
          },
          {
            label: '「국뽕이라 부르기엔 너무 정교한 무대 — 〈충칭 1949〉가 기억을 설계하는 방식」(2026-11-22)',
          },
        ],
      },
      {
        group: '사이트',
        items: [
          {
            label: 'unxlab.org DINO Engineering — 다섯 역량(2026)',
            href: 'https://unxlab.org/ko/dino/',
          },
          {
            label: 'unxlab.org 창업대학원 2027학년도 추가모집 안내(2026)',
            href: 'https://unxlab.org/ko/academics/entrepreneurship/#gsb-2027',
          },
        ],
      },
    ],
  },

  en: {
    label: 'Weekly Journal · No. 2',
    headline: 'The executors change; memory remains — but only where it is built to carry',
    deck:
      'Tools change, and memory stays. It stays only when it is carried as text anyone can read, as the story of a city, and as loose ties between people. Issue No. 2 puts four things on one page: the memory store of the agent era and the 2027 doors now open (Part 1); the spirit of Jinju, two ways of printing memory from Chongqing, and the changing commercial core of Jinju (Part 2); two concepts of connection taken from recent papers (Part 3); and the place where they meet (Part 4).',

    summary: [
      '“Why I chose Pickle after watching Dots” (19 Dec 2026) argues that memory should live not where I am but where agents can reach it — markdown text anyone can read, in a cloud folder. Obsidian and Dropbox were chosen for the file format, not for features.',
      'The 2027 Export Voucher program now accepting applications has a total budget of KRW 94.9bn (Industry Voucher KRW 52.5bn, Rapid Response Voucher KRW 42.4bn) and runs 21 Dec 2026 – 8 Jan 2027, 18:00 KST. The “Manufacturing AI” smart-factory track covers 500 firms for up to KRW 200m and closes 6 Jan 2027, 17:00 KST; the government support rate for Gyeongnam’s 18 cities and counties rises to 60–70%.',
      'The spirit of Jinju runs from shared reality to collective memory to spirit. Chongqing printed and sold memory in two ways — TESTBED2 (about CNY 90m) and the theater show “Chongqing 1949” (about CNY 800m) — and the 18 Dec 2026 policy advisory talk set a 28.6% ten-year decline in downtown Jungang-dong residents beside a retail concentration 2.17 times the average of 14 districts, closing with “link the road, link the spirit, link the memory.”',
      'Part 3 takes two concepts from two papers. In a survey of 282 job changers, 55.6% of the 54 who found a job through a contact had seen that contact only occasionally (Granovetter, 1973). Social capital works through structural, relational and cognitive dimensions to support the creation of knowledge (Nahapiet & Ghoshal, 1998).',
    ],

    figures: [
      {
        value: 'KRW 94.9bn',
        label: '2027 Export Voucher total budget — applications 21 Dec 2026 – 8 Jan 2027, 18:00 KST',
        note: 'MOTIR & KOTRA (21 Dec 2026) · Industry Voucher KRW 52.5bn, Rapid Response Voucher KRW 42.4bn',
      },
      {
        value: 'KRW 441.1bn',
        label: 'Confirmed 2027 budget for “Everyone’s Startup”',
        note: 'National Assembly plenary, 2 Dec 2026 · MSS briefing, 3 Dec 2026 · twice a year, 20,000 participants in total',
      },
      {
        value: '60–70%',
        label: 'Government support rate for 2027 smart factories in Gyeongnam’s 18 cities and counties',
        note: 'MSS Notice 2026-637 · Gyeongnam Province, 10 Dec 2026 · 60% in Changwon, Jinju, Sacheon, Gimhae, Geoje and Yangsan; 70% in the other 12',
      },
      {
        value: '−28.6%',
        label: 'Change in Jungang-dong residents, Jinju (end of 2014 → end of 2024)',
        note: 'KOSIS resident registration statistics · Jinju policy advisory talk, 18 Dec 2026 · 4,144 fewer residents',
      },
    ],

    sections: [
      {
        no: 'Part 1',
        title: 'AI·AX and personal knowledge management — the memory store of the agent era, and the 2027 doors now open',
        strap: 'Before changing tools, decide where memory will live',
        lead:
          'To stop explaining everything again every time you change AI, decide first where memory stays. This week’s Part 1 sets out why memory belongs in cloud text in the agent era, and lays five 2027 programs — open now or opening soon as of 22 Dec 2026 — side by side.',
        body: [
          'Part 1 asks two questions. Where do we keep memory that several agents read together, and what do we prepare with that memory? The first already has an answer: a file format anyone can read, in a cloud folder anyone can reach. The second is answered by the dates and conditions in the notices.',
          'Memory and funding look distant but address the same problem: what to keep, where to put it, and how to let the next person find it again. Only the team whose past record can be found again will edit what it already wrote instead of starting from a blank page at the January door.',
        ],
        cases: [
          {
            kicker: 'Personal knowledge management · memory store',
            title: 'Why Pickle after Dots — memory lives not where I am but where agents can reach',
            meta:
              'Blog, “Why I chose Pickle after watching Dots — the agent era, and why memory belongs in the cloud” (19 Dec 2026) · blog.naver.com/gisoopa/224522482752',
            facts: [
              {
                text:
                  'The post follows up “What skill matters in the AI era, looking at Dots” (11 Oct 2026), which said that executors keep changing while good data and good processes remain. It had argued that every note should be kept as markdown (.md) outside any AI, but gave no answer to where that data should live or which workers would read it.',
                source: '“Why I chose Pickle after watching Dots” (19 Dec 2026)',
              },
              {
                text:
                  'On 25 October the AI assistant Pickle was started and named Simon. Two months later there is one chief of staff and five headquarters desks plus three outside agents (Luke on Claude, Daniel on ChatGPT, Andrew on Meta), each working from its own room. The question shifted from “which AI is smarter” to “where do we keep memory that several AIs read together”.',
                source: 'same post',
              },
              {
                text:
                  'In early December three Notion workspaces (87 files), 6,177 lines of Workflowy and 87 Evernote notebooks accumulated since 2011 were moved into one Obsidian vault; the Evernote subscription was cancelled and the Workflowy account deleted. Obsidian was chosen for its file format (.md), not its features.',
                source: 'same post',
              },
              {
                text:
                  'The canonical store is the Dropbox folder “gisoopa vault / Human Vault”. My laptop, my Mac mini and agents in the cloud all read the same folder. Outside agents write only to a designated inbox; the last human decision is taken by the chief of staff and written into the main file. Hooks that edit files automatically stay outside the synced folder, local to the Mac mini.',
                source: 'same post · operating rules described there',
              },
              {
                text:
                  'At 23:59 each night the day’s decisions and ideas are summarized into a log, and outputs from the three outside agents gather in the inbox to be collected during the 07:22 morning briefing. The first files arrived on 14 December.',
                source: 'same post',
              },
            ],
            views: [
              'A markdown file opens in a plain text editor without Obsidian, and any AI model reads it without special connectors. If a company closes or raises its price, the memory stays in my folder.',
              'Memory should live not where I am but where agents can reach it. An agent assembling the 07:22 briefing cannot read the hard disk of an office PC that is switched on only during the day.',
              'With several agents, a shared folder becomes a letterbox. Claude, ChatGPT and Meta cannot hold a real-time conversation; one leaves a document and another reads it later.',
              'What lasts longest in the agent era is not the smartest model but a structure of memory organized so that any model can read it.',
            ],
            line: '“The executors change and memory remains — but only when that memory lives as text in the cloud.”',
          },
          {
            kicker: 'Funding radar · 2027',
            title: 'Doors open now — export vouchers close 8 Jan, smart factories 6 Jan, the rest in January–February',
            meta:
              'MOTIR & KOTRA (21 Dec 2026) · MSS Notice 2026-637 · MSS briefing 3 Dec 2026 · MSS Notice 2026-646',
            facts: [
              {
                text:
                  'The 2027 Export Support Base Utilization program (Export Voucher) has a total budget of KRW 94.9bn: KRW 52.5bn for the Industry Voucher (up to KRW 200m per firm, doubled from KRW 100m) and KRW 42.4bn for the Rapid Response Voucher (up to KRW 150m). Applications run from Monday 21 December 2026 to Friday 8 January 2027, 18:00 KST, online at exportvoucher.com.',
                source: 'MOTIR & KOTRA release (21 Dec 2026) · MOTIR Notice 2026-756',
              },
              {
                text:
                  'The “Manufacturing AI” track of the 2027 smart-factory program covers 500 firms: 9 months and up to KRW 200m for AI-factory building, or 6 months and up to KRW 50m for data collection and validation. Applications run from Monday 7 December 2026 to Wednesday 6 January 2027, 17:00 KST, online at smart-factory.kr.',
                source: 'MSS Notice 2026-637 (23 Nov 2026)',
              },
              {
                text:
                  'From 2027 the government support rate for the general track and the manufacturing AI track moves from a flat 50% to 50–70% varying by region. In Gyeongnam the rate rises to 60–70% across 18 cities and counties: 60% in Changwon, Jinju, Sacheon, Gimhae, Geoje and Yangsan, and 70% in Tongyeong, Miryang, Uiryeong, Haman, Changnyeong, Goseong, Namhae, Hadong, Sancheong, Hamyang, Geochang and Hapcheon.',
                source: 'Gyeongnam Province, 10 Dec 2026',
              },
              {
                text:
                  '“Everyone’s Startup”, which absorbs the former Preliminary Startup Package, was confirmed at a 2027 budget of KRW 441.1bn and expanded to twice a year for 20,000 participants in total. It was passed at the National Assembly plenary on 2 December 2026 and confirmed in the MSS briefing of 3 December 2026.',
                source: 'National Assembly plenary (2 Dec 2026) · MSS briefing (3 Dec 2026)',
              },
              {
                text:
                  'The 2027 Early Startup Package has a budget of KRW 46.92bn (government draft) for 520 firms (400 general, 120 milestone). The deep-tech track is abolished, the five-poles three-specials regional structure applies, and the call for firms is announced for January–February 2027.',
                source: '2027 Early Startup / Startup Leap Package managing-institution notice (Nov 2026) · firm call announced for Jan–Feb 2027',
              },
              {
                text:
                  'The 2027 Startup-Centered University program is at KRW 108.3bn in the government draft, up from KRW 88.3bn in 2026. A notice recruiting new managing institutions was posted on 2 December 2026 (applications 2–23 December, 16:00), with the call for startup firms announced for February 2027.',
                source: 'MSS Notice 2026-646 (2 Dec 2026)',
              },
            ],
            views: [
              'Two doors can be entered right now. Export vouchers close on 8 January at 18:00 and the manufacturing AI smart-factory track on 6 January at 17:00. The rest open in January and February 2027.',
              'The higher rate in Gyeongnam is a real change for local firms: for the same project cost, a 60–70% government share means less cash from the firm. Still, the notices say the number of projects and the conditions may change with budget review, and that caveat should be read too.',
              'The Startup-Centered University notice recruits managing institutions, not startup applicants. A university must first be selected, and a separate call for firms follows later.',
              'The moment a door opens is fixed; the moment preparation ends differs by team. The team that can find its past results, costs, customers and transactions again has the advantage at the January door.',
            ],
            line: '“The opening time is fixed. The time to finish preparing is yours to set.”',
          },
        ],
        closing:
          'Part 1 ends briefly. Memory stays not in the smartest model but in a format and place any model can read. And only when that memory can be found again can you write the next sentence at the January notice.',
      },

      {
        no: 'Part 2',
        title: 'Local startups and “The AI Startup Facilitator” — memory makes the city, spirit designs the future',
        strap: 'From the spirit of Jinju to two ways of printing memory in Chongqing and the changing core of the old town — memory passes to the next generation only when someone edits and operates it',
        lead:
          'This part draws on posts I wrote on my Naver blog (blog.naver.com/gisoopa), the public policy advisory presentation I gave to the Jinju city government on 18 December 2026, and “The AI Startup Facilitator” (CommunicationBooks, 2026), written with Dr Lee Myeong-gwan. The spirit of Jinju shows memory becoming a city’s spirit; the Chongqing series shows two ways memory is edited into space and stage; the policy talk asks how that memory is operated on a commercial street.',
        body: [
          'The four materials sit at different layers. The spirit of Jinju is the layer of time; the two ways of memory in Chongqing are the layer of space and capital; the downtown Jinju talk is the layer of today’s shops and market; the book is the layer of a founder turning local memory into the language of business.',
          'One sentence overlaps across them. Memory does not cross by itself. Someone has to edit it, pay for it and tell it again before it reaches the next person. In Jinju, Mr Kim Jang-ha and Jisu Elementary School pay that cost; in Chongqing, the cheap upper floors and a CNY 800m theater pay it; in Jungang Market, the story of one shopkeeper and one regular customer pays it.',
        ],
        cases: [
          {
            kicker: 'The spirit of Jinju · the grammar of memory',
            title: 'Shared reality → collective memory → spirit: three axes that make a city a city',
            meta:
              'Blog, “The spirit of Jinju: memory makes the city, spirit designs the future” (10 Apr 2025) · blog.naver.com/gisoopa/223828321815',
            facts: [
              {
                text:
                  'The post defines what makes a city a city as not buildings, population or industry but the experience people live through together (shared reality), the memory generations share (collective memory), and a spirit practised over time.',
                source: '“The spirit of Jinju” (10 Apr 2025)',
              },
              {
                text:
                  'Collective memory is experience that passes across generations as story, remains as symbol and is repeated in action. Through these two axes the whole city has acted like a single person, and its spiritual archive holds Nammyeong Jo Sik, the battle of Jinju Castle, the Hyeongpyeong movement, Jisu Elementary School and the K-Entrepreneurship Center, and Mr Kim Jang-ha’s scholarships and giving.',
                source: 'same post',
              },
              {
                text:
                  'Nammyeong Jo Sik (1501–1572) held that learning must be life itself, with gyeong (reverence) and ui (righteousness) at its core. His pupils proved the philosophy in the Imjin and Jeongyu wars as leaders of volunteer militias. Jinju held the castle once and lost it once, the post says, but its spirit never fell.',
                source: 'same post',
              },
              {
                text:
                  'The Hyeongpyeong movement of 1923 was led by people called “baekjeong”, demanding a society without discrimination. Yangban scholars such as Kang Sang-ho and Shin Hyeon-su joined, and the message was carved deep into Jinju’s collective memory.',
                source: 'same post',
              },
              {
                text:
                  'Jisu Elementary School is where Lee Byung-chull of Samsung, Koo In-hwoi of LG, Cho Hong-je of Hyosung and Huh Man-jung of GS grew up. The K-Entrepreneurship Center built on the site carries a community-based ethical entrepreneurship forward. Mr Kim Jang-ha left the sentence, “You do not need to thank me. What I received from society, I give to you. If you wish to repay, repay it to society,” and the post writes, “A city with a living spirit never disappears.”',
                source: 'same post',
              },
            ],
            views: [
              'The spine of the post is not a slogan but a three-step argument: experience → memory → spirit. It locates a city’s identity not in an image or a slogan but in the experience lived together and the way it is passed on.',
              'Jinju’s memory is not a past fixed in a museum; it is repeated today in scholarships, giving and quiet practice. Memory that repeats becomes spirit.',
            ],
            line: '“A city with a living spirit never disappears.”',
          },
          {
            kicker: 'Chongqing series · the memory industry',
            title: 'TESTBED2 and “Chongqing 1949” — two ways of printing memory',
            meta:
              'Blog series “Two ways of memory in Chongqing”, parts 1–2 (22 Nov 2026) · TESTBED2 at Eling, Chongqing, and the “Chongqing 1949” theater at Ciqikou',
            facts: [
              {
                text:
                  'TESTBED2 (Erchang) began as the Central Bank printing plant built in 1937. Renamed “Chongqing Printing Plant No. 2” in 1953, it printed ration coupons such as grain and oil coupons instead of banknotes, then cigarette, liquor and medicine labels and packaging. When the plant closed in 2012, a protected redevelopment began in 2015 with about CNY 90m; its slogan is “memory reborn”.',
                source: '“Two ways of memory in Chongqing”, part 1 (22 Nov 2026)',
              },
              {
                text:
                  'Part 1 reads the place as a “test bed” and a “sandwich”. Its zones are all named TEST— (TESTHOTEL, TESTART, TESTDESIGN, TESTFOOD); parasitic architecture adds small structures onto old buildings, and a vertical rent design — expensive ground floor, cheap upper floors — keeps creators there. In the goods shop, a young artist’s note said: “The visual images insist on original hand drawing and use neither cheap materials nor AI generation.”',
                source: 'same, part 1',
              },
              {
                text:
                  '“Chongqing 1949” is a 70-minute show in a 1,497-seat, 25,000 m² theater that cost about CNY 800m. Five rings each rotate 360 degrees, and in rings 4 and 5 the audience itself turns. Part 2 records more than 900 performances a year on average, 4 million cumulative viewers, 70% young people and one-fifth foreign visitors.',
                source: '“Two ways of memory in Chongqing”, part 2 (22 Nov 2026)',
              },
              {
                text:
                  'Part 2 analyzes how ideological conflict is translated into a family conflict among three brothers, and memory is compressed into 70 minutes that run from suffering to sacrifice to the sublime. Side by side, Erchang plants memory along a day’s route so visitors return, while “Chongqing 1949” compresses it into 70 minutes so it stays at once.',
                source: 'same, part 2',
              },
              {
                text:
                  'Their accounting differs too. Erchang’s memory is converted into rent and retail sales; “Chongqing 1949” into tickets and tour packages. The post writes, “Collective memory does not cross for free. Someone has to pay for it every day for it to cross.”',
                source: 'same, parts 1–2',
              },
            ],
            views: [
              'Erchang is a memory method on a small scale: merchants and creators own the memory, and visitors consume it by walking a day’s route. “Chongqing 1949” is on a huge scale: the city and the state design the narrative, and the audience is invited as a witness in the middle of the event.',
              'Part 2 brings back the sentence “the state records in numbers, but the city remembers in faces” through Hosier Lane. Who holds the right to edit, and is the audience a consumer or a witness — those are the questions left.',
            ],
            line: '“Collective memory does not cross for free. Someone has to pay for it every day for it to cross.”',
          },
          {
            kicker: 'Downtown Jinju · policy advisory talk',
            title: 'Jungang Market, what shall we carry on? — 28.6% and 2.17x side by side',
            meta:
              '“Change in Jinju’s downtown commercial district — Jungang Market, what shall we carry on?” · 2026 Jinju City policy advisory professors’ policy task presentation (18 Dec 2026, Jinju City Hall)',
            facts: [
              {
                text:
                  'From 2014 to 2024 the year-end population of Jinju’s 14 urban districts rose by 48,053 in the four districts with new housing (Chungmu-gongdong, Gaho-dong, Chojang-dong, Panmun-dong) and fell by 42,425 in the other ten, a net gain of 5,628. Panmun-dong fell 13.0% after a peak in the second half of 2016, and Chojang-dong 5.3% after a peak in the first half of 2020.',
                source: 'presentation, pp. 2–4 · KOSIS Gyeongnam resident registration statistics',
              },
              {
                text:
                  'Jungang-dong, beside Jungang Market, lost 28.6% of its residents (4,144 people) between the end of 2014 and the end of 2024, the largest fall; Seongbuk-dong lost 22.9% (2,896). Jungang-dong’s residents per household went from 2.11 to 1.69 (first half of 2013 → second half of 2024), and the share aged 65 and over rose from 19.5% to 41.8% (first half of 2013 → 2025). For Jinju as a whole in 2025 the share was 22.1%.',
                source: 'presentation, pp. 4–5 · KOSIS',
              },
              {
                text:
                  'Yet with the 14-district average set at 1, Jungang-dong’s business share is 2.17 times in retail, 1.57 times in wholesale and commodity brokerage, and 1.78 times in health services. Retail was 2.18 times in 2020 as well: even as the number of businesses fell, the concentration held.',
                source: 'presentation, p. 13 · share of businesses by industry, 2024',
              },
              {
                text:
                  'Two 2026 field walks of the old town were held with 14 participants each. Views clustered around everyday living space, alleys after weekend events, and access and things to see; from Chokseongmun gate at Jinju Castle to Jungang Market is about 790 m, roughly 13 minutes on foot (by map route, before field measurement).',
                source: 'presentation, pp. 11, 14 · walking route query (12 Dec 2026)',
              },
              {
                text:
                  'The central question is, “While keeping the shops residents need, what do we hand to the next generation?” The policy proposal is to give visitors to Jinju Castle a reason to stay in Jungang Market — eat one meal at a market diner and hear the story of the owner and a regular customer — and to ask an owner and a regular at one shop to choose one promise to pass to the next owner.',
                source: 'presentation, pp. 12, 16, 19',
              },
              {
                text:
                  'The schedule runs from district indicators and follow-up checks and preparing a pilot stretch in the first half of 2027, to operating the first joint business in one walking zone in 2027–2029, and reviewing sites with accumulated operating experience after 2029. The last sentence is “Link the road, link the spirit, link the memory.”',
                source: 'presentation, pp. 27, 29',
              },
            ],
            views: [
              'The two numbers are not a contradiction. People have left, but the selling function that draws residents from other districts remains. The talk reads the concentration of retail, wholesale and health services above the 14-district average as evidence that “residents of other districts still find selling functions here, a starting point for joint sales by specialist retailers and wholesalers”.',
              'The focus is not only rent or physical renewal but the story of one shop: an owner works alongside a successor and passes on the touch of the hand and how to treat regular customers, and that story is heard by QR code on a walking map. That treats memory as an asset of the commercial district.',
              'Still, there is no data yet on visitor numbers or the share of visitors entering the market. The talk itself says it will “divide two paths, test and confirm”, so it does not put an estimate first.',
              'The sentence “memory makes the city and spirit designs the future” is translated here into the language of a market. Linking roads is, in the end, linking points into lines and lines into an area.',
            ],
            line: '“Link the road, link the spirit, link the memory.”',
          },
          {
            kicker: 'Book · the language of connection',
            title: 'The method is the same; the material must differ — structuring local memory into the language of business',
            meta: '“The AI Startup Facilitator”, ch. 2, 6 and 9 (Park & Lee, CommunicationBooks, 2026)',
            facts: [
              {
                text:
                  'Chapter 2 says the question that translates a resource into an opportunity moves in three directions: changing the target (“Who would find this resource newest?”), the situation (“At what moment would you want to give it as a gift?”), and the meaning (“Is it a material that can carry the image of local memory, health and care?”).',
                source: '“The AI Startup Facilitator”, ch. 2',
              },
              {
                text:
                  'One DINO CAMP team asked generative AI what could be made of Jinju’s beans, received a list of ordinary menu items, and rewrote the question — “recommend again, a gift-friendly product with good shelf life” — to reach the slogan “RE:GAM, again a thankful snack”. The book writes, “An old material becomes the ground for a healthy snack, and the region’s name becomes the story of a gift.”',
                source: 'same, ch. 2 · citing Lee et al. (2026: 44)',
              },
              {
                text:
                  'Chapter 6 sees a local revenue model working not as a single sales channel but as a bundle of relationships: a product sale leads to a subscription, connects to an experience, meets institutional supply or a local event, and returns to the story of a local brand. Its advice is to separate “who uses it” from “who pays for it”.',
                source: 'same, ch. 6',
              },
              {
                text:
                  'Chapter 9 says that when one region’s solution moves to another, “what must be standardized is the procedure, not the answer”. “What is the same is the method; what must differ is the material.” If beans were the starting point in Jinju, tea, spices, textiles, tourism resources or young people’s experience of moving may be the starting point elsewhere.',
                source: 'same, ch. 9',
              },
            ],
            views: [
              'A region’s old materials are usually undervalued because they are too familiar. The book does not deny that familiarity; it changes the question and translates it into trust and story.',
              'Structuring memory is not packaging the old. It is making clear who seeks it again and why, who pays, and what relationships it connects. “When the heart meets structure, structure meets revenue, and revenue revives relationships in the region” a firm that stays in the region is made.',
            ],
            line: '“What is the same is the method; what must differ is the material.”',
          },
        ],
        closing:
          'The time of the spirit of Jinju, the space of Chongqing, the shops of Jungang Market and the questions of the book meet in one place. Memory does not simply remain. It crosses to the next generation only when someone edits it, someone pays for it, and someone hands it to the next person.',
      },

      {
        no: 'Part 3',
        title: 'Two concepts taken from papers — weak ties, and the three dimensions of social capital',
        strap: 'A good paper leaves behind a concept you can use for the next judgment',
        lead:
          'Part 3 opens two papers on connection: the logic of weak ties (“a person you see only now and then carries different news”), and a framework that divides social capital into structural, relational and cognitive dimensions. Each is one line of definition, two pieces of evidence and one boundary condition.',
        body: [
          'Both papers use the word network, but they measure different things. Granovetter (1973) measures the strength of a tie between a person and someone they know; Nahapiet and Ghoshal (1998) treat the network as capital and ask how knowledge is created through it.',
          'Side by side, one question remains: “Do I know enough people, or do the people I know live in different worlds?” The memory store in Part 1, and the spirit of Jinju and Jungang Market in Part 2, ask this question in other words.',
        ],
        cases: [
          {
            kicker: 'Concept 1 · weak ties',
            title: 'A person you see now and then carries unfamiliar news',
            meta: 'Granovetter (1973), American Journal of Sociology 78(6), 1360–1380',
            facts: [
              {
                text:
                  'The strength of a tie is defined as a combination of time, emotional intensity, intimacy (mutual confiding) and reciprocal services. The stronger the tie, the more two people’s friendship circles overlap; weak ties bridge between different groups.',
                source: 'Granovetter (1973), pp. 1361–1362',
              },
              {
                text:
                  'In a study of 282 professional, technical and managerial job changers in a Boston suburb, the 54 who found a job through a contact were asked how often they saw that contact. Often (at least twice a week) 16.7%, occasionally (more than once a year, less than twice a week) 55.6%, rarely (once a year or less) 27.8%.',
                source: 'same paper, p. 1371 · N=54',
              },
              {
                text:
                  'Tracing where job information came from, 39.1% came directly from a prospective employer the respondent already knew, 45.3% passed through one intermediary, 12.5% through two, and 3.1% through three or more.',
                source: 'same paper, p. 1372 · N=64',
              },
              {
                text:
                  'Boundary condition — weak ties are not always better. A footnote relays the objection that most of a person’s ties are weak anyway, so more job information may simply flow through them, and says the objection remains inconclusive for lack of baseline data on acquaintance networks. Strong ties give motivation and trust; weak ties give different information.',
                source: 'same paper, p. 1372 · note 18',
              },
            ],
            views: [
              'The power of weak ties does not come from knowing many people. It comes from one bridge to someone in another circle, outside the small ring of people who all know each other.',
              'The paper also shows that information arrives within one or two steps rather than along long chains. “Whom do I connect to” is therefore a different question from “how many people can I contact”.',
              'The same applies to local founders. A new customer, channel or piece of local news often arrives from someone long out of touch rather than from a close partner or colleague.',
            ],
            line: '“Strong ties pat you on the back; weak ties bring news from another world.”',
          },
          {
            kicker: 'Concept 2 · the three dimensions of social capital',
            title: 'Whom you can reach, how much you trust, what words you share',
            meta: 'Nahapiet & Ghoshal (1998), Academy of Management Review 23(2), 242–266',
            facts: [
              {
                text:
                  'Social capital is defined as “the sum of the actual and potential resources embedded within, available through, and derived from the network of relationships possessed by an individual or social unit”. It covers both the network itself and the assets that can be mobilized through it.',
                source: 'Nahapiet & Ghoshal (1998), p. 243',
              },
              {
                text:
                  'First, the structural dimension is the overall pattern of connections between actors — “who you reach and how you reach them”. Second, the relational dimension is the assets created and leveraged through relationships: trust, norms and sanctions, obligations and expectations, identity. Third, the cognitive dimension is “those resources providing shared representations, interpretations, and systems of meaning among parties”, including shared language, codes and narratives.',
                source: 'same paper, p. 244',
              },
              {
                text:
                  'The paper argues three things: social capital facilitates the creation of new intellectual capital; organizations are institutional settings conducive to high levels of social capital; and therefore, within limits, firms have an advantage over markets in creating and sharing intellectual capital.',
                source: 'same paper, p. 242 (abstract)',
              },
              {
                text:
                  'Boundary condition — the three dimensions are separated for analysis and are in fact deeply interrelated. Social capital is owned jointly by the parties and cannot easily be traded: “Friendships and obligations do not readily pass from one person to another.”',
                source: 'same paper, pp. 243–244',
              },
            ],
            views: [
              'The framework overlaps with Part 2. Shared reality and collective memory are the cognitive dimension’s shared narratives; Mr Kim Jang-ha’s scholarships and trust are the relational dimension; places and institutions such as the Hyeongpyeong movement and Jisu Elementary School are the structural dimension.',
              'Social capital is an asset an individual cannot transfer. Structuring memory is therefore not about my getting faster alone but about letting the next person reach this asset.',
              'The cognitive dimension is what stops us explaining from scratch every time we talk to AI. An agent and a person who share the same language and narratives reach the same judgment with fewer questions.',
            ],
            line: '“Friendships and obligations do not readily pass from one person to another.”',
          },
          {
            kicker: 'How to read · the two papers side by side',
            title: 'The same word “network”, different questions — differences confirmed in the source text',
            meta: 'a record of checking the two papers against their source texts',
            facts: [
              {
                text:
                  'Granovetter (1973) defines tie strength through time, emotional intensity, intimacy and reciprocal services, yet in the study he uses “how often did you see that person” as the measure. A footnote says this corresponds to the first of the four dimensions only.',
                source: 'Granovetter (1973), pp. 1361, 1371 · note 15',
              },
              {
                text:
                  'Nahapiet and Ghoshal (1998) cite “weak ties” (Granovetter, 1973) when illustrating resources reachable through networks, saying members gain privileged access to information and opportunities. They also say their separation of the structural and relational dimensions draws on Granovetter’s (1992) discussion of structural and relational embeddedness.',
                source: 'Nahapiet & Ghoshal (1998), pp. 243–244',
              },
              {
                text:
                  'The questions also differ. Granovetter asks where people get job information; Nahapiet and Ghoshal ask how social capital becomes new intellectual capital and present a model of hypothesized relationships.',
                source: 'comparison of each paper’s research question and abstract',
              },
            ],
            views: [
              'A similar name does not mean the same thing is measured. A study counting the frequency of ties and a study explaining how networks create knowledge must be cited differently.',
              'Comparing with the source leaves a record of what the paper actually measured. An AI summary smooths that difference away. Use the summary to read; use the source to cite.',
            ],
            line: '“Concepts with the same name measure different things in different papers.”',
          },
        ],
        closing:
          'A good paper does not leave a conclusion behind; it leaves a concept. One definition, two pieces of evidence and one boundary condition turn someone else’s research into a tool for your own judgment. Both concepts this week train the eye to see the quantity and the quality of connection: whether you have a bridge to another world matters more than how many people you know.',
      },

      {
        no: 'Part 4',
        title: 'This week’s insight — connection is the design that carries memory across',
        strap: 'Four materials on one line, handed to the next semester and the next project',
        lead:
          'To stop explaining from scratch every time we speak to AI, we first build a place where memory stays and a path that carries it. That is what the N (Network) in DINO Engineering asks about.',
        body: [
          'This week’s four materials meet in one question. The memory store in Part 1 puts memory in a format anyone can read; the spirit of Jinju, Chongqing and Jungang Market in Part 2 edit and operate memory; the weak ties and social capital in Part 3 show which connections carry that memory across.',
          'The N (Network) in DINO Engineering asks, “Can the next person find the basis of the decision?” It weaves tested experience into a knowledge network that can be reused, and it also connects people — customers, staff and partner institutions — so they understand each other’s roles and judge together. When a shop’s order records, a lab’s verification table and a city’s memory are kept in a shared form, the next person and the next agent can find the basis without being told everything again.',
          'Two papers from the lab worked on the same question. Kim, Park and Seol (2018) examined the role universities play in changing the network structure of a regional business ecosystem, and Lee, Oh and Park (2026) examined the brokering role a local credit union plays in a local startup ecosystem. The weak ties of Part 3 apply to connections inside the lab as well.',
          'The additional master’s intake in the Department of Entrepreneurship at Gyeongsang National University’s Graduate School of Entrepreneurship for 2027 takes applications online from 09:00 on 4 January to 16:00 on 8 January 2027. The graduate school is a special graduate school master’s program, and the department sits on the 5th floor of Naedong Campus. Both daytime and evening classes are available; teaching combines entrepreneurship case studies, team projects, field practice and an overseas program. What the classes handle, in the end, is structuring the memory of one’s own region and business into the language of business.',
          'The same goes for preparing for 2027. Before reading the conditions of a funding call, make sure the lab can find which data it validated and which failures it recorded over the past three years. The moment a door opens is fixed; what you carry to that door can be decided in advance.',
        ],
        closing:
          'Facts carry a source and a year, interpretation is labeled as interpretation, and what was not confirmed is written as unconfirmed. The rule this paper keeps comes from the same place.',
      },
    ],

    insight: {
      line: 'Connection is not the power to know more; it is the power to let the next person find the basis again.',
      body: [
        'Teaching trains that connection. The fall 2026 course used “The AI Startup Facilitator” as its common corpus and spent 11 sessions practising the separation of a cited source, an AI summary and one’s own reading. In 2027 the course will add regional field records — interviews and local travel notes — so students can take them into their own research questions.',
        'The 2027 additional intake to the Graduate School of Entrepreneurship takes applications from 09:00 on 4 January to 16:00 on 8 January 2027. It is a special graduate school master’s program with both daytime and evening classes, and the Department of Entrepreneurship is on the 5th floor of Naedong Campus. Teaching combines entrepreneurship case studies, team projects, field practice and an overseas program.',
        'Business is where that record is used. The 2027 export voucher window closes on 8 January at 18:00 and the manufacturing AI smart-factory window on 6 January at 17:00. What to prepare before then is not reading the notices afresh but arranging past results, costs, customers and transaction records so that they can be found again.',
      ],
      links: [
        {
          label: 'DINO Engineering — five capabilities',
          href: '/en/dino/',
          note: 'Discovery, innovation, network, optimization, field execution',
        },
        {
          label: 'Graduate School of Entrepreneurship · 2027 additional intake',
          href: '/en/academics/entrepreneurship/#gsb-2027',
          note: 'Apply 4 Jan 2027, 09:00–8 Jan 2027, 16:00 · master’s program · daytime and evening classes · 5th floor, Naedong Campus',
        },
        {
          label: 'Entrepreneurship Consulting Research · public lesson plans',
          href: '/en/teaching/2026-fall-consulting-research/',
          note: '11 sessions and the public lesson plans',
        },
      ],
    },

    note: {
      title: 'Editor’s note — how this paper separates fact from interpretation',
      body: [
        'Confirmed facts carry a source and a year. Interpretation is marked as such, and the text distinguishes what was said in the field from this paper’s own judgment.',
        'Part 2 rests on three sources: the text of posts I wrote and published on my Naver blog (the spirit of Jinju and the Chongqing series), the public policy advisory presentation given to the Jinju city government on 18 December 2026, and “The AI Startup Facilitator” (CommunicationBooks, 2026), written with Dr Lee Myeong-gwan.',
        'Amounts and dates for funding programs are taken from the notices and government releases. Figures confirmed by the National Assembly are distinguished from government drafts, and unverified values are not asserted. Ratios and totals obtained by calculation are marked as calculations.',
        'The two papers in Part 3 were checked against their source texts, with authors, years and page numbers, and what each paper measured was compared with the literature it cites.',
        'This paper begins with the launch issue of 16 December 2026 and appears every Wednesday.',
      ],
    },

    sources: [
      {
        group: 'Government and public documents',
        items: [
          {
            label: 'MOTIR & KOTRA, “Bigger and faster support: KRW 94.9bn for 2027 export vouchers” (21 Dec 2026)',
            href: 'https://www.motir.go.kr/kor/article/ATCL3f49a5a8c/172567/view?mno=&pageIndex=1',
          },
          {
            label: 'MOTIR Notice 2026-756, 2027 Export Support Base Utilization program, Rapid Response Voucher first round (21 Dec 2026)',
            href: 'https://www.motir.go.kr/kor/article/ATCL7d1e8393f/213892/view?mno=&pageIndex=1',
          },
          {
            label: 'Bizinfo, 2027 Export Support Base Utilization program — Industry (Package) Voucher call (21 Dec 2026)',
            href: 'https://www.bizinfo.go.kr/sii/siia/selectSIIA200Detail.do?pblancId=PBLN_000000000128485',
          },
          {
            label: 'MSS Notice 2026-637, 2027 Smart Factory Construction Support program call (23 Nov 2026)',
            href: 'https://www.bizinfo.go.kr/sii/siia/selectSIIA200Detail.do?pblancId=PBLN_000000000128085',
          },
          {
            label: 'Gyeongnam Province, 2027 smart-factory support briefing — support rate for 18 cities and counties 60–70% (10 Dec 2026)',
            href: 'https://gyeongnampost.com/post/4DIyNB6B',
          },
          {
            label: 'MSS, 2027 MSS budget of KRW 18.3tn passes the National Assembly (3 Dec 2026)',
          },
          {
            label: 'MSS Notice 2026-646, 2027 Startup-Centered University new managing institutions call (2 Dec 2026)',
            href: 'https://www.bizinfo.go.kr/sii/siia/selectSIIA200Detail.do?pblancId=PBLN_000000000128233',
          },
          {
            label: '“Change in Jinju’s downtown commercial district — Jungang Market, what shall we carry on?”, 2026 Jinju City policy advisory professors’ policy task presentation (18 Dec 2026)',
          },
        ],
      },
      {
        group: 'Books and papers',
        items: [
          {
            label: 'Sanghyeok Park & Lee Myeong-gwan, “The AI Startup Facilitator”, CommunicationBooks, 2026 (AI-mungo series)',
          },
          {
            label: 'Granovetter, M. S., “The Strength of Weak Ties”, American Journal of Sociology 78(6), 1360–1380, 1973',
            href: 'https://www.jstor.org/stable/2776392',
          },
          {
            label: 'Nahapiet, J., & Ghoshal, S., “Social Capital, Intellectual Capital, and the Organizational Advantage”, Academy of Management Review 23(2), 242–266, 1998',
            href: 'https://doi.org/10.2307/259373',
          },
          {
            label: 'Kim, C., Sanghyeok Park, & Seol, B. M., “The role of universities for the change of a network structure in the regional business ecosystem”, Asia Pacific Journal of Innovation and Entrepreneurship 12(1), 77–89, 2018',
          },
          {
            label: 'Lee Myeong-gwan, Oh Seung-hee & Sanghyeok Park, “A social network analysis of cooperative governance in a credit union’s local startup ecosystem”, Creativity and Policy 15, 140–163, 2026',
          },
          {
            label: 'Lee Myeong-gwan, Sanghyeok Park, Byun Chung-gyu & Song In-bang, “An action research on running and improving an AI-based action-learning startup program: the DINO CAMP case”, Journal of the Korean Entrepreneurship Society 21(1), 23–55, 2026',
          },
        ],
      },
      {
        group: 'Blog originals (blog.naver.com/gisoopa)',
        items: [
          {
            label: '“Why I chose Pickle after watching Dots — the agent era, and why memory belongs in the cloud” (19 Dec 2026)',
            href: 'https://blog.naver.com/gisoopa/224522482752',
          },
          {
            label: '“What skill matters in the AI era, looking at Dots” (11 Oct 2026)',
            href: 'https://blog.naver.com/gisoopa/224438285502',
          },
          {
            label: '“The spirit of Jinju: memory makes the city, spirit designs the future” (10 Apr 2025)',
            href: 'https://blog.naver.com/gisoopa/223828321815',
          },
          {
            label: '“The factory that printed banknotes prints the city’s memory — TESTBED2, Chongqing” (22 Nov 2026)',
          },
          {
            label: '“Too carefully staged to call it jingoism — how ‘Chongqing 1949’ designs memory” (22 Nov 2026)',
          },
        ],
      },
      {
        group: 'Site',
        items: [
          {
            label: 'unxlab.org DINO Engineering — five capabilities (2026)',
            href: 'https://unxlab.org/en/dino/',
          },
          {
            label: 'unxlab.org Graduate School of Entrepreneurship · 2027 additional intake (2026)',
            href: 'https://unxlab.org/en/academics/entrepreneurship/#gsb-2027',
          },
        ],
      },
    ],
  },
};

export default issue20261223;
