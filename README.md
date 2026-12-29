# proto-template

A starter that turns a `brief.json` into a live, clickable prototype on GitHub Pages, with no manual step after the push.

## How it works

1. Edit `brief.json` and push it to `main`.
2. `build.yml` starts itself again as a manual-style run (the Claude Code Action does not accept push events), runs Claude Code, which builds the site described in the brief, following the house rules in `CLAUDE.md`. The workflow checks that the site builds and commits it to `main`.
3. `build.yml` then calls `deploy.yml`, which builds with Vite and publishes to `https://<user>.github.io/<repo>/`. The live URL is printed in the run summary.

Any other push to `main` (for example a hand edit to a page) deploys straight away through `deploy.yml`.

## Stack

Vite, React, React Router (`HashRouter`, so every screen works on Pages) and Tailwind CSS v4. All dummy data lives in `src/data.js`.

## One-time setup for each repo made from this template

- **Settings > Pages > Build and deployment > Source:** GitHub Actions.
- **Settings > Secrets and variables > Actions:** add `CLAUDE_CODE_OAUTH_TOKEN` (from `claude setup-token` on a paid Claude plan) or `ANTHROPIC_API_KEY`. Secrets are not copied when a repo is made from a template.
- The repo must be public for free GitHub Pages.

## Run locally

```sh
npm install
npm run dev
```

## `brief.json` fields

`app_name`, `repo_name` (`proto-` plus 2 to 4 lowercase words), `pitch`, `problem`, `target_user`, `screens` (3 to 5, each with `name`, `path` and what it `shows`), `data` (entities with `fields` and `sample_rows`) and `style` (`primary_colour`, `tone`). Use sample data only.
