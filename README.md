# Tempo · Workout tracker

[**Open Tempo**](https://jenyademchenko35-web.github.io/tempo-workout/) · [Telegram (RU)](https://t.me/tempo_workout_app) · [По-русски](README.ru.md) · [Download for offline use](https://github.com/jenyademchenko35-web/tempo-workout/releases/latest)

[![Tempo — Train at your own pace](pwa/cards/en.png)](https://jenyademchenko35-web.github.io/tempo-workout/en/)

Tempo is a free workout tracker for the browser. Log a whole round in one tap or follow a guided workout with a rest timer. Your plan, records and hero stay on your device.

[English](https://jenyademchenko35-web.github.io/tempo-workout/en/) · [Русский](https://jenyademchenko35-web.github.io/tempo-workout/ru/) · [Deutsch](https://jenyademchenko35-web.github.io/tempo-workout/de/) · [Français](https://jenyademchenko35-web.github.io/tempo-workout/fr/) · [Español](https://jenyademchenko35-web.github.io/tempo-workout/es/) · [Português](https://jenyademchenko35-web.github.io/tempo-workout/pt/) · [Polski](https://jenyademchenko35-web.github.io/tempo-workout/pl/)

## [Join the 3 in 7 challenge](https://jenyademchenko35-web.github.io/tempo-workout/3/?lang=en)

Log at least one set on three different days in any seven-day window to unlock **Neon** and **New Year** together. Preview both in the challenge and switch between them in **Hero**. If you already earned Neon, New Year is in your collection too. Both stay available year-round. **Invite a friend** shares a public invitation without your workout history.

## Your first workout

1. Open **Today**. The starter routine has five rounds of 20 push-ups and 10 crunches. Change the exercises, round count, pauses and rest days in **Plan**.
2. Tap **Workout** to go step by step, or **Log round** to record both exercises. If you have already logged the push-ups, **Finish round** adds just the crunches.
3. Check **Progress** for weekly, monthly and yearly totals. Select an exercise to chart it, or tap a personal record to see that day.
4. Visit **Hero** to pick a look and check your achievements. Each set earns 10 XP, plus 25 XP for finishing a daily plan. Planned rest days preserve your streak.

## Strength training

Open **Plan → Add exercise → Weights** for the bench press, overhead press, deadlift and biceps curl. You can also use weights with your own rep-based exercises. Pick **Per set** to plan different reps and loads for each set. Add or remove rows to vary the number of sets independently of the rest of the routine.

Confirm the reps and total external weight in kilograms when logging each set. Leave the weight blank for a bodyweight set. Tap the pencil on an exercise card to correct a previous entry. **Progress** charts total volume (reps × kg for each logged set with a weight) and the top weight for individual exercises.

## Bring your own routine

Open **Plan → My plans → Paste a plan**. Choose the order of the numbers. This example uses **kg × reps**.

```text
Bench press: 100×10, 110×8, 115×6, 120×4
Push-ups: 20, 20, 15
Plank: 30 s, 45 s
```

Replace the sample numbers with your own. Put each exercise on a new line. Separate sets with a comma and a space. For an entry like “5×20” without weights choose **Sets × reps**. A routine can have up to 12 exercises and 20 sets per exercise. Review it, open it in the planner and choose days when saving.

**My plans** has two template slots, **Home** and **Gym**. Store the selected day's exercises, targets and rest time, then open a template to edit or schedule it.

**Plan → Share plan** creates a link to one routine. Anyone with the link can see the exercise names, including custom names, reps, weights, timed targets and rest interval. This information is encoded in the URL fragment after `#` without encryption. The link leaves out your profile, calendar and training log. The recipient can preview the routine and choose whether to save it. Links also work in **Paste a plan**.

## Repeat a workout

Choose a past workout in the calendar and tap **Repeat**. The completed sets become targets in a new draft using the reps, weights and durations you logged. This preserves the original log and leaves the new workout unmarked.

**Last time** shows your most recent entry for the same exercise and set number. Tap it to fill in the form. You can still change the values before confirming.

Open **Plan → Plates** or the plate calculator in the set editor. Enter the total weight including the bar, the bar weight and the available pairs of plates. Save your equipment to reuse it. The calculator shows how many plates to put on each side. If the total is unreachable, it shows the closest lighter weight.

## Weekly recap

Under **Progress → Weekly recap**, the current week is compared with the same weekdays one week earlier. Completed weeks use all seven days. The report starts with totals and no personal name. You can opt in to adding up to five exercises, including their names and results. Preview the message before opening Telegram to select a recipient, or copy it instead.

Tempo 3.4 imports earlier backups. Strength exercises and recorded weights require 3.3 or later. Backups with templates, saved equipment or individual timed targets require 3.4 or later.

<a href="https://jenyademchenko35-web.github.io/tempo-workout/en/">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="images/tempo-dark.png">
    <img alt="Today’s workout in Tempo" src="images/tempo.png">
  </picture>
</a>

## Offline use and privacy

Open the website once while connected. After the cache loads, the tracker works offline. You can also add it to your device’s home screen or download the standalone HTML from [Releases](https://github.com/jenyademchenko35-web/tempo-workout/releases).

No account is needed. Tempo does not send workout records to a server. The website, the standalone file and different browsers have separate local storage. Before switching devices or clearing browser data, use **Settings → Save backup**. Choose **Import** on the new device. Confirming an import replaces the current data. Keep your backup private.

Use **Settings → Theme** to choose light, dark or your device setting. The globe button switches languages without resetting a workout. **Settings → Copy app link** shares a localized URL without your history.

## Run locally

Serve the ready-to-use site with Python 3 and visit [localhost](http://127.0.0.1:8080/).

```sh
python3 -m http.server 8080 --bind 127.0.0.1 --directory docs
```

## Build and test

```sh
python3 build.py --standalone
node test/model.cjs
python3 test/locales.py
```

The build uses the Python standard library. The model tests use Node.js built-in modules. The generated web app is in `docs/`. The standalone build is `tracker.html`.

- `src/` contains the UI, data model, chart and timer logic, and original SVG illustrations.
- `src/locales/` contains seven UTF-8 message catalogs. The build checks for missing keys and mismatched parameters.
- `pwa/` contains the service worker, manifest, icons and localized link previews.

GitHub Pages serves `main` from `/docs`. If you deploy your own copy, update the public URL in `build.py` and `src/language.js`, then rebuild.

[Onest](https://github.com/googlefonts/onest) is distributed under the [SIL Open Font License 1.1](fonts/OFL.txt).
