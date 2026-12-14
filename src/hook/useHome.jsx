import { useEffect, useState } from "react";
import { useMatch, useNavigate } from "react-router";
import { useLanguage } from "./useContextProvider";
import { BASE_URL as HOME } from "@/services/routes/paths";

export const useHome = () => {
  const { texts } = useLanguage();
  const navigate = useNavigate();
  const isHome = Boolean(useMatch(HOME));
  const isProjectDetail = Boolean(useMatch(`${HOME}projects/:projectName`));
  const [isAnimating, setIsAnimating] = useState(false);

  // Arranca cerrado y se abre en un efecto para que al entrar directo a /about se vea la animación.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- necesita un frame cerrado antes de abrir
    setIsAnimating(!isHome);
  }, [isHome]);

  const handleBack = () => {
    if (isProjectDetail) {
      navigate(`${HOME}projects`);
      return;
    }
    // navega al inicio cuando termina de cerrarse (handleTransitionEnd)
    setIsAnimating(false);
  };

  const handleTransitionEnd = (e) => {
    if (e && e.target !== e.currentTarget) return; // ignora transiciones de los hijos
    if (!isAnimating && !isHome) navigate(HOME);
  };

  const textButton = isProjectDetail ? texts.buttonBack : texts.buttonHome;
  return { isAnimating, handleBack, handleTransitionEnd, textButton };
};
