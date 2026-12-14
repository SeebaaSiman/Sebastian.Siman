import HeroesApp from "@/assets/projects/HeroesApp.webp";
import HeroesApp2 from "@/assets/projects/HeroesApp2.webp";
import HeroesApp3 from "@/assets/projects/HeroesApp3.webp";
import HeroesApp4 from "@/assets/projects/HeroesApp4.webp";
import HeroesApp5 from "@/assets/projects/HeroesApp5.webp";

export default {
  id: 4,
  slug: "heroes-app",
  title: "Heroes App",
  img: [HeroesApp, HeroesApp2, HeroesApp3, HeroesApp4, HeroesApp5],
  stack: [
    "React",
    "React Router",
    "Context API",
    "useReducer",
    "styled-components",
    "query-string",
    "SuperHero API",
  ],
  hooks: [
    "useCardEffect",
    "useForm",
    "useGetHeroPage",
    "useGetPublisher",
    "useBagInventory",
    "useDragDice",
    "useWindowResize",
  ],
  links: { demo: "https://heroes-app-beige.vercel.app", repo: "" },
  status: "live",
  texts: {
    es: {
      tagline: "Buscá superhéroes y jugá a las cartas con tus favoritos.",
      description:
        "Aplicación de superhéroes hecha para practicar rutas y estado global en React. Busca y filtra los héroes de la SuperHero API, muestra la ficha de cada uno y tiene un juego de cartas con tus favoritos. Las rutas privadas se protegen con un login, y el usuario se maneja con Context API y useReducer. Fue uno de mis primeros proyectos con React.",
      features: [
        "Búsqueda y filtros de superhéroes",
        "Ficha de detalle de cada héroe",
        "Juego de cartas con tus héroes favoritos",
        "Rutas públicas y privadas con login",
      ],
    },
    en: {
      tagline: "Search superheroes and play cards with your favorites.",
      description:
        "A superhero app built to practice routing and global state in React. It searches and filters heroes from the SuperHero API, shows each one's profile and has a card game with your favorites. Private routes are protected by a login, and the user is handled with Context API and useReducer. It was one of my first React projects.",
      features: [
        "Superhero search and filters",
        "Detail page for each hero",
        "Card game with your favorite heroes",
        "Public and private routes with login",
      ],
    },
  },
};
