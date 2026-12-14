// Imágenes en WebP de 1288 × 947.
import frontend from "@/assets/certificates/frontend-js.webp";
import react from "@/assets/certificates/react-js.webp";
import ai from "@/assets/certificates/ia.webp";
import node from "@/assets/certificates/node-js.webp";
import testing from "@/assets/certificates/testing-qa.webp";
import automation from "@/assets/certificates/automation-qa.webp";

export const CERTIFICATE_IMAGE_SIZE = { width: 1288, height: 947 };

const ISSUER = "Talento Tech · Ministerio de Educación de la Ciudad de Buenos Aires";

// date: 'AAAA-MM' · repo: proyecto final del curso (opcional)
export default [
  {
    id: "frontend",
    texts: {
      es: {
        title: "Front-End JS",
        description:
          "Desarrollo de interfaces web con HTML, CSS y JavaScript: manipulación del DOM, consumo de APIs REST y operaciones CRUD. Proyecto final: E-Smarthy, un eCommerce en JS vanilla.",
        skills: ["HTML", "CSS", "JavaScript", "DOM", "APIs REST", "CRUD", "Git"],
      },
      en: {
        title: "Front-End JS",
        description:
          "Building web interfaces with HTML, CSS and JavaScript: DOM manipulation, consuming REST APIs and CRUD operations. Final project: E-Smarthy, a vanilla JS eCommerce.",
        skills: ["HTML", "CSS", "JavaScript", "DOM", "REST APIs", "CRUD", "Git"],
      },
    },
    issuer: ISSUER,
    date: "2024-12",
    hours: 80,
    image: frontend,
    repo: "https://github.com/SeebaaSiman/e-smarthy",
  },
  {
    id: "react",
    texts: {
      es: {
        title: "React JS",
        description:
          "Desarrollo de aplicaciones en React con hooks, ruteo con React Router, estado global con Context API, autenticación de usuarios y estilos responsive.",
        skills: [
          "React",
          "Hooks",
          "React Router",
          "Context API",
          "CRUD",
          "Autenticación",
          "Diseño responsive",
          "Git",
        ],
      },
      en: {
        title: "React JS",
        description:
          "Building React applications with hooks, routing with React Router, global state with Context API, user authentication and responsive styling.",
        skills: [
          "React",
          "Hooks",
          "React Router",
          "Context API",
          "CRUD",
          "Authentication",
          "Responsive design",
          "Git",
        ],
      },
    },
    issuer: ISSUER,
    date: "2025-07",
    hours: 80,
    image: react,
    repo: "https://github.com/SeebaaSiman/react-burger",
  },
  {
    id: "ai",
    texts: {
      es: {
        title: "Introducción a la IA",
        description:
          "Conceptos básicos de inteligencia artificial, tipos de IA, herramientas actuales y sus aplicaciones prácticas y éticas.",
        skills: [
          "Fundamentos de IA",
          "Tipos de IA",
          "Herramientas de IA",
          "Aplicaciones prácticas",
          "Ética en IA",
        ],
      },
      en: {
        title: "Introduction to AI",
        description:
          "Basic concepts of artificial intelligence, types of AI, current tools and their practical and ethical applications.",
        skills: ["AI fundamentals", "Types of AI", "AI tools", "Practical applications", "AI ethics"],
      },
    },
    issuer: ISSUER,
    date: "2025-07",
    hours: 80,
    image: ai,
  },
  {
    id: "node",
    texts: {
      es: {
        title: "Back-End / Node JS",
        description:
          "Desarrollo de APIs REST con Node.js y Express: ruteo, middlewares, arquitectura MVC, CORS, base de datos en Firebase/Firestore y autenticación con JWT. Proyecto final: la API REST de una tienda online.",
        skills: ["Node.js", "Express", "APIs REST", "Middlewares", "MVC", "Firebase", "JWT", "Postman"],
      },
      en: {
        title: "Back-End / Node JS",
        description:
          "Building REST APIs with Node.js and Express: routing, middlewares, MVC architecture, CORS, Firebase/Firestore database and JWT authentication. Final project: the REST API of an online store.",
        skills: ["Node.js", "Express", "REST APIs", "Middlewares", "MVC", "Firebase", "JWT", "Postman"],
      },
    },
    issuer: ISSUER,
    date: "2025-12",
    hours: 80,
    image: node,
    repo: "https://github.com/SeebaaSiman/S-S",
  },
  {
    id: "testing",
    texts: {
      es: {
        title: "Testing QA",
        description:
          "Ciclo de vida del testing de software: planes y casos de prueba, reporte y gestión de defectos, pruebas de APIs y trabajo ágil con Scrum. Proyecto final: análisis QA de una plataforma real con un sprint simulado en Jira.",
        skills: [
          "Testing manual",
          "Casos de prueba",
          "Reporte de bugs",
          "Jira",
          "Zephyr",
          "Postman",
          "Scrum",
        ],
      },
      en: {
        title: "Testing QA",
        description:
          "The software testing life cycle: test plans and test cases, defect reporting and management, API testing and agile work with Scrum. Final project: QA analysis of a real platform with a sprint simulated in Jira.",
        skills: ["Manual testing", "Test cases", "Bug reporting", "Jira", "Zephyr", "Postman", "Scrum"],
      },
    },
    issuer: ISSUER,
    date: "2026-07",
    hours: 80,
    image: testing,
  },
  {
    id: "automation",
    texts: {
      es: {
        title: "Automatización QA",
        description:
          "Automatización de pruebas con Python: Pytest, Selenium WebDriver con Page Object Model, pruebas basadas en datos, testing de APIs con Requests, BDD con Behave y CI con GitHub Actions. Proyecto final: un framework de testing UI + API con reportes.",
        skills: ["Python", "Pytest", "Selenium", "Page Object Model", "Requests", "Behave", "GitHub Actions"],
      },
      en: {
        title: "QA Automation",
        description:
          "Test automation with Python: Pytest, Selenium WebDriver with Page Object Model, data-driven tests, API testing with Requests, BDD with Behave and CI with GitHub Actions. Final project: a UI + API testing framework with reports.",
        skills: ["Python", "Pytest", "Selenium", "Page Object Model", "Requests", "Behave", "GitHub Actions"],
      },
    },
    issuer: ISSUER,
    date: "2026-12",
    hours: 80,
    image: automation,
    repo: "https://github.com/SeebaaSiman/automationQA-testing-sebastian-siman",
  },
];
