// lib/useTheme.ts
// Tema escuro por padrão; o claro fica salvo no localStorage. O atributo
// data-theme do <html> já vem certo do script em _document (sem flash) e é
// a fonte da verdade: o hook só lê e escreve nele.

import { useCallback, useSyncExternalStore } from "react";
import { track } from "./analytics";

export type Theme = "dark" | "light";

const read = (): Theme =>
  document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";

const subscribe = (cb: () => void) => {
  const mo = new MutationObserver(cb);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => mo.disconnect();
};

export const useTheme = () => {
  const theme = useSyncExternalStore<Theme>(subscribe, read, () => "dark");

  const setTheme = useCallback((next: Theme) => {
    document.documentElement.setAttribute("data-theme", next);
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", next === "light" ? "#FFFFFF" : "#161616");
    try {
      localStorage.setItem("theme", next);
    } catch {
      // modo privado: o tema vale só para esta visita
    }
    track("theme_toggle", { theme: next });
  }, []);

  return { theme, setTheme };
};
