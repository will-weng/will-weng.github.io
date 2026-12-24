import { createContext, useCallback, useContext, useRef, useState } from "react";

type ScrollContextType = {
    registerScrollTarget: (ref: HTMLDivElement | null) => void
    scrollToTop: () => void
    scrollTo: (offset: number) => void
    handleScroll: () => void
    scrollTop: number
};

const ScrollContext = createContext<ScrollContextType | undefined>(undefined);

export const ScrollProvider = ({ children }: { children: React.ReactNode }) => {
    const scrollRef = useRef<HTMLDivElement | null>(null);
    const [scrollTop, setScrollTop] = useState(0);

    const registerScrollTarget = useCallback((ref: HTMLDivElement | null) => {
        scrollRef.current = ref;
    }, []);

    const scrollTo = useCallback((offset: number) => {
        scrollRef.current?.scrollTo({ top: offset, behavior: 'smooth' });
    }, []);

    const scrollToTop = useCallback(() => {
        scrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
    }, []);

    const handleScroll = useCallback(() => {
        setScrollTop(scrollRef.current?.scrollTop ?? 0);
    }, []);

    return (
        <ScrollContext.Provider value={{ registerScrollTarget, scrollToTop, scrollTo, handleScroll, scrollTop }}>
            {children}
        </ScrollContext.Provider>
    );
};

export const useScrollContext = (): ScrollContextType => {
    const context = useContext(ScrollContext);
    if (!context) throw new Error('useScrollContext must be used within ScrollProvider');
    return context;
};
