# Architecture

The portfolio is a **single-page React app** built by Vite into static files. There is no server code, no router and no state library: content is bundled from JSON, and each section component reads it and renders it.

## From source to page

```
src/data/*.json ──► DataService (typed getters) ──► components ──► App.tsx ──► #root
src/assets/*    ──► imported by components (Vite fingerprints and copies them)
public/*        ──► copied as is (resume, icons, link preview image)
index.html      ──► head, theme script, splash, mounts src/main.tsx
index.css       ──► tokens, fonts, the frame's utilities, the splash's styles
```

- `vite build` bundles the JSON, the components and the imported files into `dist/`, with hashed file names.
- GitHub Pages serves `dist/` at `mucnjakf.dev` ([Deployment](Deployment)).
- Nothing is fetched from another server, neither at build time nor in the browser.

## Folders

| Folder | Holds |
| --- | --- |
| `src/components/<section>/` | The components of one section: `profile`, `projects`, `studio`, `skills`, `experience`, `education`, `contact`, `navigation`, `search` |
| `src/components/<part>/` | Larger parts of a section: `layers` (the hero's four layers), `orderpoint` (its apps), `scenes` (the smaller projects in use), `services` (the studio's services) |
| `src/components/<kind>/` | Shared building blocks: `button`, `display`, `typography`, `devices`, `drawing`, `animation` |
| `src/data/` | The content, and the made-up data of the working models and drawings ([Content model](Content-Model)) |
| `src/types/` | One TypeScript type per shape, one file each |
| `src/propTypes/` | Prop types shared by several components |
| `src/services/` | `dataService.tsx`, the only place JSON is imported, and the rules and state outside React |
| `src/hooks/` | One hook per file |
| `src/vendor/` | `liveModels.js`: the studio's two working models, compiled for minimalist.hr |
| `src/assets/` | Files components import: fonts, logos, the portrait, OrderPoint's screenshots, the studio's recordings |
| `public/` | Files served as they are |
| `design/share/` | The source of the link preview image and the touch icon; not part of the build |

## The page

`App.tsx` puts the page together:

```
<a href="#content">Skip to content</a>
<NavBar />                         sticky <header> with the sections, the search, the resume, the theme
<main id="content">
  <div class="sheet">              one column of at most 1760 px, divided by lines
    <ProfileSection />             the hero
    <ProjectsSection /> <StudioSection /> <SkillsSection />
    <ExperienceSection /> <EducationSection /> <ContactSection />
  </div>
</main>
<Footer />
{isSearching && <SearchDialog />}
```

A section is a `<section className="band">` with an anchor id and a `SectionHead`, followed by grids of cells ([Styling and theme](Styling-and-Theme#the-frame)). The splash is not in React: it is markup in `index.html`, so it can move before any script has loaded.

## Data flow

- Components never import JSON: they call `DataService.getProjects()`, `getSkills()` and so on, which return the file cast to its type.
- JSON can't hold components or pictures, so names are turned into them in small maps in the components: `CompanyMap` and `SchoolMap` (logos), `SceneMap` (project drawings), `DrawingMap` (services), `ModelMap` (what the studio has built). A company, school or project without an entry is shown with its text only.
- What can be worked out from the content isn't written down again: the search entries, the uses of a skill, the chart of the contracts and the marks under the hero's figures all follow the data.
- Content is fixed at build time; nothing is fetched at run time.

## Services

| Service | What it holds |
| --- | --- |
| `DataService` | The content, typed |
| `ThemeService`, `MotionService`, `SplashService` | State of the whole page, kept as a class or an attribute on `<html>` |
| `PlaceService` | Where the visitor was reading, for a reload or a step back |
| `SearchService` | What can be found, and in which order |
| `WorkService` | All contracts, studio projects and projects, and which of them used a skill |
| `OrderDemoService`, `OrderStoryService` | The rules of OrderPoint's order: on the devices, and in the hero |
| `DateService`, `FormatService` | Dates, spans of time, prices, the clock in Zagreb, the sentences of a text |
| `ScreenService` | OrderPoint's screenshots by name |
| `StrandService`, `WayService` | The shapes of the tangled lines, and lines with square turns |

A service is an object of functions. The ones with rules take a state and return the next one, so they know nothing about React.

## State

- **The page:** theme, motion and splash live on `<html>` (`dark`, `data-motion`, `data-splash`). Components read them with `useTheme`, `useMotion` and `useSplash`, which are built on `useSyncExternalStore`; styles read them directly.
- **`App`:** whether the search is open, and the skill it asked for.
- **Everything else is local:** the slide of the demo, the order of its models, the opened layer, the picked skill, the opened service or project (`useFold`).
- **In the browser:** the chosen theme in `localStorage`, and the reading place in `sessionStorage`, until the tab is closed. The page works without either.

## Building blocks

| Kind | Components |
| --- | --- |
| Typography | `SectionHead` (an `h2`, or an `h3` for a part of a section) |
| Buttons and links | `ButtonLinkPrimary`, `ButtonLinkSecondary`, `ButtonSecondary`, `ArrowLink`, `CellLink`, `FoldButton`, `MotionButton`; `PageLink` is inside all links |
| Display | `Logo`, `LogoImage`, `LineIcon`, `RunLine`, `TechTags` |
| Devices | `Laptop`, `Tablet`, `Phone`, `Till`; `Screen` scales what is on them, `Recording` plays a video |
| Drawing | `Drawing` and the `Drawn…` pieces ([Project drawings](Project-Drawings#the-other-drawings)) |
| Animation | `TangleCanvas`, `SettleCanvas` |

`PageLink` opens web addresses and files in a new tab with `rel="noreferrer"`, and leaves anchors, `tel:` and `mailto:` links in the same one.

## The studio's working models

The business system and the Herculean app in "Built by the studio" were made for [minimalist.hr](https://minimalist.hr). They are used as they were compiled there: `src/vendor/liveModels.js` draws them into a shadow root, with their own styles and fonts, so nothing leaks either way. `useLiveModels` loads the file when the visitor comes near the section and tells the models about the theme and the pause button.
