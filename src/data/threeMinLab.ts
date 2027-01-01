/**
 * 🎬 박상혁의 3분 강의실 · 3분 연구실 — YouTube 재생목록과 에피소드.
 * EP.01: 2026-12-30 공개(「박상혁의 3분 강의실」 DINO Engineering).
 * EP.02: 2027-01-01 공개(「박상혁의 3분 연구실」 AI는 바뀌고, 데이터와 프로세스는 남는다).
 * 확인: oEmbed(제목·작성자) + 공개 페이지(2027-01-01 게시) + 재생목록 페이지.
 * 홈·블로그 상단 코너, dino-engineering·data-process-before-ai 글 임베드, VideoObject JSON-LD가 이 값을 함께 씁니다.
 */
export interface ThreeMinLabEpisode {
  key: string;
  /** 화면에 보이는 회차 표기 */
  ep: string;
  /** 이 회차가 쓰는 시리즈 이름 — EP.01은 「3분 강의실」, EP.02는 「3분 연구실」 */
  series: { ko: string; en: string };
  videoId: string;
  watchUrl: string;
  embedUrl: string;
  schemaEmbedUrl: string;
  thumbnailUrl: string;
  /** 유튜브 게시 시각 (KST) — 날짜만 확인된 경우 날짜만 적습니다 */
  uploadDate: string;
  /** ISO 8601 길이 — 유튜브에 표시된 길이 */
  duration: string;
  runtime: { ko: string; en: string };
  /** 유튜브에 실제로 올라간 제목 (구조화 데이터 name에 그대로 씁니다) */
  title: string;
  heading: { ko: string; en: string };
  lead: { ko: string; en: string };
  description: { ko: string; en: string };
  iframeTitle: { ko: string; en: string };
  aiVoiceNote: { ko: string; en: string };
}

const ep01: ThreeMinLabEpisode = {
  key: 'ep01-dino',
  ep: 'EP.01',
  series: { ko: '박상혁의 3분 강의실', en: 'Park Sanghyeok’s 3-Minute Classroom' },
  videoId: 'EoqXJ90-60c',
  watchUrl: 'https://youtube.com/shorts/EoqXJ90-60c',
  embedUrl: 'https://www.youtube-nocookie.com/embed/EoqXJ90-60c',
  schemaEmbedUrl: 'https://www.youtube.com/embed/EoqXJ90-60c',
  thumbnailUrl: 'https://i.ytimg.com/vi/EoqXJ90-60c/hqdefault.jpg',
  uploadDate: '2026-12-30T07:35:00+09:00',
  duration: 'PT2M28S',
  runtime: { ko: '2분 28초', en: '2 min 28 sec' },
  title: '창업 교육의 종말? 이제는 AX 엔지니어를 기른다 | 박상혁의 3분 강의실 EP.01 (DINO Engineering)',
  heading: {
    ko: '창업 교육의 종말? 이제는 AX 엔지니어를 기른다',
    en: 'The end of startup education? Now we train AX engineers',
  },
  lead: {
    ko: '카드뉴스 6장의 내용을 2분 28초로 풀어낸 「박상혁의 3분 강의실」 첫 영상입니다. DINO Engineering 프레임워크와 질문 → 실행 → 검증 → 피드백 → 개선의 촉진 루프, 그리고 ‘자립’을 이야기합니다.',
    en: 'The first episode of the 3-Minute Classroom: the six cards told in 2 min 28 sec. It covers the DINO Engineering framework, the facilitation loop — question → execution → verification → feedback → improvement — and self-reliance.',
  },
  description: {
    ko: '「박상혁의 3분 강의실」 EP.01. 창업을 그만 가르치자는 이야기가 아니라, 가설에 머무는 사업계획서를 쓰는 법을 가르치는 시대가 끝났다는 뜻입니다. 현장에서 문제를 푸는 실행형 AX 엔지니어(FDE)를 기르는 DINO Engineering 프레임워크와 촉진 루프를 2분 28초로 정리합니다. 음성은 일레븐랩스로 복제한 본인 목소리(AI 음성 복제)입니다.',
    en: 'Episode 01 of Prof. Park’s 3-Minute Classroom. Not a call to stop teaching entrepreneurship, but a statement that the era of teaching plans that never leave the hypothesis is over. A 2 min 28 sec summary of DINO Engineering — the framework for training hands-on AX engineers (forward deployed engineers) — and its facilitation loop. The narration is an AI clone (ElevenLabs) of Prof. Park’s voice.',
  },
  iframeTitle: {
    ko: '창업 교육의 종말? 이제는 AX 엔지니어를 기른다 — 박상혁의 3분 강의실 EP.01 (DINO Engineering) 유튜브 영상',
    en: 'YouTube video: The end of startup education? Now we train AX engineers — 3-Minute Classroom EP.01 (DINO Engineering)',
  },
  aiVoiceNote: {
    ko: '※ 이 영상의 음성은 일레븐랩스(ElevenLabs)로 복제한 본인 목소리(AI 음성 복제)입니다.',
    en: 'The narration is an AI clone (ElevenLabs) of Prof. Park’s own voice.',
  },
};

const ep02: ThreeMinLabEpisode = {
  key: 'ep02-ax',
  ep: 'EP.02',
  series: { ko: '박상혁의 3분 연구실', en: 'Park Sanghyeok’s 3-Minute Lab' },
  videoId: 'KT1EKF4XcpY',
  watchUrl: 'https://youtube.com/shorts/KT1EKF4XcpY',
  embedUrl: 'https://www.youtube-nocookie.com/embed/KT1EKF4XcpY',
  schemaEmbedUrl: 'https://www.youtube.com/embed/KT1EKF4XcpY',
  thumbnailUrl: 'https://i.ytimg.com/vi/KT1EKF4XcpY/hqdefault.jpg',
  uploadDate: '2027-01-01',
  duration: 'PT2M59S',
  runtime: { ko: '2분 59초', en: '2 min 59 sec' },
  title: 'AI는 바뀌고, 데이터와 프로세스는 남는다 | 박상혁의 3분 연구실 EP.02',
  heading: {
    ko: 'AI는 바뀌고, 데이터와 프로세스는 남는다',
    en: 'AI changes; data and process remain',
  },
  lead: {
    ko: '새 도구를 쫓기 전에 먼저 볼 그림 두 장. AX의 중심은 AI가 아니라 데이터와 프로세스에 있다는 이야기를 슬라이드 35~36장으로 2분 59초에 풀어냅니다. 맨 위 사람, 가운데 데이터와 프로세스, 맨 아래 바뀌는 AI 실행자 — 그리고 검토한 결과물이 다시 데이터가 되는 선순환.',
    en: 'Two slides to see before chasing a new tool. This 2 min 59 sec episode walks through slides 35–36: the centre of AX is not the AI but data and process — people at the top, data and process in the middle, a changing AI executor at the bottom, and the loop in which a reviewed result becomes data again.',
  },
  description: {
    ko: '「박상혁의 3분 연구실」 EP.02. “어떤 AI를 도입해야 하나요?”보다 먼저 볼 그림 두 장입니다. AX의 중심은 AI가 아니라 데이터와 프로세스에 있다는 것 — 맨 위 사람(문제 정의·판단·책임), 가운데 데이터와 프로세스, 맨 아래 계속 바뀌는 AI 실행자. AI가 만든 초안을 사람이 검토해 고치면 그 결과물이 다시 데이터가 되는 선순환과, 슬라이드 36의 한 줄 공식 ‘회사의 실력 = 좋은 데이터 + 좋은 프로세스 + AI 실행 + 사람의 최종 판단’까지 2분 59초로 정리합니다. 음성은 일레븐랩스로 복제한 본인 목소리(AI 음성 복제)입니다.',
    en: 'Episode 02 of Prof. Park’s 3-Minute Lab. Two slides to see before asking “which AI should we adopt?” — the centre of AX is not the AI but data and process: people at the top, who define the problem, judge and take responsibility; data and process in the middle; and an AI executor at the bottom that keeps changing. A 2 min 59 sec walk through the loop in which drafts made by AI, reviewed and corrected by people, become data again, and the one-line formula on slide 36. The narration is an AI clone (ElevenLabs) of Prof. Park’s own voice.',
  },
  iframeTitle: {
    ko: 'AI는 바뀌고, 데이터와 프로세스는 남는다 — 박상혁의 3분 연구실 EP.02 유튜브 영상',
    en: 'YouTube video: AI changes; data and process remain — Park Sanghyeok’s 3-Minute Lab EP.02',
  },
  aiVoiceNote: {
    ko: '※ 이 영상의 음성은 일레븐랩스(ElevenLabs)로 복제한 본인 목소리(AI 음성 복제)입니다.',
    en: 'The narration is an AI clone (ElevenLabs) of Prof. Park’s own voice.',
  },
};

export const threeMinLab = {
  playlistId: 'PLaEx3Hj2BTJ4',
  playlistUrl: 'https://www.youtube.com/playlist?list=PLaEx3Hj2BTJ4',
  /** 재생목록 이름(유튜브 실제 이름) — EP.01이 속한 재생목록 그대로 */
  name: { ko: '박상혁의 3분 강의실', en: 'Park Sanghyeok’s 3-Minute Classroom' },
  heading: { ko: '박상혁의 3분 강의실', en: 'Park Sanghyeok’s 3-Minute Classroom' },
  episodes: [ep01, ep02],
  ep01,
  ep02,
  latest: ep02,
};
