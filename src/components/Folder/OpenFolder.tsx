import { lighten, saturate } from "polished";
import styled from "styled-components";

export interface OpenFolderProps {
    colour: string
    isOpen: boolean
    link?: string
    skills?: string[]
}

const StyledOpenFolder = styled.div<{ $colour: string, $isOpen: boolean }>`
    max-height: ${props => props.$isOpen ? "calc(100dvh - 500px)" : "0px"};
    transition: max-height 0.5s ease;
    height: calc(100dvh - 500px);
    overflow: hidden;
    border-left-style: solid;
    border-right-style: solid;
    border-width: 4px;
    border-color: ${props => lighten(0.3, saturate(0.5, props.$colour))};
    background-color: ${props => props.$colour};
`

const StyledContent = styled.div`
    padding: 40px;
    display: flex;
    flex-direction: column;
    gap: 16px;
`

const StyledSkills = styled.ul`
    padding-left: 20px;
`

function OpenFolder({ colour, isOpen, link, skills }: OpenFolderProps) {
    const hasContent = Boolean(link) || Boolean(skills && skills.length);

    return (
        <StyledOpenFolder $colour={colour} $isOpen={isOpen}>
            {hasContent && (
                <StyledContent onClick={(event) => event.stopPropagation()}>
                    {link && (
                        <a href={link} target="_blank" rel="noopener noreferrer">{link}</a>
                    )}
                    {skills && skills.length > 0 && (
                        <StyledSkills>
                            {skills.map(skill => <li key={skill}>{skill}</li>)}
                        </StyledSkills>
                    )}
                </StyledContent>
            )}
        </StyledOpenFolder>
    );
}

export default OpenFolder;
