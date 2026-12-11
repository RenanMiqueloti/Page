// lib/fonts.ts
// IBM Plex (IBM, SIL OFL 1.1 — ver fonts/plex/OFL.txt), self-hosted via
// next/font. Arquivos em fonts/plex/ são o subset latin do @fontsource
// (cobre português; setas e símbolos caem na fonte do sistema).
//
// Sans: texto corrido. Condensed: títulos. Mono: rótulos técnicos e terminal.

import localFont from "next/font/local";

export const sans = localFont({
  src: [
    { path: "../fonts/plex/ibm-plex-sans-latin-300-normal.woff2", weight: "300" },
    { path: "../fonts/plex/ibm-plex-sans-latin-400-normal.woff2", weight: "400" },
    { path: "../fonts/plex/ibm-plex-sans-latin-600-normal.woff2", weight: "600" },
  ],
  variable: "--font-plex-sans",
  display: "swap",
  adjustFontFallback: "Arial",
});

export const condensed = localFont({
  src: [
    { path: "../fonts/plex/ibm-plex-sans-condensed-latin-600-normal.woff2", weight: "600" },
    { path: "../fonts/plex/ibm-plex-sans-condensed-latin-700-normal.woff2", weight: "700" },
  ],
  variable: "--font-plex-condensed",
  display: "swap",
  adjustFontFallback: "Arial",
});

// Sem preload: não disputa banda com o texto antes da 1ª pintura.
export const mono = localFont({
  src: [
    { path: "../fonts/plex/ibm-plex-mono-latin-400-normal.woff2", weight: "400" },
    { path: "../fonts/plex/ibm-plex-mono-latin-500-normal.woff2", weight: "500" },
  ],
  variable: "--font-plex-mono",
  display: "swap",
  adjustFontFallback: false,
  preload: false,
});

export const FONT_VARIABLES = `${sans.variable} ${condensed.variable} ${mono.variable}`;
