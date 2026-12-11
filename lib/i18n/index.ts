// lib/i18n — mensagens tipadas por locale, sem lib de i18n.
// ~200 chaves não justificam runtime extra; o type-checker garante paridade
// PT/EN (uma chave faltando em qualquer locale quebra o `tsc`).

import { en } from "./en";
import { pt } from "./pt";
import type { Locale, Messages } from "./types";

export type { Locale, Messages, TerminalMessages } from "./types";

export const DEFAULT_LOCALE: Locale = "pt";

export const MESSAGES: Record<Locale, Messages> = { pt, en };

/** Locale do Next router (pt-BR | en) → locale interno (pt | en). */
export const fromRouterLocale = (l: string | undefined): Locale =>
  l === "en" ? "en" : DEFAULT_LOCALE;

/** Locale interno → locale do Next router. */
export const toRouterLocale = (l: Locale): string => (l === "en" ? "en" : "pt-BR");

/** Interpolação mínima: format("oi {nome}", { nome: "Renan" }). */
export const format = (template: string, vars: Record<string, string | number>) =>
  template.replace(/\{(\w+)\}/g, (_, k: string) => String(vars[k] ?? `{${k}}`));
