import expensesimg from "@/assets/projects/expenses.webp";

export default {
  id: 7,
  slug: "expenses-calculator",
  title: "Expenses Calculator",
  img: [expensesimg],
  stack: [
    "React",
    "Redux Toolkit",
    "React Router",
    "styled-components",
    "Bootstrap",
    "animate.css",
    "SweetAlert2",
  ],
  hooks: ["useCostPerson", "useForm"],
  links: { demo: "https://expenses-app-alpha-hazel.vercel.app/", repo: "" },
  status: "live",
  texts: {
    es: {
      tagline: "Dividí los gastos de un grupo y mirá cuánto le toca poner a cada uno.",
      description:
        "Para dividir los gastos de una cena, un viaje o una salida: armás el evento con la lista de participantes, cargás quién pagó qué y la app calcula cuánto le corresponde poner a cada uno. El estado se maneja con Redux Toolkit y se guarda en el localStorage del navegador.",
      features: [
        "Eventos con su lista de participantes",
        "Alta, edición y borrado de gastos",
        "Cálculo automático de cuánto debe poner cada persona",
        "Confirmaciones con SweetAlert2",
        "Textos en español e inglés",
      ],
    },
    en: {
      tagline: "Split group expenses and see how much each person should chip in.",
      description:
        "To split the costs of a dinner, a trip or a night out: create the event with its participants, add who paid for what and the app works out how much each person should put in. State is handled with Redux Toolkit and saved in the browser's localStorage.",
      features: [
        "Events with their list of participants",
        "Add, edit and delete expenses",
        "Automatic split of what each person owes",
        "Confirmations with SweetAlert2",
        "Spanish and English",
      ],
    },
  },
};
