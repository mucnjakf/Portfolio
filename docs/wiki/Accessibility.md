# Accessibility

What the site does so it works with a keyboard, a screen reader and without motion.

## Structure

- **Landmarks:** a `<header>` with a `<nav>`, one `<main>` with a named `<section>` for each part, and a `<footer>`. A "Skip to content" link comes first.
- **Headings:** one `h1` (name and role), an `h2` for each section, `h3` and `h4` for what is in it, without gaps.
- **Language:** `<html lang="en">`. The studio's business system is in Croatian and marked with `lang="hr"`.

## Names and labels

| Element | What assistive technology hears |
| --- | --- |
| GitHub links | "View on GitHub: Bookify" |
| Search | "Search, Ctrl K" or "Search, ⌘ K" |
| Theme switch | "Switch between the dark and the light theme" |
| Menu button | "Menu" or "Close the menu", with `aria-expanded` |
| Section being read | `aria-current` on its link |
| Skill | "SignalR, used in 5 of 19", and "pressed" for the one that is shown |
| Contract on the chart | Its name and company |
| Drawings of the projects | "GymLog in use" |
| Working models | "Working model of the Herculean app" |
| Company and school logos | "Infinum logo" |

Drawings that only repeat what the text beside them says are hidden (`aria-hidden`). When a visitor picks a skill, a polite live region says what is shown now. What changes by itself is never announced.

## Keyboard

- Everything that can be pressed is a real link or button, also in OrderPoint's working models, and has a visible focus.
- The focus always stops below the header. While the keyboard moves it, the page goes there at once instead of scrolling smoothly.
- The search is a modal dialog: arrow keys choose, Enter opens, Esc closes, and the focus goes back to where it was.
- OrderPoint's tabs follow the tab pattern: arrow keys, Home and End.
- Esc closes the menu and puts an opened layer of the hero back.
- Copies of an app that are only a picture are `inert`.

## Touch

Buttons and links are at least 44 px high, and the skills keep that distance through larger touch areas. The exceptions have something larger that does the same:

- the names of the hero's layers on narrow phones, 35 to 41 px: the drawn layers beside them,
- the contracts on the chart, as wide as each of them was long: the list below or beside it,
- the buttons in OrderPoint's devices, as small as the device is drawn: the slides with only one app show it larger.

## Colour

Text has a contrast of at least 4.5 : 1 in both themes. Nothing is said by colour alone: what is picked is filled, and states have words.

## Motion

"Pause motion" in the hero, the footer and the search stops everything that moves by itself, and the system's reduced motion setting is respected everywhere; see [Animation](Animation#when-things-move).

## Links

Everything that leaves the page opens in a new tab with `rel="noreferrer"`, the resume included. `tel:` and `mailto:` links don't.
