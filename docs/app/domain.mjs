import { keyFor, material, objective, questionsFor, sets } from '../content/catalog.mjs';
import { skills } from '../content/roadmap.mjs';

export const storageKey = 'ielts-mastery.v1';
export const reviewDays = [1, 3, 7, 14, 30];
const tracks = ['academic', 'general'];
const keys = new Set(tracks.flatMap(track => Object.keys(sets).flatMap(id => Object.keys(skills).map(skill => keyFor(track, id, skill)))));
const isObject = item => Boolean(item) && typeof item === 'object' && !Array.isArray(item);
const dateTime = value => Number.isSafeInteger(value) && value >= 0;
const strings = list => Array.isArray(list) && list.every(v => typeof v === 'string');
const bounded = value => typeof value === 'string' && value.length <= 65000;

export function emptyState() {
  return { version: 1, track: 'academic', days: {}, sessions: {}, reviews: {} };
}

export function validateState(state) {
  if (!isObject(state) || state.version !== 1 || !tracks.includes(state.track) ||
    !isObject(state.days) || !isObject(state.sessions) || !isObject(state.reviews)) return false;
  return Object.entries(state.days).every(([id, value]) => /^(?:[1-9]|1[0-2])-[1-6]$/.test(id) && typeof value === 'boolean') &&
    Object.entries(state.sessions).every(([key, sessions]) => keys.has(key) && Array.isArray(sessions) && sessions.length <= 80 &&
      sessions.every(session => validSession(session, key))) &&
    Object.entries(state.reviews).every(([key, review]) => {
      const delimiter = key.lastIndexOf(':');
      const index = key.slice(delimiter + 1);
      const exam = key.slice(0, delimiter);
      return keys.has(exam) && /^(?:[0-9]|[1-3][0-9])$/.test(index) && exam in state.sessions && isObject(review) &&
        Number.isInteger(review.stage) && review.stage >= 0 && review.stage <= reviewDays.length && dateTime(review.due);
    });
}

function validSession(session, key) {
  if (!isObject(session) || !/^[a-z0-9-]{6,80}$/i.test(session.uid) || !dateTime(session.started) ||
    !dateTime(session.deadline) || session.deadline <= session.started || session.deadline - session.started > 3600000 ||
    !(session.finished === null || dateTime(session.finished)) || !strings(session.answers) ||
    !session.answers.every(bounded) || !Array.isArray(session.played) ||
    !session.played.every(n => Number.isInteger(n) && n >= 0 && n < 4) || !isObject(session.assessment)) return false;
  const [, , skill] = key.split('/');
  const expected = objective(skill) ? 40 : skill === 'writing' ? 2 : 3;
  return session.answers.length === expected && Object.entries(session.assessment).every(([id, value]) =>
    /^([0-3]-[0-3]-(band|evidence)|source)$/.test(id) && bounded(value));
}

export function normalizeAnswer(value = '') {
  return value.normalize('NFKC').toLowerCase().replace(/[‐‑–]/gu, '-').replace(/[‘’]/gu, "'").trim().replace(/\s+/gu, ' ');
}

export function correct(question, response = '') {
  const normalized = normalizeAnswer(response);
  if (question.maxWords && normalized.split(' ').length > question.maxWords) return false;
  return question.accepted.some(answer => normalizeAnswer(answer) === normalized);
}

export function score(questions, answers) {
  return questions.reduce((count, question, index) => count + Number(correct(question, answers[index])), 0);
}

export function wordCount(response) {
  return (response.match(/\d+(?:[.,]\d+)+|[\p{L}\p{N}]+(?:['’\-][\p{L}\p{N}]+)*/gu) ?? []).length;
}

export function extendReviews(state, key, questions, answers, now) {
  questions.forEach((question, index) => {
    if (!correct(question, answers[index])) state.reviews[`${key}:${index}`] = nextReview(null, false, now);
  });
}

export function nextReview(previous, recalled, now) {
  const stage = recalled && previous ? Math.min(previous.stage + 1, reviewDays.length) : 0;
  return { stage, due: now + (reviewDays[stage] ?? 0) * 86400000 };
}

export function dueReviews(state, now) {
  return Object.entries(state.reviews).flatMap(([key, review]) => {
    if (review.stage >= reviewDays.length || review.due > now) return [];
    const [track, id, item] = key.split('/');
    const [skill, number] = item.split(':');
    if (![state.track, 'shared'].includes(track) || !objective(skill)) return [];
    const question = questionsFor(material(track, id, skill))[Number(number)];
    return question ? [{ key, id, skill, number: Number(number) + 1, question, review }] : [];
  }).sort((a, b) => a.review.due - b.review.due);
}

export function latest(state, id, skill, completed = false) {
  const history = state.sessions[keyFor(state.track, id, skill)] ?? [];
  return completed ? history.find(session => session.finished !== null) : history[0];
}

export function saveSession(state, key, session) {
  const history = state.sessions[key] ?? [];
  if (history[0]?.uid === session.uid) history[0] = session;
  else state.sessions[key] = [session, ...history].slice(0, 80);
}

export function newSession(count, minutes, now = Date.now()) {
  return {
    uid: globalThis.crypto?.randomUUID?.() ?? `run-${now}-${Math.random().toString(36).slice(2)}`,
    started: now, deadline: now + minutes * 60000, finished: null,
    answers: Array(count).fill(''), played: [], assessment: {},
  };
}

export function secondsLeft(deadline, now = Date.now()) {
  return Math.max(0, Math.ceil((deadline - now) / 1000));
}

export function localDate(value) { return new Date(value).toLocaleDateString('fa-IR'); }

