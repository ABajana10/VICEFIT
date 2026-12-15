# VICEFIT

A local-first fitness journal and RPG-style progression web application.

**Current application version:** v13.68  
**Web app:** https://abajana10.github.io/VICEFIT/

## Getting started on iPhone

1. Open the web app in Safari while online.
2. Use Share → Add to Home Screen.
3. Open VICEFIT and complete the walkthrough. Configure profile, units, body measurements and goals.
4. Create or import a training plan, or log activity directly.
5. Open More → Settings and export a JSON backup to Files. Keep a copy outside the app.

## Main features

- Training plans, completed sets, workout drafts, rest timers and progression history.
- Additional fitness: pull-ups, push-ups, squats and plank (seconds), each awarding 0.5 Strength XP per repetition or second. The daily Strength cap of 60 XP is shared with other Strength activity.
- Nutrition, hydration, recovery, running, military fitness records, character progression and analytics.
- Local data persistence and backup/restore; offline core application after successful caching.
- Light and dark themes, text size preferences and high-contrast options.

## Release verification

The v13.68 application and final stress-test suite at commit `deab12511aae1fecc61cbb96800af8ef85bad0f2` passed 2,752 automated regression checks and Chromium and WebKit browser tests. The suite includes a 20,000-record mixed-activity XP stress test with 25 edit/delete/reinsert cycles, persistence and transaction testing, and offline and mobile viewport coverage.

[Verified workflow](https://github.com/ABajana10/VICEFIT/actions/runs/49593030814)

Run the checks locally from the repository root:

```sh
node tests/regression.mjs
npm install --no-save --package-lock=false playwright@1.51.1
npx playwright install chromium webkit
node tests/browser.mjs
```

## Limitations and device acceptance

- This is a web app, not a native iOS App Store application. Apple Health import is file-based; live HealthKit access is not supported.
- Online food lookup and initially downloading the optional barcode scanner require a connection. Camera/GPS permissions and background operation depend on the device and browser.
- Local storage is not cloud synchronization and may be cleared by the browser or user. Back up regularly; do not clear website data before exporting.
- PFT/CFT estimates and records are unofficial; use applicable official standards to verify scores.
- Automated WebKit testing is not a substitute for testing the deployed app on an actual iPhone. Live deployment and physical-device acceptance remain to be confirmed.

For final device acceptance, check the version in More, export a backup, test a small exercise log and its XP, edit and delete the test record, verify hydration and workout draft persistence after closing and reopening, and confirm the installed application reopens offline after the initial online load.
