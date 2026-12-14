import styled from "styled-components";

const ARROW_SIZE = "1.1em";
const GAP = "0.4rem";

export const ArrowIcon = styled.svg`
  width: ${ARROW_SIZE};
  height: ${ARROW_SIZE};
  flex-shrink: 0;
  transform: rotate(${(props) => (props.$back ? "180deg" : "-45deg")});
  transition: transform 0.2s ease-out;

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

export const ButtonLink = styled.a`
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: ${GAP};
  padding: 0.3rem 0;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-decoration: none;
  color: ${(props) => props.theme.text};
  cursor: inherit; // en desktop se ve el cursor custom
  text-shadow: ${(props) => props.theme.shadow_light2};

  // el subrayado incluye la flecha
  &::before {
    content: "";
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 2px;
    background: currentColor;
    transform: scaleX(0);
    transform-origin: bottom right;
    transition: ${(props) => props.theme.transition};
  }

  &:hover::before,
  &:focus-visible::before {
    transform: scaleX(1);
    transform-origin: bottom left;
  }

  &:hover ${ArrowIcon}, &:focus-visible ${ArrowIcon} {
    transform: ${(props) => (props.$back ? "rotate(180deg) translateX(3px)" : "rotate(-90deg)")};
  }

  &:focus-visible {
    outline: 2px solid ${(props) => props.theme.text};
    outline-offset: 4px;
  }

  @media (prefers-reduced-motion: reduce) {
    &::before {
      transition: none;
    }
  }
`;
