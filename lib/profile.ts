// lib/profile.ts
// Fatos que não mudam com o idioma: links, datas, tags. O texto traduzível
// fica em lib/i18n/{pt,en}.ts, indexado pelos mesmos ids — o type-checker
// garante que todo id aqui tenha cópia nos dois idiomas.

export type SectionId =
  | "about"
  | "services"
  | "projects"
  | "experience"
  | "skills"
  | "contact";

export const SECTION_IDS: SectionId[] = [
  "about",
  "services",
  "projects",
  "experience",
  "skills",
  "contact",
];

// ─── Serviços ────────────────────────────────────────────────────────
export type ServiceId = "agents" | "rag" | "observability";
export const SERVICE_IDS: ServiceId[] = ["agents", "rag", "observability"];

// ─── Projetos ────────────────────────────────────────────────────────
export type ProjectId =
  | "mafia"
  | "calc-tutor"
  | "rag-chatbot"
  | "semantic-search"
  | "agents-ai"
  | "mcp-tools-server"
  | "anomaly-detection";

export type ProjectMeta = {
  id: ProjectId;
  featured?: boolean;
  /**
   * demo = app no ar (Hugging Face Spaces); code = repositório público;
   * soon = pronto localmente, ainda sem publicar (card sem link).
   */
  kind: "demo" | "code" | "soon";
  /** Obrigatório para demo/code; ausente em "soon". */
  url?: string;
  tags: string[];
  /** Ferramentas expostas (mostradas como código no card), quando fizer sentido. */
  tools?: string[];
  /** Provedores de LLM suportados (chips no card). */
  providers?: string[];
};

export const PROJECTS: ProjectMeta[] = [
  {
    id: "mafia",
    featured: true,
    kind: "demo",
    url: "https://renanmiq-langgraph-lobisomem.hf.space",
    tags: ["LangGraph", "Multi-agent", "Groq", "Gradio"],
  },
  {
    id: "calc-tutor",
    kind: "soon",
    tags: ["LangGraph", "Multi-agent A2A", "MCP", "FastAPI", "Langfuse"],
  },
  {
    id: "rag-chatbot",
    kind: "demo",
    url: "https://renanmiq-rag-chatbot.hf.space",
    tags: ["LangGraph", "Qdrant", "Hybrid + Rerank", "FastAPI"],
  },
  {
    id: "agents-ai",
    kind: "code",
    url: "https://github.com/RenanMiqueloti/agents-AI",
    tags: ["LangGraph", "MCP", "LangChain"],
    providers: ["Ollama", "Claude", "OpenAI"],
  },
  {
    id: "semantic-search",
    kind: "soon",
    tags: ["multilingual-e5", "BM25", "RRF", "Evals", "Gradio"],
  },
  {
    id: "mcp-tools-server",
    kind: "code",
    url: "https://github.com/RenanMiqueloti/mcp-tools-server",
    tags: ["Python", "MCP", "Claude", "LangGraph"],
    tools: ["datetime", "calculate", "text_stats", "json_extract", "search_knowledge", "http_get"],
  },
  {
    id: "anomaly-detection",
    // Repo ainda privado no GitHub: volta a "code" com a url
    // https://github.com/RenanMiqueloti/industrial-anomaly-detection quando abrir.
    kind: "soon",
    tags: ["IsolationForest", "PyTorch", "SHAP", "Streamlit"],
  },
];

// ─── Experiência (renderizada como um trace) ─────────────────────────
export type ExperienceId =
  | "miqueloti"
  | "cruzeiro"
  | "tamy"
  | "weg"
  | "weg-ds"
  | "birmind"
  | "melhor-escola"
  | "degree";

export type ExperienceMeta = {
  id: ExperienceId;
  /** group = vínculo (PJ, CLT) que agrupa papéis; role = papel; education = formação */
  kind: "group" | "role" | "education";
  start: number;
  /** null = em andamento */
  end: number | null;
  depth: 0 | 1;
};

export const EXPERIENCE: ExperienceMeta[] = [
  { id: "miqueloti", kind: "group", start: 2025, end: null, depth: 0 },
  { id: "cruzeiro", kind: "role", start: 2026, end: null, depth: 1 },
  { id: "tamy", kind: "role", start: 2025, end: 2026, depth: 1 },
  { id: "weg", kind: "group", start: 2022, end: 2025, depth: 0 },
  { id: "weg-ds", kind: "role", start: 2023, end: 2025, depth: 1 },
  { id: "birmind", kind: "role", start: 2022, end: 2023, depth: 1 },
  { id: "melhor-escola", kind: "role", start: 2018, end: 2019, depth: 0 },
  { id: "degree", kind: "education", start: 2019, end: 2023, depth: 0 },
];

/** Eixo do trace, em anos. */
export const TIMELINE = { from: 2018, to: 2027 };

// ─── Stack ───────────────────────────────────────────────────────────
export type StackId = "agents" | "llm" | "rag" | "ml" | "ops" | "infra";

// Ordem = frequência de uso (os primeiros são do dia a dia).
export const STACK: { id: StackId; items: string[] }[] = [
  {
    id: "agents",
    items: ["LangGraph", "LangChain", "MCP", "Tool-use", "Multi-agent", "Memory", "Guardrails"],
  },
  {
    id: "llm",
    items: ["Anthropic Claude", "OpenAI GPT", "Prompt Engineering", "Embeddings", "Hugging Face"],
  },
  { id: "rag", items: ["RAG", "Hybrid Search", "Re-ranking", "Qdrant", "pgvector"] },
  { id: "ml", items: ["PyTorch", "scikit-learn", "pandas", "Computer Vision"] },
  { id: "ops", items: ["LangSmith", "Langfuse", "Evals", "Tracing", "Docker", "CI/CD"] },
  {
    id: "infra",
    items: ["Python", "FastAPI", "Pydantic", "AWS", "Postgres", "Redis", "TypeScript"],
  },
];

/** "2026-10-30" → 2026.83 (posição do "agora" no eixo do trace). */
export const yearFraction = (isoDate: string): number => {
  const d = isoDate ? new Date(`${isoDate}T12:00:00Z`) : new Date();
  const start = Date.UTC(d.getUTCFullYear(), 0, 1);
  const end = Date.UTC(d.getUTCFullYear() + 1, 0, 1);
  return d.getUTCFullYear() + (d.getTime() - start) / (end - start);
};
