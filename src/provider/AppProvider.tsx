import {
    useState,
    useEffect,
    type ReactNode,
} from 'react';
import appConfig from '../config/AppConfigContext';
import { AppConfigContext } from '../context/AppContext';

export function AppConfigProvider({ children }: { children: ReactNode }) {
    const [themeId, setThemeId] = useState<string>(appConfig.defaultTheme);

    const activeTheme =
        appConfig.themes.find((t) => t.id === themeId) ?? appConfig.themes[0];

    useEffect(() => {
        const root = document.documentElement;
        const { colors } = activeTheme;
        root.style.setProperty('--color-primary', colors.primary);
        root.style.setProperty('--color-foreground', colors.foreground);
        root.style.setProperty('--color-bg', colors.background);
        root.style.setProperty('--color-border', colors.border);
        root.style.setProperty('--color-text', colors.foreground);

    }, [activeTheme]);

    return (
        <AppConfigContext.Provider
            value={{ config: appConfig, activeTheme, setThemeById: setThemeId }}
        >
            {children}
        </AppConfigContext.Provider>
    );
}
