import { DataService } from "./dataService.tsx";
import { DateService } from "./dateService.ts";
import type { SearchEntry } from "../types/searchEntry.ts";

type TechStack = { name: string }[];

// Lower case, without accents and with plain dashes, so "mucnjak" also finds "Mučnjak"
function toPlain(text: string) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replaceAll("–", "-");
}

function toList(techStack: TechStack) {
  return techStack.map((technology) => technology.name).join(", ");
}

function getContent(): SearchEntry[] {
  const studio = DataService.getStudio();
  const skills = DataService.getSkills().flatMap((skill) =>
    skill.sections.flatMap((section) =>
      section.skills.map(({ name }) => ({
        name,
        place: `Skill, ${skill.category}`,
        href: "#skills",
        skill: name,
      })),
    ),
  );

  return [
    ...DataService.getProjects().map((project) => ({
      name: project.name,
      place: "Project",
      href: "#projects",
      text: `${project.description} ${toList(project.techStack)}`,
    })),
    ...DataService.getOtherProjects().map((project) => ({
      name: project.name,
      place: `Project, ${project.year}`,
      href: `#project-${project.name}`,
      text: `${project.brow}. ${project.description} ${toList(project.techStack)}`,
    })),
    ...DataService.getExperience().flatMap((experience) =>
      experience.projects.map((project) => ({
        name: project.name,
        place: experience.company,
        href: "#contracts",
        text: `${DateService.format(project.dateRange)}. ${project.description} ${toList(project.techStack)}`,
      })),
    ),
    ...studio.works.map((work) => ({
      name: work.name,
      place: "Studio project",
      href: "#built",
      text: `${work.title}. ${work.description} ${work.technologies.join(", ")}`,
    })),
    ...studio.services.map((service) => ({
      name: service.title,
      place: "Service",
      href: "#services",
      text: service.description,
    })),
    ...DataService.getEducation().map((education) => ({
      name: education.degree,
      place: "Education",
      href: "#education",
      text: `${education.institution}. ${education.description}`,
    })),
    ...DataService.getCertificates().map((certificate) => ({
      name: certificate.name,
      place: "Certificate",
      href: certificate.link,
      text: certificate.issuer,
    })),
    // A skill can be in more than one category
    ...new Map(skills.map((skill) => [skill.name, skill])).values(),
  ];
}

// Names count more than texts, and beginnings of words more than their middles
function rate(entry: SearchEntry, words: string[]) {
  const name = toPlain(entry.name);
  const rest = toPlain(
    `${entry.place} ${entry.words ?? ""} ${entry.text ?? ""}`,
  );
  let score = -name.length / 60;

  for (const word of words) {
    const at = name.indexOf(word);

    if (at === 0) {
      score += 12;
    } else if (at > 0) {
      score += /[^a-z0-9]/.test(name[at - 1]) ? 9 : 5;
    } else if (rest.includes(word)) {
      score += rest.includes(` ${word}`) ? 3 : 1;
    } else {
      return null;
    }
  }

  return score;
}

export const SearchService = {
  getPages: (): SearchEntry[] => {
    return [
      ...DataService.getSections(),
      { id: "contact", name: "Contact" },
    ].map(({ id, name }) => ({ name, place: "Section", href: `#${id}` }));
  },

  // Everything that has all the words of the query, the best first
  find: (query: string, actions: SearchEntry[]) => {
    const words = toPlain(query).split(/\s+/).filter(Boolean);

    return [...SearchService.getPages(), ...actions, ...getContent()]
      .map((entry) => ({ entry, score: rate(entry, words) }))
      .filter((found) => found.score !== null)
      .sort((a, b) => b.score! - a.score!)
      .slice(0, 24)
      .map((found) => found.entry);
  },

  // The part of a text around the first word of the query, if that isn't in the name already
  quote: (entry: SearchEntry, query: string) => {
    const text = entry.text ?? "";
    const word = toPlain(query).trim().split(/\s+/)[0];
    const at = toPlain(text).indexOf(word);

    if (at < 0 || toPlain(entry.name).includes(word)) {
      return { before: text.slice(0, 120), match: "", after: "" };
    }

    const from = Math.max(0, text.lastIndexOf(" ", Math.max(0, at - 28)) + 1);

    return {
      before: `${from ? "… " : ""}${text.slice(from, at)}`,
      match: text.slice(at, at + word.length),
      after: text.slice(at + word.length, at + 110),
    };
  },
};
