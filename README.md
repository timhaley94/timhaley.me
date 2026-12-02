# timhaley.me

A personal site and blog, built with [Astro](https://astro.build). It's fully static, so it can be hosted anywhere (Netlify, Cloudflare Pages, GitHub Pages, …).

- **Home page:** shows the newest post, with every post listed in the sidebar.
- **Posts:** markdown files in `src/content/blog/`. The filename becomes the URL: `hello-world.md` → `/blog/hello-world/`.
- **Theme:** [LaTeX.css](https://latex.vercel.app), following the reader's OS light/dark setting, with a toggle in the top-right corner.

## Setup

```sh
npm install
```

## Writing: the local editor

```sh
npm run editor
```

Then open **http://localhost:4321/admin** and click **Login** (it's local, so no password is needed).

- The editor is [Decap CMS](https://decapcms.org): fields and markdown on the left, live preview on the right. The body editor opens in **Markdown** mode; toggle it to **Rich Text** (WYSIWYG) in its toolbar.
- Drag images into the body or use the image button. They're saved to `public/images/`.
- **Publish** commits the post to the current branch (`master`) and pushes it to GitHub. Netlify then redeploys.
  - `npm run editor -- --no-push` commits without pushing.
  - The push sends everything on your branch, including any manual commits you haven't pushed yet.
- Tick **Draft** to keep a post off the live site. Drafts still show up locally.
- The editor only exists under `npm run editor` or `npm run dev`. It's never built or deployed.

You can also just write markdown files in `src/content/blog/` by hand and commit them.

### Post format

```md
---
title: My post
date: 2026-12-02T12:00:00.000Z
description: Optional, used for RSS and link previews.
draft: false
---

Markdown here. Raw HTML (figures, iframes, <details>, …) works too.
```

`src/content/blog/hello-world.md` is a kitchen-sink post that uses every feature below.

### Math

Write LaTeX between dollar signs: `$e^{i\pi} + 1 = 0$` inline, or `$$ ... $$` on its own lines for a centered equation. It's rendered by [KaTeX](https://katex.org) at build time, so readers' browsers don't run any JavaScript, and KaTeX's stylesheet only loads on posts that contain math.

- A literal dollar sign needs a backslash: `\$5`.
- The editor's preview pane shows the raw `$...$`. Check math with `npm run dev`.
- Keep the editor in **Markdown** mode for posts with math or HTML blocks. Rich Text mode can rewrite them.

### Footnotes, sidenotes, theorems

- **Footnotes:** `Some claim.[^1]`, then `[^1]: The note.` anywhere in the post. They're numbered in order and listed at the end.
- **Sidenotes** go in the margin on wide screens and become tap-to-expand on narrow ones. Each needs a unique `id`:

  ```html
  Text.<label for="sn-1" class="sidenote-toggle sidenote-number"></label><input type="checkbox" id="sn-1" class="sidenote-toggle" /><span class="sidenote">The note.</span>
  ```

  For an unnumbered note, drop `sidenote-number` from the label and put `⊕` inside it.
- **Theorem / lemma / definition / proof** blocks number themselves. Leave blank lines inside the `div` so the markdown and math in it still render:

  ```md
  <div class="theorem">

  $\sqrt{2}$ is irrational.

  </div>
  ```

## Theme

The theme is [LaTeX.css](https://latex.vercel.app), loaded from `src/styles/theme.css`. It's a "classless" stylesheet: it styles plain HTML, so posts need no special markup.

**Light/dark:** the site follows the reader's OS setting by default. The ☾/☀ button in the top-right corner overrides it, and the browser remembers that choice. Toggling back to match the OS goes back to following it. It works through classes on `<html>` (see `src/layouts/Base.astro`).

`src/styles/layout.css` holds the only custom CSS: the sidebar grid, media sizing, and a few fixes that make LaTeX.css's sidenotes and theorem blocks fit this layout.

## Adding pages later

- **A one-off page** (About, Now, …): add `src/pages/about.md` or `about.astro`, and link to it from wherever makes sense. There's no header or nav bar yet. Add one in `src/layouts/Base.astro` once there's more than the blog to link to.
- **A feed / microblog**: add a `feed` collection in `src/content.config.ts`, a `src/pages/feed.astro` page that lists it, and a matching collection in `src/admin/config.ts` so the editor can write to it.

## Commands

| Command           | What it does                                   |
| ----------------- | ---------------------------------------------- |
| `npm run editor`  | Site + editor, and commits/pushes on publish   |
| `npm run dev`     | Site only, with live reload                    |
| `npm run build`   | Build the static site into `dist/`             |
| `npm run preview` | Serve the built `dist/` locally                |

## Deploying

Netlify reads `netlify.toml`: build command `npm run build`, publish directory `dist`. Other hosts take the same two settings.

## Layout

```
src/
  site.config.ts        title, description, author  ← start here
  content/blog/         posts (markdown)
  content.config.ts     post schema
  styles/theme.css      the theme (LaTeX.css)
  styles/layout.css     sidebar layout, light/dark toggle, theme fixes
  styles/katex.css      math styles (only loaded on posts with math)
  layouts/              Base (shell) and PostLayout (post + sidebar)
  pages/                routes: home, /blog/[slug], 404, rss.xml
  admin/                local editor (Decap CMS), dev-only
scripts/editor.mjs      runs the site, the Decap git proxy, and the auto-push
public/                 static files; images/ holds uploads
```
