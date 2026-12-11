// components/Navigation/Footer.nav.tsx
// Rodapé: carimbo do build (commit + data do deploy — o mesmo valor vai na
// meta `build` do <head>) e a pista discreta do terminal secreto.

import { BUILD, PERSON } from "../../lib/site";
import { useT } from "../../lib/useLocale";
import { Terminal } from "../Icons";
import { openTerminal } from "../Misc/TerminalDialog.component";

const Footer = () => {
  const t = useT();
  const year = BUILD.date ? BUILD.date.slice(0, 4) : "";
  const [before, after] = t.footer.secret.split("{key}");

  return (
    <footer className="pb-10">
      <div className="container-page flex flex-col gap-4 border-t border-line pt-8 text-[13px] text-fg-3 md:flex-row md:items-center md:justify-between">
        <p>
          © {year} {PERSON.name}
        </p>
        <p className="font-mono text-[12px]">
          {t.footer.build} <span className="text-fg-2">{BUILD.sha}</span>
          {BUILD.date && (
            <>
              {" "}
              · {t.footer.updated} <time dateTime={BUILD.date}>{BUILD.date}</time>
            </>
          )}
        </p>
        <button
          type="button"
          onClick={() => openTerminal("footer")}
          title={t.footer.openTerminal}
          className="inline-flex min-h-[44px] items-center gap-2 self-start rounded-full text-fg-3 transition-colors hover:text-fg md:self-auto"
        >
          <Terminal size={15} />
          <span>
            {before}
            <kbd>`</kbd>
            {after}
          </span>
        </button>
      </div>
    </footer>
  );
};

export default Footer;
