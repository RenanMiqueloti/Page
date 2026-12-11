/** @type {import('tailwindcss').Config} */

// Tokens vivem em styles/globals.css (:root) como canais RGB, para que
// utilitários com opacidade (`bg-accent/10`, `border-line/60`) funcionem.
// `.theme-dark` redefine os mesmos tokens (usado só no terminal easter egg).
const token = (name) => `rgb(var(--${name}) / <alpha-value>)`;

module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./lib/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: token("bg"),
        surface: token("surface"),
        "surface-2": token("surface-2"),
        line: token("line"),
        "line-strong": token("line-strong"),
        fg: token("fg"),
        "fg-2": token("fg-2"),
        "fg-3": token("fg-3"),
        accent: token("accent"),
        "accent-strong": token("accent-strong"),
        "accent-soft": token("accent-soft"),
        "accent-ink": token("accent-ink"),
        success: token("success"),
        "success-dot": token("success-dot"),
        warn: token("warn"),
        danger: token("danger"),
      },
      fontFamily: {
        sans: [
          "var(--font-geist-sans)",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "sans-serif",
        ],
        mono: [
          "var(--font-geist-mono)",
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "Consolas",
          "monospace",
        ],
      },
      maxWidth: {
        page: "75rem",
      },
      letterSpacing: {
        display: "-0.04em",
      },
    },
  },
  plugins: [],
};
