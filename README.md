# Sebastián Siman · Portfolio

Mi portfolio como desarrollador web front-end: proyectos, certificaciones y CV, en español e inglés.

**[seebaasiman.github.io/Sebastian.Siman](https://seebaasiman.github.io/Sebastian.Siman/)**

## Stack

React 19, React Router 7, styled-components y Vite. ESLint y Prettier para el código, y GitHub Actions para el deploy y las métricas.

## Algunos detalles

- Cursor personalizado con efecto viscoso, animado con `requestAnimationFrame` sin re-renders.
- Transición de la portada de cada proyecto desde la lista hasta el detalle.
- Tema claro y oscuro con View Transitions, respetando `prefers-reduced-motion`.
- Las métricas de Lighthouse de cada demo las mide un script; un workflow mensual abre un PR si cambian.

## Scripts

```bash
npm install
npm run dev          # servidor local
npm run build        # build de producción en dist/
npm run lint         # ESLint
npm run format       # Prettier
npm run lighthouse   # mide las demos de los proyectos
```

## Deploy

Cada push a `main` corre el workflow [Deploy](.github/workflows/deploy.yml), que revisa el código, compila y publica en GitHub Pages.
