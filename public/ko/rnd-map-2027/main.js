/* 2027 정부 R&D 기회지도 v2 — UnXLab.org (무프레임워크) */
(function () {
  'use strict';

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  var DATA = null, PROGS = [], BY_ID = {}, HAY = {}, SHOWN = 30;
  var state = { q: '', dept: [], month: [], biz: [], flag: [], sort: 'budget' };
  var DEPT_LABEL = { motir: '산업부', mss: '중기부' };
  var FLAG_DEFS = [
    ['신설', function (p) { return p.tags.flags.indexOf('신설') >= 0; }],
    ['증액', function (p) { return p.tags.flags.indexOf('증액') >= 0; }],
    ['대형(신규 300억↑)', function (p) { return p.tags.flags.indexOf('대형') >= 0; }],
    ['PoC', function (p) { return p.tags.flags.indexOf('PoC') >= 0; }],
    ['지역', function (p) { return p.tags.flags.indexOf('지역') >= 0 || (p.tags.region && p.tags.region.length > 0); }],
    ['지정공모', function (p) { return p.tags.flags.indexOf('지정공모') >= 0 || (p.searchText || '').indexOf('지정공모') >= 0; }],
    ['지자체매칭', function (p) { return p.tags.flags.indexOf('지자체매칭') >= 0; }],
    ['비영리·대학', function (p) { return p.tags.bizType.indexOf('대학·연구기관') >= 0 || p.tags.bizType.indexOf('비영리기관') >= 0 || p.tags.bizType.indexOf('대학·연구기관') >= 0; }],
    ['팁스', function (p) { return (p.name + ' ' + (p.parentName || '')).indexOf('팁스') >= 0; }]
  ];

  function norm(s) { return (s || '').normalize('NFC').toLowerCase().replace(/\s+/g, ''); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }
  function fmtEok(n) {
    if (n == null) return '-';
    var v = Math.round(n * 10) / 10;
    return v.toLocaleString('ko-KR', { maximumFractionDigits: 1 }) + '억';
  }
  function track(name, params) {
    try { if (typeof window.gtag === 'function') window.gtag('event', name, params || {}); } catch (e) {}
  }

  function applyText(p) {
    var arr = (p.schedule && p.schedule.apply) || [];
    if (!arr.length) {
      var raw = (p.schedule && p.schedule.raw) || '';
      return raw.indexOf('세부') >= 0 ? '세부 공고 참조' : (p.schedule && p.schedule.applyMonths && p.schedule.applyMonths.length ? p.schedule.applyMonths.join('·') + '월' : '세부 공고 참조');
    }
    var out = arr.map(function (s) {
      var t = String(s).replace(/^\(\d차\)\s*/, '');
      var m = t.match(/^(\d{4})\.(\d{2})(?:~(\d{2})?|~(\d{4})\.(\d{2}))?$/);
      if (!m) return t;
      var y1 = m[1], mo1 = parseInt(m[2], 10);
      if (m[4]) { // cross-year: use 2027 part
        var y2 = m[4], mo2 = parseInt(m[5], 10);
        if (y1 === '2026' && y2 === '2027') return String(mo2);
        if (y1 === '2027') return mo2.toString();
        return mo1 + '~' + mo2;
      }
      if (m[3]) {
        if (y1 !== '2027') return null;
        return (parseInt(m[2], 10) === parseInt(m[3], 10)) ? m[2] : parseInt(m[2], 10) + '~' + parseInt(m[3], 10);
      }
      if (y1 !== '2027') return null;
      return mo1;
    }).filter(Boolean);
    out = out.filter(function (v, i, a) { return a.indexOf(v) === i; });
    if (!out.length) {
      var ms = (p.schedule && p.schedule.applyMonths) || [];
      if (ms.length) return ms.join('·') + '월';
      return String(arr[0]);
    }
    return out.join('·') + '월';
  }

  function perTaskShort(p) {
    var t = (p.budget && p.budget.perTaskText) || '';
    if (!t) return '세부 공고 참조';
    var m = t.match(/^과제당[^,]*/);
    if (m) return m[0].trim();
    return t;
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
        var f = state.flag[j]; var fnd = false;
        for (var k = 0; k < FLAG_DEFS.length; k++) { if (FLAG_DEFS[k][0] === f) { fnd = FLAG_DEFS[k][1](p); break; } }
        if (!fnd) return false;
      }
    }
    return true;
  }

  function sorted(list) {
    var a = list.slice();
    if (state.sort === 'budget') {
      a.sort(function (x, y) { return (y.budget.newEok - x.budget.newEok) || ((y.budget.totalEok || 0) - (x.budget.totalEok || 0)) || x.name.localeCompare(y.name, 'ko'); });
    } else if (state.sort === 'month') {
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

  function curatedLabels() {
    var c = (DATA.meta && DATA.meta.curated) || {};
    var map = {};
    ['q1', 'yearly', 'new', 'budget'].forEach(function (key) {
      (c[key] || []).forEach(function (id) { (map[id] = map[id] || []).push(key); });
    });
    return map;
  }
  var CUR = {};
  var CUR_LABEL = { q1: '1분기 9선', yearly: '연간 15선', new: '신설 12선', budget: '증액 11선' };

  function badgesHtml(p) {
    var b = [];
    b.push('<span class="badge ' + (p.ministryCode === 'motir' ? 'm' : 's') + '">' + (p.ministryCode === 'motir' ? '산업부' : '중기부') + '</span>');
    var fl = p.tags.flags || [];
    if (fl.indexOf('신설') >= 0) b.push('<span class="badge new">신설</span>');
    if (fl.indexOf('증액') >= 0) b.push('<span class="badge up">증액</span>');
    if (fl.indexOf('대형') >= 0) b.push('<span class="badge big">대형</span>');
    if (fl.indexOf('PoC') >= 0) b.push('<span class="badge poc">PoC</span>');
    if (fl.indexOf('지정공모') >= 0) b.push('<span class="badge spec">지정공모</span>');
    if (fl.indexOf('지자체매칭') >= 0) b.push('<span class="badge zone">지자체매칭</span>');
    if (fl.indexOf('지역') >= 0) b.push('<span class="badge reg">지역</span>');
    var biz = p.tags.bizType || [];
    var noProfit = biz.indexOf('비영리기관') >= 0 && biz.indexOf('중소기업') < 0 && biz.indexOf('중견기업') < 0;
    if (noProfit) b.push('<span class="badge np">비영리 전용</span>');
    (CUR[p.id] || []).forEach(function (c) { b.push('<span class="badge cur">' + CUR_LABEL[c] + '</span>'); });
    return b.join('');
  }

  function chipsHtml(p) {
    var out = [];
    (p.tags.tech || []).slice(0, 4).forEach(function (t) { out.push('<span class="tchip"><b>#' + esc(t) + '</b></span>'); });
    if (p.tags.region && p.tags.region.length) out.push('<span class="tchip"><b>지역</b> ' + esc(p.tags.region.join('·')) + '</span>');
    var rate = (p.budget && p.budget.fundingRate) || '';
    if (rate) out.push('<span class="tchip"><b>지원비율</b> ' + esc(rate.length > 34 ? rate.slice(0, 34) + '…' : rate) + '</span>');
    var app = p.eligibility && p.eligibility.applicant;
    if (app) out.push('<span class="tchip"><b>자격</b> ' + esc(app.length > 46 ? app.slice(0, 46) + '…' : app) + '</span>');
    if (p.parentName) out.push('<span class="tchip"><b>세부사업</b> ' + esc(p.parentName) + '</span>');
    return out.join('');
  }

  function cardHtml(p) {
    var b = p.budget || {};
    var nt = b.newTasks;
    var tasksTxt = (nt === null || nt === undefined) ? '' : ('<small>' + (typeof nt === 'number' ? nt.toLocaleString('ko-KR') + '개 과제' : esc(String(nt))) + '</small>');
    return '<article class="card" id="' + esc(p.id) + '" data-id="' + esc(p.id) + '">' +
      '<div class="card-top">' + badgesHtml(p) + '</div>' +
      '<h3 class="card-name">' + esc(p.name) + (p.shortName && p.shortName !== p.name ? '<span class="short">' + esc(p.shortName) + '</span>' : '') + '</h3>' +
      '<p class="card-sum">' + esc(p.summary) + '</p>' +
      '<dl class="nums">' +
        '<div><dt>신규예산 (2027)</dt><dd class="hl">' + fmtEok(b.newEok) + tasksTxt + '</dd></div>' +
        '<div><dt>과제당 한도</dt><dd>' + esc(perTaskShort(p)) + '</dd></div>' +
        '<div><dt>개발기간</dt><dd>' + esc(p.period || '세부 공고 참조') + '</dd></div>' +
        '<div><dt>접수월</dt><dd>' + esc(applyText(p)) + '</dd></div>' +
      '</dl>' +
      '<div class="chips-row">' + chipsHtml(p) + '</div>' +
      '<details class="pdetail" data-id="' + esc(p.id) + '"><summary>상세 보기 — 사업목적·지원분야·신청자격·추진일정·원문 쪽 링크</summary><div class="pbody" data-rendered="0"></div></details>' +
      '</article>';
  }

  function chipsJoin(arr) { return (arr && arr.length) ? arr.join(' · ') : '—'; }

  function detailHtml(p) {
    var b = p.budget || {}, s = p.schedule || {}, e = p.eligibility || {}, src = p.source || {};
    var h = [];
    if (p.purpose) h.push('<div class="pblock"><h4>사업목적</h4><p>' + esc(p.purpose) + '</p></div>');
    if (p.fields && p.fields.length) {
      h.push('<div class="pblock"><h4>지원분야</h4><ul>' + p.fields.map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('') + '</ul></div>');
    }
    // 자격
    var elig = '<div class="pblock"><h4>신청자격</h4><p>' + esc(e.applicant || '—') + '</p>';
    if (e.requirements && e.requirements.length) elig += '<ul style="margin-top:6px">' + e.requirements.map(function (r) { return '<li>' + esc(r) + '</li>'; }).join('') + '</ul>';
    if (e.graduationRule) elig += '<p class="pnote" style="margin-top:6px">졸업제: ' + esc(e.graduationRule) + ' · 동시수행: ' + esc(e.concurrencyRule || '—') + '</p>';
    else if (e.concurrencyRule) elig += '<p class="pnote" style="margin-top:6px">' + esc(e.concurrencyRule) + '</p>';
    elig += '</div>';
    h.push(elig);
    // 조건
    var cond = '<div class="pblock"><h4>지원내용 · 조건</h4><p>' + esc(b.perTaskText || '세부 공고 참조') + '</p>' +
      '<p class="pnote" style="margin-top:4px">지원비율: ' + esc(b.fundingRate || '—') + ' · 개발기간: ' + esc(p.period || '—') + (p.periodMonths ? ' (' + esc(p.periodMonths) + ')' : '') + '</p>' +
      '<p class="pnote">2027 지원규모: ' + esc(b.scaleText || '—') + (b.totalEok ? ' · 전체 ' + fmtEok(b.totalEok) + (b.carryEok ? ' (계속 ' + fmtEok(b.carryEok) + ')' : '') : '') + '</p></div>';
    h.push(cond);
    // 일정
    var rows = [
      ['과제기획', s.plan], ['공고', s.announce], ['접수', s.apply], ['평가', s.evaluate], ['협약·선정', s.start]
    ].filter(function (r) { return r[1] && r[1].length; });
    if (rows.length) {
      h.push('<div class="pblock"><h4>추진일정</h4><div class="ptable-wrap"><table class="ptable"><thead><tr><th>단계</th><th>시기</th></tr></thead><tbody>' +
        rows.map(function (r) { return '<tr><th>' + esc(r[0]) + '</th><td>' + esc(chipsJoin(r[1])) + '</td></tr>'; }).join('') +
        '</tbody></table></div>' + (s.raw ? '<p class="pnote" style="margin-top:6px">원문 일정표: ' + esc(s.raw) + '</p>' : '') + '</div>');
    }
    // 내역사업
    if (p.subPrograms && p.subPrograms.length) {
      h.push('<div class="pblock"><h4>내역사업 구성 (' + p.subPrograms.length + ')</h4><div class="ptable-wrap"><table class="ptable"><thead><tr><th>내역사업</th><th>신규예산</th><th>신규 과제</th></tr></thead><tbody>' +
        p.subPrograms.map(function (sp) {
          var t = sp.newEok ? fmtEok(sp.newEok) : '신규 없음(계속과제만)';
          var k = sp.newTasks ? sp.newTasks.toLocaleString('ko-KR') + '개' : '—';
          return '<tr><td>' + esc(sp.name) + '</td><td>' + esc(t) + '</td><td>' + esc(k) + '</td></tr>';
        }).join('') + '</tbody></table></div></div>');
    }
    // 주의
    if (p.caveats && p.caveats.length) {
      h.push('<div class="pblock pcaveat"><h4>비고 · 주의</h4><ul>' + p.caveats.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ul></div>');
    }
    // 문의처
    if (p.contact) h.push('<div class="pblock"><h4>문의처</h4><p>' + esc(p.contact) + '</p></div>');
    // 원문 링크
    var links = [];
    if (src.noticeUrl) links.push('<a href="' + esc(src.noticeUrl) + '" target="_blank" rel="noopener">공고문 PDF ' + esc(src.noticePage) + '쪽 ↗</a>');
    else if (src.noticePage) links.push('<a href="files/mss-2027-notice.pdf#page=' + esc(src.noticePage) + '" target="_blank" rel="noopener">중기부 공고 PDF ' + esc(src.noticePage) + '쪽 ↗</a>');
    if (src.detailUrl) links.push('<a href="' + esc(src.detailUrl) + '" target="_blank" rel="noopener">상세 안내자료 p.' + esc(src.detailPage) + ' (PDF ' + esc(src.detailPdfPage) + '쪽) ↗</a>');
    if (links.length) h.push('<div class="pblock"><h4>원문 바로가기</h4><div class="plinks">' + links.join('') + '</div></div>');
    return h.join('');
  }

  function renderList(reset) {
    var res = sorted(PROGS.filter(matches));
    var list = $('#list');
    if (reset) SHOWN = 30;
    list.innerHTML = res.slice(0, SHOWN).map(cardHtml).join('');
    var total = PROGS.length;
    $('#countNum').textContent = res.length.toLocaleString('ko-KR');
    $('#countText').textContent = '개 / 전체 ' + total + '개';
    var more = $('#more');
    if (res.length > SHOWN) {
      more.hidden = false;
      more.textContent = '더 보기 (남은 ' + (res.length - SHOWN) + '개)';
    } else { more.hidden = true; }
    var empty = $('#emptyState');
    if (!res.length) {
      empty.hidden = false;
      $('#emptyMsg').textContent = (state.q ? '‘' + state.q + '’' : '선택한 필터') + '에 맞는 사업이 없습니다.';
    } else { empty.hidden = true; }
    $('#resetAll').hidden = !(state.q || state.dept.length || state.month.length || state.biz.length || state.flag.length);
    renderActive();
    syncURL();
    return res.length;
  }

  function renderActive() {
    var box = $('#activeFilters'); if (!box) return;
    var items = [];
    if (state.q) items.push(['q', '검색: ' + state.q]);
    state.dept.forEach(function (d) { items.push(['dept:' + d, DEPT_LABEL[d]]); });
    state.month.forEach(function (m) { items.push(['month:' + m, m + '월 접수']); });
    state.biz.forEach(function (b) { items.push(['biz:' + b, b]); });
    state.flag.forEach(function (f) { items.push(['flag:' + f, f]); });
    box.innerHTML = items.map(function (it) {
      return '<span class="afilter">' + esc(it[1]) + '<button type="button" data-rm="' + esc(it[0]) + '" aria-label="' + esc(it[1]) + ' 필터 해제">×</button></span>';
    }).join('');
  }

  function renderFilters() {
    var box = $('#filters'); if (!box) return;
    var counts = function (fn) { return PROGS.filter(fn).length; };
    var groups = [];
    // 부처
    groups.push(['부처', [
      ['dept', 'motir', '산업부', 88], ['dept', 'mss', '중기부', 34]
    ]]);
    // 접수월 (데이터에 있는 월만)
    var mc = {};
    PROGS.forEach(function (p) { (p.schedule.applyMonths || []).forEach(function (m) { mc[m] = (mc[m] || 0) + 1; }); });
    var months = Object.keys(mc).map(Number).sort(function (a, b) { return a - b; });
    groups.push(['접수월', months.map(function (m) { return ['month', String(m), m + '월', mc[m]]; })]);
    // 기업유형
    var bizDefs = ['중소기업', '중견기업', '대학·연구기관', '비영리기관'];
    groups.push(['기업유형', bizDefs.map(function (b) { return ['biz', b, b, counts(function (p) { return p.tags.bizType.indexOf(b) >= 0; })]; })]);
    // 표시
    groups.push(['표시', FLAG_DEFS.map(function (f) { return ['flag', f[0], f[0], counts(f[1])]; }).filter(function (x) { return x[3] > 0; })]);

    box.innerHTML = groups.map(function (g) {
      var key = g[0], items = g[1];
      var kind = items[0][0];
      return '<div class="fgroup"><span class="flabel">' + esc(key) + '</span><div class="fchips">' +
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

  function quickChips(list, box) {
    box.innerHTML = list.map(function (q) { return '<button type="button" data-q="' + esc(q) + '">' + esc(q) + '</button>'; }).join('');
  }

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
    if (state.q) sp.set('q', state.q);
    if (state.dept.length) sp.set('dept', state.dept.join(','));
    if (state.month.length) sp.set('month', state.month.join(','));
    if (state.biz.length) sp.set('biz', state.biz.join(','));
    if (state.flag.length) sp.set('flag', state.flag.join(','));
    if (state.sort && state.sort !== 'budget') sp.set('sort', state.sort);
    var qs = sp.toString();
    var url = location.pathname + (qs ? '?' + qs : '') + location.hash;
    if (url !== lastUrl) { lastUrl = url; try { history.replaceState(null, '', url); } catch (e) {} }
  }

  var searchTimer = null, trackTimer = null;
  function onQueryInput(val) {
    state.q = val;
    clearTimeout(searchTimer);
    searchTimer = setTimeout(function () {
      var n = renderList(true);
      clearTimeout(trackTimer);
      trackTimer = setTimeout(function () {
        if (state.q.trim()) track('program_search', { search_term: state.q.trim(), results: n });
      }, 500);
    }, 110);
  }

  function bind() {
    var q = $('#q');
    q.value = state.q;
    q.addEventListener('input', function () { onQueryInput(q.value); });
    $('#searchForm').addEventListener('submit', function (ev) {
      ev.preventDefault();
      state.q = q.value; renderList(true);
      var y = $('#programs').getBoundingClientRect().top + window.pageYOffset - 72;
      window.scrollTo({ top: y, behavior: 'smooth' });
      if (state.q.trim()) track('program_search', { search_term: state.q.trim(), results: $('#countNum').textContent });
    });
    var sort = $('#sort'); sort.value = state.sort;
    sort.addEventListener('change', function () { state.sort = sort.value; renderList(false); });

    $('#filters').addEventListener('click', function (ev) {
      var b = ev.target.closest('.chip'); if (!b) return;
      var k = b.getAttribute('data-kind'), v = b.getAttribute('data-val');
      var arr = state[k]; var i = arr.indexOf(v);
      if (i >= 0) arr.splice(i, 1); else arr.push(v);
      updateChipsPressed(); renderList(true);
    });
    $('#activeFilters').addEventListener('click', function (ev) {
      var b = ev.target.closest('button[data-rm]'); if (!b) return;
      var rm = b.getAttribute('data-rm');
      if (rm === 'q') { state.q = ''; q.value = ''; }
      else { var p = rm.split(':'); var k = p[0], v = p.slice(1).join(':'); var arr = state[k]; var i = arr.indexOf(v); if (i >= 0) arr.splice(i, 1); }
      updateChipsPressed(); renderList(true);
    });
    document.addEventListener('click', function (ev) {
      var qb = ev.target.closest('.quick-chips button[data-q]');
      if (qb) {
        state.q = qb.getAttribute('data-q'); q.value = state.q; renderList(true);
        var y = $('#programs').getBoundingClientRect().top + window.pageYOffset - 72;
        window.scrollTo({ top: y, behavior: 'smooth' });
        track('program_search', { search_term: state.q, results: $('#countNum').textContent });
        return;
      }
    });
    var reset = function () {
      state.q = ''; q.value = ''; state.dept = []; state.month = []; state.biz = []; state.flag = [];
      updateChipsPressed(); renderList(true); track('filter_reset', {});
    };
    $('#resetAll').addEventListener('click', reset);
    $('#emptyReset').addEventListener('click', reset);
    $('#more').addEventListener('click', function () { SHOWN += 30; renderList(false); });

    $('#list').addEventListener('toggle', function (ev) {
      var d = ev.target;
      if (!d.classList || !d.classList.contains('pdetail')) return;
      if (!d.open) return;
      var body = d.querySelector('.pbody');
      if (body.getAttribute('data-rendered') === '0') {
        var p = BY_ID[d.getAttribute('data-id')];
        body.innerHTML = detailHtml(p);
        body.setAttribute('data-rendered', '1');
      }
      d.closest('.card').classList.add('is-open');
      track('program_open', { program_id: d.getAttribute('data-id') });
    }, true);
  }

  function renderRules(rules) {
    var box = $('#rulesGrid'); if (!box || !rules) return;
    box.innerHTML = rules.map(function (r) {
      var src = (r.sourceId === 'mss-2026-681' ? '중기부 공고' : '산업부 공고') + ' p.' + r.sourcePage;
      return '<article class="rule"><h3>' + esc(r.title) + '</h3><p>' + esc(r.body) + '</p><p class="src">출처: ' + esc(src) + '</p></article>';
    }).join('');
  }

  function init() {
    fetch('programs.json').then(function (r) { if (!r.ok) throw new Error('programs.json ' + r.status); return r.json(); }).then(function (data) {
      DATA = data; PROGS = data.programs || []; CUR = curatedLabels(); buildIndex();
      readURL();
      renderFilters();
      renderRules(data.rules || []);
      quickChips(['제조암묵지', '팁스', '탄소', '로봇', '반도체', '경남', 'AI'], $('#quickChips'));
      quickChips(['제조암묵지', '팁스', '소재부품', '국가표준', '충남', '탄소'], $('#emptyChips'));
      bind();
      renderList(true);
      var c = (data.meta && data.meta.curated) || {};
      $('#curatedNote').innerHTML = '목록의 <span class="badge cur">1분기 9선</span> · <span class="badge cur">연간 15선</span> · <span class="badge cur">신설 12선</span> · <span class="badge cur">증액 11선</span> 배지는 포스터 8장의 큐레이션에 포함된 사업이라는 뜻입니다. ' + esc(c.note || '');
      // deep link to a program id
      if (location.hash && BY_ID[location.hash.slice(1)]) {
        var el = document.getElementById(location.hash.slice(1));
        if (el) { el.scrollIntoView({ block: 'center' }); var dd = el.querySelector('details'); if (dd) dd.open = true; }
      }
    }).catch(function (err) {
      $('#list').innerHTML = '<div class="empty"><p class="empty-big">세부사업 데이터를 불러오지 못했습니다.</p><p>' + esc(err.message) + ' — 잠시 후 새로고침하거나 <a href="programs.json" style="color:#1e50c4;text-decoration:underline">programs.json</a>을 확인하세요.</p></div>';
      console.error(err);
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
