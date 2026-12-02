import assert from 'node:assert/strict';
import { test } from 'node:test';
import { statSync } from 'node:fs';
import { keyFor, material, questionsFor } from '../docs/content/catalog.mjs';
import { roadmap } from '../docs/content/roadmap.mjs';
import { correct, dueReviews, emptyState, extendReviews, newSession, nextReview, saveSession, score, secondsLeft, validateState, wordCount } from '../docs/app/domain.mjs';
import { models } from '../docs/content/writing-models.mjs';

const tracks = ['academic', 'general'];
const ids = ['01', '02'];

test('each pathway has two complete mock formats and a 72-session roadmap', () => {
  assert.equal(roadmap.length, 12);
  assert.ok(roadmap.every(week => week.days.length === 6 && week.gate));
  for (const track of tracks) {
    for (const id of ids) {
      const listening = material(track, id, 'listening');
      assert.equal(listening.length, 4);
      assert.ok(listening.every(part => part.groups[0].questions.length === 10));
      for (const part of listening) {
        assert.ok(part.speech.length >= 6);
        assert.ok(statSync(new URL(`../docs/${part.audio}`, import.meta.url)).size > 50000);
      }
      assert.equal(material(track, id, 'reading').length, 3);
      assert.equal(material(track, id, 'writing').length, 2);
      assert.equal(material(track, id, 'speaking').length, 3);
      assert.ok(wordCount(models[id][track]) >= 150);
      assert.ok(wordCount(models[id].task2) >= 250);
      for (const skill of ['listening', 'reading']) {
        const questions = questionsFor(material(track, id, skill));
        assert.equal(questions.length, 40);
        assert.ok(questions.every(q => q.prompt && q.evidence && q.accepted.length > 0));
        for (const q of questions) {
          assert.ok(q.accepted.every(answer => correct(q, answer)));
          if (q.options) assert.ok(q.options.includes(q.accepted[0]));
        }
        assert.equal(score(questions, questions.map(q => q.accepted[0])), 40);
        assert.equal(score(questions, Array(40).fill('')), 0);
      }
    }
  }
});

test('scoring normalizes case and whitespace while preserving word limits and spelling', () => {
  const q = { maxWords: 2, accepted: ['water use'] };
  assert.ok(correct(q, ' WATER   USE '));
  assert.ok(!correct(q, 'more water use'));
  assert.ok(!correct(q, 'watter use'));
  assert.equal(wordCount("I’ve used case-by-case checks."), 4);
  assert.equal(wordCount("Up from 55,000 to 11.5 million."), 6);
});

test('timers, drafts, retakes and track keys persist through export and import', () => {
  const state = emptyState();
  const started = 1796214000000;
  const session = newSession(40, 30, started);
  session.answers[0] = 'Lennox';
  session.played.push(0);
  const key = keyFor('academic', '01', 'listening');
  assert.equal(key, keyFor('general', '01', 'listening'));
  assert.notEqual(keyFor('academic', '01', 'writing'), keyFor('general', '01', 'writing'));
  saveSession(state, key, session);
  assert.equal(secondsLeft(session.deadline, started + 1000), 1799);
  assert.equal(secondsLeft(session.deadline, session.deadline + 1), 0);
  assert.ok(validateState(JSON.parse(JSON.stringify(state))));
  const invalid = structuredClone(state);
  invalid.sessions[key][0].answers.push('extra');
  assert.equal(validateState(invalid), false);
  session.finished = started + 2000;
  saveSession(state, key, newSession(40, 30, started + 3000));
  assert.equal(state.sessions[key][1].answers[0], 'Lennox');
});

test('missed questions are reviewed after 1, 3, 7, 14 and 30 days', () => {
  const state = emptyState();
  const key = keyFor('academic', '01', 'listening');
  const now = 1796214000000;
  const session = newSession(40, 30, now);
  const questions = questionsFor(material('academic', '01', 'listening'));
  session.answers = questions.map(question => question.accepted[0]);
  session.answers[1] = 'Other';
  saveSession(state, key, session);
  extendReviews(state, key, questions, session.answers, now);
  const day = 86400000;
  assert.equal(dueReviews(state, now).length, 0);
  const [entry] = dueReviews(state, now + day);
  assert.equal(entry.number, 2);
  let review = entry.review;
  for (const days of [3, 7, 14, 30]) {
    review = nextReview(review, true, now);
    assert.equal(review.due, now + days * day);
  }
  assert.equal(nextReview(review, true, now).stage, 5);
  assert.equal(nextReview(review, false, now).due, now + day);
  assert.ok(validateState(state));
});
