// components/Site/Projects.tsx
// Cada card tem uma figura animada que mostra como o projeto funciona.
// Todas as animações são CSS/SMIL e param com prefers-reduced-motion.

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { track } from "../../lib/analytics";
import { MCP_TOOLS, PROVIDERS, projectById, type ProjectId } from "../../lib/profile";
import { PERSON } from "../../lib/site";
import { useLocale } from "../../lib/useLocale";

const v = (name: string) => `var(--k-${name})`;

const reducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Conta de 0 até `to` quando o elemento entra na tela. */
const useCountUp = (to: number) => {
  const ref = useRef<HTMLDivElement>(null);
  const [n, setN] = useState(to);
  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion() || typeof IntersectionObserver === "undefined") return;
    let timer: ReturnType<typeof setInterval> | undefined;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        let i = 0;
        setN(0);
        timer = setInterval(() => {
          i += 1;
          setN(i);
          if (i >= to && timer) clearInterval(timer);
        }, 55);
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      if (timer) clearInterval(timer);
    };
  }, [to]);
  return { ref, n };
};

const Tags = ({ items }: { items: string[] }) => (
  <ul className="k-tags">
    {items.map((x) => (
      <li key={x} className="k-tag">
        {x}
      </li>
    ))}
  </ul>
);

const Status = ({ id, featured }: { id: ProjectId; featured?: boolean }) => {
  const { t } = useLocale();
  const p = projectById(id);
  const live = p.kind === "demo";
  return (
    <p className={`k-label ${live ? "k-acc" : ""}`}>
      {live && (
        <span className="k-pulse" aria-hidden="true">
          ●{" "}
        </span>
      )}
      {featured ? `${t.projects.featured} · ` : ""}
      {t.projects.kind[p.kind]}
    </p>
  );
};

const ProjectLink = ({ id, big }: { id: ProjectId; big?: boolean }) => {
  const { t } = useLocale();
  const p = projectById(id);
  if (!p.url || p.kind === "soon") return null;
  const label = p.kind === "demo" ? t.projects.cta.demo : t.projects.cta.code;
  const onClick = () => track("project_click", { project: id, kind: p.kind });
  if (big) {
    return (
      <a
        href={p.url}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClick}
        className="k-btn k-primary mt-7 self-start sm:min-w-[220px]"
      >
        <span>
          {label}
          <span className="sr-only"> ({t.a11y.newTab})</span>
        </span>
        <span className="k-ar" aria-hidden="true">
          ↗
        </span>
      </a>
    );
  }
  return (
    <a href={p.url} target="_blank" rel="noopener noreferrer" onClick={onClick} className="k-lk mt-4 self-start">
      {label} <span aria-hidden="true">↗</span>
      <span className="sr-only">({t.a11y.newTab})</span>
    </a>
  );
};

const Stats = ({ stats }: { stats?: [string, string][] }) =>
  stats ? (
    <div className="mt-3 flex gap-8">
      {stats.map(([val, label]) => (
        <div key={label}>
          <p className="k-stat">{val}</p>
          <p className="m-0 mt-0.5 text-[12px]" style={{ color: v("tx2") }}>
            {label}
          </p>
        </div>
      ))}
    </div>
  ) : null;

const Bar = ({ className = "", style }: { className?: string; style?: CSSProperties }) => (
  <div className={className} style={{ height: 8, ...style }} />
);

// ─── Lobisomem ───────────────────────────────────────────────────────
const Cycle = () => {
  const { t } = useLocale();
  const it = t.projects.items.mafia;
  const box = (x: number, y: number, label: string, begin: string) => (
    <g key={label}>
      <rect x={x} y={y} width="100" height="32" style={{ fill: v("layer2"), stroke: v("bstr") }} />
      <rect x={x} y={y} width="100" height="32" opacity="0" style={{ fill: v("acc") }}>
        <animate
          attributeName="opacity"
          values="1;1;0;0"
          keyTimes="0;0.25;0.33;1"
          dur="6s"
          begin={begin}
          repeatCount="indefinite"
        />
      </rect>
      <text x={x + 50} y={y + 21} style={{ fill: v("tx") }}>
        {label}
      </text>
    </g>
  );
  return (
    <svg
      role="img"
      aria-label={it.figAlt}
      viewBox="0 0 320 320"
      className="k-mono h-auto w-full max-w-[380px]"
      style={{ fontSize: 13 }}
    >
      <circle cx="160" cy="160" r="120" style={{ fill: "none", stroke: v("bstr"), strokeDasharray: "3 5" }} />
      <g textAnchor="middle">
        {box(110, 24, it.flow[0], "0s")}
        {box(214, 204, it.flow[1], "2s")}
        {box(6, 204, it.flow[2], "4s")}
        <text x="160" y="152" style={{ fill: v("tx3"), fontSize: 11 }}>
          {it.labels[2]}
        </text>
        <text x="160" y="168" style={{ fill: v("tx3"), fontSize: 11 }}>
          {it.labels[3]}
        </text>
        <text x="160" y="300" style={{ fill: v("tx3"), fontSize: 11 }}>
          {it.labels[4]}
        </text>
      </g>
      <circle r="6" style={{ fill: v("acc") }}>
        <animateMotion dur="6s" repeatCount="indefinite" path="M160,40 A120,120 0 1,1 159.99,40" />
      </circle>
    </svg>
  );
};

const Mafia = () => {
  const { t } = useLocale();
  const it = t.projects.items.mafia;
  const { ref, n } = useCountUp(8);
  const msg = (cls: string, left: string) => (
    <div className={cls} style={{ position: "absolute", top: 17, left, width: 22, height: 14, background: v("tx2") }} />
  );
  return (
    <article className="k-rv grid md:col-span-2 md:grid-cols-2" style={{ background: v("layer") }}>
      <div className="flex flex-col px-6 py-8 md:px-8 md:py-10">
        <Status id="mafia" featured />
        <h3 className="k-h3 md:text-[40px]">{it.title}</h3>
        <p className="k-p">{it.description}</p>
        <div ref={ref} className="mt-7 flex items-baseline gap-3">
          <span
            className="k-cond min-w-[64px] text-[64px] font-bold leading-[0.8]"
            style={{ color: v("acc"), fontVariantNumeric: "tabular-nums" }}
          >
            {n}
          </span>
          <span className="text-[14px]" style={{ color: v("tx2") }}>
            {it.labels[0]}
          </span>
        </div>
        <div
          aria-hidden="true"
          className="relative mt-5 h-12 overflow-hidden"
          style={{ borderTop: `1px solid ${v("bsub")}`, borderBottom: `1px solid ${v("bsub")}` }}
        >
          <div className="absolute bottom-0 top-0 w-0.5" style={{ left: "60%", background: v("acc") }} />
          {msg("k-msg", "10%")}
          {msg("k-msg k-m2", "40%")}
          {msg("k-msg k-m3", "80%")}
        </div>
        <p className="k-fig m-0 mt-1.5">{it.labels[1]}</p>
        <Tags items={projectById("mafia").tags} />
        <ProjectLink id="mafia" big />
      </div>
      <figure
        className="m-0 flex items-center justify-center p-6 md:p-8"
        style={{ borderLeft: `1px solid ${v("bsub")}` }}
      >
        <Cycle />
      </figure>
    </article>
  );
};

// ─── rag-chatbot ─────────────────────────────────────────────────────
const RagFig = ({ labels }: { labels: string[] }) => {
  const hl = [false, true, false, true, false, true, true, false];
  let k = 0;
  const ranks: [string, string, number, boolean][] = [
    ["k-rkA", "d3", 0, false],
    ["k-rkB", "d1", 28, true],
    ["k-rkC", "d4", 56, false],
    ["k-rkD", "d2", 84, false],
  ];
  return (
    <div aria-hidden="true" className="k-fig mt-6 grid grid-cols-3 gap-4 md:gap-6">
      <div>
        <div className="flex h-[108px] flex-col gap-1.5">
          {hl.map((on, i) => (
            <Bar
              key={i}
              className={on ? "k-hl" : ""}
              style={{ background: v("layer2"), animationDelay: on ? `${(k++) * 0.1}s` : undefined }}
            />
          ))}
        </div>
        <p className="m-0 mt-2.5">{labels[0]}</p>
      </div>
      <div>
        <div className="relative h-[108px]">
          {ranks.map(([cls, d, top, acc]) => (
            <div
              key={d}
              className={cls}
              style={{
                position: "absolute",
                top,
                left: 0,
                right: 0,
                height: 22,
                lineHeight: "22px",
                paddingLeft: 6,
                background: acc ? v("acc") : v("layer2"),
                color: acc ? v("onacc") : v("tx2"),
              }}
            >
              {d}
            </div>
          ))}
        </div>
        <p className="m-0 mt-2.5">{labels[1]}</p>
      </div>
      <div>
        <div className="box-border flex h-[108px] flex-col gap-2.5 pt-1">
          {["95%", "80%", "55%"].map((w, i) => (
            <Bar key={w} className="k-ty" style={{ width: w, background: v("tx2"), animationDelay: `${i * 0.2}s` }} />
          ))}
        </div>
        <p className="m-0 mt-2.5">{labels[2]}</p>
      </div>
    </div>
  );
};

// ─── anomaly ─────────────────────────────────────────────────────────
const SIGNAL = (() => {
  let s = 7;
  const rnd = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
  const pts: string[] = [];
  for (let i = 0; i < 120; i++) {
    const amp = i < 88 ? 7 : 7 + (i - 88) * 0.9;
    let y = 78 + (rnd() - 0.5) * 2 * amp;
    if (i === 110) y = 14;
    pts.push(`${i * 5},${y.toFixed(1)}`);
  }
  return pts.join(" ");
})();

const AnomalyFig = ({ label, alt }: { label: string; alt?: string }) => (
  <svg role="img" aria-label={alt} viewBox="0 0 600 130" className="mt-6 block h-auto w-full">
    <line x1="0" y1="34" x2="600" y2="34" style={{ stroke: v("acc"), strokeDasharray: "6 4" }} />
    <text x="4" y="26" className="k-mono" style={{ fill: v("acc"), fontSize: 11 }}>
      {label}
    </text>
    <polyline className="k-sig" points={SIGNAL} style={{ fill: "none", stroke: v("tx2"), strokeWidth: 1.5 }} />
    <circle className="k-ping" cx="550" cy="14" r="4" style={{ fill: "none", stroke: v("acc"), strokeWidth: 2 }} />
    <circle cx="550" cy="14" r="3" style={{ fill: v("acc") }} />
  </svg>
);

// ─── semantic search ─────────────────────────────────────────────────
const SearchFig = ({ labels }: { labels: string[] }) => {
  const col = (bars: ReactNode, label: string) => (
    <div>
      <div className="flex h-[72px] flex-col gap-1.5">{bars}</div>
      <p className="m-0 mt-2.5">{label}</p>
    </div>
  );
  return (
    <div aria-hidden="true" className="k-fig mt-6 grid grid-cols-3 gap-4 md:gap-6">
      {col(
        ["90%", "70%", "55%", "40%"].map((w) => (
          <Bar key={w} className="k-fuse" style={{ width: w, background: v("tx2"), ["--dx" as string]: "60px" }} />
        )),
        labels[0],
      )}
      {col(
        ["80%", "75%", "50%", "30%"].map((w) => (
          <Bar key={w} className="k-fuse" style={{ width: w, background: v("layer2"), ["--dx" as string]: "-60px" }} />
        )),
        labels[1],
      )}
      {col(
        ["95%", "78%", "60%", "42%"].map((w, i) => (
          <Bar key={w} className="k-merge" style={{ width: w, background: v("acc"), animationDelay: `${i * 0.1}s` }} />
        )),
        labels[2],
      )}
    </div>
  );
};

// ─── agents-AI ───────────────────────────────────────────────────────
const AgentsFig = ({ labels, alt }: { labels: string[]; alt?: string }) => (
  <svg
    role="img"
    aria-label={alt}
    viewBox="0 0 520 100"
    className="k-mono mt-6 block h-auto w-full overflow-visible"
    style={{ fontSize: 12 }}
  >
    <defs>
      <marker id="k-ah" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="8" markerHeight="8" orient="auto">
        <path d="M0,0 L8,4 L0,8 z" style={{ fill: v("bstr") }} />
      </marker>
    </defs>
    <g style={{ fill: "none", stroke: v("bstr"), strokeWidth: 1.5 }}>
      <path d="M126,40 L196,40" markerEnd="url(#k-ah)" />
      <path d="M322,40 L392,40" markerEnd="url(#k-ah)" />
    </g>
    <g style={{ stroke: v("bstr") }}>
      <rect x="2" y="20" width="124" height="40" style={{ fill: v("layer2") }} />
      <rect x="198" y="20" width="124" height="40" style={{ fill: v("layer2") }} />
      <rect x="394" y="20" width="124" height="40" style={{ fill: v("layer2"), stroke: v("acc"), strokeDasharray: "4 3" }} />
    </g>
    <g textAnchor="middle" style={{ fill: v("tx") }}>
      <text x="64" y="44">MCP server</text>
      <text x="260" y="44">LangGraph</text>
      <text x="456" y="44">HITL</text>
    </g>
    <g textAnchor="middle" style={{ fill: v("tx3"), fontSize: 11 }}>
      <text x="161" y="88">{labels[0]}</text>
      <text x="357" y="88">{labels[1]}</text>
    </g>
    <circle r="5" style={{ fill: v("acc") }} opacity="0">
      <animateMotion
        dur="4s"
        repeatCount="indefinite"
        path="M128,40 L188,40"
        keyPoints="0;0;1;1"
        keyTimes="0;0.05;0.35;1"
        calcMode="linear"
      />
      <animate attributeName="opacity" dur="4s" repeatCount="indefinite" values="0;1;1;0;0" keyTimes="0;0.05;0.35;0.38;1" />
    </circle>
    <circle r="5" style={{ fill: v("acc") }} opacity="0">
      <animateMotion
        dur="4s"
        repeatCount="indefinite"
        path="M324,40 L384,40"
        keyPoints="0;0;1;1"
        keyTimes="0;0.42;0.72;1"
        calcMode="linear"
      />
      <animate
        attributeName="opacity"
        dur="4s"
        repeatCount="indefinite"
        values="0;0;1;1;0;0"
        keyTimes="0;0.41;0.42;0.72;0.75;1"
      />
    </circle>
    <rect x="394" y="20" width="124" height="40" style={{ fill: v("acc") }} opacity="0">
      <animate attributeName="opacity" dur="4s" repeatCount="indefinite" values="0;0;0.22;0.22;0" keyTimes="0;0.74;0.78;0.94;1" />
    </rect>
    <text x="456" y="80" textAnchor="middle" style={{ fill: v("acc"), fontSize: 11 }} opacity="0">
      {labels[2]}
      <animate attributeName="opacity" dur="4s" repeatCount="indefinite" values="0;0;1;1;0" keyTimes="0;0.76;0.8;0.94;1" />
    </text>
  </svg>
);

// ─── Cards ───────────────────────────────────────────────────────────
const Tile = ({ id, figure }: { id: ProjectId; figure: ReactNode }) => {
  const { t } = useLocale();
  const it = t.projects.items[id];
  return (
    <article className="k-tile k-rv">
      <Status id={id} />
      <h3 className="k-h3">{it.title}</h3>
      {figure}
      <Stats stats={it.stats} />
      <p className="k-p k-grow">{it.description}</p>
      <Tags items={projectById(id).tags} />
      <ProjectLink id={id} />
    </article>
  );
};

const Projects = () => {
  const { t } = useLocale();
  const items = t.projects.items;
  const mcp = items["mcp-tools-server"];
  return (
    <section id="projects" className="k-section">
      <div className="k-head k-rv">
        <h2 className="k-h2 k-cond">{t.projects.title}</h2>
        <p className="k-intro">{t.projects.intro}</p>
      </div>

      <div className="k-grid md:grid-cols-2">
        <Mafia />
        <Tile id="rag-chatbot" figure={<RagFig labels={items["rag-chatbot"].labels} />} />
        <Tile
          id="anomaly-detection"
          figure={<AnomalyFig label={items["anomaly-detection"].labels[0]} alt={items["anomaly-detection"].figAlt} />}
        />
        <Tile id="semantic-search" figure={<SearchFig labels={items["semantic-search"].labels} />} />
        <Tile
          id="agents-ai"
          figure={
            <>
              <AgentsFig labels={items["agents-ai"].labels} alt={items["agents-ai"].figAlt} />
              <div aria-hidden="true" className="mt-4 flex flex-wrap gap-px">
                {PROVIDERS.map((p, i) => (
                  <span key={p} className="k-chip k-cyc" style={{ animationDelay: `${i}s` }}>
                    {p}
                  </span>
                ))}
                <span className="k-fig ml-3 self-center">{items["agents-ai"].labels[3]}</span>
              </div>
            </>
          }
        />
        <article
          className="k-rv grid items-center gap-8 p-6 md:col-span-2 md:grid-cols-2 md:gap-12 md:p-8"
          style={{ background: v("layer") }}
        >
          <div className="flex flex-col">
            <Status id="mcp-tools-server" />
            <h3 className="k-h3">{mcp.title}</h3>
            <p className="k-p">{mcp.description}</p>
            <Tags items={projectById("mcp-tools-server").tags} />
            <ProjectLink id="mcp-tools-server" />
          </div>
          <div>
            <p className="k-fig m-0 mb-2.5">{mcp.labels[0]}</p>
            <div aria-hidden="true" className="grid grid-cols-2 gap-px sm:grid-cols-3">
              {MCP_TOOLS.map((tool, i) => (
                <span key={tool} className="k-chip k-call" style={{ animationDelay: `${i}s` }}>
                  {tool}()
                </span>
              ))}
            </div>
          </div>
        </article>
      </div>

      <div className="k-rv mt-4 flex flex-wrap items-center justify-between gap-4">
        <a
          href={PERSON.github}
          target="_blank"
          rel="noopener noreferrer"
          className="k-lk"
          onClick={() => track("project_click", { project: "github" })}
        >
          {t.projects.seeAll} <span aria-hidden="true">↗</span>
        </a>
        <p className="m-0 text-[13px]" style={{ color: v("tx3") }}>
          {t.projects.demoNote}
        </p>
      </div>
    </section>
  );
};

export default Projects;
