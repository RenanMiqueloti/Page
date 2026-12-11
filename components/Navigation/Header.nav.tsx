// components/Navigation/Header.nav.tsx
// Header fixo: marca, navegação em pílula com scroll-spy, PT/EN, CTA de
// contato e menu mobile.

import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useId, useRef, useState } from "react";
import { track } from "../../lib/analytics";
import { toRouterLocale, type Locale } from "../../lib/i18n";
import type { SectionId } from "../../lib/profile";
import { PERSON } from "../../lib/site";
import { useLocale } from "../../lib/useLocale";
import { Close, Diamond, Menu } from "../Icons";

type Props = { active?: string | null };

const LINKS: SectionId[] = ["projects", "experience", "skills"];
const MOBILE_LINKS: SectionId[] = ["projects", "experience", "skills", "contact"];

export const Logo = () => (
  <span
    aria-hidden="true"
    className="grid h-8 w-8 place-items-center rounded-[10px] bg-accent text-accent-ink shadow-[0_1px_2px_rgb(79_70_229/0.35),inset_0_1px_0_rgb(255_255_255/0.2)]"
  >
    <Diamond size={11} />
  </span>
);

const LocaleSwitch = () => {
  const router = useRouter();
  const { locale, setLocale, t } = useLocale();
  const options: Locale[] = ["pt", "en"];

  return (
    <div className="flex items-center rounded-full border border-line bg-surface p-0.5 text-[12px] font-medium shadow-[var(--shadow-card)]">
      {options.map((l) => {
        const label = l === "pt" ? "PT" : "EN";
        if (l === locale) {
          return (
            <span key={l} aria-current="true" className="rounded-full bg-fg px-2.5 py-1 text-surface">
              {label}
            </span>
          );
        }
        return (
          <Link
            key={l}
            href={router.asPath}
            locale={toRouterLocale(l)}
            hrefLang={l === "en" ? "en" : "pt-BR"}
            scroll={false}
            aria-label={`${label} — ${t.a11y.switchLocale}`}
            onClick={(e) => {
              e.preventDefault();
              track("locale_toggle", { from: locale, to: l });
              setLocale(l);
            }}
            className="rounded-full px-2.5 py-1 text-fg-3 transition-colors hover:text-fg"
          >
            {label}
          </Link>
        );
      })}
    </div>
  );
};

const Header = ({ active }: Props) => {
  const { t } = useLocale();
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <a
        href="#main"
        className="sr-only z-[60] rounded-full bg-accent px-4 py-2 text-sm font-medium text-accent-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-3"
      >
        {t.a11y.skipToContent}
      </a>

      <header className="no-print fixed inset-x-0 top-0 z-50 border-b border-line/70 bg-bg/90">
        <div className="container-page flex h-[var(--header-h)] items-center justify-between gap-4">
          <a href="#about" aria-label={`${PERSON.name} — ${t.a11y.home}`} className="flex items-center gap-2.5">
            <Logo />
            <span className="text-[15px] font-semibold tracking-tight text-fg">{PERSON.name}</span>
          </a>

          <nav
            aria-label={t.a11y.primaryNav}
            className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-0.5 rounded-full border border-line bg-surface p-1 shadow-[var(--shadow-card)] md:flex"
          >
            {LINKS.map((id) => {
              const isActive = active === id;
              return (
                <a
                  key={id}
                  href={`#${id}`}
                  aria-current={isActive ? "true" : undefined}
                  onClick={() => track("nav_click", { section: id })}
                  className={`rounded-full px-4 py-1.5 text-[14px] transition-colors ${isActive ? "bg-surface-2 font-medium text-fg" : "text-fg-2 hover:text-fg"}`}
                >
                  {t.header.nav[id]}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <LocaleSwitch />
            <a
              href="#contact"
              onClick={() => track("nav_click", { section: "contact" })}
              className="btn-primary hidden min-h-[38px] px-4 text-[14px] sm:inline-flex"
            >
              {t.header.cta}
            </a>
            <button
              ref={buttonRef}
              type="button"
              aria-expanded={open}
              aria-controls={menuId}
              aria-label={open ? t.a11y.closeMenu : t.a11y.openMenu}
              onClick={() => setOpen((v) => !v)}
              className="btn-icon md:hidden"
            >
              {open ? <Close size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        <nav id={menuId} aria-label={t.a11y.primaryNav} hidden={!open} className="border-t border-line bg-surface md:hidden">
          <div className="container-page py-2">
            {MOBILE_LINKS.map((id) => (
              <a
                key={id}
                href={`#${id}`}
                aria-current={active === id ? "true" : undefined}
                onClick={() => {
                  track("nav_click", { section: id });
                  setOpen(false);
                }}
                className={`flex min-h-[48px] items-center justify-between border-b border-line text-[16px] last:border-b-0 ${active === id ? "font-medium text-fg" : "text-fg-2"}`}
              >
                {t.header.nav[id]}
                {active === id && <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />}
              </a>
            ))}
          </div>
        </nav>
      </header>
    </>
  );
};

export default Header;
