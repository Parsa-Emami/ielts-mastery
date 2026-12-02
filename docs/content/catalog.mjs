import { listening } from './listening.mjs';
import { academic } from './reading-academic.mjs';
import { general } from './reading-general.mjs';
import { productive } from './productive.mjs';

export const sets = {
  '01': { label: 'Mock 01', title: 'آزمون تشخیصی' },
  '02': { label: 'Mock 02', title: 'آزمون نهایی' },
};
export const durations = { listening: 30, reading: 60, writing: 60, speaking: 14 };
export const objective = skill => skill === 'listening' || skill === 'reading';
export const trackFor = (track, skill) => ['listening', 'speaking'].includes(skill) ? 'shared' : track;
export const keyFor = (track, id, skill) => [trackFor(track, skill), id, skill].join('/');

export function material(track, id, skill) {
  if (skill === 'listening') {
    return listening[id].map((section, index) => ({
      title: section.title, audio: `./audio/${id}-${index + 1}.mp3`, speech: section.speech,
      groups: [{ instructions: section.instructions, questions: section.questions }],
    }));
  }
  if (skill === 'reading') return (track === 'academic' ? academic : general)[id];
  if (skill === 'speaking') return productive[id].speaking;
  return [productive[id][track], productive[id].task2];
}

export const questionsFor = sections => sections.flatMap(s => s.groups.flatMap(g => g.questions));
