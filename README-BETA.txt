ASCEND 3.0 BETA 3 — MOBILE EXPERIENCE
TEST BUILD ONLY. Never upload to ascend-tracker (production). Use the existing ascend-tracker-beta repository.

1. Export a JSON backup from Beta 2 on your Android device.
2. Extract this archive. Upload the CONTENTS of ascend-pwa/ to the root of ascend-tracker-beta, main branch. Include .nojekyll if your file manager exposes hidden files; if already present, retain it. Do not upload backups or personal training records. README and test source are optional for hosting.
3. Check GitHub Pages deployment, then open the beta URL on laptop. More > About ASCEND shows 3.0 BETA 3. Check navigation and no startup error.
4. Open the beta URL in Chrome on Android and reload; reopen the installed beta PWA. No uninstall, no clearing site data, no backup import unless recovery is actually needed.
5. Recheck all views, current active workout, work/rest audio, offline, storage, navigation, templates, backup and snapshot on Android. Use synthetic entries or copied data only.

New: redesigned Today, Library, Train, Progress, Restore, More; compact header; grouped Library; dedicated planner, history and analytics routes; interactive 4/8/12 week duration/load/activity bars and matching table; bodyweight trend and simple review totals; compact exercise-specific workout controls and +/- inputs; integrated work timer with unilateral sides, explicit log after duration proposal; searchable dropdown and custom names; collapsible community details; settings split, volume slider and preview; About, install/offline and draft legal/privacy/licence pages.

Data: storage key ascend.beta.v1, schema v1, unchanged manifest identity and plan.js. New service worker cache ascendbeta-3.0-beta3-001. Production key is not used. No personal data in release files. No cloud sync.

Limitations: main screens were measured at 393 x 852 CSS pixels in Chromium using a synthetic fixture. Smaller screens, enlarged system text, long exercise names, keyboard and expanded forms may require scrolling. Android audio, wake lock, real browser storage persistence, service-worker install/update and offline cache are not verified in this environment. Local navigation was blocked by the browser administrator policy, so the browser integration harness inlines assets and simulates storage, and advances timer deadlines to test completion. Re-test on device. Legal/privacy/licence pages are drafts, not legally complete. Reviews are data summaries, not AI-generated coaching; detailed PR history, custom strength workout creation, full season/all-time analytics filters and automatic syncing are not included. One community draft at a time as in Beta 2.

Run: node tests.cjs; python browser-tests.py (requires playwright and Chromium, CHROMIUM_PATH optional). See reports in archive root.
