import { useState, useEffect, useRef, useCallback } from "react";

const TOTAL_SECTIONS = 3;
const SNAP_DELAY = 4000; // tras 4 s sin scroll se acomoda en la sección más cercana
const SWIPE_MIN = 40; // px que hay que deslizar el dedo para cambiar de sección

export const useOppositeScroll = () => {
  const containerRef = useRef(null);
  const [sectionHeight, setSectionHeight] = useState(() => window.innerHeight);
  const [scrollY, setScrollY] = useState(0);
  // refs para no volver a registrar los listeners
  const scrollYRef = useRef(0);
  const heightRef = useRef(sectionHeight);

  const scrollTo = useCallback((y) => {
    const max = (TOTAL_SECTIONS - 1) * heightRef.current;
    const next = Math.max(0, Math.min(y, max));
    scrollYRef.current = next;
    setScrollY(next);
  }, []);

  const currentSectionNow = () => Math.round(scrollYRef.current / heightRef.current);
  const goToSection = useCallback((index) => scrollTo(index * heightRef.current), [scrollTo]);
  const handleArrowUp = useCallback(() => goToSection(currentSectionNow() - 1), [goToSection]);
  const handleArrowDown = useCallback(() => goToSection(currentSectionNow() + 1), [goToSection]);

  // Al rotar el celular o cambiar el tamaño de la ventana, se queda en la misma sección
  useEffect(() => {
    const handleResize = () => {
      const section = currentSectionNow();
      heightRef.current = window.innerHeight;
      setSectionHeight(window.innerHeight);
      scrollTo(section * window.innerHeight);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [scrollTo]);

  useEffect(() => {
    const timer = setTimeout(() => goToSection(currentSectionNow()), SNAP_DELAY);
    return () => clearTimeout(timer);
  }, [scrollY, goToSection]);

  // Rueda del mouse y gesto de deslizar en pantallas táctiles
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    let ticking = false;
    let touchStartY = null;

    const handleWheel = (e) => {
      e.preventDefault();
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        scrollTo(scrollYRef.current + e.deltaY);
        ticking = false;
      });
    };
    const handleTouchStart = (e) => {
      touchStartY = e.touches[0].clientY;
    };
    const handleTouchEnd = (e) => {
      if (touchStartY === null) return;
      const delta = touchStartY - e.changedTouches[0].clientY;
      touchStartY = null;
      if (delta > SWIPE_MIN) handleArrowDown();
      else if (delta < -SWIPE_MIN) handleArrowUp();
    };

    container.addEventListener("wheel", handleWheel, { passive: false });
    container.addEventListener("touchstart", handleTouchStart, { passive: true });
    container.addEventListener("touchend", handleTouchEnd, { passive: true });
    return () => {
      container.removeEventListener("wheel", handleWheel);
      container.removeEventListener("touchstart", handleTouchStart);
      container.removeEventListener("touchend", handleTouchEnd);
    };
  }, [scrollTo, handleArrowUp, handleArrowDown]);

  // Teclado: flechas, Re Pág / Av Pág, Inicio y Fin
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "ArrowDown" || e.key === "PageDown") handleArrowDown();
      else if (e.key === "ArrowUp" || e.key === "PageUp") handleArrowUp();
      else if (e.key === "Home") goToSection(0);
      else if (e.key === "End") goToSection(TOTAL_SECTIONS - 1);
      else return;
      e.preventDefault();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleArrowUp, handleArrowDown, goToSection]);

  return {
    containerRef,
    scrollY,
    handleArrowUp,
    handleArrowDown,
    SECTION_HEIGHT: sectionHeight,
    TOTAL_SECTIONS,
  };
};
