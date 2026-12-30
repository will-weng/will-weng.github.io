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
}

const StyledFolderBody = styled.div<{ $stickyTop?: string }>`
    position: sticky;
    top: ${props => props.$stickyTop ?? 'auto'};
    cursor: pointer;
`

function FolderBody({ folder, colour, isOpen, onClick, stickyTop }: FolderBodyProps) {
    return (
        <StyledFolderBody $stickyTop={stickyTop} onClick={onClick}>
            <FolderSummary dates={folder.dates} summary={folder.summary} colour={colour} />
            <OpenFolder colour={colour} isOpen={isOpen} link={folder.link} skills={folder.skills} />
        </StyledFolderBody>
    );
}

export default FolderBody;
