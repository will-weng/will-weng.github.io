import { darken, desaturate, lighten } from 'polished';

export interface BorderSides {
    top: string
    right: string
    bottom: string
    left: string
}

export interface Theme {
    colours: {
        Main: string
        Secondary: string
        Text: string
        Accent: string
        Background: string
    }
    folderColours: string[]
    font: { text: string }
    border: {
        colour: (colour: string) => string
        sides: (colour: string) => BorderSides
        sidesCss: (colour: string) => string
    }
    headerColour: string
    headerText: string
    grain: {
        opacity: number
        blend: string
    }
}

const folderColours = [170, 215, 260, 305, 350, 35, 80, 125].map(
    hue => `hsl(${hue}, 44%, 27%)`
);

const borderSides = (colour: string): BorderSides => {
    const light = lighten(0.15, desaturate(0.1, colour));
    const dark = darken(0.12, desaturate(0.1, colour));
    return { top: light, left: light, bottom: dark, right: dark };
};

const border = {
    colour: (colour: string) => lighten(0.15, desaturate(0.1, colour)),
    sides: borderSides,
    sidesCss: (colour: string) => {
        const { top, right, bottom, left } = borderSides(colour);
        return `${top} ${right} ${bottom} ${left}`;
    }
};

export const theme: Theme = {
    colours: {
        Main: 'hsl(199, 32%, 23%)',
        Secondary: '#eae2b7',
        Text: '#f2ede0',
        Accent: '#F4D5D0',
        Background: 'hsl(30, 26%, 20%)'
    },
    folderColours,
    font: { text: 'Courier New, Courier, monospace' },
    border,
    headerColour: 'hsl(199, 32%, 20%)',
    headerText: '#fcbf49',
    grain: { opacity: 0.07, blend: 'overlay' }
};
