# Biology from zero

An offline revision app for seven biology topics: ATP production, protein synthesis and mutations, molecular techniques, the immune system, epidemiology, population genetics, and evolution.

Open it at https://ismailovsub-netizen.github.io/biology/ and add it to the Home Screen. After the first visit it works without internet. Progress stays on the phone.

## Change it

- `content/*.txt` holds the lessons, one file per topic. `>` starts the main idea in direct words (no similes or metaphors), `=` a further idea, `*` a worked example, `!` a common mistake, `?` a question. Inside a page, `% Term: meaning` is a definition, `Q: ` the task, `src: ` the exam question that a worked example follows (new wording and data only), `Answer: ` the result.
- `draw.py` draws the large diagrams, 360 units wide with text of 14 units or more.
- `content/*.json` holds the flashcards, the mock paper, the essay part and Look up.
- `figs.py` and `figures/` hold the diagrams. `app/` holds the page, its style and its code.

- `videos/list.txt` lists the lessons that have a video (lesson id, length, bytes, version). The videos are only on `gh-pages`, in `v/<lesson id>.mp4` and `.vtt`: keep that folder when you publish a new build. The Videos tab lists them by topic, and a video counts as watched after 90 % of it. They play over the internet, or from the phone once downloaded in the app (`app/offline-videos.js`). Their scripts are in the `videos/` folder.

Run `python3 build.py`, then `node tools/test.js`. The app is built into `dist/`, and the `gh-pages` branch is a copy of that folder.

Rules:

- Never change an existing id, and add new questions at the end of a lesson. Saved progress depends on both.
- Everything here is written for this app. Do not add school papers, copied exam questions or personal details.
