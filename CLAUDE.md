# House rules for prototypes

This repo turns `brief.json` into a clickable frontend prototype that is published on GitHub Pages. You are building a prototype to show an idea quickly, not a product. Favour a small, working, good-looking site over a large one.

## What to build

- Read `brief.json`. Build every screen it lists, and nothing it does not ask for.
- Make it feel real: working navigation, and filters, search, forms and buttons that act on the dummy data in memory (React state). A form "submits" by updating state and showing a confirmation.
- Use `brief.json`'s `style.primary_colour` for `--color-brand` in `src/index.css`, and pick a matching soft tint for `--color-brand-soft`. Follow its `style.tone` in copy and layout.
- Set `<title>` in `index.html` to the app name.

## Hard rules

1. **Static frontend only.** No backend, no server code, no serverless functions, no database.
2. **No external calls.** No `fetch`, no third-party APIs, no analytics, no CDN scripts or fonts. Everything ships in the build.
3. **All dummy data in one file:** `src/data.js`. Pages import from it. Use the sample rows in `brief.json` and add more in the same style if a screen needs them. Sample data only: never real people, companies, emails, phone numbers or figures.
4. **One page per screen.** Each screen in `brief.json` gets its own component in `src/pages/` and its own route in `src/App.jsx`, and an entry in `screens` in `src/data.js` so it appears in the navigation. Shared pieces go in `src/components/`.
5. **Keep the stack.** Vite, React, React Router (`HashRouter`, already set up) and Tailwind CSS v4. Do not add dependencies unless a screen truly cannot work without one; prefer plain React and Tailwind. No UI kits.
6. **Keep the build passing.** Run `npm run build` before you finish and fix every error. The site must build with no manual step.
7. **Do not touch** `vite.config.js`, `.github/`, `brief.json` or this file. Do not run `git` commands; the workflow commits your changes.
8. **Responsive and accessible basics:** works on a phone and a laptop, real `<button>` and `<label>` elements, readable contrast.

## Starter layout

- `src/main.jsx`: mounts the app inside `HashRouter`.
- `src/App.jsx`: routes, one per screen.
- `src/components/Layout.jsx`: header with the app name and navigation built from `screens`.
- `src/pages/`: one file per screen. Replace the starter `Home` and `Items` pages.
- `src/data.js`: all dummy data.
- `src/index.css`: Tailwind import and the brand colours.
