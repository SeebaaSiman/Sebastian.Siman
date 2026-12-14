import { createContext, useEffect } from "react";
import { ThemeProvider } from "styled-components";
import { darkTheme, lightTheme } from "@/styles/theme-style";
import GlobalStyle from "@/styles/GlobalStyle";
import { useThemeMode } from "@/hook/useThemeMode";

export const ThemeContext = createContext();

export const ThemeStyleProvider = ({ children }) => {
  const themeMode = useThemeMode();
  const theme = themeMode.isDarkMode ? darkTheme : lightTheme;

  // theme-color y el fondo de <html> siguen al tema de la página, no al del sistema
  useEffect(() => {
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme.split_bg);
    document.documentElement.style.background = theme.split_bg;
  }, [theme.split_bg]);

  return (
    <ThemeContext.Provider value={themeMode}>
      <ThemeProvider theme={theme}>
        <GlobalStyle />
        {children}
      </ThemeProvider>
    </ThemeContext.Provider>
  );
};
