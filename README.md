# VICEFIT

A local-first fitness journal and RPG-style progression web application.

**Application version:** v13.133

## Exercise spellings in v13.133

Search and exercise guides recognize plural pulldowns, pushdowns and fly variations. Records and progression match flies, flyes and flys to their specific catalog exercise while retaining the original workout entries.

## Legacy migration in v13.132

Backup verification preserves missing exercise IDs on valid legacy workouts, plans and archives. This keeps the backup identical to the original stored records during migration review.

## Military scoring in v13.131

Standard three-mile run, movement to contact and maneuver under fire calculations use the detailed rows in [MCO 6100.13A Admin CH-5](https://www.marines.mil/Portals/1/Publications/MCO%206100.13A%20W%20ADMIN%20CH-5%20%28SECURED%29.pdf), tables 2-5, 3-3 and 3-5. The run uses the next slower listed time between rows. The detailed MANUF rows award 100 at 2:54 for women 36–40 and 2:58 for women 41–45. Previously entered official results remain user-attested. Altitude calculations still require verified timed points.

## Scheduled recovery in v13.130

When the active calendar includes templates marked with deload124, those sessions determine recovery timing, including after postponements. Programs without scheduled deload markers retain the four-week fallback. Manual recovery, named recovery sessions and rest-day protections still apply.

## Lighter sets and draft recovery in v13.129

Lighter sets and load adjusts the selected exercise and marks the workout as recovery. Reopening keeps other exercises’ remembered weights and approved targets when training history still supports them. Choosing a full deload resets generated targets. Recovery blocks new increases.

## Timed draft recovery in v13.128

For imported timed exercises with rep-range memory enabled, a regular set must match the programmed rep range to support a weight carried from a max test. Reopening a draft preserves manual targets and recorded attempts.

## Zero-rep attempts in v13.127

When reopening an older timed draft, a zero-rep training attempt cannot justify keeping a weight carried from a max test. Completed sets, pending inputs and manual targets stay intact.

## Draft recovery in v13.126

Older timed drafts now check remembered loads against available test and training records. When only a test supports a remembered target, the programmed target returns. Direct target edits and entered measurements stay in place.

## Test-day history in v13.125

Timed repetitions and weighted lifts now use the same test-day filter when selecting working weights. Max tests remain in workout history and records. Regular timed sets still match by duration.

## Timed-repetition targets in v13.124

- New workouts keep the scheduled timed sets even when the account and program both use last performance. Reviewing remembered targets preserves fixed weights, intervals and programmed repetitions. Ammo-can practice keeps its prescribed load.
- For other timed repetitions, a reviewed match can fill a zero load from compatible history. Last performance can fill optional repetitions and repeat compatible sets for open targets. To change a fixed target, edit it directly.
- Reopening older drafts repairs conflicting remembered targets while retaining manual edits and logged measurements.

## Consistent training and nutrition labels in v13.123

- Ammo-can lifts with spaces, joined words, periods, slashes and dashes share the same conditioning classification and fixed-load protection.
- Schedule-matched nutrition and working-weight memory recognize the same 1RM labels, even without an explicit top set. Existing deload overrides and manual nutrition targets still take priority.

## Protected exercise labels in v13.122

- Ammo-can practice retains its prescribed load across joined names, spaces, underscores and dash variants. Search, guides and muscle reports recognize the same spellings.
- Session names such as Bench 1‑RM exclude preliminary sets as well as single attempts from regular load memory. Saved exercise IDs, tracking units and CFT scoring rules are unchanged.

## Timed exercise search in v13.121

- Workout search, global search and movement guides recognize timed labels before or after the movement name, including parentheses. Burpees and sit-ups now appear under Full body and Core in both volume and recovery reports.
- Search results keep their original tracking modes. Duration-only history remains separate from counted repetitions.

## Duration-based movement guides in v13.120

- Custom push-ups, pull-ups, squats, burpees and sit-ups ending in "(timed)" reuse the corresponding exercise demonstrations and muscle labels. Timed workouts still record seconds and keep their history separate from repetition counts.

## Working loads and effort in v13.119

- Matching sets with different effort ratings retain their load. Progression still checks every working set. Combined comparisons use the highest reported effort and preserve missing ratings.
- The memory lookup shows conflicting entries with their names, dates and measurements, including conflicts in earlier rep ranges. Exact matches still take priority when loading a workout.

## Conflicting exercise history in v13.118

- An exact match takes priority. When only other spellings match, VICEFIT compares the full ordered sets. If they disagree, it keeps the programmed target and withholds progression. It does not substitute an older weight or profile default.
- With rep-range memory enabled, this check runs independently for each rep range. Unambiguous ranges remain usable. Stored workouts and personal records are unchanged.

## Rep-range memory and progression in v13.117

- With rep-range memory enabled, missing ranges are filled from equivalent spellings in the same session before consulting older workouts. Exact entries keep priority within a range. The memory lookup displays the combined bands.
- Progression evaluates working sets across equivalent names in the same tracking mode. Failed sets and high effort prevent increases. Warm-ups, drop sets and unrelated movements stay separate.

## Same-session history and run records in v13.116

- If two spellings appear in the same workout, weight memory and progression use the exact stored exercise identity first. A single compatible spelling still works across separate days. Duplicate entries for one exact identity remain ambiguous.
- Run records and graphs compare equivalent fraction, decimal, hyphen and interval notation. The comparison keeps the workout type, distance units and interval structure distinct. Original diary entries stay unchanged.

## Exercise history and run notation in v13.115

- Supported singular, plural and alternate catalog spellings share weight memory, progression history, records and graphs. Saved exercise names and IDs stay intact. Tracking modes and equipment variants remain separate.
- Fractional distances such as 1/2 mile, .5 mi and ¾ mile count as cardio. An interval name such as 4 × 400 m with one timer covers the block. When using multiple timer rows, log one repeat per row. Only completed rows count. Existing journal distances and XP allocations are preserved.

## Interval distance, muscle groups and backup portability in v13.114

- Run distances in exercise names apply to each completed set. Four 400 m repeats require 1,600 m in the journal. Record comparisons use that total with the combined time. Old journal entries remain unchanged.
- Muscle maps use the same catalog matches as exercise guides for alternate spellings and plurals.
- Standard backups keep explicit activity choices outside the session fields older versions validate. The v13.110 export is still available for older readers that cannot interpret automatic splits or tied runs.

## Activity overrides and run records in v13.113

- Automatic uses completed activities. Pick an activity to credit one completed category in a partial session. Linked runs and elapsed time requirements still apply.
- Run records recognize compound distances and rounded kilometre entries such as 4.83 km for three miles. The diary keeps the entered measurement.
- New v13.110 copies retain selection details separately. v13.110 cannot display ambiguous tied records. Return to v13.113 with unchanged run details to restore them. For earlier copies with missing selections, reselect the run or use the standard backup.

## Session validation and backup compatibility in v13.112

- Mixed workouts allocate unmeasured minutes to completed activities, including legacy cardio. Completed timed repetitions count toward the elapsed budget.
- A single activity can be reassigned manually when no run is linked. Completed intervals still have to fit. Use a split for mixed sessions.
- Written distances and numeric distances use the same parser. Combined runs reserve at least 0.01 mi per unknown segment, the minimum journal distance.
- The optional v13.110 backup freezes allocations and omits tied-run selections. Keep the standard backup for full editing behavior. Neither export modifies the saved account.

## Activity credit and run matching in v13.111

- Automatic splits use checked activities and recalculate after edits. Explicit splits are preserved. Existing stored splits can be recalculated by clearing the split checkbox.
- Timed work shares one whole-minute budget. Fractional minutes go to the largest remaining seconds, with enough Cardio time reserved for the run journal.
- Select the matching exercise for equal run times. Combined distances must cover all known segments. Older cardio rows cannot generate lifting records.

## Timed sessions in v13.110

- The workout clock covers completed timed cardio and Focus work. Mixed sessions reserve those minutes automatically unless you enter a split. Review the allocation before saving.
- Link the run journal to one matching effort or the combined running time. Combined records are separate. Distance comparisons use five decimal places in miles and keep raw measurements intact.
- Timed military names support event prefixes and distance-first labels. Explicit distances are checked against journal entries. You can edit old notes without changing earlier times or XP.

## Workout accuracy in v13.109

- Timed runs with one matching linked distance compete on fastest time at that distance. Unlinked cardio has no hold PR. Previous workouts are left intact.
- New saves check elapsed cardio against allocated minutes and compare timed running sets with the linked journal entry. Military runs, rucking and hiking default to Cardio. Yoga defaults to Focus.
- The optional v13.93 routine download splits durations above 500 seconds into balanced segments while preserving total time. It refuses conversions over 60 sets per exercise. Regular downloads keep the original sets.

## Timed cardio in v13.108

- Easy Run (timed) defaults to Cardio. Mixed sessions offer distance, elapsed time and the activity split.
- Modern timed sets accept up to 14,400 seconds. Repetition counts and the legacy routine format retain the 500-rep limit.

## Workout logging in v13.107

- Add or substitute any of the six built-in timed-rep exercises on first use. Saving the draft records the tracking mode alongside the workout. Existing weighted names stay weighted.
- Both timed wrist stretches appear under Forearms in the picker and muscle map.

## Movement search in v13.106

- Exact titles appear first in the movement guide. Plank still defaults to a timed hold when adding a workout exercise.
- Muscle filters and workout choices use the same catalog. Alternate names link to equivalent entries, including Pull-up (assisted) and Hanging Knee Raise.
- Search accepts common plurals. Existing workout IDs, tracking modes and stored measurements are unchanged.

## Search and chart corrections in v13.105

- Exercise search recognizes alternate spellings in saved workouts, exercise selection, exercise memory and movement guides.
- Searching for Plank prioritizes the timed hold. The original rep and load option remains available for existing programs.
- Chart ranges use logged measurements. The goal line still uses the full scale.

## History and exports in v13.104

- Results and Training lab support custom ranges up to 3,650 days.
- Results → Body & recovery combines diary totals, hydration XP, weight, sleep and recovery dates in 30-entry pages.
- Results → Export defaults to the selected dates. Select All saved workouts to export measured sets across the full history. The incomplete coverage warning applies to both choices.

## Workout and diary updates in v13.103

- Logging water or food keeps the sample label until goals are set. Weekly targets require personal goals on every day.
- Workout graphs start with separate sessions. Switch to daily totals for the combined view.
- Training lab charts include average workout minutes, external volume, extra reps and extra plank seconds per logged day.

## Workout and diary updates in v13.102

- Reusing last performance supports reviewed load increases and reductions on eligible workouts.
- Runs & timers shows pace, recent totals, longest distance, best pace, latest GPS route and a paginated journal. Select a run to open its date.
- History can delete a workout and its attached planned run together after confirmation. Independently recorded runs remain separate.
- Weight charts show change from the profile start and progress toward the goal. Movement guides include an optional ACE link.

## Workout and diary updates in v13.101

- In a planned running workout, enter distance and elapsed time, include the run in Cardio minutes and apply session details. Saving creates one linked run. Edit it from the original workout. Clearing both fields removes the linked run upon saving.
- **Results → History** opens editable active sessions and independent activities. The active program summary counts scheduled sessions through today. Missed sessions exclude today and partial workouts.
- **Training lab → Exercise progression** shows older rep thresholds and increments. Explicit newer rules take priority. Safety limits still apply.
- **Training lab → Charts** shows logged-day averages and the last two weeks of weigh-ins ending on the selected date. Missing XP observations leave gaps.
- For custom foods choose grams, ounces by mass or servings. The diary and meal planner store grams using the reference serving on the selected food.

## Workout updates in v13.100

- **More → Training lab → Search records** opens matching exercise guides, workouts and food entries. Guides list available home and equipment-free alternatives.
- Review both reps and weight before applying a rule. Eligible double, fixed-step and percentage proposals use the configured minimum reps. The working minimum is two reps. A rule preview for a new workout checks the same targets as the session.
- If two comparable days at the same load and reps have RPE 9 or higher on every working set, the workout can suggest a 10% reduction. A configured reps-in-reserve reduction takes priority and uses one increment. Approval only changes the current workout.

## Workout updates in v13.99

- Assign adjacent exercises the same superset letter. Apply a set or use quick log to move to the next partner. Rest starts after the round. In **Adjust training**, save exercise rest from 5 to 900 seconds or clear it to use the session default. A running countdown survives navigation and reload using a local deadline.
- **Add exercise** previews eligible working sets. **Exercise memory** shows six rep bands. The recovery report uses all available primary training dates while workload totals keep their original windows.
- New splits respect the saved carry preference. Without a preference they follow the prescription. With last-set reuse explicitly selected, eligible targets can prefill on opening a new session.
- On eligible weighted sessions, review an optional extra rep at the current load when no load increase is proposed. The default ceiling is 12 reps. A configured double-progression range uses its own ceiling.

## Saved-account controls in v13.98

- Substitutions preserve set counts. Matching tracking types retain rep or time targets and look up the replacement’s working loads. Different tracking types start with fresh targets. Review the preview before confirming.
- In **More → Training lab**, search **Exercise memory** for last working sets. In **Schedule, templates & Calendar export**, change the active program’s progression setting. In **Build your split**, select an earlier workout under **Reuse a workout** to share its prescription.
- Choose **Most reps in one set** on individual exercise charts. The repetition total remains available. In **Train → Movement library**, filter by muscle group.
- The plate calculator accepts sizes such as `45,10,5` with unlimited quantities or per-side counts such as `45:2,10:1,5:2`. In **Storage & integrity**, export recovered records separately when present.

## Saved-account shortcuts in v13.97

- Open **More → Quick start for saved accounts** to replay six steps. Finish saves the profile name and weight unit. Exit discards the walkthrough edits.
- Under **More → Training lab → Exercise progression & % 1RM**, register a custom movement or save rest and generator preferences. Common spelling variants share preferences. Saving an updated choice resolves older conflicting spellings.
- Under **Adjust training**, copy the first applied set to remaining unchecked sets. Check the confirmation carefully because this includes drop sets and warm-ups. Completed sets and targets stay unchanged.
- Select a template in **Routine folders and exports** and choose **Use selected template**. Review the plan before switching.
- Use the meal filter when copying diary entries. **Adaptive calorie review** opens the existing goal review and requires explicit confirmation before saving.
- Hydration trends convert fluid ounces to the selected unit. Charts omit estimated historical targets.

## Restored saved-account controls

Open **More → Training lab**. In **Schedule, templates & Calendar export**, download the active program as an ICS file, save a reusable copy or insert 1–30 recovery days within the 180-day limit. Save a draft or workout first to copy its targets to future unlogged repeats. Earlier sessions, actual measurements and existing drafts stay unchanged.

**Exercise progression & % 1RM** includes generator preferences and per-exercise rest seconds. Choose **Adjust training** inside a session to reduce unchecked sets, lighten a standard exercise or apply the current block range. Removing planned sets may make the workout partial. **Nutrition, body, XP & effort charts** includes date filters and rating-of-perceived-exertion summaries.

**Storage & integrity** checks saved data and requests persistent storage where the browser supports it. Reset replaces the active account after a backup download request and explicit confirmation. Keep a verified backup outside the browser. In Apple Health history, use the individual delete button to remove just one import.

## Training lab

In a saved account, open **More → Training lab**. Training tools use the same local database as the planner.

- **Equipment profiles** saves individual equipment selections and reads older gym, home and bodyweight profiles. Open **Build your split → Automatic workout generator** and choose a profile, split, experience level, objective and time budget. Review the seven editable days before activating a plan. Zero loads leave starting weights open.
- **PFT calculator, results & test goals** estimates points and saves raw pull-up, plank and three-mile run results separately. Enter times in seconds. A push-up or rowing calculation cannot be saved as a pull-up or run. Set a target date for either test. Use Results for CFT entry.
- **Recovery, workload & strength trends** shows rolling training totals, recovery feedback, primary and secondary involvement, and individual rep records. Enter a target load to see a simple projection when enough training dates exist.
- In the **food diary**, open **Paste nutrition label** to extract per-serving macros from English text. Adjust for the portion and review before saving. **Adaptive energy expenditure** needs at least 21 complete eating days and four weigh-ins in each outer week of a 28-day period. It leaves calorie targets unchanged.

- Build a repeating split of up to 14 days for a program lasting up to 180 days. Add exercises on training days and leave rest days empty. Review and confirm the plan before switching. The PFT/CFT generator also creates a separate 4–16 week text guide you can download.
- Edit or remove exercise rules. Preview the last qualifying performance. The percentage method uses an estimated max from 2–10 rep working sets and rounds down to your selected increment. Saved workouts keep prescribed reps. Fixed weights, recovery and test days remain protected. Review changes in the session before accepting them.
- Enter the number of plates available **per side**. Record rucks separately from XP. Compare dated progress photos, log circumference measurements and explore the last seven days of working sets.
- Equip an unlocked title and emblem, search records, or export food, activity and progression CSVs. Progress photos are private to local storage and included in account backups. Keep backups secure.

## Saved account tools

Open your saved account and scroll below the campaign planner.

- **Routine folders and exports** groups active, archived and scheduled programs with saved templates. Select one, then save a folder name or leave it blank to unfile it. Export downloads a version 2 plan without your diary or results.
- **Create a plan with ChatGPT** provides both prompt versions. Version 2 is selected by default. Review the instructions before sharing anything.
- **Apple Health import and history** accepts export.xml or a Shortcuts summary JSON. Existing measurements and deliberate water clears take priority. Imported workouts stay separate from VICEFIT activity XP. Clearing imported workouts leaves measurements intact.

Activating a replacement immediately or resuming another archive cancels a pending switch. An additional workout keeps that switch scheduled. On draft resume, accepted progression targets are checked against the latest reps, effort and load. Completed sets and distinct manual weights stay in place.

## Schedule integration

New saved-account workouts containing only recognized aerobic or assessment entries default to Cardio. Split actual minutes on mixed days. Run and assessment placeholders entered as a single unweighted repetition are excluded from lifting records. Existing activity allocations are preserved.

With schedule matching enabled, saving a deload updates today's targets. A manual nutrition override still wins. When you already have a program, a future replacement keeps the current schedule and targets active. Open the saved account on or after the start date to switch automatically. You can cancel beforehand and keep the replacement in the archive.

Bench and squat checks, assessments and submaximal sessions are excluded from working weight history. Reopening a workout draft refreshes stale carried weights while preserving completed sets and different weights entered by hand. Review the targets before lifting. Substituting a lift for a run updates the default activity. Check the minutes split if you set one yourself.

Regular weighted sets can receive an optional increase when the plan calls for fewer sets. Repeating the same reps requires two separate qualifying performances with effort recorded. Check days are excluded.

## Protected weights

Singles and max tests stay in your workout history. The next regular workout uses the last compatible working weight if available. Scheduled weighted singles, test days and explicit working weights resist both automatic and reviewed carry. Marking a session as a deload restores programmed targets for untouched sets and preserves completed sets and custom measurements. A zero target means the program leaves the load open. Choose the appropriate load before logging your sets.

## Remembered working weights

In a new saved-account workout, Prescribed targets fills unspecified weights from compatible working sets. The plan controls the reps. An unchecked set earns no credit. Fixed weights, warmups, drop sets, single reps and programmed recovery sessions keep their targets. The separate Last compatible performance mode still uses explicit review.

When the plan reduces repetitions, a completed session of uniform working sets can qualify for an optional increase. The default step is 5 lb with a 5% limit. Without recorded effort, all prior sets must exceed the new goal by at least two reps. Recorded high effort, readiness flags and incomplete sessions block the suggestion. Confirm an increase to change the targets. You can always edit individual sets.

**Web app:** https://abajana10.github.io/VICEFIT/

## v13.75 workout activation

In Train, import a version 2 routine, choose the start date and targets, then tap **Activate workout plan**. If prompted, download and keep your verified account backup and confirm the one-time upgrade. The upgrade switches off legacy editing and replaces legacy undo with the account journal. Check the date and tap **Confirm activation** for an immediate switch or **Confirm schedule** for a future replacement. Your previous plan is archived when the switch happens.

Already upgraded? Open the saved account, choose a workout file, check the date and target carry mode, then use **Review program** and **Confirm activation**. Finish or resolve unfinished workouts before switching. Draft edits remain temporary until you activate or download a copy.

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

## v13.74 nutrition and schedule matching

Open Nutrition → Goals & body or Goals and cycling in a saved account. Review a nutrition goal and enable matching for a schedule with training and rest days. Targets use the full plan so switching away and back preserves the same baseline. Matching pauses for a single day type and resumes when a mixed plan is activated.

- Today’s training demand lets you review and confirm a missed, substituted or extra session for one day. Missing logs alone never reduce a target. Choose Scheduled to reset.
- Demand estimates use session titles, deload flags, exercises, prescribed sets and repetitions. These are planning estimates, not measured energy expenditure.
- Changing calories alone adjusts carbohydrate grams. Changing protein, carbohydrates or fat alone updates calories. If both change, the totals must agree within 5 kcal. Manual calorie or macro edits disable cycling. Water and sleep edits retain it.
- Enabling a cycling method replaces the previous one. Turning cycling off restores the base. Review profile changes before restarting trend suggestions.
- If you previously used two-day matching, review and reapply your goal to enable workout-specific targets. Export a backup before updating and reopen online.

## v13.73: timed repetitions and verified saved account

This release adds an independent timed-repetition measurement (load, repetitions and seconds). Legacy timed holds remain unchanged. To enable the new account, use More → Settings → Version 2 storage readiness. Review the saved database, download and retain the verified backup, then explicitly confirm the migration. Reopen using **Open saved account**. Account migration disables legacy writes; it is not necessary just to keep using the existing version-1 workflows.

Inside the saved account, review/import version-2 routines, select a program day, log measured timed repetitions (including valid zero-rep attempts), save/resume drafts or partial workouts, and review history/records, hydration, nutrition, rewards, military evidence and recovery. Imported workouts do not automatically count as official CFT tests. Legacy records without sufficient evidence remain protected; review or export them instead of guessing missing values.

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

After deployment, export a backup, close existing VICEFIT tabs/windows and reopen online. Verify v13.112 in the page title, test hydration and Focus activity sharing the cap, check edits/undo and measurement units, then reopen offline after initial caching. Verify existing workouts, nutrition and backups remain available. Do not delete website data to force an update.

**Rollback/recovery:** retain the verified version-1 backup before opting into version-2 storage. If the release has a problem, preserve the current account with a version-2 backup on a compatible build and report the issue. Reverting application code does not downgrade the database; older versions cannot safely write a migrated account. No data reset is required to update.