// components/Misc/TerminalDialog.component.tsx
// Easter egg: o terminal do renan.agent, escondido do layout. Abre com
// ` (crase) ou Ctrl/⌘+K, ou pelo botão discreto do rodapé. O código do
// terminal só é baixado na primeira abertura (next/dynamic, sem SSR).

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { track } from "../../lib/analytics";
import { useLocale } from "../../lib/useLocale";
import { Close, Diamond } from "../Icons";

const AgentTerminal = dynamic(
  () => import("./AgentTerminal.component").then((m) => m.AgentTerminal),
  { ssr: false, loading: () => <div className="h-[520px] rounded-xl bg-surface" /> },
);

const OPEN_EVENT = "renan:open-terminal";

/** Abre o terminal de qualquer lugar (ex.: botão do rodapé). */
export const openTerminal = (via = "button") =>
  window.dispatchEvent(new CustomEvent(OPEN_EVENT, { detail: via }));

let hintLogged = false;

export const TerminalDialog = () => {
  const { t, locale } = useLocale();
  const td = t.terminalDialog;
  const ref = useRef<HTMLDialogElement>(null);
  const [loaded, setLoaded] = useState(false);

  const open = useCallback((via: string) => {
    const dialog = ref.current;
    if (!dialog || dialog.open) return;
    setLoaded(true);
    dialog.showModal();
    track("terminal_open", { via });
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const typing = target?.closest("input, textarea, select, [contenteditable='true']");
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        open("shortcut");
      } else if (e.key === "`" && !typing && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        open("shortcut");
      }
    };
    const onEvent = (e: Event) => open(String((e as CustomEvent).detail ?? "button"));

    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_EVENT, onEvent);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_EVENT, onEvent);
    };
  }, [open]);

  // Pista para quem abre o DevTools.
  useEffect(() => {
    if (hintLogged) return;
    hintLogged = true;
    console.info(`%c${td.consoleHint}`, "color:#4F46E5;font-weight:600;font-size:12px");
  }, [td.consoleHint]);

  return (
    <dialog
      ref={ref}
      aria-labelledby="terminal-dialog-title"
      className="terminal-dialog theme-dark"
      onClick={(e) => {
        // clique no backdrop (fora do conteúdo) fecha
        if (e.target === e.currentTarget) ref.current?.close();
      }}
    >
      <div className="overflow-hidden rounded-2xl border border-line bg-bg text-fg shadow-2xl">
        <div className="flex items-start justify-between gap-4 px-5 pb-3 pt-4">
          <div className="min-w-0">
            <p id="terminal-dialog-title" className="flex items-center gap-2 text-[15px] font-semibold">
              <Diamond size={10} className="text-accent" />
              {td.title}
            </p>
            <p className="mt-0.5 text-[13px] text-fg-3">{td.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={() => ref.current?.close()}
            aria-label={td.close}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-fg-2 transition-colors hover:bg-surface-2 hover:text-fg"
          >
            <Close size={18} />
          </button>
        </div>
        <div className="px-3 pb-3">
          {loaded && <AgentTerminal key={locale} autoFocus />}
        </div>
      </div>
    </dialog>
  );
};

export default TerminalDialog;
