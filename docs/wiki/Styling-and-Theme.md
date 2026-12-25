# Styling and theme

The page is one sheet divided by thin lines, with neutral colours only. All styling is **Tailwind CSS v4** utility classes in the components. The only stylesheet, `index.css`, holds the tokens, a few utilities for the frame, and the splash.

## Tokens

`index.css` switches Tailwind's own colours, text sizes, letter spacings and breakpoints off and defines the site's. Classes such as `text-zinc-500`, `md:` or `text-5xl` therefore don't exist here.

### Colours

| Token | Light | Dark | Used for |
| --- | --- | --- | --- |
| `paper` | `#f5f4f1` | `#111110` | The page |
| `raise` | `#ecebe6` | `#181816` | Stages behind devices and drawings |
| `face` | `#fbfaf8` | `#1f1e1b` | Surfaces inside drawings |
| `hover`, `press` | `#e5e3dc`, `#d8d6cd` | `#23221f`, `#302f2b` | A cell under the pointer, and pressed |
| `ink` | `#111110` | `#f5f4f1` | Headings, marks, primary buttons |
| `soft` | `#45433e` | `#bab7ae` | Body text |
| `graphite` | `#5f5d56` | `#99968d` | Small notes |
| `rule` | `#d2d0c7` | `#302f2b` | The lines of the frame |
| `edge` | `#a5a298` | `#55534c` | Stronger lines: drawings, buttons |
| `device`, `bezel` | `#dddbd3`, `#0b0b0a` | `#1c1b19`, `#0b0b0a` | Devices |
| `app-*` | | | OrderPoint's own colours, only inside its screens |

The colours turn over under `.dark` by themselves, so components don't write `dark:`.

### Type

| Token | Font | Used for |
| --- | --- | --- |
| `font-sans` | Archivo, 400 to 600 | Everything |
| `font-app` | Geist | OrderPoint's screens |
| `font-mono` | Geist Mono | Code in the API drawings |

Text sizes go from `2xs` (13 px) over `xs`, `sm`, `base` (16 px), `lead`, `lg` and `xl` to `4xl`, and `figure` is for large numbers. From `lead` on they grow with the window. Text is set in 400, headings in 500.

The fonts are subsets in `src/assets/fonts`: Archivo with all letters of European languages in Latin script, Geist with English and Croatian, Geist Mono with English. Anything else falls back to a system font.

### Space and lines

| Token | Value | Used for |
| --- | --- | --- |
| `pad` | 18 to 36 px | The padding of a cell |
| `margin` | 10 to 28 px | The page's side margins |
| `section` | 56 to 108 px | The space above a section's title |
| `header` | 64 px | The header's height |
| `hair` | One line of the screen | Every line. `index.html` sets it from the screen's density. |

## The frame

| Utility | What it does |
| --- | --- |
| `sheet` | The page's column, at most 1760 px wide |
| `band` | A section. The line above it crosses the whole window. |
| `cells` | A grid whose cells are one line apart |
| `cell` | A cell with its lines. Neighbours share them. |
| `act` | Makes a cell pressable: it takes a tone, and a line runs along its edge |

```tsx
<div className="cells lg:grid-cols-2">
  <div className="cell p-pad">…</div>
  <div className="cell p-pad">…</div>
</div>
```

## Breakpoints

| Breakpoint | Used for |
| --- | --- |
| below `sm` | Phones: one column, services and smaller projects one at a time, the introduction's first sentence |
| `sm` (640 px) | Tablets: two columns |
| `lg` (960 px) | The main switch: the header with all links, the hero in two columns, the chart beside the contracts, the panel beside the skills |
| `xl` (1240 px) | More room in the hero, the skills and the services |

Layouts are written mobile-first.

## Shapes and details

- Corners are square, marks are squares, like the logo. Only devices and the screens in them are round.
- There are no drop shadows.
- **Everything that can be pressed reacts to the pointer, and nothing else does.** Cells use `act`, buttons turn over, text links get a line, arrows move a little.
- Focus is a 2 px outline in `ink` on `:focus-visible`.
- Transitions take 140 ms by default; what moves uses `ease-frame`.

## Dark mode

- Dark mode is a class: `<html class="dark">`.
- Before the page paints, a script in `index.html` sets or removes it: a saved `localStorage.theme` wins, otherwise the system preference.
- `ThemeService.toggle()` switches the class, tells everything that listens (`useTheme`), and saves the choice.
- Canvases read their colours by name and are drawn again when the theme changes.
- OrderPoint's recorded screens exist in both themes, and the studio's models have their own.
