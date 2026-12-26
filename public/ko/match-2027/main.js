/* 2027 정부사업 10초 매칭기 — 화면·URL·GA4 · UnXLab.org (무프레임워크) */
'use strict';
(function () {
  var M = window.Match2027;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  var PROGS = null;
  var state = M.defaultState();
  var showAll = false;      // TOP 5 → 20건 펼치기
  var lastUrl = null;
  var trackTimer = null;
  var copyTimer = null;
  var pulseTimer = null;
  var COPY_DEFAULT = null;

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }
  function track(name, params) {
    try { if (typeof window.gtag === 'function') window.gtag('event', name, params || {}); } catch (e) {}
  }

  /* ───────── 옵션 버튼 ───────── */
  function optBtn(kind, value, label, sub, extraCls) {
    var mainTxt = label, subTxt = sub || '';
    if (!subTxt) {
      var m = /^(.*?)\s\((.+)\)$/.exec(label);
      if (m) { mainTxt = m[1]; subTxt = m[2]; }
    }
    var inner = '<span class="opt-main">' + esc(mainTxt) + '</span>' + (subTxt ? '<small>' + esc(subTxt) + '</small>' : '');
    return '<button type="button" class="opt' + (subTxt ? '' : ' opt--center') + (extraCls ? ' ' + extraCls : '') + '" data-kind="' + kind + '" data-v="' + esc(value) + '" aria-pressed="false">' + inner + '</button>';
  }

  var STAGE_SUB = { pre: '', early: '', growth: '중소·중견기업 R&D 포함', retry: '', lab: 'R&D 대학·연구기관 포함' };

  function buildOptions() {
    $('#optStage').innerHTML = M.STAGES.map(function (k) { return optBtn('stage', k, M.LABELS.stage[k][0], STAGE_SUB[k] || ''); }).join('');
    $('#optTypes').innerHTML = M.TYPES.map(function (k) {
      var sub = k === 'rnd' ? '산업부·중기부 R&D 122건 포함' : '';
      return optBtn('types', k, M.LABELS.type[k][0], sub);
    }).join('');
    $('#optRegion').innerHTML = M.REGIONS.map(function (k) { return optBtn('region', k, M.LABELS.region[k][0], ''); }).join('');
    $('#optTech').innerHTML = M.TECHS.map(function (k) { return optBtn('tech', k, M.LABELS.tech[k][0], ''); }).join('');
    $('#optWhen').innerHTML = M.WHENS.map(function (k) { return optBtn('when', k, M.LABELS.when[k][0], ''); }).join('');
  }

  /* ───────── 옵션 버튼(모든 그룹 복수 선택 · '전체'는 그룹 비우기) ───────── */
  function syncOptions() {
    $$('#steps .opt').forEach(function (b) {
      var kind = b.getAttribute('data-kind'), v = b.getAttribute('data-v'), on = false;
      if (kind === 'stage') on = state.stage.indexOf(v) >= 0;
      else if (kind === 'types') on = state.types.indexOf(v) >= 0;
      else if (kind === 'region') on = v === 'all' ? state.region.length === 0 : state.region.indexOf(v) >= 0;
      else if (kind === 'tech') on = v === 'all' ? state.tech.length === 0 : state.tech.indexOf(v) >= 0;
      else if (kind === 'when') on = v === 'all' ? state.when.length === 0 : state.when.indexOf(v) >= 0;
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  /** 그룹 배열에서 값 토글(이미 있으면 해제, 없으면 추가) 후 정규 순서로 정리 */
  function toggleIn(list, v, allowed) {
    var next = list.slice();
    var i = next.indexOf(v);
    if (i >= 0) next.splice(i, 1);
    else next.push(v);
    return M.toList(next, allowed);
  }

  /* ───────── 상태 표시(sticky bar) ───────── */
  function renderStatus(total) {
    $('#stepProgress').textContent = M.filledSteps(state) + '/4';
    $('#statusCount').textContent = total.toLocaleString('ko-KR');
    var chips = M.condSummary(state, true);
    var box = $('#statusChips');
    if (!chips.length) {
      box.innerHTML = '<span class="status-empty">아직 선택 없음 — 조건을 고르면 바로 좁혀집니다</span>';
    } else {
      box.innerHTML = chips.map(function (c) { return '<span class="s-chip s-chip--' + c.k + '">' + esc(c.t) + '</span>'; }).join('');
    }
  }

  /* ───────── 출처 탭 ───────── */
  var SRC_TABS = [['all', '전체'], ['startup', '창업지원'], ['motir', '산업부 R&D'], ['mss', '중기부 R&D']];
  function renderTabs(counts) {
    $('#srcTabs').innerHTML = SRC_TABS.map(function (t) {
      var key = t[0], n = counts[key];
      return '<button type="button" class="srctab' + (n === 0 && key !== 'all' ? ' zero' : '') + '" role="tab" data-source="' + key + '" aria-selected="' + (state.source === key ? 'true' : 'false') + '">' +
        esc(t[1]) + ' <span class="cnt">' + n.toLocaleString('ko-KR') + '</span></button>';
    }).join('');
  }

  /* ───────── 결과 카드 ───────── */
  function cardHtml(p) {
    var badge = M.LABELS.srcBadge[p.src];
    var isRnd = p.src === 'rnd_m' || p.src === 'rnd_s';
    var chips = M.chips(p, state).map(function (c) { return '<span class="chip c-' + c.k + '">' + esc(c.t) + '</span>'; }).join('');
    var budget = M.budgetText(p);
    var meta = '<li><span class="meta-k">공고</span><span class="meta-v">' + esc(p.mtxt) + '</span></li>' +
      (budget ? '<li><span class="meta-k">예산</span><span class="meta-v">' + esc(budget) + '</span></li>' : '');
    return '<article class="card ' + (isRnd ? 'card--rnd' : 'card--sa') + '">' +
      '<div class="card-top"><span class="src-badge src-' + p.src + '">' + esc(badge) + '</span>' + chips + '</div>' +
      '<h3 class="card-name">' + esc(p.name) + '</h3>' +
      '<p class="card-org">' + esc(p.org) + '</p>' +
      '<ul class="card-meta">' + meta + '</ul>' +
      '<p class="card-sum">' + esc(p.text) + '</p>' +
      '<a class="card-link" href="' + esc(p.link) + '" data-pid="' + esc(p.id) + '" data-psrc="' + esc(p.src) + '" aria-label="' + esc(p.name) + ' — 기회지도에서 보기">기회지도에서 보기 →</a>' +
      '</article>';
  }

  /* ───────── 전체 렌더 ───────── */
  function render() {
    if (!PROGS) return;
    syncOptions();

    var res = M.topPrograms(PROGS, state, 20);
    var total = res.total;
    var limit = showAll ? 20 : 5;
    var list = res.list.slice(0, Math.min(limit, total));

    $('#matchTotal').textContent = total.toLocaleString('ko-KR');
    $('#topN').textContent = list.length;
    if ($('#execCount')) $('#execCount').textContent = total.toLocaleString('ko-KR');

    var cond = M.condSummary(state).map(function (c) { return c.t; });
    var sub;
    if (!cond.length) {
      sub = '조건을 고르지 않아 전체 644건 중 예산·공고 시기 순으로 보여드립니다. 위에서 탭 4번이면 내 조건으로 좁혀집니다.';
    } else {
      sub = cond.join(' · ') + ' 조건 기준 — TOP 순위는 예산·공고 시기·지역 일치 순';
    }
    $('#matchSub').textContent = sub;

    renderTabs(M.sourceCounts(PROGS, state));
    renderStatus(total);

    var cards = $('#cards');
    if (!total) {
      cards.innerHTML = '';
      $('#emptyState').hidden = false;
    } else {
      $('#emptyState').hidden = true;
      cards.innerHTML = list.map(cardHtml).join('');
    }

    var more = $('#moreBtn');
    if (total > 5) {
      more.hidden = false;
      more.textContent = showAll
        ? '접기 — TOP 5만 보기'
        : '전체 더보기 — 매칭 ' + total.toLocaleString('ko-KR') + '건 중 ' + Math.min(20, total) + '건까지 보기';
    } else {
      more.hidden = true;
    }
  }

  /* ───────── URL 동기화 ───────── */
  function shareURL() {
    var q = M.toQuery(state);
    return location.origin + location.pathname + (q ? '?' + q : '');
  }
  function syncURL() {
    var q = M.toQuery(state);
    var url = location.pathname + (q ? '?' + q : '');
    if (url !== lastUrl) {
      lastUrl = url;
      try { history.replaceState(history.state, '', url); } catch (e) {}
    }
  }

  function scheduleTrack() {
    clearTimeout(trackTimer);
    trackTimer = setTimeout(function () {
      if (!PROGS) return;
      var total = M.filterPrograms(PROGS, state).length;
      var detail = {
        action: 'match_2027',
        stage: state.stage.join(',') || 'all',
        types: state.types.join(',') || 'all',
        region: state.region.join(',') || 'all',
        tech: state.tech.join(',') || 'all',
        when: state.when.join(',') || 'all',
        source: state.source,
        matched: total
      };
      track('interest', detail);
      try { document.dispatchEvent(new CustomEvent('unxlab:interest', { detail: detail })); } catch (e) {}
    }, 650);
  }

  /* 필터 변경 → 즉시 계산(0.1초) + URL + GA4(디바운스) */
  function update(trackIt) {
    render();
    syncURL();
    if (trackIt) scheduleTrack();
  }

  /* ───────── 이벤트 바인딩 ───────── */
  function bind() {
    $('#steps').addEventListener('click', function (e) {
      var b = e.target && e.target.closest ? e.target.closest('button.opt') : null;
      if (!b) return;
      var kind = b.getAttribute('data-kind'), v = b.getAttribute('data-v');
      if (kind === 'stage') {
        state.stage = toggleIn(state.stage, v, M.STAGES);
      } else if (kind === 'types') {
        state.types = toggleIn(state.types, v, M.TYPES);
      } else if (kind === 'region') {
        state.region = v === 'all' ? [] : toggleIn(state.region, v, M.REGIONS);
      } else if (kind === 'tech') {
        state.tech = v === 'all' ? [] : toggleIn(state.tech, v, M.TECHS);
      } else if (kind === 'when') {
        state.when = v === 'all' ? [] : toggleIn(state.when, v, M.WHENS);
      }
      showAll = false;
      update(true);
    });

    $('#srcTabs').addEventListener('click', function (e) {
      var b = e.target && e.target.closest ? e.target.closest('button.srctab') : null;
      if (!b) return;
      state.source = b.getAttribute('data-source');
      showAll = false;
      update(true);
    });

    $('#moreBtn').addEventListener('click', function () {
      showAll = !showAll;
      render();
      if (!showAll) {
        var r = $('#results');
        if (r && r.scrollIntoView) r.scrollIntoView({ block: 'start', behavior: 'smooth' });
      }
    });

    function resetAll() {
      state = M.defaultState();
      showAll = false;
      update(true);
      var s = $('#steps');
      if (s && s.scrollIntoView) s.scrollIntoView({ block: 'start', behavior: 'smooth' });
    }
    $('#resetBtn').addEventListener('click', resetAll);
    $('#emptyReset').addEventListener('click', resetAll);
    $('#execReset').addEventListener('click', resetAll);

    /* 실행 버튼 — 결과 영역으로 부드럽게 스크롤 + 강조 펄스 */
    $('#execBtn').addEventListener('click', function () {
      var r = $('#results');
      if (!r) return;
      if (r.scrollIntoView) r.scrollIntoView({ block: 'start', behavior: 'smooth' });
      r.classList.remove('is-pulse');
      void r.offsetWidth;
      r.classList.add('is-pulse');
      clearTimeout(pulseTimer);
      pulseTimer = setTimeout(function () { r.classList.remove('is-pulse'); }, 1400);
      var total = PROGS ? M.filterPrograms(PROGS, state).length : 0;
      track('match_2027_exec', { matched: total });
      try { document.dispatchEvent(new CustomEvent('unxlab:interest', { detail: { action: 'match_2027_exec', matched: total, page: location.pathname } })); } catch (e) {}
    });

    $('#copyBtn').addEventListener('click', copyLink);

    /* 창업대학원 CTA — 메인 사이트와 같은 admissions_click / interest 이벤트 */
    document.addEventListener('click', function (e) {
      var a = e.target && e.target.closest ? e.target.closest('a[data-admission-metric]') : null;
      if (!a) return;
      var action = a.getAttribute('data-admission-metric');
      track('interest', { action: action, page: location.pathname, language: document.documentElement.lang || 'ko' });
      track('admissions_click', { action: action });
    });

    /* 카드 → 기회지도 딥링크 클릭 추적 */
    document.addEventListener('click', function (e) {
      var a = e.target && e.target.closest ? e.target.closest('a.card-link') : null;
      if (!a) return;
      track('match_2027_open', { program_id: a.getAttribute('data-pid'), source: a.getAttribute('data-psrc') });
    });
  }

  /* ───────── 공유 링크 복사 ───────── */
  function copyFeedback(ok) {
    var btn = $('#copyBtn'), msg = $('#copyMsg');
    var url = shareURL();
    clearTimeout(copyTimer);
    if (ok) {
      btn.classList.add('is-copied');
      btn.innerHTML = '<span aria-hidden="true">✓</span> 복사됨!';
      msg.classList.remove('is-err');
      msg.textContent = '링크를 복사했습니다 — 같은 조건으로 접속하면 이 결과가 그대로 열립니다. ' + url;
      track('interest', { action: 'match_2027_copy', stage: state.stage.join(',') || 'all', types: state.types.join(',') || 'all', region: state.region.join(',') || 'all', tech: state.tech.join(',') || 'all', when: state.when.join(',') || 'all', source: state.source });
      try { document.dispatchEvent(new CustomEvent('unxlab:interest', { detail: { action: 'match_2027_copy', page: location.pathname } })); } catch (e2) {}
    } else {
      msg.classList.add('is-err');
      msg.textContent = '자동 복사가 막혀 있습니다. 주소창에서 직접 복사해 주세요: ' + url;
    }
    copyTimer = setTimeout(function () {
      btn.classList.remove('is-copied');
      btn.innerHTML = COPY_DEFAULT;
    }, 2600);
  }

  function legacyCopy(text) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '-999px';
      document.body.appendChild(ta);
      ta.select();
      var ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch (e) { return false; }
  }

  function copyLink() {
    var url = shareURL();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(function () { copyFeedback(true); }, function () { copyFeedback(legacyCopy(url)); });
    } else {
      copyFeedback(legacyCopy(url));
    }
  }

  /* ───────── 시작 ───────── */
  function init() {
    COPY_DEFAULT = $('#copyBtn').innerHTML;
    buildOptions();
    bind();
    state = M.parseQuery(location.search);
    lastUrl = location.pathname + location.search;
    syncOptions();
    renderStatus(0);

    fetch('data.json').then(function (r) {
      if (!r.ok) throw new Error('data.json ' + r.status);
      return r.json();
    }).then(function (data) {
      PROGS = data.programs || [];
      render();
      /* 공유 링크(?조건)로 들어오면 결과를 바로 보여준다 */
      if (location.search && M.toQuery(state)) {
        var res = $('#results');
        if (res && res.scrollIntoView) {
          requestAnimationFrame(function () { res.scrollIntoView({ block: 'start', behavior: 'auto' }); });
        }
      }
    }).catch(function (err) {
      $('#matchSub').textContent = '데이터를 불러오지 못했습니다 — 잠시 후 새로고침해 주세요. (' + err.message + ')';
      console.error(err);
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
}());
