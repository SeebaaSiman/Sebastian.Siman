import { Link, useLocation, useNavigate } from "react-router";
import { useCustomCursorContext, useLanguage } from "@/hook/useContextProvider";
import { Slider } from "@/components/projects/Slider";
import { flyImage, waitFor } from "@/utils/flyImage.js";
import {
  ProjectDetailStyle,
  Hero,
  HeroImg,
  InfoCol,
  Meta,
  Tagline,
  ChipList,
  Chip,
  StatusBadge,
  Actions,
  Section,
  FeatureList,
  DecisionList,
  LighthouseFooter,
  LighthouseList,
  ProjectNav,
} from "@/styles/product-details-style";
import { ButtonLink } from "@/styles/button-link-style";
import { BASE_URL } from "@/services/routes/paths";
import { ButtonArrow } from "@/components/ButtonArrow";

const LIGHTHOUSE_KEYS = ["performance", "accessibility", "bestPractices", "seo"];
const pageSpeedUrl = (url) =>
  `https://pagespeed.web.dev/analysis?url=${encodeURIComponent(url)}&form_factor=mobile`;
// rangos de Lighthouse: 90+, 50-89, <50
const scoreLevel = (score) => (score >= 90 ? "good" : score >= 50 ? "average" : "poor");
// "2026-12" → "diciembre de 2026" / "December 2026"
const formatMonth = (date, language) => {
  const [year, month] = date.split("-").map(Number);
  return new Intl.DateTimeFormat(language === "es" ? "es-AR" : "en-US", {
    month: "long",
    year: "numeric",
  }).format(new Date(year, month - 1));
};

const ProjectDetails = ({ project, prev, next }) => {
  const { texts, language } = useLanguage();
  const { handleCursorXs, handleCursorSmall } = useCustomCursorContext();
  const navigate = useNavigate();
  // dir solo viene con anterior/siguiente
  const enterDir = useLocation().state?.dir;
  const t = texts.projectDetail;
  const cursor = { onMouseEnter: handleCursorXs, onMouseLeave: handleCursorSmall };

  const { demo, repo } = project.links ?? {};
  const meta = [project.year, project.role].filter(Boolean).join(" · ");
  const { features, decisions, hooks, learnings, lighthouse } = project;

  // orden de aparición para el delay escalonado
  let order = 0;
  const anim = () => ({ "data-anim": "", style: { "--i": order++ } });

  // la miniatura vuela hasta la portada del proyecto nuevo
  const goToProject = (e, target, dir) => {
    // ctrl/cmd/shift + click o botón del medio: lo maneja el navegador
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();

    const go = () => navigate(`${BASE_URL}projects/${target.slug}`, { state: { dir } });
    const thumb = e.currentTarget.querySelector("img");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!thumb || reduce) return go();

    flyImage(thumb, {
      onStart: go,
      findTarget: () => waitFor(`img[data-vt-hero="${target.id}"]`),
      duration: 700,
      restoreSource: false, // la miniatura se desmonta con el detalle anterior
    });
  };

  const navLink = (target, dir) => (
    <Link
      to={`${BASE_URL}projects/${target.slug}`}
      rel={dir}
      onClick={(e) => goToProject(e, target, dir)}
      {...cursor}
    >
      <img src={target.img[0]} alt="" decoding="async" draggable={false} />
      <div>
        <span>{dir === "prev" ? `← ${t.prev}` : `${t.next} →`}</span>
        {target.title}
      </div>
    </Link>
  );

  return (
    <ProjectDetailStyle data-enter={enterDir}>
      <Hero>
        <HeroImg src={project.img[0]} alt="" data-vt-hero={project.id} decoding="async" />
        <InfoCol>
          {meta && <Meta {...anim()}>{meta}</Meta>}
          <h2 {...anim()}>{project.title}</h2>
          {project.tagline && <Tagline {...anim()}>{project.tagline}</Tagline>}

          {project.stack?.length > 0 && (
            <ChipList aria-label={t.stack} {...anim()}>
              {project.stack.map((name) => (
                <Chip key={name}>{name}</Chip>
              ))}
            </ChipList>
          )}

          <Actions {...anim()}>
            {project.status === "wip" && <StatusBadge>{t.wip}</StatusBadge>}
            {demo && (
              <ButtonLink href={demo} target="_blank" rel="noopener noreferrer" {...cursor}>
                {t.demo}
                <ButtonArrow />
              </ButtonLink>
            )}
            {repo && (
              <ButtonLink href={repo} target="_blank" rel="noopener noreferrer" {...cursor}>
                {t.code}
                <ButtonArrow />
              </ButtonLink>
            )}
          </Actions>
        </InfoCol>
      </Hero>

      <div {...anim()}>
        <Slider
          images={project.img}
          title={project.title}
          alts={project.imageAlts}
          {...{ handleCursorXs, handleCursorSmall }}
        />
      </div>

      {project.description && (
        <Section {...anim()}>
          <h3>{t.about}</h3>
          <p>{project.description}</p>
        </Section>
      )}

      {features?.length > 0 && (
        <Section {...anim()}>
          <h3>{t.features}</h3>
          <FeatureList>
            {features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </FeatureList>
        </Section>
      )}

      {decisions?.length > 0 && (
        <Section {...anim()}>
          <h3>{t.decisions}</h3>
          <DecisionList>
            {decisions.map(({ title, why }) => (
              <div key={title}>
                <dt>{title}</dt>
                <dd>{why}</dd>
              </div>
            ))}
          </DecisionList>
        </Section>
      )}

      {hooks?.length > 0 && (
        <Section {...anim()}>
          <h3>{t.hooks}</h3>
          <ChipList>
            {hooks.map((name) => (
              <Chip key={name} $mono>
                {name}
              </Chip>
            ))}
          </ChipList>
        </Section>
      )}

      {learnings && (
        <Section {...anim()}>
          <h3>{t.learnings}</h3>
          <p>{learnings}</p>
        </Section>
      )}

      {lighthouse && (
        <Section {...anim()}>
          <h3>Lighthouse</h3>
          <LighthouseList>
            {LIGHTHOUSE_KEYS.map((key) => (
              <li key={key}>
                <strong data-score={scoreLevel(lighthouse[key])}>{lighthouse[key]}</strong>
                <span>{t.lighthouseLabels[key]}</span>
              </li>
            ))}
          </LighthouseList>
          <LighthouseFooter>
            {lighthouse.date && (
              <small>
                {t.measuredOn} · {formatMonth(lighthouse.date, language)}
              </small>
            )}
            {demo && (
              <ButtonLink href={pageSpeedUrl(demo)} target="_blank" rel="noopener noreferrer" {...cursor}>
                {t.pageSpeed}
                <ButtonArrow />
              </ButtonLink>
            )}
          </LighthouseFooter>
        </Section>
      )}

      <ProjectNav aria-label={t.projectNav} {...anim()}>
        {navLink(prev, "prev")}
        {navLink(next, "next")}
      </ProjectNav>
    </ProjectDetailStyle>
  );
};

export default ProjectDetails;
