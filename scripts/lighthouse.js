// Corre Lighthouse (mobile) sobre la demo de cada proyecto y guarda la mediana en src/data/lighthouse.json.
// Los reportes HTML y un summary.md quedan en --out.
//
//   npm run lighthouse
//   npm run lighthouse -- --only heroes-app,f1-fan
//   npm run lighthouse -- --runs 5
//   npm run lighthouse -- --source local|pagespeed     (auto: pagespeed si hay PAGESPEED_API_KEY)
//   npm run lighthouse -- --out carpeta

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { createServer } from "vite";
import * as chromeLauncher from "chrome-launcher";
import lighthouse from "lighthouse";
import { ReportGenerator } from "lighthouse/report/generator/report-generator.js";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const RESULTS_FILE = join(ROOT, "src/data/lighthouse.json");
const CATEGORIES = {
  performance: "performance",
  accessibility: "accessibility",
  bestPractices: "best-practices",
  seo: "seo",
};
const LABELS = {
  performance: "Rendimiento",
  accessibility: "Accesibilidad",
  bestPractices: "Buenas prácticas",
  seo: "SEO",
};
const today = new Date().toISOString().slice(0, 10);

const { values: args } = parseArgs({
  options: {
    only: { type: "string" },
    runs: { type: "string", default: "3" },
    source: { type: "string", default: "auto" },
    out: { type: "string", default: join("lighthouse-reports", today) },
  },
});
const runs = Number(args.runs);
if (!Number.isInteger(runs) || runs < 1)
  throw new Error(`--runs tiene que ser un número entero: "${args.runs}"`);
const apiKey = process.env.PAGESPEED_API_KEY;
const source = args.source === "auto" ? (apiKey ? "pagespeed" : "local") : args.source;
if (!["local", "pagespeed"].includes(source)) throw new Error(`--source: "local", "pagespeed" o "auto"`);
const outDir = resolve(ROOT, args.out);

// con Vite, porque los proyectos importan imágenes y usan el alias "@/"
const loadProjects = async () => {
  const server = await createServer({
    root: ROOT,
    logLevel: "error",
    appType: "custom",
    server: { middlewareMode: true, hmr: false, ws: false },
  });
  try {
    return (await server.ssrLoadModule("/src/data/projects/index.js")).default;
  } finally {
    await server.close();
  }
};

// Edge también sirve (es Chromium)
const findBrowser = () => {
  if (process.env.CHROME_PATH) return process.env.CHROME_PATH;
  try {
    const [chrome] = chromeLauncher.Launcher.getInstallations();
    if (chrome) return chrome;
  } catch {
    // no hay Chrome
  }
  const edge = [
    "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
    "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
    "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
    "/usr/bin/microsoft-edge",
  ].find(existsSync);
  if (edge) return edge;
  throw new Error(
    "No encontré Chrome ni Edge. Instalá uno, indicá la ruta en CHROME_PATH o usá --source pagespeed.",
  );
};

// navegador nuevo en cada corrida para que no haya caché
const runLocal = async (url, chromePath) => {
  const chromeFlags = ["--headless=new", "--no-first-run"];
  if (process.env.CI) chromeFlags.push("--no-sandbox");
  const chrome = await chromeLauncher.launch({ chromePath, chromeFlags });
  try {
    const result = await lighthouse(url, {
      port: chrome.port,
      output: "html",
      logLevel: "error",
      onlyCategories: Object.values(CATEGORIES),
    });
    if (!result) throw new Error("Lighthouse no devolvió resultado");
    return { lhr: result.lhr, html: result.report };
  } finally {
    try {
      await chrome.kill();
    } catch {
      // en Windows a veces falla al borrar el perfil temporal, no afecta el resultado
    }
  }
};

const runPageSpeed = async (url) => {
  const api = new URL("https://www.googleapis.com/pagespeedonline/v5/runPagespeed");
  api.searchParams.set("url", url);
  api.searchParams.set("strategy", "mobile");
  for (const id of ["PERFORMANCE", "ACCESSIBILITY", "BEST_PRACTICES", "SEO"])
    api.searchParams.append("category", id);
  if (apiKey) api.searchParams.set("key", apiKey);

  const response = await fetch(api, { signal: AbortSignal.timeout(180_000) });
  if (!response.ok) {
    const { error } = await response.json().catch(() => ({}));
    const hint =
      response.status === 429 && !apiKey
        ? " (sin PAGESPEED_API_KEY casi no hay cuota: creá una clave gratis)"
        : "";
    throw new Error(
      `PageSpeed respondió ${response.status}: ${error?.message ?? response.statusText}${hint}`,
    );
  }
  const { lighthouseResult: lhr } = await response.json();
  return { lhr, html: ReportGenerator.generateReportHtml(lhr) };
};

const scoresOf = (lhr) => {
  if (lhr.runtimeError) throw new Error(`${lhr.runtimeError.code}: ${lhr.runtimeError.message}`);
  const scores = {};
  for (const [key, id] of Object.entries(CATEGORIES)) {
    const score = lhr.categories[id]?.score;
    if (typeof score !== "number") throw new Error(`sin puntaje de ${LABELS[key]}`);
    scores[key] = Math.round(score * 100);
  }
  return scores;
};

const median = (numbers) => {
  const sorted = [...numbers].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[middle] : Math.round((sorted[middle - 1] + sorted[middle]) / 2);
};

const sameUrl = (a, b) => a.replace(/\/+$/, "") === b.replace(/\/+$/, "");

const projects = await loadProjects();
const only = args.only?.split(",").map((s) => s.trim());
if (only) {
  const unknown = only.filter((slug) => !projects.some((p) => p.slug === slug));
  if (unknown.length) throw new Error(`No hay proyectos con slug: ${unknown.join(", ")}`);
}

const previous = existsSync(RESULTS_FILE) ? JSON.parse(readFileSync(RESULTS_FILE, "utf8")) : { projects: {} };
const results = { ...previous.projects };
const chromePath = source === "local" ? findBrowser() : null;
mkdirSync(outDir, { recursive: true });

const measured = [];
const skipped = [];
const warnings = [];
const sourceName = source === "local" ? "lighthouse-local" : "pagespeed";
let lighthouseVersion;

console.log(
  `Lighthouse · ${source === "local" ? `local (${chromePath})` : "PageSpeed Insights"} · ` +
    `celular · ${runs} corrida(s) por demo\n`,
);

for (const project of projects) {
  if (only && !only.includes(project.slug)) continue;
  const demo = project.links?.demo;
  const reason = project.lighthouseSkip ?? (demo ? null : "no tiene demo");
  if (reason) {
    skipped.push({ project, reason });
    delete results[project.slug];
    console.log(`– ${project.title}: se saltea (${reason})`);
    continue;
  }

  const runScores = [];
  const errors = [];
  let consoleErrors = 0;
  let finalUrl = demo;
  for (let i = 1; i <= runs; i++) {
    process.stdout.write(`  ${project.title} · corrida ${i}/${runs}… `);
    try {
      const { lhr, html } = source === "local" ? await runLocal(demo, chromePath) : await runPageSpeed(demo);
      writeFileSync(join(outDir, `${project.slug}-${i}.html`), html);
      finalUrl = lhr.finalDisplayedUrl ?? finalUrl;
      // errores en consola suelen indicar una demo rota aunque cargue
      if (lhr.audits["errors-in-console"]?.score === 0) {
        consoleErrors = Math.max(consoleErrors, lhr.audits["errors-in-console"].details?.items?.length ?? 1);
      }
      const scores = scoresOf(lhr);
      runScores.push(scores);
      lighthouseVersion = lhr.lighthouseVersion;
      console.log(Object.values(scores).join(" / "));
    } catch (error) {
      errors.push(error.message);
      console.log(`falló: ${error.message}`);
    }
  }

  if (!runScores.length) {
    warnings.push(
      `**${project.title}:** fallaron todas las corridas (${errors[0]}). Se mantuvo el valor anterior.`,
    );
    continue;
  }
  const scores = Object.fromEntries(
    Object.keys(CATEGORIES).map((key) => [key, median(runScores.map((run) => run[key]))]),
  );
  measured.push({ project, scores, before: previous.projects?.[project.slug] });
  // fecha y fuente por proyecto, porque con --only se mezclan mediciones
  results[project.slug] = {
    ...scores,
    date: today,
    source: sourceName,
    lighthouseVersion,
    runs: runScores.length,
  };

  if (errors.length)
    warnings.push(`**${project.title}:** ${errors.length} de ${runs} corridas fallaron (${errors[0]}).`);
  if (consoleErrors) {
    warnings.push(
      `**${project.title}:** la demo tiene ${consoleErrors} error(es) en la consola. Revisá que funcione antes de publicar.`,
    );
  }
  if (!sameUrl(finalUrl, demo)) warnings.push(`**${project.title}:** la demo redirige a ${finalUrl}.`);
}

// mismo orden que los proyectos para que el diff sea chico
const ordered = Object.fromEntries(
  projects.filter((p) => results[p.slug]).map((p) => [p.slug, results[p.slug]]),
);
writeFileSync(RESULTS_FILE, JSON.stringify({ formFactor: "mobile", projects: ordered }, null, 2) + "\n");

// el workflow lo usa como descripción del PR
const cell = (now, before) =>
  before !== undefined && before !== now ? `${now} (antes ${before})` : `${now}`;
const lines = [
  `## Lighthouse · ${today}`,
  "",
  `${source === "local" ? "Lighthouse local" : "PageSpeed Insights"}` +
    `${lighthouseVersion ? ` (Lighthouse ${lighthouseVersion})` : ""} · versión celular · ` +
    `mediana de ${runs} corrida(s) por demo.`,
  "",
];
if (measured.length) {
  lines.push(`| Proyecto | ${Object.values(LABELS).join(" | ")} |`, `|---|${"---|".repeat(4)}`);
  for (const { project, scores, before } of measured) {
    const cells = Object.keys(CATEGORIES).map((key) => cell(scores[key], before?.[key]));
    lines.push(`| ${project.title} | ${cells.join(" | ")} |`);
  }
  lines.push("");
}
if (warnings.length) lines.push("### Para revisar", "", ...warnings.map((w) => `- ${w}`), "");
if (skipped.length) {
  lines.push(
    "### Sin medir",
    "",
    ...skipped.map(({ project, reason }) => `- **${project.title}:** ${reason}`),
    "",
  );
}
lines.push(`Reportes HTML de cada corrida: \`${relative(ROOT, outDir) || "."}\`.`);
const summary = lines.join("\n") + "\n";
writeFileSync(join(outDir, "summary.md"), summary);

console.log(`\n${summary}`);
console.log(`Guardado en ${relative(ROOT, RESULTS_FILE)}`);

if (!measured.length && !skipped.length) process.exit(1);
