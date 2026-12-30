import { forwardRef } from "react";
import styled from "styled-components";
import { useThemeContext } from "../../context/ThemeContext";
import { useDynamicViewPortWidth } from "../../context/useViewPortWidth";
import FolderHeaderTab from "./FolderHeaderTab";

export interface FolderHeaderProp {
    title: string
    colour: string
    elemPos: number
    position?: string;
    goToTop?: boolean
    onClick?: () => void
    stickyTop?: string
    stickyBottom?: string
    hovered?: boolean
    onHoverChange?: (hovered: boolean) => void
    index?: number
}

const StyledFolderHeader = styled.div<{
    $stickyTop?: string
    $stickyBottom?: string
    $hovered?: boolean
}>`
    position: sticky;
    top: ${props => props.$stickyTop ?? 'auto'};
    bottom: ${props => props.$stickyBottom ?? 'auto'};
    width: 1000px;
    height: 200px;
    background: transparent;
    z-index: 1;
    transition: filter 0.2s ease;
    filter: brightness(${props => (props.$hovered ? 1.08 : 1)})
        drop-shadow(${props => (props.$hovered ? '4px -4px 0 rgba(0, 0, 0, 0.5)' : '-2px -2px 0 rgba(0, 0, 0, 0.5)')})
        drop-shadow(${props => (props.$hovered ? '8px -10px 4px rgba(0, 0, 0, 0.35)' : '-4px -6px 2px rgba(0, 0, 0, 0.35)')});
`

const StyledSVG = styled.svg`
    width: 100%;
    height: 100%;
`

function generatePath(dynamicLength: number) {
    // M 2 200 
    // C 2 150 50 100 100 100 
    // L 900 100 
    // C 950 100 998 50 998 0 
    // L 998 200
    const bottomY = 200;
    const controlY = 100;
    const width = 200 + dynamicLength
    const rightEdge = width - 2
    const leftEdge = 2

    const bezier1 = `C 2 150 50 ${controlY} ${controlY} ${controlY}`;
    const bezier2 = `C ${rightEdge - 48} ${controlY} ${rightEdge} 50 ${rightEdge} 0`;

    return `
    M ${leftEdge} ${bottomY}
    ${bezier1}
    L ${width - 100} ${controlY}
    ${bezier2}
    L ${rightEdge} ${bottomY}
  `;
}

const FolderHeader = forwardRef<HTMLDivElement, FolderHeaderProp>((prop, ref) => {
    const width = useDynamicViewPortWidth();
    const { activeTheme } = useThemeContext();
    const d = generatePath(width);
    const sides = activeTheme.border.sides(prop.colour);
    const rightEdge = width + 198;
    const strokeWidth = 2;

    return (
        <StyledFolderHeader
            ref={ref}
            $stickyTop={prop.stickyTop}
            $stickyBottom={prop.stickyBottom}
            $hovered={prop.hovered}
            data-folder-index={prop.index}
            onMouseEnter={() => prop.onHoverChange?.(true)}
            onMouseLeave={event => {
                const related = event.relatedTarget as Element | null;
                if (related?.closest(`[data-folder-index="${prop.index}"]`)) return;
                prop.onHoverChange?.(false);
            }}
        >
            <StyledSVG>
                <path
                    style={{
                        cursor: prop.goToTop ? 'n-resize' : 'pointer',
                        pointerEvents: 'auto'
                    }}
                    onClick={prop.onClick}
                    d={d}
                    stroke={activeTheme.border.colour(prop.colour)}
                    strokeWidth={strokeWidth}
                    fill={prop.colour}
                    strokeLinecap="round"
                />
                <line
                    x1={rightEdge}
                    y1={0}
                    x2={rightEdge}
                    y2={200}
                    stroke={sides.right}
                    strokeWidth={strokeWidth}
                    style={{ pointerEvents: 'none' }}
                />
            </StyledSVG>
            <FolderHeaderTab {...prop} />
        </StyledFolderHeader>
    );
});

export default FolderHeader;
