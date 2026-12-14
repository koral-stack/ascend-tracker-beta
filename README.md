# BETA BUILD — separate test repository only

Read README-BETA.txt first. The original 2.2.1 documentation below is retained for masterplan reference; its release and deployment instructions do not apply to this beta.

# ASCEND 2.2.1 — Polish & Bugfix

See UPDATE-2.2.1.txt for this release, migration, and testing limitations. The masterplan remains HYBRID // ASCEND 2.1.

# ASCEND // Hybrid Athlete 2.1

A dependency-free, English, mobile-first Progressive Web App (PWA). The Performance Dark interface contains all seven ASCEND 2.1 workouts, RESTORE A/B/C, HOME CORE, manual NRC run logs and the full calisthenics roadmap. No account, external scripts, ads, AI API or paid backend required.

## Publish for free on GitHub Pages

1. Sign in at https://github.com/ and create a **public** repository named `ascend-tracker` (GitHub Free supports Pages for public repositories).
2. Unzip the distribution. Upload the contents of the `ascend-pwa` folder into the repository root using Add file → Upload files, then Commit changes. `index.html` must be at the root, not in an additional nested folder. If the hidden `.nojekyll` file is omitted by the upload dialog, the site should still work; it can also be created in GitHub manually.
3. Go to Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: main → Folder: / (root) → Save.
4. Open the published HTTPS address shown in Settings → Pages. Usually `https://YOUR-USERNAME.github.io/ascend-tracker/`. This is a pattern, not an already deployed URL.
5. On Android Chrome open the HTTPS app, then Chrome menu (⋮) → Install app / Add to Home screen. If the app offers its own Install app button, you can use it instead. Open the app online once and let the offline cache finish installing.
6. In More → Season & targets, choose the actual training-cycle start date and a realistic weekly target. The defaults are not a prescription. The optional private starter JSON distributed separately can initialize known skill statuses and benchmarks; **do not upload it to your public repository**. Import it only before logging your first workout, because importing replaces all local data.
7. Test airplane mode after an initial online load. Log a test session, export a JSON backup, restore it, and verify data is still there after closing and reopening the app. Delete the test session from History. Verify the rest timer with the screen on, then with the screen locked; use the phone timer if the latter is unreliable.

Official guides:
- https://docs.github.com/en/pages/quickstart
- https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
- https://support.google.com/chrome/answer/9658361?co=GENIE.Platform%3DAndroid

## Use

- Today: suggested schedule, weekly counts, recovery check-in, NRC log. Suggestions are based on the weekly template, not an AI decision or an automatic training prescription.
- Library: FOUNDATION, ASCENT, IGNITION, SCULPT, ELEVATE, MOMENTUM, STRIKE, RESTORE A/B/C, HOME CORE. Preview sets and choose reduced volume / optional impact before starting. Default impact is off. Main workout time cap is advisory; finish early when needed. For athletic flows choose reduced volume for two rounds, otherwise three. The app alternates exercises in supersets / flows. The prescribed rest begins after the last exercise in a round.
- Train: record sets, separate left/right values where applicable, assistance, optional RIR, time, distance, notes, load convention. Warm-up sets do not advance. Skip, swap, or undo the latest logged set. End early via Finish. Save a final RPE and notes. A session is counted after it is saved, even if shortened; check the logged sets and duration for actual workload.
- Rest timer: starts on logging a set with a prescribed rest. Time is calculated from a persisted absolute deadline, not decrementing a counter. +15s, Stop, work timer for timed exercises. Sound/vibration are best effort; browser/Android power management can delay them or prevent them while closed or locked. No guaranteed background alarms.
- Progress: real logs, last-session suggestions, double-progression eligibility (all relevant sets, upper rep range, recorded RIR and same load convention), per-exercise peak trend, skill statuses, pull-up benchmark, running distance and weekly activity / glute-involving set count. Peak loads are not an estimated strength score; compare technique, repetitions and equipment. Progression suggestions are not automatic load changes.
- Restore: all three routines plus optional HOME CORE. Shorten when needed.
- More: season settings, recovery check-ins, history, skills, CSV, JSON, coach snapshot. JSON imports replace all local state; export current state first. CSV is intended for analysis; JSON is the restorable backup.
- Use **Export coach snapshot** or CSV and attach it to the ASCEND LIVE COACH chat for personalised analysis. The app itself does not contain a chatbot or ChatGPT integration.

## Privacy and cloud-sync preparation

The public repository should contain only this generic program and app assets. No personal measurements, health notes, logs or credentials. All entered data are stored on-device in `localStorage` under `ascend.v1`; they are not sent to any server. Browser storage is tied to the origin and device/browser profile. Clearing browsing data, changing URL, private browsing or storage eviction can lose records. Export JSON regularly and keep private backups. Request persistent storage in More if supported; approval is not guaranteed. The app is designed for a single active tab; concurrent writes from multiple tabs are not synchronized.

The export uses `schemaVersion: 1`, device ID, record UUIDs, timestamps, and deletion tombstones for sessions/runs. These are preparation for a later sync adapter. Cloud authentication, conflict handling, encryption, server storage, Google Sheets integration, and push reminders are not implemented. Do not expose secrets or sensitive data in a public repo. Free hosting does not imply free AI APIs or indefinite free cloud storage. For future sync use a private authenticated backend and resolve conflicts explicitly.

## Local development

Run `python -m http.server 8000` inside this directory, open `http://localhost:8000/`. Localhost is a secure context for service workers. No npm dependencies/build needed. After editing cached assets, increment the `CACHE` value in `sw.js` before deployment. `node --check app.js` and `node --check plan.js` validate syntax. `node tests.cjs` runs a mocked-DOM logic smoke test, not a browser/Android integration test. Do not deploy the test file if unnecessary.

## Health / scope

This app is a tracker, not a medical assessment. The full workout library is not a mandatory weekly workload. Do not automatically add high-impact drills or increase total sessions; appropriate sports-medical clearance and adequate energy availability are important before significant workload increases. Keep full rest days and follow physiotherapy guidance. The around-the-world exercise variant was not specified; use Swap or notes rather than assuming a variant. Suggested alternatives: DB Lateral Step-Up → front-foot elevated reverse lunge / single-leg press; acceleration → controlled marches or sled push; overhead slam → controlled landmine rotation if suitable. No weighted shadowboxing. Progression is advisory. No automatic NRC import or scheduled push reminders in this release.

## Version 2.2 update
See UPDATE-2.2.txt for installation, compatibility and known limitations. Earlier sections describe the original 2.1 baseline.
