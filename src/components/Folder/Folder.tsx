import { useState } from "react";
import styled from "styled-components";
import { useDynamicViewPortWidth } from "../../context/useViewPortWidth";
import FolderHeader from "./FolderHeader";
import FolderSummary from "./FolderSummary";
import OpenFolder from "./OpenFolder";

export interface FolderProps {
    folder: FolderContentType
    elemPos: number
    total: number
    open: boolean
}

export interface FolderContentType {
    name: string
    summary: string
    tabName?: string
    dates?: string
    link?: string
    skills?: string[]
}

const StyledFolder = styled.div<{
    $topPosition?: string,
}>`
    position: sticky;
    top: ${props => props.$topPosition};
`

const getColor = (index: number, total: number) => {
    const hue = (index * 360 / total) % 360;
    return `hsl(${hue}, 75%, 15%)`;
}

const columnsFor = (width: number) => Math.ceil((width - 159) / 160);

const findTopPosition = (elemPos: number, width: number) => {
    const cols = columnsFor(width);
    const leftPosition = elemPos % cols;
    const row = Math.floor(elemPos / cols);

    return `${row * 30 + leftPosition * 5 - 34}px`;
}

function Folder({ folder, elemPos, total, open }: FolderProps) {
    const width = useDynamicViewPortWidth();
    const colour = getColor(elemPos, total);
    const [openFolder, setOpenFolder] = useState(open);

    return (
        <StyledFolder
            onClick={() => setOpenFolder(!openFolder)}
            $topPosition={findTopPosition(elemPos, width)}
        >
            <FolderHeader title={folder.tabName ?? folder.name}
                colour={colour} elemPos={elemPos} />
            <FolderSummary dates={folder.dates} summary={folder.summary} colour={colour} />
            <OpenFolder colour={colour} isOpen={openFolder} link={folder.link} skills={folder.skills} />
        </StyledFolder>
    );
}

export default Folder;
