export interface ColourScheme {
    name: string
    colours: {
        Main: string
        Secondary: string
        Text: string
        Accent: string
        Background: string
    }
}

export interface FolderPalette {
    name: string
    folderColours: string[]
}

export interface TextFormat {
    name: string
    font: { text: string }
}

export interface Theme {
    name: string
    colours: ColourScheme['colours']
    folderColours: string[]
    font: TextFormat['font']
}

const folderPalette = (hues: number[], saturation: number, lightness: number) =>
    hues.map(h => `hsl(${h}, ${saturation}%, ${lightness}%)`);

export const colourSchemes: ColourScheme[] = [
    {
        name: 'Original',
        colours: { Main: '#183440', Secondary: '#eae2b7', Text: '#fcbf49', Accent: '#F4D5D0', Background: '#5D0B0D' }
    },
    {
        name: 'Ocean',
        colours: { Main: '#0b3a4a', Secondary: '#d7f0ea', Text: '#7ee0c8', Accent: '#8fd0d8', Background: '#05262f' }
    },
    {
        name: 'Sunset',
        colours: { Main: '#3a1a2b', Secondary: '#ffe0c8', Text: '#ffb27a', Accent: '#ff9e9e', Background: '#240e18' }
    },
    {
        name: 'Forest',
        colours: { Main: '#14251a', Secondary: '#e4f0d4', Text: '#b8e0a5', Accent: '#a8c8a0', Background: '#0a130d' }
    },
    {
        name: 'Mono',
        colours: { Main: '#1a1a1a', Secondary: '#2e2e2e', Text: '#e8e8e8', Accent: '#b0b0b0', Background: '#101010' }
    },
    {
        name: 'Royal',
        colours: { Main: '#241a45', Secondary: '#eee0ff', Text: '#e6c8ff', Accent: '#c8a8ff', Background: '#150d2e' }
    }
];

export const folderPalettes: FolderPalette[] = [
    { name: 'Original', folderColours: folderPalette([0, 45, 90, 135, 180, 225, 270, 315], 75, 15) },
    { name: 'Ocean', folderColours: folderPalette([150, 170, 190, 210, 230, 250, 160, 180], 55, 20) },
    { name: 'Sunset', folderColours: folderPalette([0, 18, 36, 54, 340, 300, 325, 12], 75, 16) },
    { name: 'Forest', folderColours: folderPalette([70, 95, 120, 145, 170, 80, 105, 130], 50, 14) },
    {
        name: 'Mono',
        folderColours: [
            'hsl(0, 0%, 14%)', 'hsl(0, 0%, 16%)', 'hsl(0, 0%, 18%)', 'hsl(0, 0%, 20%)',
            'hsl(0, 0%, 22%)', 'hsl(0, 0%, 24%)', 'hsl(0, 0%, 26%)', 'hsl(0, 0%, 28%)'
        ]
    },
    { name: 'Royal', folderColours: folderPalette([250, 270, 290, 310, 330, 240, 260, 280], 60, 18) }
];

export const textFormats: TextFormat[] = [
    { name: 'Mono', font: { text: 'Courier New, Courier, monospace' } },
    { name: 'Sans', font: { text: 'system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif' } },
    { name: 'Serif', font: { text: 'Georgia, Times New Roman, Times, serif' } },
    { name: 'Slab', font: { text: 'Rockwell, Courier New, Georgia, serif' } },
    { name: 'Rounded', font: { text: 'Comic Sans MS, Chalkboard SE, Marker Felt, cursive' } },
    { name: 'Narrow', font: { text: 'Arial Narrow, Arial, sans-serif' } }
];

export const composeTheme = (scheme: ColourScheme, palette: FolderPalette, format: TextFormat): Theme => ({
    name: `${scheme.name} / ${palette.name} / ${format.name}`,
    colours: scheme.colours,
    folderColours: palette.folderColours,
    font: format.font
});
