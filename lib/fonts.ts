// lib/fonts.ts
// Geist (Vercel, SIL OFL 1.1 — ver fonts/OFL.txt), self-hosted via next/font.
// Os arquivos em fonts/ são subsets (Latin + Latin-1 + pontuação, setas e
// box-drawing usados no terminal): ~75 kB no total contra ~140 kB dos
// originais — menos bytes antes do LCP, sem request externo e sem CLS.
//
// Para regenerar (fonttools): pyftsubset <original.woff2> --flavor=woff2
//   --layout-features='*' --unicodes="U+0000-00FF,U+0131,U+0152-0153,
//   U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,
//   U+20AC,U+2122,U+2190-21FF,U+2212,U+2215,U+221E,U+2500-257F,U+25C6,
//   U+25CF,U+FEFF,U+FFFD"

import localFont from "next/font/local";

// Texto corrido usa `optional`: sem troca de fonte depois da 1ª pintura (o
// LCP não espera a fonte). Se ela não chegar a tempo na 1ª visita, fica o
// fallback com métrica ajustada — mesma diagramação, sem CLS.
export const sans = localFont({
  src: "../fonts/Geist-Variable.woff2",
  variable: "--font-geist-sans",
  weight: "100 900",
  display: "optional",
  adjustFontFallback: "Arial",
});

// Mono: rótulos técnicos e o terminal. Sem preload — não disputa banda com
// o CSS e a fonte do texto antes da 1ª pintura.
export const mono = localFont({
  src: "../fonts/GeistMono-Variable.woff2",
  variable: "--font-geist-mono",
  weight: "100 900",
  display: "swap",
  adjustFontFallback: false,
  preload: false,
});

export const FONT_VARIABLES = `${sans.variable} ${mono.variable}`;
