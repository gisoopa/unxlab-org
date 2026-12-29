import type { WeeklyIssue } from './types';

/**
 * 주간 웹신문 · 제3호 — 2026-12-30 (수)
 *
 * 근거: 2026-12-23~24 공고(중기부 제2026-693호·산업통상부 제2026-754호·
 * 중기부 제2026-681호)와 연구실이 직접 옮긴 2027 기회지도 데이터,
 * 직접 쓰고 공개한 블로그 글(blog.naver.com/gisoopa, 2026-12-26 「기회지도 3종 세트」),
 * 이명관 박사와 함께 쓴 『AI 창업 퍼실리테이터』(커뮤니케이션북스, 2026) 7·8·10장,
 * 그리고 원문(초록·서지)을 확인한 논문(박정선·박상혁 2026, 이재성·이명관·박상혁 2026)만.
 * 확인되지 않은 수치는 넣지 않았고, 계산으로 얻은 값은 '계산값'으로 표시했습니다.
 * 고객 컨설팅·멘토링 사례는 싣지 않았습니다(자세한 원칙은 README.md).
 */
export const issue20261230: WeeklyIssue = {
  date: '2026-12-30',
  no: 3,
  publishedAt: '2026-12-30T05:00:00+09:00',

  ko: {
    label: '주간 웹신문 · 제3호',
    headline: '지도는 찾는 사람의 질문에 답한다 — 644건, 10초, 그리고 1월 4일',
    deck:
      '연말마다 쏟아지는 통합공고는 수백 쪽입니다. 2027년 창업지원 4조 6,943억 원·522건과 정부 R&D 122건을 지도 세 장과 10초 매칭기로 합쳐 644건을 한 통에 담았습니다. 제3호는 공고를 찾는 도구와 그것을 만든 과정(1부), 블로그 「기회지도 3종 세트」와 『AI 창업 퍼실리테이터』의 7·8·10장(2부), 온-오프라인 연계와 무연고 이주 창업가의 정착 4단계(3부), 그리고 DINO의 N·O로 구상하는 다음 학기와 1월 4일에 여는 창업대학원 추가모집(4부)을 한 지면에 놓습니다.',

    summary: [
      '2027년 창업지원 통합공고는 4조 6,943억 원(신규 3조 7,544억 원)·112개 기관·521개 사업(데이터 522행)이고, 2027년 정부 R&D 통합공고는 122건(산업부 88·중기부 34, 신규 1조 8,310억 원)이다. 두 지도를 합친 10초 매칭기는 644건을 규칙 기반으로 추리고, 로그인과 비용 없이 쓴다.',
      '2026-12-26 블로그 「기회지도 3종 세트」는 “읽다 지쳐서 덮어 두던 수백 쪽짜리 공공 데이터”를 “누구든 10초 만에 자기 일을 찾는 작은 도구”로 바꾼 기록이다. 『AI 창업 퍼실리테이터』 7장은 AI를 도구가 아닌 사고의 언어라 하며 재질문·조건 추가·교차검증을, 8장은 AI 리터러시를 “언제는 사용하지 않을지까지 판단하는 능력”으로 넓힌다.',
      '3부는 논문 두 편에서 개념을 건진다. 312명 설문에서 온-오프라인 연계는 사회적 신뢰와 심리적 안전을 거쳐 커뮤니티 몰입과 문제해결 효능감으로 이어졌고(15개 가설 모두 지지), 통영의 무연고 이주 창업가 5인은 탈출과 추구의 이중 동기 → 포트폴리오 워커형 생계 → SNS 기반 약한 연결과 경계적 협력 → 다층적 정체성 재구성의 4단계 순환을 지났다.',
      '4부는 DINO의 N(연결력·내 지식을 AI에게 기억시키기)과 O(최적화력·반복 일을 자동으로 굴리기)를 축으로 다음 학기 수업을 구상하고, 경상국립대 창업대학원 2027 추가모집(2027-01-04 09:00~01-08 16:00 원서접수)을 다시 안내한다.',
    ],

    figures: [
      {
        value: '4조 6,943억 원',
        label: '2027 창업지원 통합공고 총예산 — 112개 기관·521개 사업(데이터 522행)',
        note: '중기부 제2026-693호(2026-12-24)·보도자료(2026-12-23) · 신규 모집 3조 7,544억 원',
      },
      {
        value: '1조 8,310억 원',
        label: '2027 정부 R&D 통합공고 신규 예산 — 122건',
        note: '산업통상부 제2026-754호·중기부 제2026-681호(2026-12-23) · 산업부 88건·중기부 34건',
      },
      {
        value: '644건',
        label: '10초 매칭기 통합 공고 — 창업지원 522 + R&D 122',
        note: 'unxlab.org/ko/match-2027/ · 규칙 기반·로그인·비용 없음 · 단계 분류 386건 수동 교정',
      },
      {
        value: '312명',
        label: '온-오프라인 연계 연구 설문 참여자',
        note: '박정선·박상혁(2026), 《정보시스템연구》 35(3), 1–25 · 15개 가설 모두 지지',
      },
    ],

    sections: [
      {
        no: '1부',
        title: '지원사업·R&D 레이더 — 644건을 한 통에 담은 지도 3종 세트',
        strap: '공고문은 읽는 문서가 아니라 찾는 장치다',
        lead:
          '연말이면 2027년 창업지원·R&D 통합공고가 한꺼번에 쏟아집니다. 131쪽짜리 창업지원 공고문과 631쪽짜리 R&D 상세 안내를 위에서부터 읽으면 3분도 안 돼 벽에 부딪힙니다 — “그래서 지금 내 상황에서 받을 수 있는 게 뭐지?” 이번 주 1부는 그 질문에 답하려고 만든 지도 세 장을 펼칩니다. 지형을 보여 주는 1탄(정부 R&D 122건)과 2탄(창업지원 522건), 내 조건을 네 번 누르면 10초 만에 걸러 주는 3탄(644건 통합 매칭기)입니다.',
        body: [
          '세 지도는 같은 데이터에서 나왔습니다. 1탄과 2탄은 정부가 공개한 공고문과 첨부 표를 그대로 옮겨 8가지 주제의 지도로 나눈 것이고, 3탄은 그 둘을 한 통에 담아 규칙으로 추리는 도구입니다. 생성형 AI가 그럴듯한 추천을 지어내는 방식이 아니라 실제 공고 데이터에 조건을 걸어 계산하는 방식이라 환각이 없습니다. 회원가입도, 로그인도, 비용도 없습니다.',
        ],
        cases: [
          {
            kicker: '지원사업 레이더 · 2027 창업지원',
            title: '4조 6,943억 원, 522건 — 112개 기관의 창업지원 문을 한 지도에',
            meta:
              '중소벤처기업부 제2026-693호 「2027년 중앙부처 및 지방정부 창업지원사업 통합공고」(2026-12-24) · 보도자료(2026-12-23) · unxlab.org/ko/startup-map-2027/',
            facts: [
              {
                text:
                  '2027년 중앙부처·지방정부 창업지원사업 통합공고의 전체 예산은 4조 6,943억 원이고, 그 가운데 신규 모집은 3조 7,544억 원이다. 공고문과 보도자료 기준으로 112개 기관(16개 중앙부처·96개 지방정부)의 521개 사업이 담겼다.',
                source: '중기부 제2026-693호(2026-12-24) · 중기부 보도자료(2026-12-23)',
              },
              {
                text:
                  '첨부된 사업별 주요내용 표는 중앙부처 110행·지방정부 412행, 모두 522행이다. 공고문의 521개 사업과 하나 다른 이유는 지방정부 표기 차이(단계별 성장 섹션 머리글과 대전 19행)이며, 창업지원 기회지도는 표의 522행을 그대로 정리하고 이 차이를 지도 안에 밝혔다.',
                source: '같은 공고 첨부 표 · unxlab.org 2027 창업지원 기회지도(2026-12-24)',
              },
              {
                text:
                  '지도는 사업을 8가지 주제(예비창업자 발굴 및 창업문화 확산·단계별 창업기업 성장 지원·기술기반 창업촉진 및 스케일업 촉진·지역창업 활성화·재도전 및 재창업 촉진·대상·분야별 특화창업 활성화·창업기업 글로벌 진출 촉진·금융 지원 및 R&D)로 나누었다. 사업 수가 가장 많은 주제는 단계별 성장 지원 139건, 지역창업 활성화 115건, 예비창업자 발굴 113건 순이다(표 522행 기준).',
                source: '같은 지도 데이터 분류 집계',
              },
              {
                text:
                  '131쪽 공고문과 7쪽 보도자료, 사업별 주요내용 원본 표를 지도 안에서 그대로 내려받을 수 있게 함께 실었다. 검색창에 지역 이름을 넣으면 해당 지역 사업만 추려지며, 진주시 관련 사업은 13건이다(진주형 창업사관학교 운영사업, 진주형 1인 창조기업 운영사업, 진주지식산업센터 입주기업 맞춤형 지원사업 등).',
                source: '같은 지도 검색 결과(2026-12-26 기준)',
              },
            ],
            views: [
              '통합공고의 값어치는 112개 기관이 한자리에 모였다는 데 있다. 다만 기관마다 사업 이름과 표현, 접수 일정이 제각각이라 지도는 출발점이고, 최종 판단은 각 기관의 원문에서 한다.',
              '“우리 동네에서 챙길 만한 지원이 있나?”라는 질문에는 검색이 지도보다 빠르다. 진주 13건처럼 지역 이름만 넣어도 후보가 좁혀진다.',
              '공고문의 공식 집계와 첨부 표가 하나 다를 때 어느 쪽을 말할지 정해 두고 읽는 습관이 중요하다. 이 지도는 521개(공식)와 522행(표)을 함께 밝혀 두었다.'
            ],
            line: '“지도는 어디로 갈지 보여 줄 뿐, 갈지는 사람이 정한다.”',
          },
          {
            kicker: '지원사업 레이더 · 2027 정부 R&D',
            title: '122건, 신규 1조 8,310억 원 — 산업부 88건·중기부 34건을 8장의 지도로',
            meta:
              '산업통상부 제2026-754호 「2027년도 산업기술혁신사업 통합 시행계획 공고」 · 중기부 제2026-681호 「2027년 중소기업 기술개발 지원사업 통합공고」(2026-12-23) · unxlab.org/ko/rnd-map-2027/',
            facts: [
              {
                text:
                  '산업통상부와 중기부가 2026-12-23에 발표한 2027년 주요 R&D 통합공고에는 122건의 세부사업이 담겼다. 산업통상부 88건, 중기부 34건이고, 신규 예산 합계는 1조 8,310억 원(1조 8,310.1억 원)이다.',
                source: '두 공고(2026-12-23) · 지도 데이터 집계(2026-12-23)',
              },
              {
                text:
                  '같은 122건의 전체 사업비(신규+계속)를 합하면 5조 166억 원이다. 신규 1조 8,310억 원은 올해 새로 여는 과제의 예산이지 전체 사업비가 아니다(합계는 계산값).',
                source: '같은 지도 데이터의 신규·계속 예산 합계',
              },
              {
                text:
                  '신규 예산이 큰 사업은 산업통상부 「제조암묵지활용AI솔루션개발사업」 2,434억 원(147개 과제), 「풀스택AI팩토리및제조AI파운데이션모델개발사업」 913억 원, 중기부 「팁스(TIPS) 일반트랙」 906억 원 순이다.',
                source: '같은 지도 데이터 · 신규 예산 기준 정렬',
              },
              {
                text:
                  '지도는 연간 일정 15선·1분기 일정 9선·신설 사업 12선·예산 증액 11선 등 8가지 주제로 큐레이션을 보여 주고, 검색에는 122건 전부가 들어 있다. 원문 표기의 오류 2건(「차세대 전력망 보호용 HVDC 차단기」의 “과제당 연간 1,200억 원”, 「산업기술R&D연구기획사업」의 ’26년 일정 표기)은 지우지 않고 비고에 그대로 기록했다.',
                source: '같은 지도 큐레이션·비고(2026-12-24)',
              },
            ],
            views: [
              '정부 R&D 지도는 5분만 훑어도 큰 흐름이 잡힌다. 어느 부처가, 언제, 어떤 기술 분야에 예산을 여는지가 한 화면에서 보인다.',
              '신규 예산 순위는 “돈이 어디로 가는가”를 보여 주지만, 내 조건에 맞는지는 다른 질문이다. 접수 시기와 지원 자격을 원문 카드에서 함께 봐야 한다.',
              '원문의 오기를 지우지 않고 남겨 둔 것은 약점이 아니라 신뢰 장치다. 지도가 원문과 다른 말을 하면, 어느 쪽이 틀렸는지 독자가 다시 확인할 수 있어야 한다.',
            ],
            line: '“예산이 큰 곳은 흐름을, 내 조건에 맞는 곳은 질문을 말해 준다.”',
          },
          {
            kicker: '지원사업 레이더 · 10초 매칭기',
            title: '644건을 한 통에 — 네 번 누르면 내 조건의 공고가 TOP 5로',
            meta: 'unxlab.org/ko/match-2027/ · 2027 정부사업 10초 매칭기(2026-12-26 공개, 2026-12-27 하단 안내 개선)',
            facts: [
              {
                text:
                  '매칭기는 1탄 R&D 122건과 2탄 창업지원 522건을 합친 644건을 한 데이터로 묶었다. LLM API를 쓰지 않는 규칙 기반 정적 도구이며, 로그인과 비용이 없다.',
                source: 'unxlab.org/ko/match-2027/ 통합 데이터(2026-12-26)',
              },
              {
                text:
                  '사용법은 네 단계다. ① 내 단계 — 예비창업자·초기 창업(3년 이내)·도약·성장·재창업·대학·연구기관 ② 지원 성격 — 사업화·기술개발(R&D)·공간·보육·글로벌·멘토링·융자·보증 ③ 지역·관심 분야 — 전국·수도권·충청·강원·호남·제주·영남과 AI·제조·소재·바이오 등 ④ 공고 시기 — 당장(12~2월)·상반기(3~6월)·하반기(7~12월). 모든 항목은 중복 선택이 되고, 「내 조건으로 매칭 보기」를 누르면 예산·공고 임박도·지역 일치를 합산한 종합 점수 순으로 후보가 정리된다.',
                source: '같은 도구 화면(2026-12-26)',
              },
              {
                text:
                  '원문만으로 단계를 단정하기 어려운 사업이 첫 판에서 빠지거나 잘못 붙었다. 검수표 406건과 미분류 27건을 다시 대조해 386건의 분류를 수동으로 교정했고, 판정이 불가능한 6건은 억지로 넣지 않고 “전체”에서만 보이게 두었다.',
                source: '같은 도구 분류 교정 기록(2026-12-26)',
              },
              {
                text:
                  '업력·매출 제한 문구가 없는 중소기업 R&D 112건은 “초기 창업”을 골라도 함께 나오게 연결했고(업력·매출 요건이 분명한 5건은 제외), 상시 모집 57건은 어느 시기를 골라도 포함된다. 일정이 미정이거나 지난 공고, 2027년 공고가 없는 52건은 “전체”에서만 표시된다.',
                source: '같은 도구 데이터(2026-12-26)',
              },
              {
                text:
                  '원자료에 2026년 2~11월로 적힌 지난 공고 6건은 “공고 예정” 대신 “○월 공고 예정이었음 · 접수 여부 확인”으로 바꿨고, 1억 원 미만 3건은 60만 원·200만 원·430만 원처럼 만 원 단위로 표시한다. 카드의 「기회지도에서 보기 →」는 1·2탄의 해당 공고 상세로 바로 이동한다.',
                source: '같은 도구(2026-12-26~27)',
              },
            ],
            views: [
              'AI가 그럴듯하게 지어내는 추천이 아니라 실제 공고 데이터에 규칙을 걸어 계산하는 도구다. 환각이 없는 대신 규칙이 놓친 것은 사람이 교정표로 고쳐야 한다 — 그래서 386건의 수동 교정 기록이 이 도구의 신뢰도다.',
              '“데이터만 얹어 둔 사이트는 막상 써 보면 어딘가 꼭 걸린다.” 조건을 조합해 직접 눌러 보며 고친 기록이 남아 있는지가 도구의 쓸모를 가른다.',
              '매칭기가 보여 주는 TOP 5는 후보일 뿐이다. 최종 신청 전에는 반드시 각 기관의 실제 세부 모집공고에서 접수일과 업력·매출 요건을 다시 확인해야 한다.',
            ],
            line: '“좋은 도구는 답을 지어내지 않고, 조건을 좁혀 준다.”',
          },
        ],
        closing:
          '1부의 세 지도는 같은 방향을 가리킵니다. 공고문 644건은 읽는 양의 문제가 아니라 찾는 질문의 문제이고, 그 질문을 받아 줄 도구는 사람이 정한 규칙으로 움직입니다.',
      },

      {
        no: '2부',
        title: '지역창업 & 『AI 창업 퍼실리테이터』 — 지도는 묻는 사람의 것이 된다',
        strap: '공공 데이터를 작은 도구로 바꾼 기록, 그리고 AI를 도구가 아닌 언어로 부리는 세 가지 연습',
        lead:
          '이번 주 2부는 제가 2026-12-26 네이버 블로그(blog.naver.com/gisoopa)에 공개한 글 「2027 정부지원·R&D 공고 644건, 한눈에 보고 10초 만에 추리는 ‘기회지도 3종 세트’」와, 이명관 박사와 함께 쓴 『AI 창업 퍼실리테이터』(커뮤니케이션북스, 2026)의 7·8·10장에서 가져왔습니다. 한 편은 공공 데이터를 도구로 바꾼 기록이고, 다른 두 장은 그 도구를 부리는 사람의 자리를 다룹니다.',
        body: [
          '세 재료는 층이 다릅니다. 블로그 글은 데이터를 도구로 바꾸는 층을, 7장은 질문과 언어의 층을, 8·10장은 직관과 책임의 층을 보여 줍니다.',
          '겹치는 문장은 하나입니다. 도구는 나를 대신해 답하지 않습니다. 조건을 붙이고, 다시 묻고, 다른 자료와 맞춰 보고, 마지막에 고르는 일은 사람의 자리에 남습니다. 매칭기의 네 단계 버튼도 결국 “내 조건을 언어로 꺼내는 일”이고, 그 언어를 다듬는 훈련이 책 7장이 말하는 AI와의 대화입니다.',
        ],
        cases: [
          {
            kicker: '공개 블로그 · 기회지도 3종 세트',
            title: '“3분 만에 벽에 부딪히던 공고”를 지도 세 장으로 — 데이터를 도구로 바꾼 기록',
            meta:
              '블로그 「2027 정부지원·R&D 공고 644건, 한눈에 보고 10초 만에 추리는 ‘기회지도 3종 세트’」(2026-12-26) · blog.naver.com/gisoopa/224531815917',
            facts: [
              {
                text:
                  '글은 연말마다 반복되는 장면에서 시작한다. 기쁜 마음으로 2027년 통합공고 PDF를 열었다가 3분도 안 돼 “그래서 지금 내 상황에서 받을 수 있는 게 뭐지?”라는 벽에 부딪히는 것 — 표는 수백 쪽이고, 기관마다 표현이 다르고, 접수 일정은 흩어져 있다.',
                source: '「기회지도 3종 세트」(2026-12-26)',
              },
              {
                text:
                  '그래서 연구실 홈페이지(unxlab.org)에 1탄(2027 정부 R&D 기회지도 122건)과 2탄(2027 창업지원 기회지도 522건), 3탄(2027 정부사업 10초 매칭기)을 함께 두었다. 회원가입도, 로그인도, 비용도 없다.',
                source: '같은 글',
              },
              {
                text:
                  '글은 데이터만 얹어 둔 사이트는 막상 써 보면 어딘가 꼭 걸린다고 적는다. 그래서 직접 조건을 조합해 눌러 보며 고친 곳을 하나씩 적어 두었다 — 초격차·팁스 같은 핵심 사업이 업력 표기 때문에 “초기 창업”에서 빠지던 문제, 2026년 2~11월로 적힌 지난 공고 6건, “TOP 279” 같은 어색한 문구와 20건 제한 등이다.',
                source: '같은 글',
              },
              {
                text:
                  '활용법은 세 문장이다. 먼저 3탄에서 후보를 5~20건으로 줄이고, 카드의 「기회지도에서 보기 →」로 1·2탄의 상세를 확인한 뒤, 최종 신청 전에는 반드시 각 기관의 실제 세부 모집공고에서 접수일과 업력·매출 요건을 다시 확인한다.',
                source: '같은 글',
              },
              {
                text:
                  '글은 “안 맞는 분류나 빠진 사업, 더 있으면 좋을 기능이 보이면 알려 주세요. 바로 고쳐 두겠습니다”로 끝난다. 공개한 도구를 계속 고치겠다는 초대다.',
                source: '같은 글',
              },
            ],
            views: [
              '이 글의 값어치는 지도 세 장을 만들었다는 발표가 아니라, 읽다 지쳐 덮어 두던 공공 데이터를 “누구든 10초 만에 자기 일을 찾는 작은 도구”로 바꿨다는 데 있다.',
              '“거창한 AI 담론보다 더 반가운 변화”라는 문장에 이 글의 태도가 다 들어 있다. 기술은 도구를 만들고, 글은 그 도구를 쓰는 사람의 손에 쥐여 준다.',
              '한계도 분명하다. 매칭기는 후보를 줄이는 도구이고, 최종 판단의 근거는 각 기관의 공고문 원문이다. 글 스스로 그 순서를 지키라고 적는다.',
            ],
            line: '“읽다 지쳐서 덮어 두던 수백 쪽짜리 공공 데이터가, 누구든 10초 만에 자기 일을 찾는 작은 도구로 바뀌는 일.”',
          },
          {
            kicker: '책 · 7장 AI를 툴이 아닌 언어로 대하기',
            title: 'AI는 도구가 아니라 사고의 언어다 — 재질문, 조건 추가, 교차검증',
            meta: '『AI 창업 퍼실리테이터』 7장(박상혁·이명관, 커뮤니케이션북스, 2026)',
            facts: [
              {
                text:
                  '7장은 AI를 처음 쓰는 사람은 “어떤 도구를 써야 합니까”를, 익숙해진 사람은 “어떻게 질문해야 합니까”를, 더 깊이 들어간 사람은 “내가 무엇을 모르는지 어떻게 알 수 있습니까”를 묻는다고 말한다. 세 질문은 같은 사람의 세 시기이기도 하다.',
                source: '『AI 창업 퍼실리테이터』 7장',
              },
              {
                text:
                  '한 학기 동안 39명의 응답을 분석해 보니, AI를 가장 깊이 활용한 학생들의 글에서 공통적으로 등장한 단어는 “도구”가 아니라 “대화”였다. 한 학생은 “AI가 제안하면 나는 다듬는다는 사고로 바뀌었다”고 적었다.',
                source: '같은 7장 · 39명 응답 분석',
              },
              {
                text:
                  '책은 두 학기 동안 학생들에게서 세 가지 연습이 반복적으로 보였다고 정리한다. 첫 답을 받아쓰지 않고 다음 질문을 짜는 재질문, 현실의 테두리를 세우는 조건 추가, AI의 답을 다른 자료와 다른 관점 앞에 마주 세우는 교차검증이다.',
                source: '같은 7장',
              },
              {
                text:
                  'DINO CAMP 분석에서 AI는 학생들에게 “사고의 거울(Cognitive Mirror)”이자 “사고의 확장자(Cognitive Expander)”로 작용했다. 모호한 생각을 프롬프트라는 언어로 꺼낼 때 비로소 그 모양이 보이고, AI가 던진 다른 각도의 답을 보고 사고가 한 칸 더 멀리 간다.',
                source: '같은 7장 · 이명관 외(2026) 재인용',
              },
              {
                text:
                  '7장은 “AI를 언어로 대한다는 말은 AI를 사람처럼 믿는다는 뜻이 아니다. 오히려 반대에 가깝다. 계속 묻고, 의심하고, 바꾸어 말하고, 다시 확인한다는 뜻이다”라고 적는다.',
                source: '같은 7장',
              },
            ],
            views: [
              '7장의 명제는 “AI는 도구가 아니라 사고의 언어다” 한 문장에 들어 있다. 좋은 창업가는 좋은 도구를 가진 사람이 아니라, 좋은 질문을 다듬는 사람이라는 말이다.',
              '1부의 매칭기가 네 단계 버튼을 두게 한 것도 같은 이유다. 조건을 붙이면 답은 좁아지지만, 그 좁아짐이 쓸모를 만든다 — 조건 추가는 선택지를 줄이는 일이 아니라 현실에 닿는 답을 부르는 일이다.',
              '재질문·조건 추가·교차검증은 AI 활용 요령이 아니라 생각하는 법이다. 이 신문이 요약과 원문을 가르는 것도 교차검증의 한 형태다.',
            ],
            line: '“AI는 도구가 아니라 사고의 언어다.”',
          },
          {
            kicker: '책 · 8장과 10장 — 직관과 책임',
            title: '직관은 데이터에 밀리지 않는다 — 선택적 비사용과 창업의 중심',
            meta:
              '『AI 창업 퍼실리테이터』 8장 「퍼실리테이터의 직관과 AI」·10장 「창업의 중심으로서 사람」(박상혁·이명관, 커뮤니케이션북스, 2026)',
            facts: [
              {
                text:
                  '8장은 AI가 모든 자료를 더 빨리 찾아 준다면 사람의 직관은 무엇으로 남는가를 묻는다. 책의 답은 이렇다. “직관은 데이터에 밀리지 않는다. 좋은 직관은 데이터를 부르고, 좋은 데이터는 직관에 의해 의미를 얻는다.”',
                source: '『AI 창업 퍼실리테이터』 8장',
              },
              {
                text:
                  '책은 AI 리터러시의 정의를 한 단계 넓힌다. “언제·어디까지·어떤 과업에 AI를 사용하고, 언제는 사용하지 않을지를 판단하는 능력”까지 포함한다는 것이다. 어느 정도 써 본 뒤 의도적으로 사용을 멈춘 학생은 뒤처진 것이 아니라 선택적 비사용을 고른 것이다.',
                source: '같은 8장',
              },
              {
                text:
                  '10장은 AI가 끝내 해 줄 수 없는 자리 세 개를 꼽는다 — 자기 결정의 책임을 지는 자리, 동료를 향한 정서적 지지를 보내는 자리, 한 자리의 토론을 다음 단계로 매듭짓는 맥락 판단의 자리다.',
                source: '같은 10장',
              },
              {
                text:
                  '책은 DINO 모델에 성찰(Reflect) 단계를 더한 DINOR 모델을 제안한다. 이 단계의 AI는 답을 주는 도구가 아니라 답을 다시 묻게 만드는 비계(scaffolding), “AI 회고봇”으로서 “무엇을 만들었는가”보다 “왜 그렇게 판단했는가”를 묻는다.',
                source: '같은 10장 · 이명관 외(2026: 48) 재인용',
              },
              {
                text:
                  '10장의 마지막 문장은 “창업의 답은 기술이 만든 문장이 아니라, 사람이 책임지기로 한 문장이다”로 끝난다.',
                source: '같은 10장',
              },
            ],
            views: [
              '8장은 AI 시대의 문해력을 “AI를 얼마나 잘 쓰는가”에서 “어디까지 쓰고 어디서 멈출지 아는가”로 옮긴다. 좋은 판단은 데이터를 거부하는 힘이 아니라, 어떤 데이터를 불러와야 하는지 정하는 힘이다.',
              '10장의 AI 회고봇은 이 신문의 편집자 노트와 같은 자리에 서 있다. 무엇을 확인했고 무엇을 확인하지 못했는지 남기게 하는 일이 결국 성찰이다.',
              '1부의 지도도, 2부의 도구도 같은 곳에서 멈춘다. 이것이 우리 고객에게 맞는가, 이것이 우리 지역에서 가능한가, 이것이 우리가 책임질 수 있는 선택인가 — 이 질문을 통과하지 않은 답은 아무리 매끄러워도 아직 창업의 답이 아니다.',
            ],
            line: '“창업의 답은 기술이 만든 문장이 아니라, 사람이 책임지기로 한 문장이다.”',
          },
        ],
        closing:
          '블로그 글의 도구, 책 7장의 대화, 8장의 직관, 10장의 책임은 같은 자리에서 만납니다. AI는 조건을 넓혀 주고 답을 빠르게 펼치지만, 무엇을 물을지 정하고 마지막에 고르는 일은 사람의 몫으로 남습니다. 그 몫을 가볍게 하려면 조건을 언어로 꺼내는 연습을 매일 해야 합니다.',
      },

      {
        no: '3부',
        title: '논문에서 건진 두 가지 개념 — 온-오프라인 연계, 그리고 무연고 이주의 4단계',
        strap: '좋은 논문은 결론이 아니라 다음 판단에 쓸 수 있는 개념 하나를 남긴다',
        lead:
          '이번 주 3부는 지역에서 사람이 이어지는 방식을 다룬 최근 논문 두 편을 펼칩니다. 하나는 온라인과 오프라인을 나누지 않고 잇는 활동이 사회적 신뢰와 심리적 안전을 거쳐 커뮤니티 몰입과 문제해결 효능감으로 이어지는지를 312명 설문으로 잰 연구이고, 다른 하나는 연고 없이 통영에 이주한 창업가 5인이 어떻게 정착하는지를 4단계 순환 과정으로 정리한 질적 연구입니다.',
        body: [
          '두 논문은 같은 질문 — 지역에서 사람은 어떻게 이어지는가 — 을 다른 방법으로 묻습니다. 하나는 312명의 응답으로 경로를 추정하고, 다른 하나는 5인의 인터뷰와 공개 기록을 따라가며 과정을 해석합니다.',
          '나란히 놓으면 질문 하나가 남습니다. “사람을 모으는 것은 활동인가, 관계인가.” 한 논문은 활동을 잇는 일이 신뢰를 만든다고 말하고, 다른 논문은 그 신뢰를 SNS의 약한 연결과 경계적 협력에서 시작한다고 말합니다.',
        ],
        cases: [
          {
            kicker: '개념 ① · 온-오프라인 연계',
            title: '온라인과 오프라인을 나누지 말고 잇는 일이 신뢰를 만든다',
            meta: '박정선·박상혁(2026), 《정보시스템연구》 35(3), 1–25 · 한국정보시스템학회',
            facts: [
              {
                text:
                  '정의 — 이 연구는 “오프라인”과 “온라인” 커뮤니티를 분리해 보던 기존 관점에서 벗어나, 두 활동의 “연계(linkage)” 자체를 지역 커뮤니티 성과 — 커뮤니티 몰입과 문제해결 효능감 — 와 연결지어 검증한다.',
                source: '같은 논문 초록 · 정보시스템연구 35(3), 1–25',
              },
              {
                text:
                  '방법 — 오프라인 지역 커뮤니티 활동에 적극적으로 참여하는 312명을 설문했다. 측정도구의 타당도·신뢰도(탐색적 요인분석, Cronbach’s α)를 확인하고, PROCESS macro v5.0(Model 6)의 직렬매개모형과 5,000회 편향보정 부트스트랩으로 간접효과의 유의성을 검정했다.',
                source: '같은 논문 초록 · 연구 방법',
              },
              {
                text:
                  '결과 — 제시한 15개 가설이 모두 지지됐다. 온-오프라인 연계는 사회적 신뢰와 심리적 안전 모두에 유의한 정(+)의 영향을 주었고, 사회적 신뢰와 심리적 안전은 커뮤니티 몰입과 문제해결 효능감을 높이는 핵심 요인이었다. 두 결과변수 모두에서 가장 큰 간접효과는 “사회적 신뢰” 경로였다.',
                source: '같은 논문 초록 · 연구 결과',
              },
              {
                text:
                  '경계조건 — 응답자는 이미 오프라인 지역 커뮤니티 활동에 참여하고 있는 312명이다. 그래서 “연계 활동이 거의 없는 사람에게도 같은 효과가 나타나는가”, “시간의 흐름에서 연계가 신뢰를 먼저 만드는가”는 이 설계만으로 답이 나오지 않는다. 단면 설문은 관계의 강도를 보여 주지만 인과의 방향까지 증명하지는 않는다.',
                source: '연구 설계를 대조한 판단',
              },
            ],
            views: [
              '이 논문이 뒤집는 것은 “온라인은 가상, 오프라인은 실제”라는 익숙한 분리다. 사람들은 온라인에서 만나고 오프라인에서 보거나, 오프라인에서 만나고 온라인에서 이어 간다. 그 사이를 몇 번 오가는지가 신뢰의 양을 바꾼다.',
              '2부의 “작은 도구”와도 이어진다. 공고문을 지도로 옮기고, 매칭기로 자기 조건을 눌러 보고, 다시 원문으로 돌아가는 왕복 — 온라인과 오프라인을 잇는 일의 한 사례다.',
              '부분매개와 직렬매개가 함께 확인됐다는 점도 기억할 만하다. 연계가 곧바로 몰입으로 가는 길이 있는가 하면, 신뢰와 심리적 안전을 거쳐 가는 길이 있고, 후자가 가장 크다.',
            ],
            line: '“온라인과 오프라인을 잇는 일이 신뢰를 만들고, 신뢰가 사람을 남게 한다.”',
          },
          {
            kicker: '개념 ② · 무연고 이주 로컬창업가의 4단계',
            title: '연고 없는 곳에서 창업한 사람은 어떻게 자리 잡는가 — 탈출에서 정체성까지, 순환하는 네 단계',
            meta: '이재성·이명관·박상혁(2026), 《창업융합컨설팅연구》 5(3), 9–24 · 한국창업융합컨설팅학회',
            facts: [
              {
                text:
                  '정의 — 이 연구는 소도시에 연고 없이 이주해 창업한 로컬창업가의 “정착 과정과 사회적 연결 형성 메커니즘”을 규명한다. 연고 없는 비농업 창업 정착에 관한 연구가 비어 있던 자리를 채우려 했고, 결과를 “정착 과정과 사회적 연결 형성 모델”로 개념화했다.',
                source: '같은 논문 초록 · 창업융합컨설팅연구 5(3), 9–24',
              },
              {
                text:
                  '방법 — 통영 출신이 아니고 이주 전 지역 연고가 없으며 통영에서 3년 이상 거주·창업을 지속한 5인을 대상으로, 심층 인터뷰·공개 자기서사·인스타그램 게시물의 삼각검증법과 주제 분석을 적용했다.',
                source: '같은 논문 초록 · 연구 방법',
              },
              {
                text:
                  '결과 — 정착은 네 단계의 순환 과정으로 나타났다: (1) 탈출과 추구의 이중 동기, (2) 포트폴리오 워커형 생계 구축(전문성·지역성·디지털 역량의 결합), (3) SNS 기반 약한 연결과 경계적 협력, (4) 다층적 정체성 재구성(직업·가치·장소의 동시적 재배치).',
                source: '같은 논문 초록 · 목차 4.1~4.4',
              },
              {
                text:
                  '경계조건 — 이 연구는 3년 이상 정착을 이어 간 5인의 사례다. 재이주하거나 정착을 중단한 사례는 담지 못했고, 저자들은 후속 연구로 재이주 사례 분석과 다지역 비교를 제안한다. 그래서 이 모델은 “정착을 이어 간 사람들의 지도”이지, 모든 이주 창업가의 예측표가 아니다.',
                source: '같은 논문 초록(한계)',
              },
            ],
            views: [
              '정착은 한 번의 결정이 아니라 네 단계를 돌고 도는 과정이다. 창업가는 혼자 버티는 것이 아니라, 도시의 소진에서 “탈출”하고 대안을 “추구”하며, 전문성을 여럿으로 나눠 생계를 만들고, SNS의 느슨한 연결을 협력으로 바꾸고, 자기 정체성을 다시 씁니다.',
              '2호에서 다룬 약한 연결(Granovetter, 1973)이 현장에서 어떻게 작동하는지 보여 주는 사례이기도 하다. 이 논문은 약한 연결을 설문 문항이 아니라 인터뷰와 게시물에서 “SNS 기반 약한 연결과 경계적 협력”으로 포착했다.',
              '지원 정책에 주는 시사점은 분명하다. 연고 없는 창업가에게 필요한 것은 처음의 자금만이 아니라, 첫 연결을 실제 협력으로 바꾸는 시간과 장소다.',
            ],
            line: '“정착은 도착이 아니라, 네 단계를 돌고 도는 과정이다.”',
          },
          {
            kicker: '읽는 법 · 두 논문 나란히 보기',
            title: '같은 질문, 다른 방법 — 숫자로 잰 경로와 과정으로 따라간 이야기',
            meta: '두 논문의 초록·서지·연구 설계를 대조한 기록',
            facts: [
              {
                text:
                  '두 논문은 모두 2026년 9월에 실렸다. 하나는 《정보시스템연구》 35(3), 1–25쪽(25쪽), 다른 하나는 《창업융합컨설팅연구》 5(3), 9–24쪽(16쪽)이다.',
                source: 'KCI·earticle·scholarworks 서지 대조',
              },
              {
                text:
                  '분석 대상이 다르다. 첫 논문은 오프라인 커뮤니티 활동 참여자 312명의 설문 응답이고, 두 번째는 통영에서 3년 이상 거주·창업 중인 5인의 인터뷰·자기서사·인스타그램 게시물이다.',
                source: '각 논문의 연구 방법',
              },
              {
                text:
                  '“약한 연결”이라는 말은 두 번째 논문에서 선행연구의 한 갈래(2.3 약한 연결과 디지털 사회적 자본)로 소개되고, 동시에 분석 결과의 한 단계(4.3 SNS 기반 약한 연결과 경제적 협력)로 다시 나타난다. 반면 첫 논문의 매개변수는 사회적 신뢰와 심리적 안전이다. 같은 현장을 다뤄도 어떤 개념을 앞세우는지가 다르다.',
                source: '두 논문의 목차·연구 설계 대조',
              },
              {
                text:
                  '수치를 비교할 때는 분모를 밝혀야 하고, 사례를 인용할 때는 “누구에게 해당하는가”를 밝혀야 한다. 312명의 숫자와 5인의 이야기는 서로를 대체하지 않는다. 하나는 경향을, 다른 하나는 과정을 보여 준다.',
                source: '두 논문을 함께 읽는 판단',
              },
            ],
            views: [
              '논문을 읽을 때 방법을 먼저 보는 습관은 과장된 결론을 줄여 준다. “312명이 답했다”는 문장은 “누가 답했는가”를 물을 때 비로소 의미를 갖는다.',
              '한편 정성 연구의 5인은 작은 숫자가 아니다. 3년 이상 정착하고 인터뷰와 자기서사와 인스타그램을 모두 남긴 5인의 기록은 과정의 층을 드러내는 데이터다.',
              'AI 요약은 두 논문을 매끄럽게 섞어 “지역 연결이 중요하다”는 한 문장으로 만든다. 원문을 대조하면 무엇을 재고 어떻게 따라갔는지가 남는다.',
            ],
            line: '“숫자는 경향을, 이야기는 과정을 보여 준다 — 둘은 서로를 대체하지 않는다.”',
          },
        ],
        closing:
          '좋은 논문은 결론을 남기지 않고 개념을 남깁니다. 이번 주 두 논문은 “지역에서 사람이 이어지는 방식”을 한쪽은 숫자로, 한쪽은 과정으로 보여 줍니다. 하나는 온라인과 오프라인을 잇는 활동이 신뢰를 거쳐 몰입으로 가는 경로를, 다른 하나는 연고 없는 곳에서 창업가가 네 단계를 돌며 자기 자리를 만드는 과정을 남겼습니다. 두 개념 모두 1부의 도구와 4부의 수업이 어디에 서야 하는지 알려 줍니다.',
      },

      {
        no: '4부',
        title: '이번 주의 인사이트 — 기억시키고(N), 자동으로 굴리고(O), 그리고 1월 4일',
        strap: '세 재료를 한 줄로 묶고, 다음 학기와 다음 사업으로 넘긴다',
        lead:
          '이번 주 세 재료는 한 자리에서 만납니다. 공고 644건을 지도로 옮겨 조건을 눌러 찾는 일(1부), 그 도구를 부리는 사람의 질문과 책임(2부), 온라인과 오프라인을 잇는 신뢰와 연고 없는 정착의 네 단계(3부) — 모두 “사람과 지식이 어디에 머물고 어떻게 이어지는가”를 묻습니다. 다음 학기 수업은 그 질문을 DINO의 N(연결력)과 O(최적화력)로 좁혀 구상하고 있습니다.',
        body: [
          'DINO Engineering의 N(Network, 연결력)은 “다음 사람이 판단의 근거를 찾을 수 있는가?”를 묻습니다. 실험 경험과 공고 데이터를 다시 쓸 수 있는 지식망으로 엮고, 사람과 에이전트가 같은 근거를 보게 하는 일입니다. 다음 학기 수업에서는 이 N을 “내 지식을 AI에게 기억시키는 일”로 다룰 구상을 하고 있습니다 — 노트와 자료를 누구나 읽는 형식으로 두고, AI가 다음에 다시 찾을 수 있게 구조를 만드는 것입니다.',
          'O(Optimization, 최적화력)는 “외부 전문가가 떠나도 작동하는가?”를 묻습니다. 반복 업무는 자동화하고, 예외 상황은 누가 판단할지 정하고, 현장 담당자가 혼자 실행하는 모습을 관찰해 절차를 다듬습니다. 수업에서는 O를 “반복 일을 자동으로 굴리기”로, 즉 한 번 정한 규칙과 절차가 사람이 매번 손대지 않아도 돌아가게 만드는 일로 구상하고 있습니다.',
          'N과 O를 나란히 두면 “내 지식을 AI에게 기억시키고(N), 반복 일을 자동으로 굴리기(O)”가 됩니다. 1부의 매칭기와 2부의 책이 보여 준 순서와 같습니다: 먼저 조건과 규칙을 언어로 꺼내 적어 두고, 그다음 그것이 사람이 반복하지 않아도 돌아가게 만듭니다. 다만 이 수업의 조합과 15주 주차표는 아직 확정 전이며, 대상과 구성은 학기 준비와 함께 정해집니다.',
          '2027학년도 경상국립대학교 창업대학원 창업학과 석사과정 추가모집은 2027-01-04(월) 09:00부터 2027-01-08(금) 16:00까지 원서접수입니다. 인터넷 접수 뒤 기간 안에 본인 명의로 전형료 5만 원을 입금해야 접수가 완료되고, 서류제출은 같은 기간 1월 8일 18:00까지 방문 또는 우편으로 받습니다. 특수대학원 석사과정이고 주·야간 수업이 모두 가능하며, 창업학과는 내동캠퍼스 5층에 있습니다. 지원 자격은 4년제 학사학위 취득자·취득예정자이고, 문의처와 공식 모집요강은 창업대학원 안내 페이지에 그대로 두었습니다.',
          '3부의 두 논문도 같은 자리에 놓입니다. 온라인과 오프라인을 잇는 활동이 신뢰를 만들고, 연고 없는 창업가가 SNS의 약한 연결을 협력으로 바꾸듯이, 수업도 강의실과 온라인을 오가며 지식과 사람을 잇는 일입니다. 문이 열리는 시각은 정해져 있고, 그 문 앞에 무엇을 들고 갈지는 준비하는 사람이 정합니다.',
        ],
        closing:
          '확인된 사실에는 출처와 연도를 붙이고, 해석은 해석이라고 밝히고, 확인되지 않은 것은 확인되지 않았다고 씁니다. 이 신문이 지키는 원칙도 같은 자리에서 나옵니다.',
      },
    ],

    insight: {
      line: '기억시키고(N), 자동으로 굴리고(O), 마지막에 고르는 것은 사람이다.',
      body: [
        '수업은 그 세 가지를 연습하는 자리입니다. 2026년 2학기 창업컨설팅연구는 『AI 창업 퍼실리테이터』를 공통 교재로 삼아 인용한 원문과 AI가 만든 요약, 자기 해석을 가르는 일을 11회차에 걸쳐 훈련했습니다. 2027학기에는 여기에 지식 기억 구조(N)와 반복 업무 자동화(O)를 더하는 조합을 구상하고 있습니다.',
        '창업대학원 2027학년도 추가모집은 2027-01-04(월) 09:00~2027-01-08(금) 16:00 원서접수입니다. 특수대학원 석사과정으로 주·야간 수업이 모두 가능하고, 창업학과는 내동캠퍼스 5층에 있습니다. 서류제출은 1월 8일 18:00까지이며, 인터넷 접수 뒤 기간 안에 전형료 5만 원을 본인 명의로 입금해야 접수가 완료됩니다.',
        '사업은 그 기록을 쓰는 일입니다. 1부의 지도는 2026년 12월에 공개한 것들로, 공고 일정과 요건은 기관의 후속 공고에 따라 달라질 수 있습니다. 최종 신청 전에는 반드시 각 기관의 실제 세부 모집공고에서 접수일과 자격을 다시 확인해야 합니다.',
      ],
      links: [
        {
          label: '2027 정부사업 10초 매칭기 — 644건 통합',
          href: '/ko/match-2027/',
          note: '창업지원 522건 + R&D 122건 · 4단계 중복 선택 · 로그인·비용 없음',
        },
        {
          label: '창업대학원 2027 추가모집',
          href: '/ko/academics/entrepreneurship/',
          note: '접수 2027-01-04 09:00~2027-01-08 16:00 · 특수대학원 석사과정 · 주·야간 모두 가능 · 내동캠퍼스 5층',
        },
        {
          label: 'DINO Engineering — 다섯 역량',
          href: '/ko/dino/',
          note: '발견력·혁신력·연결력·최적화력·현장력',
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
        '확인된 사실에는 출처와 연도를 붙였습니다. 해석은 “해석·관점”으로 표시하고, 누가 해석했는지(현장이나 논문에서 나온 진술인지, 이 신문의 판단인지)를 문장 안에서 구분했습니다.',
        '1부의 지원사업 금액과 일정은 공고문과 정부 보도자료, 그리고 연구실이 직접 옮긴 지도 데이터에서 그대로 가져왔습니다. 공고문의 공식 집계(521개 사업)와 첨부 표(522행)가 하나 다른 곳은 그 차이를 함께 밝혔고, 합계·비율 가운데 계산으로 얻은 값은 “계산값”이라고 표시했습니다.',
        '2부의 근거는 제가 직접 쓰고 네이버 블로그에 공개한 글 원문(2026-12-26 「기회지도 3종 세트」)과 이명관 박사와 함께 쓴 『AI 창업 퍼실리테이터』(커뮤니케이션북스, 2026) 7·8·10장입니다.',
        '3부의 두 논문은 초록과 서지(권·호·쪽수)를 확인해 저자·연도·쪽수를 대었고, 연구 설계와 한계를 함께 적었습니다.',
        '이 신문은 2026-12-16 창간호를 시작으로 매주 수요일 한 호씩 발행합니다.',
      ],
    },

    sources: [
      {
        group: '정부·공공 자료',
        items: [
          {
            label: '중소벤처기업부 제2026-693호, 「2027년 중앙부처 및 지방정부 창업지원사업 통합공고」(2026-12-24)',
            href: 'https://www.mss.go.kr/site/smba/ex/bbs/View.do?cbIdx=310&bcIdx=1073556',
          },
          {
            label: '중소벤처기업부, 「2027년 창업지원 4조 6,943억 원, 역대 최대 규모」 보도자료(2026-12-23)',
            href: 'https://www.korea.kr/briefing/pressReleaseView.do?newsId=156795274',
          },
          {
            label: '산업통상부 제2026-754호, 「2027년도 산업기술혁신사업 통합 시행계획 공고」(2026-12-23)',
            href: 'https://unxlab.org/ko/rnd-map-2027/files/motir-2027-notice.pdf',
          },
          {
            label: '산업통상부, 「2027년도 산업기술혁신사업 상세 안내자료」',
            href: 'https://unxlab.org/ko/rnd-map-2027/files/motir-2027-detail.pdf',
          },
          {
            label: '중소벤처기업부 제2026-681호, 「2027년 중소기업 기술개발 지원사업 통합공고」(2026-12-23)',
            href: 'https://unxlab.org/ko/rnd-map-2027/files/mss-2027-notice.pdf',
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
            label: '박정선·박상혁, 「온-오프라인 연계가 지역 커뮤니티 몰입 및 문제해결에 미치는 영향」, 《정보시스템연구》 35(3), 1–25, 2026',
            href: 'https://www.kci.go.kr/kciportal/ci/sereArticleSearch/ciSereArtiView.kci?sereArticleSearchBean.artiId=ART003390586',
          },
          {
            label: '이재성·이명관·박상혁, 「무연고 이주 로컬창업가의 정착 과정과 사회적 연결 형성에 관한 질적 사례연구: 통영 사례를 중심으로」, 《창업융합컨설팅연구》 5(3), 9–24, 2026',
            href: 'https://doi.org/10.56165/kosc.2026.5.3.009',
          },
        ],
      },
      {
        group: '블로그 원문 (blog.naver.com/gisoopa)',
        items: [
          {
            label: '「2027 정부지원·R&D 공고 644건, 한눈에 보고 10초 만에 추리는 ‘기회지도 3종 세트’」(2026-12-26)',
            href: 'https://blog.naver.com/gisoopa/224531815917',
          },
        ],
      },
      {
        group: '사이트',
        items: [
          {
            label: 'unxlab.org 2027 창업지원 기회지도(2026)',
            href: 'https://unxlab.org/ko/startup-map-2027/',
          },
          {
            label: 'unxlab.org 2027 정부 R&D 기회지도(2026)',
            href: 'https://unxlab.org/ko/rnd-map-2027/',
          },
          {
            label: 'unxlab.org 2027 정부사업 10초 매칭기(2026)',
            href: 'https://unxlab.org/ko/match-2027/',
          },
          {
            label: 'unxlab.org 창업대학원 2027학년도 추가모집 안내(2026)',
            href: 'https://unxlab.org/ko/academics/entrepreneurship/',
          },
          {
            label: 'unxlab.org DINO Engineering — 다섯 역량(2026)',
            href: 'https://unxlab.org/ko/dino/',
          },
        ],
      },
    ],
  },

  en: {
    label: 'Weekly Journal · No. 3',
    headline: 'A map answers the question its reader asks — 644 programs, ten seconds, and 4 January',
    deck:
      'The integrated notices that arrive every year-end run to hundreds of pages. The 2027 startup-support notice — KRW 4.6943tn, 522 programs — and 122 government R&D programs were combined into three maps and a ten-second matcher: 644 programs in one basket. Issue No. 3 sets out the tools for finding a notice and how they were made (Part 1); the blog post “Opportunity Map Trio” and chapters 7, 8 and 10 of “The AI Startup Facilitator” (Part 2); online–offline linkage in local communities and the four stages of settlement for founders who move without local ties (Part 3); and the next semester planned around the N and O of DINO, with the Graduate School of Entrepreneurship’s additional intake opening on 4 January (Part 4).',

    summary: [
      'The 2027 startup-support integrated notice totals KRW 4.6943tn (KRW 3.7544tn newly opened) across 112 organizations and 521 programs (522 rows in the attached table), and the 2027 government R&D integrated notice lists 122 programs (MOTIR 88, MSS 34; KRW 1.831tn in new budget). The ten-second matcher combines both maps into 644 programs and filters them with rules, with no login and no cost.',
      'The blog post “Opportunity Map Trio” (26 Dec 2026) records how “hundreds of pages of public data you used to give up on after getting tired” became “a small tool where anyone finds their own business in ten seconds”. Chapter 7 of “The AI Startup Facilitator” calls AI a language of thought rather than a tool and names three practices — follow-up questions, adding conditions, cross-checking — while chapter 8 widens AI literacy to include deciding when not to use AI.',
      'Part 3 takes two concepts from two papers. In a survey of 312 respondents, online–offline linkage reached community commitment and problem-solving efficacy through social trust and psychological safety (all 15 hypotheses supported); five founders who moved to Tongyeong without local ties passed through a four-stage cycle — a dual motive of escape and quest, a portfolio-worker livelihood, SNS-based weak ties and boundary cooperation, and multilayered identity reconstruction.',
      'Part 4 sets out the next semester’s course idea around DINO’s N (Network — having AI remember one’s knowledge) and O (Optimization — automating repeated work), and repeats the 2027 additional intake of the Graduate School of Entrepreneurship at Gyeongsang National University (applications 09:00 on 4 January to 16:00 on 8 January 2027).',
    ],

    figures: [
      {
        value: 'KRW 4.6943tn',
        label: '2027 startup-support integrated notice, total budget — 112 organizations, 521 programs (522 table rows)',
        note: 'MSS Notice 2026-693 (24 Dec 2026) · press release (23 Dec 2026) · KRW 3.7544tn newly opened',
      },
      {
        value: 'KRW 1.831tn',
        label: '2027 government R&D integrated notice, new budget — 122 programs',
        note: 'MOTIR Notice 2026-754 and MSS Notice 2026-681 (23 Dec 2026) · MOTIR 88, MSS 34',
      },
      {
        value: '644 programs',
        label: 'The 10-second matcher’s combined list — 522 startup support + 122 R&D',
        note: 'unxlab.org/ko/match-2027/ · rule-based, no login, no cost · 386 stage classifications corrected by hand',
      },
      {
        value: '312',
        label: 'Survey respondents in the online–offline linkage study',
        note: 'Park Jeong-sun & Sanghyeok Park (2026), Journal of Information Systems 35(3), 1–25 · all 15 hypotheses supported',
      },
    ],

    sections: [
      {
        no: 'Part 1',
        title: 'Funding and R&D radar — three maps that put 644 programs in one basket',
        strap: 'A notice is not a document to read; it is a device to search',
        lead:
          'Every year-end the 2027 startup-support and R&D integrated notices land at once. Start reading the 131-page startup-support notice and the 631-page R&D detail guide from the top and within three minutes you hit the wall: “So what can I actually apply for right now?” This week’s Part 1 opens the three maps built to answer that question: Map 1 (122 government R&D programs) and Map 2 (522 startup-support programs) show the terrain, and Map 3 (the 644-program matcher) filters to your conditions in ten seconds after four taps.',
        body: [
          'The three maps come from the same data. Maps 1 and 2 take the government notices and attached tables as published and divide them into eight thematic maps; map 3 puts both into one basket and filters them with rules. It is not a generative AI making up plausible recommendations: conditions are applied to the actual notice data, so there is no hallucination. No sign-up, no login, no cost.',
        ],
        cases: [
          {
            kicker: 'Funding radar · 2027 startup support',
            title: 'KRW 4.6943tn, 522 programs — 112 organizations’ startup-support doors on one map',
            meta:
              'Ministry of SMEs and Startups (MSS) Notice 2026-693, “2027 Integrated Notice of Central and Local Government Startup Support Programs” (24 Dec 2026) · press release (23 Dec 2026) · unxlab.org/ko/startup-map-2027/',
            facts: [
              {
                text:
                  'The 2027 integrated notice of central and local government startup-support programs has a total budget of KRW 4.6943tn, of which KRW 3.7544tn is newly opened. By the notice and the press release, it covers 521 programs from 112 organizations (16 central ministries and 96 local governments).',
                source: 'MSS Notice 2026-693 (24 Dec 2026) · MSS press release (23 Dec 2026)',
              },
              {
                text:
                  'The attached table of program details has 110 rows for central ministries and 412 rows for local governments, 522 rows in all. It differs from the notice’s 521 programs by one because of a local-government counting difference (a section heading in the growth-stage part and 19 Daejeon rows); the 2027 Startup Support Opportunity Map normalizes the table’s 522 rows and states that difference inside the map.',
                source: 'attached table to the same notice · unxlab.org 2027 startup-support map (24 Dec 2026)',
              },
              {
                text:
                  'The map sorts programs into eight themes: finding pre-founders and spreading startup culture; stage-by-stage growth support; technology-based startup promotion and scale-up; local startup revitalization; retry and re-founders; support specialized by target and field; global market entry; and finance, guarantee and R&D. By program count over the table’s 522 rows, stage-by-stage growth support (139), local startup revitalization (115) and finding pre-founders (113) are the largest.',
                source: 'category counts in the same map data',
              },
              {
                text:
                  'The 131-page notice, the 7-page press release and the original program table can be downloaded from the map itself. Searching a region’s name filters to that region; 13 programs relate to Jinju, including the Jinju-style Startup School, the Jinju-style one-person creative company program and a tailored support program for tenants of the Jinju Knowledge Industry Center.',
                source: 'search on the same map (26 Dec 2026)',
              },
            ],
            views: [
              'The value of an integrated notice is that 112 organizations sit in one place. Yet names, wording and schedules differ from agency to agency, so a map is a starting point and the final judgment belongs to each agency’s original notice.',
              'For the question “Is there anything worth applying for where I live?”, search beats the map. Put in a place name like Jinju and the candidates narrow to 13.',
              'When the official count and the attached table differ by one, it helps to decide which one you are quoting. This map states both 521 programs (official) and 522 rows (table).',
            ],
            line: '“A map shows where you can go; going is still up to you.”',
          },
          {
            kicker: 'Funding radar · 2027 government R&D',
            title: '122 programs, KRW 1.831tn new — 88 from MOTIR and 34 from MSS across eight maps',
            meta:
              'Ministry of Trade, Industry and Energy (MOTIR) Notice 2026-754, “2027 Integrated Implementation Plan for Industrial Technology Innovation Programs” · MSS Notice 2026-681, “2027 Integrated Notice of SME Technology Development Support Programs” (23 Dec 2026) · unxlab.org/ko/rnd-map-2027/',
            facts: [
              {
                text:
                  'The 2027 major R&D integrated notices released by MOTIR and MSS on 23 December 2026 contain 122 sub-programs: 88 from MOTIR and 34 from MSS. Their new budget totals KRW 1.831tn (KRW 1.83101tn to be exact).',
                source: 'the two notices (23 Dec 2026) · map data aggregation (23 Dec 2026)',
              },
              {
                text:
                  'Adding the total project budget (new plus continuing) of the same 122 programs gives KRW 5.0166tn. The KRW 1.831tn new figure is the budget of tasks newly opened this year, not the whole budget (the total is a calculation).',
                source: 'new and continuing budget totals in the same map data',
              },
              {
                text:
                  'The largest new budgets are MOTIR’s “AI Solutions Using Manufacturing Tacit Knowledge” at KRW 243.4bn (147 tasks), “Full-Stack AI Factory and Manufacturing Foundation Model Development” at KRW 91.3bn, and MSS’s “TIPS general track” at KRW 90.6bn.',
                source: 'same map data, sorted by new budget',
              },
              {
                text:
                  'The map curates eight themes — annual schedule top 15, first-quarter schedule top 9, 12 new programs, 11 with budget increases and others — while all 122 programs are searchable. Two apparent errors in the source text (the HVDC circuit breaker’s “about KRW 120bn per project per year”, and a ’26 schedule in the R&D planning program) were not deleted but recorded in the notes.',
                source: 'map curation and notes (24 Dec 2026)',
              },
            ],
            views: [
              'Five minutes over the government R&D map gives the big picture: which ministry opens budget, when, and in which technology field appears on one screen.',
              'Ranking by new budget shows where the money goes, but whether it fits your conditions is another question. Read the application window and eligibility on the source card together.',
              'Leaving source errors visible instead of deleting them is not a weakness but a trust device. If the map and the source disagree, the reader must be able to check which one is wrong.',
            ],
            line: '“A big budget shows the flow; a program that fits your conditions shows you the question.”',
          },
          {
            kicker: 'Funding radar · 10-second matcher',
            title: '644 programs in one basket — four taps and the best matches for your conditions surface as a TOP 5',
            meta: 'unxlab.org/ko/match-2027/ · 2027 Government Program 10-Second Matcher (launched 26 Dec 2026; call-to-action improved 27 Dec 2026)',
            facts: [
              {
                text:
                  'The matcher combines map 1’s 122 R&D programs and map 2’s 522 startup-support programs into one dataset of 644. It is a rule-based static tool with no LLM API, and it has no login and no cost.',
                source: 'unxlab.org/ko/match-2027/ combined data (26 Dec 2026)',
              },
              {
                text:
                  'It takes four steps: ① stage — pre-founder, early startup (within three years), growth and scale-up, re-founder, university or research institute; ② support type — commercialization, technology development (R&D), space and incubation, global, mentoring, loans and guarantees; ③ region and field — nationwide, capital area, Chungcheong and Gangwon, Honam and Jeju, Yeongnam, and AI, manufacturing and materials, bio and others; ④ timing — now (Dec–Feb), first half (Mar–Jun), second half (Jul–Dec). Every item allows multiple choices; pressing “Match with my conditions” ranks candidates by a combined score of budget, deadline proximity and regional match.',
                source: 'same tool screen (26 Dec 2026)',
              },
              {
                text:
                  'In the first version some programs fell out of “early startup” or were attached wrongly because the stage could not be settled from the notice text alone. Re-checking 406 rows of the review sheet and 27 unclassified ones, 386 classifications were corrected by hand; six that could not be judged were not forced in and appear only under “All”.',
                source: 'same tool, classification correction record (26 Dec 2026)',
              },
              {
                text:
                  'The 112 SME R&D programs with no age or revenue exclusion wording also appear when you choose “early startup” (five with explicit age or revenue limits are left out), and 57 programs with rolling recruitment appear whatever timing you choose. The 52 programs with undecided schedules, past calls or no 2027 call are shown only under “All”.',
                source: 'same tool data (26 Dec 2026)',
              },
              {
                text:
                  'Six notices dated Feb–Nov 2026 now read “was scheduled for ○ month · check whether applications are open” instead of “upcoming”; three programs under KRW 100m show real amounts in units of ten thousand won — KRW 600,000, KRW 2m, KRW 4.3m. The “View on the opportunity map →” button on a card opens that program’s detail card in maps 1 and 2.',
                source: 'same tool (26–27 Dec 2026)',
              },
            ],
            views: [
              'The tool applies rules to real notice data rather than letting AI invent plausible recommendations. There is no hallucination, but what the rules miss has to be corrected by people — which is why the record of 386 manual corrections is the tool’s credibility.',
              '“A site with data merely uploaded always snags somewhere when you actually use it.” Whether a record remains of the conditions being combined, clicked and fixed is what decides a tool’s usefulness.',
              'The TOP 5 the matcher shows is only a list of candidates. Before the final application, re-check application dates and age or revenue requirements in each agency’s actual notice.',
            ],
            line: '“A good tool does not invent answers; it narrows the conditions.”',
          },
        ],
        closing:
          'The three maps of Part 1 point in one direction. The 644 notices are not a problem of reading volume but of the question you bring to them, and the tool that receives that question runs on rules a person set.',
      },

      {
        no: 'Part 2',
        title: 'Local startups and “The AI Startup Facilitator” — a map belongs to the person who asks',
        strap: 'A record of turning public data into a small tool, and three practices for treating AI as a language rather than a tool',
        lead:
          'This week’s Part 2 draws on the post I published on my Naver blog (blog.naver.com/gisoopa) on 26 December 2026 — “2027 government support and R&D notices, 644 programs: the Opportunity Map Trio, seen at a glance and filtered in ten seconds” — and on chapters 7, 8 and 10 of “The AI Startup Facilitator” (CommunicationBooks, 2026), written with Dr Lee Myeong-gwan. One is a record of turning public data into a tool; the other two chapters deal with the place of the person who uses that tool.',
        body: [
          'The three materials sit at different layers. The blog post shows the layer of turning data into a tool; chapter 7 the layer of question and language; chapters 8 and 10 the layer of intuition and responsibility.',
          'One sentence overlaps across them. A tool does not answer in my place. Adding conditions, asking again, checking against other sources and choosing in the end remain the person’s place. The matcher’s four buttons are, in the end, “putting my conditions into language”, and the training that polishes that language is the conversation with AI that chapter 7 describes.',
        ],
        cases: [
          {
            kicker: 'Public blog · Opportunity Map Trio',
            title: 'From “a wall in three minutes” to three maps — a record of turning data into a tool',
            meta:
              'Blog, “2027 government support and R&D notices, 644 programs: the Opportunity Map Trio, seen at a glance and filtered in ten seconds” (26 Dec 2026) · blog.naver.com/gisoopa/224531815917',
            facts: [
              {
                text:
                  'The post starts from a scene that repeats every year-end: opening the 2027 integrated notices cheerfully and within three minutes meeting the wall — “So what can I actually apply for right now?” Tables run to hundreds of pages, wording differs by agency, and application schedules are scattered.',
                source: '“Opportunity Map Trio” (26 Dec 2026)',
              },
              {
                text:
                  'So the lab website (unxlab.org) now holds the 2027 Government R&D Opportunity Map (122 programs), the 2027 Startup Support Opportunity Map (522 programs) and the 2027 Government Program 10-Second Matcher. No sign-up, no login, no cost.',
                source: 'same post',
              },
              {
                text:
                  'The post says a site with data merely uploaded always snags somewhere when you actually use it. So it lists, one by one, what was fixed after clicking through combinations of conditions — flagship programs such as Super-Gap and TIPS falling out of “early startup” because of their age wording, six notices dated Feb–Nov 2026, awkward labels such as “TOP 279” and the 20-item limit.',
                source: 'same post',
              },
              {
                text:
                  'The usage is three sentences: first narrow candidates to 5–20 in the matcher, press “View on the opportunity map →” on a card to check the detail in the two maps, and before the final application always re-check dates and age or revenue rules in each agency’s actual notice.',
                source: 'same post',
              },
              {
                text:
                  'The post ends: “If a classification is wrong, a program is missing, or a feature would help, tell me and I will fix it.” It is an invitation to keep improving a tool that is published openly.',
                source: 'same post',
              },
            ],
            views: [
              'The value of this post is not the announcement that three maps were built but that public data which one used to give up on after getting tired became “a small tool where anyone finds their own business in ten seconds”.',
              'The sentence about “a welcome change, more than any grand AI argument” carries the post’s attitude: technology makes the tool, and the post puts it in the hand of the person who uses it.',
              'The limit is clear too. The matcher narrows candidates; the basis of the final judgment is each agency’s notice in the original. The post itself says to keep that order.',
            ],
            line: '“Hundreds of pages of public data you used to give up on after getting tired, turned into a small tool where anyone finds their own business in ten seconds.”',
          },
          {
            kicker: 'Book · ch. 7, Treating AI as a language, not a tool',
            title: 'AI is not a tool but a language of thought — ask again, add conditions, cross-check',
            meta: '“The AI Startup Facilitator”, ch. 7 (Park & Lee, CommunicationBooks, 2026)',
            facts: [
              {
                text:
                  'Chapter 7 says a beginner asks “Which tool should I use?”, a practised user asks “How should I ask?” and a deeper user asks “How can I know what I do not know?” The three questions are also three periods of the same person.',
                source: '“The AI Startup Facilitator”, ch. 7',
              },
              {
                text:
                  'Analyzing 39 students’ responses over one semester, the word that appeared in the writing of the deepest AI users was “conversation”, not “tool”. One student wrote, “When AI proposes, I polish — that is how my thinking changed.”',
                source: 'same, ch. 7 · analysis of 39 responses',
              },
              {
                text:
                  'The book says three practices recurred among students over two semesters: asking again instead of copying the first answer, adding conditions to set the frame of reality, and cross-checking by setting AI’s answer against other sources and other viewpoints.',
                source: 'same, ch. 7',
              },
              {
                text:
                  'In the DINO CAMP analysis, AI acted for students as a “cognitive mirror” and a “cognitive expander”. Pulling a vague thought out as a prompt in language makes its shape visible; seeing an answer from another angle that AI throws out moves thinking one step further.',
                source: 'same, ch. 7 · citing Lee et al. (2026)',
              },
              {
                text:
                  'Chapter 7 writes: “Treating AI as a language does not mean believing it like a person. It is closer to the opposite: keep asking, doubting, rephrasing and checking again.”',
                source: 'same, ch. 7',
              },
            ],
            views: [
              'The proposition of chapter 7 fits in one sentence: “AI is not a tool but a language of thought.” A good founder is not the person who owns good tools but the person who polishes good questions.',
              'The same reason put four buttons on Part 1’s matcher. Adding conditions narrows the answer, but that narrowing makes it useful — adding a condition is not reducing options but calling forth an answer that touches reality.',
              'Asking again, adding conditions and cross-checking are ways of thinking, not tips for using AI. This paper’s separation of summary and source is one form of cross-checking.',
            ],
            line: '“AI is not a tool but a language of thought.”',
          },
          {
            kicker: 'Book · ch. 8 and ch. 10 — intuition and responsibility',
            title: 'Intuition is not pushed aside by data — selective non-use and the centre of entrepreneurship',
            meta:
              '“The AI Startup Facilitator”, ch. 8 “The Facilitator’s Intuition and AI” and ch. 10 “The Person as the Centre of Entrepreneurship” (Park & Lee, CommunicationBooks, 2026)',
            facts: [
              {
                text:
                  'Chapter 8 asks: if AI finds every piece of data faster, what remains of human intuition? The book’s answer is this: “Intuition is not pushed aside by data. Good intuition calls the data, and good data gain meaning through intuition.”',
                source: '“The AI Startup Facilitator”, ch. 8',
              },
              {
                text:
                  'The book widens the definition of AI literacy by one step: it includes “the ability to judge when, how far and for which tasks to use AI, and when not to use it”. A student who deliberately stopped after trying AI had not fallen behind; they chose selective non-use.',
                source: 'same, ch. 8',
              },
              {
                text:
                  'Chapter 10 names three places AI can never fill: taking responsibility for one’s own decision, giving emotional support to colleagues, and judging the context that ties a discussion off to the next stage.',
                source: 'same, ch. 10',
              },
              {
                text:
                  'The book proposes a DINOR model that adds a Reflect stage to DINO. There AI is not a tool that gives answers but a scaffolding that makes one ask again — an “AI reflection bot” asking “why did you judge so?” rather than “what did you make?”.',
                source: 'same, ch. 10 · citing Lee et al. (2026: 48)',
              },
              {
                text:
                  'The last sentence of chapter 10 is: “The answer of a startup is not a sentence technology made but a sentence a person chose to be responsible for.”',
                source: 'same, ch. 10',
              },
            ],
            views: [
              'Chapter 8 moves the literacy of the AI era from “how well do you use AI” to “do you know how far to use it and where to stop”. Good judgment is not the power to reject data but the power to decide which data to call.',
              'Chapter 10’s AI reflection bot stands where this paper’s editor’s note stands. Making someone record what was confirmed and what was not is, in the end, reflection.',
              'Part 1’s maps and Part 2’s tools all stop at the same place: Does this fit our customer? Is this possible in our region? Is this a choice we can be responsible for? An answer that has not passed these questions, however smooth, is not yet a startup’s answer.',
            ],
            line: '“The answer of a startup is not a sentence technology made but a sentence a person chose to be responsible for.”',
          },
        ],
        closing:
          'The tool in the blog post, the conversation in chapter 7, the intuition in chapter 8 and the responsibility in chapter 10 meet in one place. AI widens the conditions and unfolds answers quickly, but deciding what to ask and choosing in the end remain a person’s share. To make that share lighter, one has to practise putting conditions into language every day.',
      },

      {
        no: 'Part 3',
        title: 'Two concepts taken from papers — online–offline linkage, and the four stages of settling without local ties',
        strap: 'A good paper leaves behind a concept you can use for the next judgment',
        lead:
          'This week’s Part 3 opens two recent papers on how people connect in a region. One is a survey of 312 respondents asking whether linking online and offline activities — rather than separating them — reaches community commitment and problem-solving efficacy through social trust and psychological safety; the other is a qualitative study that sets out, as a four-stage cycle, how five founders who moved to Tongyeong without local ties settled there.',
        body: [
          'The two papers ask the same question — how do people connect in a region — by different methods. One estimates paths from 312 responses; the other interprets a process by following five people’s interviews and public records.',
          'Side by side, one question remains: “Is what brings people together the activity, or the relationship?” One paper says linking activities creates trust; the other says that trust begins in SNS weak ties and boundary cooperation.',
        ],
        cases: [
          {
            kicker: 'Concept 1 · online–offline linkage',
            title: 'Not separating online from offline, but linking them, makes trust',
            meta: 'Park Jeong-sun & Sanghyeok Park (2026), Journal of Information Systems (정보시스템연구) 35(3), 1–25',
            facts: [
              {
                text:
                  'Definition — departing from the conventional view that separates “offline” and “online” communities, this study tests the “linkage” of the two activities itself against local community performance: community commitment and problem-solving efficacy.',
                source: 'abstract · Journal of Information Systems 35(3), 1–25',
              },
              {
                text:
                  'Method — a survey of 312 people who actively participate in offline local community activities. After checking validity and reliability (EFA, Cronbach’s α), serial mediation was analysed with PROCESS macro v5.0 (Model 6) and the significance of indirect effects was confirmed with a bias-corrected bootstrap of 5,000 iterations.',
                source: 'abstract · research method',
              },
              {
                text:
                  'Findings — all 15 hypotheses were supported. Online–offline linkage had a significant positive effect on both social trust and psychological safety, and both were key factors raising community commitment and problem-solving efficacy. For both outcome variables the largest indirect effect ran through “social trust”.',
                source: 'abstract · findings',
              },
              {
                text:
                  'Boundary condition — the respondents are 312 people already active in offline local community activities. So “would the same hold for people with almost no linkage activity?” and “over time, does linkage create trust first?” cannot be answered by this design. A cross-sectional survey shows the strength of relationships but does not prove the direction of cause.',
                source: 'a judgment from comparing the research design',
              },
            ],
            views: [
              'What this paper overturns is the familiar split “online is virtual, offline is real”. People meet online and see each other offline, or meet offline and keep in touch online. How often one moves back and forth between them changes the amount of trust.',
              'It also connects to Part 2’s “small tool”: moving a notice onto a map, tapping one’s own conditions on the matcher, and returning to the original — a round trip between online and offline.',
              'It is worth remembering that both partial and serial mediation were confirmed. There is a path from linkage straight to commitment, and a path through trust and psychological safety; the latter is the largest.',
            ],
            line: '“Linking online and offline makes trust, and trust makes people stay.”',
          },
          {
            kicker: 'Concept 2 · the four stages of settling without local ties',
            title: 'How does a founder with no local ties make a place their own? From escape to identity, four stages in a cycle',
            meta: 'Lee Jae-seong, Lee Myeong-gwan & Sanghyeok Park (2026), Journal of Startup Convergence & Consulting 5(3), 9–24',
            facts: [
              {
                text:
                  'Definition — this study explains the “settlement process and the mechanism of forming social connections” of local founders who migrate to a small city without prior local ties. It fills a gap in research on non-agricultural entrepreneurial settlement without local ties and conceptualizes the result as a “settlement process and social connection formation model”.',
                source: 'abstract · Journal of Startup Convergence & Consulting 5(3), 9–24',
              },
              {
                text:
                  'Method — five participants who are not from Tongyeong, had no local ties before moving, and have lived and run a business in Tongyeong for three or more years were studied through triangulation of in-depth interviews, public self-narratives and Instagram posts, with thematic analysis.',
                source: 'abstract · research method',
              },
              {
                text:
                  'Findings — settlement appeared as a four-stage cyclical process: (1) a dual motive of escape and quest; (2) a portfolio-worker-style livelihood (combining expertise, locality and digital capability); (3) SNS-based weak ties and boundary cooperation; and (4) multilayered identity reconstruction (a simultaneous rearrangement of work, values and place).',
                source: 'abstract · sections 4.1–4.4',
              },
              {
                text:
                  'Boundary condition — this is a study of five people who kept settling for three or more years. It does not cover those who re-migrated or gave up, and the authors propose future research on re-migration and multi-region comparison. The model is therefore a map of those who stayed, not a forecast table for every migrant founder.',
                source: 'abstract (limitations)',
              },
            ],
            views: [
              'Settlement is not one decision but a cycle through four stages. The founder does not simply hold on alone: they “escape” urban exhaustion and “quest” for an alternative, build a livelihood from several strands of expertise, turn loose ties on SNS into cooperation, and rewrite their identity.',
              'It is also a field example of the weak ties of Issue No. 2 (Granovetter, 1973) at work. This paper captured weak ties not through survey items but in interviews and posts as “SNS-based weak ties and boundary cooperation”.',
              'The implication for support policy is clear. A founder without local ties needs not only starting money but the time and place to turn a first connection into real cooperation.',
            ],
            line: '“Settlement is not an arrival but a four-stage cycle.”',
          },
          {
            kicker: 'How to read · the two papers side by side',
            title: 'The same question, different methods — a path measured in numbers and a story followed as a process',
            meta: 'a record of checking the two papers’ abstracts, bibliographic data and research designs',
            facts: [
              {
                text:
                  'Both papers appeared in September 2026. One is in Journal of Information Systems 35(3), pp. 1–25 (25 pages); the other in Journal of Startup Convergence & Consulting 5(3), pp. 9–24 (16 pages).',
                source: 'comparison of KCI, earticle and ScholarWorks records',
              },
              {
                text:
                  'The subjects differ. The first is survey responses from 312 participants in offline community activities; the second is interviews, self-narratives and Instagram posts of five people who have lived and run a business in Tongyeong for three or more years.',
                source: 'research methods of each paper',
              },
              {
                text:
                  '“Weak ties” appears in the second paper as a strand of earlier research (2.3 weak ties and digital social capital) and again as a stage in the findings (4.3 SNS-based weak ties and economic cooperation). The mediators of the first paper, by contrast, are social trust and psychological safety. Even on the same ground, the two papers foreground different concepts.',
                source: 'comparison of the two papers’ contents and research designs',
              },
              {
                text:
                  'When comparing figures, state the denominator; when citing cases, state to whom they apply. The 312 numbers and the five stories do not replace each other. One shows a tendency, the other a process.',
                source: 'a judgment from reading the two together',
              },
            ],
            views: [
              'Looking at the method first when reading a paper cuts exaggerated conclusions. “312 people answered” gains meaning only when you ask “who answered?”.',
              'At the same time, five people in a qualitative study is not a small number. Five people who stayed three or more years and left interviews, self-narratives and Instagram posts are data that reveal the layers of a process.',
              'An AI summary blends the two papers into one smooth sentence: “local connection matters”. Compared with the source, what was measured and how it was followed remain.',
            ],
            line: '“Numbers show a tendency, stories a process — neither replaces the other.”',
          },
        ],
        closing:
          'A good paper does not leave a conclusion behind; it leaves a concept. This week’s two papers show “how people connect in a region”, one in numbers and one as a process. One leaves the path from linking online and offline activity through trust to commitment; the other leaves the process by which a founder without local ties goes round four stages and makes a place their own. Both concepts tell Part 1’s tools and Part 4’s course where they stand.',
      },

      {
        no: 'Part 4',
        title: 'This week’s insight — have AI remember (N), automate the routine (O), and 4 January',
        strap: 'Three materials on one line, handed to the next semester and the next project',
        lead:
          'This week’s three materials meet in one place. Moving 644 notices onto a map and finding by tapping conditions (Part 1), the question and responsibility of the person using the tool (Part 2), and the trust that links online and offline and the four stages of settling without local ties (Part 3) — all ask where people and knowledge stay and how they connect. The next semester’s course narrows that question to the N (Network) and O (Optimization) of DINO.',
        body: [
          'The N (Network) in DINO Engineering asks, “Can the next person find the basis of the decision?” It weaves experience and notice data into a knowledge network that can be used again, and makes people and agents see the same evidence. In next semester’s course we plan to treat this N as “having AI remember my knowledge” — keeping notes and materials in a form anyone can read and building a structure so that AI can find them again.',
          'The O (Optimization) asks, “Will it work after the team leaves?” It automates repeated tasks, assigns who judges exceptions, and observes a staff member doing the work alone to refine the procedure. In the course we plan to treat O as “automating repeated work” — rules and procedures set once that keep running without a person touching them each time.',
          'Side by side, N and O read “have AI remember my knowledge (N), automate the routine (O)”. It is the order shown by Part 1’s matcher and Part 2’s book: first put conditions and rules into language and write them down, then make them run without a person repeating them. The course combination and 15-week schedule are not yet fixed, however; the audience and structure will be settled as the semester is prepared.',
          'The additional master’s intake in the Department of Entrepreneurship at Gyeongsang National University’s Graduate School of Entrepreneurship for 2027 takes applications online from 09:00 on Monday 4 January to 16:00 on Friday 8 January 2027. Application is complete only after paying the KRW 50,000 fee in your own name within the period; documents are received in person or by post until 18:00 on 8 January. It is a special graduate school master’s program with both daytime and evening classes, and the department is on the 5th floor of Naedong Campus. Eligibility is a holder or expected holder of a four-year bachelor’s degree; contacts and the official admissions notice are on the admissions page.',
          'The two papers of Part 3 also belong here. Just as linking online and offline creates trust and a founder without ties turns weak ties on SNS into cooperation, a course links knowledge and people between the classroom and the internet. The time a door opens is fixed; what you carry to it is decided by the person preparing.',
        ],
        closing:
          'Facts carry a source and a year, interpretation is labeled as interpretation, and what was not confirmed is written as unconfirmed. The rule this paper keeps comes from the same place.',
      },
    ],

    insight: {
      line: 'Have AI remember (N), automate the routine (O); the choosing at the end stays human.',
      body: [
        'Teaching is where that trio is practised. The fall 2026 course used “The AI Startup Facilitator” as its common corpus and spent 11 sessions practising the separation of a cited source, an AI summary and one’s own reading. In 2027 the course will add a combination of a knowledge-remembering structure (N) and automation of repeated work (O).',
        'The 2027 additional intake to the Graduate School of Entrepreneurship takes applications from 09:00 on 4 January to 16:00 on 8 January 2027. It is a special graduate school master’s program with both daytime and evening classes, and the Department of Entrepreneurship is on the 5th floor of Naedong Campus. Documents are due by 18:00 on 8 January, and the application is complete only after paying the KRW 50,000 fee in your own name within the period.',
        'Business is where that record is used. The maps in Part 1 were published in December 2026, and schedules and requirements may change with agencies’ follow-up notices. Before the final application, re-check application dates and eligibility in each agency’s actual notice.',
      ],
      links: [
        {
          label: '2027 Government Program 10-Second Matcher — 644 programs combined (Korean)',
          href: '/ko/match-2027/',
          note: '522 startup-support + 122 R&D · four multi-select steps · no login, no cost',
        },
        {
          label: 'Graduate School of Entrepreneurship · 2027 additional intake',
          href: '/en/academics/entrepreneurship/',
          note: 'Apply 4 Jan 2027, 09:00 – 8 Jan 2027, 16:00 · master’s program · daytime and evening classes · 5th floor, Naedong Campus',
        },
        {
          label: 'DINO Engineering — five capabilities',
          href: '/en/dino/',
          note: 'Discovery, innovation, network, optimization, field execution',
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
        'Confirmed facts carry a source and a year. Interpretation is marked as such, and the text distinguishes what was said in the field or in a paper from this paper’s own judgment.',
        'Amounts and dates for funding programs in Part 1 are taken from the notices, government press releases and the map data the lab compiled. Where the official count (521 programs) and the attached table (522 rows) differ by one, the difference is stated; totals and ratios obtained by calculation are marked as calculations.',
        'Part 2 rests on the text of the post I wrote and published on my Naver blog (26 Dec 2026, “Opportunity Map Trio”) and chapters 7, 8 and 10 of “The AI Startup Facilitator” (CommunicationBooks, 2026), written with Dr Lee Myeong-gwan.',
        'The two papers in Part 3 were checked against their abstracts and bibliographic records (volume, issue, pages), with authors, years and pages given, and their designs and limitations stated.',
        'This paper begins with the launch issue of 16 December 2026 and appears every Wednesday.',
      ],
    },

    sources: [
      {
        group: 'Government and public documents',
        items: [
          {
            label: 'MSS Notice 2026-693, 2027 Integrated Notice of Central and Local Government Startup Support Programs (24 Dec 2026)',
            href: 'https://www.mss.go.kr/site/smba/ex/bbs/View.do?cbIdx=310&bcIdx=1073556',
          },
          {
            label: 'MSS, “KRW 4.6943tn for 2027 startup support, the largest ever” press release (23 Dec 2026)',
            href: 'https://www.korea.kr/briefing/pressReleaseView.do?newsId=156795274',
          },
          {
            label: 'MOTIR Notice 2026-754, 2027 Integrated Implementation Plan for Industrial Technology Innovation Programs (23 Dec 2026)',
            href: 'https://unxlab.org/ko/rnd-map-2027/files/motir-2027-notice.pdf',
          },
          {
            label: 'MOTIR, 2027 Industrial Technology Innovation Program detail guide',
            href: 'https://unxlab.org/ko/rnd-map-2027/files/motir-2027-detail.pdf',
          },
          {
            label: 'MSS Notice 2026-681, 2027 Integrated Notice of SME Technology Development Support Programs (23 Dec 2026)',
            href: 'https://unxlab.org/ko/rnd-map-2027/files/mss-2027-notice.pdf',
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
            label: 'Park Jeong-sun & Sanghyeok Park, “The Impact of On–Offline Integration on Local Community Engagement and Problem-Solving”, Journal of Information Systems 35(3), 1–25, 2026',
            href: 'https://www.kci.go.kr/kciportal/ci/sereArticleSearch/ciSereArtiView.kci?sereArticleSearchBean.artiId=ART003390586',
          },
          {
            label: 'Lee Jae-seong, Lee Myeong-gwan & Sanghyeok Park, “A Qualitative Case Study on the Settlement Process and Social Connection Formation of Entrepreneurs Migrating without Prior Local Ties: The Case of Tongyeong”, Journal of Startup Convergence & Consulting 5(3), 9–24, 2026',
            href: 'https://doi.org/10.56165/kosc.2026.5.3.009',
          },
        ],
      },
      {
        group: 'Blog originals (blog.naver.com/gisoopa)',
        items: [
          {
            label: '“2027 government support and R&D notices, 644 programs: the Opportunity Map Trio, seen at a glance and filtered in ten seconds” (26 Dec 2026)',
            href: 'https://blog.naver.com/gisoopa/224531815917',
          },
        ],
      },
      {
        group: 'Site',
        items: [
          {
            label: 'unxlab.org 2027 Startup Support Opportunity Map (2026, Korean)',
            href: 'https://unxlab.org/ko/startup-map-2027/',
          },
          {
            label: 'unxlab.org 2027 Government R&D Opportunity Map (2026, Korean)',
            href: 'https://unxlab.org/ko/rnd-map-2027/',
          },
          {
            label: 'unxlab.org 2027 Government Program 10-Second Matcher (2026, Korean)',
            href: 'https://unxlab.org/ko/match-2027/',
          },
          {
            label: 'unxlab.org Graduate School of Entrepreneurship · 2027 additional intake (2026)',
            href: 'https://unxlab.org/en/academics/entrepreneurship/',
          },
          {
            label: 'unxlab.org DINO Engineering — five capabilities (2026)',
            href: 'https://unxlab.org/en/dino/',
          },
        ],
      },
    ],
  },
};

export default issue20261230;
