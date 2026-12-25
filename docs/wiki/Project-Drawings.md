# Project drawings

The smaller projects have no screenshots. Each is drawn in use, in the page's own style, and plays a short scene over and over: what somebody does with it, and what happens then. The components are in `src/components/scenes`.

## The scenes

| Project | What happens | Data |
| --- | --- | --- |
| Bookify | A request for apartments is typed, and the answer comes back line by line | `apiSamples.json` |
| DevHabit | The same for the statistics of all entries, with a grid of days that fills in | `apiSamples.json` |
| GymLog | A workout is written down set by set and saved, and its block lands on today | `workouts.json` |
| BillTracker | A bill is made and saved, and the month's total and the charts take it in | `bills.json` |
| Poseidon | Vessels sail along the coast, and those that linger in one spot are marked as illegal | `vessels.json` |
| TaskMaster | A task moves to Done, and the board changes its language twice | `boards.json` |

All people, bills and vessels in them are made up. Routes and field names of the APIs are the real ones.

## How a scene is made

- It is a component that fills a box of **640 × 400**. `ProjectScene` scales it to the card, so sizes inside are plain pixels.
- It uses the page's colours (`bg-face`, `border-rule`, `text-ink` …), square corners and thin lines, and looks right in both themes by itself.
- `useStory` gives it the number of the moment it is at. Everything else follows from that number, and Tailwind transitions do the moving:

  ```tsx
  const Moments = [1.5, 0.4, 3];

  function NewProjectScene() {
    const scene = useRef<HTMLDivElement>(null);
    const moment = useStory(scene, Moments, { rest: 2 });

    return (
      <div ref={scene} className="absolute inset-0 bg-face p-[26px] text-[15px]">
        ...
      </div>
    );
  }
  ```

- `rest` is the moment that stands for the whole story when nothing moves. Choose the one that says the most.
- For something that is written and saved again and again there is `useEntries`, and for movement frame by frame `useLoop` ([Animation](Animation)).
- Nothing in it can be pressed, so nothing in it reacts to the pointer. Screen readers hear "GymLog in use"; the card's text says the rest.

## Adding one

1. Create `src/components/scenes/<Name>Scene.tsx` with the frame above.
2. Put what it shows into a JSON file in `src/data`, with a type and a getter ([Content model](Content-Model)).
3. Register it in `SceneMap` in `src/components/projects/ProjectScene.tsx` under the project's exact name.
4. Look at it in both themes, on a phone, and with reduced motion on.

A project without a scene shows its name in the frame, so a new project can go online before it is drawn.

## The other drawings

| Drawing | Where | Component |
| --- | --- | --- |
| The hero's four layers | `src/components/layers` | One SVG of 600 × 375 per layer, on plates tilted with CSS |
| The studio's services | `src/components/services` | A picture of before and one of after; the sweeping line uncovers the second |
| "You" and "The code" | `studio/DirectDrawing.tsx` | A request on its way through three layers, and without them |
| Contracts, stairs, certificates | `src/components/experience`, `src/components/education` | SVGs laid out from the data |
| The tangled lines | `src/components/animation` | Two canvases |

The SVGs are put together from the pieces in `src/components/drawing`:

| Piece | What it is |
| --- | --- |
| `Drawing` | The `<svg>` itself, hidden from screen readers |
| `DrawnBox`, `DrawnText`, `DrawnLine`, `DrawnPort` | A box, words, a line, and the small square where a line meets a box |
| `DrawnPart` | A group that turns black while it's lit |
| `DrawnFade` | A group that is only there at times |
| `DrawnWays` | Lines that are drawn once more when something comes along them |
| `DrawnTrip` | A square on its way along a line |
| `DrawnButton` | A button that gives way when it's pressed |
| `DrawnLabel` | Words on a chart, with a gap in the lines behind them |
