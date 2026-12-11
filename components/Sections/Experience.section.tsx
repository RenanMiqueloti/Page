// components/Sections/Experience.section.tsx — trajetória (id="experience")
// Linha do tempo em formato de gráfico (como spans de um trace): cada vínculo
// é uma barra; papéis são barras filhas; o que está em andamento vai até hoje.

import type { CSSProperties } from "react";
import { EXPERIENCE, TIMELINE, yearFraction, type ExperienceMeta } from "../../lib/profile";
import { BUILD } from "../../lib/site";
import { useT } from "../../lib/useLocale";
import { SectionHeading } from "../Misc/SectionHeading.component";

const SPAN = TIMELINE.to - TIMELINE.from;
const pct = (year: number) => `${(((year - TIMELINE.from) / SPAN) * 100).toFixed(3)}%`;
const YEARS = Array.from({ length: SPAN }, (_, i) => TIMELINE.from + i);

// Linhas verticais a cada ano, em CSS puro.
const GRID: CSSProperties = {
  backgroundImage: "linear-gradient(to right, rgb(var(--line)) 1px, transparent 1px)",
  backgroundSize: `calc(100% / ${SPAN}) 100%`,
};

const Bar = ({ e, now }: { e: ExperienceMeta; now: number }) => {
  const end = e.end ?? now;
  const style: CSSProperties = { left: pct(e.start), width: `calc(${pct(end)} - ${pct(e.start)})` };

  if (e.kind === "group") {
    return <span className="absolute top-1/2 h-1 -translate-y-1/2 rounded-full bg-line-strong" style={style} />;
  }
  if (e.kind === "education") {
    return (
      <span
        className="absolute top-1/2 h-3 -translate-y-1/2 rounded-full border border-dashed border-fg-3/70 bg-surface"
        style={style}
      />
    );
  }
  const current = e.end === null;
  return (
    <span
      className={`absolute top-1/2 h-3 -translate-y-1/2 rounded-full ${current ? "bg-accent shadow-[0_4px_14px_-2px_rgb(var(--accent)/0.55)]" : "bg-fg-3/35"}`}
      style={style}
    >
      {current && (
        <span className="absolute -right-1 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full border-[3px] border-surface bg-accent" />
      )}
    </span>
  );
};

const Experience = () => {
  const t = useT();
  const x = t.experience;
  const now = Math.min(yearFraction(BUILD.date), TIMELINE.to);
  const nowLeft = pct(now);

  return (
    <section id="experience" aria-labelledby="experience-title" className="py-16 sm:py-24">
      <div className="container-page">
        <SectionHeading id="experience" eyebrow={x.eyebrow} title={x.title} intro={x.intro} />

        <div className="card reveal mt-10 overflow-hidden">
          {/* Cabeçalho: legenda + eixo de anos */}
          <div className="grid border-b border-line bg-surface-2/60 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)]">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 px-5 py-3.5 text-[12.5px] text-fg-2 sm:px-6">
              <span className="inline-flex items-center gap-2">
                <span aria-hidden="true" className="h-2.5 w-5 rounded-full bg-accent" />
                {x.legend.current}
              </span>
              <span className="inline-flex items-center gap-2">
                <span aria-hidden="true" className="h-2.5 w-5 rounded-full bg-fg-3/35" />
                {x.legend.past}
              </span>
              <span className="inline-flex items-center gap-2">
                <span aria-hidden="true" className="h-2.5 w-5 rounded-full border border-dashed border-fg-3/70" />
                {x.legend.education}
              </span>
              <span className="inline-flex items-center gap-2">
                <span aria-hidden="true" className="h-3.5 w-0.5 rounded-full bg-accent" />
                {x.now}
              </span>
            </div>
            <div aria-hidden="true" className="relative mx-5 h-10 border-t border-line sm:mx-6 lg:border-l lg:border-t-0">
              {YEARS.map((y, i) => (
                <span
                  key={y}
                  className={`absolute top-1/2 -translate-y-1/2 pl-1.5 font-mono text-[11px] text-fg-3 ${i % 2 ? "hidden sm:inline" : ""}`}
                  style={{ left: pct(y) }}
                >
                  {y}
                </span>
              ))}
              <span className="absolute bottom-0 top-0 w-0.5 rounded-full bg-accent" style={{ left: nowLeft }} />
            </div>
          </div>

          <ol>
            {EXPERIENCE.map((e) => {
              const it = x.items[e.id];
              const isGroup = e.kind === "group";
              return (
                <li
                  key={e.id}
                  className={`grid border-b border-line last:border-b-0 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] ${isGroup ? "bg-surface-2/40" : ""}`}
                >
                  <div className={`flex gap-3 px-5 pt-4 sm:px-6 lg:pb-4 ${e.depth ? "lg:pl-10" : ""}`}>
                    {e.depth === 1 && (
                      <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 rounded-full border-2 border-line-strong" />
                    )}
                    <div className="min-w-0">
                      <p className="flex flex-wrap items-baseline gap-x-1.5">
                        <span className={`text-fg ${isGroup ? "text-[14px] font-semibold" : "text-[15px] font-semibold"}`}>
                          {it.title}
                        </span>
                        <span className="text-[14px] text-fg-2">{e.kind === "role" ? `@ ${it.org}` : `· ${it.org}`}</span>
                      </p>
                      <p className="mt-0.5 font-mono text-[12px] text-fg-3">
                        {e.start} — {e.end ?? x.present}
                      </p>
                      {it.summary && <p className="mt-1.5 max-w-[34rem] text-[14px] leading-relaxed text-fg-2">{it.summary}</p>}
                    </div>
                  </div>

                  <div aria-hidden="true" className="relative mx-5 h-10 sm:mx-6 lg:h-auto lg:border-l lg:border-line">
                    <div className="absolute inset-0 opacity-70" style={GRID} />
                    <span className="absolute bottom-0 top-0 w-px bg-accent/40" style={{ left: nowLeft }} />
                    <Bar e={e} now={now} />
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
};

export default Experience;
