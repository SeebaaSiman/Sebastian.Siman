import f1img from "@/assets/projects/f1.webp";
import f1img2 from "@/assets/projects/f12.webp";
import f1img3 from "@/assets/projects/f13.webp";
import f1img4 from "@/assets/projects/f14.webp";

export default {
  id: 6,
  slug: "f1-fan",
  title: "F1 Fan",
  img: [f1img, f1img2, f1img3, f1img4],
  stack: ["React", "React Router", "styled-components", "axios", "react-twitter-embed", "Ergast API"],
  hooks: ["useCalendar", "useCountdown", "useDeviceType"],
  links: { demo: "https://f1-fan.vercel.app/", repo: "" },
  status: "live",
  lighthouseSkip:
    "La Ergast API ya no existe y el calendario sale vacío (reemplazo: api.jolpi.ca/ergast/f1).",
  texts: {
    es: {
      tagline: "El calendario de la Fórmula 1, con cuenta regresiva a la próxima carrera.",
      description:
        "Para seguir la temporada de Fórmula 1: el calendario con cuenta regresiva a la próxima carrera, las carreras ya corridas, la temporada actual y las noticias desde la cuenta oficial de la F1 en X. Los datos de las carreras se piden con axios a una API pública de F1.",
      features: [
        "Calendario con las próximas carreras y las ya corridas",
        "Cuenta regresiva a la próxima carrera",
        "Datos de la temporada actual",
        "Noticias desde la cuenta oficial de la F1 en X",
      ],
    },
    en: {
      tagline: "The Formula 1 calendar, with a countdown to the next race.",
      description:
        "To follow the Formula 1 season: the calendar with a countdown to the next race, the races already run, the current season and the news from the official F1 account on X. Race data is fetched with axios from a public F1 API.",
      features: [
        "Calendar with upcoming and past races",
        "Countdown to the next race",
        "Current season data",
        "News from the official F1 account on X",
      ],
    },
  },
};
