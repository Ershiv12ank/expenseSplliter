# expenseSplliter

SplitJourney — a responsive, offline-ready group expense splitter built with dependency-free HTML, CSS, and JavaScript.

## Android & Mobile Support

- **Installable PWA**: Open the deployed site in Chrome on Android and tap **Install app** (or **Add to Home screen**) to run it standalone like a native Android app.
- **Offline-first**: Cached via a service worker (`SplitJourney/sw.js`), with all group data saved locally in `localStorage`.
- **Mobile-optimized UI**: Safe-area support, 44px+ touch targets, single-column mobile forms, and native Web Share integration.

## Local Development

Serve `SplitJourney/` with any static server:

```bash
python -m http.server 8000 --directory SplitJourney
```

Then visit `http://localhost:8000`.

## Tests

```bash
node SplitJourney/test.js
```
