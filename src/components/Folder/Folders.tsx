import { Fragment, useEffect, useRef, useState } from "react";
import styled from "styled-components";
import { useScrollContext } from "../../context/ScrollContext";
import { useThemeContext } from "../../context/ThemeContext";
import { useDynamicViewPortWidth } from "../../context/useViewPortWidth";
import foldercontent from '../data/folderContent.json';
import FolderBody from "./FolderBody";
import FolderHeader from "./FolderHeader";

export interface FolderContentType {
    name: string
    summary: string
    tabName?: string
    dates?: string
    link?: string
    skills?: string[]
}

const StyledFolders = styled.div`
    position: relative;
    margin-top: -68px;
`

const columnsFor = (width: number) => Math.ceil((width - 159) / 160);

const gridPosition = (elemPos: number, width: number) => {
    const cols = columnsFor(width);
    return {
        row: Math.floor(elemPos / cols),
        left: elemPos % cols
    };
};

const pileOffset = (elemPos: number, width: number) => {
    const { row, left } = gridPosition(elemPos, width);
    return row * 30 + left * 5;
};

const findTopOffset = (elemPos: number, width: number) =>
    `${pileOffset(elemPos, width) - 68}px`;

const findBottomOffset = (elemPos: number, width: number) =>
    `${pileOffset(elemPos, width) - 40}px`;

const findBodyTopOffset = (elemPos: number, width: number) => {
    // Header is 200px tall, so the body sits right below it.
    return `${pileOffset(elemPos, width) + 132}px`;
};

function Folders() {
    const width = useDynamicViewPortWidth();
    const { scrollTo, scrollTop } = useScrollContext();
    const { activeTheme } = useThemeContext();
    const foldersList: FolderContentType[] = foldercontent as FolderContentType[];
    const [openFolders, setOpenFolders] = useState<boolean[]>(() =>
        foldersList.map((_, i) => i === foldersList.length - 1)
    );
    const headerRefs = useRef<(HTMLDivElement | null)[]>([]);
    const suppressCloseUntil = useRef(0);
    const firstScroll = useRef(true);
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

    const setFolderHover = (index: number, hovered: boolean) => {
        setHoveredIndex(current => (hovered ? index : (current === index ? null : current)));
    };

    useEffect(() => {
        if (firstScroll.current) {
            firstScroll.current = false;
            return;
        }
        if (Date.now() < suppressCloseUntil.current) return;
        setOpenFolders(prev => (prev.some(Boolean) ? prev.map(() => false) : prev));
    }, [scrollTop]);

    const handleClick = (index: number) => {
        setOpenFolders(prev => {
            const willOpen = !prev[index];
            return prev.map((_, i) => (i === index && willOpen));
        });
        const header = headerRefs.current[index];
        if (header) {
            suppressCloseUntil.current = Date.now() + 700;
            scrollTo(header.offsetTop + 72);
        }
    };

    const total = foldersList.length;

    return (
        <StyledFolders>
            {foldersList.map((folder, i) => {
                const colour = activeTheme.folderColours[i % activeTheme.folderColours.length];
                const reversedIndex = total - 1 - i;

                return (
                    <Fragment key={folder.name}>
                        <FolderHeader
                            ref={el => { headerRefs.current[i] = el; }}
                            title={folder.tabName ?? folder.name}
                            colour={colour}
                            elemPos={i}
                            onClick={() => handleClick(i)}
                            stickyTop={findTopOffset(i, width)}
                            stickyBottom={findBottomOffset(reversedIndex, width)}
                            hovered={hoveredIndex === i}
                            onHoverChange={hovered => setFolderHover(i, hovered)}
                            index={i}
                        />
                        <FolderBody
                            folder={folder}
                            colour={colour}
                            isOpen={openFolders[i]}
                            onClick={() => handleClick(i)}
                            stickyTop={findBodyTopOffset(i, width)}
                            hovered={hoveredIndex === i}
                            onHoverChange={hovered => setFolderHover(i, hovered)}
                            index={i}
                        />
                    </Fragment>
                );
            })}
        </StyledFolders>
    );
}

export default Folders;
