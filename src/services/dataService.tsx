import sections from "../data/sections.json";
import profile from "../data/profile.json";
import orderStory from "../data/orderStory.json";
import orderDemo from "../data/orderDemo.json";
import reels from "../data/reels.json";
import studio from "../data/studio.json";
import projects from "../data/projects.json";
import otherProjects from "../data/otherProjects.json";
import appThemes from "../data/appThemes.json";
import apiSamples from "../data/apiSamples.json";
import workouts from "../data/workouts.json";
import bills from "../data/bills.json";
import vessels from "../data/vessels.json";
import boards from "../data/boards.json";
import skills from "../data/skills.json";
import skillLinks from "../data/skillLinks.json";
import experience from "../data/experience.json";
import education from "../data/education.json";
import certificates from "../data/certificates.json";
import type { Section } from "../types/section.ts";
import type { Profile } from "../types/profile.ts";
import type { OrderStory } from "../types/orderStory.ts";
import type { OrderDemo } from "../types/orderDemo.ts";
import type { Reel } from "../types/reel.ts";
import type { Studio } from "../types/studio.ts";
import type { Project } from "../types/project.ts";
import type { OtherProject } from "../types/otherProject.ts";
import type { AppTheme } from "../types/appTheme.ts";
import type { ApiSample } from "../types/apiSample.ts";
import type { WorkoutWeek } from "../types/workoutWeek.ts";
import type { Billing } from "../types/billing.ts";
import type { Vessel } from "../types/vessel.ts";
import type { Board } from "../types/board.ts";
import type { Skill } from "../types/skill.ts";
import type { SkillLink } from "../types/skillLink.ts";
import type { Experience } from "../types/experience.ts";
import type { Education } from "../types/education.ts";
import type { Certificate } from "../types/certificate.ts";

export const DataService = {
  getSections: () => {
    return sections as Section[];
  },

  getProfile: () => {
    return profile as Profile;
  },

  getOrderStory: () => {
    return orderStory as OrderStory;
  },

  getOrderDemo: () => {
    return orderDemo as OrderDemo;
  },

  getReels: () => {
    return reels as Reel[];
  },

  getStudio: () => {
    return studio as Studio;
  },

  getProjects: () => {
    return projects as Project[];
  },

  getOtherProjects: () => {
    return otherProjects as OtherProject[];
  },

  getAppThemes: () => {
    return appThemes as AppTheme[];
  },

  getApiSamples: () => {
    return apiSamples as ApiSample[];
  },

  getWorkouts: () => {
    return workouts as WorkoutWeek;
  },

  getBilling: () => {
    return bills as Billing;
  },

  getVessels: () => {
    return vessels as Vessel[];
  },

  getBoards: () => {
    return boards as Board[];
  },

  getSkills: () => {
    return skills as Skill[];
  },

  getSkillLinks: () => {
    return skillLinks as SkillLink[];
  },

  getExperience: () => {
    return experience as Experience[];
  },

  getEducation: () => {
    return education as Education[];
  },

  getCertificates: () => {
    return certificates as Certificate[];
  },
};
