import { createContext, ReactNode, useCallback, useContext, useMemo } from "react";
import { useRouter } from "next/router";
import {
  DEFAULT_LOCALE,
  fromRouterLocale,
  Locale,
  MESSAGES,
  Messages,
  toRouterLocale,
} from "./i18n";

const persistLocaleCookie = (routerLocale: string) => {
  if (typeof document === "undefined") return;
  const maxAge = 60 * 60 * 24 * 365;
  const secure = location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `NEXT_LOCALE=${routerLocale}; Path=/; Max-Age=${maxAge}; SameSite=Lax${secure}`;
};

type Ctx = {
  locale: Locale;
  setLocale: (l: Locale) => void;
  toggle: () => void;
  t: Messages;
};

const LocaleContext = createContext<Ctx | null>(null);

export const LocaleProvider = ({ children }: { children: ReactNode }) => {
  const router = useRouter();
  const locale = fromRouterLocale(router.locale);

  const setLocale = useCallback(
    (l: Locale) => {
      const target = toRouterLocale(l);
      persistLocaleCookie(target);
      router.push(router.asPath, router.asPath, { locale: target, scroll: false });
    },
    [router],
  );

  const toggle = useCallback(
    () => setLocale(locale === "pt" ? "en" : "pt"),
    [locale, setLocale],
  );

  const value = useMemo<Ctx>(
    () => ({ locale, setLocale, toggle, t: MESSAGES[locale] }),
    [locale, setLocale, toggle],
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
};

export const useLocale = (): Ctx => {
  const ctx = useContext(LocaleContext);
  if (!ctx) {
    return {
      locale: DEFAULT_LOCALE,
      setLocale: () => {},
      toggle: () => {},
      t: MESSAGES[DEFAULT_LOCALE],
    };
  }
  return ctx;
};

export const useT = (): Messages => useLocale().t;
