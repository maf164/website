# matthew-lansdell.com

Personal site built with [Astro](https://astro.build). Static output, hosted on Cloudflare Pages.

## Run locally

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
```

## Add an essay

Create a Markdown file in `src/content/essays/`. The filename becomes the URL (`my-essay.md` → `/essays/my-essay/`).

```md
---
title: "Essay title"
date: 2026-12-07
shelf: "PHIL."          # short label shown in the SHELF column
description: "One-line summary for search/social previews"
draft: false           # true hides it from the site
---

Essay text in Markdown.
```

Delete `placeholder-essay.md` once real essays are in.

## Where things live

- `src/pages/index.astro`: homepage (intro text and contact links are here)
- `src/pages/about.astro`: about page
- `src/styles/global.css`: all colours and fonts (variables at the top)
- `src/layouts/Base.astro`: tabs, page head, footer

## Deploy (Cloudflare Pages)

Framework preset: **Astro** · Build command: `npm run build` · Output directory: `dist`
