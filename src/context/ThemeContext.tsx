import { createContext, useContext, useState, ReactNode } from "react";
import {
    ColourScheme,
    FolderPalette,
    TextFormat,
    Theme,
    colourSchemes,
    folderPalettes,
    textFormats,
    composeTheme
} from "../styles/Theme";

type ThemeContextType = {
    colourSchemes: ColourScheme[]
    folderPalettes: FolderPalette[]
    textFormats: TextFormat[]
    activeTheme: Theme
    colourIndex: number
    folderIndex: number
    fontIndex: number
    setColourIndex: (index: number) => void
    setFolderIndex: (index: number) => void
    setFontIndex: (index: number) => void
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeContextProvider = ({ children }: { children: ReactNode }) => {
    const [colourIndex, setColourIndex] = useState(0);
    const [folderIndex, setFolderIndex] = useState(0);
    const [fontIndex, setFontIndex] = useState(0);

    const activeTheme = composeTheme(
        colourSchemes[colourIndex],
        folderPalettes[folderIndex],
        textFormats[fontIndex]
    );

    return (
        <ThemeContext.Provider
            value={{
                colourSchemes,
                folderPalettes,
                textFormats,
                activeTheme,
                colourIndex,
                folderIndex,
                fontIndex,
                setColourIndex,
                setFolderIndex,
                setFontIndex
            }}
        >
            {children}
        </ThemeContext.Provider>
    );
};

export const useThemeContext = () => {
    const context = useContext(ThemeContext);
    if (!context) throw new Error('useThemeContext must be used within ThemeContextProvider');
    return context;
};
