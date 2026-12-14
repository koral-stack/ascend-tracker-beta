# ASCEND // 3.0 RC1 — Botanical Performance

Local-first isolated test candidate for HYBRID // ASCEND. See README-BETA.txt for deployment, verification and known limitations. Do not deploy this package to the production repository or import beta data into production. All 11 programmed modules in plan.js, schema version, beta storage key and manifest identity are retained. No automatic connection to ChatGPT or other external data services is provided.

## Tests
- `node --check app.js`
- `node tests.cjs` (mocked DOM and storage)
- `python browser-tests.py` (Playwright/Chromium, inline assets and mocked storage; optional ASCEND_SCREENSHOTS directory)

These tests do not certify actual Android sound, touch gestures, service worker, offline availability or real device persistence. Test those after deployment before considering production release.
