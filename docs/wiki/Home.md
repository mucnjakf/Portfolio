# Portfolio

Portfolio is the personal website of Filip Mučnjak, live at [mucnjakf.dev](https://mucnjakf.dev). It is one page that introduces Filip, his projects, the Minimalist studio he directs, his skills, contracts and education, and ends with how to reach him. Everything is static: the content lives in JSON files, the site is built with Vite and published to GitHub Pages by hand.

## The page at a glance

| Section | What it shows | Content from |
| --- | --- | --- |
| [Hero](Page-Sections#hero) | Name, role and introduction, one order running through the four layers of a system, three numbers | `profile.json`, `orderStory.json` |
| [Projects](Page-Sections#projects) | OrderPoint as a working model, and six smaller projects drawn in use | `projects.json`, `otherProjects.json` |
| [Studio](Page-Sections#studio) | Minimalist: its services, how it works, and three things it has built | `studio.json` |
| [Skills](Page-Sections#skills) | Technologies and practices, each with the work it was used in | `skills.json` |
| [Contracts](Page-Sections#contracts) | Companies and the projects done for them, with a chart of the years | `experience.json` |
| [Education](Page-Sections#education) | Schools and certificates | `education.json`, `certificates.json` |
| [Contact](Page-Sections#contact) | Email, phone, resume, studio, LinkedIn, GitHub | `profile.json` |

## Highlights

- **Work that shows itself:** OrderPoint runs in the page. A visitor can order a drink on the phone, accept it at the bar and see it on the owner's dashboard ([OrderPoint demo](OrderPoint-Demo)).
- **One drawing style:** thin lines, square corners and neutral colours everywhere; colour only comes from the products ([Styling and theme](Styling-and-Theme)).
- **Proof for skills:** picking a skill shows the contracts and projects it was used in, counted from their tech stacks, repositories and case studies.
- **Search:** Ctrl K (⌘ K on a Mac) finds sections, projects, contracts, skills and actions.
- **Content without code:** texts, links and lists come from JSON files in `src/data`; changing them means editing a file.
- **Motion with a switch:** everything that moves by itself stops off screen, with the pause button, and when the system asks for less motion ([Animation](Animation)).
- **Private:** no cookies, no analytics, and no request to any other server.

## Where to start

- **Seeing what it does:** [Features overview](Features-Overview), then [Page sections](Page-Sections).
- **Changing content:** [Editing content](Editing-Content) and [Content model](Content-Model).
- **Understanding how it is built:** [Architecture](Architecture), [Styling and theme](Styling-and-Theme), [Animation](Animation).
- **Running and publishing it:** [Getting started](Getting-Started), then [Deployment](Deployment).
- **Unfamiliar words:** [Glossary](Glossary).

## Wiki map

- **Overview:** [Scope](Scope) · [Glossary](Glossary) · [Roadmap](Roadmap)
- **Product:** [Features overview](Features-Overview) · [Page sections](Page-Sections) · [OrderPoint demo](OrderPoint-Demo)
- **Architecture:** [Architecture](Architecture) · [Styling and theme](Styling-and-Theme) · [Animation](Animation) · [Accessibility](Accessibility) · [Performance and SEO](Performance-and-SEO)
- **Data:** [Content model](Content-Model)
- **Technical specification:** [Tech stack](Tech-Stack) · [Configuration](Configuration) · [Architecture decisions](Architecture-Decisions)
- **Development:** [Getting started](Getting-Started) · [Editing content](Editing-Content) · [Project drawings](Project-Drawings) · [Deployment](Deployment) · [Coding conventions](Coding-Conventions) · [Troubleshooting](Troubleshooting)
