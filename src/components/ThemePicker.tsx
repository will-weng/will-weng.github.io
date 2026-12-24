import styled from "styled-components";
import { useThemeContext } from "../context/ThemeContext";

const Picker = styled.div`
    position: fixed;
    top: 116px;
    right: 16px;
    z-index: 10;
    display: flex;
    flex-direction: column;
    gap: 12px;
    width: 220px;
`;

const Label = styled.div`
    color: ${({ theme }) => theme.colours.Text};
    font-size: 12px;
    margin-bottom: 4px;
`;

const Row = styled.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
`;

const Button = styled.button<{ $active: boolean; $font?: string }>`
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 4px 8px;
    border: 2px solid ${props => (props.$active ? props.theme.colours.Text : 'transparent')};
    border-radius: 6px;
    background: ${({ theme }) => theme.colours.Background};
    color: ${({ theme }) => theme.colours.Text};
    font-family: ${props => props.$font ?? props.theme.font.text};
    font-size: 12px;
    cursor: pointer;
`;

const Swatch = styled.span<{ $colour: string }>`
    width: 14px;
    height: 14px;
    border-radius: 4px;
    background: ${props => props.$colour};
    box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.25);
`;

function ThemePicker() {
    const {
        colourSchemes,
        folderPalettes,
        textFormats,
        colourIndex,
        folderIndex,
        fontIndex,
        setColourIndex,
        setFolderIndex,
        setFontIndex
    } = useThemeContext();

    return (
        <Picker>
            <div>
                <Label>Theme</Label>
                <Row>
                    {colourSchemes.map((scheme, i) => (
                        <Button key={scheme.name} $active={i === colourIndex} onClick={() => setColourIndex(i)} title={scheme.name}>
                            <Swatch $colour={scheme.colours.Main} />
                            <Swatch $colour={scheme.colours.Background} />
                            <Swatch $colour={scheme.colours.Text} />
                            {scheme.name}
                        </Button>
                    ))}
                </Row>
            </div>

            <div>
                <Label>Folders</Label>
                <Row>
                    {folderPalettes.map((palette, i) => (
                        <Button key={palette.name} $active={i === folderIndex} onClick={() => setFolderIndex(i)} title={palette.name}>
                            <Swatch $colour={palette.folderColours[0]} />
                            <Swatch $colour={palette.folderColours[2]} />
                            <Swatch $colour={palette.folderColours[5]} />
                            {palette.name}
                        </Button>
                    ))}
                </Row>
            </div>

            <div>
                <Label>Text</Label>
                <Row>
                    {textFormats.map((format, i) => (
                        <Button
                            key={format.name}
                            $active={i === fontIndex}
                            $font={format.font.text}
                            onClick={() => setFontIndex(i)}
                        >
                            {format.name}
                        </Button>
                    ))}
                </Row>
            </div>
        </Picker>
    );
}

export default ThemePicker;
