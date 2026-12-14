import eeuu from "@/assets/flag/eeuu.webp";
import spain from "@/assets/flag/spain.webp";
import { useRef } from "react";
import { useCustomCursorContext, useLanguage } from "@/hook/useContextProvider";

import { SwitchStyle, SwitchOption } from "@/styles/switch-style";

// lang para que el lector de pantalla lo pronuncie en ese idioma
export const SwitchLanguage = () => {
  const { setLanguage, language } = useLanguage();
  const { handleCursorXs, handleCursorSmall } = useCustomCursorContext();
  const hover = { onMouseEnter: handleCursorXs, onMouseLeave: handleCursorSmall };
  const enRef = useRef(null);
  const esRef = useRef(null);

  // el botón usado se oculta, así que el foco pasa al otro
  const change = (e, next, nextButton) => {
    const hadFocus = document.activeElement === e.currentTarget;
    setLanguage(next);
    if (hadFocus) requestAnimationFrame(() => nextButton.current?.focus());
  };

  return (
    <SwitchStyle>
      <SwitchOption
        type="button"
        lang="en"
        className={language === "es" ? "visible-language" : "hidden-language"}
        {...hover}
        ref={enRef}
        onClick={(e) => change(e, "en", esRef)}
        aria-label="Switch to English"
        aria-hidden={language !== "es"}
        tabIndex={language === "es" ? 0 : -1}
      >
        <img src={eeuu} alt="" loading="lazy" />
      </SwitchOption>
      <SwitchOption
        type="button"
        lang="es"
        className={language === "en" ? "visible-language" : "hidden-language"}
        {...hover}
        ref={esRef}
        onClick={(e) => change(e, "es", enRef)}
        aria-label="Cambiar a español"
        aria-hidden={language !== "en"}
        tabIndex={language === "en" ? 0 : -1}
      >
        <img src={spain} alt="" loading="lazy" />
      </SwitchOption>
    </SwitchStyle>
  );
};
