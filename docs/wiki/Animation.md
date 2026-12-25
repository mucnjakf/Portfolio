# Animation

Almost everything on the page moves, and all of it can be stopped. Most motion is written in the project: small hooks that count time, CSS transitions, and two canvases. The **Motion** library is only used for a few things.

## When things move

What moves by itself runs only while all of these are true:

- it is on screen,
- the browser tab is shown,
- the visitor hasn't pressed "Pause motion",
- the visitor's system doesn't ask for reduced motion.

`MotionService` answers the last two, and `useMotion` tells components about them. The studio's working models follow it too.

| State | What happens |
| --- | --- |
| Paused | Everything stops where it is. What answers the visitor (hover, opening something, picking a skill) goes on. |
| Reduced motion | No splash, and every drawing shows one picture that says the most. The page jumps instead of scrolling smoothly. |

Content is never hidden until an animation has run: there are no reveals on scroll.

## The hooks

| Hook | What it does | Used by |
| --- | --- | --- |
| `useLoop(target, frame)` | Calls `frame(seconds, delta)` for every frame while things may move. The others are built on it. | Contracts chart, stairs, vessels, OrderPoint's models |
| `useStory(target, seconds[], options)` | Goes through moments, each as long as its number of seconds, and returns the current one. `rest` is the moment shown without motion. | The hero's order, scenes, services, certificates, figures |
| `useEntries(target, count, phases)` | Something is written down and saved, one entry after the other | GymLog, BillTracker |
| `useCount(target, goal)` | Counts up to a number once | The hero's figures |
| `useSmooth(value)` | Follows a number to its next value | OrderPoint's dashboard, BillTracker |
| `useSweep(target)` | A line passes over the target once, in six seconds | The studio's services |
| `useCanvas(canvas, draw)` | A canvas that draws every frame, and once more when its size or the theme changes | The tangled lines |
| `useReel(target, id, size)` | Goes through recorded screens with a pointer | OrderPoint |

Seconds only count while a loop runs, so nothing jumps after a pause.

## The splash

The splash is static markup in `index.html`, with its styles in `index.css`, so its first line moves before any JavaScript has loaded. `SplashService` takes over when React is ready.

| Stage (`data-splash`) | What is shown | Time |
| --- | --- | --- |
| empty | One line runs in from the left | until the page is ready |
| `play` | The line writes the logo and opens into its square | about 1.9 s in all |
| `out` | The page opens along the line, and the logo goes to where the hero's lines meet, or to the header | 1 s |
| `done` | The splash is gone | |

Any press or key skips to `out`. With reduced motion it is never shown.

## CSS animations

Loops and one-off effects are tokens in `index.css` (`--animate-blink`, `--animate-pass`, `--animate-stack` …). The endless ones are switched off under `[data-motion="paused"]`, so a new one needs a line there. For reduced motion one rule at the end of the base styles ends every animation and transition at once.

## The tangled lines

| Canvas | Where | What it does |
| --- | --- | --- |
| `TangleCanvas` | Hero | Twelve lines fan out after the splash, run to the logo, and straighten as the page scrolls on |
| `SettleCanvas` | How we work | Sixteen lines that settle on the line of the steps, some at each step |

`StrandService` gives every line its own numbers, the same on every visit. The canvases draw in CSS pixels, at most at twice the density, and are hidden from screen readers.

## Motion

- `useInView` starts the demo, the studio's works, the recordings and the sweeps.
- `animate` moves the numbers in `useSmooth`.
- OrderPoint's slides fade with `AnimatePresence`, through `LazyMotion` and `m.div`. `motion.div` would bring the whole library, so it isn't used.

## Hover

What can be pressed answers with a transition of 140 ms, or 240 ms where a line runs. The rules are on [Styling and theme](Styling-and-Theme#shapes-and-details).
