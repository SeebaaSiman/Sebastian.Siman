import { createContext, useCallback, useEffect } from "react";
import { enTexts, esTexts } from "@/services/language/text";
import { useLocalStorage } from "@/hook/useLocalStorage";

export const LanguageContext = createContext();

// por defecto, el idioma del navegador
const browserLanguage = () => (navigator.language?.toLowerCase().startsWith("es") ? "es" : "en");

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useLocalStorage("language", browserLanguage);
  const texts = language === "es" ? esTexts : enTexts;

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const toggleLanguage = useCallback(() => {
    setLanguage((prev) => (prev === "en" ? "es" : "en"));
  }, [setLanguage]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, texts, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};
