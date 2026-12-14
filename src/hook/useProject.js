import projects from "@/data/projects/index.js";
import lighthouseResults from "@/data/lighthouse.json";
import { useLanguage } from "./useContextProvider.js";

export const useProject = () => {
  const { language } = useLanguage();

  return projects.map(({ texts, lighthouseSkip, ...project }) => ({
    ...project,
    ...(language === "es" ? texts.es : texts.en),
    lighthouse: lighthouseSkip ? null : (lighthouseResults.projects[project.slug] ?? null),
  }));
};
