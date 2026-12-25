# Portfolio — mucnjakf.dev

Personal portfolio SPA. React 19 + TypeScript, Tailwind CSS v4 (`@tailwindcss/vite`), Motion, react-icons, Vite. No router, no state library, no backend.

## Commands
- `npm run dev` — dev server
- `npm run build` — `tsc -b && vite build` (this is the type check)
- `npm run lint` — oxlint (`.oxlintrc.json`)
- `npx prettier --write <changed files>` — format only what you touched. `index.html` is intentionally not Prettier-formatted; leave its style alone.

After every change: run build + lint and fix anything that breaks before reporting.

## Working rules
- Follow existing patterns exactly; consistency over preference. Don't refactor beyond the task.
- No new dependencies without asking first.
- Propose a plan and wait for OK on anything bigger than a small fix.
- Don't touch `.github/workflows/` or `vite.config.ts` deployment settings unless asked.
- Never commit or push. Finish with a summary of what changed and which files.
- Keep everything responsive (mobile → desktop) and accessible: semantic HTML, alt text, focus states, reduced motion for animations.

## Structure
- `src/App.tsx` — page composition: `NavBar`, then one `sheet` with the hero (`ProfileSection`), Projects, Studio, Skills, Experience ("Contracts"), Education and Contact, then `Footer`. It also opens the search (Ctrl/⌘ K).
- `index.html` — meta tags, the inline script (theme and `--hair`, before paint) and the splash. The splash is static markup, so it moves while React is still loading; its styles are in `index.css`.
- `src/components/<group>/` — one component per PascalCase `.tsx` file.
  - Sections: `profile`, `projects`, `studio`, `skills`, `experience`, `education`, `contact`, `navigation`, `search`.
  - Parts of a section: `layers` (the hero's four layers), `orderpoint` (OrderPoint's apps), `scenes` (the smaller projects in use), `services` (the studio's services).
  - Kinds: `button`, `display`, `typography`, `devices` (laptop, tablet, phone, till), `drawing` (what every drawing is made of), `animation` (canvases).
- `src/data/*.json` — all site content. Edit content here, not in components. Headings and button texts are in the components.
- `src/types/*.ts` — one exported `type` per file, camelCase filename, nested shapes split into their own files (e.g. `experience.ts` → `experienceProject.ts` → `experienceProjectTechStack.ts`).
- `src/propTypes/*Props.ts` — prop types shared between components.
- `src/services/` — objects of functions. `DataService.getX()` casts the JSON to its type, and components get data only through it. The others hold rules and state: `ThemeService`, `MotionService`, `SplashService`, `PlaceService` (reading place after a reload), `SearchService`, `WorkService` (where a skill was used), `OrderDemoService` and `OrderStoryService` (OrderPoint's order), `DateService`, `FormatService`, `ScreenService`, `StrandService` and `WayService` (lines).
- `src/hooks/` — one hook per file. State outside React is read with `useSyncExternalStore` (`useTheme`, `useMotion`, `useSplash`, `useMediaQuery`).
- `src/vendor/liveModels.js` — the studio's two working models, compiled for minimalist.hr. Don't edit or format it.
- `src/assets/` — fonts, logos (`companies/`, `education/`), `portrait.webp`, OrderPoint's screenshots and food pictures (`projects/orderpoint/`), the studio's recordings (`studio/`).
- `public/` — `favicon.svg`, `apple-touch-icon.png`, `og-image.png`, `Filip_Mucnjak_Resume.pdf`.
- `design/share/` — the source of the share image and the touch icon (see below). Not part of the build.

## Component conventions
```tsx
import type { ElementType } from "react";

function Thing({
  text,
  icon: Icon,
  className = "",
}: {
  text: string;
  icon: ElementType;
  className?: string;
}) {
  return <div className={`flex items-center ${className}`}>...</div>;
}

export default Thing;
```
- `function` declarations, inline prop types, `export default` at the bottom. No `React.FC`, no arrow components.
- Import local modules with explicit `.tsx`/`.ts` extensions. Use `import type` for types (`verbatimModuleSyntax`).
- Module-level constants are PascalCase (`CompanyMap`, `SceneMap`, `Seconds`). Booleans start with `is`.
- Icons are Lucide (`react-icons/lu`), shown through `LineIcon`. `react-icons/md` only inside OrderPoint's screens, which use Material icons. No brand icons: a link says where it goes.
- Images and drawings are looked up by name through a local map (`CompanyMap`, `SchoolMap`, `SceneMap`, `DrawingMap`, `ModelMap`).
- Conditional classes use template-literal ternaries; no `clsx`.
- A comment says what a component is or why something is done, in a line or two.
- Reuse the existing primitives: `SectionHead`, `TechTags`, `LineIcon`, `Logo`, `LogoImage`, `RunLine`; `PageLink` for every link that can leave the page; `ButtonLinkPrimary`/`ButtonLinkSecondary`/`ButtonSecondary`/`ArrowLink`/`CellLink`/`FoldButton`/`MotionButton`; `Laptop`/`Tablet`/`Phone`/`Till`/`Screen`/`Recording`; `Drawing` with the `Drawn*` pieces.

## Section layout
The page is one sheet divided by thin lines. Utilities from `index.css` make them; don't draw the frame with borders.
```tsx
<section id="skills" aria-labelledby="skills-title" className="band">
  <SectionHead id="skills-title" title="..." description="..." />
  <div className="cells lg:grid-cols-2">
    <div className="cell p-pad">...</div>
    <div className="cell p-pad">...</div>
  </div>
</section>
```
- `sheet` is the page's column (max 1760px). `band` is a section, whose top line crosses the whole window. `cells` is a grid whose cells share one line, and `cell` is one of them. Columns come from `grid-cols-*`.
- `act` makes a whole cell pressable: a tone, and a line that runs along its edge.
- A part inside a section gets `<SectionHead isPart title="..." />` (an `h3`).
- The anchor `id` goes on the `<section>` and must match an entry in `sections.json`, which feeds the header, the menu and the search.

## Styling
- Tailwind utilities only; no CSS modules or extra stylesheets. Class order comes from `prettier-plugin-tailwindcss`.
- Theme lives in `index.css` `@theme`, and Tailwind's own colours, text sizes and breakpoints are switched off. If a class does nothing, its token doesn't exist here.
- Colours: `paper`, `raise`, `face` (surfaces), `hover`, `press`, `ink`, `soft`, `graphite` (text), `rule`, `edge` (lines), `device`, `bezel`. They turn over in dark mode by themselves, so don't write `dark:` for them.
- Neutrals only. Colour comes from product screens; OrderPoint's own colours are `app-*` and stay inside its screens.
- Everything is square: no radius, no drop shadows, square marks. Only devices and the screens in them are round.
- Lines are `--hair` thick, one line of the screen whatever its density. `border` and `border-t` use it by default; outlines use `outline-(length:--hair)`.
- Text sizes: `2xs` 13px, `xs` 14, `sm` 15, `base` 16, `lead`, `lg`, `xl`, `2xl`, `3xl`, `4xl`, `figure`. Weights 400 and 500 (600 only for the studio's name).
- Fonts are bundled subsets: Archivo for the page, Geist (`font-app`) inside OrderPoint, Geist Mono (`font-mono`) for code.
- Breakpoints: `sm` 40rem, `lg` 60rem (the main switch), `xl` 77.5rem. Design mobile-first. Spacing tokens: `pad`, `margin`, `section`, `header`, `hair`.
- **Everything that can be pressed reacts to the pointer, and nothing else does.** That goes for the drawn apps too.

## Animation
- Every illustration moves, and content never waits for an animation: no reveals on scroll.
- **Whatever moves by itself stops** when it is out of sight, when the visitor presses "Pause motion", and when their system asks for less motion. `MotionService` is the one switch.
  - Steps over time: `useStory(target, seconds[], { rest })`, where `rest` is the picture shown when nothing moves.
  - Frame by frame: `useLoop(target, frame)`, or `useCanvas(canvas, draw)` for a canvas. Numbers: `useCount`, `useSmooth`.
  - CSS loops need `--animate-<name>: none` under `[data-motion="paused"]` in `index.css`.
- What answers the visitor (hover, press, open) goes on while motion is paused. It uses `transition-*`, 140ms by default, with `ease-frame` for things that move.
- Motion is used for `useInView`, `animate` and the fade between OrderPoint's slides (`LazyMotion` with `m`). Don't import `motion.*`; it brings the whole library.

## Theme
- An inline script in `index.html` sets the `dark` class before paint, based on `localStorage.theme` and the system preference.
- `ThemeService.toggle()` switches it and saves `"dark"`/`"light"`. The switch is in the header, the menu and the search.
- Canvases read their colours by name (`colour("edge")` in `useCanvas`).

## Adding content
- **Text and data changes:** edit the JSON in `src/data/`. If the shape changes, update the matching type in `src/types/`.
- **New dataset:** JSON file + type file(s) + a getter in `DataService`.
- **New contract:** add it to `experience.json`, newest first. `dateRange` must read like `"Oct 2025 - May 2026"` or `"Jun 2026 - Present"`, because the chart is drawn from it. A new company needs its logo in `src/assets/companies/` and an entry in `CompanyMap` (exact company name) in `ExperienceSection.tsx`.
- **New education entry:** add it to `education.json`, newest first, with `dateRange` starting with a year. A new school needs its logo and an entry in `SchoolMap` (matched by the start of the institution's name) in `EducationSchool.tsx`.
- **New project:** add an entry to `otherProjects.json`. `name` must equal the GitHub repo name, because the link is built as `github.com/mucnjakf/<name>`. It shows its name until it has a drawing:
  1. Create `src/components/scenes/<Name>Scene.tsx`, 640×400, in the page's own colours, with made-up data from `src/data/`. No screenshots.
  2. Let it play with `useStory`, and give it a `rest`.
  3. Register it in `SceneMap` in `ProjectScene.tsx`.
- **Main project:** `projects.json` feeds `OrderPointShow`, which is made for OrderPoint. Its `gallery` ids are the cases in `OrderPointSlide.tsx`; screenshots in `src/assets/projects/orderpoint/screens/<screen>-{light,dark}.webp` are played by `reels.json`.
- **New skill:** add it to `skills.json`. The number next to it counts the contracts, studio projects and projects with that name in their `techStack` (`technologies` in `studio.json`). What a tech stack doesn't say goes in `skillLinks.json`: `technologies` that aren't used without the skill, `works` that used it, or `kinds` of work that always do. Only what is true: a repository, a case study or Filip says so. The first four categories are the hero's layers, so keep their order.
- **New studio service or project:** `studio.json`, with a drawing in `DrawingMap` (`ServiceStage.tsx`) or a model in `ModelMap` (`StudioWorks.tsx`) under the same `id`.
- **Share image and touch icon:** edit `design/share/share.html` or `icon.html` and run `node design/share/render.mjs` (needs Edge, or `BROWSER` set to Chrome). It writes `public/og-image.png` and `public/apple-touch-icon.png`.

## Deploy
- `.github/workflows/deploy.yml` runs on manual `workflow_dispatch` only (pushing to `main` does not deploy). It uses Node 24 and runs `npm ci` → `npm run lint` → `npm run build`, then uploads `dist` to GitHub Pages.
- The custom domain `mucnjakf.dev` is configured in the repo's Pages settings (no CNAME file). Vite `base` is `/`.
