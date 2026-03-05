import type { Theme } from "../types";
import { useAppConfig } from "./useAppConfig";

interface UseThemeReturn {
  activeTheme: Theme;
  themes: Theme[];
  setTheme: (id: string) => void;
  isActive: (id: string) => boolean;
}

export function useTheme(): UseThemeReturn {
  const { config, activeTheme, setThemeById } = useAppConfig();

  return {
    activeTheme,
    themes: config.themes,
    setTheme: setThemeById,
    isActive: (id: string) => activeTheme.id === id,
  };
}
