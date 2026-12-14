import useDeviceType from "@/hook/useDeviceType.js";
import { ThemeStyleProvider } from "./ThemeProvider.jsx";
import { LanguageProvider } from "./LanguageContext.jsx";
import { CursorProvider } from "./CursorContext.jsx";
import { usePageVisibility } from "@/hook/usePageVisibility.js";
import { useLanguage } from "@/hook/useContextProvider.js";
import CustomCursor from "@/components/CustomCursor.jsx";

// dentro de LanguageProvider para mostrar el error en el idioma elegido
const LeavePageTitle = () => {
  const { texts } = useLanguage();
  usePageVisibility(texts.leaveTitle);
  return null;
};

const AppProviders = ({ children }) => {
  const deviceType = useDeviceType();
  return (
    <ThemeStyleProvider>
      <LanguageProvider>
        <LeavePageTitle />
        <CursorProvider>
          {deviceType === "desktop" && <CustomCursor />}
          {children}
        </CursorProvider>
      </LanguageProvider>
    </ThemeStyleProvider>
  );
};

export default AppProviders;
