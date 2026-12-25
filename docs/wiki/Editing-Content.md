# Editing content

Step-by-step recipes for the usual changes. Field details are on [Content model](Content-Model). After any change, run `npm run build` and `npm run lint`, then [deploy](Deployment).

## Change a text, link or list

Edit the field in the matching file in `src/data`. Lists show in the order of the file. The titles of the sections and the words on buttons are in the components.

## Add a project

1. Add an entry to `otherProjects.json`: `name` (exactly the GitHub repository name), `brow`, `year`, `description`, `techStack`.
2. Give it a drawing ([Project drawings](Project-Drawings#adding-one)): a component in `src/components/scenes`, registered in `SceneMap` in `ProjectScene.tsx`. Until then its name stands in the frame.

The search and the skills take the project in by themselves.

## Change OrderPoint

Its texts, figures, tech stack and slides are in `projects.json`, and what its models show is in `orderDemo.json`. New screenshots and slides are described on [OrderPoint demo](OrderPoint-Demo#changing-it).

## Add a company or a contract

1. Add the company to `experience.json` (newest first), or a contract to its `projects` list.
2. Write `dateRange` like `"Oct 2025 - May 2026"` or `"Jun 2026 - Present"`; the chart is drawn from it.
3. For a new company, add its logo as `src/assets/companies/<name>.jpg`, import it in `ExperienceSection.tsx` and add it to `CompanyMap` under the exact company name.

## Add a degree or a certificate

- **Degree:** add it to `education.json`, newest first, with a `dateRange` that starts with a year. For a new school, add the logo under `src/assets/education/`, import it in `EducationSchool.tsx` and add it to `SchoolMap` under the first word of the institution's name.
- **Certificate:** add `name`, `issuer` and `link` to `certificates.json`.

## Add a skill or a skill area

- **Skill:** add `{ "name", "highlight" }` to a section in `skills.json`; `highlight: true` marks it as a core skill. It gets a number as soon as a contract or project has the same name in its `techStack`. When the tech stack doesn't name it, say what shows it in [`skillLinks.json`](Content-Model#skilllinksjson--skilllink).
- **Area:** add a category with its `sections`. Leave the first four where they are: they are the hero's layers.

## Change the studio

Everything is in `studio.json`. A new service needs a drawing in `DrawingMap` (`ServiceStage.tsx`), and a new work needs a model or a recording in `ModelMap` (`StudioWorks.tsx`), both under the `id` of the entry.

## Change the highlights

The three numbers are in `profile.json`, and the drawings beside them follow: "7+" draws seven years.

## Replace the resume

Overwrite `public/Filip_Mucnjak_Resume.pdf`, keeping the name. With another name, change `resume` in `profile.json` too.

## Replace the portrait

Save it as `src/assets/portrait.webp`, 1200 × 1260 pixels. It fills its frame from the upper edge down, so leave little space above the head and nothing important at the sides.

## Update the link preview image

1. Edit `design/share/share.html`. Open it in a browser to see it.
2. Run `node design/share/render.mjs`. It writes `public/og-image.png`, and the touch icon from `icon.html`. It needs Microsoft Edge, or the path to Chrome in `BROWSER`.

## Add a section

1. Write its component with the [frame](Styling-and-Theme#the-frame): a `<section id="…">` with a `SectionHead`.
2. Place it in `App.tsx`.
3. Add its `id` and `name` to `sections.json`, and it is in the header, the menu and the search.
