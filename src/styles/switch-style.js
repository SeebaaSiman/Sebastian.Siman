import styled from "styled-components";
import { themeShowOut, themeShowIn, ScaleUpRight, languageShowIn, languageShowOut } from "./animations";

export const SwitchStyle = styled.div`
  font-family: "Bebas Neue", sans-serif;
  width: 60px;
  height: 30px;
  display: flex;
  flex-direction: column;
  justify-content: start;
  align-items: start;
  position: relative;
  overflow: hidden;
  animation: ${ScaleUpRight} 0.6s ease-in-out;
`;

export const SwitchOption = styled.button`
  position: absolute;
  top: 0;
  left: 0;
  display: flex;
  width: 60px;
  height: 30px;
  justify-content: center;
  align-items: center;
  padding: 0;
  border: none;
  border-radius: 1rem;
  background: none;
  font: inherit;
  cursor: inherit;
  color: ${({ theme }) => theme.text};
  transition:
    transform 0.3s ease-in-out,
    opacity 0.3s ease-in-out;

  svg,
  img {
    height: 100%;
    object-fit: cover;
    border-radius: 1rem;
    transform: translateY(-2px);
  }

  /* el contenedor tiene overflow: hidden, así que el foco se dibuja hacia adentro */
  &:focus-visible {
    outline-offset: -2px;
  }

  &.hidden-theme {
    pointer-events: none;
    animation: ${themeShowOut} 0.5s ease-in-out forwards;
  }

  &.visible-theme {
    pointer-events: auto;
    animation: ${themeShowIn} 0.5s ease-in-out forwards;
  }
  &.hidden-language {
    pointer-events: none;
    animation: ${languageShowOut} 0.5s ease-in-out forwards;
  }

  &.visible-language {
    pointer-events: auto;
    animation: ${languageShowIn} 0.5s ease-in-out forwards;
  }
`;
