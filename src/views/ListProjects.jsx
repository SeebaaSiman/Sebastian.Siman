import { useRef, useLayoutEffect } from "react";
import { flyImage } from "@/utils/flyImage.js";
import { useLastOutlet } from "@/hook/useLastOutlet";
import ProjectStack from "@/components/projects/ProjectStack";
import { HorizontalScroll } from "@/components/projects/HorizontalScroll";

const ListProjects = () => {
  // Mantiene el detalle visible mientras el panel se desliza de vuelta a la lista
  const { outlet, shown, clear } = useLastOutlet();

  const hasOutlet = Boolean(outlet);
  const hadOutlet = useRef(false);

  // al volver, la imagen vuela del hero a su tarjeta
  useLayoutEffect(() => {
    if (hasOutlet) {
      hadOutlet.current = true;
      return;
    }
    if (!hadOutlet.current) return;
    hadOutlet.current = false;

    const hero = document.querySelector("img[data-vt-hero]");
    const card = document.querySelector('[data-front="true"] img');
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // solo vuela si la tarjeta del frente es la del proyecto que se estaba viendo
    const sameProject = card?.closest("[data-project]")?.dataset.project === hero?.dataset.vtHero;
    if (!hero || !card || reduce || !sameProject) return;

    flyImage(hero, { to: card, restoreSource: false });
  }, [hasOutlet]);

  const handleSlideEnd = () => {
    // recién ahora se desmonta el detalle
    if (!outlet) clear();
  };
  return (
    <HorizontalScroll onSlideEnd={handleSlideEnd}>
      <ProjectStack />
      {shown}
    </HorizontalScroll>
  );
};

export default ListProjects;
