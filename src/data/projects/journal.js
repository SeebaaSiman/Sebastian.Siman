import journal from "@/assets/projects/journal.webp";
import journal2 from "@/assets/projects/journal2.webp";
import journal3 from "@/assets/projects/journal3.webp";

export default {
  id: 8,
  slug: "journal-app",
  title: "Journal App",
  img: [journal, journal2, journal3],
  stack: [
    "React",
    "Redux Toolkit",
    "React Router",
    "Firebase",
    "Cloudinary",
    "styled-components",
    "SweetAlert2",
  ],
  hooks: ["useCheckAuth", "useDraggable", "useForm", "useNoteView", "useThemeMode"],
  links: { demo: "https://journal-app-eight-pi.vercel.app/", repo: "" },
  status: "live",
  lighthouseSkip:
    "La demo redirige a /auth/login y esa URL da 404 en Vercel (falta la regla de SPA en vercel.json).",
  texts: {
    es: {
      tagline: "Tu diario personal en la nube, con login y modo oscuro.",
      description:
        "Diario personal en la nube: cada persona entra con su email o con Google, y sus notas se guardan en Firebase y se sincronizan al instante. La sesión y las notas se manejan con Redux Toolkit.",
      features: [
        "Registro e inicio de sesión con email o con Google (Firebase Auth)",
        "Crear, editar y borrar notas",
        "Notas guardadas en Firestore",
        "Imágenes en las notas, subidas a Cloudinary",
        "Modo claro y oscuro",
      ],
    },
    en: {
      tagline: "Your personal journal in the cloud, with login and dark mode.",
      description:
        "A personal journal in the cloud: each person signs in with email or Google, and their notes are saved in Firebase and synced instantly. The session and the notes are handled with Redux Toolkit.",
      features: [
        "Sign up and log in with email or Google (Firebase Auth)",
        "Create, edit and delete notes",
        "Notes stored in Firestore",
        "Images in notes, uploaded to Cloudinary",
        "Light and dark mode",
      ],
    },
  },
};
