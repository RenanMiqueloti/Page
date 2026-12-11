// components/Site/Contact.tsx
// Contato + rodapé, com a pista do terminal secreto.

import { track } from "../../lib/analytics";
import { BUILD, PERSON } from "../../lib/site";
import { useLocale } from "../../lib/useLocale";
import { openTerminal } from "../Misc/TerminalDialog.component";

const v = (name: string) => `var(--k-${name})`;

const Contact = () => {
  const { t } = useLocale();
  const [before, after] = t.footer.secret.split("{key}");
  const links = [
    { id: "email", label: PERSON.email, href: `mailto:${PERSON.email}`, ar: "→", primary: true },
    { id: "linkedin", label: "LinkedIn", href: PERSON.linkedin, ar: "↗" },
    { id: "github", label: "GitHub", href: PERSON.github, ar: "↗" },
  ];

  return (
    <footer id="contact" style={{ background: v("layer"), borderTop: `1px solid ${v("bsub")}` }}>
      <div className="k-wrap grid items-end gap-10 pb-8 pt-16 md:grid-cols-2 md:gap-12 md:pt-24">
        <div>
          <h2 className="k-h2 k-cond k-rv md:!text-[clamp(64px,8vw,112px)]">
            {t.contact.title}
            <span style={{ color: v("acc") }}>.</span>
          </h2>
          <p className="m-0 mt-6 max-w-[460px] text-[16px] leading-normal" style={{ color: v("tx2") }}>
            {t.contact.body}
          </p>
        </div>
        <div className="k-rv flex flex-col gap-px">
          {links.map((l) => (
            <a
              key={l.id}
              href={l.href}
              className={`k-btn ${l.primary ? "k-primary" : ""}`}
              {...(l.primary ? {} : { target: "_blank", rel: "noopener noreferrer me" })}
              onClick={() => track("contact_click", { channel: l.id })}
            >
              <span className="break-all">{l.label}</span>
              <span className="k-ar" aria-hidden="true">
                {l.ar}
              </span>
            </a>
          ))}
        </div>
        <div
          className="k-mono flex flex-wrap justify-between gap-4 pt-4 text-[12px] md:col-span-2 md:mt-8"
          style={{ borderTop: `1px solid ${v("bsub")}`, color: v("tx3") }}
        >
          <span>
            © {BUILD.date ? BUILD.date.slice(0, 4) : "2026"} {PERSON.name}
          </span>
          <button
            type="button"
            onClick={() => openTerminal("footer")}
            title={t.footer.openTerminal}
            className="inline-flex min-h-[32px] items-center bg-transparent p-0 text-inherit hover:text-[color:var(--k-tx)]"
          >
            {before}
            <kbd className="mx-1">`</kbd>
            {after}
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Contact;
