# Troubleshooting

Problems you may run into while changing the portfolio, and what fixes them.

## Content

| Symptom | Cause | Fix |
| --- | --- | --- |
| "View on GitHub" leads to a 404 | The project's `name` isn't its repository name | Use the exact repository name; the link is `github.com/mucnjakf/<name>` |
| A project shows its name instead of a drawing | Its `name` isn't a key in `SceneMap` | Register its scene under the exact name ([Project drawings](Project-Drawings#adding-one)) |
| A company or school has no logo | No `CompanyMap` key equal to the company, or no `SchoolMap` key the institution starts with | Add the logo and the key |
| A contract is missing on the chart, or its line is odd | `dateRange` isn't written like `"Oct 2025 - May 2026"` | Use English months of three letters, and a hyphen between two spaces |
| A skill has no number though it was used | Its name differs from the one in the `techStack` | Use the same name, or add a link in `skillLinks.json` |
| A slide of the demo shows the overview's devices | Its `id` has no case in `OrderPointSlide.tsx` | Add the case |
| A misspelt field shows nothing, and the build passes | JSON is cast to its type, not checked | Compare with [Content model](Content-Model) |
| A link in the header does nothing | Its `id` in `sections.json` isn't the `id` of a `<section>` | Make them the same |

## Styles and motion

| Symptom | Cause | Fix |
| --- | --- | --- |
| A Tailwind class does nothing | Its token doesn't exist here: Tailwind's own colours, sizes and breakpoints are off | Use one of the site's [tokens](Styling-and-Theme#tokens) |
| Something keeps moving after "Pause motion" | It isn't built on `useLoop` or `useStory`, or it's a CSS animation | Use the hooks, or add a line under `[data-motion="paused"]` in `index.css` |
| Nothing on the page moves | The system asks for reduced motion, or motion was paused | Check the system's setting ("Animation effects" on Windows), or press "Play motion" |
| The splash doesn't show | It isn't shown with reduced motion | Same |

## Building and formatting

| Symptom | Cause | Fix |
| --- | --- | --- |
| Git warns "LF will be replaced by CRLF" | Windows with `core.autocrlf=true`; the repository stores LF | Nothing: the warning is harmless and the diff is unaffected |
| Prettier rewrites all of `index.html` | It's kept in its own style | Don't run Prettier on `index.html`; revert its formatting changes |
| `npm run build` fails on an unused variable or parameter | `noUnusedLocals` / `noUnusedParameters` | Remove it |
| `npm run build` fails on an import | Type imports must use `import type` (`verbatimModuleSyntax`) | Change the import |

## Link preview image

| Symptom | Cause | Fix |
| --- | --- | --- |
| `render.mjs` says a picture "was not made" | Edge isn't at its usual place | Set `BROWSER` to Edge's or Chrome's path |
| Letters look different in the picture | A character isn't in the bundled font | See [Styling and theme](Styling-and-Theme#type) for what the fonts hold |

## After a deploy

| Symptom | Cause | Fix |
| --- | --- | --- |
| A shared link still shows the old preview | Social networks cache previews | Refresh it with the network's inspector |
| The site still shows the old version | The browser holds the old `index.html` | Reload; assets are hashed, so files never mix |
| The deploy stopped at Lint or Build | The change fails a check | Run `npm run lint` and `npm run build` locally and fix it |
