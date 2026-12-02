import { durations, keyFor, material, objective, questionsFor, sets } from '../content/catalog.mjs';
import { skills } from '../content/roadmap.mjs';
import { dueReviews, emptyState, extendReviews, latest, newSession, nextReview, saveSession, secondsLeft, storageKey, validateState, wordCount } from './domain.mjs';
import { coachView, coachingReport, dashboard, mockList, num, reviewView, weekList, weekView } from './views.mjs';
import { examIntro, examResult, examWork } from './exam-view.mjs';
import { loadRecording, startRecording, storeRecording } from './recorder.mjs';

const main = document.querySelector('main');
const track = document.querySelector('#track');
const status = document.querySelector('#status');
const labels = { home: 'داشبورد', roadmap: 'رودمپ هفتگی', mocks: 'آزمون‌های آزمایشی', review: 'مرور خطاها', coach: 'گزارش کوچینگ' };
let state = emptyState();
let active = null;
let partDeadline = null;
let audioBusy = null;
let recorder = null;
let recordingUrl = null;
let recordingMemory = null;
let routeVersion = 0;

function message(text) {
  status.hidden = !text;
  status.textContent = text;
}

try {
  const stored = localStorage.getItem(storageKey);
  if (stored) {
    const parsed = JSON.parse(stored);
    if (validateState(parsed)) state = parsed;
    else message('نسخهٔ ذخیره‌شده قابل خواندن نیست. می‌توانی فایل پشتیبان خودت را در گزارش کوچینگ وارد کنی.');
  }
} catch {
  message('ذخیرهٔ مرورگر در دسترس نیست. قبل از بستن صفحه یک فایل پشتیبان بگیر.');
}

function persist() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
    return true;
  } catch {
    message('فضای ذخیره‌سازی مرورگر در دسترس نیست. برای این جلسه خروجی JSON بگیر.');
    return false;
  }
}

function locateExam(id, skill, uid) {
  const sessionKey = keyFor(state.track, id, skill);
  const session = uid
    ? state.sessions[sessionKey]?.find(item => item.uid === uid && item.finished !== null)
    : latest(state, id, skill);
  return { id, skill, sessionKey, session, content: material(state.track, id, skill) };
}

function updateNav(page) {
  document.querySelector('#location').textContent = labels[page] ?? labels.home;
  document.querySelectorAll('[data-nav]').forEach(anchor => {
    if (anchor.dataset.nav === page) anchor.setAttribute('aria-current', 'page');
    else anchor.removeAttribute('aria-current');
  });
  const count = dueReviews(state, Date.now()).length;
  const bubble = document.querySelector('#due-count');
  bubble.hidden = count === 0;
  bubble.textContent = num(count);
}

function render({ focus = false, scroll = false } = {}) {
  if (location.hash === '#content') {
    main.focus();
    return;
  }
  routeVersion++;
  main.querySelectorAll('audio').forEach(audio => audio.pause());
  stopRecording();
  if (recordingUrl) URL.revokeObjectURL(recordingUrl);
  recordingUrl = null;
  active = null;
  partDeadline = null;
  audioBusy = null;
  track.value = state.track;
  const [route, part, skill, uid] = location.hash.slice(1).split('/');
  let page = route;
  let view;

  if (route === 'exam' && Object.hasOwn(sets, part) && Object.hasOwn(skills, skill)) {
    page = 'mocks';
    active = locateExam(part, skill, uid);
    if (uid && !active.session) {
      view = '<div class="panel">این نتیجه در داده‌های مرورگر پیدا نشد. <a href="#mocks">همهٔ Mockها</a></div>';
    } else if (!active.session) {
      view = examIntro(state, active);
    } else {
      if (!active.session.finished && secondsLeft(active.session.deadline) === 0) finish(active);
      view = active.session.finished ? examResult(state, active) : examWork(active);
    }
  } else if (route === 'week' && /^([1-9]|1[0-2])$/.test(part)) {
    page = 'roadmap';
    view = weekView(state, Number(part));
  } else {
    const views = { roadmap: weekList, mocks: mockList, review: reviewView, coach: coachView };
    if (!Object.hasOwn(views, route)) page = 'home';
    view = (views[page] ?? dashboard)(state);
  }

  document.title = `${labels[page]} | IELTS Mastery`;
  main.innerHTML = view;
  updateNav(page);
  updateClock();
  updateCount();
  if (active?.skill === 'speaking' && active.session) void showRecording(active.session.uid);
  if (scroll) window.scrollTo(0, 0);
  if (focus) main.focus({ preventScroll: true });
}

function clockText(seconds) {
  return `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;
}

function updateClock() {
  if (!active?.session || active.session.finished) return;
  const left = secondsLeft(active.session.deadline);
  const clock = document.querySelector('#timer');
  if (!clock) return;
  clock.textContent = clockText(left);
  if (left === 0) {
    finish(active);
    message('زمان آزمون تمام شد و پاسخ‌های فعلی ثبت شدند.');
    render({ focus: true, scroll: true });
    return;
  }
  if (partDeadline) {
    const sub = secondsLeft(partDeadline);
    const timer = document.querySelector('#part-timer');
    if (timer) timer.textContent = sub ? clockText(sub) : 'Time is up';
    if (sub === 0) partDeadline = null;
  }
}

function updateCount() {
  const target = document.querySelector('#count');
  if (!target || !active?.session) return;
  const total = active.session.answers.length;
  const attempted = active.session.answers.filter(item => item.trim().length > 0).length;
  target.textContent = active.skill === 'speaking' ? 'زمان کل جلسه' : `${num(attempted)} از ${num(total)} پاسخ`;
}

function begin(exam) {
  const pending = latest(state, exam.id, exam.skill);
  if (pending && pending.finished === null) {
    location.hash = `#exam/${exam.id}/${exam.skill}`;
    return;
  }
  const count = objective(exam.skill) ? questionsFor(exam.content).length : exam.content.length;
  const session = newSession(count, durations[exam.skill]);
  saveSession(state, exam.sessionKey, session);
  persist();
  if (location.hash.split('/').length > 3) location.hash = `#exam/${exam.id}/${exam.skill}`;
  else render({ focus: true, scroll: true });
}

function finish(exam) {
  if (exam.session.finished) return;
  stopRecording();
  const time = Date.now();
  exam.session.finished = Math.min(time, exam.session.deadline);
  if (objective(exam.skill)) extendReviews(state, exam.sessionKey, questionsFor(exam.content), exam.session.answers, time);
  persist();
}

async function playPart(button) {
  const exam = active;
  if (!exam?.session || exam.session.finished || audioBusy !== null) {
    if (audioBusy !== null) message('پخش بخش قبلی هنوز تمام نشده است.');
    return;
  }
  const index = Number(button.dataset.part);
  const audio = document.querySelector(`#audio-${index}`);
  const caption = document.querySelector(`#audio-state-${index}`);
  if (!audio || exam.session.played.includes(index)) return;
  audioBusy = index;
  button.disabled = true;
  const release = () => { if (active === exam) audioBusy = null; };
  audio.addEventListener('ended', () => {
    caption.textContent = 'پایان پخش';
    release();
  }, { once: true });
  audio.addEventListener('error', () => {
    release();
    caption.textContent = 'بارگیری صوت موفق نبود. دوباره تلاش کن.';
    exam.session.played = exam.session.played.filter(value => value !== index);
    button.disabled = false;
    button.textContent = 'پخش یک‌بارهٔ صوت';
    persist();
  }, { once: true });

  try {
    await audio.play();
    if (active !== exam) {
      audio.pause();
      return;
    }
    exam.session.played.push(index);
    persist();
    caption.textContent = 'در حال پخش';
    button.textContent = 'پخش شروع شد';
  } catch {
    release();
    button.disabled = false;
    caption.textContent = 'بارگیری صوت موفق نبود. دوباره تلاش کن.';
  }
}

function download(type, content, name) {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const link = Object.assign(document.createElement('a'), { href: url, download: name });
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

async function showRecording(uid) {
  const target = document.querySelector('#recording');
  if (!target) return;
  let blob = recordingMemory?.uid === uid ? recordingMemory.blob : null;
  try {
    blob ??= await loadRecording(uid);
  } catch {
    return;
  }
  if (!blob || !target.isConnected || active?.session?.uid !== uid) return;
  if (recordingUrl) URL.revokeObjectURL(recordingUrl);
  recordingUrl = URL.createObjectURL(blob);
  const extension = blob.type.startsWith('audio/mp4') ? 'm4a' : blob.type.startsWith('audio/ogg') ? 'ogg' : 'webm';
  const audio = Object.assign(document.createElement('audio'), { src: recordingUrl, controls: true });
  audio.setAttribute('aria-label', 'ضبط Speaking');
  const link = Object.assign(document.createElement('a'), { href: recordingUrl, download: `ielts-speaking.${extension}`, textContent: 'دانلود ضبط', className: 'btn secondary' });
  target.replaceChildren(audio, link);
}

function stopRecording() {
  const current = recorder;
  recorder = null;
  current?.stop?.();
}

async function record(button) {
  if (recorder || !active?.session) return;
  const exam = active;
  const version = routeVersion;
  const uid = exam.session.uid;
  const pending = { stop: null };
  recorder = pending;
  button.disabled = true;
  const info = document.querySelector('#record-state');
  const stop = document.querySelector('[data-action="stop-recording"]');
  const cancelled = () => routeVersion !== version || recorder !== pending;
  info.textContent = 'در انتظار دسترسی به میکروفون';
  try {
    pending.stop = await startRecording({
      cancelled,
      complete: async blob => {
        recordingMemory = { uid, blob };
        try {
          await storeRecording(uid, blob);
        } catch {
          message('ذخیرهٔ صوت در مرورگر ممکن نشد. پیش از خروج فایل را دانلود کن.');
        }
        void showRecording(uid);
      },
      failure: () => {
        stopRecording();
        if (info.isConnected) info.textContent = 'ضبط متوقف شد. اتصال میکروفون را بررسی کن.';
        button.disabled = false;
        stop.disabled = true;
      },
    });
    if (cancelled()) return;
    stop.disabled = false;
    info.textContent = 'در حال ضبط';
  } catch {
    if (cancelled()) return;
    recorder = null;
    button.disabled = false;
    info.textContent = 'دسترسی به میکروفون برقرار نشد. مجوز یا مرورگر را بررسی کن.';
  }
}

async function importProgress() {
  const file = document.querySelector('#import-file')?.files[0];
  if (!file) {
    message('یک فایل پشتیبان JSON انتخاب کن.');
    return;
  }
  try {
    if (file.size > 6000000) throw new Error('File is too large');
    const imported = JSON.parse(await file.text());
    if (!validateState(imported)) throw new Error('Invalid backup');
    if (!window.confirm('پیشرفت متنی فعلی با محتوای فایل جایگزین شود؟')) return;
    const old = state;
    state = imported;
    if (!persist()) {
      state = old;
      return;
    }
    message('فایل پشتیبان وارد شد.');
    render();
  } catch {
    message('فایل پشتیبان معتبر نیست یا خواندن آن ممکن نشد.');
  }
}

main.addEventListener('input', event => {
  const control = event.target;
  if (control.dataset.day) {
    state.days[control.dataset.day] = control.checked;
    persist();
  }
  if (!active?.session) return;
  if (control.dataset.answer !== undefined && !active.session.finished) {
    if (!secondsLeft(active.session.deadline)) {
      updateClock();
      return;
    }
    const index = Number(control.dataset.answer);
    active.session.answers[index] = control.value;
    persist();
    const counter = document.querySelector(`#words-${index}`);
    if (counter) counter.textContent = `${num(wordCount(control.value))} واژه`;
    updateCount();
  }
  if (control.dataset.assessment && active.session.finished) {
    active.session.assessment[control.dataset.assessment] = control.value;
    persist();
  }
});

main.addEventListener('click', async event => {
  const button = event.target.closest('button');
  if (!button) return;
  const action = button.dataset.action;
  if (button.dataset.section !== undefined) {
    const section = document.querySelector(`#section-${button.dataset.section}`);
    section?.focus();
    return;
  }
  if (button.dataset.review) {
    const card = button.closest('[data-review-card]');
    const key = card.dataset.reviewCard;
    state.reviews[key] = nextReview(state.reviews[key], button.dataset.review === 'pass', Date.now());
    persist();
    render({ focus: true });
    return;
  }
  if (action === 'backup') download('application/json', JSON.stringify(state, null, 2), 'ielts-progress.json');
  if (action === 'report') download('text/markdown', coachingReport(state, document.querySelector('#include-writing').checked), 'ielts-coaching-report.md');
  if (action === 'import') await importProgress();
  if (!active) return;
  if (action === 'start' || action === 'retake') begin(active);
  if (action === 'submit' && active.session && !active.session.finished) {
    if (window.confirm('پاسخ‌های فعلی ثبت شوند و آزمون پایان یابد؟')) {
      finish(active);
      render({ focus: true, scroll: true });
    }
  }
  if (action === 'audio') await playPart(button);
  if (action === 'record') await record(button);
  if (action === 'stop-recording') {
    stopRecording();
    document.querySelector('#record-state').textContent = 'ضبط پایان یافت';
    button.disabled = true;
    document.querySelector('[data-action="record"]').disabled = false;
  }
  if (action === 'prep' || action === 'talk') {
    partDeadline = Date.now() + (action === 'prep' ? 60000 : 120000);
    updateClock();
  }
});

track.addEventListener('change', () => {
  const historical = location.hash.split('/').length > 3;
  state.track = track.value;
  persist();
  if (historical && location.hash.startsWith('#exam/')) location.hash = '#mocks';
  else render({ focus: true });
});

window.addEventListener('hashchange', () => render({ focus: true, scroll: true }));
window.addEventListener('pagehide', stopRecording);
setInterval(updateClock, 250);
render();
