import { useEffect, useRef } from "react";
import { useCustomCursorContext, useLanguage, useThemeContext } from "@/hook/useContextProvider";
import { SwitchStyle, SwitchOption } from "@/styles/switch-style";
import { MoonIcon } from "@/styles/icon/MoonIcon";
import { SunIcon } from "@/styles/icon/SunIcon";

export const SwitchTheme = () => {
  const { isDarkMode, toggleTheme } = useThemeContext();
  const { handleCursorXs, handleCursorSmall } = useCustomCursorContext();
  const { texts } = useLanguage();
  const hover = { onMouseEnter: handleCursorXs, onMouseLeave: handleCursorSmall };
  const moonRef = useRef(null);
  const sunRef = useRef(null);
  const moveFocus = useRef(false);

  // con View Transition el cambio es async, el foco se mueve cuando termina
  useEffect(() => {
    if (!moveFocus.current) return;
    moveFocus.current = false;
    (isDarkMode ? moonRef : sunRef).current?.focus();
  }, [isDarkMode]);

  const handleClick = (e) => {
    moveFocus.current = document.activeElement === e.currentTarget;
    toggleTheme();
  };

  return (
    <SwitchStyle>
      <SwitchOption
        ref={moonRef}
        type="button"
        className={isDarkMode ? "visible-theme" : "hidden-theme"}
        {...hover}
        onClick={handleClick}
        aria-label={texts.themeToLight}
        aria-hidden={!isDarkMode}
        tabIndex={isDarkMode ? 0 : -1}
      >
        <MoonIcon />
      </SwitchOption>
      <SwitchOption
        ref={sunRef}
        type="button"
        className={!isDarkMode ? "visible-theme" : "hidden-theme"}
        {...hover}
        onClick={handleClick}
        aria-label={texts.themeToDark}
        aria-hidden={isDarkMode}
        tabIndex={!isDarkMode ? 0 : -1}
      >
        <SunIcon />
      </SwitchOption>
    </SwitchStyle>
  );
};
