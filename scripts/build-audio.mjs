import { mkdtempSync, writeFileSync, rmSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';
import { listening } from '../docs/content/listening.mjs';

const voices = { Caller: 'slt', Mia: 'slt', Leah: 'slt', Tutor: 'rms', Guide: 'rms', Host: 'awb', Lecturer: 'rms', Staff: 'awb', Evan: 'kal16', Omar: 'kal16' };
const temp = mkdtempSync(join(tmpdir(), 'ielts-audio-'));
const ffmpeg = args => execFileSync('ffmpeg', ['-nostdin', '-hide_banner', '-loglevel', 'error', '-y', ...args], { stdio: 'inherit' });
const output = new URL('../docs/audio/', import.meta.url);
mkdirSync(output, { recursive: true });

try {
  for (const [id, parts] of Object.entries(listening)) {
    for (const [index, part] of parts.entries()) {
      const list = [];
      for (const [lineIndex, { speaker, line }] of part.speech.entries()) {
        const text = join(temp, 'line.txt');
        const audio = join(temp, `line-${lineIndex}.wav`);
        writeFileSync(text, line);
        const filter = `flite=textfile=${text}:voice=${voices[speaker]},aresample=16000,apad=pad_dur=0.65`;
        ffmpeg(['-f', 'lavfi', '-i', filter, audio]);
        list.push(`file '${audio}'`);
      }
      const manifest = join(temp, 'playlist.txt');
      writeFileSync(manifest, list.join('\n'));
      ffmpeg(['-f', 'concat', '-safe', '0', '-i', manifest, '-c:a', 'libmp3lame', '-b:a', '16k', '-ar', '16000', new URL(`${id}-${index + 1}.mp3`, output).pathname]);
    }
  }
} finally {
  rmSync(temp, { recursive: true, force: true });
}
