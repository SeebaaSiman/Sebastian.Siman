import nephara from "@/assets/projects/nephara.webp";

export default {
  id: 9,
  slug: "the-voice-of-nephara",
  title: "The Voice of Nephara",
  img: [nephara],
  stack: ["React", "useReducer"],
  hooks: [],
  links: { demo: "", repo: "" },
  status: "wip", // en desarrollo: no muestra botón Demo
  texts: {
    es: {
      tagline: "Sobreviví a la deriva en el espacio a bordo del Nephara.",
      description:
        "Videojuego para el navegador, en desarrollo. Transcurre en el Nephara, una nave espacial a la deriva: hay que administrar los recursos y la tripulación, tomar decisiones y planear las batallas para sobrevivir el mayor tiempo posible. El estado del juego se maneja con useReducer.",
    },
    en: {
      tagline: "Survive adrift in space aboard the Nephara.",
      description:
        "A browser video game, in progress. It takes place on the Nephara, a spaceship adrift in space: you manage resources and crew, make decisions and plan battles to survive as long as possible. Game state is handled with useReducer.",
    },
  },
};
