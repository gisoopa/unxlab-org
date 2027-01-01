/**
 * 블로그 카드뉴스 아카이브 10편(한국어·영문) — 단일 데이터 소스.
 *
 * - `src/pages/[lang]/blog.astro`(목록, 앵커 `#post-<slug>` 유지)와
 *   `src/pages/[lang]/blog/[slug].astro`(개별 페이지)가 이 파일 하나를 함께 읽습니다.
 * - 새 글을 추가할 때는 `blogPosts` 배열 맨 앞(최신순)에 항목 하나만 넣으면
 *   목록·개별 페이지·sitemap(자동)이 함께 따라옵니다.
 * - `takeaways`는 반드시 그 글의 실제 내용에서 뽑은 정확히 3줄입니다(없는 사실 금지).
 */
import type { Lang } from './site';

export interface BlogSlide {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  /** 이미지 아래에 붙이는 짧은 캡션(선택) — 예: 슬라이드 35·36 설명 */
  caption?: string;
}

export interface BlogDinoItem {
  letter: string;
  title: string;
  body: string;
}

/** 글 고유 연결 페이지(CTA) — 예: 로컬탐방기 서가, DINO 적용 예시 */
export interface BlogRelatedLink {
  href: string;
  label: string;
}

/** 글 본문에 붙이는 세로형(9:16) YouTube 쇼츠 임베드 — 예: 2026 Field Report */
export interface BlogVideo {
  videoId: string;
  watchUrl: string;
  embedUrl: string;
  schemaEmbedUrl: string;
  thumbnailUrl: string;
  /** 유튜브 게시 시각(ISO 8601, KST) */
  uploadDate: string;
  /** ISO 8601 길이 — 유튜브 lengthSeconds 기준 */
  duration: string;
  /** 유튜브에 게시된 실제 제목 */
  title: string;
  kicker: string;
  runtime: string;
  heading: string;
  lead: string;
  iframeTitle: string;
  figcaption: string;
  /** AI 음성 복제 등 영상 아래 고지(선택) */
  aiVoiceNote?: string;
  /** 영상 설명 아래 함께 놓는 링크(선택) — 예: EP.01 함께 보기 */
  links?: BlogRelatedLink[];
}

export interface BlogText {
  title: string;
  navLabel: string;
  tag: string;
  lead: string;
  summary: string[];
  quote?: string;
  /** 핵심 3줄 요약 — 정확히 3줄 */
  takeaways: [string, string, string];
  slides: BlogSlide[];
  /** 개별 페이지 하단 CTA에 함께 놓을 글 고유 연결 페이지(선택) */
  related?: BlogRelatedLink[];
  /** DINO Engineering 글 전용 필드 */
  dino?: BlogDinoItem[];
  principleTitle?: string;
  principleBody?: string;
  closing?: string;
  /** 목록 페이지의 '지난 글' 표기(선택) */
  archiveLabel?: string;
  /** 본문에 임베드하는 YouTube 영상(선택) — 카드뉴스 아래에 표시 */
  video?: BlogVideo;
  /** 본문 하단 각주(선택) */
  footnote?: string;
}

export interface BlogPost {
  /** 개별 URL의 slug — `/ko/blog/<slug>/` (기존 앵커 id는 `post-<slug>`) */
  slug: string;
  /** 목록 페이지 앵커 ID — 기존 공유 링크 보존용(`post-…`) */
  id: string;
  /** 발행일(YYYY-MM-DD) */
  date: string;
  /** 네이버 블로그 원문 URL — 네이버 원문이 없는 유튜브 연동 글은 생략합니다 */
  url?: string;
  ko: BlogText;
  en: BlogText;
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'data-process-before-ai',
    id: 'post-data-process-before-ai',
    date: '2027-01-01',
    ko: {
      title: 'AI는 바뀌고, 데이터와 프로세스는 남는다 — 박상혁의 3분 연구실 EP.02',
      navLabel: '3분 연구실 EP.02',
      tag: 'AX · 데이터와 프로세스 · 3분 연구실 EP.02',
      lead: '새 도구를 쫓기 전에 먼저 볼 그림 두 장. 「박상혁의 3분 연구실」 EP.02는 AI 전환(AX)의 중심이 AI가 아니라 데이터와 프로세스에 있다는 이야기를 슬라이드 35~36장으로 풀어냅니다. AI 실행자는 계속 바뀌지만, 잘 닦아 둔 데이터와 프로세스는 연구실과 현장에 남습니다.',
      summary: [
        '많은 조직이 AX를 시작하면서 가장 먼저 묻습니다. “어떤 AI를 도입해야 하나요?” 그런데 현장에서 보면 AX의 중심은 AI가 아니라 데이터와 프로세스에 있습니다. 슬라이드 35는 이 구조를 세 층으로 나눠 보여 줍니다. 맨 위에는 문제를 정의하고 최종 판단하며 책임을 지는 사람이, 가운데에는 무엇을 알고 있는지를 담은 데이터(도면목록·시험 기록·부적합대장·회의록)와 어떻게 일하는지를 담은 프로세스(양식·검산 순서·승인 규칙)가, 맨 아래에는 누가 실행하느냐 — 클로드가 될 수도, ChatGPT가 될 수도, 다음에 나올 AI가 될 수도 있는 AI 실행자가 있습니다.',
        '중요한 차이는 딱 하나입니다. AI 실행자는 계속 바뀌지만 데이터와 프로세스는 연구실과 현장에 남습니다. 더 중요한 것은 아래쪽 화살표입니다. AI가 만든 보고서나 성적서 초안을 사람이 검토하고 고치면, 그 검토한 결과물이 다시 데이터가 됩니다. 이 바퀴가 한 번 돌 때마다 AI가 바뀌어도 흔들리지 않는 힘이 쌓입니다.',
        '슬라이드 36은 오늘 만든 것 가운데 무엇이 현장에 남을지 세 줄로 점검하라고 묻습니다. 첫째 데이터 — 최신본이 어디 있는지, 누가 고치는지 분명한가요? 둘째 프로세스 — “일 잘하는 사람은 어떤 순서로 확인하는가?”, 그 기준과 양식을 규칙으로 남겨 두었나요? 셋째 AI 실행자 — 클로드 코드든 승인받은 도구든 이건 갈아 끼우는 부품입니다. 잘 닦아 둔 데이터와 프로세스가 있으면 더 좋은 AI가 나올 때마다 그대로 갈아타면 됩니다.',
        '영상은 새 도구를 쫓기 전에 오늘 내 책상에서 남길 데이터 하나, 적을 확인 순서 하나부터 챙겨 보자고 권합니다. 앞선 EP.01 「창업 교육의 종말? 이제는 AX 엔지니어를 기른다 — DINO Engineering」과 함께 보셔도 좋습니다.',
      ],
      quote: '회사의 실력 = 좋은 데이터 + 좋은 프로세스 + AI 실행 + 사람의 최종 판단 — 슬라이드 36 원문',
      takeaways: [
        'AX의 중심은 AI가 아니라 데이터와 프로세스 — AI 실행자는 계속 바뀌지만 데이터와 프로세스는 연구실과 현장에 남습니다.',
        'AI가 만든 초안을 사람이 검토해 고치면 그 결과물이 다시 데이터가 되는 선순환 — 이 바퀴가 돌 때마다 AI가 바뀌어도 흔들리지 않는 힘이 쌓입니다.',
        '오늘 점검할 세 줄: 데이터(최신본·담당) · 프로세스(일 잘하는 사람의 순서와 기준) · AI 실행자(갈아 끼우는 부품). 한 줄 공식은 ‘회사의 실력 = 좋은 데이터 + 좋은 프로세스 + AI 실행 + 사람의 최종 판단’.',
      ],
      slides: [
        {
          src: '/images/blog/data-process-before-ai/slide35.webp',
          width: 1600,
          height: 900,
          alt: '슬라이드 35 — AX의 중심은 AI가 아니라 데이터와 프로세스에 있다. 부제: AI는 바뀌지만, 데이터와 프로세스는 회사에 남습니다. 맨 위 사람(문제 정의·판단·책임), 가운데 데이터(무엇을 알고 있나 — 도면목록·시험 기록·부적합대장·회의록)와 프로세스(어떻게 일하나 — 양식·검산 순서·승인 규칙·스킬), 맨 아래 AI 실행자(누가 실행하나, 바뀐다 — 클로드·ChatGPT·제미나이·다음에 나올 AI). 왼쪽 지식 저장소(회사 폴더 — 원자료와 기록)에서 꺼내고 쌓으며, 오른쪽 결과물(보고서·성적서 초안·계획서·발표)을 만들고, 사람이 검토하고 고치면 검토한 결과물은 다시 데이터가 된다. 출처: 박상혁, 「Dots를 보며 다시 생각한 AI 시대의 실력」(2026.10.11)의 그림을 회사용으로 바꿈.',
          caption: 'SLIDE 35 · AX의 중심은 AI가 아니라 데이터와 프로세스에 있다 — 사람·데이터·프로세스·AI 실행자의 세 층과 ‘검토한 결과물은 다시 데이터가 된다’ 선순환.',
        },
        {
          src: '/images/blog/data-process-before-ai/slide36.webp',
          width: 1600,
          height: 900,
          alt: '슬라이드 36 — 오늘 만든 것 가운데 무엇이 회사에 남을까요? 부제: 클로드를 다른 AI로 바꿔도 다시 쓸 수 있는 것을 찾습니다. 표(구분·묻는 말·오늘 실습에서·우리 회사에서 찾을 것·바뀌나): 데이터(무엇을 알고 있나 · 도면목록 현행본, 부적합 기록, 납품현황, 회의록 · 최신본이 어디 있는지, 누가 고치는지 · 남는다), 프로세스(어떻게 일하나 · CLAUDE.md 규칙, 한글 양식과 스킬, 먼저 계산하고 원본과 대조하는 순서 · 잘하는 사람의 순서와 확인 기준 · 남는다), AI 실행자(누가 실행하나 · 클로드 코드 · 승인받은 AI 도구 · 바뀐다). 하단 공식: 회사의 실력 = 좋은 데이터 + 좋은 프로세스 + AI 실행 + 사람의 최종 판단.',
          caption: 'SLIDE 36 · 오늘 만든 것 가운데 무엇이 회사에 남을까요? — 데이터·프로세스·AI 실행자 세 줄 점검표와 한 줄 공식.',
        },
      ],
      video: {
        videoId: 'KT1EKF4XcpY',
        watchUrl: 'https://youtube.com/shorts/KT1EKF4XcpY',
        embedUrl: 'https://www.youtube-nocookie.com/embed/KT1EKF4XcpY',
        schemaEmbedUrl: 'https://www.youtube.com/embed/KT1EKF4XcpY',
        thumbnailUrl: 'https://i.ytimg.com/vi/KT1EKF4XcpY/hqdefault.jpg',
        uploadDate: '2027-01-01',
        duration: 'PT2M59S',
        title: 'AI는 바뀌고, 데이터와 프로세스는 남는다 | 박상혁의 3분 연구실 EP.02',
        kicker: '박상혁의 3분 연구실',
        runtime: '2분 59초',
        heading: 'AI는 바뀌고, 데이터와 프로세스는 남는다',
        lead: '새 도구를 쫓기 전에 먼저 볼 그림 두 장. AX의 중심은 AI가 아니라 데이터와 프로세스에 있다는 이야기를 슬라이드 35~36장으로 2분 59초에 풀어냅니다. 맨 위 사람, 가운데 데이터와 프로세스, 맨 아래 바뀌는 AI 실행자 — 그리고 검토한 결과물이 다시 데이터가 되는 선순환.',
        iframeTitle: 'AI는 바뀌고, 데이터와 프로세스는 남는다 — 박상혁의 3분 연구실 EP.02 유튜브 영상',
        figcaption: '박상혁의 3분 연구실 · EP.02 · 2분 59초',
        aiVoiceNote: '※ 이 영상의 음성은 일레븐랩스(ElevenLabs)로 복제한 본인 목소리(AI 음성 복제)입니다.',
        links: [{ href: '/ko/blog/dino-engineering/', label: '함께 보기 — EP.01 · DINO Engineering' }],
      },
      related: [{ href: '/ko/blog/dino-engineering/', label: 'EP.01 · DINO Engineering' }],
      footnote: '※ 출처: 박상혁, 「Dots를 보며 다시 생각한 AI 시대의 실력」(2026.10.11) 변형 · 바로텍시너지 제조업 Claude 실습 워크숍 슬라이드 35~36장(2026.12.31). 이 영상의 음성은 일레븐랩스(ElevenLabs)로 복제한 본인 목소리(AI 음성 복제)입니다.',
    },
    en: {
      title: 'AI changes; data and process remain — Park Sanghyeok’s 3-Minute Lab EP.02',
      navLabel: '3-Minute Lab EP.02',
      tag: 'AX · Data and process · 3-Minute Lab EP.02',
      lead: 'Two slides to see before chasing a new tool. Episode 02 of Park Sanghyeok’s 3-Minute Lab makes the case that the centre of AI transformation (AX) is not the AI but data and process — the AI executor keeps changing, while well-kept data and process remain in the lab and in the field.',
      summary: [
        'When organisations start AX, the first question is usually “which AI should we adopt?”. In the field, however, the centre of AX is not the AI but data and process. Slide 35 lays the structure out in three layers: at the top, people, who define the problem, make the final judgement and carry responsibility; in the middle, data (what we know — drawing lists, test records, non-conformance logs, meeting notes) and process (how we work — templates, checking order, approval rules); at the bottom, the AI executor, who does the running — it may be Claude, ChatGPT, or an AI released next year.',
        'The crucial difference is one thing: the AI executor keeps changing, while data and process remain in the lab and in the field. More important is the arrow at the bottom. When a person reviews and corrects a draft report or test certificate made by AI, the reviewed result becomes data again. Each turn of this wheel builds capacity that does not shake when the AI changes.',
        'Slide 36 asks three lines to check what will remain in the field from what you made today. First, data — is it clear where the latest version is and who edits it? Second, process — “in what order does a person who does the work well check things?”, and have you kept those criteria and templates as rules? Third, the AI executor — Claude Code or any approved tool is a part you swap out. With well-kept data and process, you can switch to each better AI as it arrives.',
        'Before chasing a new tool, the video suggests keeping one piece of data worth leaving on your desk today and one checking order worth writing down. Watch it together with EP.01, “The end of startup education? Now we train AX engineers — DINO Engineering”.',
      ],
      quote: 'A company’s strength = good data + good process + AI execution + the final judgement of people — slide 36 (original Korean)',
      takeaways: [
        'The centre of AX is not the AI but data and process — the AI executor keeps changing, while data and process remain in the lab and in the field.',
        'When a person reviews and corrects an AI draft, the reviewed result becomes data again — each turn of this wheel builds capacity that holds when the AI changes.',
        'Three lines to check today: data (latest version, owner) · process (the order and criteria of the person who does it well) · AI executor (a swappable part). The one-line formula: “A company’s strength = good data + good process + AI execution + the final judgement of people.”',
      ],
      slides: [
        {
          src: '/images/blog/data-process-before-ai/slide35.webp',
          width: 1600,
          height: 900,
          alt: 'Slide 35 (Korean) — The centre of AX is not AI but data and process. Subtitle: AI changes, but data and process remain in the company. Top: people (define the problem · judge · take responsibility). Middle: data (what we know — drawing lists, test records, non-conformance logs, meeting notes) and process (how we work — templates, checking order, approval rules, skills). Bottom: AI executor (who runs it — changes: Claude, ChatGPT, Gemini, the next AI). At left, a knowledge store (company folder — source materials and records) is drawn from and added to; at right, outputs (draft reports, test certificates, plans, presentations) are made, and when people review and correct them, the reviewed result becomes data again. Source: Park Sanghyeok, adapted for company use from “The ability of the AI era, rethought while looking at Dots” (11 Oct 2026).',
          caption: 'SLIDE 35 · The centre of AX is not AI but data and process — the three layers of people, data, process and AI executor, and the loop in which a reviewed result becomes data again.',
        },
        {
          src: '/images/blog/data-process-before-ai/slide36.webp',
          width: 1600,
          height: 900,
          alt: 'Slide 36 (Korean) — What from what you made today will remain in the company? Subtitle: look for what can be reused even if Claude is replaced by another AI. Table (category · question · in today’s practice · what to find in our company · does it change?): data (what we know · current drawing list, non-conformance records, delivery status, meeting notes · where the latest version is, who edits it · remains), process (how we work · CLAUDE.md rules, Korean templates and skills, the order of calculating first and checking against the original · the order and criteria of the person who does it well · remains), AI executor (who runs it · Claude Code · an approved AI tool · changes). Bottom formula: A company’s strength = good data + good process + AI execution + the final judgement of people.',
          caption: 'SLIDE 36 · What from what you made today will remain? — the three-line checklist (data, process, AI executor) and the one-line formula.',
        },
      ],
      video: {
        videoId: 'KT1EKF4XcpY',
        watchUrl: 'https://youtube.com/shorts/KT1EKF4XcpY',
        embedUrl: 'https://www.youtube-nocookie.com/embed/KT1EKF4XcpY',
        schemaEmbedUrl: 'https://www.youtube.com/embed/KT1EKF4XcpY',
        thumbnailUrl: 'https://i.ytimg.com/vi/KT1EKF4XcpY/hqdefault.jpg',
        uploadDate: '2027-01-01',
        duration: 'PT2M59S',
        title: 'AI는 바뀌고, 데이터와 프로세스는 남는다 | 박상혁의 3분 연구실 EP.02',
        kicker: 'Park Sanghyeok’s 3-Minute Lab',
        runtime: '2 min 59 sec',
        heading: 'AI changes; data and process remain',
        lead: 'Two slides to see before chasing a new tool: the centre of AX is not the AI but data and process. This 2 min 59 sec episode walks through slides 35–36 — people at the top, data and process in the middle, a changing AI executor at the bottom, and the loop in which a reviewed result becomes data again.',
        iframeTitle: 'YouTube video: AI changes; data and process remain — Park Sanghyeok’s 3-Minute Lab EP.02',
        figcaption: 'Park Sanghyeok’s 3-Minute Lab · EP.02 · 2 min 59 sec',
        aiVoiceNote: 'The narration is an AI clone (ElevenLabs) of Prof. Park’s own voice.',
        links: [{ href: '/en/blog/dino-engineering/', label: 'Watch together — EP.01 · DINO Engineering' }],
      },
      related: [{ href: '/en/blog/dino-engineering/', label: 'EP.01 · DINO Engineering' }],
      footnote: '※ Source: Park Sanghyeok, adapted from “The ability of the AI era, rethought while looking at Dots” (11 Oct 2026) · Barotech Synergy manufacturing Claude workshop slides 35–36 (31 Dec 2026). The narration is an AI clone (ElevenLabs) of Prof. Park’s own voice.',
    },
  },
  {
    slug: 'field-report-2026',
    id: 'post-field-report-2026',
    date: '2027-01-01',
    url: 'https://blog.naver.com/gisoopa/224539380312',
    ko: {
      title: '2026 Field Report: 진주 거점 25,788km, 15개 도시의 기록',
      navLabel: '2026 Field Report',
      tag: '2026 회고 · 현장 기록 · 이동 타임라인',
      lead: '2026년 한 해 동안 UnXLab 연구실은 진주(경상국립대학교)를 거점으로 국내외 현장을 오가며 연구·교육·산학 협력의 접점을 넓혀 왔습니다. 2026년 캘린더와 방문 기록을 지도 위에 이어 1년의 이동을 숫자와 그림으로 정리했습니다.',
      summary: [
        'UnXLab 연구실은 2026년 한 해 동안 진주(경상국립대학교)를 거점으로 국내외 현장을 오가며 연구·교육·산학 협력의 접점을 넓혀 왔습니다. 2026년 캘린더와 방문 기록을 기준으로 시각화한 1년간의 이동 요약입니다. 1월 네팔 카트만두에서 12월 부산·영암까지, 1월부터 12월까지 빈 달이 없었습니다.',
        '숫자로 묶으면 이렇습니다. 총 추정 이동 거리는 약 25,788km(진주 거점 왕복 대권거리 기준)입니다. 국내 이동은 13개 도시 · 26회 · 5,120km — 사천 4회, 통영·남해·부산·제주 3회, 대전·대구 2회, 서울·구미·익산·창원·산청·영암 1회입니다. 해외 이동은 2개 도시 · 3회 · 20,668km — 네팔 카트만두 2회, 중국 충칭 1회입니다. 합치면 15개 도시 · 29회이며, 가장 먼 노선은 진주 ↔ 네팔 카트만두 왕복 8,221km(편도 4,110km)입니다.',
        '가까운 남해·통영·사천·산청·창원에서 대전·대구·구미·익산·서울까지, 세 번 찾은 제주와 부산, 그리고 겨울과 여름 두 번의 카트만두와 11월의 충칭까지. 강의와 학술대회, 지역 현장과 기업·기관 방문에서 만난 질문과 사람들은 2027년 연구실의 키워드인 ‘수렴과 완주’로 모이고 있습니다.',
        '아래 피날레 지도에 1년의 동선을 모두 이었고, 28초 영상으로도 같은 흐름을 볼 수 있습니다. 전체 이야기는 네이버 블로그 본편 「2026년, 진주에서 출발해 25,788km를 달렸다」에 정리했습니다.',
      ],
      quote: '진주에서 출발한 15개 도시 29번의 왕복, 약 25,788km. 2027년은 뿌린 씨앗을 모아 완주하는 해입니다.',
      takeaways: [
        '총 추정 이동 거리 약 25,788km(진주 거점 왕복 대권거리 기준) — 국내 5,120km · 해외 20,668km.',
        '국내 13개 도시 26회(사천 4, 통영·남해·부산·제주 3, 대전·대구 2, 서울·구미·익산·창원·산청·영암 1) + 해외 2개 도시 3회(네팔 카트만두 2, 중국 충칭 1) = 15개 도시 29회.',
        '최장 노선은 진주 ↔ 네팔 카트만두 왕복 8,221km, 1월부터 12월까지 빈 달 없이 이어진 현장 기록 — 2027년 키워드는 ‘수렴과 완주’입니다.',
      ],
      slides: [
        {
          src: '/images/blog/field-report-2026/finale-map.png',
          width: 1080,
          height: 1350,
          alt: '2026 Field Report 피날레 지도 — 2026년 총 이동 거리 25,788km, 15개 도시·29회. 국내 5,120km · 해외 20,668km · 최장 진주↔카트만두 8,221km. 세계 지도에 진주에서 카트만두·충칭으로 이어진 노선과 남한 확대 지도(서울·대전·구미·대구·익산·산청·진주·창원·부산·영암·남해·통영·사천·제주, 국내 13개 도시 26회·5,120km), 방문 월 색상 범례. 자주 간 곳: 사천 4회 · 통영·남해·제주·부산 3회 · 대전·대구·카트만두 2회. 해외 2개 도시 3회 — 카트만두(네팔) 2회 · 충칭(중국) 1회. 하단 각주: 캘린더·방문 기록 기준 왕복 직선거리(대권거리) 추정치 · 실제 이동 경로와 다를 수 있음',
        },
      ],
      video: {
        videoId: 'QbIgZ9oLnXE',
        watchUrl: 'https://youtube.com/shorts/QbIgZ9oLnXE',
        embedUrl: 'https://www.youtube-nocookie.com/embed/QbIgZ9oLnXE',
        schemaEmbedUrl: 'https://www.youtube.com/embed/QbIgZ9oLnXE',
        thumbnailUrl: 'https://i.ytimg.com/vi/QbIgZ9oLnXE/hqdefault.jpg',
        uploadDate: '2027-01-01T15:14:10+09:00',
        duration: 'PT28S',
        title: '2026년 1년 동안 25,788km를 달렸습니다 | 진주→네팔·충칭·전국 15개 도시',
        kicker: '2026 Field Report 영상',
        runtime: '28초',
        heading: '28초로 보는 2026년의 이동 — 진주에서 15개 도시 25,788km',
        lead: '2026년 캘린더 기록을 바탕으로 1월부터 12월까지 이동 동선을 지도 위에 이은 짧은 영상입니다. 진주를 거점으로 국내 13개 도시 26회, 해외 2개 도시 3회 — 15개 도시 29회, 약 25,788km의 1년을 한눈에 봅니다.',
        iframeTitle: '2026년 1년 동안 25,788km를 달렸습니다 — 진주→네팔·충칭·전국 15개 도시 (YouTube Shorts)',
        figcaption: '2026년 이동 타임라인 · 28초',
      },
      footnote: '※ 캘린더·방문 기록 기준 왕복 직선거리(대권거리) 추정치 · 실제 이동 경로와 다를 수 있음',
    },
    en: {
      title: '2026 Field Report: 25,788 km from Jinju, a record of 15 cities',
      navLabel: '2026 Field Report',
      tag: '2026 in review · Field record · Travel timeline',
      lead: 'Over 2026 the UnXLab research lab travelled from its base in Jinju (Gyeongsang National University) to field sites at home and abroad. Drawn from the 2026 calendar and visit records, this is the year in movement — in numbers and in one map.',
      summary: [
        'Over 2026 the UnXLab research lab travelled from its base in Jinju (Gyeongsang National University) to field sites in Korea and abroad, widening the points where research, teaching and university–industry work meet. This is a summary of the year’s movement drawn from the 2026 calendar and visit records. From Kathmandu in January to Busan and Yeongam in December, there was no month without a journey.',
        'In numbers: an estimated 25,788 km travelled in total, counted as round-trip great-circle distance from Jinju. Domestic travel: 13 cities, 26 visits, 5,120 km — Sacheon 4; Tongyeong, Namhae, Busan and Jeju 3 each; Daejeon and Daegu 2 each; Seoul, Gumi, Iksan, Changwon, Sancheong and Yeongam 1 each. Overseas travel: 2 cities, 3 visits, 20,668 km — Kathmandu, Nepal twice and Chongqing, China once. Together, 15 cities and 29 visits; the longest single route was Jinju ↔ Kathmandu at 8,221 km round trip (4,110 km one way).',
        'From nearby Namhae, Tongyeong, Sacheon, Sancheong and Changwon to Daejeon, Daegu, Gumi, Iksan and Seoul, three visits each to Jeju and Busan, two trips to Kathmandu in winter and summer and Chongqing in November — the questions and people met in lectures, conferences and visits to local sites and institutions gather into the lab’s 2027 keyword: convergence and completion (수렴과 완주).',
        'The finale map below draws all of the year’s routes into one picture, and the 28-second video shows the same movement. The full essay is on the Naver blog, “2026년, 진주에서 출발해 25,788km를 달렸다”.',
      ],
      quote: 'Fifteen cities and twenty-nine round trips from Jinju, about 25,788 km — 2027 is the year to gather what was sown and finish the course.',
      takeaways: [
        'About 25,788 km travelled in total, counted as round-trip great-circle distance from Jinju — domestic 5,120 km, overseas 20,668 km.',
        'Domestic 13 cities, 26 visits (Sacheon 4; Tongyeong, Namhae, Busan and Jeju 3 each; Daejeon and Daegu 2 each; Seoul, Gumi, Iksan, Changwon, Sancheong and Yeongam 1 each) + overseas 2 cities, 3 visits (Kathmandu twice, Chongqing once) = 15 cities, 29 visits.',
        'The longest route was Jinju ↔ Kathmandu at 8,221 km round trip, and field work continued every month from January to December — the 2027 keyword is “convergence and completion”.',
      ],
      slides: [
        {
          src: '/images/blog/field-report-2026/finale-map.png',
          width: 1080,
          height: 1350,
          alt: '2026 Field Report finale map (Korean): total distance 25,788 km across 15 cities and 29 visits; domestic 5,120 km, overseas 20,668 km, longest Jinju ↔ Kathmandu 8,221 km. A world map joins Jinju to Kathmandu and Chongqing, with an enlarged map of South Korea (Seoul, Daejeon, Gumi, Daegu, Iksan, Sancheong, Jinju, Changwon, Busan, Yeongam, Namhae, Tongyeong, Sacheon, Jeju; domestic 13 cities, 26 visits, 5,120 km) and a colour legend for the month of each visit. Most visited: Sacheon 4; Tongyeong, Namhae, Jeju, Busan 3 each; Daejeon, Daegu, Kathmandu 2 each. Overseas: 2 cities, 3 visits — Kathmandu (Nepal) twice and Chongqing (China) once. Footnote: estimated round-trip great-circle distance from calendar and visit records; actual routes may differ.',
        },
      ],
      video: {
        videoId: 'QbIgZ9oLnXE',
        watchUrl: 'https://youtube.com/shorts/QbIgZ9oLnXE',
        embedUrl: 'https://www.youtube-nocookie.com/embed/QbIgZ9oLnXE',
        schemaEmbedUrl: 'https://www.youtube.com/embed/QbIgZ9oLnXE',
        thumbnailUrl: 'https://i.ytimg.com/vi/QbIgZ9oLnXE/hqdefault.jpg',
        uploadDate: '2027-01-01T15:14:10+09:00',
        duration: 'PT28S',
        title: '2026년 1년 동안 25,788km를 달렸습니다 | 진주→네팔·충칭·전국 15개 도시',
        kicker: '2026 Field Report video',
        runtime: '28 sec',
        heading: 'The year 2026 in 28 seconds — 25,788 km from Jinju to 15 cities',
        lead: 'A short video tracing the 2026 travel routes month by month on a map, built from calendar records: 13 domestic cities in 26 visits and 2 overseas cities in 3 visits — 15 cities, 29 visits and about 25,788 km from Jinju.',
        iframeTitle: 'YouTube Shorts: 2026년 1년 동안 25,788km를 달렸습니다 | 진주→네팔·충칭·전국 15개 도시',
        figcaption: '2026 travel timeline · 28 sec',
      },
      footnote: '※ Estimated round-trip great-circle distance from calendar and visit records; actual travel routes may differ.',
    },
  },
  {
    slug: 'opportunity-map-trio-2027',
    id: 'post-opportunity-map-trio-2027',
    date: '2026-12-26',
    url: 'https://blog.naver.com/gisoopa/224531815917',
    ko: {
      title: '2027 정부지원·R&D 공고 644건, 한눈에 보고 10초 만에 추리는 ‘기회지도 3종 세트’',
      navLabel: '2027 기회지도 3종 세트',
      tag: '스마트워킹 · 2027 정부지원사업 · 정부 R&D · 기회지도',
      lead: '연말마다 어김없이 날아오는 2027년 정부 R&D 통합공고와 중앙·지방 창업지원사업 통합공고. 3분도 안 돼 “그래서 지금 내 상황에서 받을 수 있는 게 뭐지?”라는 벽에 부딪히곤 했습니다. 그래서 연구실 홈페이지(unxlab.org)에 지형도를 보여 주는 1·2탄과 내 조건만 누르면 10초 만에 걸러 주는 3탄 — ‘2027 기회지도 3종 세트’를 만들어 공개해 두었습니다. 회원가입도, 로그인도, 비용도 없습니다.',
      summary: [
        '연말마다 어김없이 날아오는 희소식이 있습니다. 2027년 정부 R&D 통합공고, 중앙·지방 창업지원사업 통합공고 발표입니다. 기쁜 마음으로 PDF를 열어 보면 3분도 안 돼서 같은 벽을 만납니다. 수백 쪽짜리 표, 기관마다 제각각인 표현, 흩어진 접수 일정. 막상 중요한 질문은 단 하나인데 말이죠 — “그래서 지금 내 상황에서 받을 수 있는 게 뭐지?” 저 역시 매년 같은 질문 앞에서 시간을 쓰곤 했습니다. 그래서 아예 연구실 홈페이지(unxlab.org)에 ‘2027 기회지도 3종 세트’를 만들어 공개해 두었습니다. 지형도를 먼저 보여 주는 1·2탄, 그리고 내 조건만 누르면 10초 만에 걸러 주는 3탄입니다. 회원가입도, 로그인도, 비용도 없습니다.',
        '1탄은 2027 정부 R&D 기회지도입니다. 산업부와 중기부가 발표한 2027년 주요 R&D 통합공고 122건(산업부 88건 · 중기부 34건, 신규예산 1조 8,310억 원 규모)을 8가지 주제의 지도로 쪼개 담았습니다. 어느 부처가, 언제, 어떤 기술 분야에 예산을 푸는지 한 화면에서 보이고, 기업도 연구실도 내년 R&D 전략을 짜기 전에 5분만 훑어보면 큰 흐름이 잡힙니다.',
        '2탄은 2027 창업지원 기회지도입니다. 중기부 제2026-693호 「2027년도 중앙부처 및 지방정부 창업지원사업 통합공고」를 바탕으로 112개 기관, 총 4조 6,943억 원(신규 3조 7,544억 원) 규모의 사업을 8종 지도로 묶었습니다(중앙 110건 · 지방 412건, 통합 데이터 기준 522건). 예비창업패키지·초기창업패키지 같은 대표 사업은 물론, 각 지자체·창조경제혁신센터·테크노파크가 내놓은 지역 밀착형 사업까지 함께 보입니다. “우리 동네에서 챙길 만한 지원이 있나?” 싶을 때 가장 먼저 열어 보기 좋습니다.',
        '3탄은 2027 정부사업 10초 매칭기입니다. 솔직히 지도 두 장이 있어도 644건을 하나하나 넘겨 보는 건 여전히 고된 일입니다. 그래서 1탄(R&D 122건)과 2탄(창업지원 522건)을 한 통에 담아, 버튼 몇 번만 누르면 내 조건에 맞는 공고부터 TOP 5로 꺼내 주는 도구를 붙였습니다. AI가 그럴듯하게 지어내는 추천이 아니라 실제 공고 데이터에 규칙을 걸어 계산하는 방식이라 환각 걱정이 없습니다. 사용법은 네 번 누르면 끝입니다. ① 내 단계 — 예비창업자 · 초기 창업(3년 이내) · 도약·성장 · 재창업 · 대학·연구기관 ② 지원 성격 — 사업화 · 기술개발(R&D) · 공간·보육 · 글로벌 · 멘토링 · 융자·보증 ③ 지역·관심 분야 — 전국 · 수도권 · 충청·강원 · 호남·제주 · 영남 / AI · 제조·소재 · 바이오 등 ④ 공고 시기 — 당장(12~2월) · 상반기(3~6월) · 하반기(7~12월). 모든 항목은 중복 선택이 가능하고, 「내 조건으로 매칭 보기」를 누르면 예산·공고 임박도·지역 일치를 합산한 종합 점수 순으로 후보가 정리됩니다. 관심 있는 카드의 「기회지도에서 보기 →」를 누르면 1·2탄의 해당 공고 상세 카드가 펼쳐진 채로 바로 그 위치로 이동합니다.',
        '데이터만 얹어 둔 사이트는 막상 써 보면 어딘가 꼭 걸립니다. 그래서 직접 조건을 조합해 눌러 보며 불편한 곳을 하나씩 고쳤습니다. 초기 버전에서 ‘초격차’, ‘팁스’ 같은 핵심 사업이 업력 표기 때문에 ‘초기 창업’에서 빠지던 문제는 검수표 406건과 미분류 27건을 다시 대조해 386건을 수동 교정했고, 원문만으로 단정하기 어려운 6건은 억지로 끼워 넣지 않고 ‘전체’에서만 보이게 분명히 표시했습니다. 원자료에 2026년 2~11월로 적힌 지난 공고 6건은 ‘공고 예정’ 대신 「○월 공고 예정이었음 · 접수 여부 확인」으로 바꿨고, 2027년 1월 이후 달이 지나가도 같은 규칙으로 자동 전환됩니다. ‘초기 창업’을 골라도 배제 문구가 없는 중소기업 R&D 112건이 함께 나오게 연결했고(업력·매출 제한이 명확한 5건은 제외), 상시 모집 57건은 어느 시기를 골라도 같이 포함됩니다. 일정 미정·지난 공고·공고 없음 52건은 ‘전체’에서만 보인다고 미리 안내합니다. 1억 원 미만 사업 3건이 ‘0억 원’으로 뭉개지던 것은 ‘60만 원’·‘200만 원’·‘430만 원’처럼 실제 만 원 단위로 고쳤고, ‘TOP 279’ 같은 어색한 문구도 ‘279건 표시 중’으로 바꾸고 20건 제한 없이 끝까지 볼 수 있게 열었습니다.',
        '활용법은 간단합니다. 먼저 3탄(10초 매칭기)에서 내 조건을 눌러 후보를 5~20건으로 줄이고, 마음에 걸리는 카드의 「기회지도에서 보기 →」를 눌러 1·2탄 상세 원문을 확인한 뒤, 최종 신청 전에는 반드시 각 기관의 실제 세부 모집공고에서 접수일과 업력·매출 요건을 다시 확인하세요. 거창한 AI 담론보다 더 반가운 변화는 이런 거라고 생각합니다. 읽다 지쳐서 덮어 두던 수백 쪽짜리 공공 데이터가, 누구든 10초 만에 자기 일을 찾는 작은 도구로 바뀌는 일 말입니다. 직접 써 보시고 안 맞는 분류나 빠진 사업, 더 있으면 좋을 기능이 보이면 알려 주세요. 바로 고쳐 두겠습니다.',
      ],
      quote: '읽다 지쳐서 덮어 두던 수백 쪽짜리 공공 데이터가, 누구든 10초 만에 자기 일을 찾는 작은 도구로 바뀌는 일.',
      takeaways: [
        '1탄 정부 R&D 지도 122건(산업부 88·중기부 34, 신규예산 1조 8,310억) + 2탄 창업지원 지도 522건(총 4조 6,943억) + 3탄 10초 매칭기(644건 통합, 4단계 중복 선택 필터).',
        'LLM 환각 없는 규칙 기반 매칭 도구(무료·로그인 없음) — 단계 분류 386건 수동 교정 · 상시 모집 57건 · 소액 예산 만 원 단위 표시 · 지난 공고 6건 오표기 제거.',
        '10초 매칭기에서 후보를 5~20건으로 좁힌 뒤, 각 카드의 「기회지도에서 보기 →」로 상세 원문을 확인하고 최종 신청 전 기관 공고를 검증합니다.',
      ],
      slides: [
        {
          src: '/images/blog/opportunity-map-trio-2027/cardnews/card_01.png',
          width: 1080,
          height: 1080,
          alt: '카드뉴스 1/6 표지 — 2027 정부지원·R&D 644건, 10초 만에 추리는 기회지도 3종 세트. 지형도 2장으로 큰 물줄기부터, 매칭기 1개로 내 조건만 10초에. 2027 GRANT MAP · 3-IN-1 · 무료 · 로그인 없음 · 2026. 12. 26 · 박상혁 교수(경상국립대 / UnXLab). UnXLab · unxlab.org · blog.naver.com/gisoopa, 01 / 06',
        },
        {
          src: '/images/blog/opportunity-map-trio-2027/cardnews/card_02.png',
          width: 1080,
          height: 1080,
          alt: '카드뉴스 2/6 01 · THE WALL — 수백 쪽 통합공고 PDF, 3분도 안 돼서 같은 벽. 세 가지 벽: 01 수백 쪽짜리 표 · 02 기관마다 제각각인 표현 · 03 흩어진 접수 일정. “그래서 지금 내 상황에서 받을 수 있는 게 뭐지?” 매년 같은 질문 앞에서 시간을 쓰곤 했습니다. 1탄 · 지형도 정부 R&D 122건 → 2탄 · 지형도 창업지원 522건 → 3탄 · 매칭기 644건 통합 매칭. 그래서 연구실 홈페이지에 만들어 두었습니다 — 무료 · 로그인 없음',
        },
        {
          src: '/images/blog/opportunity-map-trio-2027/cardnews/card_03.png',
          width: 1080,
          height: 1080,
          alt: '카드뉴스 3/6 02 · 1탄 · R&D MAP — 2027 정부 R&D 기회지도 122건 · 큰 물줄기부터 보기. 산업통상부 · 중소벤처기업부 — 2027년 주요 R&D 통합공고: 산업통상부 88건 · 중소벤처기업부 34건 · 신규예산 1조 8,310억 원. 8종 지도 — 8가지 주제의 지도로 쪼개 담았습니다. 어느 부처가, 언제, 어떤 기술 분야에 예산을 푸는지 한 화면에 보입니다. 기업도 연구실도, 내년 R&D 전략을 짜기 전에 5분만 훑으면 큰 흐름이 잡힙니다. 1탄 바로 보기 · unxlab.org/ko/rnd-map-2027/',
        },
        {
          src: '/images/blog/opportunity-map-trio-2027/cardnews/card_04.png',
          width: 1080,
          height: 1080,
          alt: '카드뉴스 4/6 03 · 2탄 · STARTUP MAP — 2027 창업지원 기회지도 522건 · 중앙·지방 한눈에. 중기부 제2026-693호 · 2027년도 중앙부처 및 지방정부 창업지원사업 통합공고: 112개 기관 · 4조 6,943억 원(총 사업 규모 · 신규 3조 7,544억 원) · 중앙 110건 / 지방 412건. 8종 지도 — 112개 기관의 사업을 8종 지도로 묶었습니다. 예비창업패키지·초기창업패키지 같은 대표 사업은 물론, 지자체·창조경제혁신센터·테크노파크의 지역 밀착형 사업까지 함께 보입니다. 2탄 바로 보기 · unxlab.org/ko/startup-map-2027/',
        },
        {
          src: '/images/blog/opportunity-map-trio-2027/cardnews/card_05.png',
          width: 1080,
          height: 1080,
          alt: '카드뉴스 5/6 04 · 3탄 · 10-SECOND MATCH — 2027 정부사업 10초 매칭기, 644건 통합 · 누르면 TOP 5. 1탄 R&D 122건 + 2탄 창업지원 522건을 한 통에 담았습니다. 4단계 필터: ① 내 단계(예비창업자 · 초기 창업 3년 이내 · 도약·성장 · 재창업 · 대학·연구기관) ② 지원 성격(사업화 · 기술개발 R&D · 공간·보육 · 글로벌 · 멘토링 · 융자·보증) ③ 지역·관심 분야(전국 · 수도권 · 충청·강원 · 호남·제주 · 영남 / AI · 제조·소재 · 바이오 등) ④ 공고 시기(당장 12~2월 · 상반기 3~6월 · 하반기 7~12월). 무료 · 로그인 없음 · 모두 중복 선택 OK · 규칙 계산 — 환각 없음. 3탄 바로 써 보기 · unxlab.org/ko/match-2027/',
        },
        {
          src: '/images/blog/opportunity-map-trio-2027/cardnews/card_06.png',
          width: 1080,
          height: 1080,
          alt: '카드뉴스 6/6 05 · START HERE — 지형도는 1·2탄, 선택은 3탄으로. 1탄 2027 정부 R&D 기회지도 122건(산업부 88 · 중기부 34 · 8종 지도 · unxlab.org/ko/rnd-map-2027/) · 2탄 2027 창업지원 기회지도 522건(중앙 110 · 지방 412 · 8종 지도 · unxlab.org/ko/startup-map-2027/) · 3탄 2027 정부사업 10초 매칭기 644건 통합(조건 4번 → TOP 5 · 무료·로그인 없음 · unxlab.org/ko/match-2027/). 지금 바로 열어 보기 — unxlab.org · 원문 블로그 blog.naver.com/gisoopa/224531815917. “읽다 지쳐서 덮어 두던 수백 쪽짜리 공공 데이터가, 누구든 10초 만에 자기 일을 찾는 작은 도구로 바뀌는 일.”',
        },
      ],
      related: [
        { href: '/ko/match-2027/', label: '3탄 10초 매칭기' },
        { href: '/ko/rnd-map-2027/', label: '1탄 정부 R&D 기회지도' },
        { href: '/ko/startup-map-2027/', label: '2탄 창업지원 기회지도' },
      ],
    },
    en: {
      title: '2027 Korea Startup & R&D Grant Map Trio (644 Programs, 10-Second Matcher)',
      navLabel: '2027 opportunity map trio',
      tag: 'Smart working · 2027 government programs · opportunity maps · 10-second matcher',
      lead: 'Every year-end brings the 2027 government R&D notice and the central and local startup-support notice — and within three minutes of opening the PDFs you hit the same wall: “So what can I actually apply for right now?” So I built the 2027 Opportunity Map Trio on the lab website (unxlab.org): two maps (Parts 1 and 2) that show the terrain, and Part 3, a ten-second matcher that filters it to your own conditions. No sign-up, no login, no cost.',
      summary: [
        'Every year-end brings the same good news: the 2027 government R&D integrated notice and the central and local startup-support integrated notice. You open the PDFs cheerfully, and within three minutes meet the same wall — tables hundreds of pages long, wording that differs from agency to agency, and schedules scattered everywhere. The one important question stays simple: “So what can I actually apply for right now?” I spent time in front of that question every year. So I put the “2027 Opportunity Map Trio” on my lab website (unxlab.org). Parts 1 and 2 show the terrain first; Part 3 filters it in ten seconds from your own conditions. No sign-up, no login, no cost.',
        'Part 1 is the 2027 Government R&D Opportunity Map. The 122 projects in the 2027 R&D integrated notices from the Ministry of Trade, Industry and Energy (88) and the Ministry of SMEs and Startups (34) — about 1.831 trillion won in new budget — are split into eight thematic maps. It shows at a glance which ministry is releasing budget, when, and in which technology field; companies and labs get the big picture from a five-minute pass before planning next year’s R&D strategy.',
        'Part 2 is the 2027 Startup Support Opportunity Map. Based on Ministry of SMEs and Startups Notice 2026-693, the 2027 integrated notice of central and local startup-support programs, it groups programs from 112 organizations worth 4.6943 trillion won in total (3.7544 trillion won newly opened) into eight maps — 110 central and 412 local, 522 programs in the combined data. Alongside flagship programs such as the Preliminary and Early Startup Packages, you see region-specific programs from local governments, Creative Economy Innovation Centers and Techno Parks. It is the first place to look when you ask what your own area offers.',
        'Part 3 is the 2027 Government Program 10-Second Matcher. Honestly, even with two maps, scrolling through 644 programs one by one is hard work. So I put Part 1 (122 R&D) and Part 2 (522 startup-support) in one basket and added a tool that pulls the best-matching programs as a TOP 5 after a few clicks. It is not an AI making up plausible recommendations; rules are applied to the actual notice data, so there is no hallucination to worry about. It takes four taps: ① your stage — pre-founder · early startup (within 3 years) · growth and scale-up · re-founders · universities and research institutes; ② support type — commercialization · technology development (R&D) · space and incubation · global · mentoring · loans and guarantees; ③ region and field — nationwide · capital area · Chungcheong and Gangwon · Honam and Jeju · Yeongnam, and AI · manufacturing and materials · bio, etc.; ④ timing — now (Dec–Feb) · first half (Mar–Jun) · second half (Jul–Dec). Every item allows multiple choices. Press “Match with my conditions” and candidates are ranked by a combined score of budget, deadline proximity and regional match. The “View on the opportunity map →” button on a card opens Parts 1 and 2 at that program’s detail card.',
        'A site with data merely uploaded always snags somewhere when you actually use it. So I clicked through combinations myself and fixed what bothered me. In the first version, core programs such as Super-Gap and TIPS fell out of “early startup” because of their age wording; I re-checked 406 rows of the review sheet and 27 unclassified ones, and corrected 386 classifications by hand. For the 6 that cannot be settled from the notice text alone, I did not force them in and marked them clearly to appear only under “All”. Six notices dated Feb–Nov 2026 — dates already past — no longer say “call for proposals”; they read “was scheduled for ○ month · check whether applications are open”, and the same rule switches automatically for months after January 2027. For “early startup” I linked 112 SME R&D programs that carry no exclusion clause (5 with explicit age or revenue limits are left out), and 57 programs with rolling recruitment appear whatever timing you choose. The 52 programs with undecided schedules, past calls or no notice are flagged to appear only under “All”. Three programs under 100 million won that were rounded to “0 hundred million won” now show real amounts in units of ten thousand won — 600,000 won, 2 million won, 4.3 million won. Awkward labels such as “TOP 279” became “279 shown”, and the 20-item limit was removed so you can see everything.',
        'How to use it: first narrow candidates to 5–20 in Part 3 (the 10-second matcher), press “View on the opportunity map →” on a card to check the detail in Parts 1 and 2, and before applying, always re-check application dates and eligibility rules in each agency’s actual notice. The welcome change, more than any grand AI argument, is this: hundreds of pages of public data that you used to give up on after getting tired now become a small tool where anyone finds their own business in ten seconds. Try it; if a classification is off, a program is missing, or a feature would help, let me know and I will fix it.',
      ],
      quote: 'Hundreds of pages of public data you used to give up on after getting tired, turned into a small tool where anyone finds their own business in ten seconds.',
      takeaways: [
        'Part 1 Government R&D map: 122 programs (Ministry of Trade, Industry and Energy 88 · Ministry of SMEs and Startups 34; 1.831 trillion won in new budget) + Part 2 startup-support map: 522 programs (4.6943 trillion won in total) + Part 3 the 10-second matcher (644 programs combined, four multi-select filter steps).',
        'A rule-based matcher with no LLM hallucination (free, no login) — 386 stage classifications corrected by hand, 57 programs with rolling recruitment, small budgets shown in units of ten thousand won, and 6 past notices corrected from “upcoming”.',
        'Narrow candidates to 5–20 in the 10-second matcher, use “View on the opportunity map →” on each card to check the detail, and verify the agency’s own notice before the final application.',
      ],
      slides: [
        {
          src: '/images/blog/opportunity-map-trio-2027/cardnews/card_01.png',
          width: 1080,
          height: 1080,
          alt: 'Card news 1/6, Korean — cover: 2027 government support and R&D notices, 644 programs filtered in ten seconds with the Opportunity Map Trio. Two terrain maps from the big picture, one matcher that takes your own conditions in ten seconds. 2027 GRANT MAP · 3-IN-1 · free · no login · 26 December 2026, Prof. Sanghyeok Park (GNU / UnXLab). Footer: UnXLab · unxlab.org · blog.naver.com/gisoopa, 01 / 06',
        },
        {
          src: '/images/blog/opportunity-map-trio-2027/cardnews/card_02.png',
          width: 1080,
          height: 1080,
          alt: 'Card news 2/6, Korean — 01 THE WALL: hundreds of pages of integrated-notice PDFs, the same wall within three minutes. Three walls: 01 hundreds of pages of tables · 02 wording that differs by agency · 03 scattered application schedules. “So what can I actually apply for in my situation right now?” Every year I spent time in front of the same question. Part 1 · terrain map, Government R&D 122 programs → Part 2 · terrain map, startup support 522 programs → Part 3 · matcher, 644 programs combined. So I built it on the lab website — free · no login',
        },
        {
          src: '/images/blog/opportunity-map-trio-2027/cardnews/card_03.png',
          width: 1080,
          height: 1080,
          alt: 'Card news 3/6, Korean — 02 Part 1 · R&D MAP: the 2027 Government R&D Opportunity Map, 122 programs, see the big picture first. Ministry of Trade, Industry and Energy · Ministry of SMEs and Startups, 2027 major R&D integrated notice: industry ministry 88 programs · SMEs ministry 34 programs · 1.831 trillion won in new budget. Eight maps split into eight themes; at a glance which ministry releases budget, when and in which technology field. Companies and labs get the big picture from a five-minute pass before planning next year’s R&D strategy. View Part 1 · unxlab.org/ko/rnd-map-2027/',
        },
        {
          src: '/images/blog/opportunity-map-trio-2027/cardnews/card_04.png',
          width: 1080,
          height: 1080,
          alt: 'Card news 4/6, Korean — 03 Part 2 · STARTUP MAP: the 2027 Startup Support Opportunity Map, 522 programs, central and local at a glance. Ministry of SMEs and Startups Notice 2026-693, 2027 central and local government startup-support integrated notice: 112 organizations · 4.6943 trillion won total (3.7544 trillion won newly opened) · central 110 / local 412. Eight maps bundle the programs of 112 organizations into eight themes — flagship programs such as the Preliminary and Early Startup Packages plus region-specific programs from local governments, Creative Economy Innovation Centers and Techno Parks. View Part 2 · unxlab.org/ko/startup-map-2027/',
        },
        {
          src: '/images/blog/opportunity-map-trio-2027/cardnews/card_05.png',
          width: 1080,
          height: 1080,
          alt: 'Card news 5/6, Korean — 04 Part 3 · 10-SECOND MATCH: the 2027 Government Program 10-Second Matcher, 644 programs combined, press and get a TOP 5. Part 1 R&D 122 and Part 2 startup support 522 in one basket. Four filter steps: 1 my stage (pre-founder · early startup within 3 years · growth and scale-up · re-founders · universities and research institutes) 2 support type (commercialization · technology development R&D · space and incubation · global · mentoring · loans and guarantees) 3 region and field (nationwide · capital area · Chungcheong and Gangwon · Honam and Jeju · Yeongnam / AI · manufacturing and materials · bio, etc.) 4 timing (now Dec–Feb · first half Mar–Jun · second half Jul–Dec). Free · no login · all multi-select OK · rule-based — no hallucination. Try Part 3 · unxlab.org/ko/match-2027/',
        },
        {
          src: '/images/blog/opportunity-map-trio-2027/cardnews/card_06.png',
          width: 1080,
          height: 1080,
          alt: 'Card news 6/6, Korean — 05 START HERE: the terrain is Parts 1 and 2, the choice is Part 3. Part 1 the 2027 Government R&D Opportunity Map, 122 programs (industry ministry 88 · SMEs ministry 34 · eight maps · unxlab.org/ko/rnd-map-2027/) · Part 2 the 2027 Startup Support Opportunity Map, 522 programs (central 110 · local 412 · eight maps · unxlab.org/ko/startup-map-2027/) · Part 3 the 2027 Government Program 10-Second Matcher, 644 programs combined (four conditions → TOP 5 · free and no login · unxlab.org/ko/match-2027/). Open it now — unxlab.org · original blog blog.naver.com/gisoopa/224531815917. “Hundreds of pages of public data you used to give up on after getting tired, turned into a small tool where anyone finds their own business in ten seconds.”',
        },
      ],
      related: [
        { href: '/ko/match-2027/', label: 'Part 3 · 10-second matcher (Korean)' },
        { href: '/ko/rnd-map-2027/', label: 'Part 1 · Government R&D map (Korean)' },
        { href: '/ko/startup-map-2027/', label: 'Part 2 · Startup support map (Korean)' },
      ],
    },
  },
  {
    slug: 'llm-wiki-3-layers',
    id: 'post-llm-wiki-3-layers',
    date: '2026-12-26',
    url: 'https://blog.naver.com/gisoopa/224531131069',
    ko: {
      title: 'AI 지식체계를 세 층으로 나눈 이유 — 금고 · 창고 · 책상, 그리고 3개의 스킬',
      navLabel: 'LLM Wiki 3층 지식체계',
      tag: '스마트워킹 · LLM Wiki · 옵시디언 · AI 에이전트',
      lead: '원문을 통째로 넣으면 정보과부하가 오고, 예쁘게 요약해 넣으면 나중에 쓸 정보가 비어 버립니다. “다 넣을까, 다 줄일까” 싸움을 멈추고 금고(L1)·창고(L2)·책상(L3) 세 층으로 나눈 이유, 그리고 그 책상 위를 굴리는 3개의 스킬 paper-digest · paper-link · paper-learn입니다.',
      summary: [
        'AI에게 내 자료를 맡길 때 누구나 한 번쯤 겪는 딜레마가 있습니다. 책 한 권을 통째로 던져 주면 씩씩하게 읽긴 하는데 어느새 정보과부하가 옵니다. 느려지고, 예전에 쓴 메모와 저자 주장이 뒤섞이고, 같은 얘기가 두 번 세 번 튀어나옵니다. 그럼 깔끔하게 요약해서 넣어 두면? 이번엔 반대쪽에서 문제가 터집니다. 몇 달 뒤 전혀 다른 질문이 생겼을 때 막상 쓸 정보가 텅 비어 버리는 것입니다. 실제로 제가 쓴 책 『로컬은 완성되지 않는다』로 테스트해 봤더니 딱 이 일이 벌어졌습니다. 키워드 ‘스마트 기버’를 찾았는데 예쁘게 줄여 둔 대표 요약 노트에는 0번, 그런데 전문 파일 안에는 무려 12개 행이나 들어 있었습니다. 요약이 성의 없어서가 아닙니다. 어제의 요약은 내일의 질문을 절대 다 맞힐 수 없기 때문입니다.',
        '그래서 내가 찾은 답은 단순합니다. “다 넣을까, 다 줄일까” 싸움을 멈추고 층을 나누는 것 — 금고(L1), 창고(L2), 책상(L3)입니다. L1 원본(금고)은 PDF·원고·웹 게시물·영상·음성·사진으로, “진짜 맞아?” 확인할 때 여는 증거라 읽기 전용으로 두고 판본만 챙깁니다. L2 전문 MD(창고)는 원문 전체를 표·그림·쪽 번호까지 순서대로 옮겨 둔 파일로, 요약·해석·분류를 절대 섞지 않는 안전망입니다. L3 지식 노트(책상)는 매일 열고 밑줄 긋고 연결하는 작업 공간으로, 저자의 주장(①~⑨), AI의 [해석](⑩), ⑪ 나의 의견, ⑫ 연관 연결을 한눈에 갈라 둡니다. 원칙은 한 줄입니다. 책 한 권, 논문 한 편 = L2 전문 1개 + L3 지식 노트 1개. 평소에는 가벼운 책상(L3)만 보고, 단서가 빠지면 창고(L2)를 잠깐 열고, 인용이나 숫자를 확정할 때만 금고(L1)에서 도장을 찍습니다. 같은 주장을 책과 블로그에 함께 쓴 사례(56자 이상 똑같은 문장이 나온 블로그 8편·17쌍, 내용 후보 44편)도 하나하나 중복 집계하지 않고, 겹치는 사례는 한 번만 세되 책에서 새로 보탠 조건만 따로 살려 둡니다.',
        '솔직히 처음엔 “똑똑한 검색기 하나 잘 만들면 끝 아냐?” 하고 생각했습니다. 그래서 논문 노트 194편, 책 8권, 블로그 120편 — 모두 322개 출처(33,583단위)를 색인하는 knowledge-search 실험을 꽤 진지하게 달렸습니다. 결과는 마지막 블라인드 10문항 비교에서 최종 후보가 43/100점(이전 v0.8·v0.9는 각 32점)이었습니다. 점수만 보면 올랐지만, 미리 못 박아 둔 합격선(7승 이상)에는 못 미쳤습니다(v0.9 대비 4승 5무 1패). 그래서 미련 없이 접었습니다. 후보판은 재현용으로만 모셔 두고 운영에 깔지 않았습니다. 대신 아주 비싼 깨달음 하나를 건졌습니다. 자료의 층위가 뒤엉켜 있으면 검색 엔진을 아무리 똑똑하게 고쳐도 엉킨 근거 위에서 춤출 뿐이라는 것입니다. 방향을 180도 틀어, 검색기를 더 만지는 대신 세 층 위에서 일하는 3개의 핵심 스킬을 똑 부러지게 나누는 데 집중했습니다. 원본(L1)을 전문 MD(L2)로 옮기는 변환은 source-to-md가 맡습니다.',
        '첫째, paper-digest — L2 전문을 읽고 L3 노트의 ①~⑩ 칸을 채우는 꼼꼼한 정리 담당입니다. ⑪ 나의 의견은 무조건 비워 두고 ⑫ 연결도 손대지 않아, 남의 생각과 내 생각, 연결 지도가 한꺼번에 섞이는 걸 원천 차단합니다. 성격이 다른 논문 4편(개념이론·양적·질적·리뷰, 71쪽·표 9개·그림 11개)으로 검증했더니 Nonaka(1994)의 §2.2 표기 오류, Morales-Garcia(2024)의 방법 절(비가중최소제곱·promax)과 결과 절(최대우도·varimax) 불일치, Bender-Salazar(2023)의 관찰 8팀과 면담 6명의 범위 차이, Calispa Aguilar(2021) 예전 노트의 “편수 불일치” 비판 오류까지 잡아냈습니다. 오류를 심어 본 시험에서는 탐지율이 0/12 → 11/12로 뛰었고, 번역 체크 규칙을 하나 더하자 12/12 만점을 통과했습니다. 둘째, paper-link — 오직 ⑫ 연관 자료와 개념 허브만 맡는 연결 담당입니다. 지금 볼트에 엮인 것만 연결 320건, 개념 96개, 블로그 261건. 철칙은 하나, 새 노트를 만들다가 기존에 연결돼 있던 근거 문장을 날리지 않는 것입니다. 기존 인용 문구 15건을 대조해 보니 통째로 덮어쓴 v2.0은 2건만 살아남았지만, 규칙을 손본 v2.1은 11건, 필요한 절만 고치는 부분 보완은 15건 전원이 생존했습니다.',
        '셋째, paper-learn — L3 노트에서 출발해 한 번에 한 질문씩 던지며 제대로 이해했는지 짚어 주는 학습 동반자입니다. 가장 마음에 드는 규칙은 “학습 대화 전체를 ⑪에 복붙 금지”. AI와 나눈 긴 수다를 그대로 붙여 넣으면 노트가 금세 다시 정보과부하 덩어리가 되기 때문입니다. 이 자료 하나에 대한 내 판단은 내가 OK한 문장만 날짜와 함께 ⑪ 나의 의견에, 여러 자료를 엮어 나온 독자적 주장은 별도 L3 영구 노트로, 공부하며 나눈 대화록은 학습 기록으로 따로 보관합니다(학술 근거 수에는 셈하지 않습니다). AI가 아무리 똑똑해져도 정보과부하와 빈약한 요약 사이의 줄타기는 결국 구조로 풀어야 합니다. 금고(L1)는 잃지 않게 잠그고, 창고(L2)는 건드리지 않게 쌓아 두고, 책상(L3)은 가볍게 비워 둡니다. 그 위에서 paper-digest가 근거를 세우고, paper-link가 맥락을 잇고, paper-learn이 내 머리를 두드려 주면, 남는 건 딱 하나 — 비어 있는 ⑪ 나의 의견 칸입니다. 도구는 내일 또 바뀌겠지만, 내가 직접 채워 넣은 그 빈칸과 세 층의 기억 구조는 오래오래 남을 것입니다.',
      ],
      quote: '자료의 층위가 뒤엉켜 있으면, 검색 엔진을 아무리 똑똑하게 고쳐도 엉킨 근거 위에서 춤출 뿐이다.',
      takeaways: [
        '원문을 통째로 넣으면 정보과부하, 예쁘게 요약하면 빈약한 요약 — 『로컬은 완성되지 않는다』 키워드 ‘스마트 기버’는 대표 요약 노트에서 0회, 전문 파일에는 12행이었습니다.',
        '정답은 “다 넣을까, 다 줄일까” 싸움을 멈추고 세 층으로 나누는 것 — 금고(L1 원본)·창고(L2 전문 MD)·책상(L3 지식 노트), 원칙은 책 한 권·논문 한 편 = L2 전문 1개 + L3 지식 노트 1개입니다.',
        '책상 위를 굴리는 세 스킬 — paper-digest(오류 주입 탐지 0/12 → 12/12), paper-link(기존 인용 근거 15건 전원 보존 15/15), paper-learn(학습 대화는 ⑪에 복붙 금지, 내가 OK한 문장만 날짜와 함께 ⑪로)이 한 칸씩 맡습니다.',
      ],
      slides: [
        {
          src: '/images/blog/llm-wiki-3-layers/card_01.png',
          width: 1080,
          height: 1080,
          alt: '카드뉴스 1/6 표지 — AI 지식체계를 세 층으로 나눈 이유, 금고 · 창고 · 책상 그리고 3개의 스킬. KNOWLEDGE SYSTEM · LLM WIKI, 2026.12.26 박상혁 교수(경상국립대 / UnXLab)',
        },
        {
          src: '/images/blog/llm-wiki-3-layers/card_02.png',
          width: 1080,
          height: 1080,
          alt: '카드뉴스 2/6 01 THE TENSION — 다 넣으면 터지고, 다 줄이면 빠진다. 정보과부하(원문을 통째로 넣으면: 느려지고 응답이 길어진다·내 메모와 저자 주장이 뒤섞인다·같은 얘기가 두 번 세 번 튀어나온다) vs 빈약한 요약(예쁘게 요약해 넣으면: 몇 달 뒤 전혀 다른 질문 앞에서·막상 쓸 정보가 텅 비어 버린다·빠진 단서는 다시 찾을 수 없다). 실증 · 『로컬은 완성되지 않는다』 키워드 ‘스마트 기버’ 검색 — 대표 요약 노트에서 찾은 횟수 0회 vs 전문 파일 안에 있던 행 수 12행. “요약이 성의 없어서가 아니다. 어제의 요약은 내일의 질문을 절대 다 맞힐 수 없다.” ‘다 넣을까, 다 줄일까’ 싸움을 멈추고 — 층을 나누는 것',
        },
        {
          src: '/images/blog/llm-wiki-3-layers/card_03.png',
          width: 1080,
          height: 1080,
          alt: '카드뉴스 3/6 02 3-LAYER WIKI — 금고 · 창고 · 책상, 세 층이면 숨통이 튼다. L1 금고(원본 보관소, 읽기 전용 — PDF·원고·영상·음성·사진, “진짜 맞아?” 확인할 때 여는 증거, 판본만 챙긴다), L2 창고(원문 전문 MD, 안전망 — 원문 전체를 표·그림·쪽 번호까지 순서대로 옮긴 파일, 요약·해석·분류는 절대 섞지 않는다), L3 책상(지식 노트, 매일 열기 — ①~⑨ 저자 주장·⑩ AI [해석]·⑪ 나의 의견·⑫ 연관 연결을 한눈에 갈라 두는 작업 공간). 원칙: 책 한 권, 논문 한 편 = L2 전문 1개 + L3 지식 노트 1개. 평소엔 책상(L3)만 → 단서가 빠지면 창고(L2) → 인용·숫자 확정 때만 금고(L1)',
        },
        {
          src: '/images/blog/llm-wiki-3-layers/card_04.png',
          width: 1080,
          height: 1080,
          alt: '카드뉴스 4/6 03 THREE SKILLS — 책상 위를 굴리는 3명의 전문가. 변환은 source-to-md, 요약·연결·학습은 성격 다른 스킬 세 개에게 딱 나눠 맡긴다. ① 정리 담당 paper-digest(L2 → L3, L3 노트의 ①~⑩ 칸을 채운다·⑪ 나의 의견·⑫ 연결은 손대지 않는다, 오류 주입 탐지율 0/12 → 11/12 → 12/12, 논문 4편·71쪽·표 9·그림 11 검증) ② 연결 담당 paper-link(L3 ↔ L3, ⑫ 연관 자료·개념 허브만 맡는다·연결 320건·개념 96개·블로그 261건, 기존 인용 근거 15건 보존 2 → 11 → 15/15, 같은 조사 재탕은 두 번 세지 않는다) ③ 학습 담당 paper-learn(L3 → 내 생각, 한 번에 한 질문씩 이해를 점검·“학습 대화 전체를 ⑪에 복붙 금지”, 내 판단 → ⑪ 나의 의견·여러 자료 종합 → L3 영구 노트·대화록은 별도 학습 기록, ⑪에는 내가 OK한 문장만 날짜와 함께). 남의 생각(①~⑩)·내 생각(⑪)·연결 지도(⑫), 섞이는 걸 원천 차단',
        },
        {
          src: '/images/blog/llm-wiki-3-layers/card_05.png',
          width: 1080,
          height: 1080,
          alt: '카드뉴스 5/6 04 WHY IT WORKS — 검색기부터 키웠다가 미련 없이 접었다. 논문 노트 194편·책 8권·블로그 120편 — 322개 출처(33,583단위)를 색인한 knowledge-search 실험(블라인드 10문항 비교·합격선 7승 이상): 322개 색인한 출처(33,583단위), 43/100 최종 후보 점수(v0.8·v0.9 각 32점), 7승 미달(v0.9 대비 4승 5무 1패 → 미련 없이 종료). “자료의 층위가 뒤엉켜 있으면, 검색 엔진을 아무리 똑똑하게 고쳐도 엉킨 근거 위에서 춤출 뿐이다.” 사람이 생각하고, AI가 정리하는 — 경계 3원칙: ① ⑪ 나의 의견·⑫ 연결은 비워 둔다 — AI는 ①~⑩ 정리까지만(paper-digest) ② 기존 근거 문장은 날리지 않는다 — 덮어쓰기 대신 필요한 절만 부분 보완(paper-link) ③ 학습 대화는 ⑪에 복붙 금지 — 내가 OK한 문장만 날짜와 함께 ⑪로(paper-learn)',
        },
        {
          src: '/images/blog/llm-wiki-3-layers/card_06.png',
          width: 1080,
          height: 1080,
          alt: '카드뉴스 6/6 05 CONCLUSION — “도구는 내일 또 바뀌겠지만, 내가 직접 채워 넣은 그 빈칸과 세 층의 기억 구조는 오래오래 남을 것이다.” 결국 핵심은 비어 있는 ⑪ 나의 의견 칸. 금고(L1)는 잃지 않게 잠그고, 창고(L2)는 건드리지 않게 쌓아 두고, 책상(L3)은 가볍게 비워 둔다. 전문 읽기 blog.naver.com/gisoopa/224531131069',
        },
      ],
    },
    en: {
      title: 'Why I Split My AI Knowledge System into Three Layers — Vault, Warehouse, Desk, and Three Skills',
      navLabel: 'LLM Wiki · three layers',
      tag: 'Smart working · LLM Wiki · Obsidian · AI agents',
      lead: 'Give an AI the whole book and information overload sets in; tidy it into a neat summary and, months later, the information you need has gone missing. How I stopped fighting “dump it all or cut it all” and split the system into three layers — Vault (L1), Warehouse (L2) and Desk (L3) — with three skills working on top: paper-digest, paper-link and paper-learn.',
      summary: [
        'Everyone who hands their material to an AI meets the same dilemma. Give it a whole book and it reads away cheerfully, but before long information overload arrives: it slows down, mixes my old notes with the author’s claims, and the same story pops out two or three times. Tidy it into a neat summary instead and the opposite problem strikes: months later, with a completely different question at hand, the information you need turns out to be empty. I tested this on my own book, “로컬은 완성되지 않는다 (The Local Is Never Finished)”: the keyword “스마트 기버 (smart giver)” appeared 0 times in the tidy representative summary note, yet the full-text file held 12 rows on it. Not because the summary was lazy — yesterday’s summary can never answer all of tomorrow’s questions.',
        'So the answer is simple: stop fighting “dump it all or cut it all” and split into layers — Vault (L1), Warehouse (L2), Desk (L3). L1, the original (vault), is PDFs, manuscripts, web posts, video, audio and photos: evidence you open to ask “is this really right?”, kept read-only with editions tracked. L2, the full-text Markdown (warehouse), carries the whole original in order down to tables, figures and page numbers; it never mixes in summary, interpretation or classification, and is the safety net for recovering a clue a summary missed. L3, the knowledge note (desk), is the daily workspace where the author’s claims (①–⑨), the AI’s [interpretation] (⑩), ⑪ my opinion and ⑫ related links are kept apart at a glance. One rule: one book or one paper = one L2 full text + one L3 knowledge note. Usually I read only the light Desk (L3); if a clue is missing I open the Warehouse (L2); only to seal a citation or a number do I stamp the Vault (L1). Duplicates got cleaned up too: cases where the same claim appeared in both a book and a blog (8 blog posts, 17 pairs with identical sentences of 56+ characters, 44 content candidates) are counted once, while the conditions the book newly added are kept separately.',
        'Honestly, at first I thought a smart search engine would be the answer. I ran a knowledge-search experiment indexing 322 sources (33,583 units) — 194 paper notes, 8 books, 120 blog posts. On the final blind comparison of ten questions the best candidate scored 43/100 (v0.8 and v0.9 each scored 32) — up on the score, but short of the pass mark I had fixed in advance (7 wins or more); against v0.9 it was 4 wins, 5 draws, 1 loss. So I dropped it without regret, keeping the candidate for reproduction only. What I took from it was expensive: when the layers of material are tangled, a smarter search engine only dances on tangled evidence. I turned 180 degrees — instead of more search, I split three core skills working on top of the three layers. Converting L1 originals into L2 full text is the job of source-to-md.',
        'First, paper-digest — the meticulous organizer that reads the L2 text and fills fields ①–⑩ of the L3 note. It always leaves ⑪ my opinion empty and does not touch ⑫ links, so someone else’s thinking, my own thinking and the link map never mix. Tested on four papers of different kinds (conceptual, quantitative, qualitative, review — 71 pages, 9 tables, 11 figures) it caught a §2.2/§2.3 section-reference error in Nonaka (1994), a mismatch between method (p.3, unweighted least squares, promax) and results (p.4, maximum likelihood, varimax) in Morales-Garcia (2024), the difference between 8 teams observed and 6 people interviewed in Bender-Salazar (2023), and corrected a “count mismatch” criticism wrongly attached to a previous note on Calispa Aguilar (2021). In a test with errors planted on purpose the detection rate rose from 0/12 to 11/12, and with one more translation-check rule it passed at 12/12. Second, paper-link — it handles only ⑫ related material and the concept hub: 320 links, 96 concepts and 261 blog posts are tied into the vault today. Its iron rule: never lose an evidence sentence that was already linked. Across 15 existing quoted passages, the wholesale-overwrite v2.0 kept only 2, v2.1 kept 11, and the partial amendment kept all 15.',
        'Third, paper-learn — it starts from the L3 note and asks one question at a time to check whether I really understood; only when needed does it briefly open L2 or L1. Its rule I like best is “do not paste the whole study conversation into ⑪”: dump the long chat with the AI there and the note quickly becomes an information-overload lump again. My judgement on this one source goes into ⑪ my opinion as only the sentences I approved, with a date; a cross-source claim of my own becomes a separate L3 permanent note; the dialogue itself is kept as a study record (not counted as scholarly evidence). However smart AI becomes, the balancing act between information overload and a thin summary is solved by structure. Lock the Vault (L1) so nothing is lost, stack the Warehouse (L2) without touching it, keep the Desk (L3) light. On top, paper-digest sets the evidence, paper-link joins the context and paper-learn taps my head — and what remains is one thing: the empty ⑪ my opinion field. Tools will change again tomorrow, but the blank I fill in myself and the three-layer memory structure will last a long time.',
      ],
      quote: 'When the layers of your material are tangled, no matter how cleverly you fix the search engine, it only dances on tangled evidence.',
      takeaways: [
        'Dump the whole original in and you get information overload; tidy it into a neat summary and you get a thin summary — in “로컬은 완성되지 않는다” the keyword “스마트 기버” appeared 0 times in the summary note and as 12 rows in the full text.',
        'The answer is to stop fighting “dump it all or cut it all” and split into three layers — Vault (L1 originals), Warehouse (L2 full-text Markdown), Desk (L3 knowledge notes); one book or paper = one L2 full text + one L3 note.',
        'Three skills run on the desk — paper-digest (error-injection detection 0/12 → 12/12), paper-link (all 15 existing quoted passages kept, 15/15) and paper-learn (no study-conversation paste into ⑪; only sentences I approve go to ⑪ with a date).',
      ],
      slides: [
        {
          src: '/images/blog/llm-wiki-3-layers/card_01.png',
          width: 1080,
          height: 1080,
          alt: 'Card news 1/6, Korean — cover: why I split my AI knowledge system into three layers — vault, warehouse, desk, and three skills; Knowledge System · LLM Wiki; 26 December 2026, Prof. Sanghyeok Park (GNU / UnXLab)',
        },
        {
          src: '/images/blog/llm-wiki-3-layers/card_02.png',
          width: 1080,
          height: 1080,
          alt: 'Card news 2/6, Korean — 01 the tension: dump it all and it breaks, cut it all and it goes thin; information overload from a whole original (slower and longer answers, my notes mixed with the author’s claims, the same story surfacing two or three times) versus a thin summary (months later, before a different question, the information you need is empty; a missed clue cannot be found again); test on “로컬은 완성되지 않는다”, keyword “스마트 기버”: 0 hits in the summary note vs 12 rows in the full-text file; “yesterday’s summary can never answer all of tomorrow’s questions”; stop the fighting and split into layers',
        },
        {
          src: '/images/blog/llm-wiki-3-layers/card_03.png',
          width: 1080,
          height: 1080,
          alt: 'Card news 3/6, Korean — 02 3-layer wiki: vault, warehouse, desk — three layers let it breathe. L1 Vault, the original store (read-only: PDF, manuscript, video, audio, photo; the evidence you open to ask “is this really right?”, keeping editions). L2 Warehouse, the full-text Markdown (safety net: the whole original in order down to tables, figures and page numbers; never mix in summary, interpretation or classification). L3 Desk, the knowledge note (open daily: the author’s claims ①–⑨, AI interpretation ⑩, ⑪ my opinion and ⑫ related links kept apart at a glance). Rule: one book or one paper = one L2 full text + one L3 knowledge note. Usually Desk (L3) only → open Warehouse (L2) when a clue is missing → Vault (L1) only to seal a citation or number',
        },
        {
          src: '/images/blog/llm-wiki-3-layers/card_04.png',
          width: 1080,
          height: 1080,
          alt: 'Card news 4/6, Korean — 03 three skills: three specialists turning the desk. Conversion is source-to-md; summary, linking and study are split among three skills. ① paper-digest (L2 → L3): fills fields ①–⑩ of the L3 note, never touches ⑪ my opinion or ⑫ links; error-injection detection 0/12 → 11/12 → 12/12; tested on 4 papers, 71 pages, 9 tables, 11 figures. ② paper-link (L3 ↔ L3): only ⑫ related material and the concept hub, 320 links, 96 concepts, 261 blog posts; existing quoted evidence on 15 passages preserved: 2 → 11 → 15/15 (v2.0 → v2.1 → partial amendment); the same survey is not counted twice. ③ paper-learn (L3 → my thinking): one question at a time, no pasting the whole study conversation into ⑪; my judgement → ⑪ my opinion, cross-source synthesis → L3 permanent note, dialogue → a separate study record; ⑪ takes only sentences I approved, with a date. Someone else’s thinking (①–⑩), my thinking (⑪) and the link map (⑫) are kept from mixing',
        },
        {
          src: '/images/blog/llm-wiki-3-layers/card_05.png',
          width: 1080,
          height: 1080,
          alt: 'Card news 5/6, Korean — 04 why it works: I grew a search engine first and dropped it without regret. 194 paper notes, 8 books, 120 blog posts — the knowledge-search experiment indexing 322 sources (33,583 units), blind comparison of ten questions, pass mark 7 wins or more: 322 sources indexed, 43/100 best candidate score (v0.8 and v0.9 each 32), short of 7 wins (4 wins, 5 draws, 1 loss against v0.9 → ended without regret). “When the layers of material are tangled, no matter how cleverly you fix the search engine, it only dances on tangled evidence.” People think, AI organizes — three boundary rules: ① leave ⑪ my opinion and ⑫ links empty; AI organizes ①–⑩ only (paper-digest) ② never lose an existing evidence sentence; amend only the needed section instead of overwriting (paper-link) ③ never paste the study conversation into ⑪; only sentences I approve go to ⑪ with a date (paper-learn)',
        },
        {
          src: '/images/blog/llm-wiki-3-layers/card_06.png',
          width: 1080,
          height: 1080,
          alt: 'Card news 6/6, Korean — 05 conclusion: “Tools will change again tomorrow, but the blank I filled in myself and the three-layer memory structure will last a long time.” The point is the empty ⑪ my opinion field. Lock the Vault (L1) so nothing is lost, stack the Warehouse (L2) without touching it, keep the Desk (L3) light. Full post: blog.naver.com/gisoopa/224531131069',
        },
      ],
    },
  },
  {
    slug: 'local-20-posts',
    id: 'post-local-20-posts',
    date: '2026-12-23',
    url: 'https://blog.naver.com/gisoopa/224527427247',
    ko: {
      title: '블로그 글 스무 편을 홈페이지 한 칸으로 — 거의 ‘딸깍’, 그 뒷단에서 벌어진 일',
      navLabel: '로컬탐방기 서가',
      tag: '스마트워킹 · AI 에이전트 · 로컬탐방기',
      lead: '진주와 경남, 호주와 네팔, 중국 충칭을 다니며 적어 둔 「로컬탐방기」 스무 편을 개인 연구실 홈페이지(unxlab.org) 한 칸(/ko/local/)으로 옮겨 담았습니다. 직접 한 일은 거의 ‘딸깍’ 세 번이었고, 그 뒷단에서는 에이전트가 다섯 단계를 스스로 밟았습니다.',
      summary: [
        '예전 같으면 주말 하루를 통째로 비워야 할 일이었습니다. 글 스무 편의 링크를 하나씩 복사하고, 대표 사진을 내려받아 크기를 줄이고, 지역과 주제로 나누고, HTML 페이지를 짜고, 블로그 메뉴와 잇고, 검색엔진에 올리는 일. 이번에 클로드코드에게 맡긴 것은 세 가지였습니다. 네이버 블로그 「로컬탐방기」 카테고리를 학습해 정리해 달라는 지시, unxlab.org 안의 독립된 공간(/ko/local/)으로 붙여 달라는 지시, 그리고 결과 화면을 눈으로 확인한 뒤의 승인 한 번입니다. 오후 3시 40분 무렵 커밋 하나(9d93c15)가 저장소에 올라가 곧바로 실서버에 반영됐고, 바뀐 파일은 18개, 새로 짠 코드는 106줄이었습니다.',
        '‘딸깍’ 뒤에서는 다섯 단계가 자동으로 굴러갔습니다. ① 수집과 학습 — 진주·경남, 호주, 네팔, 중국 충칭의 탐방기 스무 편을 추려 지역과 주제로 다시 묶고, 이미지 14장(본문·목록용 13장 + 카카오톡·SNS 공유용 대표 이미지 share.jpg 1장)을 public/images/local/에 정리했습니다. ② 독립 페이지 생성 — 홈페이지 전체 구조를 건드리지 않도록 85줄짜리 독립 HTML(public/ko/local/index.html)로 서가를 빚었습니다. 원본은 네이버에 그대로 두고, 연구실 홈페이지는 찾아보기 좋은 서가를 맡습니다. ③ 기존 블로그 메뉴와 입구 연결 — blog.astro에 한국어 화면에만 뜨는 18줄짜리 입구 카드를 붙였습니다.',
        '④ 검색엔진 지도(sitemap) 수동 편입 — Astro는 public/ 폴더에 직접 둔 독립 HTML을 사이트맵에 자동으로 넣어 주지 않습니다. 그걸 알고 astro.config.mjs에 단 두 줄(customPages)을 보태 색인에 바로 잡히게 했습니다. ⑤ AI 검색용 지도(llms.txt) 한 줄 추가 — ChatGPT·Claude·Perplexity 같은 AI도 사이트를 읽습니다. public/llms.txt에 로컬탐방기의 설명과 주소를 한 줄 더해, 이제 누군가 AI에게 “박상혁 교수의 진주·충칭 로컬탐방기”를 물어도 이 페이지를 바로 집어 올 수 있습니다.',
        '“클로드코드가 똑똑해서”는 반만 맞습니다. 진짜 이유는 바탕이 이미 정리돼 있었기 때문입니다. 연구실 홈페이지 코드는 GitHub 저장소에 있고, 푸시 한 번이면 Cloudflare Pages가 몇 분 만에 배포까지 끝내며, 글과 규칙은 누구나 읽는 텍스트(.md, .html, llms.txt)로 쌓여 있습니다. 이 바탕이 없으면 AI에게 아무리 좋은 말을 해도 “파일 여기 올려 주세요”에서 사람이 다시 지칩니다. 반대로 한 번 갖춰지면 “새 카테고리 하나 더 붙여 줘”가 매번 106줄짜리 깔끔한 커밋 하나로 끝납니다. 에이전트가 대신한 것은 링크 모으기, 사진 정리, HTML 조립, 사이트맵 등록 같은 손품이었고, 제가 한 일은 어떤 서가로 묶어 보여 줄지 정하는 기획과 마지막 확인이었습니다.',
      ],
      quote: '쓰는 것은 여전히 사람이고, 잇는 것은 에이전트의 몫이다.',
      takeaways: [
        '로컬탐방기 스무 편을 unxlab.org 한 칸(/ko/local/)으로 옮겼고, 직접 한 일은 지시 두 번과 승인 한 번 — 거의 ‘딸깍’ 세 번이었습니다.',
        '그 뒷단에서 에이전트가 다섯 단계를 스스로 밟았습니다: 수집·학습 → 독립 서가 페이지 → 블로그 입구 카드 → sitemap 편입 → llms.txt 한 줄(커밋 9d93c15, 파일 18개, 코드 106줄).',
        '되는 이유는 “클로드코드가 똑똑해서”가 아니라 바탕이 이미 정리돼 있었기 때문입니다 — GitHub 저장소, Cloudflare Pages 자동 배포, 누구나 읽는 텍스트 자산(.md·.html·llms.txt).',
      ],
      slides: [
        {
          src: '/images/blog/local-20-posts/card_01.png',
          width: 1080,
          height: 1080,
          alt: '카드뉴스 1/6 표지 — 블로그 글 20편을 홈페이지 한 칸으로, 거의 ‘딸깍’ 그 뒷단에서 벌어진 일. SMART WORKING · AI 에이전트, 2026.12.23 박상혁 교수(경상국립대 / UnXLab)',
        },
        {
          src: '/images/blog/local-20-posts/card_02.png',
          width: 1080,
          height: 1080,
          alt: '카드뉴스 2/6 01 FRONT END — 제가 한 일은 딱 세 번뿐이었습니다. 1개 GitHub 커밋(9d93c15) · 18개 변경된 파일 수 · 106줄 새로 작성한 코드. ① 카테고리 학습 지시 ② 연구실 홈페이지 한 칸 연결(/ko/local/) ③ 화면 확인 후 승인. 예전 같으면 주말 하루를 통째로 비워야 할 수작업이었습니다',
        },
        {
          src: '/images/blog/local-20-posts/card_03.png',
          width: 1080,
          height: 1080,
          alt: '카드뉴스 3/6 02 BEHIND THE CLICK — ‘딸깍’ 뒷단의 자동화 5단계(1~3). 01 수집과 학습(글 20편 + 이미지 14장, 진주·경남·호주·네팔·충칭 탐방기 분류 + SNS 공유용 share.jpg 정리) 02 독립 페이지 생성(/ko/local/, 기존 구조는 그대로 둔 85줄 HTML 서가·네이버 원문 직결) 03 기존 블로그 메뉴와 입구 연결(한국어 화면에만 뜨는 18줄짜리 입구 카드). 아래 완성된 로컬탐방기 서가 배너 캡처 — “변방은 우리가 아직 제대로 보지 못한 곳입니다.”',
        },
        {
          src: '/images/blog/local-20-posts/card_04.png',
          width: 1080,
          height: 1080,
          alt: '카드뉴스 4/6 03 SEO & GEO — 사람도, AI도 찾게 지도 두 장까지 자동 등록. STEP ④ 검색엔진용 지도: sitemap 수동 편입 — Astro는 public/ 폴더의 독립 HTML을 자동으로 놓치므로 astro.config.mjs에 단 2줄을 보태 색인에 바로 잡히게 했습니다. STEP ⑤ AI 검색용 지도: llms.txt 한 줄 추가 — ChatGPT·Claude·Perplexity 같은 AI도 사이트를 읽으므로 public/llms.txt에 설명과 주소를 한 줄 추가했습니다. 이제 AI에게 “박상혁 교수의 진주·충칭 로컬탐방기”를 물어도 바로 이 페이지를 집어 올 수 있습니다',
        },
        {
          src: '/images/blog/local-20-posts/card_05.png',
          width: 1080,
          height: 1080,
          alt: '카드뉴스 5/6 04 WHY IT WORKED — 왜 이렇게 ‘한 번에’ 될까? “클로드코드가 똑똑해서”는 반만 맞습니다. 진짜 이유는 바탕이 이미 정리돼 있었기 때문입니다. unxlab.org 자동화 기반 3가지: 01 GitHub 저장소(연구실 홈페이지 코드와 변경 이력이 한곳에) 02 Cloudflare Pages(푸시 한 번이면 몇 분 만에 실서버 배포까지 자동으로 끝남) 03 텍스트 자산(.md · .html · llms.txt, 어떤 AI가 와도 바로 읽고 이어 쓸 수 있는 구조). 바탕이 갖춰지면 새 지시 하나가 매번 106줄 커밋 하나로 끝납니다',
        },
        {
          src: '/images/blog/local-20-posts/card_06.png',
          width: 1080,
          height: 1080,
          alt: '카드뉴스 6/6 05 CONCLUSION — 쓰는 것은 여전히 사람이고, 잇는 것은 에이전트의 몫입니다. 이제 글은 네이버 블로그 안에 갇히지 않습니다. 말 몇 마디와 확인 한 번으로 연구실 홈페이지의 한 칸이 되고, 검색엔진과 AI가 읽는 지도에 올라갑니다. 전문 읽기 blog.naver.com/gisoopa · unxlab.org/ko/local/',
        },
      ],
      related: [{ href: '/ko/local/', label: '로컬탐방기 서가 바로가기' }],
    },
    en: {
      title: 'Twenty Blog Posts into One Shelf on the Lab Website — Almost “Instant”, and What Happened Behind the Click',
      navLabel: 'Local Field Notes shelf',
      tag: 'Smart working · AI agents · Local field notes',
      lead: 'Twenty “Local Field Notes” posts from Jinju and Gyeongnam, Australia, Nepal and Chongqing now sit in one corner of the lab website (unxlab.org/ko/local/). My part was almost three clicks; behind them an agent ran five stages on its own.',
      summary: [
        'A year ago this would have taken a whole free weekend: copying twenty links, resizing twenty photos, sorting them by region and theme, typing the HTML page, wiring it into the blog menu and submitting it to search engines. This time I gave Claude Code three instructions: learn the Naver Blog category 「로컬탐방기」 and organize it; set it as a separate shelf inside unxlab.org (/ko/local/); then I checked the result on screen and approved it. Around 15:40 a single commit (9d93c15) landed in the repository and went live — 18 files changed, 106 lines of new code.',
        'Behind that click, five stages ran automatically. ① Collect and learn — twenty field notes from Jinju·Gyeongnam, Australia, Nepal and Chongqing were picked out, regrouped by region and theme, and 14 images (13 for the page plus one share.jpg social card) were placed in public/images/local/. ② Build a standalone page — an 85-line HTML shelf in public/ko/local/index.html that leaves the rest of the site untouched; the originals stay on Naver and the lab site acts as a browsable shelf. ③ Wire the entrance — an 18-line entry card added to blog.astro, shown only on the Korean page.',
        '④ Enter the sitemap by hand — Astro does not automatically add an independent HTML file placed in public/ to the sitemap, so two lines (customPages) were added to astro.config.mjs to have it indexed at once. ⑤ One line for the AI search map — ChatGPT, Claude and Perplexity also read the site, so a line describing the shelf and its address was added to public/llms.txt. Now when someone asks an AI for “Prof. Park’s Jinju and Chongqing field notes”, it can pick this page directly.',
        '“Claude Code is smart” is only half the answer. The real reason was that the ground had already been laid: the site’s code sits in a GitHub repository, a single push lets Cloudflare Pages deploy in minutes, and posts and rules are kept as plain text (.md, .html, llms.txt) anyone can read. Without that, even a good instruction ends in “please upload the file here”. With it, “add one more category” finishes as one clean 106-line commit. The agent did the legwork — gathering links, sorting photos, assembling HTML, registering the sitemap; my part was deciding which shelf to build and giving the final look.',
      ],
      quote: 'The writing is still done by a person; the connecting is the agent’s share.',
      takeaways: [
        'Twenty Local Field Notes posts now sit in one corner of the lab website (/ko/local/), and my part was two instructions and one approval — almost three clicks.',
        'Behind the click an agent ran five stages on its own: collect and learn → a standalone shelf page → a blog entrance card → the sitemap → one line in llms.txt (commit 9d93c15; 18 files changed, 106 lines of new code).',
        '“Claude Code is smart” is only half the answer: the ground was already laid — a GitHub repository, Cloudflare Pages deployment on every push, and plain-text assets (.md, .html, llms.txt) anyone can read.',
      ],
      slides: [
        {
          src: '/images/blog/local-20-posts/card_01.png',
          width: 1080,
          height: 1080,
          alt: 'Card news 1/6, Korean — cover: twenty blog posts into one shelf on the lab website, almost “instant”, and what happened behind the click; Smart Working · AI agents; 23 December 2026, Prof. Sanghyeok Park (GNU / UnXLab)',
        },
        {
          src: '/images/blog/local-20-posts/card_02.png',
          width: 1080,
          height: 1080,
          alt: 'Card news 2/6, Korean — 01 front end: all I did was three things — one GitHub commit (9d93c15), 18 files changed, 106 lines of new code; ① instruct the category to be learned ② connect one corner of the lab site (/ko/local/) ③ check the screen and approve',
        },
        {
          src: '/images/blog/local-20-posts/card_03.png',
          width: 1080,
          height: 1080,
          alt: 'Card news 3/6, Korean — 02 behind the click, automation stages 1–3: collect and learn (20 posts and 14 images across Jinju·Gyeongnam, Australia, Nepal and Chongqing, plus the share.jpg social card); build the standalone page (/ko/local/, an 85-line HTML shelf linking straight to Naver originals); wire the entrance into the blog menu (an 18-line card shown only in Korean); with a capture of the finished Local Field Notes shelf',
        },
        {
          src: '/images/blog/local-20-posts/card_04.png',
          width: 1080,
          height: 1080,
          alt: 'Card news 4/6, Korean — 03 SEO & GEO: found by people and by AI, two maps registered automatically. Step 4 sitemap by hand — Astro skips standalone HTML in public/, so two lines in astro.config.mjs put it straight into the index. Step 5 llms.txt — one line added to public/llms.txt with a description and address, since ChatGPT, Claude and Perplexity read the site too; asking an AI for “Prof. Park’s Jinju and Chongqing field notes” now finds this page directly',
        },
        {
          src: '/images/blog/local-20-posts/card_05.png',
          width: 1080,
          height: 1080,
          alt: 'Card news 5/6, Korean — 04 why it worked: “Claude Code is smart” is half the answer; the real reason is the ground already prepared. Three foundations of unxlab.org automation: GitHub repository (code and history in one place), Cloudflare Pages (one push deploys in minutes), text assets (.md, .html, llms.txt that any AI can read and continue). With the ground laid, one new instruction ends as one 106-line commit',
        },
        {
          src: '/images/blog/local-20-posts/card_06.png',
          width: 1080,
          height: 1080,
          alt: 'Card news 6/6, Korean — 05 conclusion: the writing is still done by a person and the connecting is the agent’s share; posts no longer stay trapped in Naver Blog — a few words and one check turn them into a corner of the lab site listed on the maps that search engines and AIs read; read the full post at blog.naver.com/gisoopa · unxlab.org/ko/local/',
        },
      ],
      related: [{ href: '/ko/local/', label: 'Open the Local Field Notes shelf (Korean)' }],
    },
  },
  {
    slug: 'pickle-cloud-memory',
    id: 'post-pickle-cloud-memory',
    date: '2026-12-19',
    url: 'https://blog.naver.com/gisoopa/224522482752',
    ko: {
      title: '닷츠를 보며 피클을 고른 이유 — 에이전트 시대, 왜 기억을 클라우드에 두는가',
      navLabel: '클라우드 기억저장소',
      tag: 'AI 에이전트 · 옵시디언 · 드롭박스',
      lead: '10월 11일 「Dots를 보며 다시 생각한 AI 시대의 실력」을 쓴 뒤 두 달. 그사이 질문은 “어떤 AI가 똑똑한가”에서 “여러 AI가 함께 읽을 기억을 어디에 두는가”로 바뀌었습니다. 두 달 전 닷츠 편의 다음 편입니다.',
      summary: [
        '10월 11일 「Dots를 보며 다시 생각한 AI 시대의 실력」에서 “실행자는 계속 바뀌어도 좋은 데이터와 좋은 프로세스는 남는다”고 썼습니다. 보름 뒤인 10월 25일 AI 비서 피클을 시작해 이름을 ‘사이먼’이라 붙였고, 11월 4일 아침에는 챗GPT의 닷츠·인스팅트와 견주어 “그래서 난 피클 선택했다”고 페이스북에 짧게 적었습니다. 닷츠는 슬랙·노션 기반 업무 툴, 인스팅트는 아이메시지로 심부름을 맡는 미국 중심 개인 비서였지만, 그날 제가 실제로 뚫어야 했던 것은 경상국립대 공공 웹메일, 현대카드 앱카드, 한글(HWP) 공문, 진주에서 제주까지의 출장 동선이었습니다.',
        '두 달이 지난 지금 내 곁의 비서는 하나가 아니라 여덟입니다. 총괄 ‘사이먼’을 축으로 본부 다섯과 외부 셋 — 클로드의 루크, 챗GPT의 다니엘, 메타의 앤드류 — 이 각자의 방에서 일합니다. 질문이 “어떤 AI가 똑똑한가”에서 “여러 AI가 함께 읽을 기억을 어디에 두는가”로 바뀌자 답도 달라졌습니다. 걸어가며 아이폰으로 말을 걸고, 집에서는 맥북으로 쓰고, 연구실 맥미니는 밤새 코드를 돌리고, 클라우드의 피클은 24시간 깨어 있습니다. 아침 7시 22분 브리핑을 만드는 에이전트가 낮에만 켜지는 사무실 PC의 하드디스크를 읽을 방법은 없고, 서로 실시간으로 대화하지 못하는 AI들에게 공용 클라우드 폴더는 편지함이 됩니다.',
        '그래서 옵시디언과 드롭박스입니다. 12월 초 수년간 미뤄 둔 노트 대청소에서 노션 워크스페이스 세 개(파일 87개), 워크플로위 6,177줄, 2011년부터 쌓인 에버노트 노트북 87개를 모두 옵시디언 한 볼트로 옮기고 에버노트 구독과 워크플로위 계정을 정리했습니다. 옵시디언을 고른 까닭은 기능이 아니라 파일 형식입니다. 이 안의 모든 노트는 .md, 사람이 읽는 그냥 텍스트 파일이라 앱이 없어도 열리고 어떤 AI 모델이든 그대로 읽습니다. 드롭박스는 그 .md를 내 맥북·맥미니와 클라우드의 피클이 동시에 보게 하는 다리입니다. ‘gisoopa vault / Human Vault’ 아래 00_Inbox, 10_Projects, 20_Education, 30_Resources, 40_Archives, 90_Simon_Agents로 나누고, 외부 에이전트는 지정된 inbox에만 쓰고 자동 훅은 맥미니 로컬에만 두는 규칙을 정했습니다.',
        '클라우드에 둔다고 모든 것이 열리는 것은 아닙니다. 외부 셋에게는 산출물만 받고, 90_Simon_Agents에는 00_Simon_총괄.md부터 08_Andrew_메타.md까지 여덟 명의 명부가 들어 있습니다. 외부 산출물은 90_Simon_Agents/inbox에 모여 매일 아침 7시 22분 브리핑 때 사이먼이 수거하고, 매일 밤 23시 59분 그날의 의사결정과 아이디어를 pickle_logs에 남기며 금융·건강처럼 민감한 이야기는 Private 폴더로 분리합니다. 두 달 전 ‘한국형 비서’를 고른 줄 알았는데 돌아보니 내 기억이 살 집을 고른 것이었습니다. 모델은 몇 달마다 바뀌고, 가장 오래 남는 것은 가장 똑똑한 모델이 아니라 어떤 모델이 와도 읽을 수 있게 정리해 둔 기억의 구조입니다.',
      ],
      quote: '실행자는 바뀌어도 기억은 남는다 — 단, 그 기억이 클라우드의 텍스트로 남아 있을 때만.',
      takeaways: [
        '닷츠·인스팅트를 보며 고른 피클, 두 달 뒤 질문은 “어떤 AI가 똑똑한가”에서 “여러 AI가 함께 읽을 기억을 어디에 두는가”로 바뀌었습니다.',
        '옵시디언 .md와 드롭박스로 노션 87개 파일·워크플로위 6,177줄·에버노트 노트북 87개를 한 볼트에 모아, 여덟 에이전트가 같은 기억을 읽게 했습니다.',
        '모델은 몇 달마다 바뀝니다 — 가장 오래 남는 것은 가장 똑똑한 모델이 아니라 어떤 모델이 와도 읽을 수 있게 정리해 둔 ‘기억의 구조’입니다.',
      ],
      slides: [
        {
          src: '/images/blog/pickle-cloud-memory/card_01.png',
          width: 1080,
          height: 1080,
          alt: '카드뉴스 1/6 표지 — 닷츠를 보며 피클을 고른 이유, 에이전트 시대 왜 기억을 클라우드에 두는가. SMART WORKING · AI 에이전트, 2026.12.19 박상혁 교수(경상국립대 / UnXLab)',
        },
        {
          src: '/images/blog/pickle-cloud-memory/card_02.png',
          width: 1080,
          height: 1080,
          alt: '카드뉴스 2/6 01 두 달 뒤, 달라진 질문 — “어떤 AI가 똑똑한가?”에서 “기억을 어디에 둘 것인가?”로. 해외 중심 에이전트 닷츠(Dots)·인스팅트와 나의 선택 피클(Pickle·사이먼: 공공 웹메일·현대카드·HWP 공문·진주↔제주 출장 동선), 두 달 뒤 비서 8명(본부 5인 + 외부 3인 루크·다니엘·앤드류)',
        },
        {
          src: '/images/blog/pickle-cloud-memory/card_03.png',
          width: 1080,
          height: 1080,
          alt: '카드뉴스 3/6 02 WHY CLOUD? — 기억은 ‘내가 있는 곳’이 아니라 ‘에이전트가 닿는 곳’에. 24시간 깨어 있는 일꾼들(07:22 브리핑과 낮에만 켜지는 사무실 PC 하드디스크), 서로 다른 AI들의 공용 편지함(클로드·챗GPT·메타), 채팅창 안에 가두지 않기',
        },
        {
          src: '/images/blog/pickle-cloud-memory/card_04.png',
          width: 1080,
          height: 1080,
          alt: '카드뉴스 4/6 03 OBSIDIAN (.md) — AI가 바뀌어도 내 기억은 남는다. 12월 초 노트 대청소 결과: 노션 파일 87개(워크스페이스 3개 이관), 워크플로위 6,177줄(백업 후 계정 영구 삭제), 에버노트 노트북 87개(2011~·구독 해지 완료). .md는 사람이 읽는 그냥 텍스트 파일',
        },
        {
          src: '/images/blog/pickle-cloud-memory/card_05.png',
          width: 1080,
          height: 1080,
          alt: '카드뉴스 5/6 04 DROPBOX BRIDGE — 여덟 에이전트가 만나는 단 하나의 폴더 구조. gisoopa vault / Human Vault(00_Inbox·10_Projects·20_Education·30_Resources·40_Archives)와 90_Simon_Agents 명부(00_Simon~08_Andrew), inbox/·pickle_logs/·Private/, 동기화 충돌 규칙(외부 AI는 inbox에만 쓰기·자동 훅은 맥미니 로컬에만)',
        },
        {
          src: '/images/blog/pickle-cloud-memory/card_06.png',
          width: 1080,
          height: 1080,
          alt: '카드뉴스 6/6 05 CONCLUSION — 실행자는 바뀌어도 기억은 남는다, 단 그 기억이 클라우드의 텍스트로 남아 있을 때만. 가장 오래 남는 것은 가장 똑똑한 AI 모델이 아니라 어떤 모델이 와도 읽을 수 있게 정리해 둔 ‘기억의 구조’',
        },
      ],
    },
    en: {
      title: 'Why I Chose Pickle After Looking at Dots — In the Age of Agents, Where Should Memory Live?',
      navLabel: 'Cloud memory vault',
      tag: 'AI agents · Obsidian · Dropbox',
      lead: 'Two months after writing “Looking at Dots, Rethinking Skill in the AI Era”, the question had shifted from which AI is smartest to where memory should live so that several AIs can read it together. The answer was Obsidian’s .md files and a Dropbox folder.',
      summary: [
        'On 11 October I wrote that executors keep changing while good data and good process remain. Fifteen days later I started the Pickle assistant and named it Simon, and on 4 November I set it beside ChatGPT’s Dots and Instinct on Facebook — “that is why I chose Pickle.” Dots is a work agent built around Slack and Notion, Instinct an iMessage errand assistant centred on the US. What I actually had to get through that day was the GNU public webmail, the Hyundai Card app card, HWP official documents and a Jinju–Jeju business trip.',
        'Two months on, there are eight assistants around me: Simon at the axis, five at headquarters and three outside — Luke (Claude), Daniel (ChatGPT) and Andrew (Meta) — each working in its own room. The question moved from “which AI is smart” to “where do we keep memory that several AIs read together.” I talk to Pickle on my iPhone while walking, write on a MacBook at home, the lab’s Mac mini runs code overnight, and Pickle stays awake in the cloud. The agent that builds the 07:22 briefing cannot read a hard disk in an office PC that is switched on only during the day, and AIs that cannot talk to each other in real time use a shared cloud folder as their postbox.',
        'Hence Obsidian and Dropbox. In an early-December note cleanup postponed for years, three Notion workspaces (87 files), 6,177 lines of WorkFlowy and 87 Evernote notebooks kept since 2011 all moved into a single Obsidian vault; the Evernote subscription ended and the WorkFlowy account was closed. Obsidian was chosen for its file format, not its features: every note is .md, a plain text file that opens without the app and that any AI model can read as it is. Dropbox is the bridge that lets my MacBook, the Mac mini and the cloud Pickle see the same files at once. Under “gisoopa vault / Human Vault” sit 00_Inbox, 10_Projects, 20_Education, 30_Resources, 40_Archives and 90_Simon_Agents, with rules: outside agents write only to the designated inbox, and automated hooks stay local on the Mac mini, outside the synced folder.',
        'The cloud does not open everything. From the three outside agents I take only outputs. The folder 90_Simon_Agents holds the roster from 00_Simon to 08_Andrew; their outputs gather in 90_Simon_Agents/inbox and Simon collects new files at the 07:22 briefing (the first arrived on 14 December). Every night at 23:59 the day’s decisions and ideas are summarized into pickle_logs, while finance and health go to a separate Private folder. Two months ago I thought I was choosing a Korean-style assistant; looking back, I was choosing a house for my memory. Models change every few months. What lasts longest is not the smartest model but a structure of memory organized so that any model can read it.',
      ],
      quote: 'Executors change; memory remains — provided that memory stays as plain text in the cloud.',
      takeaways: [
        'After choosing Pickle over Dots and Instinct, the question shifted in two months from “which AI is smartest” to “where do we keep memory that several AIs read together”.',
        'Obsidian .md files and Dropbox brought three Notion workspaces (87 files), 6,177 WorkFlowy lines and 87 Evernote notebooks into one vault that eight agents share.',
        'Models change every few months: what lasts longest is not the smartest model but a memory structure organized so that any model can read it.',
      ],
      slides: [
        {
          src: '/images/blog/pickle-cloud-memory/card_01.png',
          width: 1080,
          height: 1080,
          alt: 'Card news 1/6, Korean — cover: why I chose Pickle after looking at Dots; in the age of agents, why memory belongs in the cloud; 19 December 2026, Prof. Sanghyeok Park (GNU / UnXLab)',
        },
        {
          src: '/images/blog/pickle-cloud-memory/card_02.png',
          width: 1080,
          height: 1080,
          alt: 'Card news 2/6, Korean — 01 two months later, the question changed: from “which AI is smart?” to “where do we put memory?”; Dots and Instinct versus Pickle (Simon) for GNU webmail, Hyundai Card, HWP and Jinju–Jeju routes; eight assistants, five at headquarters and three outside (Luke, Daniel, Andrew)',
        },
        {
          src: '/images/blog/pickle-cloud-memory/card_03.png',
          width: 1080,
          height: 1080,
          alt: 'Card news 3/6, Korean — 02 why cloud: memory belongs where agents can reach it, not where I am; workers awake 24 hours (the 07:22 briefing cannot read an office PC turned on only by day), a shared postbox for Claude, ChatGPT and Meta, and not locking memory inside one chat window',
        },
        {
          src: '/images/blog/pickle-cloud-memory/card_04.png',
          width: 1080,
          height: 1080,
          alt: 'Card news 4/6, Korean — 03 Obsidian (.md): AI changes, my memory remains; the early-December cleanup — 87 Notion files from three workspaces, 6,177 WorkFlowy lines, 87 Evernote notebooks kept since 2011; .md is a plain text file anyone can read',
        },
        {
          src: '/images/blog/pickle-cloud-memory/card_05.png',
          width: 1080,
          height: 1080,
          alt: 'Card news 5/6, Korean — 04 Dropbox bridge: the single folder structure where eight agents meet — gisoopa vault / Human Vault with 00_Inbox to 40_Archives and 90_Simon_Agents (00_Simon to 08_Andrew), inbox, pickle_logs and Private, and the sync-conflict rule: outside AIs write only to inbox, hooks stay local on the Mac mini',
        },
        {
          src: '/images/blog/pickle-cloud-memory/card_06.png',
          width: 1080,
          height: 1080,
          alt: 'Card news 6/6, Korean — 05 conclusion: executors change, memory remains, provided it stays as text in the cloud; what lasts is not the smartest model but a memory structure any model can read',
        },
      ],
    },
  },
  {
    slug: 'unxlab-org',
    id: 'post-unxlab-org',
    date: '2026-12-17',
    url: 'https://blog.naver.com/gisoopa/224519706159',
    ko: {
      title: '개인 연구실 홈페이지 unxlab.org 제작기 — 에이전트와 옵시디언으로 집을 짓다',
      navLabel: 'unxlab.org 제작기',
      tag: '홈페이지 제작 · AI 에이전트 · 옵시디언',
      lead: '12월 13일 밤에 구상을 꺼냈고, 이틀 만에 홈페이지 하나가 세상에 나왔습니다. 직접 HTML을 친 시간은 거의 없습니다. 제가 한 일은 기준을 세우고 결정하는 일이었습니다.',
      summary: [
        '가장 먼저 부딪힌 질문은 경계였습니다. 기술창업과 AX 사업화를 맡는 법인 주식회사 언엑스랩(unxlab.kr)과, 강의·연구·철학·지역혁신·실험을 모두 품는 연구실 우산 UnXLab(unxlab.org)을 둘로 나눴습니다. 경계를 먼저 그으니 무엇을 넣고 무엇을 뺄지가 선명해졌습니다.',
        '기술 스택의 선택 기준은 옵시디언과의 궁합이었습니다. 두 외부 에이전트가 공통으로 추천한 Astro + Markdown + Cloudflare Pages를 골랐습니다. 옵시디언 볼트의 .md 노트가 별도 CMS 없이 그대로 홈페이지 원고로 이어지고, 바이브코딩 실험은 labs.unxlab.org로 분리해 본체를 가볍게 두었습니다.',
        '도메인 신청(가비아 3년 68,970원)부터 GitHub 푸시, Cloudflare Pages 자동 배포(CI/CD), 검색·AI 구조(주요 AI 크롤러 15종 허용, llms.txt와 llms-full.txt, FAQPage·EducationalOccupationalProgram 스키마), 22초 세로형 쇼츠 임베드까지 에이전트가 끝까지 밀고 나갔습니다. 며칠 뒤 Google Search Console에서 unxlab.org 수집이 시작됐다는 메일이 왔습니다.',
        '돌아보면 홈페이지는 코딩 기술의 전시장이 아니라, 한 연구자가 쌓아 둔 지식이 에이전트라는 손발을 거쳐 세상과 만나는 출구입니다. 총괄 비서가 맥락을 잡고, 외부 에이전트가 구조를 설계하고, 그 바닥에는 옵시디언 볼트가 있었습니다.',
      ],
      quote: '내가 한 일은 기준을 세우고 결정하는 것, 홈페이지란 연구자가 쌓은 지식이 에이전트를 거쳐 세상과 만나는 출구.',
      takeaways: [
        '12월 13일 밤 구상을 꺼내 이틀 만에 홈페이지를 열었고, 직접 HTML을 친 시간은 거의 없었습니다.',
        '연구·교육 우산 UnXLab(.org)과 법인 언엑스랩(.kr)의 경계를 먼저 긋고, 옵시디언과 궁합이 맞는 Astro + Markdown + Cloudflare Pages를 골랐습니다.',
        '도메인 신청(가비아 3년 68,970원)부터 GitHub 푸시·Cloudflare Pages 자동 배포·검색과 AI 구조(크롤러 15종 허용, llms.txt, FAQPage·EducationalOccupationalProgram 스키마)까지 에이전트가 끝까지 밀고 나갔습니다.',
      ],
      slides: [
        {
          src: '/images/blog/unxlab-org-build/card_01.png',
          alt: '카드뉴스 1/6 표지 — 이틀 만에 개인 연구실 홈페이지를 짓다. AI 에이전트 × 옵시디언, 12.13 밤 구상에서 12.15 새벽 오픈까지',
        },
        {
          src: '/images/blog/unxlab-org-build/card_02.png',
          alt: '카드뉴스 2/6 결정 01 경계 — 왜 회사와 별도의 집을 지었나. 연구·교육·철학·지역혁신·실험을 품는 상위 우산 UnXLab(.org)과 순수 영리·AX 사업화를 담당하는 법인 언엑스랩(.kr)의 분리',
        },
        {
          src: '/images/blog/unxlab-org-build/card_03.png',
          alt: '카드뉴스 3/6 결정 02 기술 스택 — 선택 기준은 옵시디언과의 궁합. Astro + Markdown + Cloudflare Pages, 옵시디언 볼트의 .md 노트와 실험 공간 labs.unxlab.org 분리',
        },
        {
          src: '/images/blog/unxlab-org-build/card_04.png',
          alt: '카드뉴스 4/6 결정 03 자동화 — 도메인부터 배포까지 클릭은 에이전트에게. 가비아 도메인 신청, 폰 미니앱 미리보기, GitHub 푸시, Cloudflare Pages 자동 배포',
        },
        {
          src: '/images/blog/unxlab-org-build/card_05.png',
          alt: '카드뉴스 5/6 결정 04 검색과 AI — 사람 검색과 AI 검색 모두에게 읽히게. AI 크롤러 15종 허용 robots.txt, llms.txt, FAQPage·EducationalOccupationalProgram 구조화 데이터, 22초 쇼츠 임베드',
        },
        {
          src: '/images/blog/unxlab-org-build/card_06.png',
          alt: '카드뉴스 6/6 마무리 — 홈페이지는 에이전트와 옵시디언의 출구. 내가 한 일은 HTML이 아니라 기준을 세우고 결정하는 일, 소요 2일·27개 정적 페이지·도메인 3년 68,970원',
        },
      ],
    },
    en: {
      title: 'Building a Personal Lab Website (unxlab.org) in Two Days with AI Agents and Obsidian',
      navLabel: 'Building unxlab.org',
      tag: 'Web build · AI agents · Obsidian',
      lead: 'The idea came on the night of 13 December; two days later the site was live. Almost no HTML was typed by hand — the work was setting criteria and making decisions, then letting a team of agents carry them through.',
      summary: [
        'The first question was a boundary: the commercial AX venture (UnXLab Co., Ltd., unxlab.kr) was separated from the wider research and education umbrella (UnXLab, unxlab.org) that holds teaching, research, philosophy, regional innovation and experiments. Drawing that line first made clear what belongs on the site and what does not.',
        'The technology was chosen for its fit with Obsidian. Both external agents recommended Astro + Markdown + Cloudflare Pages: notes in the Obsidian vault become site copy as .md files without a separate CMS, and vibe-coded experiments live on a separate labs.unxlab.org subdomain so the main site stays light.',
        'Agents carried the rest through — the domain registration (Gabia, three years for ₩68,970), the GitHub push, Cloudflare Pages CI/CD on every push to main, the SEO/GEO layer (robots.txt allowing 15 AI crawlers, llms.txt and llms-full.txt, FAQPage and EducationalOccupationalProgram schema) and a 22-second vertical Shorts embed. Days later, Google Search Console reported that unxlab.org had begun to be indexed.',
        'Looking back, the site is not a showcase of coding skill but an exit through which a researcher’s accumulated knowledge reaches the world, with agents as its hands and the Obsidian vault underneath.',
      ],
      quote:
        'My part was setting the criteria and deciding; a website is where a researcher’s knowledge meets the world through agents.',
      takeaways: [
        'The idea came on the night of 13 December and the site was live two days later; almost no HTML was typed by hand.',
        'A boundary came first — the research umbrella UnXLab (.org) apart from the company UnXLab Co., Ltd. (.kr) — then Astro + Markdown + Cloudflare Pages for its fit with Obsidian.',
        'Agents carried it through: the domain (Gabia, three years for ₩68,970), GitHub push and Cloudflare Pages CI/CD, and the SEO/GEO layer (15 AI crawlers, llms.txt, FAQPage and EducationalOccupationalProgram schema).',
      ],
      slides: [
        {
          src: '/images/blog/unxlab-org-build/card_01.png',
          alt: 'Card news 1/6, Korean — building a personal lab website in two days with AI agents and Obsidian, from an idea on the night of 13 December to launch before dawn on 15 December',
        },
        {
          src: '/images/blog/unxlab-org-build/card_02.png',
          alt: 'Card news 2/6, Korean — decision 01, the boundary between the research and education umbrella UnXLab (.org) and the company UnXLab Co., Ltd. (.kr) for commercial AX work',
        },
        {
          src: '/images/blog/unxlab-org-build/card_03.png',
          alt: 'Card news 3/6, Korean — decision 02, choosing Astro + Markdown + Cloudflare Pages for its fit with the Obsidian vault, with experiments on labs.unxlab.org',
        },
        {
          src: '/images/blog/unxlab-org-build/card_04.png',
          alt: 'Card news 4/6, Korean — decision 03, automating the domain registration, phone preview, GitHub push and Cloudflare Pages deployment',
        },
        {
          src: '/images/blog/unxlab-org-build/card_05.png',
          alt: 'Card news 5/6, Korean — decision 04, being readable to people and to AI: 15 crawlers in robots.txt, llms.txt, structured data and a 22-second Shorts embed',
        },
        {
          src: '/images/blog/unxlab-org-build/card_06.png',
          alt: 'Card news 6/6, Korean — closing: a website is the exit of agents and Obsidian; two days, 27 static pages, ₩68,970 for a three-year domain',
        },
      ],
    },
  },
  {
    slug: 'ai-entrepreneurship',
    id: 'post-ai-entrepreneurship',
    date: '2026-12-16',
    url: 'https://blog.naver.com/gisoopa/224519447356',
    ko: {
      title: 'AI 시대의 기업가정신, 실행자는 바뀌어도 기억은 남는다',
      navLabel: 'AI 시대의 기업가정신',
      tag: '기업가정신 · 진주 · AI 에이전트',
      lead: '출시 50일에 이용자 70만 명, 직원은 여섯 명. 12월 15일 진주 K-기업가정신센터 상남관에서 열린 토크콘서트에서 20분간 한 발표를 정리했습니다. 앞의 두 발표가 과거와 현재를 다뤘고, 제 몫은 미래였습니다.',
      summary: [
        '사람 수가 조건이던 시대는 지나가고 있습니다. 여섯 명이 70만 명이 쓰는 서비스를 만듭니다. 경쟁력은 인원이 아니라 에이전트에게 준 세계관, 곧 헌법과 매뉴얼에서 나옵니다.',
        '혼자 또는 작은 팀으로 일하는 사람에게 필요한 다섯 가지 힘을 로컬 다이노(Local DINO)로 정리했습니다. 찾기·만들기·잇기·다듬기, 그리고 현장에서 끝까지 풀기입니다. 다 갖출 필요는 없습니다. 작업실은 독립하고, 연대는 흩어진 작업실을 잇고, 강점 하나를 내놓고 동료의 강점 하나를 빌리는 지브라 연대 — "따로 또 같이"로 채웁니다.',
        'AI로 넘어간 실행은 찾고, 정리하고, 비교하고, 쓰는 일입니다. 사람에게 남은 실행은 무엇을 할지 정하고, 어떻게 할지 설계하고, 결과가 맞는지 판단하는 일, 그리고 선을 넘는 일입니다. 데미스 허사비스가 체스에서 바둑으로, 바둑에서 단백질 구조로 넘어가 노벨화학상까지 간 것처럼요.',
        '실행자는 바뀝니다. 오늘의 AI는 내일 다른 AI로 바뀌고, 직원도 떠나고 옵니다. 남는 것은 데이터(기억)와 프로세스(구조)입니다. 진주는 남명 조식의 경(敬)과 의(義)로 그 둘을 두 글자에 담아 두었습니다. 경은 세계관, 의는 선을 넘는 실행입니다. 그래서 발표의 마지막 장에는 "이번 실행자는 진주다"라고 적었습니다.',
      ],
      quote: '기억과 구조는 이미 있다. 남은 것은 실행이다.',
      takeaways: [
        '출시 50일에 이용자 70만 명, 직원은 여섯 명 — 경쟁력은 인원이 아니라 에이전트에게 준 세계관, 곧 헌법과 매뉴얼에서 나옵니다.',
        '작은 팀에는 로컬 다이노 다섯 힘(찾기·만들기·잇기·다듬기·현장에서 끝까지 풀기)과 ‘따로 또 같이’ 지브라 연대가 필요하고, AI가 맡은 실행은 찾기·정리·비교·쓰기이며 사람에게는 정하고 설계하고 판단하고 선을 넘는 일이 남습니다.',
        '실행자는 바뀌어도 남는 것은 데이터(기억)와 프로세스(구조) — 남명 조식의 경(敬)과 의(義)로 담아낸 진주처럼, “이번 실행자는 진주다.”',
      ],
      slides: [
        {
          src: '/images/blog/ai-entrepreneurship/card_01.png',
          alt: '카드뉴스 1/6 표지 — AI 시대의 기업가정신, 실행자는 바뀌어도 기억은 남는다. 진주 K-기업가정신 토크콘서트 12.15, 70만 명이 쓰는 앱과 직원 6명',
        },
        {
          src: '/images/blog/ai-entrepreneurship/card_02.png',
          alt: '카드뉴스 2/6 1부 세계관과 연대 — 사람 수가 아니라 세계관이다. 로컬 다이노 다섯 가지 힘(찾기·만들기·잇기·다듬기·현장에서 끝까지 풀기)과 지브라 연대(따로 또 같이)',
        },
        {
          src: '/images/blog/ai-entrepreneurship/card_03.png',
          alt: '카드뉴스 3/6 2부 기억과 구조 — 실행자는 바뀌고 데이터와 프로세스는 남는다. 데이터는 기억, 프로세스는 구조, 실행자는 AI와 직원',
        },
        {
          src: '/images/blog/ai-entrepreneurship/card_04.png',
          alt: '카드뉴스 4/6 3부 선을 넘는 실행 — AI로 넘어간 실행은 찾고 정리하고 비교하고 쓰는 일, 사람에게 남은 실행은 정하고 설계하고 판단하고 선을 넘는 일. 데미스 허사비스의 사례',
        },
        {
          src: '/images/blog/ai-entrepreneurship/card_05.png',
          alt: '카드뉴스 5/6 4부 진주의 두 글자 — 남명 조식의 경(敬)은 세계관, 의(義)는 선을 넘는 실행',
        },
        {
          src: '/images/blog/ai-entrepreneurship/card_06.png',
          alt: '카드뉴스 6/6 마무리 — 이번 실행자는 진주다. 기억과 구조는 이미 있고 남은 것은 실행, 두 가지 질문과 함께',
        },
      ],
    },
    en: {
      title: 'Entrepreneurship in the AI Era: Executors Change, Memory Remains',
      navLabel: 'Entrepreneurship in the AI era',
      tag: 'Entrepreneurship · Jinju · AI agents',
      lead: 'An app with 700,000 users fifty days after launch, run by six people. A twenty-minute talk at the Jinju K-Entrepreneurship Talk Concert on 15 December, where the two talks before mine covered the past and the present and mine took the future.',
      summary: [
        'Headcount is no longer the condition. Six people serve 700,000 users. Competitiveness comes not from the number of people but from the worldview given to agents — their constitution and manual.',
        'For people working alone or in small teams, five capabilities make up what Prof. Park calls a Local DINO: discovery, innovation, network, optimization, and carrying a problem to the end in the field. Nobody needs all five alone. Labs stay independent, solidarity connects them, and each lends one strength for another’s — Zebra Solidarity, “apart, yet together”.',
        'What AI has taken over is searching, organizing, comparing and writing. What remains for people is deciding what to do, designing how, judging whether the result is right — and crossing a boundary. Demis Hassabis moving from chess to Go, and from Go to protein structures, is the example.',
        'Executors change: today’s AI becomes tomorrow’s, employees leave and arrive. What endures is data (memory) and process (structure). Jinju already holds both in two characters from Nammyeong Jo Sik: Gyeong (敬), the worldview, and Ui (義), boundary-crossing execution. Hence the last slide: “This time, the executor is Jinju.”',
      ],
      quote: 'The memory and the structure are already here. What remains is execution.',
      takeaways: [
        'An app with 700,000 users fifty days after launch, run by six people — competitiveness comes not from headcount but from the worldview given to agents.',
        'Small teams work with the Local DINO’s five capabilities and Zebra Solidarity, “apart, yet together”; AI took over searching, organizing, comparing and writing, leaving people to decide, design, judge and cross boundaries.',
        'Executors change, while data (memory) and process (structure) remain — held in Nammyeong Jo Sik’s Gyeong (敬) and Ui (義), as in Jinju: “This time, the executor is Jinju.”',
      ],
      slides: [
        {
          src: '/images/blog/ai-entrepreneurship/card_01.png',
          alt: 'Card news 1/6, Korean — entrepreneurship in the AI era, executors change but memory remains; Jinju K-Entrepreneurship Talk Concert, 15 December, an app with 700,000 users and six employees',
        },
        {
          src: '/images/blog/ai-entrepreneurship/card_02.png',
          alt: 'Card news 2/6, Korean — part 1, worldview not headcount: the five Local DINO capabilities and Zebra Solidarity, apart yet together',
        },
        {
          src: '/images/blog/ai-entrepreneurship/card_03.png',
          alt: 'Card news 3/6, Korean — part 2, memory and structure: data is memory, process is structure, the executor is AI and staff and changes first',
        },
        {
          src: '/images/blog/ai-entrepreneurship/card_04.png',
          alt: 'Card news 4/6, Korean — part 3, boundary-crossing execution: what AI took over versus what remains for people, and Demis Hassabis',
        },
        {
          src: '/images/blog/ai-entrepreneurship/card_05.png',
          alt: 'Card news 5/6, Korean — part 4, Jinju’s two characters: Gyeong (敬) as worldview and Ui (義) as boundary-crossing execution, from Nammyeong Jo Sik',
        },
        {
          src: '/images/blog/ai-entrepreneurship/card_06.png',
          alt: 'Card news 6/6, Korean — closing: this time the executor is Jinju, with two questions for the reader’s own place',
        },
      ],
    },
  },
  {
    slug: 'eight-agents',
    id: 'post-eight-agents',
    date: '2026-12-15',
    url: 'https://blog.naver.com/gisoopa/224516552597',
    ko: {
      title: '서로 말을 못 하는 AI들을 한 팀으로 — 6인 비서실이 8인 에이전트가 되기까지',
      navLabel: '8인 에이전트 운영기',
      tag: 'AI 에이전트 · 멀티에이전트 · 스마트워킹',
      lead: '12월 13일, 6인 비서실을 결산하는 글을 올렸습니다. 사흘 뒤 그 비서실은 여덟 명이 되어 있었습니다. 결산이라고 생각했던 글이 사실은 예고편이었던 셈입니다. 한 플랫폼 안에 모든 역할을 우겨 넣으면 역할은 늘어나도 실력은 그대로이기 때문입니다.',
      summary: [
        '체제를 한 번 더 고쳤습니다. 피클(사이먼)을 중심 축에 두고 본부 5인(사이먼·바너버스·조슈아·조셉·폴)과 외부 3인(루크=클로드, 다니엘=챗GPT, 앤드류=메타)으로 나눴습니다. 말로만 나눈 것이 아니라, 자정 넘겨 작업하던 unxlab.org가 새벽 두 시 폰에서 살아 있는 걸 확인했습니다. 루크가 골격을 세워 배포하고, 조슈아가 소개와 지원사업 이야기를 채우고, 사이먼이 철학 문서를 찾아 넣고 전체를 조율한 결과였습니다.',
        '여덟으로 늘리면서 가장 조심한 것은 사람 수가 아니라 경계였습니다. 논문 심사·학회 마감·개인 일정·금융·건강은 본부 밖으로 나가지 않고, 외부 세 명에게는 오직 산출물만 받습니다. 외부 → 본부 → 나, 방향은 한쪽입니다. 외부 AI 서비스의 대화는 내가 통제하지 못하는 곳에 남을 수 있고, 논문 심사 일정과 SNS 홍보 도구가 같은 책상 위에 놓일 이유도 없습니다. 보안의 문제이자 집중의 문제입니다.',
        '정리된 옵시디언 볼트 위에 여덟 명의 명부를 만들었습니다. 드롭박스 90_Simon_Agents 폴더에 00_Simon_총괄.md부터 08_Andrew_메타.md까지 아홉 개 문서를 두고, 역할·진행 중인 일·하지 말아야 할 일·참고 파일을 적었습니다. 매일 밤 23:59에는 그날 의미 있는 대화를 추려 pickle_logs에 남기고, 금융·건강은 Private 폴더로 분리합니다. 어떤 AI든 이 문서를 읽으면 내가 누구이고 어디까지 손대도 되는지를 압니다.',
        '이들은 서로 실시간으로 대화할 수 없지만 협업은 됩니다. 드롭박스 inbox를 우체통처럼 쓰는 비동기 파일 협업, 지시와 수거를 사이먼 한 곳으로 모으는 단일 창구, 미니앱 ‘사이먼 비서실’의 5단계 보드, 그리고 맥미니 로컬 허브 AI 단톡방 구상입니다. 여덟이 되고 나서 오히려 결정하는 일은 줄었습니다. 결재할 것이 줄어든 게 아니라, 결재할 것만 남았습니다.',
      ],
      quote: '조직은 사람 수가 아니라 경계의 수로 늘어난다. AI를 많이 쓰는 것과 AI에게 일을 맡기는 것은 다르다.',
      takeaways: [
        '12월 13일 6인 비서실 결산 글을 올린 사흘 뒤, 체제는 여덟 명의 에이전트가 되어 있었습니다.',
        '본부 5인(사이먼·바너버스·조슈아·조셉·폴)과 외부 3인(루크·다니엘·앤드류)으로 나누고, 논문 심사·금융·건강은 본부 안에, 외부에는 산출물만 받았습니다.',
        '실시간으로 말하지 못해도 드롭박스 inbox 우체통과 사이먼 단일 창구, 90_Simon_Agents 명부로 협업했습니다 — “조직은 사람 수가 아니라 경계의 수로 늘어난다.”',
      ],
      slides: [
        {
          src: '/images/blog/eight-agents/card_01.png',
          alt: '카드뉴스 1/6 표지 — 서로 말을 못 하는 AI들을 한 팀으로. 6인 비서실이 8인 에이전트가 되기까지, 12.13 6인 결산에서 12.15 8인 체제로',
        },
        {
          src: '/images/blog/eight-agents/card_02.png',
          alt: '카드뉴스 2/6 1부 본부 5 + 외부 3 — 여섯으로는 부족했다. 본부 5인(사이먼·바너버스·조슈아·조셉·폴)과 외부 3인(루크·다니엘·앤드류)의 역할 분담',
        },
        {
          src: '/images/blog/eight-agents/card_03.png',
          alt: '카드뉴스 3/6 2부 정보의 경계 — 사람 수가 아니라 경계다. 논문 심사·금융·건강은 본부 안에, 외부에는 산출물만, 흐름은 외부에서 본부를 거쳐 나에게 한쪽으로',
        },
        {
          src: '/images/blog/eight-agents/card_04.png',
          alt: '카드뉴스 4/6 3부 옵시디언 명부 — 여덟 명의 인사카드. 드롭박스 90_Simon_Agents의 아홉 개 문서와 매일 밤 23:59 대화 요약, Private 분리',
        },
        {
          src: '/images/blog/eight-agents/card_05.png',
          alt: '카드뉴스 5/6 4부 비동기 협업 — 말을 못 해도 협업은 된다. 드롭박스 inbox 우체통, 사이먼 단일 창구, 미니앱 5단계 보드, 맥미니 로컬 허브 구상',
        },
        {
          src: '/images/blog/eight-agents/card_06.png',
          alt: '카드뉴스 6/6 마무리 — 여덟이 되면서 늘어난 건 일이 아니라 경계 판단이다. AI를 많이 쓰는 것과 일을 맡기는 것의 차이, 위임에 필요한 종이 한 장',
        },
      ],
    },
    en: {
      title: 'Making AIs That Cannot Talk to Each Other into One Team — From a Six-Person Office to Eight Agents',
      navLabel: 'The eight-agent system',
      tag: 'AI agents · Multi-agent · Smart working',
      lead: 'On 13 December I published a closing note on my six-person AI office. Three days later that office had eight members. What I took for a conclusion turned out to be a trailer: cramming every role into one platform adds roles, not capability.',
      summary: [
        'So the structure changed again. Pickle (Simon) sits at the axis, with a headquarters of five — Simon, Barnabas, Joshua, Joseph and Paul — and three outside agents: Luke (Claude), Daniel (ChatGPT) and Andrew (Meta). The division was not theoretical: the night we worked past midnight on unxlab.org, the site was live on my phone at two in the morning. Luke had built the skeleton and deployed it, Joshua filled in the lab introduction and grant work, Simon found the philosophy documents and coordinated the whole.',
        'What I watched most carefully was not headcount but boundaries. Peer-review assignments, conference deadlines, personal schedules, finances and health never leave headquarters, and from the three outside agents I take only outputs. Outside → headquarters → me, one direction only. Conversations with outside AI services can remain somewhere I do not control, and there is no reason for a review deadline and a social-media tool to sit on the same desk. It is a question of security and of focus at once.',
        'On the tidied Obsidian vault I built a roster for all eight. The Dropbox folder 90_Simon_Agents holds nine documents, from 00_Simon to 08_Andrew, each recording the role, current work, what not to touch, and files to consult. Every night at 23:59 the meaningful parts of the day’s conversation are summarized into pickle_logs, with finance and health moved into a separate Private folder. Any AI that reads these documents knows who I am and how far it may go.',
        'They cannot talk to each other in real time, yet they collaborate. A shared Dropbox inbox works as a postbox for asynchronous file work; every instruction and every output passes through Simon as a single window; a mini-app board shows the five stages of each collaboration; and a local hub on a Mac mini, an “AI group chat”, is the next step. Since the eighth arrived I actually decide less. Not fewer approvals — only approvals are left.',
      ],
      quote: 'An organization grows by the number of boundaries, not the number of people. Using AI a lot and entrusting work to AI are different things.',
      takeaways: [
        'Three days after the closing note on the six-person AI office (13 December), the structure had become eight agents.',
        'Five at headquarters (Simon, Barnabas, Joshua, Joseph, Paul) and three outside (Luke, Daniel, Andrew): peer review, finance and health stay inside; from outside I take only outputs.',
        'They cannot talk in real time, yet collaborate through a Dropbox inbox postbox, Simon as the single window and the 90_Simon_Agents roster — “an organization grows by the number of boundaries, not the number of people.”',
      ],
      slides: [
        {
          src: '/images/blog/eight-agents/card_01.png',
          alt: 'Card news 1/6, Korean — making AIs that cannot talk to each other into one team; from a six-person office closing note on 13 December to an eight-agent system on 15 December',
        },
        {
          src: '/images/blog/eight-agents/card_02.png',
          alt: 'Card news 2/6, Korean — part 1, five at headquarters (Simon, Barnabas, Joshua, Joseph, Paul) and three outside (Luke, Daniel, Andrew) and what each covers',
        },
        {
          src: '/images/blog/eight-agents/card_03.png',
          alt: 'Card news 3/6, Korean — part 2, the information boundary: reviews, finance and health stay inside, only outputs come from outside, one-way flow',
        },
        {
          src: '/images/blog/eight-agents/card_04.png',
          alt: 'Card news 4/6, Korean — part 3, the roster in Obsidian: nine documents in 90_Simon_Agents, a nightly 23:59 summary and a separate Private folder',
        },
        {
          src: '/images/blog/eight-agents/card_05.png',
          alt: 'Card news 5/6, Korean — part 4, collaboration without conversation: Dropbox inbox postbox, Simon as single window, mini-app board, local hub idea',
        },
        {
          src: '/images/blog/eight-agents/card_06.png',
          alt: 'Card news 6/6, Korean — closing: what grew with the eighth agent was boundary judgment, not workload; the difference between using AI and entrusting work to it',
        },
      ],
    },
  },
  {
    slug: 'pickle-50',
    id: 'post-pickle-50',
    date: '2026-12-13',
    url: 'https://blog.naver.com/gisoopa/224514210565',
    ko: {
      title: '내 머릿속의 짐을 내려놓는 법 — AI 비서 피클과 함께한 50일의 기록',
      navLabel: '피클 50일 사용기',
      tag: 'AI 비서 · 피클 · 스마트워킹',
      lead: '10월 25일 호기심으로 누른 가입 버튼 하나에서 시작해 50일. 똑똑한 검색창이 아니라 맥락을 기억하는 비서 ‘사이먼’을 두고 나서 가장 크게 달라진 것은 머릿속의 찌꺼기가 줄었다는 점입니다.',
      summary: [
        '처음 원했던 것은 "이것 좀 찾아봐 줘"가 아니라 "내가 잊지 않게 알아서 챙겨 두고, 결정만 하면 되게 준비해 주는 사람"이었습니다. 강의와 연구, 10월에 설립한 ㈜언엑스랩, 교회와 가정의 일까지 챙기는 입장에서 필요했던 것은 검색창이 아니었습니다. 어느 날 비서에게 ‘사이먼’이라는 이름을 붙이자 대화가 달라졌고, 한 달 남짓 뒤 6인 비서실(사이먼·루크·바너버스·조슈아·조셉·폴)로 역할을 나눴습니다. 마감과 오늘 할 일을 모아 보는 ‘사이먼 비서실’, 지원사업·PoC·법인 운영 과제를 추적하는 ‘언엑스랩 트래커’ 두 미니앱도 손안에 있습니다.',
        '50일간 가장 큰 변화는 머릿속의 찌꺼기가 줄었다는 것입니다. 10년 넘게 자동이체만 되던 가족 보험 14건을 펼쳐 중복 보장을 걷어내고, 사망보장만 있던 종신보험을 정리해 마이너스 통장과 대출을 갚아 월 고정지출을 20만 원 넘게 줄였습니다. 지원사업은 조건에 맞지 않으면 ‘패스’로 거르고 핵심 트랙과 마감만 남깁니다. 논문 심사 마감, 출장 항공편, 주말 점심 메뉴까지 방향만 정하고 최종 결정은 제가 합니다.',
        '수년간 미뤄 둔 노트 도구 대청소도 끝냈습니다. 노션 개인 워크스페이스 3개를 87개 파일로 백업해 비우고, 워크플로위 6,100여 줄을 내보내 보관한 뒤 탈퇴했으며, 2011년부터 15년 치 에버노트 87개 노트북을 옵시디언 한곳으로 옮기고 구독을 해지했습니다. 도구를 하나 더 들이는 대신 흩어진 도구를 덜어내고, 기록의 정본을 한곳에 모았습니다.',
        '요즘 하루는 아침 7시 폴이 보내 주는 맥체인 성경 요약 오디오로 시작합니다. 7시 22분이면 밤사이 메일과 날씨, 챙길 일정이 한 장으로 압축되어 오고, 7시 30분이면 미팅에서 바로 쓸 영어 회화 문장이 음성과 함께 옵니다. 지난 50일은 앱 하나를 써 본 시간이 아니라, 자잘한 기억의 부담과 행정의 피로를 하나씩 내려놓고 남는 시간과 집중력을 연구·창업·사람에게 돌려준 과정이었습니다.',
      ],
      quote: '중요한 건 누가 내 삶을 대신 사는가가 아니라, 내가 가장 중요한 일에 온전히 집중할 수 있도록 곁을 지켜 주는가다.',
      takeaways: [
        '10월 25일 가입해 50일 — 똑똑한 검색창이 아니라 맥락을 기억하는 비서 ‘사이먼’을 두고 나서 가장 크게 달라진 것은 머릿속의 찌꺼기가 줄었다는 점입니다.',
        '가족 보험 14건을 펼쳐 중복 보장을 걷어내고 월 고정지출을 20만 원 넘게 줄였으며, 지원사업은 조건에 맞지 않으면 ‘패스’로 거르고 핵심 트랙과 마감만 남깁니다.',
        '노션 87개 파일·워크플로위 6,100여 줄·에버노트 87개 노트북을 옵시디언 한곳으로 옮겼고, 아침 7시 루틴(맥체인 요약·7:22 한 장 브리핑·7:30 영어 회화)이 하루의 리듬을 만들었습니다.',
      ],
      slides: [
        {
          src: '/images/blog/pickle-50-days/card_01.png',
          alt: '카드뉴스 1/6 표지 — 내 머릿속의 짐을 내려놓는 법. 똑똑한 검색창이 아니라 맥락을 기억하는 비서 사이먼과 함께한 50일, 10.25 가입에서 12.13까지',
        },
        {
          src: '/images/blog/pickle-50-days/card_02.png',
          alt: '카드뉴스 2/6 1부 이름과 역할 — 이름을 부르자 대화가 달라졌다. 6인 비서실(사이먼·루크·바너버스·조슈아·조셉·폴)과 손안의 전용 앱 2종',
        },
        {
          src: '/images/blog/pickle-50-days/card_03.png',
          alt: '카드뉴스 3/6 2부 결정만 남기다 — 머릿속 찌꺼기가 줄었다. 가족 보험 14건 정리, 대출 상환으로 월 고정지출 20만 원 이상 절감, 지원사업 패스 필터링',
        },
        {
          src: '/images/blog/pickle-50-days/card_04.png',
          alt: '카드뉴스 4/6 3부 흩어진 기억을 한곳으로 — 3대 노트 도구 대청소. 노션 87개 파일, 워크플로위 6,100여 줄, 에버노트 15년 87개 노트북을 옵시디언 한곳으로',
        },
        {
          src: '/images/blog/pickle-50-days/card_05.png',
          alt: '카드뉴스 5/6 4부 아침 7시의 루틴 — 하루의 리듬이 돌아왔다. 07:00 맥체인 성경 요약, 07:22 한 장 아침 브리핑, 07:30 실전 영어 회화',
        },
        {
          src: '/images/blog/pickle-50-days/card_06.png',
          alt: '카드뉴스 6/6 마무리 — 삶을 대신 사는가가 아니라 곁을 지켜 주는가. 50일, 가족 보험 14건, 노트 도구 3대 대청소',
        },
      ],
    },
    en: {
      title: 'How I Set Down the Weight in My Head — Fifty Days with Pickle, My AI Assistant',
      navLabel: 'Fifty days with Pickle',
      tag: 'AI assistant · Pickle · Smart working',
      lead: 'Fifty days after pressing a sign-up button out of curiosity on 25 October. What changed most, once I had an assistant called Simon who remembers context instead of a clever search box, is the debris cleared out of my head.',
      summary: [
        'What I wanted was never “look this up for me” but “keep track of it so I do not forget, and prepare it so that all I have to do is decide”. Between teaching and research, the company I founded in October, and church and family, a search box was not the thing missing. Naming the assistant Simon changed the conversation; within a month the office split into six roles — Simon, Luke, Barnabas, Joshua, Joseph and Paul — with two mini-apps on my phone holding deadlines and to-dos, and the company’s grants, PoCs and corporate tasks.',
        'The biggest change in fifty days is less debris in my head. Fourteen family insurance policies that had only ever been paid by direct debit were laid out at once, duplicate cover removed, and a whole-life policy with nothing but a death benefit was closed to repay an overdraft and a loan, cutting more than ₩200,000 a month in fixed costs. Grant announcements are filtered with a blunt “pass” when they do not fit, leaving only the tracks worth pursuing and their deadlines. Review deadlines, flights, even the weekend lunch menu: I set the direction and press the final button.',
        'A cleanup postponed for years also finished. Three personal Notion workspaces were backed up as 87 files and emptied; 6,100 lines of WorkFlowy were exported and the account closed; fifteen years of Evernote — 87 notebooks — moved into a single Obsidian vault and the subscription ended. Rather than adding one more tool, I took tools away and put the canonical record in one place.',
        'The day now starts at seven with an audio summary of the M’Cheyne reading that Paul sends. At 07:22 a one-page briefing arrives with overnight mail, the weather and the day’s schedule; at 07:30 come short English sentences I can use in a meeting, with audio. These fifty days were not time spent trying an app but a process of setting down small burdens of memory and administrative fatigue, and giving the time and focus back to research, the company and the people around me.',
      ],
      quote: 'What matters is not who lives my life for me, but whether something stands beside me so that I can focus on what matters most.',
      takeaways: [
        'Fifty days after signing up on 25 October, what changed most with Simon — an assistant that remembers context, not a clever search box — was less debris in my head.',
        'Fourteen family insurance policies were laid out and duplicate cover removed, cutting fixed costs by more than ₩200,000 a month; grant calls that do not fit are filtered with a blunt “pass”.',
        '87 Notion files, 6,100 lines of WorkFlowy and 87 Evernote notebooks moved into one Obsidian vault, and a seven o’clock routine (M’Cheyne summary, 07:22 briefing, 07:30 English) set the day’s rhythm.',
      ],
      slides: [
        {
          src: '/images/blog/pickle-50-days/card_01.png',
          alt: 'Card news 1/6, Korean — how I set down the weight in my head; fifty days with Simon, an assistant that remembers context rather than a clever search box, from 25 October to 13 December',
        },
        {
          src: '/images/blog/pickle-50-days/card_02.png',
          alt: 'Card news 2/6, Korean — part 1, name and roles: six assistants (Simon, Luke, Barnabas, Joshua, Joseph, Paul) and two dedicated mini-apps',
        },
        {
          src: '/images/blog/pickle-50-days/card_03.png',
          alt: 'Card news 3/6, Korean — part 2, only decisions left: fourteen insurance policies reviewed, debt repaid cutting fixed costs by over ₩200,000 a month, grants filtered with a pass',
        },
        {
          src: '/images/blog/pickle-50-days/card_04.png',
          alt: 'Card news 4/6, Korean — part 3, scattered memory into one place: Notion 87 files, WorkFlowy 6,100 lines and fifteen years of Evernote into a single Obsidian vault',
        },
        {
          src: '/images/blog/pickle-50-days/card_05.png',
          alt: 'Card news 5/6, Korean — part 4, the seven o’clock routine: 07:00 M’Cheyne reading audio, 07:22 one-page briefing, 07:30 practical English',
        },
        {
          src: '/images/blog/pickle-50-days/card_06.png',
          alt: 'Card news 6/6, Korean — closing: whether something stands beside me, with fifty days, fourteen insurance policies and three note tools cleared',
        },
      ],
    },
  },
  {
    slug: 'dino-engineering',
    id: 'post-dino-engineering',
    date: '2026-10-25',
    url: 'https://blog.naver.com/gisoopa/224453361212',
    ko: {
      archiveLabel: '지난 글',
      title: '창업 교육의 종말? 이제는 AX 엔지니어를 기른다 — DINO Engineering',
      navLabel: 'DINO Engineering',
      tag: 'AX 엔지니어 · DINO Engineering',
      lead: '사업계획서를 잘 쓰는 창업가보다, 데이터를 읽고 AI로 MVP를 만들어 현장에 정착시키는 AX 엔지니어가 필요합니다. MCP·바이브 코딩·LLM 위키까지, 언엑스랩(UnXLab)의 DINO Engineering 프레임워크를 한 장의 구조도로 정리했습니다.',
      summary: [
        '“창업 교육의 종말.” 창업을 그만 가르치자는 말이 아닙니다. 가설에 머무는 사업계획서를 쓰는 법을 가르치는 시대가 끝났다는 뜻입니다. 잘 쓴 계획서는 많았지만, 현장에서 실제로 돌아가는 것은 드물었습니다.',
        '요즘 현장에서 문제를 푸는 사람들은 계획서보다 작동하는 것을 먼저 들고 옵니다. 데이터를 읽고, AI를 도구로 쥐고, 업무 흐름을 자동화로 엮습니다. 그런 사람을 실행형 AX 엔지니어, 즉 현장에 들어가 문제를 끝까지 푸는 FDE(Forward Deployed Engineer)라고 부릅니다.',
      ],
      takeaways: [
        '“창업 교육의 종말”은 창업을 그만 가르치자는 말이 아니라, 가설에 머무는 사업계획서를 쓰는 법을 가르치는 시대가 끝났다는 뜻입니다.',
        '현장에는 계획서보다 작동하는 것을 먼저 들고 오는 실행형 AX 엔지니어(FDE)가 필요하고, DINO Engineering은 발견력·혁신력·연결력·최적화력 네 영역을 제시합니다.',
        '네 영역을 돌리는 엔진은 질문 → 실행 → 검증 → 피드백 → 개선의 Facilitation Loop이며, 가장 무겁게 보는 단어는 ‘자립’ — 엔지니어와 교수자가 떠나도 루프가 돌아야 합니다.',
      ],
      dino: [
        {
          letter: 'D',
          title: 'Discovery (발견력)',
          body: '‘내 생각에는’으로 시작하는 문제 정의를 끊습니다. 현장 인터뷰와 관찰 기록을 질적 데이터로 코딩하고, 공공·상권·리뷰 데이터로 그 목소리를 검증하거나 반박합니다. MCP로 통계 같은 외부 데이터를 AI에 직접 연결합니다.',
        },
        {
          letter: 'I',
          title: 'Innovation (혁신력)',
          body: '가치 제안과 UX를 세운 뒤 바이브 코딩으로 작동하는 첫 버전을 하루 안에 만듭니다. 문법을 배우는 시간이 아니라 무엇을 어떤 순서로 처리할지 설계하는 힘을 기릅니다.',
        },
        {
          letter: 'N',
          title: 'Network (연결력)',
          body: '실험 기록을 옵시디언과 LLM 위키에 연결해 지식망을 만들고, 현장의 사람과 협력기관을 연결해 경험을 공유합니다.',
        },
        {
          letter: 'O',
          title: 'Optimization (최적화력)',
          body: 'API와 워크플로우로 AI·도구·사람을 하나의 작업 체계로 묶습니다. 끝은 성능이 아니라 정착입니다. 현장이 외부 도움 없이 굴릴 수 있을 때까지 인계를 책임집니다.',
        },
      ],
      principleTitle: '가르치지 않고 촉진한다',
      principleBody:
        '네 영역을 계속 돌게 하는 엔진은 질문 → 실행 → 검증 → 피드백 → 개선의 Facilitation Loop입니다. 교수자와 AI는 정답을 건네지 않고, 학습자가 좋은 질문을 만들고 AI의 답을 원문·데이터·현장 성과로 다시 확인하는 습관을 갖도록 돕습니다.',
      quote: '엔지니어와 교수자가 떠나도 루프가 돌아야 한다.',
      closing:
        '가장 무겁게 보는 단어는 ‘자립’입니다. 외부 전문가가 시스템을 깔고 떠나는 방식은 지역에 의존만 남깁니다. 지역의 실무자가 스스로 질문하고 검증하는 힘을 가질 때, 그 지역의 AX는 비로소 오래 갑니다.',
      slides: [
        {
          src: '/images/blog/dino-engineering/cardnews/card_01.png',
          width: 1080,
          height: 1080,
          alt: '카드뉴스 1/6 표지 — 창업 교육의 종말? 이제는 AX 엔지니어를 기른다. 사업계획서 대신 작동하는 것을 먼저 들고 오는 사람 — DINO Engineering 프레임워크. AX ENGINEER · DINO ENGINEERING · 실행형 AX 엔지니어 · FDE · 2026. 10. 25 · 박상혁 교수(경상국립대 / UnXLab). UnXLab · unxlab.org · blog.naver.com/gisoopa, 01 / 06',
        },
        {
          src: '/images/blog/dino-engineering/cardnews/card_02.png',
          width: 1080,
          height: 1080,
          alt: '카드뉴스 2/6 01 · THE SHIFT — 가설에 머무는 계획서의 시대는 끝났다. 기존 창업 교육(잘 쓴 사업계획서 · 가설에만 머무름) → 실행형 AX 엔지니어 FDE(데이터로 읽고 · AI로 MVP · 현장 자동화 정착). “창업을 그만 가르치자는 말이 아니다. 작동하는 것을 먼저 들고 오는 사람을 기르자는 뜻이다.” 잘 쓴 계획서는 많았지만, 현장에서 실제로 돌아가는 것은 드물었습니다.',
        },
        {
          src: '/images/blog/dino-engineering/cardnews/card_03.png',
          width: 1080,
          height: 1080,
          alt: '카드뉴스 3/6 02 · DINO FRAMEWORK — 데이터에서 자동화까지 네 개의 역량. D Discovery 발견력(데이터 → 근거) · I Innovation 혁신력(근거 → 제품) · N Network 연결력(경험 → 지식망) · O Optimization 최적화력(지식 → 자동화). 공통 조건: 검증력(다섯 역량 모두에 적용하는 공통 조건) + 현장력(문제 발견부터 인계까지 책임).',
        },
        {
          src: '/images/blog/dino-engineering/cardnews/card_04.png',
          width: 1080,
          height: 1080,
          alt: '카드뉴스 4/6 03 · HOW IT WORKS — 각 역량은 현장에서 이렇게 움직인다. Discovery: 현장 인터뷰 질적 코딩 + 공공·상권·리뷰 데이터 검증(MCP 외부 데이터 연결). Innovation: 가치 제안·UX → 하루 안에 첫 버전 작동(순서와 구조 설계). Network: 옵시디언·LLM 위키 지식망 + 현장 사람·협력기관 경험 공유(경험 → 지식망). Optimization: API·워크플로우 통합 체계(끝은 성능이 아니라 정착과 인계).',
        },
        {
          src: '/images/blog/dino-engineering/cardnews/card_05.png',
          width: 1080,
          height: 1080,
          alt: '카드뉴스 5/6 04 · FACILITATION LOOP — 가르치지 않고 촉진한다. 5단계 루프: 질문 → 실행 → 검증 → 피드백 → 개선, ↺ 현장 성과가 다음 발견의 데이터가 된다. 핵심 원칙: “교수자와 AI는 정답을 건네지 않는다. 좋은 질문을 만들고 원문·데이터로 다시 확인하는 습관을 돕는다.”',
        },
        {
          src: '/images/blog/dino-engineering/cardnews/card_06.png',
          width: 1080,
          height: 1080,
          alt: '카드뉴스 6/6 05 · CONCLUSION — “엔지니어와 교수자가 떠나도 루프가 돌아야 한다.” 가장 무겁게 보는 단어는 자립 — 외부 시스템 의존 대신, 지역 실무자가 스스로 질문하고 검증하는 힘. 출처: 『로컬은 완성되지 않는다』(2026), 91~93쪽. 전문 읽기 — unxlab.org/ko/blog/dino-engineering/ · 박상혁 교수 · UnXLab · DINO Engineering',
        },
      ],
      related: [
        { href: '/ko/dino/', label: 'DINO 적용 예시' },
        { href: '/ko/blog/data-process-before-ai/', label: '다음 편 — 3분 연구실 EP.02' },
      ],
    },
    en: {
      archiveLabel: 'Earlier post',
      title: 'The end of startup education? Now we train AX engineers — DINO Engineering',
      navLabel: 'DINO Engineering',
      tag: 'AX engineer · DINO Engineering',
      lead: 'What the field needs is not another well-written business plan but an AX engineer who reads data, builds an MVP with AI and makes it stick. MCP, vibe coding and an LLM wiki, drawn as one framework: DINO Engineering.',
      summary: [
        '“The end of startup education.” Not a call to stop teaching entrepreneurship, but a statement that teaching how to write a plan that never leaves its hypothesis is over. Well-written plans were plentiful; plans that actually ran in the field were rare.',
        'The people solving problems now bring something that works before they bring a plan. They read data, hold AI as a tool and weave work into automated flows. Prof. Park calls them hands-on AX engineers — forward deployed engineers who go into the field and carry a problem to the end.',
      ],
      takeaways: [
        '“The end of startup education” does not mean stopping entrepreneurship teaching, but that the era of teaching plans that never leave their hypothesis is over.',
        'The field needs hands-on AX engineers — forward deployed engineers — who bring something that works first; DINO Engineering sets out four areas: Discovery, Innovation, Network and Optimization.',
        'What keeps the four areas turning is the Facilitation Loop — question → execution → verification → feedback → improvement — and the heaviest word is self-reliance: the loop must keep turning after the engineer and the teacher leave.',
      ],
      dino: [
        {
          letter: 'D',
          title: 'Discovery',
          body: 'Break the habit of defining a problem with “I think”. Interview and observation notes are coded as qualitative data, and public, commercial-district and review data confirm or contradict the voice from the field. MCP connects sources such as national statistics directly to the AI.',
        },
        {
          letter: 'I',
          title: 'Innovation',
          body: 'Set the value proposition and the UX, then build a working first version in a day with vibe coding. The skill trained is not syntax but the logic of what to process and in which order.',
        },
        {
          letter: 'N',
          title: 'Network',
          body: 'Use Obsidian and an LLM wiki to link evidence from experiments. Connect local partners and practitioners so they can share the experience behind those records.',
        },
        {
          letter: 'O',
          title: 'Optimization',
          body: 'Wire AI, tools and people into one working system with APIs and workflows. The end is not performance but settlement: handing it over until the field can run it without outside help.',
        },
      ],
      principleTitle: 'Facilitate, do not teach',
      principleBody:
        'What keeps the four areas turning is the Facilitation Loop: question → execution → verification → feedback → improvement. Neither the teacher nor the AI hands over the answer; they help the learner ask better questions and check the AI’s answers against sources, data and field results.',
      quote: 'The loop must keep turning after the engineer and the teacher leave.',
      closing:
        'The heaviest word in this framework is self-reliance. An outside expert who installs a system and leaves leaves only dependence behind. A region’s AX lasts only when its own practitioners can ask and verify for themselves.',
      slides: [
        {
          src: '/images/blog/dino-engineering/cardnews/card_01.png',
          width: 1080,
          height: 1080,
          alt: 'Card news 1/6, Korean — cover: The end of startup education? Now we train AX engineers. People who bring something that works before a business plan — the DINO Engineering framework. AX ENGINEER · DINO ENGINEERING · hands-on AX engineer · FDE · 25 October 2026, Prof. Sanghyeok Park (GNU / UnXLab). Footer: UnXLab · unxlab.org · blog.naver.com/gisoopa, 01 / 06',
        },
        {
          src: '/images/blog/dino-engineering/cardnews/card_02.png',
          width: 1080,
          height: 1080,
          alt: 'Card news 2/6, Korean — 01 THE SHIFT: the era of plans that stay at the hypothesis is over. Existing startup education (a well-written business plan · stays at the hypothesis) → hands-on AX engineer FDE (reads data · MVP with AI · automation settles in the field). “Not a call to stop teaching entrepreneurship — a call to train people who bring something that works first.” Well-written plans were plentiful; what actually ran in the field was rare.',
        },
        {
          src: '/images/blog/dino-engineering/cardnews/card_03.png',
          width: 1080,
          height: 1080,
          alt: 'Card news 3/6, Korean — 02 DINO FRAMEWORK: four capabilities from data to automation. D Discovery (data → evidence) · I Innovation (evidence → product) · N Network (experience → knowledge network) · O Optimization (knowledge → automation). Common conditions: Verification (a requirement across all five capabilities) + Field execution (responsibility from problem discovery to handover).',
        },
        {
          src: '/images/blog/dino-engineering/cardnews/card_04.png',
          width: 1080,
          height: 1080,
          alt: 'Card news 4/6, Korean — 03 HOW IT WORKS: how each capability moves in the field. Discovery: qualitative coding of field interviews + public, commercial-district and review data verification (MCP external data connection). Innovation: value proposition and UX → a working first version within a day (designing order and structure). Network: Obsidian and LLM wiki knowledge network + sharing experience with local people and partner organizations (experience → knowledge network). Optimization: API and workflow integration (the end is not performance but settlement and handover).',
        },
        {
          src: '/images/blog/dino-engineering/cardnews/card_05.png',
          width: 1080,
          height: 1080,
          alt: 'Card news 5/6, Korean — 04 FACILITATION LOOP: facilitate, do not teach. Five-step loop: question → execution → verification → feedback → improvement, with field results becoming data for the next discovery. Core principle: “Neither the teacher nor the AI hands over the answer; they help the learner ask better questions and check the AI’s answers against sources and data.”',
        },
        {
          src: '/images/blog/dino-engineering/cardnews/card_06.png',
          width: 1080,
          height: 1080,
          alt: 'Card news 6/6, Korean — 05 CONCLUSION: “The loop must keep turning after the engineer and the teacher leave.” The heaviest word is self-reliance — instead of depending on outside systems, local practitioners who ask and verify for themselves. Source: The Local Is Never Finished (2026), pp. 91–93. Read the full post — unxlab.org/ko/blog/dino-engineering/ · Prof. Sanghyeok Park · UnXLab · DINO Engineering',
        },
      ],
      related: [
        { href: '/en/dino/', label: 'DINO in practice' },
        { href: '/en/blog/data-process-before-ai/', label: 'Next episode — 3-Minute Lab EP.02' },
      ],
    },
  },
];

/** 개별 페이지 경로 — `/ko/blog/<slug>/` or 목록 `/ko/blog/` */
export const blogHref = (lang: Lang, slug?: string) =>
  slug ? `/${lang}/blog/${slug}/` : `/${lang}/blog/`;

/** 목록 페이지 앵커 경로 — 기존 공유 링크 보존용 */
export const blogAnchorHref = (lang: Lang, post: BlogPost) => `/${lang}/blog/#${post.id}`;

/** 공유 이미지(og:image) — 글이 가진 첫 번째 카드(card_01). 카드가 없으면 undefined(기본 공유 이미지). */
export function blogShareImage(post: BlogPost) {
  const first = post.ko.slides[0];
  if (!first) return undefined;
  const ext = first.src.split('.').pop()?.toLowerCase();
  const type = ext === 'webp' ? 'image/webp' : ext === 'jpg' || ext === 'jpeg' ? 'image/jpeg' : 'image/png';
  return {
    path: first.src,
    alt: post.ko.title,
    width: first.width ?? 1080,
    height: first.height ?? 1350,
    type,
  };
}

/** 목록(최신순) 기준 이전 글(더 오래된 글)·다음 글(더 새로운 글) */
export function blogNeighbors(slug: string): { newer?: BlogPost; older?: BlogPost } {
  const i = blogPosts.findIndex((p) => p.slug === slug);
  if (i < 0) return {};
  return {
    newer: i > 0 ? blogPosts[i - 1] : undefined,
    older: i < blogPosts.length - 1 ? blogPosts[i + 1] : undefined,
  };
}

/** 공통 CTA — 창업대학원 2027 추가모집 */
export const gsbCta = {
  href: { ko: '/ko/academics/entrepreneurship/', en: '/en/academics/entrepreneurship/' },
  label: {
    ko: '창업대학원 2027 추가모집 보기',
    en: '2027 additional intake · Graduate School of Entrepreneurship',
  },
} as const;
