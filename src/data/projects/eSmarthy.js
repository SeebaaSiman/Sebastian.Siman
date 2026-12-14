import esmarthy from "@/assets/projects/e-smarthy6.webp";
import esmarthy2 from "@/assets/projects/e-smarthy5.webp";
import esmarthy3 from "@/assets/projects/e-smarthy4.webp";
import esmarthy4 from "@/assets/projects/e-smarthy3.webp";
import esmarthy5 from "@/assets/projects/e-smarthy2.webp";
import esmarthy6 from "@/assets/projects/e-smarthy.webp";

export default {
  id: 2,
  slug: "e-smarthy",
  title: "E-Smarthy",
  img: [esmarthy, esmarthy2, esmarthy3, esmarthy4, esmarthy5, esmarthy6],
  stack: ["JavaScript", "HTML", "CSS"],
  hooks: [],
  links: { demo: "https://e-smarthy.netlify.app/", repo: "https://github.com/SeebaaSiman/e-smarthy" },
  status: "live",
  lighthouseSkip:
    "La portada falla en la primera visita: products.js lee localStorage antes de que llegue la API.",
  texts: {
    es: {
      role: "Proyecto final · Talento Tech",
      tagline: "Tienda online en JavaScript puro, sin frameworks.",
      description:
        "Proyecto final del curso Front-End JS de Talento Tech (Ministerio de Educación de la Ciudad de Buenos Aires). Es una tienda de una sola página hecha sin frameworks: un router propio, basado en el hash de la URL, carga cada vista. Los productos vienen de la API de DummyJSON y se guardan en localStorage por 24 horas para no repetir la petición.",
      features: [
        "Catálogo de productos con página de detalle",
        "Carrito de compras",
        "Inicio de sesión",
        "Router propio con el hash de la URL (#/…)",
        "Productos guardados en caché por 24 horas",
        "Avisos (toasts) y páginas de envíos, garantía y preguntas frecuentes",
      ],
    },
    en: {
      role: "Final project · Talento Tech",
      tagline: "An online store in plain JavaScript, no frameworks.",
      description:
        "Final project for the Talento Tech Front-End JS course (Buenos Aires City Ministry of Education). It's a single-page store built without frameworks: a custom router based on the URL hash loads each view. Products come from the DummyJSON API and are cached in localStorage for 24 hours to avoid repeating the request.",
      features: [
        "Product catalog with a detail page",
        "Shopping cart",
        "Login",
        "Custom router based on the URL hash (#/…)",
        "Products cached for 24 hours",
        "Toast notifications and shipping, warranty and FAQ pages",
      ],
    },
  },
};
