import { createContext, useCallback, useContext, useRef } from "react";

type ScrollContextType = {
    registerScrollTarget: (ref: HTMLDivElement | null) => void
    scrollToTop: () => void
};

const ScrollContext = createContext<ScrollContextType | undefined>(undefined);

export const ScrollProvider = ({ children }: { children: React.ReactNode }) => {
    const scrollRef = useRef<HTMLDivElement | null>(null);

    const registerScrollTarget = useCallback((ref: HTMLDivElement | null) => {
        scrollRef.current = ref;
    }, []);

    const scrollToTop = useCallback(() => {
        scrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
    }, []);

    return (
        <ScrollContext.Provider value={{ registerScrollTarget, scrollToTop }}>
            {children}
        </ScrollContext.Provider>
    );
};

export const useScrollContext = (): ScrollContextType => {
    const context = useContext(ScrollContext);
    if (!context) throw new Error('useScrollContext must be used within ScrollProvider');
    return context;
};
