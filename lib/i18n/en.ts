import type { Messages } from "./types";

export const en: Messages = {
  meta: {
    title: "Renan Miqueloti · AI Engineer · agents, RAG and observability",
    description:
      "AI Engineer based in Brazil. Agents with tool-use and MCP, LangGraph RAG pipelines, evals and observability.",
    ogLocale: "en_US",
    ogImageAlt: "Renan Miqueloti · AI Engineer · agents, RAG and observability",
    personDescription:
      "Renan Miqueloti works on agents, tool-use, MCP and RAG, always with evals and observability.",
  },
  a11y: {
    skipToContent: "Skip to content",
    primaryNav: "Sections",
    switchLocale: "View the site in Portuguese",
    newTab: "opens in a new tab",
    home: "Home",
    theme: "Theme",
    dark: "Dark",
    light: "Light",
  },
  header: {
    nav: {
      about: "Home",
      projects: "Projects",
      experience: "Experience",
      skills: "Stack",
      contact: "Contact",
    },
  },
  hero: {
    place: "Brazil · remote · GMT-3",
    lead: "AI Engineer. I work on agents, tool-use, MCP and RAG, always with evals and observability.",
    ctaProjects: "See projects",
    ctaContact: "Contact",
    photoAlt: "Illustration of Renan Miqueloti",
  },
  summary: {
    label: "Summary",
    items: [
      { label: "Track record", value: "5 years in data and tech", detail: "3 in applied AI" },
      { label: "Education", value: "Computer & Information Sciences", detail: "bachelor's degree, 2019 to 2023" },
      { label: "Languages", value: "Portuguese · English", detail: "native · B2" },
    ],
  },
  projects: {
    title: "Projects",
    intro:
      "Agents, retrieval and applied ML, each with evals or measured metrics.",
    featured: "featured",
    kind: { demo: "live demo", code: "open source", soon: "coming soon" },
    cta: { demo: "Open demo", code: "View code" },
    seeAll: "All repositories on GitHub",
    demoNote:
      "Demos run on Hugging Face Spaces (free tier) and can take about a minute to wake up.",
    items: {
      mafia: {
        title: "Multi-agent Werewolf",
        description:
          "A multi-agent Werewolf game where every player is an LLM agent with a hidden role, trying to deceive or unmask the others. Each agent knows only the public facts and its own secret, and picks its speech and vote from what it privately thinks. It all runs on free models: three Groq models take turns, and a round finishes in under a minute.",
        flow: ["night", "discussion", "vote"],
        labels: [
          "players at the table, one agent each",
          "public facts",
          "own secret",
          "thinks privately",
          "speech",
          "vote",
          "wolves pick a target",
          "the table votes",
          "↺ next round",
        ],
        figAlt:
          "One round at a table of 8 agents. At night, the wolves attack a player. In the discussion, one agent gets the public facts and its own secret, thinks privately and picks its speech and vote. In the vote, the table eliminates a player.",
      },
      "rag-chatbot": {
        title: "rag-chatbot",
        description:
          "RAG pipeline with LangGraph: retrieve, rerank and generate. Hybrid BM25 + semantic search with RRF, cross-encoder re-ranking, FastAPI streaming and LLM-as-judge evals (relevance, faithfulness and completeness).",
        flow: ["retrieve", "rerank", "generate"],
        labels: ["retrieve · BM25 + semantic", "rerank · cross-encoder", "generate · streaming"],
      },
      "anomaly-detection": {
        title: "industrial-anomaly-detection",
        description:
          "Bearing failure detection (IMS/NASA) trained only on healthy data, with no failure labels. IsolationForest, OC-SVM and AutoEncoder compared, a p99 threshold per bearing, SHAP explanations and a Streamlit dashboard.",
        flow: ["features", "IsolationForest", "p99 threshold"],
        labels: ["p99 threshold"],
        figAlt: "Vibration signal crossing the p99 threshold before the failure",
        stats: [
          ["0.87", "AUC"],
          ["47 h", "of lead time"],
        ],
      },
      "semantic-search": {
        title: "semantic-search-arxiv",
        description:
          "Search in Portuguese or English over 74 AI papers, fully local: multilingual-e5 embeddings + BM25 fused with RRF. A cross-encoder was tested and removed because the eval showed it didn't help on this corpus.",
        flow: ["e5 + BM25", "RRF", "top-k"],
        labels: ["multilingual-e5", "BM25", "RRF → top-k"],
        stats: [
          ["97%", "Recall@5"],
          ["~12 ms", "per query"],
        ],
      },
      "agents-ai": {
        title: "agents-AI",
        description:
          "Runnable AI agents project: a custom MCP server with 4 tools over stdio, LangGraph with human-in-the-loop and model switching between Ollama, Claude and OpenAI.",
        flow: ["MCP server", "LangGraph", "HITL"],
        labels: ["tool call", "asks for review", "approved", "multi-provider"],
        figAlt: "MCP server connected to LangGraph and human review",
      },
      "mcp-tools-server": {
        title: "mcp-tools-server",
        description:
          "MCP server with 6 utility tools over stdio. Works with Claude Desktop and any MCP client.",
        flow: ["MCP client", "stdio", "6 tools"],
        labels: ["MCP client → stdio → tool called"],
      },
    },
  },
  experience: {
    title: "Experience",
    intro: "One job at a time, from web to data to AI. Hover over a period to see what I did.",
    introMobile: "One job at a time, most recent first.",
    now: "now",
    present: "present",
    axis: { work: "work", education: "edu." },
    legend: { web: "web", data: "data and industry", ai: "AI", current: "current" },
    chartAlt: "Timeline of work and education",
    items: {
      cruzeiro: {
        title: "AI Engineer",
        org: "Cruzeiro do Sul",
        years: "2026 to now",
        summary: "Agent deployment and orchestration.",
      },
      tamy: {
        title: "AI Engineer",
        org: "Tamy AI",
        years: "2025 to 2026",
        summary:
          "HITL agents and RAG over internal knowledge bases, automating financial and operational decisions.",
      },
      "weg-ds": {
        title: "Data Scientist",
        org: "WEG",
        years: "2023 to 2025",
        summary: "Applied ML for industrial automation and process optimization.",
      },
      birmind: {
        title: "Systems analyst",
        org: "BirminD (WEG Group)",
        years: "2022 to 2023",
        summary: "Industry 4.0 with Python, Git, Looker, support and analysis.",
      },
      "melhor-escola": {
        title: "Web intern",
        org: "Melhor Escola",
        years: "2019 to 2020",
        summary: "Front-end and support, during college.",
      },
      degree: {
        title: "Bachelor's degree",
        org: "Computer & Information Sciences",
        years: "2019 to 2023",
        summary: "Computer science education.",
      },
    },
  },
  skills: {
    title: "Stack",
    intro:
      "Ordered by how often I use it. The first items in each group are day-to-day; the rest come in when a project needs them.",
    categories: {
      agents: "Agents and orchestration",
      llm: "LLMs",
      rag: "RAG and retrieval",
      ml: "ML and data",
      ops: "MLOps and observability",
      infra: "Backend, web and tools",
    },
  },
  contact: {
    title: "Contact",
    body: "Open to conversations about AI Engineering, working remotely from Brazil.",
  },
  footer: {
    secret: "press {key} to open the terminal",
    openTerminal: "Open the terminal",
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
      uptime: "∞ since 2019",
    },
    cvTitle: "Timeline · Renan Miqueloti",
    degree: "B.Sc. in Computer & Information Sciences (2019–2023)",
    greet: "hi! try `help`, `neofetch` or ask about projects.",
    tool: "tool",
    persona: {
      location: "Brazil · remote",
      focus: "agents, RAG and AI Ops",
      approach: "evals and observability by default",
      available: "open to AI Engineering conversations",
      langs: "en (B2) · pt-br (native)",
    },
  },
};
