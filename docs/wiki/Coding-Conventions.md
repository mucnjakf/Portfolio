# Coding conventions

How code is written in the portfolio, so every component reads like the others. The full rule book is [`CLAUDE.md`](https://github.com/mucnjakf/Portfolio/blob/main/CLAUDE.md) in the repository; this page is the readable summary.

## General

- **Follow the existing pattern.** Before adding a file, open the closest existing one and mirror its structure, naming and level of detail.
- **Content goes in JSON, not in components** ([Content model](Content-Model)).
- **No new dependencies** without a reason agreed first.
- **Responsive and accessible:** every change works on phones, tablets and desktops, keeps semantic HTML, alternative text, visible focus and reduced motion ([Accessibility](Accessibility)).

## Components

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

| Thing | Convention |
| --- | --- |
| Files | One component per PascalCase `.tsx` file, in the folder of its section, its part of a section, or its kind ([Architecture](Architecture#folders)) |
| Declaration | `function` component, props typed inline, `export default` at the bottom; no `React.FC`, no arrow components |
| Shared props | Types used by several components go in `src/propTypes/<name>Props.ts` |
| `className` | Optional, defaulting to `""`, appended to the component's own classes |
| Constants | Module-level and PascalCase: `CompanyMap`, `SceneMap`, `Moments`. Booleans start with `is`. |
| Imports | Explicit `.tsx` / `.ts` extensions; `import type` for types |
| Icons | Lucide (`react-icons/lu`) in a `LineIcon`; `react-icons/md` only in OrderPoint's screens; no brand icons |
| Hooks | One per file in `src/hooks`; state outside React is read with `useSyncExternalStore` |
| Rules | In `src/services`, as objects of functions that know nothing about React |
| Comments | A line or two: what a component is, or why something is done |

## Data

| Thing | Convention |
| --- | --- |
| Content | `src/data/<section>.json` |
| Types | One exported `type` per file in `src/types`, camelCase file name; nested shapes in their own files |
| Access | Only through `DataService` getters |

## Styling

| Thing | Convention |
| --- | --- |
| Classes | Tailwind utilities only; order sorted by Prettier |
| Colours | The tokens (`paper`, `ink`, `rule` …), which turn over in dark mode by themselves |
| Frame | `band`, `cells`, `cell`; lines aren't drawn with borders |
| Sections | `<section id aria-labelledby className="band">`, a `SectionHead`, then cells |
| Breakpoints | `sm`, `lg`, `xl`; mobile-first |
| What can be pressed | `act` for whole cells, or one of the buttons and links; nothing else reacts to the pointer |
| Conditional classes | Template-literal ternaries; no `clsx` |

See [Styling and theme](Styling-and-Theme).

## Motion

- What moves by itself uses `useStory`, `useLoop` or `useCanvas`, so it stops off screen, with the pause button and with reduced motion. Give a story its `rest`.
- An endless CSS animation needs a line under `[data-motion="paused"]` in `index.css`.
- No reveals on scroll: content is there from the start.

See [Animation](Animation).

## Formatting and checks

- Prettier on the files you change (`npx prettier --write <files>`); `index.html` keeps its own style.
- `npm run build` (includes the type check) and `npm run lint` pass before a change is done.
