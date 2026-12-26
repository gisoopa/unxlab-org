/* 2027 정부 R&D 기회지도 v3 — 원본 미감 복원 + 4×2 포스터 벽 + 즉시 검색 · UnXLab.org (무프레임워크) */
'use strict';
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- icons (original glyph set) ---------- */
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

  /* 시리즈 전환 탭(창업지원 ↔ R&D) 클릭 추적 */
  $$('.mapswitch a').forEach(function (a) {
    a.addEventListener('click', function () {
      track('map_switch', { from: a.getAttribute('data-map-from') || 'rnd', to: a.getAttribute('data-map-to') || 'startup' });
    });
  });

  /* 창업대학원 2027 추가모집 배너 — 메인 사이트와 같은 admissions_click / interest 이벤트로 연결 */
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[data-admission-metric]') : null;
    if (!a) return;
    var action = a.getAttribute('data-admission-metric');
    track('interest', { action: action, page: location.pathname, language: document.documentElement.lang });
    track('admissions_click', { action: action });
  });

  /* ---------- poster gallery (8 original posters) ---------- */
  var POSTERS = [
    { key: 'year', hash: 'p-year', dl: '연간', title: '연간 일정 기회지도', sub: '주요 사업 15개 접수 일정',
      detailTitle: '1월부터 연말까지',
      ps: ['1~8월에 접수를 계획한 사업 15개를 월별로 비교하세요. 같은 사업의 다음 접수 차수도 함께 표시했습니다.', '9~10월은 일부 사업의 선정 예정 시기입니다. 11~12월에는 내년 과제에 필요한 협력사와 예산을 미리 정해 두세요.'],
      alt: '연간 일정 기회지도 — 2027년 주요 사업 15선 접수 일정과 과제당 한도·신규 과제 수' },
    { key: 'q1', hash: 'p-q1', dl: '1분기', title: '1분기 일정 기회지도', sub: '1~3월 접수 예정 사업 9개',
      detailTitle: '연초에 준비할 사업',
      ps: ['1월에는 기술이전사업화, TRL 점프업, 구매연계·상생협력 접수를 준비하세요. 2월에는 수출지향형, 3월에는 제조 멀티 AI 에이전트 시범연구를 검토할 수 있습니다.', '중기부 사업은 과제당 지원 한도, 산업부 사업은 신규 과제 수를 기준으로 비교했습니다.'],
      alt: '1분기 일정 기회지도 — 1~3월 접수 예정 사업 9개' },
    { key: 'company', hash: 'p-company', dl: '기업유형별', title: '기업 유형별 기회지도', sub: '스타트업·중소기업·중견기업',
      detailTitle: '우리 기업에 맞는 사업',
      ps: ['스타트업은 창업성장기술개발과 팁스, 중소기업은 수요처와 수출 실적에 맞는 사업, 중견기업은 연구인력 채용과 상생혁신 사업부터 살펴보세요.', '스타트업도 중소기업 요건을 충족하면 두 항목을 함께 검토할 수 있습니다.'],
      alt: '기업 유형별 기회지도 — 스타트업·중소기업·중견기업' },
    { key: 'tech', hash: 'p-tech', dl: '기술분야별', title: '기술 분야별 기회지도', sub: 'AI · 로봇 · 반도체 · 바이오 등',
      detailTitle: '기술별 신규과제 예산',
      ps: ['AI, 로봇, 반도체, 바이오, 배터리, 탄소감축 분야의 11개 사업과 세부 내역을 비교하세요.', '기재된 금액은 사업별 신규과제 예산입니다. 한 기업이 받을 수 있는 한도는 세부 공고에서 확인하세요.'],
      alt: '기술 분야별 기회지도 — AI·로봇·반도체·바이오·배터리·탄소감축 11선' },
    { key: 'team', hash: 'p-team', dl: '컨소시엄', title: '컨소시엄 기회지도', sub: '산학연 협력 후보 15곳',
      detailTitle: '누구와 함께 준비할까',
      ps: ['제조 AI, 로봇, 반도체, 의료기기, 배터리 사업별로 기업과 대학, 연구기관이 나눠 맡을 수 있는 역할을 제안합니다.', '15곳은 공개된 기술 역량을 바탕으로 고른 후보입니다. 참여 의사와 자격은 확인되지 않았습니다.'],
      alt: '컨소시엄 기회지도 — 산업부 주요 사업 5개와 산학연 협력 후보 15곳' },
    { key: 'region', hash: 'p-region', dl: '지역별', title: '지역별 기회지도', sub: '권역별 특화산업과 지원사업',
      detailTitle: '사업장 소재지로 찾기',
      ps: ['5극3특 성장엔진 프로젝트의 7개 권역별 지원 분야와 비수도권 14개 시도의 지역혁신클러스터 특화산업을 비교하세요.', '지역혁신클러스터는 주관·참여기관 모두 지정 단지 안에 있어야 합니다. 수도권 기업도 검토할 수 있는 중기부 사업을 함께 담았습니다.'],
      alt: '지역별 기회지도 — 5극3특 7개 권역과 지역혁신클러스터 14개 시도' },
    { key: 'new', hash: 'p-new', dl: '신설사업', title: '신설 사업 기회지도', sub: '2027년 새로 생긴 사업 12개',
      detailTitle: '2027년 처음 편성된 사업',
      ps: ['산업부 8개와 중기부 4개 사업을 추렸습니다. 5극3특 성장엔진 프로젝트는 7개 권역을 한 사업으로 집계했습니다.', '풀스택 AI팩토리 예산은 통합공고에 913억 원, 예산 확정 자료에 923억 원으로 기재돼 두 금액을 함께 표시했습니다.'],
      alt: '신설 사업 기회지도 — 2027년 새로 생긴 사업 12선' },
    { key: 'budget', hash: 'p-budget', dl: '예산증액', title: '예산 증액 기회지도', sub: '2026년 대비 증액 사업 11개',
      detailTitle: '예산이 크게 늘어난 사업',
      ps: ['2026년 본예산과 비교해 2027년 지원 규모가 100억 원 이상 또는 30% 이상 증가한 사업 중 신규과제 예산이 있는 사업을 골랐습니다.', '신설 사업은 제외했습니다. 새로 지원할 과제를 찾을 때는 증가율과 함께 신규과제 예산도 확인하세요.'],
      alt: '예산 증액 기회지도 — 2026년 대비 증액 사업 11선' }
  ];
  var POSTER_BY_HASH = {};
  POSTERS.forEach(function (p) { POSTER_BY_HASH['#' + p.hash] = p; });

  /* ---------- viewer dialog (EXACT original behaviour) ---------- */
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
    document.title = '2027 정부 R&D ' + p.title;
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
    $('#save').download = '2027_정부_RnD_기회지도_' + p.dl + '.png';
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
    var url = location.protocol === 'file:' ? 'https://unxlab.org/ko/rnd-map-2027/' + location.search + location.hash : location.href;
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

  /* ---------- 122 programs: search + cards ---------- */
  var DATA = null, PROGS = [], BY_ID = {}, HAY = {}, SEARCH_SHOWN = 30, BROWSE_SHOWN = 30, browseRendered = false;
  var state = { q: '', dept: [], month: [], biz: [], flag: [], sort: 'budget', browseSort: 'budget' };
  var DEPT_LABEL = { motir: '산업부', mss: '중기부' };
  var FLAG_DEFS = [
    ['신설', function (p) { return p.tags.flags.indexOf('신설') >= 0; }],
    ['증액', function (p) { return p.tags.flags.indexOf('증액') >= 0; }],
    ['대형(신규 300억↑)', function (p) { return p.tags.flags.indexOf('대형') >= 0; }],
    ['PoC', function (p) { return p.tags.flags.indexOf('PoC') >= 0; }],
    ['지역', function (p) { return p.tags.flags.indexOf('지역') >= 0 || (p.tags.region && p.tags.region.length > 0); }],
    ['지정공모', function (p) { return p.tags.flags.indexOf('지정공모') >= 0 || (p.searchText || '').indexOf('지정공모') >= 0; }],
    ['지자체매칭', function (p) { return p.tags.flags.indexOf('지자체매칭') >= 0; }],
    ['비영리·대학', function (p) { return p.tags.bizType.indexOf('대학·연구기관') >= 0 || p.tags.bizType.indexOf('비영리기관') >= 0; }],
    ['팁스', function (p) { return (p.name + ' ' + (p.parentName || '')).indexOf('팁스') >= 0; }]
  ];

  function norm(s) { return (s || '').normalize('NFC').toLowerCase().replace(/\s+/g, ''); }
  function fmtEok(n) {
    if (n == null) return '-';
    var v = Math.round(n * 10) / 10;
    return v.toLocaleString('ko-KR', { maximumFractionDigits: 1 }) + '억';
  }
  function relUrl(u) { return String(u || '').replace('https://unxlab.org/ko/rnd-map-2027/', ''); }

  function applyText(p) {
    var arr = (p.schedule && p.schedule.apply) || [];
    if (!arr.length) {
      var raw = (p.schedule && p.schedule.raw) || '';
      return raw.indexOf('세부') >= 0 ? '세부 공고 참조' : (p.schedule && p.schedule.applyMonths && p.schedule.applyMonths.length ? p.schedule.applyMonths.join('·') + '월' : '세부 공고 참조');
    }
    var nums = [], others = [];
    arr.forEach(function (s) {
      var t = String(s).replace(/^\(\d차\)\s*/, '');
      var m = t.match(/^(\d{4})\.(\d{2})(?:~(\d{2})?|~(\d{4})\.(\d{2}))?$/);
      if (!m) { others.push(t); return; }
      var y1 = m[1], mo1 = parseInt(m[2], 10);
      if (m[4]) {
        var y2 = m[4], mo2 = parseInt(m[5], 10);
        if (y1 === '2026' && y2 === '2027') nums.push(String(mo2));
        else if (y1 === '2027') nums.push(mo2.toString());
        else nums.push(mo1 + '~' + mo2);
        return;
      }
      if (m[3]) {
        if (y1 !== '2027') return;
        nums.push((parseInt(m[2], 10) === parseInt(m[3], 10)) ? m[2] : parseInt(m[2], 10) + '~' + parseInt(m[3], 10));
        return;
      }
      if (y1 !== '2027') return;
      nums.push(mo1.toString());
    });
    var uniq = function (a) { return a.filter(function (v, i, x) { return x.indexOf(v) === i; }); };
    nums = uniq(nums); others = uniq(others);
    var monthTxt = nums.length ? nums.join('·') + '월' : '';
    if (monthTxt && others.length) return monthTxt + ' · ' + others.join(' · ');
    if (monthTxt) return monthTxt;
    if (others.length) return others.join(' · ');
    var ms = (p.schedule && p.schedule.applyMonths) || [];
    if (ms.length) return ms.join('·') + '월';
    return String(arr[0]);
  }

  function perTaskShort(p) {
    var t = (p.budget && p.budget.perTaskText) || '';
    if (!t) return '세부 공고 참조';
    var s = t.replace(/^과제당\s*/, '').split(/[,—(]/)[0].replace(/[\s·\/]+$/, '').trim();
    if (!s) s = '세부 공고 참조';
    if (s.length > 16) {
      var cut = s.slice(0, 17);
      var sp = cut.lastIndexOf(' ');
      if (sp >= 8) cut = cut.slice(0, sp);
      s = cut.replace(/[\s·\/]+$/, '') + '…';
    }
    return s;
  }

  function buildIndex() {
    PROGS.forEach(function (p) {
      BY_ID[p.id] = p;
      HAY[p.id] = norm(p.searchText || '');
    });
  }

  function matches(p) {
    if (state.q) {
      var toks = state.q.split(/\s+/).map(norm).filter(Boolean);
      for (var i = 0; i < toks.length; i++) { if (HAY[p.id].indexOf(toks[i]) < 0) return false; }
    }
    if (state.dept.length && state.dept.indexOf(p.ministryCode) < 0) return false;
    if (state.month.length) {
      var ms = p.schedule.applyMonths || [];
      var ok = state.month.some(function (m) { return ms.indexOf(Number(m)) >= 0; });
      if (!ok) return false;
    }
    if (state.biz.length) {
      var okb = state.biz.some(function (b) { return p.tags.bizType.indexOf(b) >= 0; });
      if (!okb) return false;
    }
    if (state.flag.length) {
      for (var j = 0; j < state.flag.length; j++) {
        var f = state.flag[j], fnd = false;
        for (var k = 0; k < FLAG_DEFS.length; k++) { if (FLAG_DEFS[k][0] === f) { fnd = FLAG_DEFS[k][1](p); break; } }
        if (!fnd) return false;
      }
    }
    return true;
  }

  function sorted(list, sortKey) {
    var key = sortKey || state.sort;
    var a = list.slice();
    if (key === 'budget') {
      a.sort(function (x, y) { return (y.budget.newEok - x.budget.newEok) || ((y.budget.totalEok || 0) - (x.budget.totalEok || 0)) || x.name.localeCompare(y.name, 'ko'); });
    } else if (key === 'month') {
      a.sort(function (x, y) {
        var mx = (x.schedule.applyMonths || []).length ? Math.min.apply(null, x.schedule.applyMonths) : 99;
        var my = (y.schedule.applyMonths || []).length ? Math.min.apply(null, y.schedule.applyMonths) : 99;
        return (mx - my) || (y.budget.newEok - x.budget.newEok) || x.name.localeCompare(y.name, 'ko');
      });
    } else {
      a.sort(function (x, y) { return x.name.localeCompare(y.name, 'ko'); });
    }
    return a;
  }

  function isNonProfitOnly(p) {
    var biz = p.tags.bizType || [];
    return biz.indexOf('비영리기관') >= 0 && biz.indexOf('중소기업') < 0 && biz.indexOf('중견기업') < 0;
  }

  function badgesHtml(p) {
    var b = [];
    b.push('<span class="badge ' + (p.ministryCode === 'motir' ? 'm' : 's') + '">' + (p.ministryCode === 'motir' ? '산업부' : '중기부') + '</span>');
    var fl = p.tags.flags || [];
    if (fl.indexOf('신설') >= 0) b.push('<span class="badge new">신설</span>');
    else if (isNonProfitOnly(p)) b.push('<span class="badge np">비영리 전용</span>');
    return b.join('');
  }

  function cardHtml(p, forBrowse) {
    var b = p.budget || {};
    var nt = b.newTasks;
    var tasksTxt = (nt === null || nt === undefined) ? '' : ('<small>' + (typeof nt === 'number' ? nt.toLocaleString('ko-KR') + '개 과제' : esc(String(nt))) + '</small>');
    return '<article class="card"' + (forBrowse ? ' id="' + esc(p.id) + '"' : '') + ' data-id="' + esc(p.id) + '">' +
      '<div class="card-top">' + badgesHtml(p) + '</div>' +
      '<h3 class="card-name">' + esc(p.name) + (p.shortName && p.shortName !== p.name ? '<span class="short">' + esc(p.shortName) + '</span>' : '') + '</h3>' +
      '<p class="card-sum">' + esc(p.summary) + '</p>' +
      '<dl class="nums">' +
        '<div><dt>신규예산</dt><dd class="hl">' + fmtEok(b.newEok) + tasksTxt + '</dd></div>' +
        '<div><dt>과제당 한도</dt><dd>' + esc(perTaskShort(p)) + '</dd></div>' +
        '<div><dt>기간</dt><dd>' + esc(p.period || '세부 공고 참조') + '</dd></div>' +
        '<div><dt>접수월</dt><dd>' + esc(applyText(p)) + '</dd></div>' +
      '</dl>' +
      '<details class="pdetail" data-id="' + esc(p.id) + '"><summary>상세 보기 · 원문 PDF ↗</summary><div class="pbody" data-rendered="0"></div></details>' +
      '</article>';
  }

  function chipsJoin(arr) { return (arr && arr.length) ? arr.join(' · ') : '—'; }

  function detailHtml(p) {
    var b = p.budget || {}, s = p.schedule || {}, e = p.eligibility || {}, src = p.source || {};
    var h = [];
    var tags = [];
    (p.tags.tech || []).forEach(function (t) { tags.push('#' + t); });
    if (p.tags.region && p.tags.region.length) tags.push('지역: ' + p.tags.region.join('·'));
    (p.tags.bizType || []).forEach(function (t) { tags.push(t); });
    if (p.tags.flags && p.tags.flags.length) tags.push('표시: ' + p.tags.flags.join(' · '));
    if (p.parentName) tags.push('모사업: ' + p.parentName);
    if (tags.length) h.push('<div class="ptags">' + tags.map(function (t) { return '<span class="ptag">' + esc(t) + '</span>'; }).join('') + '</div>');
    if (p.purpose) h.push('<div class="pblock"><h4>사업목적</h4><p>' + esc(p.purpose) + '</p></div>');
    if (p.fields && p.fields.length) {
      h.push('<div class="pblock"><h4>지원분야</h4><ul>' + p.fields.map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('') + '</ul></div>');
    }
    var elig = '<div class="pblock"><h4>신청자격</h4><p>' + esc(e.applicant || '—') + '</p>';
    if (e.requirements && e.requirements.length) elig += '<ul style="margin-top:6px">' + e.requirements.map(function (r) { return '<li>' + esc(r) + '</li>'; }).join('') + '</ul>';
    if (e.graduationRule) elig += '<p class="pnote" style="margin-top:6px">졸업제: ' + esc(e.graduationRule) + ' · 동시수행: ' + esc(e.concurrencyRule || '—') + '</p>';
    else if (e.concurrencyRule) elig += '<p class="pnote" style="margin-top:6px">' + esc(e.concurrencyRule) + '</p>';
    elig += '</div>';
    h.push(elig);
    var cond = '<div class="pblock"><h4>지원내용 · 조건</h4><p>' + esc(b.perTaskText || '세부 공고 참조') + '</p>' +
      '<p class="pnote" style="margin-top:4px">지원비율: ' + esc(b.fundingRate || '—') + ' · 개발기간: ' + esc(p.period || '—') + (p.periodMonths ? ' (' + esc(p.periodMonths) + ')' : '') + '</p>' +
      '<p class="pnote">2027 지원규모: ' + esc(b.scaleText || '—') + (b.totalEok ? ' · 전체 ' + fmtEok(b.totalEok) + (b.carryEok ? ' (계속 ' + fmtEok(b.carryEok) + ')' : '') : '') + '</p></div>';
    h.push(cond);
    var rows = [
      ['과제기획', s.plan], ['공고', s.announce], ['접수', s.apply], ['평가', s.evaluate], ['협약·선정', s.start]
    ].filter(function (r) { return r[1] && r[1].length; });
    if (rows.length) {
      h.push('<div class="pblock"><h4>추진일정</h4><div class="ptable-wrap"><table class="ptable"><thead><tr><th>단계</th><th>시기</th></tr></thead><tbody>' +
        rows.map(function (r) { return '<tr><th>' + esc(r[0]) + '</th><td>' + esc(chipsJoin(r[1])) + '</td></tr>'; }).join('') +
        '</tbody></table></div>' + (s.raw ? '<p class="pnote" style="margin-top:6px">원문 일정표: ' + esc(s.raw) + '</p>' : '') + '</div>');
    }
    if (p.subPrograms && p.subPrograms.length) {
      h.push('<div class="pblock"><h4>내역사업 구성 (' + p.subPrograms.length + ')</h4><div class="ptable-wrap"><table class="ptable"><thead><tr><th>내역사업</th><th>신규예산</th><th>신규 과제</th></tr></thead><tbody>' +
        p.subPrograms.map(function (sp) {
          var t = sp.newEok ? fmtEok(sp.newEok) : '신규 없음(계속과제만)';
          var k = sp.newTasks ? sp.newTasks.toLocaleString('ko-KR') + '개' : '—';
          return '<tr><td>' + esc(sp.name) + '</td><td>' + esc(t) + '</td><td>' + esc(k) + '</td></tr>';
        }).join('') + '</tbody></table></div></div>');
    }
    if (p.caveats && p.caveats.length) {
      h.push('<div class="pblock pcaveat"><h4>비고 · 주의</h4><ul>' + p.caveats.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ul></div>');
    }
    if (p.contact) h.push('<div class="pblock"><h4>문의처</h4><p>' + esc(p.contact) + '</p></div>');
    var links = [];
    if (src.noticeUrl) links.push('<a href="' + esc(relUrl(src.noticeUrl)) + '" target="_blank" rel="noopener">공고문 PDF ' + esc(src.noticePage) + '쪽 ↗</a>');
    else if (src.noticePage) links.push('<a href="files/mss-2027-notice.pdf#page=' + esc(src.noticePage) + '" target="_blank" rel="noopener">중기부 공고 PDF ' + esc(src.noticePage) + '쪽 ↗</a>');
    if (src.detailUrl) links.push('<a href="' + esc(relUrl(src.detailUrl)) + '" target="_blank" rel="noopener">상세 안내자료 p.' + esc(src.detailPage) + ' (PDF ' + esc(src.detailPdfPage) + '쪽) ↗</a>');
    if (links.length) h.push('<div class="pblock"><h4>원문 바로가기</h4><div class="plinks">' + links.join('') + '</div></div>');
    return h.join('');
  }

  /* ---------- filter chips ---------- */
  function activeFilterCount() { return state.dept.length + state.month.length + state.biz.length + state.flag.length; }

  function renderFilters() {
    var box = $('#filters'); if (!box) return;
    var cnt = function (fn) { return PROGS.filter(fn).length; };
    var groups = [];
    groups.push(['부처', [
      ['dept', 'motir', '산업부', cnt(function (p) { return p.ministryCode === 'motir'; })],
      ['dept', 'mss', '중기부', cnt(function (p) { return p.ministryCode === 'mss'; })]
    ]]);
    var mc = {};
    PROGS.forEach(function (p) { (p.schedule.applyMonths || []).forEach(function (m) { mc[m] = (mc[m] || 0) + 1; }); });
    var months = Object.keys(mc).map(Number).sort(function (a, b) { return a - b; });
    groups.push(['접수월', months.map(function (m) { return ['month', String(m), m + '월', mc[m]]; })]);
    groups.push(['기업유형', ['중소기업', '중견기업', '대학·연구기관', '비영리기관'].map(function (b) {
      return ['biz', b, b, cnt(function (p) { return p.tags.bizType.indexOf(b) >= 0; })];
    })]);
    groups.push(['표시', FLAG_DEFS.map(function (f) { return ['flag', f[0], f[0], cnt(f[1])]; }).filter(function (x) { return x[3] > 0; })]);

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

  function renderActiveFilters() {
    var box = $('#activeFilters'); if (!box) return;
    var items = [];
    state.dept.forEach(function (d) { items.push(['dept:' + d, DEPT_LABEL[d]]); });
    state.month.forEach(function (m) { items.push(['month:' + m, m + '월 접수']); });
    state.biz.forEach(function (b) { items.push(['biz:' + b, b]); });
    state.flag.forEach(function (f) { items.push(['flag:' + f, f]); });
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
    $('#rtotal').textContent = (fc ? ' · 필터 ' + fc + '개' : '') + ' / 전체 ' + PROGS.length + '개';

    $('#list').innerHTML = res.slice(0, SEARCH_SHOWN).map(function (p) { return cardHtml(p, false); }).join('');

    var more = $('#more');
    if (res.length > SEARCH_SHOWN) { more.hidden = false; more.textContent = '더 보기 (남은 ' + (res.length - SEARCH_SHOWN) + '개)'; }
    else more.hidden = true;

    var empty = $('#emptyState');
    if (!res.length) {
      empty.hidden = false;
      $('#emptyMsg').textContent = '‘' + q + '’' + (fc ? ' + 선택한 필터' : '') + '에 맞는 세부사업이 없습니다.';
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

  /* ---------- browse all 122 (collapsible, below the wall) ---------- */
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
    state.dept = (sp.get('dept') || '').split(',').filter(Boolean);
    state.month = (sp.get('month') || '').split(',').filter(Boolean);
    state.biz = (sp.get('biz') || '').split(',').filter(Boolean);
    state.flag = (sp.get('flag') || '').split(',').filter(Boolean);
    state.sort = sp.get('sort') || 'budget';
  }
  var lastUrl = '';
  function syncURL() {
    var sp = new URLSearchParams();
    if (state.q.trim()) {
      sp.set('q', state.q.trim());
      if (state.dept.length) sp.set('dept', state.dept.join(','));
      if (state.month.length) sp.set('month', state.month.join(','));
      if (state.biz.length) sp.set('biz', state.biz.join(','));
      if (state.flag.length) sp.set('flag', state.flag.join(','));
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
    function setPlaceholder() { q.placeholder = phMq.matches ? '사업명·키워드 검색' : '세부사업 122개 검색 (예: 제조암묵지, 팁스, 로봇)'; }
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
        state.dept = []; state.month = []; state.biz = []; state.flag = [];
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
      state.q = ''; state.dept = []; state.month = []; state.biz = []; state.flag = [];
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
      var parts = rm.split(':'); var k = parts[0], v = parts.slice(1).join(':');
      var arr = state[k]; var i = arr.indexOf(v); if (i >= 0) arr.splice(i, 1);
      updateChipsPressed(); renderSearch(true); syncURL();
    });
    $('#resetAll').addEventListener('click', function () {
      state.dept = []; state.month = []; state.biz = []; state.flag = [];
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

  function renderRules(rules) {
    var box = $('#rulesGrid'); if (!box || !rules) return;
    box.innerHTML = rules.map(function (r) {
      var src = (r.sourceId === 'mss-2026-681' ? '중기부 공고' : '산업부 공고') + ' p.' + r.sourcePage;
      return '<article class="rule"><h3>' + esc(r.title) + '</h3><p>' + esc(r.body) + '</p><p class="src">출처: ' + esc(src) + '</p></article>';
    }).join('');
  }

  function seedEmptyChips() {
    var box = $('#emptyChips'); if (!box) return;
    box.innerHTML = ['팁스', '제조암묵지', '로봇', '반도체', 'AI', '배터리', '충남', '탄소'].map(function (q) {
      return '<button type="button" data-q="' + esc(q) + '">' + esc(q) + '</button>';
    }).join('');
  }

  function init() {
    /* poster viewer & dialogs work even before data loads */
    if (posterOfHash()) render();

    fetch('programs.json').then(function (r) { if (!r.ok) throw new Error('programs.json ' + r.status); return r.json(); }).then(function (data) {
      DATA = data; PROGS = data.programs || [];
      buildIndex();
      readURL();
      renderFilters();
      renderRules(data.rules || []);
      seedEmptyChips();
      bind();

      /* deep links: #p-year opens the viewer (handled above); #motir-01 opens browse list at that card */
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
      $('#list').innerHTML = '<div class="empty" style="grid-column:1/-1"><p class="empty-big">세부사업 데이터를 불러오지 못했습니다.</p><p>' + esc(err.message) + ' — 잠시 후 새로고침하거나 <a href="programs.json" style="color:#1e50c4;text-decoration:underline">programs.json</a>을 확인하세요.</p></div>';
      console.error(err);
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
