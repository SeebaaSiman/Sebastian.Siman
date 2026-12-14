import { useMatch } from "react-router";
import { BASE_URL } from "@/services/routes/paths";
import { Content, HorizontalScrollContainer } from "@/styles/horizontal-scroll-style";

// La posición sale de la URL, así no se desincroniza con atrás/adelante ni al recargar.
export const HorizontalScroll = ({ children, onSlideEnd }) => {
  const isDetail = Boolean(useMatch(`${BASE_URL}projects/:projectName`));
  return (
    <HorizontalScrollContainer
      data-hscroll
      style={{
        transform: `translateX(-${isDetail ? 50 : 0}%)`,
      }}
      onTransitionEnd={(e) => {
        if (e.target === e.currentTarget && e.propertyName === "transform") onSlideEnd?.();
      }}
    >
      <Content>{children[0]}</Content>
      <Content>{children[1]}</Content>
    </HorizontalScrollContainer>
  );
};
