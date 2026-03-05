import { useContext } from "react";
import type { AppConfig, Theme } from "../types";
import { AppConfigContext } from "../context/AppContext";

interface AppConfigContextValue {
  config: AppConfig;
  activeTheme: Theme;
  setThemeById: (id: string) => void;
}

export function useAppConfig(): AppConfigContextValue {
  const ctx = useContext(AppConfigContext);
  if (!ctx) {
    throw new Error("useAppConfig must be used within AppConfigProvider");
  }
  return ctx;
}
