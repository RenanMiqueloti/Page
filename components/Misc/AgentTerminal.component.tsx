// components/Misc/AgentTerminal.component.tsx
// O site É um agent: terminal 100% client-side que navega o conteúdo.
// Todo texto vem de lib/i18n e todo dado de lib/profile — nada duplicado aqui.
//
// Comandos: help · whoami · neofetch · banner · cv · skills · projects · now ·
//           contact · tree · ls · cat <arquivo> · fortune · ps · uname · date ·
//           echo · history · pwd · sudo hire · clear · exit
// Perguntas livres ("quais projetos?") são roteadas por intenção.

import {
  Fragment,
  type KeyboardEvent,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";
import { track } from "../../lib/analytics";
import { format, type Messages } from "../../lib/i18n";
import { EXPERIENCE, PROJECTS, STACK } from "../../lib/profile";
import { AGENT_VERSION, BRAND, PERSON, SITE_URL } from "../../lib/site";
import { useLocale } from "../../lib/useLocale";
import { Diamond } from "../Icons";

// ─── Tipos ───────────────────────────────────────────────────────────
type Tone = "accent" | "muted" | "warn";

type Line =
  | { t: "user"; text: string }
  | { t: "agent"; text: string }
  | { t: "dim"; text: string }
  | { t: "tool"; text: string }
  | { t: "link"; text: string; url: string }
  | { t: "art"; text: string; tone?: Tone }
  | { t: "node"; node: ReactNode }
  | { t: "err"; text: string };

type Entry = Line & { id: number };

type Ctx = { m: Messages; history: string[]; raw: string };

// ─── Utilitários puros (fora do render) ──────────────────────────────
const jitter = (base: number, spread: number) => base + Math.random() * spread;
const pick = <T,>(xs: T[]): T => xs[Math.floor(Math.random() * xs.length)];
const normalize = (s: string) =>
  s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();

const PROMPT = "guest@renan.agent";
const SUGGESTIONS = ["neofetch", "cv", "projects", "contact", "help"];

// Logo do neofetch: losango de "pixels" em SVG — não depende de a fonte do
// sistema ter o glifo ◆, então o desenho sai igual em qualquer SO.
const LOGO_CELLS = Array.from({ length: 7 }, (_, r) => {
  const pad = Math.abs(r - 3);
  return Array.from({ length: 7 - 2 * pad }, (_, i) => [pad + i, r] as const);
}).flat();

const PixelDiamond = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 70 70"
    width="70"
    height="70"
    className="mt-1 hidden shrink-0 text-accent sm:block"
  >
    {LOGO_CELLS.map(([x, y]) => (
      <rect key={`${x}-${y}`} x={x * 10} y={y * 10} width="8" height="8" rx="1" fill="currentColor" />
    ))}
  </svg>
);

const ASCII_BANNER = ` ╦═╗╔═╗╔╗╔╔═╗╔╗╔   ╔╦╗╦╔═╗ ╦ ╦╔═╗╦  ╔═╗╔╦╗╦
 ╠╦╝║╣ ║║║╠═╣║║║   ║║║║║║═╬╗║ ║║╣ ║  ║ ║ ║ ║
 ╩╚═╚═╝╝╚╝╩ ╩╝╚╝   ╩ ╩╩╚═╝╚╚═╝╚═╝╩═╝╚═╝ ╩ ╩`;

const PS_TABLE = `USER   PID   %CPU  %MEM  COMMAND
renan  0001  4.2   ∞     /usr/bin/agent --model=claude
renan  0042  0.1   0.5   langgraph-runtime --tools=rag,mcp
renan  0099  0.0   0.2   python --venv=ai
renan  0231  2.1   0.4   rag-pipeline --hybrid --rerank=cross-encoder
renan  0314   *     *    you (idle, but curious)`;

const FILES = ["persona.json", "skills.json", "focus.log", "experience.log", "contact.txt"];

const period = (start: number, end: number | null, present: string) =>
  `${start}–${end ?? present}`;

// Intenções para perguntas livres (já normalizadas, sem acento).
const INTENTS: [RegExp, string][] = [
  [/proj|portf|demo|trabalh|work|repo|github/, "projects"],
  [/exper|carreir|career|cv|curric|resum|trajet|empresa|job|emprego/, "cv"],
  [/stack|skill|tecnolog|ferrament|tool|linguag/, "skills"],
  [/contat|contact|mail|hire|contrat|freela|dispon|avail/, "contact"],
  [/quem|who|sobre|about|bio/, "whoami"],
  [/foco|focus|agora|now|atual/, "now"],
];

// ─── Conteúdo gerado a partir dos dados ──────────────────────────────
const tool = (m: Messages, call: string): Line => ({ t: "tool", text: `${m.terminal.tool} · ${call}` });

const fileContents = (m: Messages, file: string): Line[] | null => {
  const tm = m.terminal;
  switch (file) {
    case "persona.json":
      return [
        {
          t: "art",
          tone: "warn",
          text: JSON.stringify(
            {
              name: PERSON.name,
              role: PERSON.jobTitle,
              location: tm.persona.location,
              focus: tm.persona.focus,
              approach: tm.persona.approach,
              langs: tm.persona.langs,
              stack: ["python", "langgraph", "claude", "pytorch", "fastapi"],
              available: tm.persona.available,
            },
            null,
            2,
          ),
        },
      ];
    case "skills.json":
      return [
        {
          t: "art",
          tone: "warn",
          text: `{\n${STACK.map(
            (s) => `  "${s.id}": [${s.items.map((i) => `"${i.toLowerCase()}"`).join(", ")}]`,
          ).join(",\n")}\n}`,
        },
      ];
    case "focus.log":
      return [
        { t: "agent", text: "focus.log" },
        ...tm.focus.map<Line>(([k, v]) => ({ t: "dim", text: `  [${k}] ${v}` })),
      ];
    case "experience.log":
      return EXPERIENCE.map<Line>((e) => {
        const it = m.experience.items[e.id];
        const indent = e.depth ? "  └─ " : "";
        const org = e.kind === "group" ? it.org : `${it.title} @ ${it.org}`;
        return {
          t: "dim",
          text: `${indent}[${period(e.start, e.end, m.experience.present)}] ${e.kind === "group" ? it.title + " · " : ""}${org}`,
        };
      });
    case "contact.txt":
      return contactLines();
    default:
      return null;
  }
};

const contactLines = (): Line[] => [
  { t: "link", text: `  mail    ${PERSON.email}`, url: `mailto:${PERSON.email}` },
  { t: "link", text: `  linkedin ${PERSON.linkedin.replace("https://www.", "")}`, url: PERSON.linkedin },
  { t: "link", text: `  github  ${PERSON.github.replace("https://", "")}`, url: PERSON.github },
];

const TREE = `~/renan.agent/
├── persona.json
├── skills.json
├── focus.log
├── experience.log
├── contact.txt
└── projects/
${PROJECTS.map((p, i) => `    ${i === PROJECTS.length - 1 ? "└──" : "├──"} ${p.id}/`).join("\n")}`;

// ─── Comandos ────────────────────────────────────────────────────────
const COMMANDS: Record<string, (c: Ctx) => Line[]> = {
  help: ({ m }) => [
    { t: "agent", text: m.terminal.helpTitle },
    {
      t: "node",
      node: (
        <div className="mt-1 text-fg-2">
          {m.terminal.helpGroups.map(([k, v]) => (
            <div key={k} className="flex gap-3">
              <span className="w-[5.5rem] shrink-0 text-accent">{k}</span>
              <span>{v}</span>
            </div>
          ))}
          <div className="mt-2 text-fg-3">{m.terminal.helpFooter}</div>
        </div>
      ),
    },
  ],

  whoami: ({ m }) => [
    tool(m, 'read_file("persona.json")'),
    ...m.terminal.whoami.map<Line>((text, i) => ({ t: i === 0 ? "agent" : "dim", text })),
  ],

  neofetch: ({ m }) => {
    const tm = m.terminal;
    const rows: [string, ReactNode][] = [
      ["OS", `AGENT.OS v${AGENT_VERSION}`],
      ["Host", SITE_URL.replace("https://", "")],
      ["Shell", `zsh (${BRAND})`],
      ["Uptime", tm.neofetch.uptime],
      ["Role", PERSON.jobTitle],
      ["Focus", tm.persona.focus],
      ["Mode", tm.neofetch.mode],
      ["Stack", "python · langgraph · claude · pytorch · fastapi"],
      [
        "Status",
        <span key="s">
          <span className="text-accent">● </span>
          {tm.neofetch.status}
        </span>,
      ],
    ];
    return [
      {
        t: "node",
        node: (
          <div className="my-1 flex items-start gap-x-5">
            <PixelDiamond />
            <div className="min-w-0 flex-1">
              <div>
                <span className="font-semibold text-accent">renan</span>
                <span className="text-fg-3">@</span>
                <span className="font-semibold text-accent">agent</span>
              </div>
              <div aria-hidden="true" className="text-fg-3">────────────────────────</div>
              {rows.map(([k, v]) => (
                <div key={k} className="flex gap-2">
                  <span className="w-16 shrink-0 text-accent">{k}</span>
                  <span className="min-w-0 text-fg-2">{v}</span>
                </div>
              ))}
            </div>
          </div>
        ),
      },
    ];
  },

  banner: () => [
    { t: "art", tone: "accent", text: ASCII_BANNER },
    { t: "dim", text: "  AI Engineer · agents · RAG · observability" },
  ],

  cv: ({ m }) => [
    tool(m, 'read_file("experience.log")'),
    {
      t: "node",
      node: (
        <div className="my-1">
          <div className="mb-2 text-[11px] uppercase tracking-[0.18em] text-accent">◆ {m.terminal.cvTitle}</div>
          <div className="space-y-2">
            {EXPERIENCE.filter((e) => e.kind === "role").map((e) => {
              const it = m.experience.items[e.id];
              return (
                <div key={e.id}>
                  <div className="flex flex-wrap items-baseline gap-x-2">
                    <span className="font-semibold text-accent">{e.start}</span>
                    <span className="text-fg">
                      {it.title} @ {it.org}
                    </span>
                    <span className="text-[12px] text-fg-3">{period(e.start, e.end, m.experience.present)}</span>
                  </div>
                  {it.summary && <div className="pl-11 text-fg-2">{it.summary}</div>}
                </div>
              );
            })}
          </div>
          <div className="mt-2 text-fg-3">{m.terminal.degree}</div>
        </div>
      ),
    },
  ],

  skills: ({ m }) => [
    tool(m, 'read_file("skills.json")'),
    { t: "agent", text: m.terminal.skillsTitle },
    ...STACK.map<Line>((s) => ({
      t: "dim",
      text: `  ${m.skills.categories[s.id].padEnd(24)} ${s.items.join(", ")}`,
    })),
  ],

  projects: ({ m }) => [
    tool(m, "list_projects()"),
    { t: "agent", text: m.terminal.projectsTitle },
    ...PROJECTS.map<Line>((p) => {
      const text = `  → ${m.projects.items[p.id].title} · ${m.projects.items[p.id].flow.join(" → ")} · ${m.projects.kind[p.kind].toLowerCase()}`;
      // Projetos "soon" ainda não têm link: viram linha comum.
      return p.url ? { t: "link", text, url: p.url } : { t: "dim", text };
    }),
    { t: "link", text: `  → ${m.terminal.allRepos}`, url: PERSON.github },
  ],

  now: ({ m }) => [
    tool(m, 'read_file("focus.log")'),
    { t: "agent", text: m.terminal.nowTitle },
    ...m.terminal.focus.map<Line>(([k, v]) => ({ t: "dim", text: `  [${k}] ${v}` })),
  ],

  contact: ({ m }) => [
    tool(m, 'read_file("contact.txt")'),
    { t: "agent", text: m.terminal.contactTitle },
    ...contactLines(),
  ],

  tree: () => [{ t: "art", tone: "muted", text: TREE }],

  ls: ({ m }) => [
    { t: "art", tone: "muted", text: `${FILES.join("   ")}   projects/` },
    { t: "dim", text: m.terminal.lsTip },
  ],

  ps: () => [{ t: "art", tone: "muted", text: PS_TABLE }],

  uname: () => [{ t: "dim", text: `AGENT.OS ${AGENT_VERSION} ${BRAND} x86_64 GNU/JS (browser-native)` }],

  date: () => [{ t: "dim", text: new Date().toString().replace(/\s\(.+\)$/, "") }],

  pwd: () => [{ t: "dim", text: "/home/renan/renan.agent" }],

  history: ({ m, history }) =>
    history.length === 0
      ? [{ t: "dim", text: m.terminal.historyEmpty }]
      : [
          { t: "agent", text: m.terminal.historyTitle },
          ...history
            .slice(0, 20)
            .reverse()
            .map<Line>((c, i) => ({ t: "dim", text: `  ${String(i + 1).padStart(3)}  ${c}` })),
        ],

  fortune: ({ m }) => [
    { t: "agent", text: `“${pick(m.terminal.fortunes)}”` },
    { t: "dim", text: `  ${m.terminal.fortuneAuthor}` },
  ],

  exit: ({ m }) => [
    { t: "agent", text: m.terminal.exit[0] },
    { t: "dim", text: m.terminal.exit[1] },
  ],
};

const ALIASES: Record<string, string> = {
  "?": "help",
  fetch: "neofetch",
  logo: "banner",
  experience: "cv",
  carreira: "cv",
  stack: "skills",
  proj: "projects",
  projetos: "projects",
  currently: "now",
  email: "contact",
  contato: "contact",
  dir: "ls",
  ll: "ls",
  top: "ps",
  "ps aux": "ps",
  "uname -a": "uname",
  about: "whoami",
  bio: "whoami",
  quit: "exit",
  logout: "exit",
};

const TAB_COMPLETIONS = [
  ...Object.keys(COMMANDS),
  ...FILES.map((f) => `cat ${f}`),
  "echo ",
  "sudo hire",
  "clear",
];

type Resolved = { lines: Line[] | "clear"; name: string };

function resolve(raw: string, ctx: Ctx): Resolved {
  const cmd = raw.trim().toLowerCase();
  const name = ALIASES[cmd] ?? cmd;
  const m = ctx.m;

  if (name === "clear" || name === "cls") return { lines: "clear", name: "clear" };
  if (COMMANDS[name]) return { lines: COMMANDS[name](ctx), name };

  if (cmd.startsWith("cat ")) {
    const file = cmd.slice(4).trim().replace(/^\.\//, "");
    const lines = fileContents(m, file);
    return lines
      ? { lines, name: "cat" }
      : { lines: [{ t: "err", text: format(m.terminal.catNotFound, { file }) }], name: "cat" };
  }

  if (cmd === "echo" || cmd.startsWith("echo ")) {
    return { lines: [{ t: "dim", text: raw.trim().slice(4).trim() }], name: "echo" };
  }

  if (cmd.startsWith("sudo")) {
    if (/hire|contrat/.test(cmd)) {
      return {
        lines: [
          { t: "agent", text: m.terminal.hireOpening },
          { t: "link", text: `  → ${PERSON.email}`, url: `mailto:${PERSON.email}` },
        ],
        name: "sudo hire",
      };
    }
    return {
      lines: [{ t: "err", text: cmd.includes("rm") ? m.terminal.sudoReadonly : m.terminal.sudoDenied }],
      name: "sudo",
    };
  }

  const n = normalize(raw);
  if (["hi", "hello", "oi", "ola", "hey", "e ai", "eai"].includes(n)) {
    return { lines: [{ t: "agent", text: m.terminal.greet }], name: "greet" };
  }

  // Pergunta livre → intenção → comando
  const intent = INTENTS.find(([re]) => re.test(n));
  if (intent) {
    const target = intent[1];
    return {
      lines: [
        { t: "dim", text: format(m.terminal.intent, { q: raw.trim().slice(0, 48), cmd: target }) },
        ...COMMANDS[target](ctx),
      ],
      name: `intent:${target}`,
    };
  }

  return {
    lines: [{ t: "err", text: format(m.terminal.notFound, { cmd: raw.trim().slice(0, 48) }) }],
    name: "unknown",
  };
}

// `trechos` entre crases viram <code>, sem innerHTML.
const withTicks = (s: string): ReactNode =>
  s.split(/(`[^`]+`)/g).map((part, i) =>
    part.startsWith("`") && part.endsWith("`") ? (
      <code key={i} className="rounded bg-surface-2 px-1.5 py-px text-accent">
        {part.slice(1, -1)}
      </code>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );

function TermLine({ ln }: { ln: Line }) {
  switch (ln.t) {
    case "user":
      return (
        <div className="break-words text-fg">
          <span className="mr-2 text-accent">{PROMPT}</span>
          <span className="mr-1.5 text-fg-3">$</span>
          {ln.text}
        </div>
      );
    case "agent":
      return (
        <div className="break-words text-fg">
          <span className="text-accent">agent</span>
          <span className="text-fg-3"> · </span>
          {withTicks(ln.text)}
        </div>
      );
    case "dim":
      return <div className="whitespace-pre-wrap break-words text-fg-2">{withTicks(ln.text)}</div>;
    case "tool":
      return (
        <div className="text-fg-3">
          <span className="text-warn/90">↳</span> {ln.text}
        </div>
      );
    case "link":
      return (
        <div className="whitespace-pre-wrap break-words">
          <a
            href={ln.url}
            target={ln.url.startsWith("mailto:") ? undefined : "_blank"}
            rel="noopener noreferrer"
            className="text-accent underline decoration-accent/40 underline-offset-[3px] hover:decoration-accent"
          >
            {ln.text}
          </a>
        </div>
      );
    case "art": {
      const tone = ln.tone === "accent" ? "text-accent" : ln.tone === "warn" ? "text-warn" : "text-fg-2";
      return <pre className={`m-0 overflow-x-auto whitespace-pre text-[12px] leading-[1.25] ${tone}`}>{ln.text}</pre>;
    }
    case "node":
      return <div>{ln.node}</div>;
    case "err":
      return <div className="break-words text-danger">{ln.text}</div>;
  }
}

function Dots() {
  const [n, setN] = useState(1);
  useEffect(() => {
    const id = setInterval(() => setN((v) => (v % 3) + 1), 300);
    return () => clearInterval(id);
  }, []);
  return <span aria-hidden="true">{".".repeat(n)}</span>;
}

// ─── Componente ──────────────────────────────────────────────────────
type Props = { className?: string; autoFocus?: boolean };

export const AgentTerminal = ({ className = "", autoFocus = false }: Props) => {
  const { t } = useLocale();
  const tm = t.terminal;

  const [entries, setEntries] = useState<Entry[]>([]);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [hIdx, setHIdx] = useState(-1);
  const [thinking, setThinking] = useState(false);
  // `clear` também some com a abertura (boot + neofetch), como num terminal real.
  const [cleared, setCleared] = useState(false);
  const nextId = useRef(0);
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Aberto pelo atalho/dialog: já entra digitável.
  useEffect(() => {
    if (autoFocus) inputRef.current?.focus({ preventScroll: true });
  }, [autoFocus]);

  // Mantém o fim do log visível (efeito sobre o DOM, sem setState). No
  // carregamento não rola: o boot precisa aparecer do começo.
  useEffect(() => {
    const el = logRef.current;
    if (!el || (entries.length === 0 && !thinking)) return;
    el.scrollTop = el.scrollHeight;
  }, [entries, thinking]);

  const push = (lines: Line[]) =>
    setEntries((prev) => [...prev, ...lines.map((l) => ({ ...l, id: nextId.current++ }))]);

  const exec = (raw: string) => {
    push([{ t: "user", text: raw }]);
    setHIdx(-1);
    if (!raw.trim()) return;

    const nextHistory = [raw, ...history].slice(0, 50);
    setHistory(nextHistory);

    const { lines, name } = resolve(raw, { m: t, history: nextHistory, raw });
    track("terminal_command", { command: name });

    if (lines === "clear") {
      setEntries([]);
      setCleared(true);
      return;
    }
    setThinking(true);
    setTimeout(() => {
      setThinking(false);
      push(lines);
    }, jitter(180, 220));
  };

  const onKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.nativeEvent.isComposing) return;
    if (e.key === "Enter") {
      e.preventDefault();
      exec(input);
      setInput("");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const ni = Math.min(hIdx + 1, history.length - 1);
      if (ni >= 0) {
        setHIdx(ni);
        setInput(history[ni] ?? "");
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const ni = Math.max(hIdx - 1, -1);
      setHIdx(ni);
      setInput(ni === -1 ? "" : (history[ni] ?? ""));
    } else if (e.key === "Tab" && input.trim()) {
      const match = TAB_COMPLETIONS.find((c) => c.startsWith(input.toLowerCase()));
      if (match) {
        e.preventDefault();
        setInput(match);
      }
    } else if (e.key.toLowerCase() === "l" && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      setEntries([]);
      setCleared(true);
    }
  };

  const bootLines = tm.boot.map((l) => format(l, { version: AGENT_VERSION }));
  // Sequência de abertura (só CSS): boot → saudação → `neofetch` já executado.
  const step = (i: number) => ({ animationDelay: `${150 + i * 170}ms` });
  const greetAt = bootLines.length + 1;
  const demo = COMMANDS.neofetch({ m: t, history: [], raw: "neofetch" });

  return (
    <div className={`overflow-hidden rounded-xl border border-line bg-surface font-mono text-[13px] leading-[1.6] ${className}`}>
      <div className="flex items-center justify-between gap-3 border-b border-line bg-surface-2/60 px-4 py-2.5">
        <div className="flex min-w-0 items-center gap-2 text-[12px]">
          <Diamond size={9} className="shrink-0 text-accent" />
          <span className="font-semibold text-fg">{BRAND}</span>
          <span className="truncate text-fg-3">— {tm.title}</span>
        </div>
        <span className="hidden shrink-0 text-[11px] text-fg-3 xl:inline">{tm.hint}</span>
      </div>

      <div
        className="cursor-text"
        onClick={(e) => {
          const target = e.target as HTMLElement;
          if (target.closest("a,button,input")) return;
          if (window.getSelection()?.toString()) return;
          inputRef.current?.focus({ preventScroll: true });
        }}
      >
        <div
          ref={logRef}
          role="log"
          aria-live="polite"
          aria-label={tm.logLabel}
          tabIndex={0}
          className="h-[400px] overflow-y-auto overflow-x-hidden px-4 pb-2 pt-3 sm:h-[420px]"
        >
          {/* Abertura via CSS: aparece linha a linha, sem timers e sem JS —
              o HTML do SSR já traz tudo (crawler e no-JS veem o conteúdo). */}
          {!cleared && (
            <>
              {bootLines.map((text, i) => (
                <div key={`boot-${i}`} className="boot-line text-fg-3" style={step(i)}>
                  {text}
                </div>
              ))}
              <div className="boot-line mt-1" style={step(greetAt)}>
                <TermLine ln={{ t: "agent", text: tm.greeting }} />
              </div>
              <div className="boot-line mt-2" style={step(greetAt + 2)}>
                <TermLine ln={{ t: "user", text: "neofetch" }} />
              </div>
              {demo.map((ln, i) => (
                <div key={`demo-${i}`} className="boot-line" style={step(greetAt + 3)}>
                  <TermLine ln={ln} />
                </div>
              ))}
            </>
          )}

          {entries.map((ln) => (
            <TermLine key={ln.id} ln={ln} />
          ))}

          {thinking && (
            <div className="text-fg-3">
              <span className="text-accent">agent</span> · {tm.thinking}
              <Dots />
            </div>
          )}
        </div>

        <div className="flex items-center gap-2 border-t border-line px-4 py-3">
          <label htmlFor="agent-terminal-input" className="shrink-0 text-accent">
            <span className="sr-only">{tm.inputLabel}</span>
            <span aria-hidden="true">
              <span className="hidden sm:inline">{PROMPT} </span>
              <span className="text-fg-3">$</span>
            </span>
          </label>
          <input
            id="agent-terminal-input"
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onKey}
            spellCheck={false}
            autoComplete="off"
            autoCapitalize="off"
            autoCorrect="off"
            enterKeyHint="send"
            placeholder={tm.placeholder}
            className="min-w-0 flex-1 bg-transparent text-[13px] text-fg caret-accent outline-none placeholder:text-fg-3"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-1.5 border-t border-line bg-surface-2/40 px-3 py-2.5">
        <span className="px-1 text-[11px] uppercase tracking-[0.14em] text-fg-3">{tm.suggestionsLabel}</span>
        {SUGGESTIONS.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => exec(s)}
            className="min-h-[32px] rounded-md border border-line px-2.5 text-[12px] text-fg-2 transition-colors hover:border-accent/50 hover:text-accent"
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
};

export default AgentTerminal;
