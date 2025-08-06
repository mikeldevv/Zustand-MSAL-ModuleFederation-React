import * as React from "react";
import { FluentProvider, webLightTheme, webDarkTheme } from "@fluentui/react-components";
import { useThemeStore } from "../store/useThemeStore"; 

export const FluentProviderWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const theme = useThemeStore((state) => state.theme);
  const appliedTheme = theme === "dark" ? webDarkTheme : webLightTheme;

  return <FluentProvider theme={appliedTheme}>{children}</FluentProvider>;
};
