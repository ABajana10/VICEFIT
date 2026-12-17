# Release audit — v13.73 candidate

## Final Stage 24 bounded audit

Baseline: development commit `a54abe1497f443dfff2cdbf9f0757edd70f705d6`, verified CI [49978647200](https://github.com/ABajana10/VICEFIT/actions/runs/49978647200), job 154054127217: 13,001 regression checks, Chromium and WebKit. The production version is not changed by this audit.

| Scope | Source review and evidence |
|---|---|
| Measurements and identities | Reviewed explicit timed-reps branches and legacy timed branches, strict `trackingRead192` / `trackingStorage192` projections and mode registry/identity guards (192–199). Separate weight/reps/seconds, optional target reps, measured zero distinct from blank, legacy holds retain their old seconds field. Stages 2–9 exact-head regression evidence in master plan. |
| Measurement consumers | Reviewed memory/overload, PR, history/chart/CSV projections (200–203, 209, 213). Timed comparisons require compatible load, time or repetition context; summary-only timed reps rejected; no conversion of legacy history. Stages 10–13 and Stage 21 combined-account regression fixture. |
| Military, rewards and diary | Reviewed CFT practice/official evidence distinction (204), capped reward calculations and durable receipts (205/208/213), hydration provenance and recovery union, food diary completion. Stages 14–15, 20E3, 21, 22 and 23 cross-feature/stress/offline tests. |
| Imports, storage and recovery | Reviewed explicit v1/v2 routine/backup formats (206–209), independent duration validation, v2 marker and legacy write fence (208/211), raw records/revision CAS, immutable reviewed recovery and protected old histories. Stage 18/19/20E4 and eight-writer IndexedDB stress gate. |
| Code structure | Inspected named function occurrences (975 declarations before this audit, 961 distinct names; repeated names are local helper names such as draw/paint and recoverySnapshot/reviewRecovery, not competing top-level implementations). Legacy mode helpers remain intentional for version-1 routes; complete deletion/rewrite would risk old accounts. Existing stage comments are historical, not proof of current feature availability. |
| Offline and release integrity | **Fixed** obsolete v12 cache inquiry in Settings, and manifest/icon bytes not checked when served. The active worker alone reports readiness for its exact sealed cache without creating a missing cache; install/hit/repair checks all four core file hashes. Test tampered assets, mismatched network bytes, failed reinstall and readiness restoration. Chromium checks actual Settings status. Stage 23 actual offline writes/recovery/reconnect passed on both engines; cold launch/update tested Chromium only. |
| Privacy and external dependencies | Reviewed inline CSP, no-referrer and restricted food lookup destination, version-pinned optional scanner URL, cache and export safeguards. Independent penetration test, byte-integrity pinning of the third-party scanner and physical permission testing remain limitations; no new network dependency introduced. |
| Documentation and UI | README now explains opt-in saved-account migration, recovery and offline limits rather than implying automatic upgrade. Existing mobile/browser tests cover primary and legacy routes. Actual iPhone install, lock-screen/timer behavior, GPS/camera, screen-reader and device profiling are not certified. |

Local candidate verification: 13,013 regression checks passed; worker and app parse, sealed hashes are deterministic, and all eight modified files pass git diff --check. Acceptance: final exact-head full regression and both browser suites must pass before Stage 24 closes. Stage 25 alone handles release version stamping, merging, post-merge validation and Pages deployment. No open elective feature expansion; defer nonblocking enhancements to a later cycle. Preserve backups and never force updates by clearing website data.

## Historical release audit — v13.58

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

## CI history
- v13.32 GitHub Actions: 49/49 source regression checks passed, including AES-GCM. Browser installation failed because Ubuntu 26.04 was incompatible with Playwright 1.51.1. No browser tests executed.
- v13.33: pinned Ubuntu 24.04; corrected hidden and relocated navigation selectors; added service-worker behavioral tests. Browser results pending verification.

- v13.33: source tests passed in GitHub Actions. Chromium real browser smoke suite passed including IndexedDB stale-writer handling, mobile viewport and offline reload. WebKit runner failed because Playwright evaluation was blocked by CSP. v13.34 uses a test-only WebKit CSP bypass; production policy unchanged. Added standalone run correction/deletion regressions and improved recovery dashboard.

- v13.34: GitHub source suite passed 69 checks; browser test failed at Playwright waitForFunction CSP evaluation before completing any engine. v13.35 switches to host-side polling and test-only CSP bypass in both engines, adds run CRUD browser interactions, Health hydration history, and antimeridian route tests. Browser run not yet verified.

- v13.35: GitHub Actions regression and browser job completed successfully, including Chromium and WebKit. v13.36 adds explicit run XP correction, duplicate-activity confirmation, and seeded XP and plate-calculator oracle tests. New regression/browser results pending.

- v13.36: GitHub Actions source suite and Chromium/WebKit browser suite passed. v13.37 adds paginated Apple Health workout history, individual removal, explicit malformed JSON and duplicate reporting, and regression/browser tests. New CI results pending.

- v13.38: fixed effective target snapshots after base goal edits; both cycling controls use atomic mutation/save; invalid derived basic cycling targets fall back to base; expired nutrition timelines no longer offer adaptive calorie adjustments. Added regression coverage. v13.37 and v13.38 CI results pending at commit time.

- v13.38: source suite failed on first cycling regression; fixture reused a populated diary and overwrote food while leaving completion flag. v13.39 isolates the fixture, retains production validation, refreshes current effective goals when inserting recovery days or activating campaigns, snapshots past dates before campaign changes, and tests these transitions. CI pending.

- v13.39: source and browser workflow passed. v13.40 passes the original prescription through the live-editor wrapper, protects recovery sessions and non-actionable recommendations from custom progression overrides, confirms prescribed-mode changes, and clears inherited effort/slot identity on new sets. Added eight source regressions and browser removal/re-addition of a prescribed exercise. CI pending.

- v13.40: GitHub source and Chromium/WebKit browser suite passed. v13.41: cumulative timer for resumed partial workouts, clock rollback protection, transactional draft discard, unified archive/new-plan activation and explicit routine tracking modes. Added seven source checks and browser reload/partial-save/resume/discard coverage. CI pending.

- v13.42: calendar export escapes CR/LF and control characters, uses safe event identifiers, folds UTF-8 lines; activity summary CSV exports one row per session with per-attribute minutes and XP; GPS draft recovery shares live limits and discard confirmation; non-streaming food lookup enforces byte limit. Added targeted regressions. CI pending.

- v13.41: source and browser workflow passed. v13.43 based on latest v13.42 main: populated databases lacking valid positive revisions fail closed; invalid undo journal entries are ignored, primary records retained. Added six source checks plus real IndexedDB abort/rollback and missing revision corruption tests in both browser engines. CI pending. Recovery of a corrupt revision requires exporting data and clearing/restoring local database; no silent revision reset.

- v13.43: CI passed 1,241 checks and Chromium/WebKit. v13.44 removes obsolete mirror-write/save and reset overrides plus duplicate recordGoals implementation; legacy recovery snapshots now use validated transactional restoration with stale-screen checks. Hardened invalid PFT selectors and sparse event arrays; added a 2-year journal round trip, 128 deterministic malformed storage-key cases, and browser legacy recovery/reload. PFT/CFT full event lookup tables still require official verification; raw estimates remain labeled. Physical iPhone, full accessibility, performance profiling and independent penetration testing remain open. CI pending.

- v13.45 replaces repeated historical goal sorting with single-pass lookup, full campaign calendar generation with direct date lookup for cycling, and full journal scans with seven-day weight lookup. Oracle tests compare repeated/explicit schedules, unsorted goal history, leap-day boundaries, and sparse weight records against prior algorithms. v13.44 source suite passed; browser and v13.45 CI pending. No physical-device timing benchmark claimed.

- v13.45 CI passed source and browser job. v13.46 removes unsafe-inline from script CSP using exact application SHA-256 and script-src-attr none; preserves the single-file format. Run `node scripts/seal-csp.mjs` after EVERY index.html inline script edit, before regression and deployment. Legacy backup import rejects prototype-sensitive keys, cyclic/shared references and excessive nesting. Strict canonical Base64 and AES-GCM tampering tests added. Chromium production CSP startup test added. External ZXing CDN SRI not verified; no hash guessed, existing version-pinned fallback retained. CI pending.

- v13.46 source and Chromium/WebKit passed. v13.47 pins complete HTML bytes in service worker, rejects tampered matching-title HTML and redirects, removes legacy third-party script cache and stops persisting unverified scanner scripts. Scanner SRI still unverified; native scanner/manual barcode remain available, external fallback requires network or browser cache. Added reset verification across primary DB, undo, legacy snapshot, GPS/rest localStorage and reload. Future HTML changes require both CSP resealing (if script changes) and refreshing HTML_SHA256 in sw.js. CI pending. Secure physical erasure and backups outside app scope are not guaranteed.

- v13.47 hotfix: GitHub run 49537200177 failed on a stale source-string assertion (`opaque scanner cache rejected`) referring to removed third-party caching. Updated the assertion to check scanner exclusion and opaque core-response rejection, retained behavioral tests for cache tampering, and updated the sealing utility to regenerate both integrity hashes. Application HTML and service-worker runtime are unchanged. Retest pending.

- v13.47 second hotfix: run 49540131380 passed source checks but Chromium timed out at the sensitive reset test because the preceding legacy backup legitimately had no walkthrough preference. Added an explicit assertion and normal Skip interaction after legacy restoration/reload, preserving the actual UI flow and all reset/security checks. Retest pending.

- Everyday-use expansion on verified v13.47: 30-day persistent transaction simulation (120 activity sessions, daily nutrition/hydration, weekly reload, injected quota failures, independent XP oracle, date isolation); browser diary correction, water undo, unsaved input preservation, historical entry creation/deletion and reload. No application runtime or security policy changed. New CI pending.

- v13.47 everyday-use suite passed 2,097 checks and both browser engines (49541513432). v13.48 rejects a positive persisted revision paired with zero records, preventing an emptied previously committed database from being treated as a new installation even without migration markers. Added real IndexedDB empty-record corruption test, persisted active timer/notes/checkmarks and draft reload/resume/commit while offline in Chromium (online WebKit). Both security hashes resealed; CI pending.

- v13.49: expired/invalid interval recovery records cleared; active paused intervals remain recoverable; interval pause/resume rejects backwards clock changes; recovered GPS dates cannot be future dates; Home refresh checks date every 30 seconds while visible without disturbing other screens. Added interval recovery/date and exact unchanged-measurement round-trip tests across all unit combinations. Both integrity hashes resealed. v13.48 source passed; browser and v13.49 verification pending.

- v13.50 screens routine imports for unsafe properties/excessive nesting before validation, and aligns routine file export/import limits at 16 MB (previously import 1 MB, potentially smaller than valid exported program). Existing viewport already permits zoom; added guard. New tests: 12 full 180-day routine cycles preserving schedule/notes/deload/tracking, seven malformed program cases, 12 alternating full/raw month-journal backup round trips, tour focus-trap behavior, and repeated offline hydration save/undo/reload in Chromium. Mocked setInterval in source harness to avoid hanging from live Home refresh intervals added in v13.49. Both integrity hashes resealed. v13.48 verified; v13.49 and v13.50 CI results pending. Physical iPhone/screen reader testing remains open.

- v13.50 passed 2,152 checks and Chromium/WebKit (49543397337). v13.51 validates the revision/record-count relationship inside the same readwrite transaction, preventing writes to inconsistent stores even after a prior valid read. New browser tests race two writers at one revision and reject stale writes to missing-revision or emptied databases. New stress tests: 10,000 workouts/1,000 days round-trip, 160 seeded add/edit/delete/hydration attempts with injected write failures, independent XP/data oracle and intermittent restarts. Both integrity hashes resealed. CI pending; real-device performance not measured.

- v13.51 passed 2,463 checks and Chromium/WebKit (49544552839). v13.52 removes 12 obsolete declaration/assignment lines and one duplicate schedule check: dead destructive-write heuristic, superseded PR calculators, old workout target wrappers, previous set lookup wrapper, and old XP override. Latest active progression and mixed-activity XP implementations are unchanged. Added static regression guards; both integrity hashes resealed. Existing migration and validation layers retained when not proven redundant. CI pending.

- v13.52 passed 2,473 checks and both browser engines (49545463633). v13.53 consolidates six superseded function chains into single declarations retaining current bodies, eliminates obsolete memory alias and unused recalc, and adds one-definition regression guards. No intentional behavior changes; security hashes resealed. CI pending.

- v13.54: removed superseded original Home renderer and its four unreachable wrappers. Flattened 5 live Home, 11 Coach and 9 Nutrition wrappers into named sequential stages, retaining stage-local early returns and Home date capture before render. Consolidated 10 late validation wrappers (126–137) into an ordered short-circuit pipeline; retained earlier compatibility scopes and exception handling. Static syntax verified; integrity hashes resealed. Full CI pending.

- v13.54 verified: 2,484 source checks and Chromium/WebKit passed (49546505824). v13.55 consolidates eight Settings and seven Planner render wrappers into named sequential stages, preserving original bodies, local returns and execution order. Corrects stale More-screen version label using document.title. Both integrity hashes resealed; baseline hash verification and syntax parse passed. Added ordered pipeline and removed-alias source guards; expanded browser suite remains pending CI. No database schema or migration changes.

- v13.55 passed 2,503 source checks and Chromium/WebKit (49547856274). v13.56 removes six migration aliases while preserving exact repair ordering, compatibility scopes and two XP repair passes. Cached static micronutrient limits per active field definition, single-pass direct-run link validation and latest weight selection, Set-based legacy removal, lazy draft cloning before first mutation, and removed duplicate tab visibility listeners (central tabs already updates all tagged children). Added migration order, nutrient boundaries, direct-link, draft preservation and weight oracle tests. Both integrity hashes resealed and scripts parse; CI pending. No physical-device speed claims or schema changes.

- v13.56 passed 2,665 checks and both browser engines (49549488285). v13.57 reuses computed IndexedDB deltas, skips unchanged synchronous fallback writes while retaining stale-writer checks, avoids unchanged status/timer text updates and progress-summary DOM rebuilds, and stops rest-timer polling when idle, stopped or expired. Rollback snapshots, migration compatibility and revision safeguards retained. Added no-op/quota/stale-writer tests and real-browser rest timer, status mutation and revision/undo checks. Both hashes resealed, syntax checked; full CI pending. UI layout unchanged; physical-device profiling remains unverified.

- v13.57 CI failed at seeded stress operation 27: the test edited a workout from 49 minutes to 49 minutes and expected a quota write error, although the new no-op optimization correctly avoids writes. v13.58 distinguishes no-op edits/hydration from actual mutations in the independent model while preserving exact state and persisted-byte rollback assertions. Browser suite did not execute on v13.57. Pre-UI audit also fixes custom-food library imports accepting nested unsafe properties/depth and invalid micronutrients, portion scaling retaining unscaled micronutrients, and stale online food/barcode responses after editing or clearing lookup inputs. Added import and portion correctness tests plus lookup invalidation guards; syntax and integrity verified. Full CI pending; no layout changes. Official exhaustive military score-table verification, physical iPhone testing, independent security assessment and accessibility testing remain open.

- v13.58 verified: 2,686 checks and both browsers (49574975420). v13.59 CSS-only mobile UI refinement: consistent page hierarchy, two/three-column section controls, improved touch targets, macro readability, navigation and form styling. Inline application script byte-for-byte unchanged; offline HTML hash updated. Added responsive browser checks at 320/390/430px. CI and physical visual review pending.
