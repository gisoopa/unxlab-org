/**
 * 🎬 박상혁의 3분 강의실 — YouTube 재생목록과 에피소드.
 * 2026-12-30 공개 업로드(상혁 님 승인) · 유튜브 채널 @ParkSangHyeok.
 * 확인: 2026-12-30 게시 완료 화면 + oEmbed(제목·작성자) + 재생목록 페이지(공개·동영상 1개).
 * 홈·블로그 상단 코너, dino-engineering 글 임베드, VideoObject JSON-LD가 이 값을 함께 씁니다.
 */
export interface ThreeMinLabEpisode {
  key: string;
  /** 화면에 보이는 회차 표기 */
  ep: string;
  videoId: string;
  watchUrl: string;
  embedUrl: string;
  schemaEmbedUrl: string;
  thumbnailUrl: string;
  /** 유튜브 게시 시각 (KST) */
  uploadDate: string;
  /** ISO 8601 길이 — 유튜브에 표시된 길이(2:28) */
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

export const threeMinLab = {
  playlistId: 'PLaEx3Hj2BTJ4',
  playlistUrl: 'https://www.youtube.com/playlist?list=PLaEx3Hj2BTJ4',
  name: { ko: '박상혁의 3분 강의실', en: 'Park Sanghyeok’s 3-Minute Classroom' },
  heading: { ko: '박상혁의 3분 강의실', en: 'Park Sanghyeok’s 3-Minute Classroom' },
  episodes: [ep01],
  latest: ep01,
};
