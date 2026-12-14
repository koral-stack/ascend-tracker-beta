# ASCEND // 3.0 Beta 3 — Mobile Experience

Local-first, isolated test build of HYBRID // ASCEND. See `README-BETA.txt` for deployment, verification and limitations. Do not deploy this package to the production repository or import beta data into the production app. The 11 programmed modules in `plan.js`, schema version, beta storage key and manifest identity are retained. The source includes the existing tracker engine and newly structured views. No automatic connection to ChatGPT or other external data services is provided.

## Tests

- `node --check app.js`
- `node tests.cjs` (mocked DOM and storage)
- `python browser-tests.py` (Playwright/Chromium, inline assets and mocked storage; optional `ASCEND_SCREENSHOTS` output directory)

These tests do not certify actual Android audio or service-worker installation, real-origin offline availability or real device persistence. Test those after deployment before considering production release.
