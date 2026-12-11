// components/Site/Experience.tsx
// Desktop: gráfico de barras por período (um emprego por vez), com detalhe
// do período escolhido. Celular: linha do tempo vertical.

import { useEffect, useRef, useState } from "react";
import { track } from "../../lib/analytics";
import { EXPERIENCE, TIMELINE, type ExperienceMeta } from "../../lib/profile";
import { BUILD } from "../../lib/site";
import { useLocale } from "../../lib/useLocale";

const v = (name: string) => `var(--k-${name})`;

const X0 = 40;
const YEAR_W = 140;
const x = (year: number) => X0 + (year - TIMELINE.from) * YEAR_W;

/** Posição do "hoje": data do build (estável entre servidor e cliente). */
const nowYear = (() => {
  const d = BUILD.date ? new Date(`${BUILD.date}T12:00:00Z`) : new Date(Date.UTC(2026, 11, 11));
  const start = Date.UTC(d.getUTCFullYear(), 0, 1);
  const end = Date.UTC(d.getUTCFullYear() + 1, 0, 1);
  return Math.min(d.getUTCFullYear() + (d.getTime() - start) / (end - start), TIMELINE.to - 0.05);
})();

const JOBS = EXPERIENCE.filter((e) => e.kind === "role");
const DEGREE = EXPERIENCE.find((e) => e.kind === "education") as ExperienceMeta;

const FILL: Record<ExperienceMeta["tone"], string> = {
  current: v("acc"),
  ai: v("ai2"),
  data: v("dados"),
  web: v("hover"),
  education: "none",
};

/** idle = SSR/sem JS (tudo visível) · wait = escondido até entrar na tela · on = anima */
const useBarsReveal = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"idle" | "wait" | "on">("idle");
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight * 0.85) return;
    setState("wait");
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setState("on");
        io.disconnect();
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return { ref, cls: state === "wait" ? "k-bars-off" : state === "on" ? "k-bars-on" : "" };
};

const Chart = () => {
  const { t } = useLocale();
  const ex = t.experience;
  const [sel, setSel] = useState(0);
  const { ref, cls } = useBarsReveal();
  const job = JOBS[sel];
  const it = ex.items[job.id];
  const years = Array.from({ length: TIMELINE.to - TIMELINE.from }, (_, i) => TIMELINE.from + i);
  const nowX = x(nowYear);

  const pick = (i: number) => {
    if (i === sel) return;
    setSel(i);
    track("experience_select", { id: JOBS[i].id });
  };

  return (
    <div ref={ref} className="k-rv hidden md:block" style={{ background: v("layer"), padding: "28px 32px 0" }}>
      <div className={cls}>
        <svg role="img" aria-label={ex.chartAlt} viewBox="0 0 1200 200" className="block h-auto w-full overflow-visible">
          <defs>
            <pattern id="k-stp" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <rect width="5" height="12" style={{ fill: v("onacc"), opacity: 0.12 }} />
              <animateTransform
                attributeName="patternTransform"
                type="translate"
                from="0 0"
                to="12 0"
                dur="1s"
                repeatCount="indefinite"
                additive="sum"
              />
            </pattern>
          </defs>
          {years.map((y) => (
            <g key={y}>
              <line x1={x(y)} y1="24" x2={x(y)} y2="190" style={{ stroke: v("bsub") }} />
              <text x={x(y) + 6} y="18" className="k-yr">
                {y}
              </text>
            </g>
          ))}
          <text x="0" y="86" className="k-yr">
            {ex.axis.work}
          </text>
          <text x="0" y="162" className="k-yr">
            {ex.axis.education}
          </text>

          {JOBS.map((e, i) => {
            const j = ex.items[e.id];
            const x1 = x(e.start) + 1;
            const x2 = e.end === null ? nowX : x(e.end) - 1;
            const delay = (JOBS.length - 1 - i) * 0.22;
            const ink = e.tone === "current" ? v("onacc") : v("tx");
            return (
              <g
                key={e.id}
                className="k-job"
                role="button"
                tabIndex={0}
                aria-pressed={sel === i}
                aria-label={`${j.title}, ${j.org}, ${j.years}`}
                onMouseEnter={() => pick(i)}
                onFocus={() => pick(i)}
                onClick={() => pick(i)}
                onKeyDown={(ev) => {
                  if (ev.key === "Enter" || ev.key === " ") {
                    ev.preventDefault();
                    pick(i);
                  }
                }}
              >
                <rect
                  className={`k-seg${sel === i ? " k-seg-on" : ""}`}
                  x={x1}
                  y="44"
                  width={x2 - x1}
                  height="76"
                  style={{ fill: FILL[e.tone], animationDelay: `${delay}s` }}
                />
                {e.tone === "current" && (
                  <rect
                    className="k-seg"
                    x={x1}
                    y="44"
                    width={x2 - x1}
                    height="76"
                    pointerEvents="none"
                    style={{ fill: "url(#k-stp)", animationDelay: `${delay}s` }}
                  />
                )}
                <g className="k-jt" style={{ animationDelay: `${delay + 0.3}s` }}>
                  <text x={x1 + 10} y="68" style={{ fill: ink, fontWeight: 600, fontSize: 15 }}>
                    {j.org.replace(/ \(.*\)$/, "")}
                  </text>
                  <text x={x1 + 10} y="88" style={{ fill: ink, fontSize: 12 }}>
                    {j.title}
                  </text>
                  <text x={x1 + 10} y="108" className="k-mono" style={{ fill: ink, fontSize: 11, opacity: 0.85 }}>
                    {e.start} → {e.end ?? ex.now}
                  </text>
                </g>
              </g>
            );
          })}

          <rect
            className="k-seg"
            x={x(DEGREE.start) + 1}
            y="140"
            width={x(DEGREE.end as number) - x(DEGREE.start) - 2}
            height="36"
            style={{ fill: "none", stroke: v("tx2"), strokeDasharray: "5 4", animationDelay: "0.1s" }}
          />
          <text className="k-jt" x={x(DEGREE.start) + 10} y="163" style={{ fill: v("tx"), fontSize: 13, animationDelay: "0.4s" }}>
            {ex.items.degree.title} · {ex.items.degree.org} · {DEGREE.start} → {DEGREE.end}
          </text>

          <line x1={nowX} y1="24" x2={nowX} y2="190" style={{ stroke: v("acc"), strokeWidth: 1.5, strokeDasharray: "3 3" }} />
          <circle className="k-pulse" cx={nowX} cy="36" r="5" style={{ fill: v("acc") }} />
          <text x={nowX + 8} y="18" className="k-yr" style={{ fill: v("acc") }}>
            {ex.now}
          </text>
        </svg>
      </div>
      <div
        className="grid items-center gap-8"
        style={{
          gridTemplateColumns: "minmax(0, 1fr) auto",
          margin: "20px -32px 0",
          padding: "20px 32px",
          borderTop: `1px solid ${v("bsub")}`,
        }}
      >
        <div aria-live="polite">
          <p className="m-0 text-[16px]">
            <span className="font-semibold">{it.title}</span>{" "}
            <span style={{ color: v("tx2") }}>@ {it.org}</span> <span className="k-fig ml-2">{it.years}</span>
          </p>
          <p className="m-0 mt-1.5 text-[15px]" style={{ color: v("tx2") }}>
            {it.summary}
          </p>
        </div>
        <div className="k-fig flex gap-4">
          {(
            [
              ["web", ex.legend.web],
              ["data", ex.legend.data],
              ["ai", ex.legend.ai],
              ["current", ex.legend.current],
            ] as [ExperienceMeta["tone"], string][]
          ).map(([tone, label]) => (
            <span key={tone} className="inline-flex items-center gap-1.5">
              <span
                aria-hidden="true"
                className="inline-block h-2 w-3 box-border"
                style={{
                  background: FILL[tone],
                  border: tone === "web" ? `1px solid ${v("bstr")}` : undefined,
                }}
              />
              {label}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

/** Celular: do mais recente ao mais antigo, formação no ano em que começou. */
const ORDER = [...JOBS.slice(0, 4), DEGREE, ...JOBS.slice(4)];

const List = () => {
  const { t } = useLocale();
  const ex = t.experience;
  return (
    <ol
      className="m-0 list-none p-0 md:hidden"
      style={{ background: `linear-gradient(${v("bsub")}, ${v("bsub")}) 5px 8px / 2px calc(100% - 40px) no-repeat` }}
    >
      {ORDER.map((e) => {
        const it = ex.items[e.id];
        const current = e.tone === "current";
        return (
          <li key={e.id} className="k-rv relative pb-6 pl-7">
            <span
              aria-hidden="true"
              className={`absolute left-0 top-1 box-border h-3 w-3 rounded-full ${current ? "k-pulse" : ""}`}
              style={
                e.kind === "education"
                  ? { border: `1.5px dashed ${v("tx2")}` }
                  : { background: current ? v("acc") : v("tx2") }
              }
            />
            <p className="k-mono m-0 text-[12px]" style={{ color: current ? v("acc") : v("tx2") }}>
              {it.years}
            </p>
            <p className="m-0 mt-1 text-[15px] font-semibold">
              {it.title} <span className="font-normal" style={{ color: v("tx2") }}>· {it.org}</span>
            </p>
            {it.summary && (
              <p className="m-0 mt-1 text-[14px]" style={{ color: v("tx2") }}>
                {it.summary}
              </p>
            )}
          </li>
        );
      })}
    </ol>
  );
};

const Experience = () => {
  const { t } = useLocale();
  return (
    <section id="experience" className="k-section">
      <div className="k-head k-rv md:!mb-10">
        <h2 className="k-h2 k-cond">{t.experience.title}</h2>
        <p className="k-intro">
          <span className="hidden md:inline">{t.experience.intro}</span>
          <span className="md:hidden">{t.experience.introMobile}</span>
        </p>
      </div>
      <Chart />
      <List />
    </section>
  );
};

export default Experience;
