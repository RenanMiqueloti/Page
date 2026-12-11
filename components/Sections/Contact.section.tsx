// components/Sections/Contact.section.tsx — contato (id="contact")
// Card de CTA em índigo: e-mail com copiar, envio direto e redes.
// Texto sobre o índigo: branco (6.3:1) e índigo-100 #E0E7FF (5.1:1).

import { useEffect, useState } from "react";
import { track } from "../../lib/analytics";
import { mailto, PERSON } from "../../lib/site";
import { useT } from "../../lib/useLocale";
import { ArrowRight, ArrowUpRight, Check, Copy, Diamond, Github, Linkedin } from "../Icons";

const SOCIALS = [
  { label: "LinkedIn", href: PERSON.linkedin, Icon: Linkedin, size: 15 },
  { label: "GitHub", href: PERSON.github, Icon: Github, size: 16 },
];

const Contact = () => {
  const t = useT();
  const c = t.contact;
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const id = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(id);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(PERSON.email);
      setCopied(true);
      track("contact_email_copy");
    } catch {
      window.location.href = mailto();
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-title" className="py-16 sm:py-24">
      <div className="container-page">
        <div className="reveal relative overflow-hidden rounded-[28px] bg-accent px-6 py-12 text-white shadow-[0_30px_60px_-30px_rgb(79_70_229/0.6)] sm:px-12 sm:py-16">
          {/* Losango da marca, grande e vazado, como textura */}
          <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 hidden text-white/10 md:block">
            <Diamond size={420} />
          </div>
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-32 right-40 hidden text-white/[0.06] md:block">
            <Diamond size={260} />
          </div>

          <div className="relative max-w-2xl">
            <p className="inline-flex items-center rounded-full bg-white/15 px-3 py-1 text-[13px] font-medium text-white">
              {c.eyebrow}
            </p>
            <h2
              id="contact-title"
              className="mt-5 text-[clamp(2.3rem,5.4vw,3.9rem)] font-semibold leading-[1.02] tracking-display"
            >
              {c.title}
            </h2>
            <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-[#E0E7FF]">{c.body}</p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-stretch">
              <div className="flex min-h-[52px] flex-1 items-center justify-between gap-3 rounded-full bg-white pl-5 pr-1.5 text-fg">
                <span className="min-w-0 truncate font-mono text-[13.5px] sm:text-[15px]">{PERSON.email}</span>
                <button
                  type="button"
                  onClick={copy}
                  aria-label={c.copyLabel}
                  className="inline-flex min-h-[40px] min-w-[40px] shrink-0 items-center justify-center gap-1.5 rounded-full bg-accent-soft px-3 text-[13px] font-medium text-accent transition-colors hover:bg-[#E0E7FF] sm:px-3.5"
                >
                  {copied ? <Check /> : <Copy />}
                  {/* no celular só o ícone, para o e-mail caber inteiro */}
                  <span aria-live="polite" className="sr-only sm:not-sr-only">
                    {copied ? c.copied : c.copy}
                  </span>
                </button>
              </div>
              <a
                href={mailto(t.hero.emailSubject)}
                onClick={() => track("contact_email_click", { from: "contact" })}
                className="btn group min-h-[52px] bg-fg px-6 text-white hover:bg-black"
              >
                {c.ctaEmail}
                <ArrowRight className="transition-transform group-hover:translate-x-0.5" />
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-2 gap-y-3 text-[14px] text-[#E0E7FF]">
              <span className="mr-1">{c.elsewhere}</span>
              {SOCIALS.map(({ label, href, Icon, size }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer me"
                  onClick={() => track("social_click", { network: label, from: "contact" })}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-white/30 px-3.5 font-medium text-white transition-colors hover:bg-white/10"
                >
                  <Icon size={size} />
                  {label}
                  <ArrowUpRight size={14} className="opacity-70" />
                  <span className="sr-only">({t.a11y.newTab})</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
