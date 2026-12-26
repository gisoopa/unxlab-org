/* 2027 정부사업 10초 매칭기 — 화면·URL·GA4 · UnXLab.org (무프레임워크) */
'use strict';
(function () {
  var M = window.Match2027;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  var PROGS = null;
  var state = M.defaultState();
  var shown = 5;            // 지금 펼쳐 보인 카드 수 — TOP 5 → 20 → 40 … → 전체 (20건 상한 없음)
  var notesRendered = false;
  var lastUrl = null;
  var trackTimer = null;
  var copyTimer = null;
  var pulseTimer = null;
  var toastTimer = null;
  var COPY_DEFAULT = null;

  function toast(msg) {
    var el = $('#toast');
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    el.classList.remove('is-show');
    void el.offsetWidth;
    el.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('is-show'); el.hidden = true; }, 4500);
  }

  /** 토스트 즉시 제거 — 타이머 해제 + 클래스·텍스트 초기화 (초기화 버튼 등) */
  function clearToast() {
    clearTimeout(toastTimer);
    toastTimer = null;
    var el = $('#toast');
    if (!el) return;
    el.classList.remove('is-show');
    el.hidden = true;
    el.textContent = '';
  }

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

  var STAGE_SUB = { pre: '', early: '중소기업 R&D 포함', growth: '중소·중견기업 R&D 포함', retry: '', lab: 'R&D 대학·연구기관 포함' };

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
      box.innerHTML = chips.map(function (c) {
        /* 출처 탭 칩은 누르면 즉시 해제(×) — 필터 폼에 보이지 않는 숨은 조건이 남지 않게 */
        if (c.k === 'source') {
          return '<button type="button" class="s-chip s-chip--source s-chip--clear" data-clear-source="1" title="눌러서 출처 탭 해제" aria-label="출처 탭 해제: ' + esc(c.t) + '">' + esc(c.t) + ' <span class="x" aria-hidden="true">×</span></button>';
        }
        return '<span class="s-chip s-chip--' + c.k + '">' + esc(c.t) + '</span>';
      }).join('');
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
    var meta = '<li><span class="meta-k">공고</span><span class="meta-v">' + esc(M.announceText(p)) + '</span></li>' +
      (budget ? '<li><span class="meta-k">예산</span><span class="meta-v">' + esc(budget) + '</span></li>' : '');
    /* R&D가 초기 창업(3년 이내)으로 매칭된 경우 — 신청 가능 대상이 중소기업인 사업 기준이므로 요건 확인 안내 */
    var earlyCond = isRnd && p.st.indexOf('early') >= 0 && state.stage.indexOf('early') >= 0;
    var condNote = earlyCond
      ? '<p class="card-cond"><span aria-hidden="true">ⓘ</span> 초기 창업 매칭: 중소기업 신청 가능 R&D 기준 — 공고별 업력·매출 요건 확인 필요</p>'
      : '';
    return '<article class="card ' + (isRnd ? 'card--rnd' : 'card--sa') + '">' +
      '<div class="card-top"><span class="src-badge src-' + p.src + '">' + esc(badge) + '</span>' + chips + '</div>' +
      '<h3 class="card-name">' + esc(p.name) + '</h3>' +
      '<p class="card-org">' + esc(p.org) + '</p>' +
      '<ul class="card-meta">' + meta + '</ul>' +
      '<p class="card-sum">' + esc(p.text) + '</p>' +
      condNote +
      '<a class="card-link" href="' + esc(p.link) + '" data-pid="' + esc(p.id) + '" data-psrc="' + esc(p.src) + '" aria-label="' + esc(p.name) + ' — 기회지도에서 보기">기회지도에서 보기 →</a>' +
      '</article>';
  }

  /* ───────── 0건 빈 결과 안내 ───────── */
  function renderEmpty(counts) {
    var box = $('#emptyState');
    if (!box) return;
    var srcActive = !!(state.source && state.source !== 'all');
    var html = '';
    if (srcActive) {
      var label = M.LABELS.source[state.source][0];
      html += '<p class="empty-big">' + esc(label) + ' 탭에는 선택한 조건에 맞는 사업이 없습니다.</p>';
      if (counts.all > 0) {
        html += '<p class="empty-lead">전체 출처로 보면 <b>' + counts.all.toLocaleString('ko-KR') + '건</b>이 있어요.</p>' +
          '<button type="button" class="btn-empty btn-empty--primary" data-empty="source-all">전체 출처에서 ' + counts.all.toLocaleString('ko-KR') + '건 보기 →</button>';
      } else {
        html += '<p class="empty-lead">전체 출처로 봐도 조건에 맞는 사업이 없습니다.</p>';
      }
    } else {
      html += '<p class="empty-big">선택한 조건에 맞는 사업이 없습니다.</p>';
    }
    var relax = M.relaxOptions(PROGS, state);
    if (relax.length) {
      html += '<div class="empty-relax">' +
        '<p class="empty-relax-title">' + (srcActive ? '조건 하나를 빼면 (전체 출처 기준)' : '조건 하나만 빼면 이만큼 나와요') + '</p>' +
        '<div class="empty-relax-btns">' + relax.map(function (r) {
          return '<button type="button" class="btn-empty btn-relax" data-empty="relax" data-group="' + r.group + '">' +
            '<span>' + esc(r.label) + ' 빼기</span><b>' + r.count.toLocaleString('ko-KR') + '건</b></button>';
        }).join('') + '</div></div>';
    }
    html += '<button type="button" class="btn-more" id="emptyReset" data-empty="reset">조건 모두 지우기</button>';
    box.innerHTML = html;
  }

  /* ───────── 필터 안내 1줄 — 단계 미분류 N건 / 시기 필터 제외 N건은 '전체'에서만 표시 ───────── */
  function renderNotes() {
    if (!PROGS || notesRendered) return;
    var noStage = 0;
    for (var i = 0; i < PROGS.length; i++) {
      var p = PROGS[i];
      if (!p.st || !p.st.length) noStage++;
    }
    var sn = $('#stageNote');
    if (sn) sn.textContent = noStage ? '단계 미분류 ' + noStage.toLocaleString('ko-KR') + '건은 ‘전체’에서만 표시됩니다' : '';
    /* 시기 필터 제외 건수 — nowMonth·상시 모집 기준 동적 계산 (2026-12-26 v7: 일정 미정 45 + 지난 공고 6 + 공고 없음 1 = 52) */
    var wn = $('#whenNote');
    if (wn) wn.textContent = M.whenNoteText(PROGS);
    notesRendered = true;
  }

  /* ───────── 결과 제목 — 5건 초과 접힘/일부 펼침/전체 펼침에 맞는 문구 ───────── */
  function badgeHtml(total, shownCount) {
    var nf = total.toLocaleString('ko-KR');
    var kf = shownCount.toLocaleString('ko-KR');
    if (total > 5 && shownCount <= 5) return '내 조건 매칭 <strong id="matchTotal">' + nf + '</strong>건 중 <b id="topN">TOP ' + kf + '</b>';
    if (shownCount < total) return '내 조건 매칭 <strong id="matchTotal">' + nf + '</strong>건 중 <b id="topN">' + kf + '</b>건 표시 중';
    return '내 조건 매칭 <strong id="matchTotal">' + nf + '</strong>건 표시 중';
  }

  /* ───────── 전체 렌더 ───────── */
  function render() {
    if (!PROGS) return;
    syncOptions();
    renderNotes();

    var res = M.topPrograms(PROGS, state, PROGS.length);
    var total = res.total;
    var counts = M.sourceCounts(PROGS, state);
    var limit = Math.min(shown, total);
    var list = res.list.slice(0, limit);

    var badge = $('#matchBadge');
    if (badge) badge.innerHTML = badgeHtml(total, list.length);
    /* 실행 버튼 숫자는 항상 전체 출처 기준 — 출처 탭(결과 뷰)이 숨은 조건이 되지 않게 */
    if ($('#execCount')) $('#execCount').textContent = counts.all.toLocaleString('ko-KR');
    if ($('#execBtn')) $('#execBtn').setAttribute('aria-label', '내 조건으로 매칭 보기 — 전체 출처 기준 ' + counts.all.toLocaleString('ko-KR') + '건');

    var cond = M.condSummary(state).map(function (c) { return c.t; });
    var sub;
    if (!cond.length) {
      sub = '조건을 고르지 않아 전체 644건 중 종합 점수 순 (예산 · 공고 임박도 · 지역 일치 합산)으로 보여드립니다. 위에서 탭 4번이면 내 조건으로 좁혀집니다.';
    } else {
      sub = cond.join(' · ') + ' 조건 기준 — TOP 순위는 종합 점수 순 (예산 · 공고 임박도 · 지역 일치 합산)';
    }
    $('#matchSub').textContent = sub;

    renderTabs(counts);
    renderStatus(total);

    var cards = $('#cards');
    if (!total) {
      cards.innerHTML = '';
      renderEmpty(counts);
      $('#emptyState').hidden = false;
    } else {
      $('#emptyState').hidden = true;
      cards.innerHTML = list.map(cardHtml).join('');
    }

    var more = $('#moreBtn'), allB = $('#allBtn'), fold = $('#foldBtn');
    var rest = total - list.length;
    if (more) {
      if (total > 5 && rest > 0) {
        var next = M.nextShowCount(list.length, total);
        var add = next - list.length;
        more.hidden = false;
        more.textContent = list.length < M.PAGE
          ? '더보기 — ' + next.toLocaleString('ko-KR') + '건까지 보기 (남은 ' + rest.toLocaleString('ko-KR') + '건)'
          : (rest <= M.PAGE
            ? '남은 ' + rest.toLocaleString('ko-KR') + '건 더 보기'
            : '+' + add.toLocaleString('ko-KR') + '건 더 보기 (남은 ' + rest.toLocaleString('ko-KR') + '건)');
      } else {
        more.hidden = true;
      }
    }
    if (allB) {
      allB.hidden = !(total > 5 && list.length < total);
      allB.textContent = '전체 ' + total.toLocaleString('ko-KR') + '건 보기';
    }
    if (fold) {
      fold.hidden = !(list.length > 5);
      fold.textContent = 'TOP 5로 접기';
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
      /* 숨은 출처 탭 함정 제거 — 조건 변경으로 선택 중인 출처 탭이 0건이 되면 전체 출처로 자동 복귀 */
      var dropped = PROGS ? M.dropZeroSource(PROGS, state) : null;
      if (dropped) state.source = 'all';
      shown = 5;
      update(true);
      if (dropped) {
        toast('선택한 조건에서는 ' + M.LABELS.source[dropped.dropped][0] + ' 탭 0건이라 전체 출처로 바꿨습니다 — ' + dropped.all.toLocaleString('ko-KR') + '건');
      }
    });

    /* 상단 sticky 바의 출처 칩 × — 누르면 즉시 전체 출처로 */
    $('#statusChips').addEventListener('click', function (e) {
      var b = e.target && e.target.closest ? e.target.closest('[data-clear-source]') : null;
      if (!b || state.source === 'all') return;
      var label = M.LABELS.source[state.source][0];
      state.source = 'all';
      shown = 5;
      update(true);
      var n = PROGS ? M.filterPrograms(PROGS, state).length : 0;
      toast(label + ' 탭을 해제하고 전체 출처로 보여드립니다 — ' + n.toLocaleString('ko-KR') + '건');
    });

    $('#srcTabs').addEventListener('click', function (e) {
      var b = e.target && e.target.closest ? e.target.closest('button.srctab') : null;
      if (!b) return;
      state.source = b.getAttribute('data-source');
      shown = 5;
      update(true);
    });

    /* 더보기 — +20건 누적 확장 (20건 상한 없음). 5 → 20 → 40 → 60 … */
    $('#moreBtn').addEventListener('click', function () {
      var total = PROGS ? M.filterPrograms(PROGS, state).length : 0;
      shown = M.nextShowCount(Math.min(shown, total), total);
      render();
    });
    /* 전체 N건 보기 */
    if ($('#allBtn')) $('#allBtn').addEventListener('click', function () {
      var total = PROGS ? M.filterPrograms(PROGS, state).length : 0;
      shown = total;
      render();
    });
    /* TOP 5로 접기 */
    if ($('#foldBtn')) $('#foldBtn').addEventListener('click', function () {
      shown = 5;
      render();
      var r = $('#results');
      if (r && r.scrollIntoView) r.scrollIntoView({ block: 'start', behavior: 'smooth' });
    });

    function resetAll() {
      state = M.defaultState();
      shown = 5;
      clearToast();
      update(true);
      var s = $('#steps');
      if (s && s.scrollIntoView) s.scrollIntoView({ block: 'start', behavior: 'smooth' });
    }
    $('#resetBtn').addEventListener('click', resetAll);
    $('#execReset').addEventListener('click', resetAll);

    /* 0건 빈 결과 안내 — 전체 출처 보기 / 조건 하나 빼기 / 모두 지우기 */
    $('#emptyState').addEventListener('click', function (e) {
      var b = e.target && e.target.closest ? e.target.closest('[data-empty]') : null;
      if (!b) return;
      var act = b.getAttribute('data-empty');
      if (act === 'reset') { resetAll(); return; }
      if (act === 'source-all') {
        state.source = 'all';
        shown = 5;
        update(true);
        var n1 = PROGS ? M.filterPrograms(PROGS, state).length : 0;
        toast('전체 출처로 전환했습니다 — ' + n1.toLocaleString('ko-KR') + '건');
        return;
      }
      if (act === 'relax') {
        var g = b.getAttribute('data-group');
        if (g && Object.prototype.hasOwnProperty.call(state, g)) state[g] = [];
        state.source = 'all';
        shown = 5;
        update(true);
        var n2 = PROGS ? M.filterPrograms(PROGS, state).length : 0;
        toast((g && M.RELAX_LABELS[g] ? M.RELAX_LABELS[g] + ' 조건을 빼고 ' : '') + '전체 출처에서 보여드립니다 — ' + n2.toLocaleString('ko-KR') + '건');
        var rr = $('#results');
        if (rr && rr.scrollIntoView) rr.scrollIntoView({ block: 'start', behavior: 'smooth' });
      }
    });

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
      var allTotal = PROGS ? M.sourceCounts(PROGS, state).all : 0;
      track('match_2027_exec', { matched: total, all_matched: allTotal, source: state.source });
      try { document.dispatchEvent(new CustomEvent('unxlab:interest', { detail: { action: 'match_2027_exec', matched: total, all_matched: allTotal, source: state.source, page: location.pathname } })); } catch (e) {}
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

    /* 기회지도 3종 세트 가이드 CTA 클릭 추적 */
    document.addEventListener('click', function (e) {
      var a = e.target && e.target.closest ? e.target.closest('a[data-guide-metric]') : null;
      if (!a) return;
      track('match_2027_guide', { guide: a.getAttribute('data-guide-metric') });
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

    fetch('data.json?v=20261227v8').then(function (r) {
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
