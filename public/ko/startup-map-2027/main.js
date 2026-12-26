/* 2027 창업지원 기회지도 — R&D 지도 v3 미감 계승 + 4×2 포스터 벽 + 즉시 검색 · UnXLab.org (무프레임워크) */
'use strict';
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- icons (same glyph set as R&D map) ---------- */
  var glyphs = {
    book: 'M12 6Q7 3 2 5V20Q7 18 12 21Q17 18 22 20V5Q17 3 12 6V21',
    share: 'M8.5 10.5 16 6M8.5 13.5 16 18M9 12a3 3 0 1 1-6 0a3 3 0 1 1 6 0M21 5a3 3 0 1 1-6 0a3 3 0 1 1 6 0M21 19a3 3 0 1 1-6 0a3 3 0 1 1 6 0',
    down: 'M12 3v12m-5-5 5 5 5-5M4 15v4q0 2 2 2h12q2 0 2-2v-4',
    calendar: 'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2M7 3v4m10-4v4M3 10h18M8 14h1m3 0h1m3 0h1M8 17h1m3 0h1',
    search: 'M18 10.5a7.5 7.5 0 1 1-15 0a7.5 7.5 0 1 1 15 0M16 16l5 5',
    expand: 'M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5',
    info: 'M22 12a10 10 0 1 1-20 0a10 10 0 1 1 20 0M12 11v5m0-9v.4',
    x: 'M5 5l14 14M19 5 5 19',
    prev: 'm15 6-6 6 6 6',
    next: 'm9 6 6 6-6 6',
    plus: 'M5 12h14M12 5v14',
    minus: 'M5 12h14',
    link: 'M10 14l4-4M8 10l-3 3a4.25 4.25 0 0 0 6 6l3-3M16 14l3-3a4.25 4.25 0 0 0-6-6l-3 3'
  };
  $$('[data-ico]').forEach(function (i) {
    i.setAttribute('aria-hidden', 'true');
    i.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="' + glyphs[i.dataset.ico] + '"/></svg>';
  });

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }
  function track(name, params) {
    try { if (typeof window.gtag === 'function') window.gtag('event', name, params || {}); } catch (e) {}
  }

  /* 창업대학원 2027 추가모집 배너 — 메인 사이트와 같은 admissions_click / interest 이벤트로 연결 */
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[data-admission-metric]') : null;
    if (!a) return;
    var action = a.getAttribute('data-admission-metric');
    track('interest', { action: action, page: location.pathname, language: document.documentElement.lang });
    track('admissions_click', { action: action });
  });

  /* 시리즈 전환 탭(R&D ↔ 창업지원) 클릭 추적 */
  $$('.mapswitch a').forEach(function (a) {
    a.addEventListener('click', function () {
      track('map_switch', { from: a.getAttribute('data-map-from') || 'startup', to: a.getAttribute('data-map-to') || 'rnd' });
    });
  });

  /* ---------- poster gallery (8 posters) ---------- */
  var POSTERS = [
    { key: 'overview', hash: 'p-overview', dl: '전체그림', title: '전체 그림 기회지도', sub: '4조 6,943억, 역대 최대',
      detailTitle: '역대 최대 4조 6,943억',
      ps: ['2027년 전체 창업지원 예산(사업예산)은 4조 6,943억 원으로 2026년 3조 4,645억 원보다 1조 2,298억 원(+35.5%) 늘었습니다. 112개 기관, 521개 사업(공식 표기)입니다.',
           '그 가운데 실제로 새로 신청할 수 있는 통합공고 예산(신규 모집)은 3조 7,544억 원(80.0%, 503개 사업·세부공고 511건)이고, 계속 과제·인프라 운영 등 약 9,400억 원(20.0%)은 별도 모집공고가 없습니다.'],
      alt: '전체 그림 기회지도 — 2027 창업지원 예산 4조 6,943억, 역대 최대' },
    { key: 'categories', hash: 'p-categories', dl: '8대분류', title: '8대 분류 기회지도', sub: '정책 목적별 8대 분류',
      detailTitle: '단계와 목적으로 찾는 8대 분류',
      ps: ['2027년 신설된 정책 목적별 8대 분류를 공고예산(신규 모집) 기준으로 재계산했습니다. 건수는 ①예비창업 113 · ②단계별 139 · ④지역 115건 순으로 많지만, 예산은 ⑧금융·R&D에 1조 9,941억 원(53.1%)이 쏠립니다.',
           '공고문에는 분류별 예산 합계표가 없어 첨부 엑셀 522행에서 직접 계산한 값(계산값)입니다. 합계는 3조 7,542억 원으로 공식 3조 7,544억 원과 반올림 오차 내 일치합니다.'],
      alt: '8대 분류 기회지도 — 2027년 신설 정책 목적별 8대 분류 공고예산 분포' },
    { key: 'types', hash: 'p-types', dl: '신청가능예산', title: '신청 가능 예산 기회지도', sub: '신규 모집 3조 7,544억',
      detailTitle: '실제 신청 가능한 돈, 유형 8칸',
      ps: ['통합공고(신규 모집) 예산 3조 7,544억 원을 지원 유형별로 나눴습니다. 융자·보증 1조 8,252억 원(48.6%)과 사업화 1조 4,059억 원(37.4%)이 대부분입니다.',
           '융자·보증은 보조금이 아니라 갚는 돈입니다(창업기업지원자금 1조 6,898억 원). 공고 예정월은 모집공고 게시 예정월이며 신청 마감일이 아닙니다.'],
      alt: '신청 가능 예산 기회지도 — 신규 모집 3조 7,544억, 지원 유형별 8칸' },
    { key: 'big5', hash: 'p-big5', dl: '핵심빅5', title: '핵심 빅5 기회지도', sub: '딥테크·사업화에 돈이 몰린다',
      detailTitle: '빅5 — 딥테크·사업화에 돈이 몰린다',
      ps: ['모두의 창업(사업 4,411억·공고 4,221억), TIPS 투자연계 R&D(6,699억·공고 1,391억)와 사업화(732억), 창업도시(1,700억·공고 1,225억), 초격차 DIPS(1,563억), 창업중심대학(1,082억·공고 877억)을 비교했습니다.',
           '사업화 예산 1조 5,292억 원(+87.6%)의 주역이 빅5이고, 기술개발 8,929억 원 가운데 75%가 팁스 투자연계 R&D입니다. 공고예산과 사업예산을 라벨로 구분해 읽으세요.'],
      alt: '핵심 빅5 기회지도 — 모두의 창업·TIPS·창업도시·초격차 DIPS·창업중심대학' },
    { key: 'calendar', hash: 'p-calendar', dl: '1-3월일정', title: '1~3월 일정 기회지도', sub: '1월이 승부처',
      detailTitle: '1월이 승부처 — 12~3월에 95.7%',
      ps: ['공고 첫 달(first)이 1월인 사업은 85건, 2월 105건, 3월 122건입니다. 12월 22건을 더하면 12~3월 334건에 공고예산 3조 5,916억 원으로 전체 공고예산의 95.7%가 몰립니다.',
           '1월에는 초격차 DIPS·TIPS R&D·초기창업패키지·창업도약패키지·창업중심대학(진주)이, 2월에는 모두의 창업·창업도시·창업중심대학(중기부)이 공고됩니다. 공고 예정월은 접수 기간이 아닙니다.'],
      alt: '1~3월 일정 기회지도 — 12~3월 공고예산 95.7% 집중, 1월 85·2월 105·3월 122건' },
    { key: 'region', hash: 'p-region', dl: '지방정부지도', title: '지방정부 지도 기회지도', sub: '16개 시도 사업예산 비교',
      detailTitle: '지방정부 1,820억 — 어디에 많나',
      ps: ['지방정부 96개 기관·412개 사업의 사업예산은 1,820억 원입니다. 서울 464억 원(25.5%)이 가장 크고 경기 158·전북 131·전남광주 120·제주 113·부산 109·강원 107·경남 102억 원 순입니다.',
           '공고예산(신규 모집) 기준으로는 서울 198억 원·경남 75억 원입니다. 지도는 개략 배치한 타일 지도이며 금액은 사업예산 기준입니다.'],
      alt: '지방정부 지도 기회지도 — 16개 시도 사업예산 비교' },
    { key: 'gyeongnam', hash: 'p-gyeongnam', dl: '경남진주', title: '경남·진주 기회지도', sub: '진주 13개·34.1억, 창업중심대학 18억',
      detailTitle: '경남·진주 — 진주 13개 사업, 창업중심대학 18억이 1월',
      ps: ['경남은 지방정부 57개 사업·사업예산 102.3억 원(공고예산 74.7억 원/42건), 진주시는 13개 사업·사업예산 34.1억 원(공고예산 23.5억 원)입니다.',
           '진주시 1월 공고는 창업중심대학 18억 원(경상국립대학교 산학협력단)이 유일하며, 2월 진주형 창업사관학교 2.95억 원·진주형 1인창조기업 0.8억 원이 뒤를 잇습니다. 5월에는 CES 2028 참가 1.2억 원 등 4건이 공고됩니다.'],
      alt: '경남·진주 기회지도 — 경남 57개·102.3억, 진주 13개·34.1억, 창업중심대학 18억' },
    { key: 'top5', hash: 'p-top5', dl: '1월최우선TOP5', title: '1월 최우선 TOP 5 기회지도', sub: '경남·진주 실행 체크리스트',
      detailTitle: '1월 최우선 TOP 5',
      ps: ['경남·진주 창업자·교수·학생·언엑스랩 관점의 1월 공고 우선순위: ① 창업중심대학(진주시·경상국립대) 18억 ② 초기창업패키지 469.2억 ③ 초격차 DIPS 1,563억 ④ TIPS R&D 1,391억(사업 6,699억)+사업화 732억 ⑤ 창업도약패키지 585억입니다.',
           '2월 미리보기(진주형 창업사관학교·1인창조기업, 창업도시, 창업중심대학 중기부, 민관협력 오픈이노베이션)와 공통 준비물(사업자등록증·재무제표·사업계획서·지식재산·투자유치 현황·사전상담)을 함께 확인하세요.'],
      alt: '1월 최우선 TOP 5 기회지도 — 창업중심대학·초기창업패키지·초격차 DIPS·TIPS·창업도약패키지' }
  ];
  var POSTER_BY_HASH = {};
  POSTERS.forEach(function (p) { POSTER_BY_HASH['#' + p.hash] = p; });

  /* ---------- viewer dialog ---------- */
  var viewer = $('#viewer'), posterImg = $('#poster'), sharing = $('#sharing'), sourceDlg = $('#source');
  var baseTitle = document.title;
  var zoom = 1, current = null;

  function posterOfHash() { return POSTER_BY_HASH[location.hash] || null; }

  function scale(value, reset) {
    reset = reset === true;
    var frame = $('.frame'), mobile = matchMedia('(max-width:720px)').matches;
    var scroller = mobile ? $('.content') : frame;
    var factor = value / zoom;
    var left = (frame.scrollLeft + frame.clientWidth / 2) * factor - frame.clientWidth / 2;
    var top = (scroller.scrollTop + scroller.clientHeight / 2) * factor - scroller.clientHeight / 2;
    zoom = value;
    posterImg.style.width = (100 * zoom) + '%';
    posterImg.style.cursor = zoom > 1 ? 'zoom-out' : 'zoom-in';
    $('#fit').textContent = Math.round(zoom * 100) + '%';
    $('#minus').disabled = zoom <= 1;
    $('#plus').disabled = zoom >= 3;
    frame.scrollLeft = reset ? 0 : left;
    scroller.scrollTop = reset ? 0 : top;
  }

  function render() {
    var p = posterOfHash();
    if (!p) {
      if (viewer.open) viewer.close();
      document.title = baseTitle;
      current = null;
      return;
    }
    current = p;
    var idx = POSTERS.indexOf(p);
    document.title = '2027 창업지원 ' + p.title;
    $('#viewer-title').textContent = p.title;
    $('#position').textContent = (idx + 1) + ' / ' + POSTERS.length;
    $('.step').style.display = POSTERS.length === 1 ? 'none' : 'flex';
    $('#detailTitle').textContent = p.detailTitle;
    var box = $('#detail');
    box.textContent = '';
    p.ps.forEach(function (t) { var el = document.createElement('p'); el.textContent = t; box.appendChild(el); });
    var path = 'assets/' + p.key + '.png';
    posterImg.src = path;
    posterImg.alt = p.alt || (p.title + ' — ' + p.sub);
    $('#save').href = path;
    $('#save').download = '2027_창업지원_기회지도_' + p.dl + '.png';
    if (!viewer.open) { viewer.showModal(); track('poster_open', { poster: p.key }); }
    scale(1, true);
    $('aside').scrollTop = 0;
  }

  function go(n) {
    if (!current) return;
    var idx = (POSTERS.indexOf(current) + n + POSTERS.length) % POSTERS.length;
    history.replaceState(history.state, '', '#' + POSTERS[idx].hash);
    render();
  }

  function closeViewer() {
    if (history.state && history.state.fromGrid) history.back();
    else { history.replaceState(null, '', location.href.split('#')[0]); render(); }
  }

  $$('.pcard').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      var key = btn.getAttribute('data-poster');
      var p = POSTERS.filter(function (x) { return x.key === key; })[0];
      if (!p) return;
      e.preventDefault();
      history.pushState({ fromGrid: true }, '', '#' + p.hash);
      render();
    });
  });

  $('#next').onclick = function () { go(1); };
  $('#prev').onclick = function () { go(-1); };
  $('#plus').onclick = function () { scale(Math.min(3, zoom + 0.25)); };
  $('#minus').onclick = function () { scale(Math.max(1, zoom - 0.25)); };
  $('#fit').onclick = function () { scale(1); };
  posterImg.onclick = function () { scale(zoom > 1 ? 1 : 2); };

  document.addEventListener('keydown', function (e) {
    if (viewer.open && !sharing.open && !sourceDlg.open && zoom === 1 && !e.altKey && !e.metaKey && !e.ctrlKey) {
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    }
  });
  viewer.addEventListener('cancel', function (e) { e.preventDefault(); closeViewer(); });
  $$('dialog').forEach(function (d) {
    var closeBtn = d.querySelector('.close');
    if (closeBtn) closeBtn.onclick = function () { d === viewer ? closeViewer() : d.close(); };
    d.addEventListener('click', function (e) {
      if (e.target !== d) return;
      var r = d.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) {
        if (d === viewer) closeViewer(); else d.close();
      }
    });
  });
  window.addEventListener('popstate', function () { render(); });
  window.addEventListener('hashchange', function () {
    if (!viewer.open || !current || location.hash !== '#' + current.hash) render();
  });

  $('#sources').addEventListener('click', function () { sourceDlg.showModal(); });

  async function share() {
    var url = location.protocol === 'file:' ? 'https://unxlab.org/ko/startup-map-2027/' + location.search + location.hash : location.href;
    if (navigator.share && matchMedia('(pointer:coarse)').matches) {
      try { await navigator.share({ title: document.title, text: document.title, url: url }); return; }
      catch (e) { if (e && e.name === 'AbortError') return; }
    }
    $('#linkName').textContent = document.title;
    $('#url').value = url;
    $('#copy').lastChild.textContent = '링크 복사';
    sharing.showModal();
  }
  $('#share').addEventListener('click', share);
  $('#shareMap').addEventListener('click', share);
  $('#url').addEventListener('click', function () { $('#url').select(); });
  $('#copy').addEventListener('click', async function () {
    var box = $('#url');
    var success = false;
    try { await navigator.clipboard.writeText(box.value); success = true; }
    catch (e) { box.focus(); box.select(); try { success = document.execCommand('copy'); } catch (e2) {} }
    $('#copy').lastChild.textContent = success ? '링크를 복사했습니다' : '선택된 주소를 복사하세요';
    track('share_copy', { copied: success });
  });

  /* ---------- 522 programs: search + cards ---------- */
  var DATA = null, PROGS = [], BY_ID = {}, HAY = {}, CAT_SHORT = {}, SEARCH_SHOWN = 30, BROWSE_SHOWN = 30, browseRendered = false;
  var state = { q: '', cat: [], type: [], region: [], month: [], sort: 'budget', browseSort: 'budget' };
  var MONTH_DEFS = [
    ['2026-12', '26.12월'], ['2027-01', '1월'], ['2027-02', '2월'], ['2027-03', '3월'], ['2027-04', '4월'],
    ['2027-05', '5월'], ['2027-06', '6월'], ['2027-07', '7월'], ['later', '8월 이후'], ['상시', '상시'], ['미정', '미정']
  ];
  var RULES = [
    { title: '공고일은 마감일이 아닙니다', body: '사업 공고일은 세부 모집공고가 게시될 예정월입니다. 통합공고 자체는 신청 창구가 아니며 실제 접수 시작·마감은 K-Startup과 각 기관 세부 모집공고에서 확인하세요.', source: '공고문 p.4' },
    { title: '두 예산 체계를 나눠 봅니다', body: '공고예산(신규 모집) 3조 7,544억 원(80.0%)과 사업예산(전체) 4조 6,943억 원. 카드의 강조 숫자는 공고예산, 회색 보조 숫자는 사업예산입니다.', source: '공고문 p.3 · 보도자료 p.1~3' },
    { title: '521개 사업 vs 엑셀 522행', body: '공식 표기 521개 사업(지방정부 411)과 첨부 엑셀 522행(지방정부 412)이 다릅니다. 헤드라인은 공식 521개, 검색·목록은 첨부 엑셀 522행을 그대로 씁니다.', source: '공고문 p.2 · 첨부 엑셀' },
    { title: '8대 분류(2027년 신설)', body: '정책 목적별 8대 분류입니다. 건수는 공고문 표기, 분류별 예산은 첨부 엑셀 522행에서 재계산한 값(계산값)입니다.', source: '첨부 엑셀 522행' },
    { title: '융자·보증은 갚는 돈', body: '공고예산의 48.6%(1조 8,252억 원)는 보조금이 아닌 융자·보증입니다. 중기부 창업기업지원자금 1조 6,898억 원이 대부분입니다.', source: '공고문 p.3' },
    { title: 'R&D 과제 11건은 R&D 지도로', body: '기술개발(R&D) 유형 11건(공고예산 1,945억 원)은 2027 정부 R&D 기회지도에서 과제 단위로 더 자세히 볼 수 있습니다. 카드의 R&D 과제 배지로 연결됩니다.', source: '중기부 제2026-681호' }
  ];

  function norm(s) { return (s || '').normalize('NFC').toLowerCase().replace(/\s+/g, ''); }
  function fmtEok(n) {
    if (n == null) return '-';
    var v = Math.round(n * 100) / 100;
    return v.toLocaleString('ko-KR', { maximumFractionDigits: 2 }) + '억';
  }
  function rdUrl(p) {
    return '/ko/rnd-map-2027/' + (p.crossQuery ? '?q=' + encodeURIComponent(p.crossQuery) : '');
  }
  function catShort(code) { return CAT_SHORT[code] || ''; }
  function announceShort(p) {
    if (p.announceStatus === '상시' || p.announceStatus === '미정' || p.announceStatus === '27년 없음') return p.announceStatus;
    return p.announceText || (p.announceFirst || '—');
  }
  function orgLine(p) {
    var parts = [];
    if (p.scope === '지방정부') parts.push(p.org + (p.dept ? ' ' + p.dept : ''));
    else parts.push(p.org + (p.dept ? ' ' + p.dept : ''));
    if (p.agency) parts.push(p.agency + (p.agencyDept ? ' ' + p.agencyDept : ''));
    return parts.join(' · ');
  }

  function buildIndex() {
    PROGS.forEach(function (p) {
      BY_ID[p.id] = p;
      HAY[p.id] = norm([p.searchText || '', p.category || '', p.type || '', p.region || '', p.org || '', p.dept || '',
        p.agency || '', p.agencyDept || '', p.name || '', p.noticeName || '', p.announceText || '',
        p.announceStatus || '', (p.tags || []).join(' ')].join(' '));
    });
  }

  function monthMatches(p, m) {
    if (m === '상시' || m === '미정') return p.announceStatus === m;
    if (m === 'later') return typeof p.announceFirst === 'string' && p.announceFirst >= '2027-08';
    if (m === '2026-12') return p.announceFirst === '2026-12';
    return (p.announceMonths || []).indexOf(m) >= 0;
  }

  function matches(p) {
    if (state.q) {
      var toks = state.q.split(/\s+/).map(norm).filter(Boolean);
      for (var i = 0; i < toks.length; i++) { if (HAY[p.id].indexOf(toks[i]) < 0) return false; }
    }
    if (state.cat.length && state.cat.indexOf(p.categoryCode) < 0) return false;
    if (state.type.length && state.type.indexOf(p.type) < 0) return false;
    if (state.region.length) {
      var rg = p.region || '중앙';
      if (state.region.indexOf(rg) < 0) return false;
    }
    if (state.month.length) {
      var ok = state.month.some(function (m) { return monthMatches(p, m); });
      if (!ok) return false;
    }
    return true;
  }

  function monthOrder(p) {
    if (p.announceFirst && /^\d{4}-\d{2}$/.test(p.announceFirst)) return p.announceFirst;
    if (p.announceStatus === '상시') return '9998-01';
    if (p.announceStatus === '미정') return '9998-02';
    return '9999-01';
  }

  function sorted(list, sortKey) {
    var key = sortKey || state.sort;
    var a = list.slice();
    if (key === 'budget') {
      a.sort(function (x, y) { return ((y.budget.noticeEok || 0) - (x.budget.noticeEok || 0)) || ((y.budget.totalEok || 0) - (x.budget.totalEok || 0)) || x.name.localeCompare(y.name, 'ko'); });
    } else if (key === 'month') {
      a.sort(function (x, y) { return monthOrder(x).localeCompare(monthOrder(y)) || ((y.budget.noticeEok || 0) - (x.budget.noticeEok || 0)) || x.name.localeCompare(y.name, 'ko'); });
    } else {
      a.sort(function (x, y) { return x.name.localeCompare(y.name, 'ko'); });
    }
    return a;
  }

  function badgesHtml(p) {
    var b = [];
    if (p.scope === '지방정부') b.push('<span class="badge r">' + esc(p.region || '지방') + (p.regionGroup ? ' · ' + esc(p.regionGroup) : '') + '</span>');
    else b.push('<span class="badge c">중앙부처</span>');
    b.push('<span class="badge cat">' + esc(catShort(p.categoryCode)) + '</span>');
    if (p.crossMap) b.push('<span class="badge rd">R&amp;D 과제</span>');
    if (!p.recruit) b.push('<span class="badge none">공고 없음</span>');
    return b.join('');
  }

  function cardHtml(p, forBrowse) {
    var b = p.budget || {};
    var noticeDd = p.recruit
      ? '<dd class="hl">' + fmtEok(b.noticeEok) + '</dd>'
      : '<dd class="muted">공고 없음</dd>';
    var rd = p.crossMap
      ? '<a class="rdlink" href="' + esc(rdUrl(p)) + '">🧭 R&amp;D 기회지도에서 보기 →</a>'
      : '';
    return '<article class="card"' + (forBrowse ? ' id="' + esc(p.id) + '"' : '') + ' data-id="' + esc(p.id) + '">' +
      '<div class="card-top">' + badgesHtml(p) + '</div>' +
      '<h3 class="card-name">' + esc(p.name) + '</h3>' +
      '<p class="card-org">' + esc(orgLine(p)) + '</p>' +
      '<p class="card-sum">' + esc(p.summary) + '</p>' +
      '<dl class="nums">' +
        '<div><dt>공고예산</dt>' + noticeDd + '</div>' +
        '<div><dt>사업예산</dt><dd>' + fmtEok(b.totalEok) + '</dd></div>' +
        '<div><dt>공고 예정</dt><dd>' + esc(announceShort(p)) + '</dd></div>' +
        '<div><dt>지원 유형</dt><dd>' + esc(p.type || '—') + '</dd></div>' +
      '</dl>' +
      (rd ? rd : '') +
      '<details class="pdetail" data-id="' + esc(p.id) + '"><summary>상세 보기 · 원문</summary><div class="pbody" data-rendered="0"></div></details>' +
      '</article>';
  }

  function detailHtml(p) {
    var b = p.budget || {};
    var h = [];
    var tags = [];
    tags.push('분류: ' + p.category);
    tags.push('유형: ' + p.type);
    if (p.scope === '지방정부') tags.push('지역: ' + p.region + (p.regionGroup ? ' · ' + p.regionGroup : ''));
    else tags.push('소관: 중앙부처');
    (p.tags || []).forEach(function (t) { tags.push('#' + t); });
    h.push('<div class="ptags">' + tags.map(function (t) { return '<span class="ptag">' + esc(t) + '</span>'; }).join('') + '</div>');
    if (p.summary) h.push('<div class="pblock"><h4>사업개요</h4><p>' + esc(p.summary) + '</p></div>');
    if (p.eligibility) h.push('<div class="pblock"><h4>지원대상</h4><p>' + esc(p.eligibility) + '</p></div>');
    if (p.support && p.support !== p.summary) h.push('<div class="pblock"><h4>지원내용</h4><p>' + esc(p.support) + '</p></div>');
    var months = (p.announceMonths || []).join(' · ');
    h.push('<div class="pblock"><h4>공고 예정</h4><p>' + esc(announceShort(p)) + (months ? ' <span class="pnote">(' + esc(months) + ')</span>' : '') + '</p>' +
      '<p class="pnote">사업 공고일은 세부 모집공고 게시 예정월이며 신청 마감일이 아닙니다. 실제 접수 시작·마감은 각 기관의 세부 모집공고를 확인하세요.</p></div>');
    var orgRows = [['소관', p.org + (p.dept ? ' ' + p.dept : '')], ['전문기관', (p.agency || '—') + (p.agencyDept ? ' ' + p.agencyDept : '')]];
    h.push('<div class="pblock"><h4>소관 기관</h4><div class="ptable-wrap"><table class="ptable"><tbody>' +
      orgRows.map(function (r) { return '<tr><th>' + esc(r[0]) + '</th><td>' + esc(r[1]) + '</td></tr>'; }).join('') +
      '</tbody></table></div></div>');
    h.push('<div class="pblock"><h4>예산</h4><p>공고예산(신규 모집) <b>' + (p.recruit ? fmtEok(b.noticeEok) : '공고 없음') + '</b> · 사업예산(전체) <b>' + fmtEok(b.totalEok) + '</b></p>' +
      (b.raw ? '<p class="pnote">원문 표기: ' + esc(b.raw) + '</p>' : '') + '</div>');
    if (p.remarks) h.push('<div class="pblock pcaveat"><h4>비고</h4><ul><li>' + esc(p.remarks) + '</li></ul></div>');
    if (p.crossMap) {
      h.push('<div class="pblock pcross"><h4>R&amp;D 과제로 보기</h4><p>' + esc(p.crossNote || '') + '</p>' +
        '<a href="' + esc(rdUrl(p)) + '">🧭 2027 정부 R&amp;D 기회지도' + (p.crossQuery ? '에서 ‘' + esc(p.crossQuery) + '’ 검색 →' : '에서 보기 →') + '</a></div>');
    }
    h.push('<div class="pblock"><h4>원문 바로가기</h4><div class="plinks">' +
      '<a href="files/mss-2027-startup-notice.pdf" target="_blank" rel="noopener">통합공고 PDF 131쪽 ↗</a>' +
      '<a href="https://www.mss.go.kr/site/smba/ex/bbs/View.do?cbIdx=310&amp;bcIdx=1073556" target="_blank" rel="noopener">공고 페이지 ↗</a>' +
      '</div><p class="pnote" style="margin-top:6px">세부 모집 일정·지원 한도·자부담은 개별 모집공고에서 확정됩니다.</p></div>');
    return h.join('');
  }

  /* ---------- filter chips ---------- */
  function activeFilterCount() { return state.cat.length + state.type.length + state.region.length + state.month.length; }

  function renderFilters() {
    var box = $('#filters'); if (!box) return;
    var cnt = function (fn) { return PROGS.filter(fn).length; };
    var groups = [];
    var cats = (DATA.meta.categories || []).map(function (c) {
      return ['cat', c.code, c.short, cnt(function (p) { return p.categoryCode === c.code; })];
    });
    groups.push(['8대 분류', cats]);
    var types = (DATA.meta.types || []).map(function (t) {
      return ['type', t, t, cnt(function (p) { return p.type === t; })];
    });
    groups.push(['유형', types]);
    var regions = [['region', '중앙', '중앙부처', cnt(function (p) { return !p.region; })]].concat(
      (DATA.meta.regions || []).map(function (r) {
        return ['region', r, r, cnt(function (p) { return p.region === r; })];
      }));
    groups.push(['지역', regions]);
    var months = MONTH_DEFS.map(function (m) {
      return ['month', m[0], m[1], cnt(function (p) { return monthMatches(p, m[0]); })];
    }).filter(function (x) { return x[3] > 0; });
    groups.push(['공고월', months]);

    box.innerHTML = groups.map(function (g) {
      var items = g[1];
      var kind = items[0][0];
      return '<div class="fgroup"><span class="flabel">' + esc(g[0]) + '</span><div class="fchips">' +
        items.map(function (it) {
          var pressed = (state[kind] || []).indexOf(it[1]) >= 0;
          return '<button type="button" class="chip" data-kind="' + esc(kind) + '" data-val="' + esc(it[1]) + '" aria-pressed="' + (pressed ? 'true' : 'false') + '">' + esc(it[2]) + ' <em>' + it[3] + '</em></button>';
        }).join('') + '</div></div>';
    }).join('');
  }

  function updateChipsPressed() {
    $$('#filters .chip').forEach(function (b) {
      var k = b.getAttribute('data-kind'), v = b.getAttribute('data-val');
      b.setAttribute('aria-pressed', state[k].indexOf(v) >= 0 ? 'true' : 'false');
    });
  }

  function filterLabel(k, v) {
    if (k === 'cat') return catShort(v) || v;
    if (k === 'month') { for (var i = 0; i < MONTH_DEFS.length; i++) { if (MONTH_DEFS[i][0] === v) return MONTH_DEFS[i][1] + ' 공고'; } }
    return v;
  }

  function renderActiveFilters() {
    var box = $('#activeFilters'); if (!box) return;
    var items = [];
    ['cat', 'type', 'region', 'month'].forEach(function (k) {
      state[k].forEach(function (v) { items.push([k + ':' + v, filterLabel(k, v)]); });
    });
    box.innerHTML = items.map(function (it) {
      return '<span class="afilter">' + esc(it[1]) + '<button type="button" data-rm="' + esc(it[0]) + '" aria-label="' + esc(it[1]) + ' 필터 해제">×</button></span>';
    }).join('');
  }

  /* ---------- search results ---------- */
  function renderSearch(reset) {
    if (reset) SEARCH_SHOWN = 30;
    var res = sorted(PROGS.filter(matches));
    var q = state.q.trim();
    $('#rqWrap').hidden = !q;
    $('#rq').textContent = q;
    $('#rcount').textContent = res.length.toLocaleString('ko-KR');
    var fc = activeFilterCount();
    $('#rtotal').textContent = (fc ? ' · 필터 ' + fc + '개' : '') + ' / 전체 ' + PROGS.length + '개(첨부 엑셀 522행 · 공식 표기 521개)';

    $('#list').innerHTML = res.slice(0, SEARCH_SHOWN).map(function (p) { return cardHtml(p, false); }).join('');

    var more = $('#more');
    if (res.length > SEARCH_SHOWN) { more.hidden = false; more.textContent = '더 보기 (남은 ' + (res.length - SEARCH_SHOWN) + '개)'; }
    else more.hidden = true;

    var empty = $('#emptyState');
    if (!res.length) {
      empty.hidden = false;
      $('#emptyMsg').textContent = '‘' + q + '’' + (fc ? ' + 선택한 필터' : '') + '에 맞는 창업지원사업이 없습니다.';
    } else empty.hidden = true;

    var fbtn = $('#filterToggle'), fcount = $('#filterCount');
    if (fcount) { fcount.textContent = fc ? ' ' + fc : ''; fcount.hidden = !fc; }
    if (fbtn) fbtn.classList.toggle('has-active', fc > 0);
    var afRow = $('#afRow'); if (afRow) afRow.hidden = fc === 0;
    renderActiveFilters();
    return res.length;
  }

  function showResults(reset) {
    $('#results').hidden = false;
    return renderSearch(reset !== false);
  }
  function hideResults() {
    $('#results').hidden = true;
    $('#filterPanel').hidden = true;
    $('#filterToggle').setAttribute('aria-expanded', 'false');
    $('#list').innerHTML = '';
    $('#afRow').hidden = true;
  }

  /* ---------- browse all 522 (collapsible, below the wall) ---------- */
  function renderBrowse(reset) {
    if (reset) BROWSE_SHOWN = 30;
    var res = sorted(PROGS, state.browseSort);
    $('#browseCount').textContent = res.length.toLocaleString('ko-KR');
    $('#browseList').innerHTML = res.slice(0, BROWSE_SHOWN).map(function (p) { return cardHtml(p, true); }).join('');
    var more = $('#moreBrowse');
    if (res.length > BROWSE_SHOWN) { more.hidden = false; more.textContent = '더 보기 (남은 ' + (res.length - BROWSE_SHOWN) + '개)'; }
    else more.hidden = true;
  }

  /* ---------- URL state (?q=...) ---------- */
  function readURL() {
    var sp = new URLSearchParams(location.search);
    state.q = sp.get('q') || '';
    state.cat = (sp.get('cat') || '').split(',').filter(Boolean);
    state.type = (sp.get('type') || '').split(',').filter(Boolean);
    state.region = (sp.get('region') || '').split(',').filter(Boolean);
    state.month = (sp.get('month') || '').split(',').filter(Boolean);
    state.sort = sp.get('sort') || 'budget';
  }
  var lastUrl = '';
  function syncURL() {
    var sp = new URLSearchParams();
    if (state.q.trim()) {
      sp.set('q', state.q.trim());
      if (state.cat.length) sp.set('cat', state.cat.join(','));
      if (state.type.length) sp.set('type', state.type.join(','));
      if (state.region.length) sp.set('region', state.region.join(','));
      if (state.month.length) sp.set('month', state.month.join(','));
      if (state.sort && state.sort !== 'budget') sp.set('sort', state.sort);
    }
    var qs = sp.toString();
    var url = location.pathname + (qs ? '?' + qs : '') + location.hash;
    if (url !== lastUrl) { lastUrl = url; try { history.replaceState(history.state, '', url); } catch (e) {} }
  }

  /* ---------- bindings ---------- */
  function bind() {
    var q = $('#q'), qClear = $('#qClear');
    var phMq = window.matchMedia('(max-width:600px)');
    function setPlaceholder() { q.placeholder = phMq.matches ? '사업명·키워드 검색 (예: 진주, 팁스)' : '창업지원사업 522개 검색 (예: 진주, 초기창업, 팁스)'; }
    setPlaceholder();
    if (phMq.addEventListener) phMq.addEventListener('change', setPlaceholder); else if (phMq.addListener) phMq.addListener(setPlaceholder);

    q.value = state.q;
    qClear.hidden = !state.q;

    var timer = null, trackTimer = null;
    function flushSearch(trackIt) {
      state.q = q.value;
      qClear.hidden = !q.value;
      var n = showResults(true);
      if (trackIt) {
        clearTimeout(trackTimer);
        trackTimer = setTimeout(function () { if (state.q.trim()) track('program_search', { search_term: state.q.trim(), results: n }); }, 450);
      }
      syncURL();
    }
    function onQueryInput(val) {
      state.q = val;
      qClear.hidden = !val;
      if (!val.trim()) {
        state.cat = []; state.type = []; state.region = []; state.month = [];
        hideResults(); syncURL(); return;
      }
      clearTimeout(timer);
      timer = setTimeout(function () { flushSearch(true); }, 90);
    }
    q.addEventListener('input', function () { onQueryInput(q.value); });
    q.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { clearTimeout(timer); flushSearch(true); q.blur(); }
      else if (e.key === 'Escape') { q.value = ''; onQueryInput(''); }
    });
    qClear.addEventListener('click', function () { clearTimeout(timer); q.value = ''; onQueryInput(''); q.focus(); });

    function closeSearch() {
      clearTimeout(timer);
      q.value = ''; qClear.hidden = true;
      state.q = ''; state.cat = []; state.type = []; state.region = []; state.month = [];
      hideResults(); syncURL(); q.focus();
    }
    $('#searchClose').addEventListener('click', closeSearch);

    var sort = $('#sort'); sort.value = state.sort;
    sort.addEventListener('change', function () { state.sort = sort.value; renderSearch(false); syncURL(); });

    var ft = $('#filterToggle'), fp = $('#filterPanel');
    ft.addEventListener('click', function () {
      var open = fp.hidden;
      fp.hidden = !open;
      ft.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open) track('filter_open', {});
    });
    $('#filters').addEventListener('click', function (ev) {
      var b = ev.target.closest('.chip'); if (!b) return;
      var k = b.getAttribute('data-kind'), v = b.getAttribute('data-val');
      var arr = state[k]; var i = arr.indexOf(v);
      if (i >= 0) arr.splice(i, 1); else arr.push(v);
      updateChipsPressed(); renderSearch(true); syncURL();
    });
    $('#activeFilters').addEventListener('click', function (ev) {
      var b = ev.target.closest('button[data-rm]'); if (!b) return;
      var rm = b.getAttribute('data-rm');
      var idx = rm.indexOf(':');
      var k = rm.slice(0, idx), v = rm.slice(idx + 1);
      var arr = state[k]; var i = arr.indexOf(v); if (i >= 0) arr.splice(i, 1);
      updateChipsPressed(); renderSearch(true); syncURL();
    });
    $('#resetAll').addEventListener('click', function () {
      state.cat = []; state.type = []; state.region = []; state.month = [];
      updateChipsPressed(); renderSearch(true); syncURL(); track('filter_reset', {});
    });
    $('#more').addEventListener('click', function () { SEARCH_SHOWN += 30; renderSearch(false); });

    $('#emptyChips').addEventListener('click', function (ev) {
      var b = ev.target.closest('button[data-q]'); if (!b) return;
      q.value = b.getAttribute('data-q');
      qClear.hidden = false;
      clearTimeout(timer);
      flushSearch(true);
    });

    /* browse */
    var allBox = $('#allPrograms');
    allBox.addEventListener('toggle', function () {
      if (allBox.open && !browseRendered) { browseRendered = true; renderBrowse(true); }
    });
    var sortB = $('#sortBrowse'); sortB.value = state.browseSort;
    sortB.addEventListener('change', function () { state.browseSort = sortB.value; renderBrowse(true); });
    $('#moreBrowse').addEventListener('click', function () { BROWSE_SHOWN += 30; renderBrowse(false); });

    /* lazily render the detail body of a card */
    document.addEventListener('toggle', function (ev) {
      var d = ev.target;
      if (!d || !d.classList || !d.classList.contains('pdetail') || !d.open) return;
      var body = d.querySelector('.pbody');
      if (body && body.getAttribute('data-rendered') === '0') {
        var p = BY_ID[d.getAttribute('data-id')];
        if (p) { body.innerHTML = detailHtml(p); body.setAttribute('data-rendered', '1'); }
      }
      var card = d.closest('.card'); if (card) card.classList.add('is-open');
      track('program_open', { program_id: d.getAttribute('data-id') });
    }, true);

    /* deep link to ?q= from URL */
    if (state.q.trim()) { showResults(true); }
  }

  function renderRules() {
    var box = $('#rulesGrid'); if (!box) return;
    box.innerHTML = RULES.map(function (r) {
      return '<article class="rule"><h3>' + esc(r.title) + '</h3><p>' + esc(r.body) + '</p><p class="src">출처: ' + esc(r.source) + '</p></article>';
    }).join('');
  }

  function seedEmptyChips() {
    var box = $('#emptyChips'); if (!box) return;
    box.innerHTML = ['진주', '초기창업', '팁스', '경남', '모두의 창업', '창업중심대학', 'TIPS', '딥테크'].map(function (q) {
      return '<button type="button" data-q="' + esc(q) + '">' + esc(q) + '</button>';
    }).join('');
  }

  function init() {
    /* poster viewer & dialogs work even before data loads */
    if (posterOfHash()) render();

    fetch('programs.json').then(function (r) { if (!r.ok) throw new Error('programs.json ' + r.status); return r.json(); }).then(function (data) {
      DATA = data; PROGS = data.programs || [];
      (data.meta.categories || []).forEach(function (c) { CAT_SHORT[c.code] = c.short; });
      buildIndex();
      readURL();
      renderFilters();
      renderRules();
      seedEmptyChips();
      bind();

      /* deep links: #p-overview opens the viewer (handled above); #l147 opens browse list at that card */
      if (location.hash && BY_ID[location.hash.slice(1)]) {
        var pid = location.hash.slice(1);
        var allBox = $('#allPrograms');
        if (allBox && !allBox.open) allBox.open = true;
        var blist = sorted(PROGS, state.browseSort);
        var bidx = -1;
        for (var bi = 0; bi < blist.length; bi++) { if (blist[bi].id === pid) { bidx = bi; break; } }
        if (bidx >= BROWSE_SHOWN) BROWSE_SHOWN = bidx + 1;
        browseRendered = true;
        renderBrowse(false);
        var target = document.getElementById(pid);
        if (target) {
          /* 상세를 먼저 펼친 뒤 바로 이동한다. 부드러운 스크롤은 펼침·이미지 로딩 때 중간에 끊긴다. */
          var dd = target.querySelector('details'); if (dd) dd.open = true;
          var userMoved = false;
          ['wheel', 'touchstart', 'keydown', 'mousedown'].forEach(function (ev) {
            window.addEventListener(ev, function () { userMoved = true; }, { once: true, passive: true });
          });
          var jump = function () { if (!userMoved) target.scrollIntoView({ block: 'start', behavior: 'instant' }); };
          jump();
          setTimeout(jump, 100);
          if (document.readyState !== 'complete') window.addEventListener('load', function () { setTimeout(jump, 0); }, { once: true });
        }
      }
    }).catch(function (err) {
      $('#results').hidden = false;
      $('#list').innerHTML = '<div class="empty" style="grid-column:1/-1"><p class="empty-big">사업 데이터를 불러오지 못했습니다.</p><p>' + esc(err.message) + ' — 잠시 후 새로고침하거나 <a href="programs.json" style="color:#0f766e;text-decoration:underline">programs.json</a>을 확인하세요.</p></div>';
      console.error(err);
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
