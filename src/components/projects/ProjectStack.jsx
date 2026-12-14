import { useState } from "react";
import { useMatch, useNavigate } from "react-router";
import { useProject } from "@/hook/useProject";
import { BASE_URL } from "@/services/routes/paths";
import { flyImage, waitFor } from "@/utils/flyImage.js";
import { useCustomCursorContext, useLanguage } from "@/hook/useContextProvider";
import { Wrapper, List, ListItem, Stage, Card, Cover } from "@/styles/project-stack-style";

const ProjectStack = () => {
  const projects = useProject();
  const navigate = useNavigate();
  const { handleCursorNotSize, handleCursorSmall } = useCustomCursorContext();
  const { texts } = useLanguage();

  // precarga el chunk del detalle para que la animación no espere la descarga
  const preloadDetail = () => import("./ProjectDetailWrapper");
  const onSelect = (project) => {
    const go = () => navigate(`${BASE_URL}projects/${project.slug}`);

    const cover = document.querySelector('[data-front="true"] img');
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!cover || reduce) return go();

    flyImage(cover, {
      onStart: go,
      findTarget: () => waitFor(`img[data-vt-hero="${project.id}"]`),
      duration: 700, // un poco menos que el slide del panel (0.8s)
    });
  };

  const [active, setActive] = useState(0);

  // La tarjeta del frente sigue al proyecto abierto. Se ajusta en el render y no en un efecto
  // para no pintar un frame con la tarjeta anterior.
  const openSlug = useMatch(`${BASE_URL}projects/:projectName`)?.params.projectName;
  const [syncedSlug, setSyncedSlug] = useState();
  if (openSlug !== syncedSlug) {
    setSyncedSlug(openSlug);
    const index = projects.findIndex((p) => p.slug === openSlug);
    if (index !== -1) setActive(index);
  }

  const total = projects.length;
  if (!total) return null;

  const current = Math.min(active, total - 1);

  const handleClick = (index) => {
    if (index !== current) {
      preloadDetail(); // táctil: el primer toque precarga y activa
      setActive(index);
    } else onSelect?.(projects[index]);
  };
  return (
    <Wrapper>
      <List aria-label={texts.buttonProject} style={{ "--n": total }}>
        {projects.map((project, i) => (
          <li key={project.id}>
            <ListItem
              type="button"
              $active={i === current}
              onMouseEnter={handleCursorNotSize}
              onMouseLeave={handleCursorSmall}
              onPointerEnter={(e) => {
                preloadDetail();
                if (e.pointerType === "mouse") setActive(i);
              }}
              onFocus={(e) => e.target.matches(":focus-visible") && setActive(i)}
              onClick={() => handleClick(i)}
            >
              <span>{String(i + 1).padStart(2, "0")}</span>
              {project.title}
            </ListItem>
          </li>
        ))}
      </List>

      <Stage>
        {projects.map((project, i) => {
          const depth = (i - current + total) % total; // 0 = tarjeta al frente
          return (
            <Card
              key={project.id}
              data-project={project.id}
              aria-hidden="true"
              data-front={depth === 0}
              onMouseEnter={handleCursorNotSize}
              onMouseLeave={handleCursorSmall}
              onClick={() => depth === 0 && onSelect?.(project)}
              style={{
                "--depth": depth,
                "--total": total,
                "--r": ((i * 7) % 9) - 4, // inclinación fija por tarjeta (-4° a 4°)
                "--sx": ((i * 5) % 7) - 3, // desplazamiento lateral fijo (-3% a 3%)
              }}
            >
              {/* lazy no sirve acá: todas están apiladas dentro de la pantalla */}
              <Cover
                src={project.img[0]}
                alt={project.title}
                decoding="async"
                fetchPriority={depth === 0 ? "high" : "low"}
                draggable={false}
              />
            </Card>
          );
        })}
      </Stage>
    </Wrapper>
  );
};

export default ProjectStack;
