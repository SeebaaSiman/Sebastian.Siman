import { useMemo } from "react";
import certificates from "@/data/certificates.js";
import { useLanguage } from "./useContextProvider.js";

// del más nuevo al más viejo
export const useCertificate = () => {
  const { language } = useLanguage();

  return useMemo(() => {
    const formatter = new Intl.DateTimeFormat(language === "es" ? "es-AR" : "en-US", {
      month: "short",
      year: "numeric",
    });
    return certificates
      .map(({ texts, ...certificate }) => {
        const [year, month] = certificate.date.split("-").map(Number);
        return {
          ...certificate,
          ...(language === "es" ? texts.es : texts.en),
          dateLabel: formatter.format(new Date(year, month - 1)),
        };
      })
      .sort((a, b) => b.date.localeCompare(a.date));
  }, [language]);
};
