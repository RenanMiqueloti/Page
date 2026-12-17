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
// Uma rodada inteira numa figura só: a mesa com 8 agentes passa por noite,
// discussão e voto. Na discussão, o centro da mesa mostra o que um agente
// recebe (fatos públicos + segredo), o que ele pensa em privado e o que sai
// (fala e voto). Sem animação (prefers-reduced-motion), fica parada na
// discussão, com tudo visível.
const CX = 180;
const CY = 200;
const SEATS = Array.from({ length: 8 }, (_, i) => {
  const a = ((-90 + i * 45) * Math.PI) / 180;
  return { x: CX + 130 * Math.cos(a), y: CY + 130 * Math.sin(a) };
});
const WOLVES = [3, 4];
const VICTIM = 2;
const SPEAKER = 6;
const VOTERS = [1, 5, 6, 7];
const VOTED = 4;

/** Segmento entre dois assentos, recuado das bordas. */
const seg = (a: number, b: number, pad = 22) => {
  const A = SEATS[a];
  const B = SEATS[b];
  const d = Math.hypot(B.x - A.x, B.y - A.y);
  const ux = (B.x - A.x) / d;
  const uy = (B.y - A.y) / d;
  return { x1: A.x + ux * pad, y1: A.y + uy * pad, x2: B.x - ux * pad, y2: B.y - uy * pad };
};

/** Largura aproximada de um texto mono de 10px + respiro. */
const chipW = (s: string) => Math.round(s.length * 6.2 + 14);

const Round = () => {
  const { t } = useLocale();
  const it = t.projects.items.mafia;
  const [facts, secret, think, speech, vote, nightCap, voteCap, again] = it.labels.slice(1);
  const phases = it.flow;

  const tabW = 108;
  const tabX = (i: number) => 12 + i * (tabW + 6);

  const pair = (a: string, b: string) => {
    const wa = chipW(a);
    const wb = chipW(b);
    const x0 = CX - (wa + 6 + wb) / 2;
    return { ax: x0, wa, bx: x0 + wa + 6, wb };
  };
  const top = pair(facts, secret);
  const out = pair(speech, vote);
  const thinkW = chipW(think) + 26;
  const thinkX = CX - thinkW / 2;

  const seatBox = (i: number) => ({ x: SEATS[i].x - 15, y: SEATS[i].y - 15, width: 30, height: 30 });

  return (
    <svg
      role="img"
      aria-label={it.figAlt}
      viewBox="0 0 360 380"
      className="k-mono k-wf h-auto w-full max-w-[440px]"
      style={{ fontSize: 10 }}
    >
      {/* fases da rodada */}
      <g textAnchor="middle" style={{ fontSize: 11 }}>
        {phases.map((ph, i) => (
          <g key={ph}>
            <rect x={tabX(i)} y="8" width={tabW} height="26" style={{ fill: v("layer2") }} />
            <text x={tabX(i) + tabW / 2} y="25" style={{ fill: v("tx3") }}>
              {ph}
            </text>
            <g className={`k-wf-tab${i}`} style={{ opacity: i === 1 ? 1 : 0 }}>
              <rect x={tabX(i)} y="8" width={tabW} height="26" style={{ fill: v("acc") }} />
              <text x={tabX(i) + tabW / 2} y="25" style={{ fill: v("onacc"), fontWeight: 600 }}>
                {ph}
              </text>
            </g>
          </g>
        ))}
      </g>

      {/* mesa */}
      <circle cx={CX} cy={CY} r="100" style={{ fill: v("bg"), stroke: v("bsub") }} />
      <rect className="k-wf-dark" x="0" y="44" width="360" height="318" style={{ fill: v("bg"), opacity: 0 }} />
      <g textAnchor="middle" style={{ fontSize: 10 }}>
        <text className="k-wf-cap0" x={CX} y={CY + 4} style={{ fill: v("tx2"), opacity: 0 }}>
          {nightCap}
        </text>
        <text className="k-wf-cap2" x={CX} y={CY + 4} style={{ fill: v("tx2"), opacity: 0 }}>
          {voteCap}
        </text>
      </g>

      {/* noite: lobos atacam */}
      {WOLVES.map((w) => {
        const l = seg(w, VICTIM);
        return (
          <line
            key={w}
            className="k-wf-atk"
            {...l}
            pathLength={1}
            style={{ stroke: v("acc"), strokeWidth: 1.5, strokeDasharray: 1, opacity: 0 }}
          />
        );
      })}

      {/* voto: a mesa converge num jogador */}
      {VOTERS.map((s, k) => {
        const l = seg(s, VOTED);
        return (
          <line
            key={s}
            className="k-wf-vote"
            {...l}
            pathLength={1}
            style={{
              stroke: v("tx2"),
              strokeWidth: 1.25,
              strokeDasharray: 1,
              opacity: 0,
              animationDelay: `${k * 0.12}s`,
            }}
          />
        );
      })}

      {/* assentos */}
      <g textAnchor="middle" style={{ fontSize: 11 }}>
        {SEATS.map((s, i) => (
          <g key={i}>
            <rect {...seatBox(i)} style={{ fill: v("layer2"), stroke: v("bstr") }} />
            <text x={s.x} y={s.y + 4} style={{ fill: v("tx") }}>
              {i + 1}
            </text>
          </g>
        ))}
        {WOLVES.map((w) => (
          <rect
            key={w}
            className="k-wf-wolf"
            {...seatBox(w)}
            style={{ fill: v("acc"), fillOpacity: 0.3, stroke: v("acc"), strokeWidth: 2, opacity: 0 }}
          />
        ))}
        <g className="k-wf-out">
          <rect {...seatBox(VICTIM)} style={{ fill: v("bg"), opacity: 0.75 }} />
          <text x={SEATS[VICTIM].x} y={SEATS[VICTIM].y + 5} style={{ fill: v("tx3"), fontSize: 16 }}>
            ×
          </text>
        </g>
        <g className="k-wf-rev" style={{ opacity: 0 }}>
          <rect {...seatBox(VOTED)} style={{ fill: v("acc") }} />
          <text x={SEATS[VOTED].x} y={SEATS[VOTED].y + 4} style={{ fill: v("onacc"), fontWeight: 600 }}>
            {VOTED + 1}
          </text>
        </g>
        <rect
          className="k-wf-spk"
          x={SEATS[SPEAKER].x - 20}
          y={SEATS[SPEAKER].y - 20}
          width="40"
          height="40"
          style={{ fill: "none", stroke: v("acc"), strokeWidth: 2 }}
        />
      </g>

      {/* discussão: a cabeça de um agente */}
      <line
        className="k-wf-spk"
        x1={SEATS[SPEAKER].x + 22}
        y1={CY}
        x2={thinkX - 4}
        y2={CY}
        style={{ stroke: v("acc"), strokeDasharray: "2 3" }}
      />
      <g textAnchor="middle">
        <g className="k-wf-inl">
          <rect x={top.ax} y="150" width={top.wa} height="20" style={{ fill: v("layer2"), stroke: v("bstr") }} />
          <text x={top.ax + top.wa / 2} y="163.5" style={{ fill: v("tx") }}>
            {facts}
          </text>
        </g>
        <g className="k-wf-inr">
          <rect x={top.bx} y="150" width={top.wb} height="20" style={{ fill: v("layer2"), stroke: v("acc") }} />
          <text x={top.bx + top.wb / 2} y="163.5" style={{ fill: v("acc") }}>
            {secret}
          </text>
        </g>
        <g className="k-wf-a1" style={{ stroke: v("bstr") }}>
          <line x1={top.ax + top.wa / 2} y1="172" x2={CX - 8} y2="186" />
          <line x1={top.bx + top.wb / 2} y1="172" x2={CX + 8} y2="186" />
        </g>
        <g className="k-wf-mind">
          <rect
            x={thinkX}
            y="188"
            width={thinkW}
            height="24"
            style={{ fill: v("layer"), stroke: v("tx3"), strokeDasharray: "3 3" }}
          />
          <text x={CX - 8} y="203.5" style={{ fill: v("tx2") }}>
            {think}
          </text>
          {[0, 1, 2].map((d) => (
            <circle
              key={d}
              className="k-wf-dot"
              cx={thinkX + thinkW - 20 + d * 6}
              cy="200"
              r="1.6"
              style={{ fill: v("tx2"), animationDelay: `${d * 0.12}s` }}
            />
          ))}
        </g>
        <g className="k-wf-a2" style={{ stroke: v("bstr") }}>
          <line x1={CX - 8} y1="214" x2={out.ax + out.wa / 2} y2="228" />
          <line x1={CX + 8} y1="214" x2={out.bx + out.wb / 2} y2="228" />
        </g>
        <g className="k-wf-o1">
          <rect x={out.ax} y="230" width={out.wa} height="20" style={{ fill: v("acc") }} />
          <text x={out.ax + out.wa / 2} y="243.5" style={{ fill: v("onacc"), fontWeight: 600 }}>
            {speech}
          </text>
        </g>
        <g className="k-wf-o2">
          <rect x={out.bx} y="230" width={out.wb} height="20" style={{ fill: "none", stroke: v("acc") }} />
          <text x={out.bx + out.wb / 2} y="243.5" style={{ fill: v("acc") }}>
            {vote}
          </text>
        </g>
        <text x={CX} y="374" style={{ fill: v("tx3"), fontSize: 11 }}>
          {again}
        </text>
      </g>
    </svg>
  );
};

const Mafia = () => {
  const { t } = useLocale();
  const it = t.projects.items.mafia;
  const { ref, n } = useCountUp(8);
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
        <Tags items={projectById("mafia").tags} />
        <ProjectLink id="mafia" big />
      </div>
      <figure className="k-wf-fig m-0 flex items-center justify-center px-4 py-6 md:p-8">
        <Round />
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
