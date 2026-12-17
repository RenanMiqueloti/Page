// lib/profile.ts
// Fatos que não mudam com o idioma: links, datas, tags. O texto traduzível
// fica em lib/i18n/{pt,en}.ts, indexado pelos mesmos ids — o type-checker
// garante que todo id aqui tenha cópia nos dois idiomas.

export type SectionId = "about" | "projects" | "experience" | "skills" | "contact";

export const SECTION_IDS: SectionId[] = ["about", "projects", "experience", "skills", "contact"];

// ─── Projetos ────────────────────────────────────────────────────────
export type ProjectId =
  | "mafia"
  | "rag-chatbot"
  | "anomaly-detection"
  | "semantic-search"
  | "agents-ai"
  | "mcp-tools-server";

export type ProjectMeta = {
  id: ProjectId;
  /**
   * demo = app no ar (Hugging Face Spaces); code = repositório público;
   * soon = pronto localmente, ainda sem publicar (card sem link).
   */
  kind: "demo" | "code" | "soon";
  /** Obrigatório para demo/code; ausente em "soon". */
  url?: string;
  tags: string[];
};

export const PROJECTS: ProjectMeta[] = [
  {
    // O Space no Hugging Face ainda roda a versão antiga do jogo: volta a
    // "demo" com a url https://renanmiq-langgraph-lobisomem.hf.space quando
    // a engine nova estiver publicada lá.
    id: "mafia",
    kind: "soon",
    tags: ["Multi-agent", "Groq", "Python"],
  },
  {
    id: "rag-chatbot",
    kind: "demo",
    url: "https://renanmiq-rag-chatbot.hf.space",
    tags: ["LangGraph", "Qdrant", "Hybrid + Rerank", "FastAPI", "Gradio"],
  },
  {
    // Repo ainda privado no GitHub: volta a "code" com a url
    // https://github.com/RenanMiqueloti/industrial-anomaly-detection quando abrir.
    id: "anomaly-detection",
    kind: "soon",
    tags: ["IsolationForest", "PyTorch", "SHAP", "Streamlit"],
  },
  {
    id: "semantic-search",
    kind: "soon",
    tags: ["multilingual-e5", "BM25", "RRF", "Evals", "Gradio"],
  },
  {
    id: "agents-ai",
    kind: "code",
    url: "https://github.com/RenanMiqueloti/agents-AI",
    tags: ["LangGraph", "HITL", "MCP", "Evals", "Streamlit"],
  },
  {
    id: "mcp-tools-server",
    kind: "code",
    url: "https://github.com/RenanMiqueloti/mcp-tools-server",
    tags: ["Python", "MCP", "Claude", "Streamable HTTP"],
  },
];

export const MCP_TOOLS = ["datetime_info", "calculate", "text_stats", "json_extract", "http_get"];

export const PROVIDERS = ["Ollama", "Claude", "OpenAI"];

export const projectById = (id: ProjectId) => PROJECTS.find((p) => p.id === id) as ProjectMeta;

// ─── Experiência ─────────────────────────────────────────────────────
// Um emprego por vez. `tone` define a cor da barra no gráfico.
export type ExperienceId = "cruzeiro" | "tamy" | "weg-ds" | "birmind" | "melhor-escola" | "degree";

export type ExperienceMeta = {
  id: ExperienceId;
  /** group = vínculo que agrupa papéis; role = papel; education = formação */
  kind: "group" | "role" | "education";
  start: number;
  /** null = em andamento */
  end: number | null;
  depth: 0 | 1;
  tone: "current" | "ai" | "data" | "web" | "education";
};

export const EXPERIENCE: ExperienceMeta[] = [
  { id: "cruzeiro", kind: "role", start: 2026, end: null, depth: 0, tone: "current" },
  { id: "tamy", kind: "role", start: 2025, end: 2026, depth: 0, tone: "ai" },
  { id: "weg-ds", kind: "role", start: 2023, end: 2025, depth: 0, tone: "data" },
  { id: "birmind", kind: "role", start: 2022, end: 2023, depth: 0, tone: "data" },
  { id: "melhor-escola", kind: "role", start: 2019, end: 2020, depth: 0, tone: "web" },
  { id: "degree", kind: "education", start: 2019, end: 2023, depth: 0, tone: "education" },
];

/** Eixo do gráfico, em anos. */
export const TIMELINE = { from: 2019, to: 2027 };

// ─── Stack ───────────────────────────────────────────────────────────
export type StackId = "agents" | "llm" | "rag" | "ml" | "ops" | "infra";

// Ordem = frequência de uso (os primeiros são do dia a dia).
export const STACK: { id: StackId; items: string[] }[] = [
  {
    id: "agents",
    items: ["LangGraph", "MCP", "LangChain", "Tool-use", "Multi-agent", "HITL", "Memory", "Guardrails"],
  },
  {
    id: "llm",
    items: [
      "Anthropic Claude",
      "OpenAI GPT",
      "Gemini",
      "Groq",
      "Ollama",
      "Prompt engineering",
      "Embeddings",
      "Hugging Face",
    ],
  },
  {
    id: "rag",
    items: ["RAG", "Hybrid search", "Re-ranking", "Qdrant", "pgvector", "BM25", "multilingual-e5"],
  },
  { id: "ml", items: ["PyTorch", "scikit-learn", "pandas", "SHAP", "Computer Vision", "Looker"] },
  {
    id: "ops",
    items: ["LangSmith", "Langfuse", "Evals", "Tracing", "Prometheus", "Docker", "CI/CD"],
  },
  {
    id: "infra",
    items: [
      "Python",
      "FastAPI",
      "Pydantic",
      "Postgres",
      "Redis",
      "AWS",
      "TypeScript",
      "Next.js",
      "Vercel",
      "PostHog",
      "Gradio",
      "Streamlit",
      "Git",
      "WSL",
      "Claude Code",
    ],
  },
];
