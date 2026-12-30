import { darken, desaturate, lighten } from "polished";
import styled from "styled-components";
import Address from "./components/Address";

const headerBorderColours = (headerColour: string) => {
    const base = desaturate(0.3, headerColour);
    const light = lighten(0.18, base);
    const dark = darken(0.15, base);
    return `${light} ${dark} ${dark} ${light}`;
};

const HeaderStyle = styled.header`
    position: fixed;
    height: 100px;
    width: min(1000px, 100vw);
    background-color: ${({ theme }) => theme.headerColour};
    margin: auto;

    display: flex;
    justify-content: space-between;
    padding-top: 10px;
    left: 0;
    right: 0;
    top: 0;
    padding-left: 40px;
    padding-right: 40px;
    border-style: solid;
    border-color: ${({ theme }) => headerBorderColours(theme.headerColour)};
    z-index: 1;

    * {
        color: ${({ theme }) => theme.headerText};
        background-color: ${({ theme }) => theme.headerColour};
    }
`

const StyledH1 = styled.h1`
    transition: color 0.2s ease;
    &:hover {
        color: #00ccff;
    }
`

function Header() {
    return (
        <HeaderStyle>
            <a href="/Resume.pdf" target="_blank" rel="noopener noreferrer">
                <StyledH1>
                    William Weng
                </StyledH1>
            </a>
            <Address />
        </HeaderStyle>
    );
}

export default Header;