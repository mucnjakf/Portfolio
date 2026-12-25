# Performance and SEO

How the site keeps loading light and how it presents itself to search engines and social networks.

## Size of a build

| File | Size | Gzipped |
| --- | --- | --- |
| JavaScript | ≈ 502 kB | ≈ 160 kB |
| CSS | ≈ 90 kB | ≈ 18 kB |
| `index.html` | ≈ 4.2 kB | ≈ 1.5 kB |
| The studio's working models, loaded later | ≈ 76 kB | ≈ 25 kB |

## What loads when

| When | What | About |
| --- | --- | --- |
| At first | The page, its styles and script, three fonts, the small food pictures of OrderPoint | 250 kB |
| Coming near a section | The portrait, logos, the studio's working models with their fonts | 6 to 80 kB each |
| While a recording is on screen | The video of the website | 450 to 615 kB |
| Before a slide of the demo is shown | OrderPoint's screenshots in the current theme | 30 to 130 kB each |

- Pictures have a fixed size or ratio, so nothing jumps when they arrive.
- The studio's working models are a file of their own, loaded when the section is less than a window away.
- The splash is in `index.html`, so the first picture doesn't wait for the script.

## Fonts

The fonts come with the site, as subsets of variable fonts: Archivo (25 kB), Geist (14 kB) and Geist Mono (9 kB). Archivo is preloaded. All use `font-display: swap`, so text is readable before they arrive. Their licences (OFL) are next to them in `src/assets/fonts`.

## Animation

- Whatever moves by itself stops when it is off screen or the tab is hidden ([Animation](Animation#when-things-move)).
- Canvases are drawn at most at twice the density.
- Movement uses `transform` and `opacity` wherever it can. Drawings are SVG, so they stay sharp and small.

## Privacy

The page contacts no server but its own: no analytics, no cookies, no font or video hosts.

## Search and sharing

| Tag | Value |
| --- | --- |
| `<title>` | Filip Mučnjak · Software Engineer |
| `description` | "Filip Mučnjak, software engineer building web, desktop and mobile applications. Projects, studio, skills, contracts and contact." |
| `canonical` | `https://mucnjakf.dev/` |
| Open Graph | type, URL, title, description, `og:image` (1200 × 630) with its size and alternative text |
| Twitter | `summary_large_image` with the same image |
| `theme-color` | `#f5f4f1` in light, `#111110` in dark |
| Icons | `favicon.svg`, which follows the browser's theme, and `apple-touch-icon.png` |

The link preview image is rendered from `design/share/share.html` ([Editing content](Editing-Content#update-the-link-preview-image)). Social networks cache previews: after changing it, refresh it with the network's inspector (for example LinkedIn's Post Inspector).

## A limit to know

The page is rendered in the browser. Crawlers that run JavaScript (Google) see the content; those that don't see only the `<head>`, which is why the title, description and preview tags matter. Rendering the page to HTML at build time is listed on the [Roadmap](Roadmap).
