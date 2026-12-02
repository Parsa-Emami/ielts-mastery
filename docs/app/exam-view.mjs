import { durations, objective, questionsFor, sets } from '../content/catalog.mjs';
import { models } from '../content/writing-models.mjs';
import { links, rubrics, skills } from '../content/roadmap.mjs';
import { correct, localDate, score, wordCount } from './domain.mjs';
import { btn, examLink, heading, html, num, official } from './views.mjs';

const tips = {
  listening: 'چهار بخش و ۴۰ سؤال. ابتدا سؤال‌ها را مرور کن. هر بخش در حالت آزمون یک‌بار پخش می‌شود.',
  reading: 'سه بخش و ۴۰ سؤال. برای تغییر بخش از پیوندهای بالای آزمون استفاده کن.',
  writing: 'هر دو Task را انجام بده. زمان پیشنهادی ۲۰ دقیقه و ۴۰ دقیقه است.',
  speaking: 'هر سه Part را انجام بده. برای Part 2 یک دقیقه آماده شو و تا دو دقیقه صحبت کن.',
};
const action = (text, key, secondary = false) => `<button class="btn${secondary ? ' secondary' : ''}" type="button" data-action="${key}">${text}</button>`;
const title = exam => `${sets[exam.id].label} · ${skills[exam.skill].label}`;
const obj = exam => objective(exam.skill);

export function examIntro(state, exam) {
  return `<div class="stack">
    ${heading(title(exam), tips[exam.skill])}
    <section class="panel slim">
      <h2>پیش از شروع</h2>
      <p>زمان تمرینی ${num(durations[exam.skill])} دقیقه است. وقتی شروع کنی، زمان تا پایان ادامه دارد و در مرورگر ذخیره می‌شود.</p>
      ${exam.skill === 'listening' ? '<p>این تمرین از صوت مصنوعی استفاده می‌کند. پس از ثبت پاسخ‌ها می‌توانی صوت و متن را آزادانه مرور کنی.</p>' : ''}
      ${exam.skill === 'speaking' ? '<p>برای ضبط روی «شروع ضبط» بزن و به مرورگر اجازهٔ میکروفون بده. فایل صوتی در همین مرورگر ذخیره می‌شود و قابل دانلود است.</p>' : ''}
      <div class="row">${action('شروع آزمون زمان‌دار', 'start')} ${btn('نمونهٔ رسمی ↗', official(state), true)} ${btn('همهٔ Mockها', '#mocks', true)}</div>
    </section>
  </div>`;
}

function answerInput(question, exam, index) {
  const current = exam.session.answers[index];
  const label = `Question ${index + 1}`;
  const control = question.options
    ? `<select data-answer="${index}" aria-label="${label}"><option value="">Choose an answer</option>${question.options.map((option, n) =>
      `<option value="${html(option)}" ${option === current ? 'selected' : ''}>${String.fromCharCode(65 + n)}. ${html(option)}</option>`).join('')}</select>`
    : `<input type="text" data-answer="${index}" aria-label="${label}" value="${html(current)}" maxlength="200" autocomplete="off" spellcheck="false">`;
  return `<fieldset class="question"><legend>${index + 1}. ${html(question.prompt)}</legend>${control}</fieldset>`;
}

function audioControls(section, exam, index) {
  const used = exam.session.played.includes(index);
  return `<div class="row"><button class="btn" data-action="audio" data-part="${index}" ${used ? 'disabled' : ''}>${used ? 'پخش شروع شد' : 'پخش یک‌بارهٔ صوت'}</button>
    <span id="audio-state-${index}" aria-live="polite"></span><audio id="audio-${index}" preload="none" src="${section.audio}"></audio></div>`;
}

function objectiveWork(exam) {
  let index = 0;
  return exam.content.map((section, sectionIndex) => `<section class="panel stack" id="section-${sectionIndex}" tabindex="-1">
    <h2 class="english" lang="en">${sectionIndex + 1}. ${html(section.title)}</h2>
    ${section.audio ? audioControls(section, exam, sectionIndex) : `<div class="english" lang="en">${section.body.map(p => `<p>${html(p)}</p>`).join('')}</div>`}
    ${section.groups.map(group => `<div class="english" lang="en"><p><b>${html(group.instructions)}</b></p>${group.questions.map(question => answerInput(question, exam, index++)).join('')}</div>`).join('')}
  </section>`).join('');
}

function table(data) {
  return `<table><thead><tr>${data[0].map(cell => `<th scope="col">${html(cell)}</th>`).join('')}</tr></thead><tbody>
    ${data.slice(1).map(([label, ...cells]) => `<tr><th scope="row">${html(label)}</th>${cells.map(cell => `<td>${html(cell)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
}

export function taskPrompt(task, index, isSpeaking) {
  if (isSpeaking) {
    return `<div class="english slim" lang="en">
      <h2>${task.title}</h2><small>${task.minutes} minutes</small>
      ${task.lead ? `<p><strong>${task.lead}</strong></p>` : ''}
      <ul>${task.prompts.map(prompt => `<li>${html(prompt)}</li>`).join('')}</ul>
      ${task.follow ? `<p>Follow-up: ${task.follow}</p>` : ''}</div>`;
  }
  return `<div class="english slim" lang="en"><h2>Task ${index + 1} · ${index === 0 ? 20 : 40} minutes</h2>
    <p>${html(task.prompt)}</p>
    ${task.table ? table(task.table) : ''}
    ${task.bullets ? `<ul>${task.bullets.map(point => `<li>${html(point)}</li>`).join('')}</ul>` : ''}
    <p>Write at least ${index === 0 ? 150 : 250} words.</p></div>`;
}

function productiveWork(exam) {
  const speech = exam.skill === 'speaking';
  return `${speech ? `<section class="panel slim">
    <h2>ضبط یک جلسهٔ کامل</h2>
    <div class="row">${action('شروع ضبط', 'record')} <button class="btn secondary" data-action="stop-recording" disabled>توقف ضبط</button> <span id="record-state" role="status"></span></div>
    <div id="recording" class="row"></div>
  </section>` : ''}
  ${exam.content.map((task, index) => `<section class="panel slim" id="section-${index}" tabindex="-1">${taskPrompt(task, index, speech)}
    ${speech && index === 1 ? `<div class="row">${action('۱ دقیقه آماده‌سازی', 'prep', true)} ${action('۲ دقیقه صحبت', 'talk', true)} <span id="part-timer" class="timer" role="status"></span></div>` : ''}
    <label class="slim">${speech ? 'یادداشت یا متن پیاده‌شده (اختیاری)' : 'پاسخ'}<textarea class="english" lang="en" spellcheck="false" data-answer="${index}" maxlength="12000">${html(exam.session.answers[index])}</textarea></label>
    ${speech ? '' : `<small id="words-${index}" aria-live="off">${num(wordCount(exam.session.answers[index]))} واژه</small>`}</section>`).join('')}`;
}

export function examWork(exam) {
  return `<div class="exam">
    ${heading(title(exam), tips[exam.skill])}
    <div class="exam-toolbar row spread">
      <div class="row"><b id="timer" class="timer" aria-label="زمان باقی‌مانده"></b><small id="count"></small></div>
      ${action('ثبت پاسخ‌ها', 'submit')}
    </div>
    <div class="row">${exam.content.map((_, index) => `<button class="btn secondary" data-section="${index}">${exam.skill === 'writing' ? 'Task' : 'Part'} ${index + 1}</button>`).join('')}</div>
    ${obj(exam) ? objectiveWork(exam) : productiveWork(exam)}
  </div>`;
}

function objectiveResult(state, exam) {
  const questions = questionsFor(exam.content);
  const raw = score(questions, exam.session.answers);
  const anchors = exam.skill === 'listening' ? [[5, 16], [6, 23], [7, 30], [8, 35]]
    : state.track === 'academic' ? [[5, 15], [6, 23], [7, 30], [8, 35]] : [[4, 15], [5, 23], [6, 30], [7, 35]];
  return `<section class="panel stack"><div class="row spread"><h2>نتیجهٔ خام تمرین</h2><b class="metric" dir="ltr">${raw}/40</b></div>
    <p class="muted">این سؤال‌ها کالیبره نشده‌اند. مقادیر زیر میانگین‌های مرجع اعلام‌شده از طرف IELTS برای آزمون‌های رسمی‌اند. آستانه‌ها ممکن است در هر نسخه تغییر کنند.</p>
    <div class="row">${anchors.map(([band, marks]) => `<span class="pill" dir="ltr">Band ${band} ≈ ${marks}/40</span>`).join('')} <a href="${links.scoring}">منبع رسمی ↗</a></div>
  </section>
  ${exam.content.filter(section => section.audio).map(section => `<details class="panel english" lang="en">
    <summary>${html(section.title)} · Audio and transcript</summary><audio controls preload="none" src="${section.audio}"></audio>
    ${section.speech.map(segment => `<p><b>${html(segment.speaker)}</b> ${html(segment.line)}</p>`).join('')}
  </details>`).join('')}
  ${questions.map((question, index) => {
    const answer = exam.session.answers[index];
    const passed = correct(question, answer);
    return `<div class="panel english slim ${passed ? 'good' : 'bad'}" lang="en">
      <strong>${index + 1}. ${html(question.prompt)}</strong>
      <small>${passed ? 'Correct' : 'Review'} · Your answer: ${html(answer || '—')} · Key: ${html(question.accepted.join(' / '))}</small>
      <p>${html(question.evidence)}</p></div>`;
  }).join('')}`;
}

function rubricFields(exam, taskIndex) {
  return rubrics[exam.skill].map(([label, guide], index) => {
    const base = `${taskIndex}-${index}`;
    const band = exam.session.assessment[base + '-band'];
    const bands = Array.from({ length: 19 }, (_, i) => String(i / 2));
    return `<div class="slim"><label class="row"><span lang="en">${label}</span>
      <select data-assessment="${base}-band" style="width:auto"><option value="">بدون برآورد</option>
        ${bands.map(value => `<option ${value === band ? 'selected' : ''} value="${value}">${value}</option>`).join('')}</select></label>
      <small>${guide}</small><label>شاهد یا اصلاح پیشنهادی
      <input type="text" maxlength="2000" data-assessment="${base}-evidence" value="${html(exam.session.assessment[base + '-evidence'])}"></label></div>`;
  }).join('');
}

function productiveResult(state, exam) {
  const speech = exam.skill === 'speaking';
  const source = exam.session.assessment.source;
  return `<section class="panel slim"><h2>ارزیابی معیاربه‌معیار</h2>
    <p>منبع برآورد و شاهد هر معیار را وارد کن. ${speech ? 'برای Pronunciation به صوت گوش بده و زمان دقیق شاهد را بنویس.' : 'ارزیابی هر Task جداست. Task 2 در نمرهٔ رسمی Writing وزن بیشتری دارد.'}</p>
    <label>منبع بازخورد <select data-assessment="source" style="width:auto"><option value="">انتخاب کن</option>
      <option value="self" ${source === 'self' ? 'selected' : ''}>خودارزیابی</option>
      <option value="coach" ${source === 'coach' ? 'selected' : ''}>بازخورد کوچ</option></select></label>
    <a href="${links.scoring}">معیارهای رسمی IELTS ↗</a>
    ${speech ? '<div id="recording" class="row"></div>' : ''}
  </section>
  ${exam.content.map((task, index) => `<section class="panel stack">
    ${taskPrompt(task, index, speech)}
    <p class="english attempt-text" lang="en">${html(exam.session.answers[index] || 'No text entered.')}</p>
    ${task.review ? `<details class="english" lang="en"><summary>Review checklist</summary><ul>${task.review.map(item => `<li>${html(item)}</li>`).join('')}</ul></details>` : ''}
    ${!speech ? `<details class="english" lang="en"><summary>Sample response · unscored</summary><p class="attempt-text">${html(models[exam.id][index === 0 ? state.track : 'task2'])}</p></details>` : ''}
    ${!speech || index === 2 ? rubricFields(exam, index) : ''}
  </section>`).join('')}
  <div class="row">${btn('گزارش خصوصی برای کوچ', '#coach')}</div>`;
}

export function examResult(state, exam) {
  const next = Object.keys(skills)[Object.keys(skills).indexOf(exam.skill) + 1];
  return `<div class="stack">
    ${heading(title(exam), `ثبت‌شده در ${localDate(exam.session.finished)}`)}
    <div class="row">${next ? btn('مهارت بعدی ←', examLink(exam.id, next)) : btn('گزارش کوچینگ', '#coach')}
      ${action('تلاش دوباره', 'retake', true)} ${btn('همهٔ Mockها', '#mocks', true)}</div>
    ${obj(exam) ? objectiveResult(state, exam) : productiveResult(state, exam)}
  </div>`;
}
