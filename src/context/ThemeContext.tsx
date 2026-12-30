import { createContext, useContext, ReactNode } from "react";
import { Theme, theme } from "../styles/Theme";

type ThemeContextType = {
    activeTheme: Theme
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeContextProvider = ({ children }: { children: ReactNode }) => {
    return (
        <ThemeContext.Provider value={{ activeTheme: theme }}>
            {children}
        </ThemeContext.Provider>
    );
};

export const useThemeContext = () => {
    const context = useContext(ThemeContext);
    if (!context) throw new Error('useThemeContext must be used within ThemeContextProvider');
    return context;
};
