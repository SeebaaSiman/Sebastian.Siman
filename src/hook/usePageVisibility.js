import { useEffect } from "react";

// visibilitychange y no blur: blur también se dispara al hacer click en el iframe del CV.
export const usePageVisibility = (message) => {
  useEffect(() => {
    let savedTitle = null;

    const handleVisibility = () => {
      if (document.hidden) {
        if (savedTitle === null) savedTitle = document.title;
        document.title = message;
      } else if (savedTitle !== null) {
        document.title = savedTitle;
        savedTitle = null;
      }
    };

    document.addEventListener("visibilitychange", handleVisibility);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibility);
      if (savedTitle !== null) document.title = savedTitle;
    };
  }, [message]);
};
