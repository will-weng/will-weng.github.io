import styled from "styled-components";
import type { FolderContentType } from "./Folders";
import FolderSummary from "./FolderSummary";
import OpenFolder from "./OpenFolder";

export interface FolderBodyProps {
    folder: FolderContentType
    colour: string
    isOpen: boolean
    onClick?: () => void
    stickyTop?: string
    hovered?: boolean
    onHoverChange?: (hovered: boolean) => void
    index?: number
}

const StyledFolderBody = styled.div<{ $stickyTop?: string; $hovered?: boolean }>`
    position: sticky;
    top: ${props => props.$stickyTop ?? 'auto'};
    cursor: pointer;
    transition: filter 0.2s ease;
    filter: brightness(${props => (props.$hovered ? 1.08 : 1)});
`

function FolderBody({ folder, colour, isOpen, onClick, stickyTop, hovered, onHoverChange, index }: FolderBodyProps) {
    return (
        <StyledFolderBody
            $stickyTop={stickyTop}
            $hovered={hovered}
            data-folder-index={index}
            onClick={onClick}
            onMouseEnter={() => onHoverChange?.(true)}
            onMouseLeave={event => {
                const related = event.relatedTarget as Element | null;
                if (related?.closest(`[data-folder-index="${index}"]`)) return;
                onHoverChange?.(false);
            }}
        >
            <FolderSummary dates={folder.dates} summary={folder.summary} colour={colour} />
            <OpenFolder colour={colour} isOpen={isOpen} link={folder.link} skills={folder.skills} />
        </StyledFolderBody>
    );
}

export default FolderBody;
