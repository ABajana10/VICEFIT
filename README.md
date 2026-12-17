# VICEFIT

A local-first fitness journal and RPG-style progression web application.

**Application version:** v13.73

**Web app:** https://abajana10.github.io/VICEFIT/

## Getting started on iPhone

1. Open the web app in Safari while online.
2. Use Share → Add to Home Screen.
3. Open VICEFIT and complete the walkthrough. Configure profile, units, body measurements and goals.
4. Create or import a training plan, or log activity directly.
5. Open More → Settings → Data and export a JSON backup to Files. Keep a copy outside the app.

## Main features

- Training plans, completed sets, workout drafts, rest timers and progression history.
- Additional fitness: pull-ups, push-ups, squats and plank seconds, each awarding 0.5 Strength XP per repetition or second. Additional fitness and timed Strength activities share a 60 XP daily cap. Additional fitness is counted separately from full workout sessions.
- Nutrition, hydration, recovery, running, military fitness records, character progression and analytics.
- Local data persistence and backup/restore; offline core application after successful caching.
- Light and dark themes, text size preferences and high-contrast options.

## v13.73: timed repetitions and verified saved account

This release adds an independent timed-repetition measurement (load, repetitions and seconds). Legacy timed holds remain unchanged. To enable the new account, use More → Settings → Version 2 storage readiness. Review the saved database, download and retain the verified backup, then explicitly confirm the migration. Reopen using **Open saved account**. Account migration disables legacy writes; it is not necessary just to keep using the existing version-1 workflows.

Inside the saved account, open ChatGPT routine instructions to copy the version 2 guide. Review compatible version 1 or 2 routine JSON and download a compatible selected campaign as version 2. You can select a program day, log measured timed repetitions (including valid zero-rep attempts), save/resume drafts or partial workouts, and review history/records, hydration, nutrition, rewards, military evidence and recovery. Imported workouts do not automatically count as official CFT tests. Legacy records without sufficient evidence remain protected; review or export them instead of guessing missing values.

Use the saved account's recovery controls to export verified plain or encrypted backups and review recovery/undo/redo. Retain a pre-recovery backup before confirming any replacement. External food search and initially loading the optional scanner remain network-dependent; manual and saved-food logging can work offline. Do not clear website data. For offline use, first finish installation online, close/reopen the app and test airplane mode. Legacy Settings checks the controlling service worker's exact core cache; its readiness message does not guarantee browser retention or physical iPhone installation.

## v13.72: AI-assisted workout program creation

Open Workout Plan → Portable workout routines → Copy ChatGPT prompt. The prompt contains a fitness assessment, the exact routine format, a sample JSON object, full 1–180 day programming rules, and validation instructions. Paste it into ChatGPT, answer the questions, download the resulting JSON, and import it on the same page. Review the start date, schedule, exercise targets and day notes before activating. The prompt is generated locally; no profile or history is transmitted automatically, and the app has no built-in AI service or API dependency. ChatGPT requires internet but imported programs work offline. Recommendations and compatibility of AI-generated files are not guaranteed; the app validates the import.

## v13.71: hydration and Focus XP

Eligible hydration earns 0.5 Focus XP per US fluid ounce, up to the recorded reward water limit for the date and a shared daily Focus cap of 60 XP. Actual Focus activities take priority over hydration. For example, 80 fl oz can earn 40 XP; if 30 XP of actual Focus activity is recorded on the same date, the hydration award is limited to 30 XP.

- Home → Hydration: quick-add water, save the daily total, view the XP breakdown, and undo water changes.
- Body & nutrition → Diary: select the date and use the hydration panel to review or correct water and its XP.
- Character: daily Focus activity and hydration XP breakdown and skill progression.
- More → History: hydration XP in daily records, overall XP summaries, analytics and progression CSV export.
- More → Settings: change water units and configure manual daily goals. Changing units does not change stored water or XP.

Water logged before reward activation is not automatically awarded XP. Historical rewards require verified eligibility and a recorded goal. Editing a water total or an actual Focus session recalculates that day's award; deleting or undoing entries may reduce XP. The reward water limit is frozen per eligible date. Hydration does not count as a workout, Focus practice minutes or practice days. It is not necessary to drink extra water to reach a game cap.

Apple Health file import respects existing manual water records and the same reward rules. Backups preserve reward provenance. Offline updates use a build-specific cache and verify the exact HTML digest before serving it.

## Release verification

The v13.73 final source audit at commit `43f364482cd4994b8593cb0c2c33dd73316f7fdc` passed 13,013 automated regression checks and Chromium and WebKit browser suites, including large plans and histories, concurrent IndexedDB writers, opt-in migration, mixed-mode logging, hydration/nutrition rewards, backup recovery, and mobile reflow. Chromium also verified cached launch, repair and worker-only offline upgrade; WebKit verified open-page offline writes and reconnect.

[Verified pre-release workflow](https://github.com/ABajana10/VICEFIT/actions/runs/49979882664)

The final version-stamped build must pass the repository CI before deployment. Run the checks locally from the repository root:

```sh
node tests/regression.mjs
npm install --no-save --package-lock=false playwright@1.51.1
npx playwright install chromium webkit
node tests/browser.mjs
```

## Limitations and physical-device acceptance

- This is a web app, not a native iOS App Store application. Apple Health import is file-based; live HealthKit access is not supported.
- Online food lookup and initially downloading the optional barcode scanner require a connection. Camera/GPS permissions and background operation depend on the device and browser.
- Local storage is not cloud synchronization and may be cleared by the browser or user. Back up regularly; do not clear website data before exporting.
- PFT/CFT estimates and records are unofficial; use applicable official standards to verify scores.
- Hydration goals and game XP are not medical recommendations.
- Automated WebKit testing is not a substitute for testing the deployed app on an actual iPhone.

After deployment, export a backup, close existing VICEFIT tabs/windows and reopen online. Verify v13.73 in More, test hydration and Focus activity sharing the cap, check edits/undo and measurement units, then reopen offline after initial caching. Verify existing workouts, nutrition and backups remain available. Do not delete website data to force an update.

**Rollback/recovery:** retain the verified version-1 backup before opting into version-2 storage. If the release has a problem, preserve the current account with a version-2 backup on a compatible build and report the issue. Reverting application code does not downgrade the database; older versions cannot safely write a migrated account. No data reset is required to update.

### Saved account after upgrading

Use **Build a routine** or **Edit a copy of selected routine**. Apply each draft change, then review for activation. Confirming archives the current program and preserves its history. Select a compatible campaign for routine JSON or calendar export.

Open **Folders, Health, military & reports** for folder assignments, Apple Health export.xml or vicefit-health-v1 JSON, imported workout removal, PFT logging, the scoring calculator, rucks and the daily progression CSV. The same screen provides account search, plate calculations, exercise memory and rules, 28-day muscle involvement, effort and workload summaries, food library transfers and military goals. Use the routine draft to insert recovery days within the 180-day limit. Imported workouts do not award training XP. Health measurements fill missing fields and preserve existing entries.

Keep the version 1 pre-upgrade file and export a version 2 backup immediately after migration. For old backups, use **Convert and review version 1 backup** in recovery. Compare the replacement with current data before proceeding. Save the current backup separately before confirming. Conversion replaces newer history. Undo reverses the last change only.

For a new split, use **Generate a routine by equipment**. Save or remove equipment profiles in Account Tools. Review every generated draft before activation. The account also supports separate activity and food diary CSV downloads.

If an offline browser cannot read a local file, retry from a downloaded copy or use the text entry under the Health, custom food or backup file selector. Treat clipboard contents as private. Review changes and keep the current account backup before a restore.

Account Tools also includes Character Studio, personal milestones, and private progress photo comparison. In the food diary, paste nutrition facts and check the extracted amounts and serving size before saving. Photos are included in account backups.

Use Account Tools to save a reusable copy of an active or archived program. Select **Start a copy from template** in the saved account to change the schedule or targets. The new draft starts today and the original template remains unchanged. If a water entry is ahead of your device clock, verify automatic date and time and reopen once the clock catches up. Preserve the backup and local data.
