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
    <a
      href={p.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      className="k-btn k-btn-sm mt-5 self-start"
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
};

const Stats = ({ stats }: { stats?: [string, string][] }) =>
  stats ? (
    <div className="mt-3 flex flex-wrap gap-x-8 gap-y-3">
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

// ─── Figuras dos cards menores ───────────────────────────────────────
// Todas rodam num ciclo de 10s com três fases (as abas no topo). As
// classes k-p3-*, k-on*, k-from*, k-draw*, k-grow* ficam em globals.css.
// O estilo inline é o estado parado (prefers-reduced-motion): tudo visível,
// na última fase.
const TAB_W = 112;
const tabX3 = (i: number) => i * (TAB_W + 12);

const Tabs3 = ({ names, still = 2 }: { names: string[]; still?: number }) => (
  <g textAnchor="middle" style={{ fontSize: 10.5 }}>
    {names.map((n, i) => (
      <g key={n}>
        <rect x={tabX3(i)} y="0" width={TAB_W} height="22" style={{ fill: v("layer2") }} />
        <text x={tabX3(i) + TAB_W / 2} y="15" style={{ fill: v("tx3") }}>
          {n}
        </text>
        <g className={`k-p3-${i}`} style={{ opacity: i === still ? 1 : 0 }}>
          <rect x={tabX3(i)} y="0" width={TAB_W} height="22" style={{ fill: v("acc") }} />
          <text x={tabX3(i) + TAB_W / 2} y="15" style={{ fill: v("onacc"), fontWeight: 600 }}>
            {n}
          </text>
        </g>
      </g>
    ))}
  </g>
);

const d = (s: number) => ({ animationDelay: `${s}s` });

// ─── rag-chatbot ─────────────────────────────────────────────────────
// retrieve: BM25 e semântico achando trechos, fundidos por RRF.
// rerank: o cross-encoder reordena e apaga o que fica abaixo de 0.5.
// generate: a resposta sai com a citação [1] até o documento e a página.
const RR_ROWS: { id: string; from: number; to: number; score: number }[] = [
  { id: "d3", from: 0, to: 1, score: 0.78 },
  { id: "d1", from: 1, to: 0, score: 0.92 },
  { id: "d4", from: 2, to: 3, score: 0.32 },
  { id: "d2", from: 3, to: 2, score: 0.61 },
];

const RagFig = () => {
  const { t } = useLocale();
  const it = t.projects.items["rag-chatbot"];
  const [bm25, sem, rrf, thr, file, page, cap0, cap1, cap2] = it.labels;
  const lex = [0.9, 0.72, 0.6, 0.45, 0.3];
  const vec = [0.85, 0.7, 0.52, 0.4, 0.28];
  const hitLex = [1, 3];
  const hitVec = [0, 1];
  const c2 = tabX3(1);
  const c3 = tabX3(2);
  const thrX = c2 + 26 + 0.5 * 80;
  return (
    <svg role="img" aria-label={it.figAlt} viewBox="0 0 360 200" className="k-mono mt-6 block h-auto w-full" style={{ fontSize: 10 }}>
      <Tabs3 names={it.flow} />

      {/* retrieve */}
      <g style={{ fill: v("tx3"), fontSize: 9.5 }}>
        <text x="0" y="40">{bm25}</text>
        <text x="58" y="40">{sem}</text>
      </g>
      {lex.map((w, i) => (
        <g key={`l${i}`}>
          <rect x="0" y={48 + i * 14} width={52 * w} height="8" style={{ fill: v("layer2") }} />
          {hitLex.includes(i) && (
            <rect className="k-from0" x="0" y={48 + i * 14} width={52 * w} height="8" style={{ fill: v("acc"), ...d(0.3 + i * 0.15) }} />
          )}
        </g>
      ))}
      {vec.map((w, i) => (
        <g key={`v${i}`}>
          <rect x="58" y={48 + i * 14} width={54 * w} height="8" style={{ fill: v("layer2") }} />
          {hitVec.includes(i) && (
            <rect className="k-from0" x="58" y={48 + i * 14} width={54 * w} height="8" style={{ fill: v("acc"), ...d(0.5 + i * 0.15) }} />
          )}
        </g>
      ))}
      <g className="k-from0" style={d(1.4)}>
        <rect x="0" y="126" width={TAB_W} height="20" style={{ fill: "none", stroke: v("acc") }} />
        <text x={TAB_W / 2} y="139.5" textAnchor="middle" style={{ fill: v("acc") }}>
          {rrf}
        </text>
      </g>

      {/* rerank */}
      {RR_ROWS.map((r) => {
        const dy = (r.to - r.from) * 28;
        const cls = dy < 0 ? "k-rr-up" : "k-rr-dn";
        const low = r.score < 0.5;
        return (
          <g key={r.id} className={cls} style={{ transform: `translateY(${dy}px)` }}>
            <g className={low ? "k-rr-dim" : undefined} style={{ opacity: low ? 0.35 : 1 }}>
              <rect x={c2} y={36 + r.from * 28} width={TAB_W} height="20" style={{ fill: v("layer2") }} />
              <text x={c2 + 6} y={49.5 + r.from * 28} style={{ fill: v("tx") }}>
                {r.id}
              </text>
              <rect
                className="k-grow1"
                x={c2 + 26}
                y={43 + r.from * 28}
                width={80 * r.score}
                height="6"
                style={{ fill: low ? v("tx3") : v("acc"), ...d(0.1 * r.from) }}
              />
            </g>
          </g>
        );
      })}

      <line x1={thrX} y1="32" x2={thrX} y2="150" style={{ stroke: v("acc"), strokeDasharray: "3 3" }} />
      <text x={thrX + 4} y="160" style={{ fill: v("acc"), fontSize: 9.5 }}>
        {thr}
      </text>

      {/* generate */}
      {[100, 86, 60].map((w, i) => (
        <rect key={w} className="k-grow2" x={c3} y={40 + i * 14} width={w} height="8" style={{ fill: v("tx2"), ...d(i * 0.3) }} />
      ))}
      <g className="k-from2" style={d(1)}>
        <rect x={c3 + 64} y="66" width="24" height="14" style={{ fill: v("acc") }} />
        <text x={c3 + 76} y="76.5" textAnchor="middle" style={{ fill: v("onacc"), fontWeight: 600, fontSize: 9.5 }}>
          [1]
        </text>
      </g>
      <g className="k-from2" style={d(1.4)}>
        <line x1={c3 + 76} y1="82" x2={c3 + 76} y2="104" style={{ stroke: v("acc"), strokeDasharray: "2 3" }} />
        <rect x={c3} y="106" width={TAB_W} height="40" style={{ fill: v("layer"), stroke: v("acc") }} />
        <text x={c3 + 8} y="122" style={{ fill: v("tx") }}>
          {file}
        </text>
        <text x={c3 + 8} y="137" style={{ fill: v("tx2") }}>
          {page}
        </text>
      </g>

      <g textAnchor="middle" style={{ fill: v("tx3"), fontSize: 9.5 }}>
        <text x={TAB_W / 2} y="190">{cap0}</text>
        <text x={c2 + TAB_W / 2} y="190">{cap1}</text>
        <text x={c3 + TAB_W / 2} y="190">{cap2}</text>
      </g>
    </svg>
  );
};

// ─── anomaly ─────────────────────────────────────────────────────────
// treino: só vibração saudável, de onde sai o limiar p99.
// detecção: o sinal degrada, cruza o limiar e dispara o alerta 47 h antes.
// explicação: o SHAP mostra o peso de cada feature no alerta.
const SIGNAL = (() => {
  let s = 7;
  const rnd = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
  const pts: string[] = [];
  for (let i = 0; i <= 72; i++) {
    const x = i * 5;
    const base = x < 210 ? 122 : Math.max(122 - (x - 210) * 1.1, 64);
    const amp = x < 210 ? 5 : 6;
    let y = base + (rnd() - 0.5) * 2 * amp;
    if (x >= 255) y = Math.min(y, 77);
    if (x === 350) y = 52;
    pts.push(`${x},${y.toFixed(1)}`);
  }
  return pts.join(" ");
})();

const AnomalyFig = () => {
  const { t } = useLocale();
  const it = t.projects.items["anomaly-detection"];
  const [p99, healthy, alert, fail, ahead, shap] = it.labels;
  const feats: [string, number][] = [
    ["rms", 170],
    ["kurtosis", 120],
    ["crest_factor", 64],
  ];
  return (
    <svg role="img" aria-label={it.figAlt} viewBox="0 0 360 236" className="k-mono mt-6 block h-auto w-full" style={{ fontSize: 10 }}>
      <Tabs3 names={it.flow} />

      {/* treino */}
      <g className="k-from0">
        <rect x="0" y="32" width="150" height="108" style={{ fill: v("layer2"), opacity: 0.5 }} />
        <text x="6" y="46" style={{ fill: v("tx3"), fontSize: 9.5 }}>
          {healthy}
        </text>
      </g>
      <line className="k-grow0" x1="0" y1="82" x2="360" y2="82" style={{ stroke: v("acc"), strokeDasharray: "6 4", ...d(0.8) }} />
      <text x="6" y="76" style={{ fill: v("acc") }}>
        {p99}
      </text>

      {/* sinal */}
      <polyline
        className="k-an-sig"
        points={SIGNAL}
        pathLength={1}
        style={{ fill: "none", stroke: v("tx2"), strokeWidth: 1.4, strokeDasharray: 1 }}
      />

      {/* detecção */}
      <g className="k-an-alert">
        <line x1="250" y1="34" x2="250" y2="146" style={{ stroke: v("acc"), strokeDasharray: "2 3" }} />
        <circle className="k-ping" cx="250" cy="82" r="4" style={{ fill: "none", stroke: v("acc"), strokeWidth: 2 }} />
        <circle cx="250" cy="82" r="3" style={{ fill: v("acc") }} />
        <text x="244" y="44" textAnchor="end" style={{ fill: v("acc") }}>
          {alert}
        </text>
      </g>
      <g className="k-an-fail">
        <line x1="352" y1="34" x2="352" y2="146" style={{ stroke: v("tx3") }} />
        <text x="346" y="44" textAnchor="end" style={{ fill: v("tx2") }}>
          {fail}
        </text>
      </g>
      <g className="k-an-brk">
        <path d="M250,150 v6 H352 v-6" style={{ fill: "none", stroke: v("acc") }} />
        <text x="301" y="170" textAnchor="middle" style={{ fill: v("acc"), fontWeight: 600 }}>
          {ahead}
        </text>
      </g>

      {/* explicação */}
      {feats.map(([f, w], i) => (
        <g key={f}>
          <text x="0" y={192 + i * 14} style={{ fill: v("tx2"), fontSize: 9.5 }}>
            {f}
          </text>
          <rect
            className="k-grow2"
            x="88"
            y={185 + i * 14}
            width={w}
            height="8"
            style={{ fill: i === 0 ? v("acc") : v("tx3"), ...d(i * 0.25) }}
          />
        </g>
      ))}
      <text className="k-from2" x="360" y="232" textAnchor="end" style={{ fill: v("tx3"), fontSize: 9.5 }}>
        {shap}
      </text>
    </svg>
  );
};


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
// escolhe: o painel passa pelos 5 agentes e para no de aprovação (HITL).
// pausa: interrupt() para o grafo, o MemorySaver guarda o estado e espera.
// retoma: com o ok, Command(resume) continua do ponto exato e responde.
const AgentsFig = () => {
  const { t } = useLocale();
  const it = t.projects.items["agents-ai"];
  const agents = it.labels.slice(0, 5);
  const [saved, waits, approved, answer] = it.labels.slice(5, 9);
  const AW = 128;
  const ay = (i: number) => 32 + i * 26;
  const node = (x: number, y: number, w: number, label: string, extra?: CSSProperties) => (
    <>
      <rect x={x} y={y} width={w} height="22" style={{ fill: v("layer2"), stroke: v("bstr"), ...extra }} />
      <text x={x + w / 2} y={y + 14.5} textAnchor="middle" style={{ fill: v("tx") }}>
        {label}
      </text>
    </>
  );
  return (
    <svg role="img" aria-label={it.figAlt} viewBox="0 0 360 176" className="k-mono mt-6 block h-auto w-full" style={{ fontSize: 10 }}>
      <Tabs3 names={it.flow} />

      {/* os 5 agentes */}
      {agents.map((a, i) => (
        <g key={a}>
          <rect x="0" y={ay(i)} width={AW} height="20" style={{ fill: v("layer2") }} />
          <text x="8" y={ay(i) + 13.5} style={{ fill: v("tx2") }}>
            {a}
          </text>
          {i < 4 && (
            <rect
              className="k-ag-scan"
              x="0"
              y={ay(i)}
              width={AW}
              height="20"
              style={{ fill: "none", stroke: v("acc"), strokeWidth: 1.5, opacity: 0, ...d(i * 0.6) }}
            />
          )}
        </g>
      ))}
      <g className="k-ag-hitl">
        <rect x="0" y={ay(4)} width={AW} height="20" style={{ fill: v("acc"), fillOpacity: 0.25, stroke: v("acc"), strokeWidth: 1.5 }} />
        <text x="8" y={ay(4) + 13.5} style={{ fill: v("acc"), fontWeight: 600 }}>
          {agents[4]}
        </text>
        <path d={`M${AW},${ay(4) + 10} H140 V43 H152`} style={{ fill: "none", stroke: v("acc"), strokeDasharray: "2 3" }} />
      </g>

      {/* grafo */}
      {node(152, 32, 88, "LangGraph")}
      <line className="k-draw1" x1="240" y1="43" x2="262" y2="43" pathLength={1} style={{ stroke: v("acc"), strokeDasharray: 1 }} />
      <g className="k-from1">
        {node(262, 32, 98, "interrupt()", { stroke: v("acc"), strokeDasharray: "4 3" })}
      </g>
      <g className="k-from1" style={d(0.6)}>
        <line x1="311" y1="54" x2="311" y2="66" style={{ stroke: v("bstr") }} />
        {node(262, 66, 98, "MemorySaver")}
        <text x="311" y="100" textAnchor="middle" style={{ fill: v("tx3"), fontSize: 9.5 }}>
          {saved}
        </text>
      </g>
      <text className="k-on1" x="196" y="80" textAnchor="middle" style={{ fill: v("acc"), opacity: 0, ...d(0.9) }}>
        <tspan className="k-blk">{waits}</tspan>
      </text>

      {/* retoma */}
      <g className="k-from2">
        <rect x="262" y="112" width="98" height="22" style={{ fill: v("acc") }} />
        <text x="311" y="126.5" textAnchor="middle" style={{ fill: v("onacc"), fontWeight: 600 }}>
          {approved}
        </text>
      </g>
      <line className="k-draw2" x1="260" y1="123" x2="242" y2="123" pathLength={1} style={{ stroke: v("acc"), strokeDasharray: 1, ...d(0.6) }} />
      <text className="k-from2" x="251" y="150" textAnchor="middle" style={{ fill: v("tx3"), fontSize: 9.5, ...d(0.6) }}>
        Command(resume)
      </text>
      <g className="k-from2" style={d(1.1)}>
        {node(152, 112, 88, answer, { stroke: v("acc") })}
      </g>
    </svg>
  );
};

// ─── mcp-tools-server ────────────────────────────────────────────────
// Três chamadas por ciclo: uma conta, um GET liberado e um GET recusado
// porque o domínio não está na lista.
const MCP_CALLS: { req: string; tool: number; res: string | null }[] = [
  { req: 'calculate("2+2*10")', tool: 1, res: "22" },
  { req: 'http_get("https://wttr.in")', tool: 4, res: "200 OK" },
  { req: 'http_get("https://exemplo.dev")', tool: 4, res: null },
];

const McpFig = () => {
  const { t } = useLocale();
  const it = t.projects.items["mcp-tools-server"];
  const [client, host, transport, blocked, allow] = it.labels;
  const SX = 196;
  const row = (i: number) => 34 + i * 26;
  const still = 1;
  return (
    <svg role="img" aria-label={it.figAlt} viewBox="0 0 420 200" className="k-mono block h-auto w-full" style={{ fontSize: 10 }}>
      {/* cliente */}
      <rect x="0" y="62" width="104" height="46" style={{ fill: v("layer2"), stroke: v("bstr") }} />
      <text x="52" y="82" textAnchor="middle" style={{ fill: v("tx") }}>
        {client}
      </text>
      <text x="52" y="97" textAnchor="middle" style={{ fill: v("tx3"), fontSize: 9.5 }}>
        {host}
      </text>

      {/* transporte */}
      <text x="150" y="70" textAnchor="middle" style={{ fill: v("tx3"), fontSize: 9.5 }}>
        {transport}
      </text>
      <line x1="106" y1="80" x2={SX - 4} y2="80" style={{ stroke: v("bstr") }} />
      <line x1="106" y1="92" x2={SX - 4} y2="92" style={{ stroke: v("bstr"), strokeDasharray: "2 3" }} />
      {MCP_CALLS.map((c, i) => (
        <g key={i}>
          <circle className="k-mc-go" cx="108" cy="80" r="3.5" style={{ fill: v("acc"), opacity: 0, ...d(i * 3.333) }} />
          <circle
            className="k-mc-back"
            cx={SX - 6}
            cy="92"
            r="3.5"
            style={{ fill: c.res ? v("tx") : v("tx3"), opacity: 0, ...d(i * 3.333) }}
          />
        </g>
      ))}

      {/* servidor */}
      <rect x={SX} y="4" width={420 - SX} height="166" style={{ fill: v("bg"), stroke: v("bsub") }} />
      <text x={SX + 8} y="22" style={{ fill: v("tx3"), fontSize: 9.5 }}>
        mcp-tools-server
      </text>
      {MCP_TOOLS.map((tool, i) => (
        <g key={tool}>
          <rect x={SX + 8} y={row(i)} width={420 - SX - 16} height="20" style={{ fill: v("layer2") }} />
          <text x={SX + 16} y={row(i) + 13.5} style={{ fill: v("tx2") }}>
            {tool}()
          </text>
        </g>
      ))}
      {MCP_CALLS.map((c, i) => (
        <g key={i} className={`k-on${i}`} style={{ opacity: i === still ? 1 : 0 }}>
          <rect
            x={SX + 8}
            y={row(c.tool)}
            width={420 - SX - 16}
            height="20"
            style={{ fill: "none", stroke: c.res ? v("acc") : v("tx3"), strokeWidth: 1.5 }}
          />
          <text
            x="404"
            y={row(c.tool) + 13.5}
            textAnchor="end"
            style={{ fill: c.res ? v("acc") : v("tx3"), fontWeight: 600 }}
          >
            {c.res ?? blocked}
          </text>
          <text x="0" y="132" style={{ fill: v("tx2") }}>
            {c.req}
          </text>
        </g>
      ))}
      <text x={SX + 8} y="186" style={{ fill: v("tx3"), fontSize: 9.5 }}>
        {allow}
      </text>
    </svg>
  );
};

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
        <Tile id="rag-chatbot" figure={<RagFig />} />
        <Tile id="anomaly-detection" figure={<AnomalyFig />} />
        <Tile id="semantic-search" figure={<SearchFig labels={items["semantic-search"].labels} />} />
        <Tile
          id="agents-ai"
          figure={
            <>
              <AgentsFig />
              <div aria-hidden="true" className="mt-4 flex flex-wrap gap-px">
                {PROVIDERS.map((p, i) => (
                  <span key={p} className="k-chip k-cyc" style={{ animationDelay: `${i}s` }}>
                    {p}
                  </span>
                ))}
                <span className="k-fig ml-3 self-center">{items["agents-ai"].labels[9]}</span>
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
          <figure className="m-0">
            <McpFig />
          </figure>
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
