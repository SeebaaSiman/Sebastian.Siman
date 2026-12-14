import screen from "@/assets/projects/screen.webp";
import screen2 from "@/assets/projects/screen2.webp";
import screen3 from "@/assets/projects/screen3.webp";
import screen4 from "@/assets/projects/screen4.webp";
import screen5 from "@/assets/projects/screen5.webp";

export default {
  id: 1,
  slug: "screen-capture-x",
  title: "Screen Capture X",
  img: [screen, screen2, screen3, screen4, screen5],
  stack: ["React", "styled-components", "MediaDevices API (getDisplayMedia)", "MediaRecorder API", "Blob"],
  hooks: [],
  links: { demo: "https://screen-capture-x.vercel.app/", repo: "" },
  status: "live",
  texts: {
    es: {
      tagline: "Grabá tu pantalla y tu audio desde el navegador, sin instalar nada.",
      description:
        "Grabador de pantalla y de audio hecho con React. Con la API MediaDevices (getDisplayMedia) captura una pestaña, una ventana o la pantalla completa, y con MediaRecorder arma el archivo en el propio navegador: nada se sube a un servidor. Antes de descargarlo se puede ver o escuchar. Es gratis, sin registro ni límites, y tiene una sección que explica cómo funciona la API.",
      features: [
        "Grabación de video, solo de audio o de ambos",
        "Elegís qué capturar: una pestaña, una ventana o la pantalla completa",
        "Vista previa y descarga al terminar, sin subir nada a un servidor",
        "Textos en español e inglés",
      ],
    },
    en: {
      tagline: "Record your screen and audio from the browser, no installs needed.",
      description:
        "A screen and audio recorder built with React. It uses the MediaDevices API (getDisplayMedia) to capture a tab, a window or the whole screen, and MediaRecorder to build the file right in the browser: nothing is uploaded to a server. You can watch or listen to it before downloading. It's free, with no sign-up or limits, and has a section that explains how the API works.",
      features: [
        "Record video, audio only, or both",
        "Choose what to capture: a tab, a window or the whole screen",
        "Preview and download when you stop, nothing uploaded to a server",
        "Spanish and English",
      ],
    },
  },
};
