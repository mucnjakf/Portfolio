# Configuration

Every configuration file in the repository and what it sets. The site has no environment variables or secrets.

## Build

| File | What it sets |
| --- | --- |
| `vite.config.ts` | The React and Tailwind plugins; `base: "/"` because the site is served from the root of `mucnjakf.dev` |
| `tsconfig.json` | References the two projects below; `tsc -b` builds both |
| `tsconfig.app.json` | `src/`: ES2023 with the DOM, bundler module resolution, `react-jsx`, `verbatimModuleSyntax` (type imports must say `import type`), `allowImportingTsExtensions` (imports name `.tsx`/`.ts`), `noUnusedLocals`, `noUnusedParameters`, `erasableSyntaxOnly`, `noFallthroughCasesInSwitch`. `strict` is not on. |
| `tsconfig.node.json` | `vite.config.ts` only, with Node types |

## Quality

| File | What it sets |
| --- | --- |
| `.oxlintrc.json` | Plugins `react`, `typescript`, `oxc`; `react/rules-of-hooks` as an error; `react/only-export-components` as a warning, constants allowed; `design` and `src/vendor` left out |
| `.prettierrc` | `prettier-plugin-tailwindcss` with `index.css` as the Tailwind stylesheet; `endOfLine: auto` |
| `.prettierignore` | `build`, `coverage`, `src/vendor` |

`index.html` is kept in its own four-space style and is not run through Prettier.

## Page

`index.html` holds everything that isn't a component:

- `<html>` with the language, the `dark` class, smooth scrolling, and `data-splash`, which says how far the splash is.
- The title, description, canonical address, `theme-color`, Open Graph and Twitter tags ([Performance and SEO](Performance-and-SEO#search-and-sharing)).
- The icons, `index.css`, and the page's font, which is preloaded.
- A script that runs before the first paint. It sets `dark` ([Styling and theme](Styling-and-Theme#dark-mode)), sets `--hair` to one line of the screen, and notes when the page was first shown.
- The splash ([Animation](Animation#the-splash)).

## Styles

`index.css` is the only stylesheet:

| Part | What it holds |
| --- | --- |
| `@font-face` | The three bundled fonts |
| `@theme` | The tokens: colours, fonts, text sizes, breakpoints, spacing, easing, animations ([Styling and theme](Styling-and-Theme#tokens)) |
| Base | Dark colours, focus, the pause and reduced motion rules |
| `@utility` | `sheet`, `cells`, `cell`, `band`, `act` |
| Splash | Its styles, by stage |

## Deployment

`.github/workflows/deploy.yml` builds and publishes the site; see [Deployment](Deployment).

## Share image and touch icon

`design/share/render.mjs` opens two HTML files in a headless browser and saves what it sees:

| Source | Result | Size |
| --- | --- | --- |
| `design/share/share.html` | `public/og-image.png` | 1200 × 630 |
| `design/share/icon.html` | `public/apple-touch-icon.png` | 180 × 180 |

`BROWSER` (an environment variable) is the path to the browser; without it, Microsoft Edge at its usual place on Windows.
