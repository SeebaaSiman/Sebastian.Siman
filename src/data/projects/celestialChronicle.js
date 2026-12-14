import CelestialChronicle from "@/assets/projects/celestial-chronicle.webp";
import CelestialChronicle2 from "@/assets/projects/celestial-chronicle2.webp";
import CelestialChronicle3 from "@/assets/projects/celestial-chronicle3.webp";
import CelestialChronicle4 from "@/assets/projects/celestial-chronicle4.webp";
import CelestialChronicle5 from "@/assets/projects/celestial-chronicle5.webp";

export default {
  id: 5,
  slug: "celestial-chronicle",
  title: "Celestial Chronicle",
  img: [
    CelestialChronicle,
    CelestialChronicle2,
    CelestialChronicle3,
    CelestialChronicle4,
    CelestialChronicle5,
  ],
  stack: ["React", "React Router", "styled-components", "Intersection Observer"],
  hooks: ["useCardPlanet", "useCountDownTimer", "useFetch", "useLocalStorage"],
  links: { demo: "https://celestial-chronicle.vercel.app/", repo: "" },
  status: "live",
  texts: {
    es: {
      tagline: "Calculá tu edad en cada planeta del sistema solar.",
      description:
        "¿Cuántos años tendrías en Marte? ¿Y en Júpiter? Ingresás tu fecha de nacimiento y la página calcula tu edad en cada planeta (y en la Luna), según lo que tarda cada uno en dar la vuelta al Sol. Cada planeta tiene su ficha con datos curiosos e imágenes, que aparecen con animaciones al hacer scroll.",
      features: [
        "Tu edad en cada planeta y en la Luna",
        "Ficha de cada planeta: tiempo de órbita, tamaño y curiosidades",
        "Animaciones al hacer scroll con Intersection Observer",
        "Textos en español e inglés",
      ],
    },
    en: {
      tagline: "Find out your age on every planet of the solar system.",
      description:
        "How old would you be on Mars? Or on Jupiter? Enter your date of birth and the page calculates your age on each planet (and on the Moon), based on how long each one takes to orbit the Sun. Every planet has a profile with fun facts and images that appear with animations as you scroll.",
      features: [
        "Your age on every planet and on the Moon",
        "A profile for each planet: orbit time, size and fun facts",
        "Scroll animations with Intersection Observer",
        "Spanish and English",
      ],
    },
  },
};
