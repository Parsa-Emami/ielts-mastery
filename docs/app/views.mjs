import { keyFor, material, objective, questionsFor, sets } from '../content/catalog.mjs';
import { links, roadmap, skills } from '../content/roadmap.mjs';
import { dueReviews, latest, localDate, score } from './domain.mjs';

export const html = (value = '') => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
export const num = value => new Intl.NumberFormat('fa-IR').format(value);
export const btn = (label, href, secondary = false) => `<a class="btn${secondary ? ' secondary' : ''}" href="${href}">${label}</a>`;
export const examLink = (id, skill, uid) => `#exam/${id}/${skill}${uid ? '/' + uid : ''}`;
export const official = state => links[state.track];
export const heading = (title, detail) => `<header class="slim"><h1>${title}</h1><p class="muted">${detail}</p></header>`;
export const icon = skill => `<span class="icon ${skills[skill].color}" aria-hidden="true">${skills[skill].icon}</span>`;

function weekCount(state, week) {
  return roadmap[week - 1].days.filter((_, index) => state.days[`${week}-${index + 1}`]).length;
}

function activeWeek(state) {
  const first = roadmap.findIndex((_, index) => weekCount(state, index + 1) < 6);
  return first === -1 ? 12 : first + 1;
}

function outcome(state, id, skill, session) {
  if (!session?.finished) return 'در انتظار آزمون';
  if (!objective(skill)) return 'ثبت شد · بازبینی معیارها';
  return `${score(questionsFor(material(state.track, id, skill)), session.answers)} / 40`;
}

export function dashboard(state) {
  const current = activeWeek(state);
  const total = Object.values(state.days).filter(Boolean).length;
  const due = dueReviews(state, Date.now()).length;
  const pending = Object.keys(skills).find(skill => !latest(state, '01', skill, true));
  const next = pending
    ? btn(pending === 'listening' ? 'شروع آزمون تشخیصی ←' : 'ادامهٔ آزمون تشخیصی ←', examLink('01', pending))
    : total === 72 ? btn('مشاهدهٔ گزارش پیشرفت', '#coach') : btn('ادامهٔ هفتهٔ فعال', `#week/${current}`);
  return `<div class="stack">
    <section class="hero">
      <div class="slim">
        <span class="pill">هفتهٔ ${num(current)} از ۱۲</span>
        <h1>آمادگی برای <bdi lang="en">IELTS Band 9</bdi></h1>
        <p>با آزمون تشخیصی شروع کن، هر هفته یک مهارت را هدف بگیر و پیشرفت را با آزمون نهایی بسنج.</p>
        <div class="row">${next}</div>
      </div>
      <div class="hero-visual" aria-hidden="true"><div class="orbit"><div><b dir="ltr">9.0</b><br><small>هدف دوره</small></div></div></div>
    </section>
    <div class="split">
      <a class="tile" href="#roadmap"><div class="row spread"><h2>پیشرفت دوره</h2><b class="metric">${num(total)}/۷۲</b></div>
        <progress aria-label="تمرین‌های هفتگی تکمیل‌شده" value="${total}" max="72"></progress><small>تمرین تکمیل‌شده</small></a>
      <a class="tile" href="#review"><div class="row spread"><h2>مرور امروز</h2><b class="metric">${num(due)}</b></div>
        <small>${due ? 'خطای آمادهٔ بازآزمون' : 'فعلاً خطایی برای مرور امروز ثبت نشده است.'}</small></a>
    </div>
    <h2>چهار مهارت آزمون</h2>
    <div class="split skills">${Object.keys(skills).map(skill => {
      const id = latest(state, '02', skill, true) ? '02' : '01';
      return `<a class="tile" href="${examLink(id, skill)}">${icon(skill)}<h3 lang="en">${skills[skill].label}</h3>
        <small>${skills[skill].fa}</small><bdi>${outcome(state, id, skill, latest(state, id, skill, true))}</bdi></a>`;
    }).join('')}</div>
  </div>`;
}

export function weekList(state) {
  return `<div class="stack">${heading('رودمپ هفتگی', '۱۲ هفته، هر هفته شش تمرین و یک معیار پیشرفت.')}
    ${roadmap.map((week, index) => `<a class="tile week" href="#week/${index + 1}">
      <span class="icon">${num(index + 1)}</span><span><b>${week.title}</b><br><small>${week.focus}</small></span><small>${num(weekCount(state, index + 1))}/۶</small>
    </a>`).join('')}</div>`;
}

export function weekView(state, number) {
  const week = roadmap[number - 1];
  const id = number === 12 ? '02' : '01';
  return `<div class="stack">
    ${heading(`هفتهٔ ${num(number)} · ${week.title}`, week.focus)}
    <div class="notice"><strong>معیار پیشرفت</strong><p>${week.gate}</p></div>
    <div class="panel slim">
    ${week.days.map(([skill, minutes, title, detail], index) => {
      const key = `${number}-${index + 1}`;
      const practiceLink = [1, 12].includes(number) ? examLink(id, skill) : official(state);
      return `<div class="day"><input id="day-${key}" type="checkbox" data-day="${key}" ${state.days[key] ? 'checked' : ''}>
        <div><label for="day-${key}"><b>تمرین ${num(index + 1)} · ${title}</b></label>
        <div><small lang="en">${skills[skill].label}</small> · <small>${num(minutes)} دقیقه</small></div>
        <p>${detail}</p><a href="${practiceLink}">${[1, 12].includes(number) ? 'باز کردن Mock' : 'نمونه‌های رسمی'}</a></div></div>`;
    }).join('')}
    </div>
    <div class="row">${btn('همهٔ هفته‌ها', '#roadmap', true)} ${number < 12 ? btn('هفتهٔ بعد', `#week/${number + 1}`) : btn('گزارش کوچینگ', '#coach')}</div>
  </div>`;
}

export function mockList(state) {
  return `<div class="stack">${heading('آزمون‌های آزمایشی', 'از Mock 01 برای تشخیص و Mock 02 برای ارزیابی نهایی استفاده کن.')}
  <p class="notice">متن‌های Reading فشرده‌اند و هر Mock حدود ۸ دقیقه گفتار مصنوعی برای Listening دارد. برای تمرین مدت آزمون و لهجه‌های مختلف از منابع رسمی همین صفحه استفاده کن.</p>
  ${Object.entries(sets).map(([id, set]) => `<section class="panel stack">
    <div class="row spread"><h2 dir="ltr" lang="en">${set.label}</h2><span class="pill">${set.title}</span></div>
    <div class="split skills">${Object.keys(skills).map(skill => `<a class="tile" href="${examLink(id, skill)}">${icon(skill)}
      <h3 lang="en">${skills[skill].label}</h3><small>${outcome(state, id, skill, latest(state, id, skill, true))}</small></a>`).join('')}</div>
  </section>`).join('')}
  <section class="panel slim">
    <h2>نمونه‌ها و Mockهای رسمی</h2>
    <p>نمونه‌های IELTS و British Council برای تمرین نوع سؤال، لهجه و قالب آزمون در دسترس‌اند. IELTS Ready پس از ثبت‌نام رایگان دو آزمون کامل تمرینی ارائه می‌کند.</p>
    <div class="row">${btn('نمونه‌های IELTS ↗', official(state), true)}
      ${btn('تمرین مسیر انتخابی در British Council ↗', state.track === 'academic' ? links.councilAcademic : links.councilGeneral, true)}
      ${btn('Mock کامل در IELTS Ready ↗', links.councilMocks, true)} ${btn('معیارهای رسمی ↗', links.scoring, true)}</div>
  </section></div>`;
}

export function reviewView(state) {
  const due = dueReviews(state, Date.now());
  return `<div class="stack">${heading('مرور خطاها', 'اول پاسخ را از حافظه بازیابی کن. فاصلهٔ مرور بعدی به نتیجهٔ بازآزمون بستگی دارد.')}
    ${due.length ? due.map(({ key, question, number, id, skill, review }) => `<section class="panel slim" data-review-card="${key}">
      <small>${sets[id].label} · ${skills[skill].label} · سؤال ${num(number)} · مرحلهٔ ${num(review.stage + 1)}</small>
      <div class="english slim" lang="en"><b>${html(question.prompt)}</b>
        ${question.options ? `<ol type="A">${question.options.map(option => `<li>${html(option)}</li>`).join('')}</ol>` : ''}
        <label>Your recalled answer <input type="text" autocomplete="off" maxlength="200"></label>
      </div>
      <details><summary>نمایش پاسخ و شاهد</summary><p class="english" lang="en"><b>${html(question.accepted.join(' / '))}</b> · ${html(question.evidence)}</p>
        <div class="row"><button class="btn" data-review="pass">درست به یاد آوردم</button><button class="btn secondary" data-review="retry">نیاز به مرور دوباره</button></div></details>
    </section>`).join('') : `<p class="panel">برای امروز مرور آماده نیست. خطاهای Listening و Reading پس از ثبت آزمون وارد صف مرور می‌شوند.</p>`}</div>`;
}

function comparison(state) {
  return `<section class="panel slim"><h2>مقایسهٔ آزمون تشخیصی و نهایی</h2>
    <table><thead><tr><th scope="col">مهارت</th><th scope="col" dir="ltr">Mock 01</th><th scope="col" dir="ltr">Mock 02</th></tr></thead>
    <tbody>${Object.entries(skills).map(([skill, label]) => `<tr><th scope="row" lang="en">${label.label}</th>
      ${Object.keys(sets).map(id => {
        const attempt = latest(state, id, skill, true);
        return `<td>${attempt ? `<a href="${examLink(id, skill, attempt.uid)}"><bdi>${objective(skill) ? outcome(state, id, skill, attempt) : 'مشاهدهٔ شواهد'}</bdi></a>` : '—'}</td>`;
      }).join('')}</tr>`).join('')}</tbody></table>
  </section>`;
}

export function coachView(state) {
  const evidence = Object.entries(sets).flatMap(([id, set]) => Object.keys(skills).flatMap(skill => {
    const attempts = (state.sessions[keyFor(state.track, id, skill)] ?? []).filter(s => s.finished);
    return attempts.map(entry => ({ id, set, skill, entry }));
  })).sort((a, b) => b.entry.finished - a.entry.finished);
  const baselineCount = Object.keys(skills).filter(skill => latest(state, '01', skill, true)).length;
  const next = baselineCount < 4
    ? 'آزمون تشخیصی هر چهار مهارت را تمام کن تا نقطهٔ شروع مشخص شود.'
    : 'یک ضعف را با شاهد مشخص کن. برای Writing پاراگراف و برای Speaking زمان دقیق صوت را به کوچ بده.';
  return `<div class="stack">
    ${heading('گزارش کوچینگ', 'تلاش‌های ثبت‌شده را مقایسه کن و فقط شواهدی را که می‌خواهی خصوصی به اشتراک بگذار.')}
    <div class="notice"><b>اقدام بعدی</b><p>${next}</p></div>
    ${comparison(state)}
    <section class="panel slim"><h2>سابقهٔ آزمون‌ها</h2>
      ${evidence.length ? `<div class="slim">${evidence.map(({ id, set, skill, entry }) => `<div class="row spread"><a href="${examLink(id, skill, entry.uid)}">${set.label} · ${skills[skill].label}</a><bdi>${outcome(state, id, skill, entry)}</bdi><small>${localDate(entry.finished)}</small></div>`).join('')}</div>` : '<p class="muted">هنوز آزمون تکمیل‌شده‌ای وجود ندارد.</p>'}
    </section>
    <section class="panel slim"><h2>گزارش قابل ارسال</h2>
      <p>فایل را در گفت‌وگوی خصوصی با کوچ بفرست. در صورت نیاز، فایل صوت Speaking را جداگانه از نتیجهٔ همان آزمون دریافت کن.</p>
      <label class="row"><input id="include-writing" type="checkbox" style="width:auto"> افزودن متن Writing، یادداشت‌های Speaking و شواهد ارزیابی به گزارش</label>
      <button class="btn" data-action="report">دانلود گزارش Markdown</button>
    </section>
    <section class="panel slim"><h2>پشتیبان داده‌های مرورگر</h2>
      <p class="muted">فایل JSON شامل پیشرفت، پاسخ‌ها، پیش‌نویس‌ها و مرورهاست. فایل‌های صوتی جداگانه دانلود می‌شوند. وارد کردن فایل، داده‌های متنی فعلی این مرورگر را جایگزین می‌کند.</p>
      <div class="row"><button class="btn secondary" data-action="backup">خروجی JSON</button><label class="slim">فایل پشتیبان <input id="import-file" type="file" accept=".json,application/json"></label><button class="btn secondary" data-action="import">جایگزینی پیشرفت</button></div>
    </section></div>`;
}

export function coachingReport(state, includeText) {
  const report = ['# IELTS Mastery | Private coaching check-in', '', `Track: ${state.track === 'academic' ? 'Academic' : 'General Training'}`,
    `Completed study sessions: ${Object.values(state.days).filter(Boolean).length}/72`,
    `Next study week: ${activeWeek(state)}`, ''];
  for (const [id, set] of Object.entries(sets)) {
    report.push(`## ${set.label}`);
    for (const skill of Object.keys(skills)) {
      const entry = latest(state, id, skill, true);
      if (!entry) continue;
      const content = material(state.track, id, skill);
      report.push(`### ${skills[skill].label} · ${new Date(entry.finished).toISOString().slice(0, 10)}`);
      if (objective(skill)) {
        report.push(`Raw practice score: ${score(questionsFor(content), entry.answers)}/40`);
        const errors = questionsFor(content).flatMap((question, index) => score([question], [entry.answers[index]]) ? [] : [`Q${index + 1}`]);
        report.push(`Review: ${errors.join(', ') || 'No missed questions'}`);
      } else if (includeText) {
        content.forEach((task, index) => {
          report.push(`#### ${task.title ?? `Task ${index + 1}`}`, task.prompt ?? task.lead ?? task.prompts.join(' / '), entry.answers[index] || '(empty)', '');
        });
        if (Object.keys(entry.assessment).length) report.push('Rubric evidence', '~~~json', JSON.stringify(entry.assessment, null, 2), '~~~');
      } else {
        report.push('Attempt recorded. Add response excerpts or audio privately for feedback.');
      }
      report.push('');
    }
  }
  report.push('## Coaching request', 'Assess each criterion using direct evidence. Identify two priorities and give one timed retest. Treat practice estimates as unofficial.');
  return report.join('\n') + '\n';
}
