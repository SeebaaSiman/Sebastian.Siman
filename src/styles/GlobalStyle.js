import { createGlobalStyle } from "styled-components";
import { BASE_URL } from "@/services/routes/paths";

// mismas URLs que el preload de index.html
const FONTS = `${BASE_URL}fonts/`;
const BebasNeue = `${FONTS}BebasNeue-Regular.woff2`;
const Boska = `${FONTS}Boska-Medium.woff2`;
const Zodiak = `${FONTS}Zodiak-Regular.woff2`;

const GlobalStyle = createGlobalStyle`
@font-face {
  font-family: "Bebas Neue";
 src: url(${BebasNeue}) format("woff2");
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: "Boska";
   src: url(${Boska}) format("woff2");
  font-weight: 400;
  font-style: normal;
      font-display: swap;
}
@font-face {
  font-family: "Zodiak";
 src: url(${Zodiak}) format("woff2");
  font-weight: 400;
  font-style: normal;
      font-display: swap;
}

 /* cambio de tema: el wipe lo hace JS, así que root no hace fundido */
::view-transition-old(root),
::view-transition-new(root) {
  animation: none;
  mix-blend-mode: normal;
}

/* mientras la imagen viaja, el hero real espera oculto */
html.flying img[data-vt-hero] {
  opacity: 0;
}

  *, *::before, *::after {
     margin: 0;
    padding: 0;
    box-sizing: border-box;
    scroll-behavior: smooth;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  html, body {
 position: relative;
   }
   ::-webkit-scrollbar {
  width: 0;
  display: none;
}
button, a, li {
  font-family: "Bebas Neue", sans-serif;
}

/* que no se marquen al hacer click o arrastrar */
button, a, img, svg {
  user-select: none;
  -webkit-user-drag: none;
}

:focus-visible {
  outline: 2px solid currentColor;
  outline-offset: 3px;
}

/* 0.01ms y no 0 para que siga disparando transitionend */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    animation-delay: 0s !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
    scroll-behavior: auto !important;
  }
}

`;

export default GlobalStyle;
