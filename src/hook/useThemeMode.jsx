import { useCallback } from "react";
import { useLocalStorage } from "./useLocalStorage";
import { flushSync } from "react-dom";

export const useThemeMode = () => {
  const [isDarkMode, setIsDarkMode] = useLocalStorage("theme", false);

  const toggleTheme = useCallback(() => {
    const change = () => setIsDarkMode((prev) => !prev);

    // sin View Transitions o con reduced motion, cambio directo
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!document.startViewTransition || reduceMotion) {
      change();
      return;
    }

    const transition = document.startViewTransition(() => {
      flushSync(change);
    });

    transition.ready
      .then(() => {
        document.documentElement.animate(
          { clipPath: ["inset(0 0 100% 0)", "inset(0 0 0 0)"] },
          {
            duration: 700,
            easing: "ease-in-out",
            pseudoElement: "::view-transition-new(root)",
          },
        );
      })
      .catch(() => {});
  }, [setIsDarkMode]);

  return { isDarkMode, toggleTheme };
};
