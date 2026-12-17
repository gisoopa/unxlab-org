import { gsb2027 as intake } from '../data/gsb2027';

const start = Date.parse(intake.opensAt);
const close = Date.parse(intake.closesAt);
const docs = Date.parse(intake.documentsCloseAt);
const finalDay = Date.parse(intake.closesAt.slice(0, 10) + 'T00:00:00+09:00');
const ko = document.documentElement.lang.startsWith('ko');
const labels = ko
  ? ['원서접수 예정', '원서접수 중', '오늘 16시 원서접수 마감', '원서접수 마감 · 서류제출 18시까지', '추가모집 접수 종료']
  : ['Applications upcoming', 'Applications open', 'Apply by 16:00 KST today', 'Applications closed · Documents due by 18:00 KST', 'Additional intake closed'];
const all = (sel: string) => document.querySelectorAll<HTMLElement>(sel);
let timer: number;
function refresh() {
  const now = Date.now();
  const times = [start, finalDay, close, docs];
  const phase = times.filter(time => now >= time).length;
  const active = now >= start && now < close;
  const label = labels[phase];
  all('[data-intake-status]').forEach(el => el.textContent = label);
  all('[data-intake-summary]').forEach(el => {
    const date = intake.schedule[0].period[ko ? 'ko' : 'en'];
    el.textContent = phase < 3 ? label + ' · ' + date : label;
  });
  all('[data-apply-link]').forEach(el => el.hidden = !active);
  all('[data-notice-only]').forEach(el => el.hidden = active);
  all('[data-recruit-notice]').forEach(el => {
    el.classList.toggle('btn--primary', !active);
    el.classList.toggle('btn--ghost', active);
  });
  all('[data-hero-admission]').forEach(el => {
    if (!(el instanceof HTMLAnchorElement)) return;
    el.href = active ? intake.applyUrl : '/' + (ko ? 'ko' : 'en') + '/academics/entrepreneurship/#' + intake.anchor;
    el.dataset.admissionMetric = active ? 'apply' : 'detail';
    el.textContent = (ko ? ['2027 창업대학원 추가모집','창업대학원 원서접수','창업대학원 지금 지원하기','서류제출 안내','창업대학원 전형 안내']
      : ['2027 graduate admissions','Apply online','Apply now','Document submission','Graduate admissions'])[phase] + ' →';
  });
  window.clearTimeout(timer);
  if (phase < times.length) timer = window.setTimeout(refresh, Math.min(times[phase] - now + 25, 86400000));
}

if (document.querySelector('[data-intake-status]')) {
  refresh();
  window.addEventListener('pageshow', refresh);
  document.addEventListener('visibilitychange', refresh);
}
