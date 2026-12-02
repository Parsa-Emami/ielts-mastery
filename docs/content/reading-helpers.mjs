import { gap, pick } from './listening.mjs';

export const section = (title, body, ...groups) => ({ title, body: body.trim().split(/\n\s*\n/), groups });
export const claims = (rows, opinion = false) => {
  const labels = opinion ? ['Yes', 'No', 'Not Given'] : ['True', 'False', 'Not Given'];
  return {
    instructions: opinion ? 'Choose YES, NO or NOT GIVEN for the writer’s views.' : 'Choose TRUE, FALSE or NOT GIVEN based on the passage.',
    questions: rows.map(([prompt, index, evidence]) => pick(prompt, labels, index, evidence)),
  };
};
export const blanks = (rows, maxWords = 2) => ({
  instructions: maxWords === 1 ? 'Complete each answer with ONE WORD AND/OR A NUMBER from the text.' : 'Use NO MORE THAN TWO WORDS AND/OR A NUMBER from the text.',
  questions: rows.map(([prompt, answer, evidence]) => gap(prompt, answer, evidence, maxWords)),
});
export const multiple = rows => ({
  instructions: 'Choose one answer for each question.',
  questions: rows.map(([prompt, options, index, evidence]) => pick(prompt, options.split('|'), index, evidence)),
});
export const matching = (instructions, options, rows) => ({
  instructions,
  questions: rows.map(([prompt, index, evidence]) => pick(prompt, options, index, evidence)),
});
