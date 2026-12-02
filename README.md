# IELTS Mastery

[Open the study dashboard](https://parsa-emami.github.io/ielts-mastery/) · [Start Mock 01](https://parsa-emami.github.io/ielts-mastery/#mocks) · [Weekly roadmap](https://parsa-emami.github.io/ielts-mastery/#roadmap)

IELTS Mastery is a Persian-language study workspace with English exam material. Band 9 is the training target. Each week combines timed practice, a concrete progress criterion, and review of errors or submitted evidence.

| Feature | What is included |
| --- | --- |
| Roadmap | 12 weeks, 72 exercises, diagnostic and final mock exams, and a mid-course checkpoint with official material |
| Listening | Two 40-question sets in four parts each, locally served synthetic MP3s, transcripts, and answer explanations |
| Reading | Two 40-question sets for Academic and two for General Training, with answers and passage evidence |
| Writing | Two tasks per mock in each track. Timed editor, word count, unscored sample responses, and per-task rubric |
| Speaking | Three parts per mock, Part 2 prep and talk timers, microphone recording, and criterion-level evidence |
| Progress | Saved drafts and results, week completion, missed-question review, JSON backup, and a private coaching report |

Start with Mock 01 across all four skills. Choose your test track before Reading and Writing. Share the coaching report and selected excerpts or a Speaking recording in your private coaching conversation when you want independent feedback. Productive-skill practice records self or coach feedback. Objective practice produces raw marks. The mock material is original and uncalibrated. Some passages are shorter than those in official practice and each Listening set has roughly eight minutes of synthetic speech, so include the [official Academic](https://ielts.org/take-a-test/preparation-resources/sample-test-questions/academic-test) or [General Training samples](https://ielts.org/take-a-test/preparation-resources/sample-test-questions/general-training-test) to practise real audio, reading volume, and additional question types. See [official scoring](https://ielts.org/take-a-test/your-results/ielts-scoring-in-detail) for official band anchors and examiner criteria. The [British Council IELTS Ready](https://takeielts.britishcouncil.org/prepare/ielts-ready) free tier also offers two full mock tests after registration.

## Run and maintain

```sh
node --test
python3 -m http.server 8080 --directory docs
```

Open http://localhost:8080. Chrome, Firefox and Safari on secure origins can use the application. Microphone capture depends on device, permission and MediaRecorder support. The site needs no build step or runtime package installation.

- `docs/content/` contains stable exam IDs, practice content, answer keys and the roadmap.
- `docs/app/domain.mjs` contains state validation, answer matching, scoring, timers and review intervals.
- `docs/app/main.mjs` coordinates routing and input. View modules own markup. `recorder.mjs` owns microphone and IndexedDB operations.
- Pages publishes `main` from `/docs`. All assets use relative URLs. To regenerate the committed audio after updating a transcript, run `node scripts/build-audio.mjs` with FFmpeg built with libflite and libmp3lame.
- UI layout draws on the dashboards, sidebar and progress patterns in [21st.dev's component catalogue](https://21st.dev/community/components).

## Local data and feedback

Browser storage keeps progress and drafts on the current device. IndexedDB stores microphone recordings separately. Export progress and download recordings from the site if you want to retain them outside the browser. The site has no account, analytics, upload endpoint, or server-side scoring. Source code and the answer key are public. Timer and single-play rules guide practice in the supported interface. Use a single tab for active exam and progress edits.

For private review, export the Markdown report from **گزارش کوچینگ**. The exercise scores and missed question numbers are included by default. Opt in to add Writing and Speaking notes and rubric evidence. For audio feedback, download the recording from the Speaking result and share it privately.

Independent IELTS preparation material. IELTS is a trademark of its owners. Official IELTS resources are linked at their original sources.
