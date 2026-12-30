import { createGlobalStyle } from "styled-components";

/*** The new CSS Reset - version 1.2.0 (last updated 23.7.2021) ***/
const GlobalStyles = createGlobalStyle`
    /* Preferred box-sizing value */
    * {
        box-sizing: border-box;
        line-height: 1.25;
        margin: 0;
        font-family: ${({ theme }) => theme.font.text};
        color: ${({ theme }) => theme.colours.Text};
        
        scrollbar-width: none;  /* Firefox */
        -ms-overflow-style: none; /* IE 10+ */
    }

    *::-webkit-scrollbar { /* Hide scrollbar for Chrome, Safari and Opera */
        display: none;
    }

    /*
        Remove list styles (bullets/numbers)
        in case you use it with normalize.css
      */
    ol,
    ul {
        list-style: none;
    }
    
    /* For images to not be able to exceed their container */
    img {
        max-width: 100%;
    }
    
    /* Removes spacing between cells in tables */
    table {
        border-collapse: collapse;
    }
    
    /* Revert the 'white-space' property for textarea elements on Safari */
    textarea {
        white-space: revert;
    }

    h1 {
        margin: 10px 0px 10px 0px;
    }

    a, button, h1 {
        transition: color 0.2s ease, background-color 0.2s ease, border-color 0.2s ease, transform 0.2s ease;
    }
    button:hover {
        transform: translateY(-1px);
    }
    a:hover {
        text-decoration: underline;
        text-underline-offset: 3px;
    }

    body::after {
        content: '';
        position: fixed;
        inset: 0;
        z-index: 100;
        pointer-events: none;
        opacity: ${({ theme }) => theme.grain.opacity};
        mix-blend-mode: ${({ theme }) => theme.grain.blend};
        background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
        background-size: 160px 160px;
    }
`

export default GlobalStyles;
