# Release audit — v13.32

Living acceptance checklist, not a certification. Run `node tests/regression.mjs` and `node tests/browser.mjs` (requires Playwright and installed browsers).

| Audit | Evidence / remaining work |
|---|---|
| Security/privacy | CSV formula escaping, restricted network endpoints, referrer/CSP controls, opaque-cache protection. Independent penetration test and integrity-pinned scanner dependency remain open. |
| Browser E2E | Chromium and WebKit smoke suite added; verify CI run and expand to every control. |
| Database concurrency | Shared fallback conflict regression; real IndexedDB stale-writer browser test added. Test simultaneous writes, crash and upgrade interleavings. |
| Offline | Release mismatch fallback hardened; Chromium offline reload test added. Test interrupted install/update and offline WebKit. |
| Migration | Legacy v1 and populated backup round trips tested. Collect fixtures for all historical releases. |
| Integration | Profile, plan, workout, XP, hydration, nutrition, undo/redo and restore covered in source suite. Expand UI interactions. |
| PFT/CFT | Classification boundary tests and minimum validation; exhaustive official event tables still open. Official MCO 6100.13A W/ADMIN CH-5 and MARADMIN 613/25. |
| Mathematical accuracy | XP, interval, dates and analytics boundary tests; remaining formulas need reference fixtures. |
| Adversarial | Malformed imports, unsafe keys, invalid minima and quota failures tested; fuzz suite remains open. |
| Feature completeness | Invalid lower-is-better goal values guarded; inventory every control and edit/delete flow. |
| Redundancy | Active override review; large-scale consolidation requires regression coverage first. |
| Performance | 150,000-point chart and 100,000-run source tests; real device profiling open. |
| Mobile | Browser test at 390×844; physical iPhone installed PWA, lock-screen and sensors open. |
| Accessibility | Mobile layout check only; screen reader, keyboard, contrast and text scaling audits open. |
| UX | Privacy disclosure updated; complete interaction review open. |
| Final regression | Persistent suite added; release acceptance remains open until remaining tests pass. |
