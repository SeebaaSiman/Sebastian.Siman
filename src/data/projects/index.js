import costoPyme from "./costoPyme.js";
import screenCaptureX from "./screenCaptureX.js";
import eSmarthy from "./eSmarthy.js";
import chatNonContact from "./chatNonContact.js";
import heroesApp from "./heroesApp.js";
import celestialChronicle from "./celestialChronicle.js";
import f1Fan from "./f1Fan.js";
import expensesCalculator from "./expensesCalculator.js";
import journal from "./journal.js";
import voiceOfNephara from "./voiceOfNephara.js";

// texts: { es, en } con role, tagline, description, features[], decisions[{ title, why }],
// learnings e imageAlts[] (todos opcionales).
// Las métricas las genera `npm run lighthouse`; para una demo rota: lighthouseSkip: "motivo".
export default [
  costoPyme,
  screenCaptureX,
  eSmarthy,
  chatNonContact,
  heroesApp,
  celestialChronicle,
  f1Fan,
  expensesCalculator,
  journal,
  voiceOfNephara,
];
