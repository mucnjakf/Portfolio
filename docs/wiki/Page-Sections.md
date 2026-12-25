# Page sections

The page from top to bottom: what each section shows, where its content comes from and which components draw it. The data files are described field by field on [Content model](Content-Model).

| Section | Anchor | Data | Component |
| --- | --- | --- | --- |
| [Header](#header) | | `sections.json` | `navigation/NavBar.tsx` |
| [Hero](#hero) | `#top` | `profile.json`, `orderStory.json` | `profile/ProfileSection.tsx`, `layers/LayerStack.tsx` |
| [Projects](#projects) | `#projects` | `projects.json`, `otherProjects.json` | `projects/ProjectsSection.tsx`, `orderpoint/OrderPointShow.tsx` |
| [Studio](#studio) | `#studio` | `studio.json` | `studio/StudioSection.tsx` |
| [Skills](#skills) | `#skills` | `skills.json` | `skills/SkillsSection.tsx` |
| [Contracts](#contracts) | `#contracts` | `experience.json` | `experience/ExperienceSection.tsx` |
| [Education](#education) | `#education` | `education.json`, `certificates.json` | `education/EducationSection.tsx` |
| [Contact](#contact) | `#contact` | `profile.json`, `studio.json` | `contact/ContactSection.tsx` |
| [Footer](#footer) | | `profile.json`, `studio.json` | `navigation/Footer.tsx` |

Components are under `src/components`. Inside the sections, `#services` and `#built` lead to parts of the studio, `#project-<name>` to a smaller project and `#contract-<number>` to a contract, 0 being the newest.

## Header

The logo with the full name, the sections, the search, the resume and the theme switch, in cells divided by lines. Below 960 px only the logo, the search and a menu button remain.

## Hero

- **Left:** the name and role (the page's only `h1`), the introduction (phones show only its first sentence), "Start a project" and "See the projects". Tangled lines run behind the text and end in the logo.
- **Right:** four plates, one per layer: Frontend, Backend, Architecture and Infrastructure. An order of OrderPoint goes down through them and the answer comes back up, with a few words beside each layer. Pressing a plate or its name turns it to face the reader and the others leave; "Put it back" or Esc returns it. A drag turns the stack.
- **Below:** the three highlights, counted up together with a drawing of as many marks, and "Available for hire".

## Projects

- **OrderPoint**, the main project: its [demo](OrderPoint-Demo), then what it is, four figures, the tech stack, and links to its repository and wiki.
- **Other projects:** a card for each smaller project with its [drawing](Project-Drawings), what it is, the year, the name, a description, the tech stack and "View on GitHub". Three in a row on desktops and two on tablets. Phones have a list of names where one is open at a time, with the first sentence of its description.
- **More on GitHub:** a link to the profile.

Every GitHub link is built from the project's name: `github.com/mucnjakf/<name>`.

## Studio

Minimalist, the studio Filip directs.

- **The founder:** the portrait, the tagline, the description and Filip's role. Under them a drawing of "no layers between you and the people writing the code": a request loses something at each of three layers, and arrives whole once they are gone.
- **Services:** four, each with a drawing of the change it makes. On phones one is open at a time.
- **How we work:** six steps under tangled lines that settle, step by step.
- **Built by the studio:** three projects with their results and a link to the case study. The system and the phone app are working models, the website is a recording. On desktops they share one stage and take turns until a visitor picks one, and the open text fills its card; elsewhere they follow each other.

## Skills

Six areas with groups of skills. Skills with a stronger outline are the core ones. A skill that was used somewhere shows in how many contracts, studio projects and projects, and picking it (or pointing at it) lists them in the panel on the right, joined by a line. On phones the panel stays under the header. Until a visitor does something, it goes through the core skills on screen by itself.

The first four areas are the layers of the hero, and their icons are the same four plates.

## Contracts

- **The chart:** a line through the years that climbs a level with every company, with a mark for each contract, and on to the edge: available for hire. While the list is read, the logo rides along the line to the contract being read. It stays in the window as long as the list is on screen.
- **The list:** newest first. Each company has its logo, name and location, then its contracts with dates, description and tech stack.

Below 960 px the chart stands above the list, and the logo rides by itself.

## Education

Three schools as stairs, the oldest lowest, with a line that climbs them from one side of the page to the other. Each has the logo, years, degree, school and subjects. Below them the **certificates**, each a link to its verification page, with a small drawing that gets signed and stamped.

Below 960 px the stairs are a small chart above the schools.

## Contact

"Tell me what you are trying to build" with "Start a project" on the left, and on the right the email (with a button that copies it), phone, resume, studio, LinkedIn and GitHub.

## Footer

The year and name, the studio, "Pause motion" and "To the top".
