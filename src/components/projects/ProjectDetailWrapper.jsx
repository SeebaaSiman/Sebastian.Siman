import { Link, useParams } from "react-router";
import ProjectDetails from "@/views/ProjectDetails";
import { useProject } from "@/hook/useProject";
import { BASE_URL } from "@/services/routes/paths";
import { useCustomCursorContext, useLanguage } from "@/hook/useContextProvider";
import { NotFoundBox } from "@/styles/product-details-style";
import { ButtonLink } from "@/styles/button-link-style";
import { ButtonArrow } from "@/components/ButtonArrow";

const ProjectNotFound = () => {
  const { texts } = useLanguage();
  const { handleCursorNotSize, handleCursorSmall } = useCustomCursorContext();
  const t = texts.projectDetail;

  return (
    <NotFoundBox>
      <h2>{t.notFoundTitle}</h2>
      <p>{t.notFoundText}</p>
      <ButtonLink
        as={Link}
        to={`${BASE_URL}projects`}
        $back
        onMouseEnter={handleCursorNotSize}
        onMouseLeave={handleCursorSmall}
      >
        <ButtonArrow back />
        {t.backToProjects}
      </ButtonLink>
    </NotFoundBox>
  );
};

const ProjectDetailWrapper = () => {
  const { projectName } = useParams();
  const projects = useProject();
  const index = projects.findIndex((p) => p.slug === projectName);

  if (index === -1) return <ProjectNotFound />;

  const total = projects.length;
  const project = projects[index];

  return (
    <ProjectDetails
      key={project.slug} // se remonta al cambiar de proyecto: scroll arriba y slider en 0
      project={project}
      prev={projects[(index - 1 + total) % total]}
      next={projects[(index + 1) % total]}
    />
  );
};

export default ProjectDetailWrapper;
