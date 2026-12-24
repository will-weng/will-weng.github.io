import { Fragment, useState } from "react";
import styled from "styled-components";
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
`

const getColor = (index: number, total: number) => {
    const hue = (index * 360 / total) % 360;
    return `hsl(${hue}, 75%, 15%)`;
}

const columnsFor = (width: number) => Math.ceil((width - 159) / 160);

const findTopOffset = (elemPos: number, width: number) => {
    const cols = columnsFor(width);
    const leftPosition = elemPos % cols;
    const row = Math.floor(elemPos / cols);

    return `${row * 30 + leftPosition * 5 - 72}px`;
}

const findBottomOffset = (elemPos: number, width: number) => {
    const cols = columnsFor(width);
    const leftPosition = elemPos % cols;
    const row = Math.floor(elemPos / cols);

    return `${row * 30 + leftPosition * 5 - 40}px`;
}

const findBodyTopOffset = (elemPos: number, width: number) => {
    const cols = columnsFor(width);
    const leftPosition = elemPos % cols;
    const row = Math.floor(elemPos / cols);

    // Header is 200px tall, so the body sits right below it.
    return `${row * 30 + leftPosition * 5 + 128}px`;
}

function Folders() {
    const width = useDynamicViewPortWidth();
    const foldersList: FolderContentType[] = foldercontent as FolderContentType[];
    const [openFolders, setOpenFolders] = useState<boolean[]>(() =>
        foldersList.map((_, i) => i === foldersList.length - 1)
    );

    const toggle = (index: number) => {
        setOpenFolders(prev => prev.map((value, i) => (i === index ? !value : value)));
    };

    const total = foldersList.length;

    return (
        <StyledFolders>
            {foldersList.map((folder, i) => {
                const colour = getColor(i, total);
                const reversedIndex = total - 1 - i;

                return (
                    <Fragment key={folder.name}>
                        <FolderHeader
                            title={folder.tabName ?? folder.name}
                            colour={colour}
                            elemPos={i}
                            onClick={() => toggle(i)}
                            stickyTop={findTopOffset(i, width)}
                            stickyBottom={findBottomOffset(reversedIndex, width)}
                        />
                        <FolderBody
                            folder={folder}
                            colour={colour}
                            isOpen={openFolders[i]}
                            onClick={() => toggle(i)}
                            stickyTop={findBodyTopOffset(i, width)}
                        />
                    </Fragment>
                );
            })}
        </StyledFolders>
    );
}

export default Folders;
