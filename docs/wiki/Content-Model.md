# Content model

All content is in `src/data`, one JSON file per section or drawing. Each shape has a TypeScript type in `src/types` (one type per file), and components read the files only through `DataService` in `src/services/dataService.tsx`.

**What the page says**

| File | Getter | Type | Shown in |
| --- | --- | --- | --- |
| `sections.json` | `getSections()` | `Section[]` | Header, menu, search |
| `profile.json` | `getProfile()` | `Profile` | Hero, contact, footer, header |
| `projects.json` | `getProjects()` | `Project[]` | Projects |
| `otherProjects.json` | `getOtherProjects()` | `OtherProject[]` | Projects (Other projects) |
| `studio.json` | `getStudio()` | `Studio` | Studio, contact, footer |
| `skills.json` | `getSkills()` | `Skill[]` | Skills |
| `skillLinks.json` | `getSkillLinks()` | `SkillLink[]` | Skills, through `WorkService` |
| `experience.json` | `getExperience()` | `Experience[]` | Contracts |
| `education.json` | `getEducation()` | `Education[]` | Education |
| `certificates.json` | `getCertificates()` | `Certificate[]` | Education |

**What the working models and drawings show**

| File | Getter | Type | Shown in |
| --- | --- | --- | --- |
| `orderStory.json` | `getOrderStory()` | `OrderStory` | The hero's four layers |
| `orderDemo.json` | `getOrderDemo()` | `OrderDemo` | OrderPoint's working models |
| `reels.json` | `getReels()` | `Reel[]` | OrderPoint's recorded screens |
| `apiSamples.json` | `getApiSamples()` | `ApiSample[]` | Bookify, DevHabit |
| `workouts.json` | `getWorkouts()` | `WorkoutWeek` | GymLog |
| `bills.json` | `getBilling()` | `Billing` | BillTracker |
| `vessels.json` | `getVessels()` | `Vessel[]` | Poseidon |
| `boards.json` | `getBoards()` | `Board[]` | TaskMaster |
| `appThemes.json` | `getAppThemes()` | `AppTheme[]` | The Herculean app |

The getters cast the JSON to its type (`as Project[]`), so TypeScript doesn't check the files themselves: a misspelt field or a wrong value only shows on the page. Lists appear in the order of the file.

## sections.json — `Section`

| Field | Type | Notes |
| --- | --- | --- |
| `id` | string | The section's anchor; must equal the `id` of its `<section>` |
| `name` | string | Shown in the header, the menu and the search |

## profile.json — `Profile`

| Field | Type | Notes |
| --- | --- | --- |
| `fullName`, `role` | string | The `h1` |
| `description` | string | The introduction |
| `resume` | string | The address of the PDF in `public/` |
| `socialLinks` | `ProfileSocialLinks` | `github`, `linkedin`, `minimalist` (addresses), `email`, `phone` (plain values; `mailto:` and `tel:` are added in code) |
| `highlights` | `ProfileHighlight[]` | Three: `title` (the number, e.g. "5+") and `description` (e.g. "years of experience"). Their drawings follow the number and the order: years, projects, collaborations. |

## projects.json — `Project`

The main project. `OrderPointShow` is made for OrderPoint, so a second entry needs a demo of its own.

| Field | Type | Notes |
| --- | --- | --- |
| `name` | string | Title; must equal the GitHub repository name |
| `brow` | string | One line saying what it is |
| `year` | number | Shown in the search and beside the skills |
| `description` | string | |
| `facts` | `ProjectFact[]` | Four figures: `title` (the number) and `description` |
| `techStack` | `ProjectTechStack[]` | `name`, `highlight` (a stronger outline when `true`) |
| `gallery` | `ProjectGallerySlide[]` | The slides, see below |

| Field of a slide | Type | Notes |
| --- | --- | --- |
| `id` | string | A case in `OrderPointSlide.tsx` |
| `title`, `caption` | string | The tab, and the line under the demo |
| `seconds` | number | How long it is shown while the slides take turns |
| `hint` | string, optional | What a visitor can do, for the working models |
| `reels` | string[], optional | Reels whose screenshots are loaded ahead |

## otherProjects.json — `OtherProject`

| Field | Type | Notes |
| --- | --- | --- |
| `name` | string | Title; must equal the GitHub repository name, and its key in `SceneMap` for the drawing |
| `brow` | string | One line saying what it is |
| `year` | number | |
| `description` | string | About 40 words keep the cards level |
| `techStack` | `ProjectTechStack[]` | `name`, `highlight` |

## studio.json — `Studio`

| Field | Type | Notes |
| --- | --- | --- |
| `name` | string | Shown in capitals, as the studio writes it |
| `tagline`, `description`, `note` | string | The large line, the paragraph and the short line under it |
| `role` | string | Filip's role |
| `url`, `contactUrl` | string | "Visit the studio" and "Start a project" |
| `services` | `StudioService[]` | `id` (its drawing in `DrawingMap`), `title`, `description` |
| `process` | `StudioProcessStep[]` | `title`, `description`, in order |
| `works` | `StudioWork[]` | `id` (its model in `ModelMap`), `name`, `kind`, `title`, `description`, `results` (`figure` and `text`), `technologies` (from the case study; the skills and the search use them), `url` (the case study), `seconds` (how long it is shown) |

## skills.json — `Skill`

| Field | Type | Notes |
| --- | --- | --- |
| `category` | string | E.g. "Frontend". The first four are the hero's layers, from the top one down. |
| `sections` | `SkillSection[]` | `title` (e.g. "Frameworks") and `skills`: `SkillSectionSkills[]` with `name` and `highlight` (a core skill) |

The number beside a skill isn't in the file: it counts the contracts, studio projects and projects with the same name in their `techStack` or `technologies`, and what `skillLinks.json` adds.

## skillLinks.json — `SkillLink`

What the tech stacks don't say by themselves. An entry has the `skill` and at least one of these:

| Field | Type | Notes |
| --- | --- | --- |
| `technologies` | string[], optional | Names in a tech stack that aren't used without the skill: Vue.js is JavaScript, everything in .NET is C# |
| `works` | string[], optional | Contracts and projects that used it, by their exact `name`, where the repository, the case study or the description shows it |
| `kinds` | string[], optional | `contract`, `studio` or `project`, when all work of that kind uses it: every project is on GitHub |

A skill without any work keeps no number and can't be picked.

## experience.json — `Experience`

| Field | Type | Notes |
| --- | --- | --- |
| `company` | string | Must equal its key in `CompanyMap` for the logo to show |
| `location` | string | |
| `projects` | `ExperienceProject[]` | `name`, `dateRange`, `description`, `techStack` (`ExperienceProjectTechStack[]`) |

`dateRange` is read by the chart, so it must look like `"Oct 2025 - May 2026"` or `"Jun 2026 - Present"`: English months of three letters, a hyphen between two spaces.

## education.json — `Education`

| Field | Type | Notes |
| --- | --- | --- |
| `degree` | string | |
| `institution` | string | School, then place, separated by " · ". Its start must match a key in `SchoolMap` ("Algebra", "Fran") for the logo. |
| `dateRange` | string | Starts with a year, e.g. "2017 - 2022" |
| `description` | string | Subjects, separated by " · " |

## certificates.json — `Certificate`

| Field | Type | Notes |
| --- | --- | --- |
| `name` | string | |
| `issuer` | string | |
| `link` | string | Verification page, opened in a new tab |

## Data of the models and drawings

All of it is made up, except for the names, routes and rules of the apps. The types in `src/types` say what each field means.

| File | Holds |
| --- | --- |
| `orderStory.json` | What each layer is about, and the four steps of an order: the request, its handler and tasks, what the layers report, the answer |
| `orderDemo.json` | The guest's table and drinks, the menu's categories, the names of an order's steps for the guest and the bar, the orders before it, today's sales |
| `reels.json` | For each reel its screenshots, and the point that is pressed on each |
| `apiSamples.json` | A request to the API, and the answer |
| `workouts.json` | A week of workouts, which day is today, and what is written down on it |
| `bills.json` | Products, bills, and how the month stands before them |
| `vessels.json` | Five vessels: the line they sail on, their speed, and whether they are legal |
| `boards.json` | The same board in three languages |
| `appThemes.json` | The eight themes of the Herculean app |

## Pictures and drawings

They aren't in the JSON; components pair content with imported files:

| Map | In | Key | What it holds |
| --- | --- | --- | --- |
| `CompanyMap` | `ExperienceSection.tsx` | Exact company name | `src/assets/companies/*.jpg` |
| `SchoolMap` | `EducationSchool.tsx` | Start of the institution's name | `src/assets/education/*.jpg` |
| `SceneMap` | `ProjectScene.tsx` | Project name | The [drawings of the projects](Project-Drawings) |
| `DrawingMap` | `ServiceStage.tsx` | Service `id` | The drawings of the services |
| `ModelMap` | `StudioWorks.tsx` | Work `id` | Two working models and a recording |

Without an entry a company or school has no logo, and a project shows its name instead of a drawing.
