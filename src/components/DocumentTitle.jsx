import { useEffect } from "react";
import { matchPath, useLocation } from "react-router";
import { useLanguage } from "@/hook/useContextProvider";
import projects from "@/data/projects";
import { BASE_URL } from "@/services/routes/paths";

const NAME = "Sebastián Siman";

// El título se maneja acá y no en cada vista: el efecto del padre corre después y pisaría al del hijo.
export const DocumentTitle = () => {
  const { pathname } = useLocation();
  const { texts } = useLanguage();

  useEffect(() => {
    const is = (path) => matchPath({ path: BASE_URL + path, end: true }, pathname);
    const detail = is("projects/:projectName");
    let title;

    if (is("")) title = texts.pageTitle;
    else if (is("about")) title = `${texts.buttonAbout} · ${NAME}`;
    else if (is("projects")) title = `${texts.buttonProject} · ${NAME}`;
    else if (detail) {
      const project = projects.find((p) => p.slug === detail.params.projectName);
      title = `${project ? project.title : texts.projectDetail.notFoundTitle} · ${NAME}`;
    } else if (is("certificates")) title = `${texts.certificatesPage.title} · ${NAME}`;
    else if (is("cv")) title = `CV · ${NAME}`;
    else title = `404 · ${texts.titleError} · ${NAME}`;

    document.title = title;
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", location.origin + pathname);
  }, [pathname, texts]);

  return null;
};
