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
