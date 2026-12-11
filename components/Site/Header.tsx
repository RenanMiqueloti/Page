// components/Site/Header.tsx
// Marca, seções, tema (Escuro/Claro) e idioma (PT/EN).

import Link from "next/link";
import { useRouter } from "next/router";
import { track } from "../../lib/analytics";
import { toRouterLocale, type Locale } from "../../lib/i18n";
import type { SectionId } from "../../lib/profile";
import { PERSON } from "../../lib/site";
import { useLocale } from "../../lib/useLocale";
import { useTheme } from "../../lib/useTheme";

const LINKS: SectionId[] = ["projects", "experience", "skills", "contact"];

const LocaleSwitch = () => {
  const router = useRouter();
  const { locale, setLocale, t } = useLocale();
  const options: Locale[] = ["pt", "en"];

  return (
    <div className="k-mono flex items-center gap-2 text-[13px]" style={{ color: "var(--k-tx2)" }}>
      {options.map((l, i) => {
        const label = l === "pt" ? "PT" : "EN";
        const node =
          l === locale ? (
            <span key={l} aria-current="true" style={{ color: "var(--k-tx)" }}>
              {label}
            </span>
          ) : (
            <Link
              key={l}
              href={router.asPath}
              locale={toRouterLocale(l)}
              hrefLang={l === "en" ? "en" : "pt-BR"}
              scroll={false}
              aria-label={t.a11y.switchLocale}
              onClick={(e) => {
                e.preventDefault();
                track("locale_toggle", { from: locale, to: l });
                setLocale(l);
              }}
              className="inline-flex min-h-[40px] items-center no-underline"
            >
              {label}
            </Link>
          );
        return i === 0 ? (
          <span key={l} className="contents">
            {node}
            <span aria-hidden="true">/</span>
          </span>
        ) : (
          node
        );
      })}
    </div>
  );
};

const ThemeSwitch = () => {
  const { t } = useLocale();
  const { theme, setTheme } = useTheme();
  return (
    <div role="group" aria-label={t.a11y.theme} className="flex">
      <button type="button" className="k-sw" aria-pressed={theme === "dark"} onClick={() => setTheme("dark")}>
        {t.a11y.dark}
      </button>
      <button type="button" className="k-sw" aria-pressed={theme === "light"} onClick={() => setTheme("light")}>
        {t.a11y.light}
      </button>
    </div>
  );
};

const Header = ({ active }: { active?: string | null }) => {
  const { t } = useLocale();

  return (
    <>
      <a
        href="#main"
        className="sr-only z-[60] px-4 py-2 text-sm focus:not-sr-only focus:fixed focus:left-4 focus:top-3"
        style={{ background: "var(--k-acc)", color: "var(--k-onacc)" }}
      >
        {t.a11y.skipToContent}
      </a>
      <header
        className="no-print flex min-h-[64px] flex-wrap items-center justify-between gap-4 text-[14px]"
        style={{ borderBottom: "1px solid var(--k-bsub)" }}
      >
        <a href="#about" className="font-semibold no-underline" aria-label={`${PERSON.name}, ${t.a11y.home}`}>
          {PERSON.name}
        </a>
        <nav aria-label={t.a11y.primaryNav} className="hidden flex-wrap gap-8 md:flex">
          {LINKS.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? "true" : undefined}
              onClick={() => track("nav_click", { section: id })}
              className="no-underline"
              style={active === id ? { color: "var(--k-acc)" } : undefined}
            >
              {t.header.nav[id]}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-4 md:gap-6">
          <ThemeSwitch />
          <LocaleSwitch />
        </div>
      </header>
    </>
  );
};

export default Header;
