import cover from "@/assets/projects/costopyme.webp";
import dashboard from "@/assets/projects/costopyme2.webp";
import calculator from "@/assets/projects/costopyme3.webp";
import scenarios from "@/assets/projects/costopyme4.webp";
import discounts from "@/assets/projects/costopyme5.webp";
import sharedCosts from "@/assets/projects/costopyme6.webp";
import charts from "@/assets/projects/costopyme7.webp";
import catalog from "@/assets/projects/costopyme8.webp";

export default {
  id: 10,
  slug: "costopyme",
  title: "CostoPyme",
  year: 2026,
  img: [cover, dashboard, calculator, scenarios, discounts, sharedCosts, charts, catalog],
  stack: [
    "React 19",
    "React Router",
    "styled-components",
    "Supabase",
    "PostgreSQL",
    "Recharts",
    "Motion",
    "dnd-kit",
    "jsPDF",
    "ExcelJS",
  ],
  hooks: ["useDatos", "useDashboard", "useAlertas", "useConfirm", "useToast", "useForm"],
  links: { demo: "https://costopyme.vercel.app/?demo=1", repo: "" },
  status: "live",
  texts: {
    es: {
      role: "Desarrollo completo · Equipo de Innova Lab",
      tagline: "Costos, precios y márgenes para emprendedores y pymes.",
      description:
        "Aplicación web para que un emprendimiento calcule el costo real de cada producto o servicio y defina su precio: costo unitario, precio sugerido, punto de equilibrio y margen, todo recalculado en vivo. Incluye escenarios, descuentos, costos compartidos entre productos, historial, alertas y un panel con gráficos. Cada empresa tiene sus usuarios con roles, y sus datos viven en Supabase protegidos con Row Level Security. Se puede probar sin registrarse con una demo de una cervecería ficticia. La hicimos en equipo en Innova Lab (Ministerio de Educación de la Ciudad de Buenos Aires): yo desarrollé toda la aplicación, el front-end y la base de datos, y mis dos compañeras aportaron el testing, el diseño y las ideas.",
      features: [
        "Calculadora de costos fijos, variables e indirectos, con precio sugerido y punto de equilibrio",
        "Escenarios pesimista, base y optimista con tabla comparativa",
        "Descuentos y promociones con simulación del margen resultante",
        "Reparto de costos compartidos entre productos con distintos criterios",
        "Panel con gráficos de evolución y cuadros que se reordenan arrastrando",
        "Alertas en tiempo real cuando un margen baja del mínimo",
        "Exportación a PDF y Excel generada en el navegador",
        "Registro con email o Google, usuarios con roles e invitaciones",
        "Demo sin registro, tema claro y oscuro, español e inglés",
      ],
      decisions: [
        {
          title: "Una sola puerta a los datos",
          why: "Los componentes importan las funciones de api/index.js, que al cargar elige entre Supabase y la demo en memoria. Las dos implementaciones exportan lo mismo, así que la demo no necesita código aparte en las pantallas.",
        },
        {
          title: "Seguridad en la base",
          why: "La interfaz oculta lo que cada rol no puede hacer, pero lo que lo impide de verdad son las políticas de Row Level Security de PostgreSQL: cada empresa solo puede leer y modificar sus propios datos.",
        },
        {
          title: "Cálculos como funciones puras",
          why: "Todo el motor de cálculo (costos, escenarios, descuentos, repartos y punto de equilibrio) está en funciones sin estado, separadas de React. Así la calculadora, el panel y los reportes usan exactamente la misma lógica.",
        },
      ],
      imageAlts: [
        "Página de inicio de CostoPyme en el celular",
        "Panel con el resumen de la empresa",
        "Calculadora de un producto con los resultados en vivo",
        "Comparación de escenarios",
        "Simulación de un descuento",
        "Costos compartidos entre productos",
        "Gráficos de evolución y comparación de márgenes",
        "Catálogo de productos y servicios",
      ],
    },
    en: {
      role: "Full development · Innova Lab team",
      tagline: "Costs, prices and margins for small businesses.",
      description:
        "A web app that helps small businesses work out the real cost of each product or service and set its price: unit cost, suggested price, break-even point and margin, all recalculated live. It includes scenarios, discounts, costs shared between products, history, alerts and a dashboard with charts. Each company has its own users with roles, and its data lives in Supabase, protected by Row Level Security. You can try it without signing up through a demo of a fictional brewery. We built it as a team at Innova Lab (Buenos Aires City Ministry of Education): I developed the whole application, front-end and database, and my two teammates contributed testing, design and ideas.",
      features: [
        "Calculator for fixed, variable and indirect costs, with suggested price and break-even point",
        "Pessimistic, base and optimistic scenarios with a comparison table",
        "Discounts and promotions with a simulation of the resulting margin",
        "Shared costs split between products using different criteria",
        "Dashboard with trend charts and cards you can reorder by dragging",
        "Real-time alerts when a margin drops below the minimum",
        "PDF and Excel export generated in the browser",
        "Sign-up with email or Google, users with roles and invitations",
        "Demo without sign-up, light and dark theme, Spanish and English",
      ],
      decisions: [
        {
          title: "A single entry point for data",
          why: "Components import their functions from api/index.js, which picks Supabase or the in-memory demo on load. Both implementations export the same functions, so the screens need no demo-specific code.",
        },
        {
          title: "Security in the database",
          why: "The UI hides what each role can't do, but what actually prevents it are PostgreSQL Row Level Security policies: each company can only read and change its own data.",
        },
        {
          title: "Calculations as pure functions",
          why: "The whole calculation engine (costs, scenarios, discounts, cost splits and break-even) lives in stateless functions, separate from React, so the calculator, the dashboard and the reports share exactly the same logic.",
        },
      ],
      imageAlts: [
        "CostoPyme home page on a phone",
        "Dashboard with the company summary",
        "Product calculator with live results",
        "Scenario comparison",
        "Discount simulation",
        "Costs shared between products",
        "Trend and margin comparison charts",
        "Product and service catalog",
      ],
    },
  },
};
