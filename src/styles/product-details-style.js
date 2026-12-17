import styled, { css, keyframes } from "styled-components";
import { device } from "./device";

// heredan el cursor: none del Home en desktop
const inheritCursor = css`
  cursor: inherit;
`;

const focusRing = css`
  &:focus-visible {
    outline: 2px solid ${(props) => props.theme.text};
    outline-offset: 3px;
  }
`;

const reducedMotion = css`
  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

// Entrada de los bloques al cambiar de proyecto con anterior/siguiente
const enter = keyframes`
  from {
    opacity: 0;
    transform: translateX(var(--dx));
  }
`;

export const ProjectDetailStyle = styled.div`
  padding: 1rem;
  width: 100%;
  overflow-y: auto;
  overflow-x: hidden;
  height: 90dvh;
  display: flex;
  flex-direction: column;
  gap: 2rem;
  color: ${(props) => props.theme.text};

  /* backwards y no both, para no pisar el transform del hover */
  &[data-enter] [data-anim] {
    animation: ${enter} 0.45s cubic-bezier(0.22, 0.8, 0.3, 1) backwards;
    animation-delay: calc(var(--i, 0) * 60ms);
  }
  &[data-enter="next"] [data-anim] {
    --dx: 28px;
  }
  &[data-enter="prev"] [data-anim] {
    --dx: -28px;
  }
  @media (prefers-reduced-motion: reduce) {
    &[data-enter] [data-anim] {
      animation: none;
    }
  }

  @media ${device.tablet} {
    padding: 1rem 2rem 2rem;
  }
  @media ${device.laptop} {
    padding: 1rem 4.5rem 2rem;
  }
  @media ${device.laptopL} {
    padding: 1rem 5rem 2rem;
  }
  @media ${device.desktop} {
    padding: 1rem 6.5rem 2rem;
  }
`;

// Hero
export const Hero = styled.header`
  flex: none;
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  align-items: start;
  gap: 1rem;

  @media ${device.tablet} {
    gap: 1.5rem 2.5rem;
  }
`;

/* misma proporción que las tarjetas de ProjectStack, para que la animación de la portada calce */
export const HeroImg = styled.img`
  display: block;
  width: 96px;
  aspect-ratio: 3 / 4;
  object-fit: cover;
  border-radius: 1rem;

  @media ${device.tablet} {
    width: clamp(150px, 20vw, 260px);
  }
`;

export const InfoCol = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  min-width: 0;

  h2 {
    font-size: clamp(1.8rem, 4vw, 3rem);
    line-height: 1.1;
    overflow-wrap: anywhere;
  }
`;

export const Meta = styled.p`
  font-size: 0.85rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: ${(props) => props.theme.grey};
`;

export const Tagline = styled.p`
  font-size: clamp(1rem, 1.6vw, 1.25rem);
  line-height: 1.4;
  max-width: 50ch;
`;

export const ChipList = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  list-style: none;
  padding: 0;
  margin: 0;
`;

export const Chip = styled.li`
  padding: 0.25rem 0.75rem;
  border-radius: 999px;
  border: 1px solid color-mix(in srgb, ${(props) => props.theme.text} 25%, transparent);
  background: color-mix(in srgb, ${(props) => props.theme.text} 6%, transparent);
  font-size: 0.85rem;
  font-weight: 500;
  white-space: nowrap;
  ${(props) =>
    props.$mono &&
    css`
      font-family: ui-monospace, SFMono-Regular, Consolas, monospace;
      font-size: 0.8rem;
    `}
`;

export const StatusBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.65rem 1.2rem;
  border-radius: 999px;
  border: 2px dashed ${(props) => props.theme.text};
  font-weight: 700;

  &::before {
    content: "";
    width: 0.5rem;
    height: 0.5rem;
    border-radius: 50%;
    background: #f59e0b;
  }
`;

export const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem 1.75rem;
  margin-top: 0.25rem;
`;

// Secciones
export const Section = styled.section`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  max-width: 75ch;

  h3 {
    font-size: 1.15rem;
    font-weight: 800;
    letter-spacing: 0.02em;
  }
  p {
    line-height: 1.6;
  }
  small {
    color: ${(props) => props.theme.grey};
  }
`;

export const FeatureList = styled.ul`
  display: grid;
  gap: 0.4rem;
  padding-left: 1.25rem;
  line-height: 1.5;

  li {
    font-family: inherit; /* GlobalStyle pone Bebas en todos los li */
  }
`;

export const DecisionList = styled.dl`
  display: grid;
  gap: 1rem;

  dt {
    font-weight: 700;
  }
  dd {
    margin: 0.25rem 0 0;
    line-height: 1.6;
    color: ${(props) => props.theme.grey};
  }
`;

export const LighthouseList = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 1.5rem;
  list-style: none;
  padding: 0;

  li {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.25rem;
    font-size: 0.85rem;
  }
  strong {
    display: grid;
    place-items: center;
    width: 3.25rem;
    aspect-ratio: 1;
    border-radius: 50%;
    border: 3px solid #0cce6b;
    font-size: 1.1rem;
  }
  /* Colores de Lighthouse según el puntaje */
  strong[data-score="average"] {
    border-color: #ffa400;
  }
  strong[data-score="poor"] {
    border-color: #ff4e42;
  }
`;

export const LighthouseFooter = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem 1.5rem;
`;

export const ProjectNav = styled.nav`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  margin-top: auto;
  padding-top: 1.5rem;
  border-top: 1px solid color-mix(in srgb, ${(props) => props.theme.text} 20%, transparent);

  a {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    min-width: 0;
    padding: 0.5rem 0;
    color: inherit;
    text-decoration: none;
    font-weight: 700;
    font-size: clamp(1rem, 1.6vw, 1.25rem);
    ${inheritCursor}
    ${focusRing}

    /* misma proporción y radio que el hero: el vuelo de la miniatura no se deforma */
    img {
      flex: none;
      width: 44px;
      aspect-ratio: 3 / 4;
      object-fit: cover;
      border-radius: 0.6rem;
      box-shadow: ${(props) => props.theme.cardShadow};
      transition: transform 0.3s ease;

      @media ${device.tablet} {
        width: 56px;
      }
    }
    div {
      display: flex;
      flex-direction: column;
      gap: 0.25rem;
      min-width: 0;
      overflow-wrap: anywhere;
    }
    span {
      font-size: 0.8rem;
      font-weight: 600;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: ${(props) => props.theme.grey};
    }
    &:hover {
      text-decoration: underline;
    }
    &:hover img {
      transform: scale(1.06);
    }
  }
  a[rel="next"] {
    flex-direction: row-reverse;
    text-align: right;

    div {
      align-items: end;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    a img {
      transition: none;
    }
  }
`;

export const NotFoundBox = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  height: 80dvh;
  padding: 1rem;
  text-align: center;
  color: ${(props) => props.theme.text};

  h2 {
    font-size: clamp(1.8rem, 4vw, 3rem);
  }
`;

// Slider
export const SliderStyle = styled.section`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
  width: 100%;
`;

export const SliderStage = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  width: 100%;
`;

export const SliderMain = styled.button`
  display: block;
  width: min(100%, 900px);
  aspect-ratio: 16 / 10;
  padding: 0;
  border: none;
  border-radius: 10px;
  overflow: hidden;
  background: ${(props) => props.theme.split_bg};
  box-shadow:
    rgba(0, 0, 0, 0.5) 0px 2px 4px,
    rgba(0, 0, 0, 0.4) 0px 7px 13px -3px;
  touch-action: pan-y; /* el swipe horizontal lo maneja el slider */
  ${inheritCursor}
  ${focusRing}

  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: contain;
    user-select: none;
  }
`;

export const SliderBtn = styled.button`
  flex: none;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 2.75rem;
  aspect-ratio: 1;
  padding: 0;
  border: none;
  border-radius: 50%;
  background: ${(props) => props.theme.split_bg};
  color: ${(props) => props.theme.text};
  box-shadow: ${(props) => props.theme.cardShadow};
  transition: ${(props) => props.theme.transition};
  ${inheritCursor}
  ${focusRing}
  ${reducedMotion}

  &:hover {
    transform: scale(1.08);
  }
`;

export const SliderCounter = styled.p`
  font-size: 0.85rem;
  font-variant-numeric: tabular-nums;
  color: ${(props) => props.theme.grey};
`;

export const SliderThumbs = styled.ul`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.75rem;
  list-style: none;
  padding: 0;
  margin: 0;
`;

export const ThumbBtn = styled.button`
  display: block;
  width: 14vw;
  max-width: 96px;
  aspect-ratio: 16 / 10;
  padding: 0;
  border-radius: 8px;
  overflow: hidden;
  border: 2px solid ${(props) => (props.$active ? props.theme.text : "transparent")};
  background: ${(props) => props.theme.split_bg};
  opacity: ${(props) => (props.$active ? 1 : 0.55)};
  transition: ${(props) => props.theme.transition};
  ${inheritCursor}
  ${focusRing}
  ${reducedMotion}

  &:hover {
    opacity: 1;
  }

  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

// Lightbox: <dialog> con showModal para quedar arriba aunque el panel tenga transform
export const Lightbox = styled.dialog`
  width: 100vw;
  height: 100dvh;
  max-width: none;
  max-height: none;
  margin: 0;
  padding: 0;
  border: none;
  background: transparent;
  color: #f5f5f5;
  cursor: auto; /* dentro del diálogo no se ve el cursor custom */

  &::backdrop {
    background: rgba(0, 0, 0, 0.9);
  }

  &[open] {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 1rem;
  }

  button {
    cursor: pointer;
  }
`;

export const LightboxStage = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  width: 100%;
  height: calc(100dvh - 6rem);
  padding: 0 1rem;
  touch-action: pan-y;

  img {
    min-width: 0;
    max-width: 100%;
    max-height: 100%;
    object-fit: contain;
    border-radius: 8px;
    user-select: none;
  }
`;

export const LightboxBtn = styled.button`
  flex: none;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 3rem;
  aspect-ratio: 1;
  padding: 0;
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.1);
  color: inherit;

  &:hover {
    background: rgba(255, 255, 255, 0.25);
  }
  &:focus-visible {
    outline: 2px solid #fff;
    outline-offset: 3px;
  }
`;

export const LightboxClose = styled(LightboxBtn)`
  position: absolute;
  top: 1rem;
  right: 1rem;
`;

export const LighthouseDesktop = styled.div`
  display: none;

  @media ${device.tablet} {
    display: block;
  }
`;

export const LighthouseMobile = styled.div`
  display: block;

  @media ${device.tablet} {
    display: none;
  }
`;
