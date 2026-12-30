import { ThemeProvider } from "styled-components";
import GlobalStyles from "../styles/Global";
import { ScrollProvider } from "./ScrollContext";
import { ThemeContextProvider, useThemeContext } from "./ThemeContext";
import { ViewportProvider } from "./useViewPortWidth";

const ThemedApp = ({ children }: { children: React.ReactNode }) => {
    const { activeTheme } = useThemeContext();

    return (
        <ThemeProvider theme={activeTheme}>
            <GlobalStyles />
            <ViewportProvider>
                <ScrollProvider>
                    {children}
                </ScrollProvider>
            </ViewportProvider>
        </ThemeProvider>
    );
};

export const AppProviders = ({ children }: { children: React.ReactNode }) => {
    return (
        <ThemeContextProvider>
            <ThemedApp>{children}</ThemedApp>
        </ThemeContextProvider>
    );
};
