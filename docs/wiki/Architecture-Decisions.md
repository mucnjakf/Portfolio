# Architecture decisions

The choices that shaped the portfolio, each with its reason and its cost. Status is **Accepted** unless noted.

## ADR-01: A static React single-page app

- **Decision:** one page built with React and Vite into static files; no server, no router.
- **Why:** a portfolio is read, not used: static files are fast, free to host and have nothing to keep running. Sections are anchors on one page, so a router would add nothing.
- **Cost:** the content is rendered in the browser, so crawlers that don't run JavaScript see only the `<head>` ([Performance and SEO](Performance-and-SEO)).

## ADR-02: Content in JSON files, read through one service

- **Decision:** every text and list lives in `src/data/*.json`, with a type per shape, and components read it only through `DataService`.
- **Why:** content changes don't touch components, the files are easy to review in a diff, and there is one place where data enters the app.
- **Cost:** no editor: content changes need a commit and a deploy. The JSON is cast, not validated, so a typo only shows on the page.

## ADR-03: Pictures and drawings resolved by name in components

- **Decision:** JSON only holds names (a company, a school, a project, the `id` of a service); small maps in the components turn them into logos and drawings.
- **Why:** JSON can't hold components or bundled files, and imports let Vite fingerprint every file.
- **Cost:** a new logo or drawing needs a code change next to the data change. Without one, a company, school or project is shown with its text only.

## ADR-04: Tailwind CSS v4 utilities with the site's own tokens

- **Decision:** all styling as utility classes, sorted by Prettier. `index.css` holds the tokens and a few utilities for the frame, and Tailwind's own colours, sizes and breakpoints are switched off.
- **Why:** styles live next to the markup they style, nothing is unused, and nobody can leave the palette or the scale by accident.
- **Cost:** long class lists, and conditional classes written as template-literal ternaries.

## ADR-05: Class-based dark mode set before the first paint

- **Decision:** the `dark` class on `<html>`, set by an inline script in `index.html` from the saved choice or the system preference; only an explicit switch is saved. The colour tokens turn over under the class, so components have one set of classes for both themes.
- **Why:** no flash of the wrong theme, and visitors keep following their system until they choose.
- **Cost:** the script and `ThemeService` must agree on the storage key and values (`theme`: `light` / `dark`).

## ADR-06: Own hooks for animation, Motion for a few things

- **Decision:** what moves by itself is built on small hooks (`useLoop`, `useStory`, `useCanvas`) that all obey one switch, `MotionService`. Motion is used to notice what is on screen, to move numbers, and for the fade between OrderPoint's slides.
- **Why:** almost every drawing plays by itself, and all of them must stop off screen, with the pause button and with reduced motion. One place for that rule is safer than a setting on every animation.
- **Cost:** the timing of a scene is written by hand, as a list of seconds.

## ADR-07: Showcase images rendered from HTML mockups

**Superseded by ADR-11.** Project images were HTML pages that framed real screenshots, rendered to WebP by a script. The link preview image is still made this way ([Configuration](Configuration#share-image-and-touch-icon)).

## ADR-08: A light and a dark version of every showcase

**Superseded by ADR-11.** There are no showcase images any more. OrderPoint's recorded screens still come in both themes, and only the current one is loaded.

## ADR-09: Deploys started by hand

- **Decision:** the GitHub Actions workflow runs only on `workflow_dispatch`, lints, builds and publishes to GitHub Pages; two deploys never run at once and a running one is never cancelled.
- **Why:** every change is reviewed before it goes live, and pushing to `main` is safe.
- **Cost:** a merged change isn't live until someone starts the workflow.

## ADR-10: Few dependencies

- **Decision:** React, Tailwind, Motion and react-icons at run time; nothing new without a reason.
- **Why:** a small surface to keep up to date and a small bundle.
- **Cost:** the search, the device frames, the charts and the drawings are written in the project rather than installed.

## ADR-11: Projects shown at work instead of in pictures

- **Decision:** OrderPoint runs in the page as working models that share one order, next to recorded screens of its other apps. The smaller projects are drawn in use, in the page's own style, with made-up data. The studio's models are used as they were compiled for its site.
- **Why:** pictures of apps only display them. A visitor who orders a drink and sees it arrive at the bar understands the project without reading about it. Drawings also stay sharp, follow the theme and weigh little.
- **Cost:** the models are copies: when an app changes, they have to be changed by hand. A new project needs its scene written ([Project drawings](Project-Drawings)).

## ADR-12: Nothing from other servers

- **Decision:** fonts, pictures and recordings are bundled, and there is no analytics.
- **Why:** no visitor data goes to a third party, and the page doesn't wait for other hosts.
- **Cost:** the fonts are subsets, so a character outside them falls back to a system font; there are no numbers about visits.
