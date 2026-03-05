import { createContext } from "react";
import type { AppConfig, Theme } from "../types";

interface AppConfigContextValue {
  config: AppConfig;
  activeTheme: Theme;
  setThemeById: (id: string) => void;
}

export const AppConfigContext = createContext<AppConfigContextValue | null>(
  null,
);
