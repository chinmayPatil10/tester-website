# Tester — Product Website

The marketing site for **Tester**, a local-first QA framework that generates
production-ready tests for any codebase with a single command, powered by your own LLM.

Built as a **static site (plain HTML/CSS/JS, no build step)** so it deploys to
GitHub Pages with zero tooling.

## Structure

```
tester-website/
├── index.html              # Single-page landing site
├── assets/
│   ├── css/styles.css      # Design system (tokens) + page styles
│   ├── js/main.js          # Progressive enhancement (nav, copy, reveal)
│   └── img/favicon.svg
├── .nojekyll               # Serve files as-is (don't run Jekyll)
└── .github/workflows/deploy.yml   # GitHub Pages deploy via Actions
```

## Local preview

No dependencies required — just serve the folder:

```bash
cd tester-website
python3 -m http.server 8080
# open http://localhost:8080
```

## Deploy to GitHub Pages

This repo ships a GitHub Actions workflow (`.github/workflows/deploy.yml`).

1. Push this folder to the root of a GitHub repo (e.g. `tester-docs`).
2. In the repo: **Settings → Pages → Source → GitHub Actions**.
3. Push to `main`. The workflow builds and publishes automatically.
4. (Optional) Set a custom domain under **Settings → Pages**; add a `CNAME` file.

> Alternative (no Actions): **Settings → Pages → Source → Deploy from a branch →
> `main` / root**. The `.nojekyll` file ensures assets are served unmodified.

## Design system

Dark theme, defined entirely with CSS custom properties in `styles.css`:

- **Color** — deep near-black surfaces layered by elevation; emerald accent
  (`--accent: #3ddc97`, the "tests passing" green) with an indigo secondary
  (`--accent-2: #8aa2ff`). Semantic pass/warn/fail colors are always paired with
  an icon or label, never color alone.
- **Type** — Inter (UI) + JetBrains Mono (code/terminal); a clamped fluid scale.
- **Spacing** — 4px base scale (`--space-1` … `--space-10`).
- **Radius / shadow / motion** — tokenized; all motion respects
  `prefers-reduced-motion`.

## Accessibility

- Semantic landmarks, skip-to-content link, labelled sections.
- Visible `:focus-visible` rings; keyboard-operable mobile nav (`aria-expanded`, Esc to close).
- WCAG AA color contrast on dark surfaces; meaning never carried by color alone.
- 44px+ tap targets; reduced-motion fallback disables scroll/reveal animation.
- Terminal mockup exposed to assistive tech via a descriptive `aria-label`.

## Content

Copy is authored from the **Testers — Product Brief** (company goal). Pricing
reflects the brief's future tiers (Free / Pro $29 / Enterprise) and is labelled
as landing at launch. Replace placeholder `https://github.com/` links with the
real repo/docs URLs before launch.
