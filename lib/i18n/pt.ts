import type { Messages } from "./types";

export const pt: Messages = {
  meta: {
    title: "Renan Miqueloti · AI Engineer · agents, RAG e observabilidade",
    description:
      "AI Engineer no Brasil. Agents com tool-use e MCP, pipelines RAG com LangGraph, evals e observabilidade.",
    ogLocale: "pt_BR",
    ogImageAlt: "Renan Miqueloti · AI Engineer · agents, RAG e observabilidade",
    personDescription:
      "Renan Miqueloti trabalha com agents, tool-use, MCP e RAG, sempre com evals e observabilidade.",
  },
  a11y: {
    skipToContent: "Pular para o conteúdo",
    primaryNav: "Seções",
    switchLocale: "Ver o site em inglês",
    newTab: "abre em nova aba",
    home: "Início",
    theme: "Tema",
    dark: "Escuro",
    light: "Claro",
  },
  header: {
    nav: {
      about: "Início",
      projects: "Projetos",
      experience: "Experiência",
      skills: "Stack",
      contact: "Contato",
    },
  },
  hero: {
    place: "Brasil · remoto · GMT-3",
    lead: "AI Engineer. Trabalho com agents, tool-use, MCP e RAG, sempre com evals e observabilidade.",
    ctaProjects: "Ver projetos",
    ctaContact: "Contato",
    photoAlt: "Ilustração de Renan Miqueloti",
  },
  summary: {
    label: "Resumo",
    items: [
      { label: "Trajetória", value: "5 anos em dados e tecnologia", detail: "3 em IA aplicada" },
      { label: "Formação", value: "Computer & Information Sciences", detail: "bacharelado, 2019 a 2023" },
      { label: "Idiomas", value: "Português · Inglês", detail: "nativo · B2" },
    ],
  },
  projects: {
    title: "Projetos",
    intro:
      "Agents, retrieval e ML aplicado, cada um com evals ou métricas medidas.",
    featured: "destaque",
    kind: { demo: "demo ao vivo", code: "código aberto", soon: "publicação em breve" },
    cta: { demo: "Abrir demo", code: "Ver código" },
    seeAll: "Todos os repositórios no GitHub",
    demoNote:
      "As demos rodam no Hugging Face Spaces (plano gratuito) e podem levar cerca de um minuto para acordar.",
    items: {
      mafia: {
        title: "Lobisomem multi-agente",
        description:
          "Lobisomem multiagente em que cada jogador é um agente LLM com papel oculto, tentando enganar ou desmascarar os outros. Cada agente conhece só os fatos públicos e o próprio segredo, e decide a fala e o voto pelo que pensa em privado. Tudo roda com modelos gratuitos: três modelos do Groq se revezam e a rodada fecha em menos de um minuto.",
        flow: ["noite", "discussão", "voto"],
        labels: [
          "jogadores na mesa, um agente cada",
          "fatos públicos",
          "segredo",
          "pensa em privado",
          "fala",
          "voto",
          "lobos escolhem um alvo",
          "a mesa vota",
          "↺ nova rodada",
        ],
        figAlt:
          "Uma rodada na mesa de 8 agentes. À noite, os lobos atacam um jogador. Na discussão, um agente recebe os fatos públicos e o próprio segredo, pensa em privado e decide a fala e o voto. No voto, a mesa elimina um jogador.",
      },
      "rag-chatbot": {
        title: "rag-chatbot",
        description:
          "Pipeline RAG com LangGraph: retrieve, rerank e generate. Busca híbrida BM25 + semântica com RRF, re-ranking com cross-encoder, streaming com FastAPI e evals com LLM-as-judge (relevância, faithfulness e completude).",
        flow: ["retrieve", "rerank", "generate"],
        labels: ["retrieve · BM25 + semântico", "rerank · cross-encoder", "generate · streaming"],
      },
      "anomaly-detection": {
        title: "industrial-anomaly-detection",
        description:
          "Detecção de falha em rolamentos (IMS/NASA) treinada só com dados saudáveis, sem rótulo de falha. IsolationForest, OC-SVM e AutoEncoder comparados, limiar p99 por rolamento, explicação com SHAP e dashboard em Streamlit.",
        flow: ["features", "IsolationForest", "limiar p99"],
        labels: ["limiar p99"],
        figAlt: "Sinal de vibração que passa do limiar p99 antes da falha",
        stats: [
          ["0.87", "AUC"],
          ["47 h", "de antecedência"],
        ],
      },
      "semantic-search": {
        title: "semantic-search-arxiv",
        description:
          "Busca em PT-BR ou inglês sobre 74 papers de IA, 100% local: embeddings multilingual-e5 + BM25 fundidos por RRF. O cross-encoder foi testado e removido porque o eval mostrou que não ajudava nesse corpus.",
        flow: ["e5 + BM25", "RRF", "top-k"],
        labels: ["multilingual-e5", "BM25", "RRF → top-k"],
        stats: [
          ["97%", "Recall@5"],
          ["~12 ms", "por consulta"],
        ],
      },
      "agents-ai": {
        title: "agents-AI",
        description:
          "Projeto executável de agents de IA: MCP server próprio com 4 ferramentas expostas via stdio, LangGraph com human-in-the-loop e troca de modelo entre Ollama, Claude e OpenAI.",
        flow: ["MCP server", "LangGraph", "HITL"],
        labels: ["tool call", "pede revisão", "aprovado", "multi-provider"],
        figAlt: "MCP server ligado ao LangGraph e à revisão humana",
      },
      "mcp-tools-server": {
        title: "mcp-tools-server",
        description:
          "MCP server com 6 ferramentas utilitárias expostas via stdio. Funciona com o Claude Desktop e com qualquer cliente MCP.",
        flow: ["cliente MCP", "stdio", "6 tools"],
        labels: ["cliente MCP → stdio → ferramenta chamada"],
      },
    },
  },
  experience: {
    title: "Experiência",
    intro: "Um emprego por vez, da web aos dados e à IA. Passe o mouse num período para ver o que fiz.",
    introMobile: "Um emprego por vez, do mais recente ao mais antigo.",
    now: "hoje",
    present: "atual",
    axis: { work: "trab.", education: "form." },
    legend: { web: "web", data: "dados e indústria", ai: "IA", current: "atual" },
    chartAlt: "Linha do tempo de trabalho e formação",
    items: {
      cruzeiro: {
        title: "AI Engineer",
        org: "Cruzeiro do Sul",
        years: "2026 até hoje",
        summary: "Deploy e orquestração de agents.",
      },
      tamy: {
        title: "AI Engineer",
        org: "Tamy AI",
        years: "2025 a 2026",
        summary:
          "Agents HITL e RAG sobre bases internas, automatizando decisões financeiras e operacionais.",
      },
      "weg-ds": {
        title: "Data Scientist",
        org: "WEG",
        years: "2023 a 2025",
        summary: "ML aplicado à automação e otimização de processos industriais.",
      },
      birmind: {
        title: "Analista de sistemas",
        org: "BirminD (Grupo WEG)",
        years: "2022 a 2023",
        summary: "Indústria 4.0 com Python, Git, Looker, suporte e análise.",
      },
      "melhor-escola": {
        title: "Estágio web",
        org: "Melhor Escola",
        years: "2019 a 2020",
        summary: "Front-end e suporte, durante a faculdade.",
      },
      degree: {
        title: "Bacharelado",
        org: "Computer & Information Sciences",
        years: "2019 a 2023",
        summary: "Formação em computação.",
      },
    },
  },
  skills: {
    title: "Stack",
    intro:
      "Ordenada por frequência de uso. Os primeiros itens de cada grupo são do dia a dia; os demais entram conforme o projeto.",
    categories: {
      agents: "Agents e orquestração",
      llm: "LLMs",
      rag: "RAG e retrieval",
      ml: "ML e dados",
      ops: "MLOps e observabilidade",
      infra: "Backend, web e ferramentas",
    },
  },
  contact: {
    title: "Contato",
    body: "Aberto a conversas sobre AI Engineering, remoto a partir do Brasil.",
  },
  footer: {
    secret: "aperte {key} para abrir o terminal",
    openTerminal: "Abrir o terminal",
  },
  terminalDialog: {
    title: "Você achou o terminal.",
    subtitle: "renan.agent — o agent que responde sobre o Renan",
    close: "Fechar terminal",
    consoleHint: "◆ renan.agent — aperte ` (crase) ou Ctrl+K para abrir o terminal.",
  },
  notFound: {
    title: "Rota não encontrada.",
    body: "O agent procurou em todo canto, mas esta página não existe.",
    back: "Voltar ao início",
  },
  terminal: {
    title: "sessão interativa",
    hint: "↑↓ histórico · Tab completa",
    inputLabel: "Digite um comando ou pergunta para o agent",
    placeholder: "experimente: neofetch",
    suggestionsLabel: "Atalhos",
    logLabel: "Saída do terminal",
    thinking: "pensando",
    boot: [
      "[boot]  starting renan.agent v{version} ...",
      "[ok]    loaded persona.json",
      "[ok]    tools: langgraph, mcp, rag, evals",
      "[ok]    tracing: on",
      "[ready] agent online · Brasil · remoto",
    ],
    greeting:
      "Olá! Sou o agent do Renan. Pergunte sobre projetos, experiência ou stack — ou digite `help`.",
    helpTitle: "comandos disponíveis:",
    helpGroups: [
      ["INFO", "whoami · neofetch · cv · banner"],
      ["DADOS", "projects · skills · now · contact"],
      ["EXPLORAR", "tree · ls · cat <arquivo>"],
      ["SISTEMA", "uname · date · ps · history · clear"],
      ["EXTRA", "fortune · echo <txt> · sudo hire"],
    ],
    helpFooter: "↑/↓ histórico · Tab completa · Ctrl+L limpa · perguntas livres também funcionam",
    notFound: "não entendi “{cmd}”. tente `help`.",
    intent: "entendi “{q}” → `{cmd}`",
    catNotFound: "cat: {file}: arquivo não encontrado. tente `ls`.",
    lsTip: "dica: `cat <arquivo>` para ler · `tree` para a árvore completa.",
    historyEmpty: "nenhum comando ainda. tente `help`.",
    historyTitle: "histórico:",
    exit: ["terminal embarcado — não há para onde sair.", "use `clear` para limpar a tela."],
    sudoDenied: "sudo: permissão negada.",
    sudoReadonly: "sudo: terminal somente leitura.",
    hireOpening: "abrindo canal de contato.",
    projectsTitle: "projetos:",
    allRepos: "todos os repositórios públicos",
    contactTitle: "contato:",
    skillsTitle: "stack:",
    nowTitle: "foco atual:",
    focus: [
      ["FOCO", "agents com tool-use, RAG e AI Ops."],
      ["MODO", "evals e observabilidade como padrão."],
      ["STACK", "LangGraph, LangChain, MCP, Qdrant, Python, FastAPI, AWS."],
    ],
    fortunes: [
      "Um LLM é uma função de texto pra texto. Tudo mais é produto.",
      "O melhor agent é o que sabe quando perguntar.",
      "Modelo bom é o que entrega. Modelo ótimo é o que entrega rápido.",
      "Toda arquitetura de agent acaba virando uma máquina de estados.",
      "Em produção, latência é UX.",
      "Não existe ML sem dados ruins.",
      "Eval primeiro, prompt depois.",
      "Retrieval bom resolve mais do que prompt longo.",
    ],
    fortuneAuthor: "— anônimo.",
    whoami: [
      "Renan Miqueloti — AI Engineer.",
      "Arquitetura de sistemas com LLMs: retrieval, evals e observabilidade aplicados a pipelines de IA.",
    ],
    neofetch: {
      mode: "hands-on · honesto sobre escopo",
      status: "online · disponível",
      uptime: "∞ desde 2019",
    },
    cvTitle: "Trajetória · Renan Miqueloti",
    degree: "bacharelado em Computer & Information Sciences (2019–2023)",
    greet: "oi! tente `help`, `neofetch` ou pergunte sobre projetos.",
    tool: "tool",
    persona: {
      location: "Brasil · remoto",
      focus: "agents, RAG e AI Ops",
      approach: "evals e observabilidade como padrão",
      available: "aberto a conversas sobre AI Engineering",
      langs: "pt-br (nativo) · en (B2)",
    },
  },
};
