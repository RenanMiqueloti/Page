import type { Messages } from "./types";

export const en: Messages = {
  meta: {
    title: "Renan Miqueloti — AI Engineer · agents, RAG and observability",
    description:
      "AI Engineer based in Brazil. Production agent deployment and orchestration, LangGraph RAG pipelines, evals and observability. Open to contract work.",
    ogLocale: "en_US",
    ogImageAlt: "Renan Miqueloti — AI Engineer · agents, RAG and observability",
    personDescription:
      "Renan Miqueloti builds and operates agents in production — tool-use, MCP, RAG, evals and observability, with a focus on engineering quality.",
  },
  a11y: {
    skipToContent: "Skip to content",
    primaryNav: "Primary navigation",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    switchLocale: "View the site in Portuguese",
    newTab: "opens in a new tab",
    home: "Home",
  },
  header: {
    nav: {
      about: "Home",
      services: "What I do",
      projects: "Work",
      experience: "Experience",
      skills: "Stack",
      contact: "Contact",
    },
    cta: "Contact",
    localeShort: "EN",
    altLocaleShort: "PT",
  },
  hero: {
    status: "Available for contract work",
    role: "AI Engineer.",
    lead: "I build and operate agents in production — tool‑use, MCP and RAG, with evals and observability by default.",
    ctaEmail: "Let's talk",
    ctaProjects: "See projects",
    emailSubject: "Hello from your portfolio",
    photoAlt: "Photo of Renan Miqueloti",
    location: "Brazil · remote",
    localTime: "Local time",
    tiles: [
      { label: "Now", value: "AI Engineer @ Cruzeiro do Sul", detail: "via miqueloti.tech (contractor) · since 2026" },
      { label: "Before", value: "Tamy AI · WEG · BirminD", detail: "HITL agents, RAG and industrial ML" },
      { label: "Track record", value: "5 years", detail: "in data & tech — 3 in applied AI", big: true },
      { label: "Languages", value: "Portuguese · English", detail: "native · B2" },
    ],
  },
  services: {
    eyebrow: "What I do",
    title: "From prototype to an agent that runs in production.",
    items: {
      agents: {
        title: "Agents in production",
        body: "Orchestration with LangGraph, tool-use and MCP servers — with human-in-the-loop where a decision needs review.",
        tools: ["LangGraph", "MCP", "tool-use", "HITL", "multi-agent"],
      },
      rag: {
        title: "RAG you can measure",
        body: "Hybrid search (BM25 + semantic), cross-encoder re-ranking and LLM-as-judge evals before anything ships.",
        tools: ["Qdrant", "pgvector", "RRF", "cross-encoder", "evals"],
      },
      observability: {
        title: "Observability & AI Ops",
        body: "Tracing and continuous evaluation with LangSmith and Langfuse: what the agent did, what it cost and where it failed.",
        tools: ["LangSmith", "Langfuse", "tracing", "Docker", "AWS"],
      },
    },
  },
  projects: {
    eyebrow: "Work",
    title: "Selected work",
    intro:
      "Agents, retrieval and applied ML — every project backed by evals or measured metrics. Professional projects remain confidential.",
    featured: "Featured",
    kind: { demo: "Live demo", code: "Open source", soon: "Coming soon" },
    soonNote: "Repository being prepared",
    cta: { demo: "Open demo", code: "View code" },
    seeAll: "All repositories on GitHub",
    demoNote:
      "Demos run on Hugging Face Spaces (free tier): if they're asleep, they take about a minute to wake up.",
    labels: { providers: "models", tools: "tools" },
    items: {
      mafia: {
        title: "mafia game",
        description:
          "Werewolf (Mafia) game where each player is an independent LLM agent with a hidden role. LangGraph orchestrates night → discussion → vote with per-player context isolation. Regen gate with 19 specific detectors against hallucination — false attribution, phantom corpse, fake-claim, phase confusion.",
        flow: ["night", "discussion", "vote"],
        highlight: "19 hallucination detectors",
        diagram: { input: "one LLM agent per player · hidden role", loop: "↺ next round" },
      },
      "calc-tutor": {
        title: "Calculus I tutor",
        description:
          "Adaptive tutor with three modes (diagnosis, Bloom consolidation and flashcards). Multi-agent LangGraph with a supervisor and A2A handoff between subgraphs, checkpointing with interrupt/resume, an MCP server with 10 tools, Gemini → OpenAI fallback with retries and Langfuse tracing 100% of LLM calls. 131 tests, ≥ 84% coverage.",
        flow: ["supervisor", "subgraphs", "A2A handoff"],
        highlight: "131 tests · ≥ 84% coverage",
        stages: [
          { step: "agents", detail: "supervisor + 3 subgraphs" },
          { step: "MCP", detail: "10 tools · 2 resources" },
          { step: "obs", detail: "Langfuse + Prometheus" },
        ],
      },
      "rag-chatbot": {
        title: "rag-chatbot",
        description:
          "RAG pipeline with LangGraph orchestrating retrieve → rerank → generate. Hybrid retrieval BM25 + semantic with RRF, cross-encoder re-ranking, FastAPI streaming and an LLM-as-judge eval harness (relevance, faithfulness, completeness).",
        flow: ["retrieve", "rerank", "generate"],
        highlight: "LLM-as-judge evals",
        stages: [
          { step: "retrieve", detail: "BM25 + semantic · RRF" },
          { step: "rerank", detail: "cross-encoder" },
          { step: "generate", detail: "FastAPI streaming" },
        ],
      },
      "agents-ai": {
        title: "agents-AI",
        description:
          "Runnable project for AI agents: custom MCP server with 4 tools exposed via stdio, LangGraph HITL and multi-provider (Ollama / Claude / OpenAI).",
        flow: ["MCP server", "LangGraph", "HITL"],
        highlight: "multi-provider",
      },
      "semantic-search": {
        title: "semantic-search-arxiv",
        description:
          "Semantic search in Portuguese or English over 74 seminal AI papers, fully local: multilingual-e5 embeddings + BM25 fused with RRF. A cross-encoder was tested and dropped because the eval showed it didn't help on this corpus.",
        flow: ["e5 + BM25", "RRF", "top-k"],
        highlight: "Recall@5 97% · ~12 ms/query",
      },
      "mcp-tools-server": {
        title: "mcp-tools-server",
        description:
          "Custom MCP server with 6 utility tools exposed via stdio: datetime, calculate, text_stats, json_extract, search_knowledge and http_get. Compatible with Claude Desktop and any MCP client.",
        flow: ["MCP client", "stdio", "6 tools"],
        highlight: "works with Claude Desktop",
      },
      "anomaly-detection": {
        title: "industrial-anomaly-detection",
        description:
          "Bearing failure detection (IMS/NASA dataset) trained on healthy data only, with no failure labels. IsolationForest, OC-SVM and an AutoEncoder compared with confidence intervals, a per-bearing p99 threshold, SHAP explanations and a Streamlit dashboard.",
        flow: ["features", "IsolationForest", "p99 threshold"],
        highlight: "AUC 0.87 · 47 h lead time",
      },
    },
  },
  experience: {
    eyebrow: "Experience",
    title: "From front-end to industry — and now, agents in production.",
    intro: "Each bar is a period, like spans in a trace. Ongoing work stays open until today.",
    now: "today",
    present: "present",
    legend: { current: "current", past: "past", education: "education" },
    items: {
      miqueloti: { title: "miqueloti.tech", org: "Contractor (PJ)" },
      cruzeiro: {
        title: "AI Engineer",
        org: "Cruzeiro do Sul",
        summary: "Production agent deployment and orchestration.",
      },
      tamy: {
        title: "AI Engineer",
        org: "Tamy AI",
        summary:
          "HITL agents and RAG over internal knowledge bases, automating financial and operational decisions.",
      },
      weg: { title: "WEG", org: "Full-time" },
      "weg-ds": {
        title: "Data Scientist",
        org: "WEG",
        summary: "Applied ML for industrial automation and process optimization.",
      },
      birmind: {
        title: "Systems analyst",
        org: "BirminD · WEG Group",
        summary: "Industry 4.0 — Python, Git, Looker, support and analysis.",
      },
      "melhor-escola": {
        title: "Web intern",
        org: "Melhor Escola",
        summary: "Front-end and support.",
      },
      degree: {
        title: "Computer & Information Sciences",
        org: "Bachelor's degree",
      },
    },
  },
  skills: {
    eyebrow: "Stack",
    title: "Day-to-day tooling",
    intro:
      "Lists ordered by usage frequency. The leading items are part of my day-to-day; the rest come in as the project demands.",
    categories: {
      agents: "Agents & orchestration",
      llm: "LLMs",
      rag: "RAG & retrieval",
      ml: "ML & data",
      ops: "MLOps & observability",
      infra: "Backend & infra",
    },
  },
  contact: {
    eyebrow: "Contact",
    title: "Let's talk.",
    body: "Open to AI Engineering conversations — mid/senior, contractor (PJ), remote from Brazil.",
    ctaEmail: "Send an email",
    copy: "Copy",
    copied: "Copied",
    copyLabel: "Copy email address",
    elsewhere: "or find me on",
  },
  footer: {
    build: "build",
    updated: "updated",
    backToTop: "Back to top",
    secret: "psst — press {key} to open the terminal",
    openTerminal: "Open the secret terminal",
  },
  terminalDialog: {
    title: "You found the terminal.",
    subtitle: "renan.agent — the agent that answers about Renan",
    close: "Close terminal",
    consoleHint: "◆ renan.agent — press ` (backtick) or Ctrl+K to open the terminal.",
  },
  notFound: {
    title: "Route not found.",
    body: "The agent looked everywhere, but this page doesn't exist.",
    back: "Back to home",
  },
  terminal: {
    title: "interactive session",
    hint: "↑↓ history · Tab completes",
    inputLabel: "Type a command or question for the agent",
    placeholder: "try: neofetch",
    suggestionsLabel: "Shortcuts",
    logLabel: "Terminal output",
    thinking: "thinking",
    boot: [
      "[boot]  starting renan.agent v{version} ...",
      "[ok]    loaded persona.json",
      "[ok]    tools: langgraph, mcp, rag, evals",
      "[ok]    tracing: on",
      "[ready] agent online · Brazil · remote",
    ],
    greeting:
      "Hi! I'm Renan's agent. Ask about projects, experience or stack — or type `help`.",
    helpTitle: "available commands:",
    helpGroups: [
      ["INFO", "whoami · neofetch · cv · banner"],
      ["DATA", "projects · skills · now · contact"],
      ["EXPLORE", "tree · ls · cat <file>"],
      ["SYSTEM", "uname · date · ps · history · clear"],
      ["FUN", "fortune · echo <txt> · sudo hire"],
    ],
    helpFooter: "↑/↓ history · Tab completes · Ctrl+L clears · free-form questions work too",
    notFound: "didn't get “{cmd}”. try `help`.",
    intent: "understood “{q}” → `{cmd}`",
    catNotFound: "cat: {file}: no such file. try `ls`.",
    lsTip: "tip: `cat <file>` to read · `tree` for the full tree.",
    historyEmpty: "no commands yet. try `help`.",
    historyTitle: "history:",
    exit: ["embedded terminal — nowhere to exit to.", "use `clear` to clear the screen."],
    sudoDenied: "sudo: permission denied.",
    sudoReadonly: "sudo: read-only terminal.",
    hireOpening: "opening a contact channel.",
    projectsTitle: "projects:",
    allRepos: "all public repositories",
    contactTitle: "contact:",
    skillsTitle: "stack:",
    nowTitle: "current focus:",
    focus: [
      ["FOCUS", "tool-using agents, RAG and AI Ops."],
      ["MODE", "evals and observability by default."],
      ["STACK", "LangGraph, LangChain, MCP, Qdrant, Python, FastAPI, AWS."],
    ],
    fortunes: [
      "An LLM is a text-to-text function. Everything else is product.",
      "The best agent knows when to ask.",
      "A good model delivers. A great model delivers fast.",
      "Every agent architecture ends up as a state machine.",
      "In production, latency is UX.",
      "There's no ML without bad data.",
      "Evals first, prompts later.",
      "Good retrieval beats a long prompt.",
    ],
    fortuneAuthor: "— anonymous.",
    whoami: [
      "Renan Miqueloti — AI Engineer.",
      "LLM systems architecture: retrieval, evals and observability applied to AI pipelines.",
    ],
    neofetch: {
      mode: "hands-on · honest about scope",
      status: "online · available",
      uptime: "∞ since 2018",
    },
    cvTitle: "Timeline · Renan Miqueloti",
    degree: "B.Sc. in Computer & Information Sciences (2019–2023)",
    greet: "hi! try `help`, `neofetch` or ask about projects.",
    tool: "tool",
    persona: {
      location: "Brazil · remote",
      focus: "agents, RAG and AI Ops",
      approach: "evals and observability by default",
      available: "open to contract work",
      langs: "en (B2) · pt-br (native)",
    },
  },
};
