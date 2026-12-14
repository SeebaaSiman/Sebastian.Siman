import styled from "styled-components";

// Layout compacto: lista abajo y tarjetas en el alto que sobra
const compact = "(orientation: portrait), (max-width: 700px)";
export const Wrapper = styled.div`
  height: 90vh;
  height: 90dvh; /* dvh no cuenta la barra del navegador en mobile */
  width: 100vw;
  min-height: 0;
  box-sizing: border-box;
  display: grid;
  grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr);
  grid-template-rows: minmax(0, 1fr);
  align-items: center;
  gap: clamp(1rem, 4vw, 4rem);
  padding: clamp(1rem, 4vw, 4rem);

  @media ${compact} {
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: minmax(0, 1fr) auto; /* tarjetas: lo que sobre; lista: lo que ocupe */
    gap: 1rem;
    padding: 1rem 1rem 1.25rem;
  }
`;

export const List = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: clamp(0.25rem, 1.5vh, 1rem);
  max-height: 100%;
  overflow-y: auto;
  scrollbar-width: none;

  @media ${compact} {
    grid-row: 2;
    align-self: end;
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: center;
    gap: 0.35rem 1.25rem;
    max-height: 30vh;
    max-height: 30dvh;
    overflow-x: hidden;
    overflow-y: auto;
  }
`;

export const ListItem = styled.button`
  all: unset;
  box-sizing: border-box;
  display: flex;
  align-items: baseline;
  gap: 0.75rem;
  white-space: nowrap;
  font-size: clamp(0.9rem, min(3.2vw, calc(46vh / var(--n))), 2.75rem);
  font-size: clamp(0.9rem, min(3.2vw, calc(46dvh / var(--n))), 2.75rem);
  line-height: 1.1;
  color: ${(props) => props.theme.text};
  opacity: ${(props) => (props.$active ? 1 : 0.35)};
  transform: translateX(${(props) => (props.$active ? "0.75rem" : "0")});
  transition:
    opacity 0.3s ease,
    transform 0.4s cubic-bezier(0.48, 0.89, 0.35, 1.15);
  -webkit-tap-highlight-color: transparent;

  span {
    font-size: 0.4em;
    letter-spacing: 0.1em;
  }

  &:focus-visible {
    outline: 2px solid currentColor;
    outline-offset: 6px;
  }

  @media ${compact} {
    transform: none;
    font-size: clamp(0.95rem, 3.8vw, 1.35rem);
    padding: 0.35rem 0;
    border-bottom: 2px solid ${(props) => (props.$active ? "currentColor" : "transparent")};
    transition:
      opacity 0.3s ease,
      border-color 0.3s ease;

    span {
      display: none;
    }
  }
`;

export const Stage = styled.div`
  container-type: size; /* habilita las unidades cqw / cqh */
  display: grid;
  place-items: center;
  align-self: stretch;
  min-height: 0;

  @media ${compact} {
    grid-row: 1;
  }
`;

export const Card = styled.div`
  grid-area: 1 / 1; /* todas las tarjetas en la misma celda */
  position: relative;
  width: min(85cqw, 80cqh * 3 / 4);
  aspect-ratio: 3 / 4;
  border-radius: 1rem;
  overflow: hidden;
  background: ${(props) => props.theme.split_bg};
  box-shadow: 0 18px 40px rgba(0, 0, 0, 0.35);
  will-change: transform;

  z-index: calc(var(--total) - var(--depth));
  opacity: clamp(0, calc(1.3 - var(--depth) * 0.3), 1);
  transform: translate(calc(var(--sx) * 1% * min(var(--depth), 1)), calc(var(--depth) * -2.5%))
    rotate(calc(var(--r) * 1deg * min(var(--depth), 1))) scale(calc(1 - min(var(--depth), 4) * 0.04));
  transition:
    transform 0.5s cubic-bezier(0.22, 0.8, 0.3, 1),
    opacity 0.4s ease;

  @media ${compact} {
    width: min(90cqw, 84cqh * 3 / 4);
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

export const Cover = styled.img`
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  user-select: none;
`;
