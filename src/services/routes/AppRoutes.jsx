import { lazy, Suspense, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router";
import Loader from "@/components/Loader";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { DocumentTitle } from "@/components/DocumentTitle";
// Home no es lazy: todas las rutas se dibujan adentro, separarlo solo sumaba una descarga.
import Home from "@/views/Home";
import { BASE_URL } from "./paths";

const loadAbout = () => import("@/views/About");
const loadCertificates = () => import("@/views/Certificates");
const loadCV = () => import("@/views/CV");
const loadListProjects = () => import("@/views/ListProjects");
const loadProjectDetail = () => import("@/components/projects/ProjectDetailWrapper");

const About = lazy(loadAbout);
const Certificates = lazy(loadCertificates);
const CV = lazy(loadCV);
const ListProjects = lazy(loadListProjects);
const ProjectModalWrapper = lazy(loadProjectDetail);
const NotFound = lazy(() => import("@/views/NotFound"));

// Precarga el código de las secciones cuando el navegador está libre (salvo con ahorro de datos).
const usePrefetchSections = () => {
  useEffect(() => {
    if (navigator.connection?.saveData) return;
    const prefetch = () =>
      [loadAbout, loadListProjects, loadProjectDetail, loadCertificates, loadCV].forEach((load) =>
        load().catch(() => {}),
      );
    if ("requestIdleCallback" in window) {
      const id = requestIdleCallback(prefetch, { timeout: 4000 });
      return () => cancelIdleCallback(id);
    }
    const id = setTimeout(prefetch, 2000); // Safari no tiene requestIdleCallback
    return () => clearTimeout(id);
  }, []);
};

export default function AppRoutes() {
  usePrefetchSections();
  return (
    <Router>
      <DocumentTitle />
      <ErrorBoundary>
        <Suspense fallback={<Loader />}>
          <Routes>
            <Route path={BASE_URL} element={<Home />}>
              <Route path="about" element={<About />} />
              <Route path="certificates" element={<Certificates />} />
              <Route path="cv" element={<CV />} />
              <Route path="projects" element={<ListProjects />}>
                <Route path=":projectName" element={<ProjectModalWrapper />} />
              </Route>
            </Route>
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </ErrorBoundary>
    </Router>
  );
}
