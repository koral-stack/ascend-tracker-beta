ASCEND 3.0 RC1 — BOTANICAL PERFORMANCE
TEST BUILD ONLY. Upload only to the existing ascend-tracker-beta repository, never ascend-tracker (production).

DEPLOYMENT
1. In Android Beta 3, export a JSON backup (More > Data & Backup). If a synthetic workout is active, discard it only if you are certain it is a test. Keep the backup private. Do not clear storage.
2. Extract this archive. Upload the contents of ascend-pwa/ to the root of ascend-tracker-beta, main branch. Essential files: index.html, app.js, style.css, plan.js, sw.js, manifest.webmanifest, icon-192.png, icon-512.png. Retain the existing .nojekyll. Tests and README are optional for hosting. Do not upload personal backups.
3. Check GitHub Pages deployment, then open the beta URL on laptop. More > About ASCEND shows 3.0 RC1. Check startup and new Appearance page.
4. Open the beta URL in Chrome on Android and reload; reopen the installed beta PWA. No uninstall, no clearing site data, no backup import unless recovery is actually needed.
5. Test flexible exercises (dots, overview, previous/next, swipe, Do later, skip and resume), timer and voice, band logging, theme, community stages, skill tree, journal, weight, complaints, offline and backup/snapshot. Use only synthetic entries or copied records in Beta. Preserve original production data separately.

NEW
- Botanical palette (warm onyx/ivory, matcha, olive, cherry blossom, burgundy); Light, Dark and System settings.
- Non-linear workout navigation; numbered exercise dots, overview, previous/next controls and horizontal touch handler. Switching exercises does not mark sets complete or skipped; Do later retains open sets. Warn on finish with open steps. Compact aligned fields and options dialog for swap/manual rest.
- Personal band catalogue; multiple bands and separate machine assistance; band text retained in logs and export. No conversion between bands and kilograms.
- Community logger with Details, Stations and Review steps; collapsible station cards, search, templates and local draft retained.
- Skill branch overview with all nine existing categories, separate branch pages and Master Roadmap. Masterplan unchanged.
- Training Journal with search, category/month filters and dedicated session detail. Existing edit/delete controls retained.
- Direct bodyweight entry with one measurement per date; shares check-in history. General complaint free text; legacy back fields retained.
- Derived milestone display, no workout streak pressure. Separate recovery accent.

DATA AND SCOPE
Storage key ascend.beta.v1, schema v1, unchanged manifest identity and plan.js. New service worker cache ascendbeta-3.0-rc1-001. Production key not used. No personal data in release files. No cloud sync. Beta snapshot is explicitly marked as test/copied data. The archive's tests use synthetic data only.

LIMITATIONS / RELEASE GATE
Automated Node logic tests and Chromium UI tests passed (393 x 852 CSS px, inline assets, simulated localStorage, simulated touch events and advanced timer deadlines). Main overviews fit the tested viewport. Small displays, longer text, active input, detailed views and band selection may still require scrolling. Actual Android swipe vs system Back, audio, vibration, wake lock, real browser persistence, service worker installation/update and offline cache are not verified for RC1. Test on-device before production. Existing active session migration infers previously skipped queue steps from the old linear cursor; prefer starting a new synthetic session after the update. Community station details remain collapsible cards on the separate Stations step. One draft at a time. Milestones are simple record-derived achievements, not advanced PR animations, streaks or coaching. Complaint tracking uses optional free text, not a medical scoring system. Legal/privacy/licence pages remain draft placeholders, not legally complete. Detailed PR history, custom strength workout creation, full season/all-time filters and automatic syncing are not included. Do not import Beta test results into production.

RUN TESTS
node --check app.js; node tests.cjs; python browser-tests.py (requires playwright and Chromium, CHROMIUM_PATH optional). See reports in archive root.
