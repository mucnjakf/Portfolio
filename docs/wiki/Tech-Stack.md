# Tech stack

Everything the portfolio is built with, with the versions installed. The reasons behind the bigger choices are on [Architecture decisions](Architecture-Decisions).

## Runtime

| Package | Version | Used for |
| --- | --- | --- |
| React and React DOM | 19.2.8 | Components and rendering |
| Tailwind CSS (with `@tailwindcss/vite`) | 4.3.3 | All styling, tokens, the frame's utilities |
| Motion | 13.0.0 | Noticing what is on screen, numbers that follow each other, the fade between OrderPoint's slides |
| react-icons | 5.7.0 | Lucide icons (`react-icons/lu`), and Material icons (`react-icons/md`) inside OrderPoint's screens |

## Build and tooling

| Package | Version | Used for |
| --- | --- | --- |
| Vite | 8.2.0 | Dev server and production build |
| `@vitejs/plugin-react` | 6.0.5 | React support in Vite |
| TypeScript | 6.0.3 | Types; `tsc -b` runs as part of `npm run build` |
| oxlint | 1.77.0 | Linting (`npm run lint`) |
| Prettier | 3.9.6 | Formatting |
| `prettier-plugin-tailwindcss` | 0.8.1 | Sorting Tailwind classes |
| `@types/react`, `@types/react-dom`, `@types/node` | 19.2, 19.2, 24.13 | Type definitions |

## Fonts and assets

| Thing | Source | Used for |
| --- | --- | --- |
| Archivo | Subset in `src/assets/fonts` | All text |
| Geist | Subset in `src/assets/fonts` | OrderPoint's screens |
| Geist Mono | Subset in `src/assets/fonts` | Code in the drawings of the APIs |
| mf logo | Drawn for the site (`Logo.tsx`, `favicon.svg`, `portfolio.svg`) | Header, splash, contracts chart, icons, link preview |
| OrderPoint's screens | Screenshots of the app in light and dark | Three slides of the demo |
| Working models and recordings | [minimalist.hr](https://minimalist.hr) | "Built by the studio" |

## Design

| Tool | Used for |
| --- | --- |
| Microsoft Edge (headless) | `design/share/render.mjs`: the link preview image and the touch icon from HTML. Chrome works through the `BROWSER` environment variable. |

## Hosting and CI

| Service | Used for |
| --- | --- |
| GitHub Actions | Lint, build and deploy, started by hand |
| GitHub Pages | Hosting at the custom domain `mucnjakf.dev` |
| Node.js | 24 in CI |
