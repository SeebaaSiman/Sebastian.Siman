import { useContext } from "react";
import { LanguageContext } from "@/services/context/LanguageContext";
import { CursorContext, CursorStateContext } from "@/services/context/CursorContext";
import { ThemeContext } from "@/services/context/ThemeProvider";

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};

// funciones estables, no provocan re-renders
export const useCustomCursorContext = () => {
  const context = useContext(CursorContext);
  if (!context) {
    throw new Error("useCustomCursor must be used within a CursorContext.Provider");
  }
  return context;
};

// cambia con cada hover: usar solo en CustomCursor
export const useCursorState = () => useContext(CursorStateContext);
export const useThemeContext = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useThemeContext must be used within an ThemeContext");
  }
  return context;
};
