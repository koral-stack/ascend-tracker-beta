ASCEND // 3.0 BETA 1 — STAGING ONLY
====================================
This is a test build, NOT a replacement for the stable 2.2.1 app.
Do not upload these files to koral-stack/ascend-tracker or switch its Pages branch.

Create a separate public repository named ascend-tracker-beta (or another test-only name).
Upload the contents of the ascend-pwa folder to the root of that NEW repository.
Do not upload your personal JSON backup or any personal training data to GitHub.
In Settings -> Pages deploy from main / root, without changing your stable repository.
Open the separate Pages URL shown in the new repo. Verify 3.0 BETA 1 is displayed.
Install from Android Chrome under the separate label ASCEND BETA only if desired.
The beta uses the localStorage key ascend.beta.v1 (stable app: ascend.v1), a separate
manifest ID, and the cache namespace ascendbeta-. The live app must stay on 2.2.1.
A clean beta starts with no personal history. You may use synthetic test entries or
locally import a COPY of a verified old JSON backup in More > Data & backup.
Do NOT restore a beta backup into the live app until a production migration is approved.
Exports from the beta are labelled beta; they are not new training records by default.

What changed
------------
- Actual window.history navigation, with a renamed history view to avoid collisions.
- Main tabs return to Today; subviews go back to their entry view. Visible Back button.
- Saved sets and absolute timer deadlines are not changed by navigation. Unsaved
  form fields may be discarded when leaving a screen. Closing the app is possible
  from Today. Native Android gestures still need to be tested.
- Optional structured community stations (load, convention, reps, metres, seconds,
  notes), editing and deletion. Legacy free-text details are preserved; they are not
  automatically parsed into station data. Station logs never enter comparable strength sets.
- Four-week workload comparison with rated/total counts and category counts; incomplete
  weeks and missing RPE explicitly distinguished. No automatic volume recommendations.
- Versioned beta asset URLs, separate scoped cache, network-first HTML with offline
  fallback; startup message rather than a blank screen; basic malformed-storage guard.
- Beta backup/CSV/snapshot filenames; coach export includes beta flag and workload history.
- All eleven workout modules unchanged (plan.js byte-identical to 2.2.1).

Test status
-----------
node --check app.js && node tests.cjs: PASS.
Real Chromium DOM & actual browser History API: PASS in inline harness with simulated
localStorage. Tests cover main tabs, preview, nested history, header and browser back,
synthetic old backup import, station creation/edit and export generation, logged set
and timer deadline preservation. No uncaught JavaScript errors observed in these flows.
Full localhost browser load was blocked by the test environment (ERR_BLOCKED_BY_ADMINISTRATOR).
Real origin persistence, real file download, native Android gesture, actual service worker,
offline reload and install/update lifecycle remain UNVERIFIED. The offline test is provided
in browser-tests.py for execution in an unrestricted local Chromium environment.

To reproduce tests (optional): node tests.cjs; python browser-tests.py (Playwright + Chromium).
ASCEND_INLINE_TEST=1 python browser-tests.py runs the real DOM with simulated storage.
CHROMIUM_PATH can specify an installed Chromium executable.

Before production promotion: test beta separately on Android; check stored test data
through offline reload, backup/export/import, native back gesture, active workout/timer,
update/rollback; verify production 2.2.1 still works. Do not copy beta data to production.
