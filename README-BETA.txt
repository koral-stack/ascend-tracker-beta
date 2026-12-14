ASCEND 3.0 BETA 2 — WORKOUT EXPERIENCE
STAGING ONLY. Upload contents of ascend-pwa to existing ascend-tracker-beta repository, never ascend-tracker. Export a beta JSON backup first. Do not clear browser data or import beta into stable. Existing beta storage key and manifest ID retained. New cache and asset version beta2.

Changes: compact live workout with next exercise and completed-set disclosure; scroll to top after logging/skipping/swapping; absolute deadline work/rest timers, optional preparation countdown, English voice cues, final five-second countdown, tone, vibration, auto-dismiss, +/-15s, wake lock and preferences in More. Work timer uses entered seconds where available. Community stations collapse, recent station name suggestions, one local draft (new or edit), reusable station-name templates (no completed results copied), workload duration chart with 4/8/12 week selection (table remains last four weeks).

Limitations: no guaranteed background or lock-screen audio; browser voice availability varies. Audio output and Android wake lock not tested. No actual offline/service worker test for this release. Browser integration harness uses simulated localStorage. One draft at a time; switching to another activity and typing replaces it. Existing legacy notes stay unchanged. No automatic PR history, bodyweight analytics, custom strength templates, or full month/season/all-time filtering yet.

Tests: see browser-test-results.txt and node-test-results.txt in the package root.
