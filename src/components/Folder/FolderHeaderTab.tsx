import styled from "styled-components";
import { useDynamicViewPortWidth } from "../../context/useViewPortWidth";
import type { FolderHeaderProp } from "./FolderHeader";

const StyledFolderHeaderTab = styled.div<{
    $colour: string,
    $position: string, $goToTop?: boolean, $hovered?: boolean
}>`
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    position: absolute;
    width: 160px;
    height: 30px;
    overflow: hidden;
    text-align: center;
    border-radius: 20px 20px 0 0;
    left: ${props => props.$position};
    top: 72px;
    z-index: 2;
    background-color: ${props => props.$colour};
    border-style: solid;
    border-color: ${props => props.theme.border.sidesCss(props.$colour)};
    border-width: 3px 3px 0 3px;
    font-family: ${({ theme }) => theme.font.text};
    cursor: ${props => (props.$goToTop ? 'n-resize' : 'pointer')};
    pointer-events: auto;
    transition: transform 0.2s ease;
    transform: ${props => (props.$hovered ? 'translateY(-3px)' : 'none')};
`

const findHeaderTabPosition = (elemPos: number, width: number) => {
    const leftPosition = elemPos % Math.ceil((width - 159) / 160);
    return `${100 + leftPosition * 160}px`;
}

function FolderHeaderTab(prop: FolderHeaderProp) {
    const width = useDynamicViewPortWidth();
    return (
        <StyledFolderHeaderTab
            $colour={prop.colour}
            $position={prop.position ?? findHeaderTabPosition(prop.elemPos, width)}
            $goToTop={prop.goToTop}
            $hovered={prop.hovered}
            onClick={prop.onClick}
        >
            {prop.title}
        </StyledFolderHeaderTab>
    );
}

export default FolderHeaderTab;
