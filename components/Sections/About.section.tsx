// components/Sections/About.section.tsx — hero em bento (id="about")
// Quem é, o que faz e um CTA claro no card principal; foto e fatos rápidos
// nos tiles ao redor — tudo o que um recrutador procura em 5 segundos.

import Image from "next/image";
import { type CSSProperties, useEffect, useState } from "react";
import { track } from "../../lib/analytics";
import { mailto, PERSON } from "../../lib/site";
import { useLocale } from "../../lib/useLocale";
import { ArrowRight, Clock, Github, Linkedin, MapPin } from "../Icons";

const delay = (ms: number) => ({ "--enter-delay": `${ms}ms` }) as CSSProperties;

// Horário de São Paulo, só no cliente (SSR mostra "--:--"): sem mismatch.
const LocalTime = ({ label }: { label: string }) => {
  const [time, setTime] = useState("");

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("pt-BR", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "America/Sao_Paulo",
    });
    const tick = () => setTime(fmt.format(new Date()));
    const first = setTimeout(tick, 0);
    const id = setInterval(tick, 30_000);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, []);

  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-surface px-3 py-1.5 text-fg-2 shadow-[var(--shadow-card)]">
      <Clock size={14} className="text-accent" />
      <span className="sr-only">{label}:</span>
      <time className="font-mono tabular-nums text-fg">{time || "--:--"}</time>
      <span className="text-fg-3">GMT-3</span>
    </span>
  );
};

const About = () => {
  const { t } = useLocale();
  const h = t.hero;

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="pb-4 pt-[calc(var(--header-h)+1.25rem)] sm:pt-[calc(var(--header-h)+2rem)]"
    >
      <div className="container-page grid gap-4 sm:grid-cols-2 lg:grid-cols-12">
        {/* Card principal */}
        <div className="card flex flex-col justify-between gap-10 p-7 sm:col-span-2 sm:p-10 lg:col-span-8">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface-2 px-3 py-1 text-[13px] font-medium text-success">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="status-ping absolute inline-flex h-full w-full rounded-full bg-success-dot" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-success-dot" />
              </span>
              {h.status}
            </p>

            {/* h1 e lead sem animação de entrada: são o LCP e pintam no 1º frame */}
            <h1
              id="about-title"
              className="mt-6 text-[clamp(2.6rem,6.4vw,4.6rem)] font-semibold leading-[0.98] tracking-display text-fg"
            >
              {PERSON.name}
            </h1>
            <p className="mt-5 max-w-[37rem] text-[clamp(1.1rem,1.8vw,1.3rem)] leading-[1.5] text-fg-2">
              <strong className="font-semibold text-fg">{h.role}</strong> {h.lead}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={mailto(h.emailSubject)}
              onClick={() => track("contact_email_click", { from: "hero" })}
              className="btn-primary group"
            >
              {h.ctaEmail}
              <ArrowRight className="transition-transform group-hover:translate-x-0.5" />
            </a>
            <a href="#projects" className="btn-secondary">
              {h.ctaProjects}
            </a>
            <span aria-hidden="true" className="mx-1 hidden h-6 w-px bg-line sm:block" />
            <a
              href={PERSON.linkedin}
              target="_blank"
              rel="noopener noreferrer me"
              aria-label={`LinkedIn (${t.a11y.newTab})`}
              onClick={() => track("social_click", { network: "LinkedIn", from: "hero" })}
              className="btn-icon"
            >
              <Linkedin size={16} />
            </a>
            <a
              href={PERSON.github}
              target="_blank"
              rel="noopener noreferrer me"
              aria-label={`GitHub (${t.a11y.newTab})`}
              onClick={() => track("social_click", { network: "GitHub", from: "hero" })}
              className="btn-icon"
            >
              <Github size={17} />
            </a>
          </div>
        </div>

        {/* Foto */}
        <div
          className="card enter flex min-h-[320px] flex-col items-center justify-between gap-6 overflow-hidden bg-accent-soft p-6 sm:col-span-2 lg:col-span-4"
          style={delay(80)}
        >
          <div className="flex flex-1 items-center justify-center pt-2">
            <Image
              src="/assets/avatar.png"
              alt={h.photoAlt}
              width={520}
              height={520}
              sizes="(min-width: 1024px) 248px, 216px"
              loading="eager"
              className="h-[216px] w-[216px] rounded-full object-cover shadow-[0_24px_48px_-24px_rgb(79_70_229/0.55)] ring-4 ring-surface lg:h-[248px] lg:w-[248px]"
            />
          </div>
          <div className="flex w-full flex-wrap items-center justify-center gap-2 text-[13px]">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-surface px-3 py-1.5 text-fg-2 shadow-[var(--shadow-card)]">
              <MapPin size={14} className="text-accent" />
              {h.location}
            </span>
            <LocalTime label={h.localTime} />
          </div>
        </div>

        {/* Fatos rápidos */}
        {h.tiles.map((tile, i) => (
          <div key={tile.label} className="card enter p-5 sm:p-6 lg:col-span-3" style={delay(140 + i * 40)}>
            <p className="label">{tile.label}</p>
            {tile.big ? (
              <p className="mt-3 text-[2.25rem] font-semibold leading-none tracking-tight text-fg">{tile.value}</p>
            ) : (
              <p className="mt-3 text-[16px] font-semibold leading-snug text-fg">{tile.value}</p>
            )}
            <p className="mt-2 text-[14px] leading-snug text-fg-2">{tile.detail}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default About;
