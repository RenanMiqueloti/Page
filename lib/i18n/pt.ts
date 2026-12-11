import type { Messages } from "./types";

export const pt: Messages = {
  meta: {
    title: "Renan Miqueloti — AI Engineer · agents, RAG e observabilidade",
    description:
      "AI Engineer no Brasil. Deploy e orquestração de agents em produção, pipelines RAG com LangGraph, evals e observabilidade. Aberto a contratos PJ.",
    ogLocale: "pt_BR",
    ogImageAlt: "Renan Miqueloti — AI Engineer · agents, RAG e observabilidade",
    personDescription:
      "Renan Miqueloti constrói e opera agents em produção — tool-use, MCP, RAG, evals e observabilidade, com foco em qualidade de engenharia.",
  },
  a11y: {
    skipToContent: "Pular para o conteúdo",
    primaryNav: "Navegação principal",
    openMenu: "Abrir menu",
    closeMenu: "Fechar menu",
    switchLocale: "Ver o site em inglês",
    newTab: "abre em nova aba",
    home: "Início",
  },
  header: {
    nav: {
      about: "Início",
      services: "O que eu faço",
      projects: "Projetos",
      experience: "Experiência",
      skills: "Stack",
      contact: "Contato",
    },
    cta: "Contato",
    localeShort: "PT",
    altLocaleShort: "EN",
  },
  hero: {
    status: "Disponível para projetos PJ",
    role: "AI Engineer.",
    lead: "Construo e opero agents em produção — tool‑use, MCP e RAG, com evals e observabilidade como padrão.",
    ctaEmail: "Vamos conversar",
    ctaProjects: "Ver projetos",
    emailSubject: "Contato pelo portfólio",
    photoAlt: "Foto de Renan Miqueloti",
    location: "Brasil · remoto",
    localTime: "Horário local",
    tiles: [
      { label: "Agora", value: "AI Engineer @ Cruzeiro do Sul", detail: "via miqueloti.tech (PJ) · desde 2026" },
      { label: "Antes", value: "Tamy AI · WEG · BirminD", detail: "agents HITL, RAG e ML industrial" },
      { label: "Trajetória", value: "5 anos", detail: "em dados e tecnologia — 3 em IA aplicada", big: true },
      { label: "Idiomas", value: "Português · Inglês", detail: "nativo · B2" },
    ],
  },
  services: {
    eyebrow: "O que eu faço",
    title: "Do protótipo ao agent que roda em produção.",
    items: {
      agents: {
        title: "Agents em produção",
        body: "Orquestração com LangGraph, tool-use e servidores MCP — com human-in-the-loop quando a decisão precisa de revisão.",
        tools: ["LangGraph", "MCP", "tool-use", "HITL", "multi-agent"],
      },
      rag: {
        title: "RAG que dá pra medir",
        body: "Busca híbrida (BM25 + semântica), re-ranking com cross-encoder e evals com LLM-as-judge antes de ir para produção.",
        tools: ["Qdrant", "pgvector", "RRF", "cross-encoder", "evals"],
      },
      observability: {
        title: "Observabilidade e AI Ops",
        body: "Tracing e avaliação contínua com LangSmith e Langfuse: o que o agent fez, quanto custou e onde errou.",
        tools: ["LangSmith", "Langfuse", "tracing", "Docker", "AWS"],
      },
    },
  },
  projects: {
    eyebrow: "Projetos",
    title: "Trabalho selecionado",
    intro:
      "Agents, retrieval e ML aplicado — cada projeto com evals ou métricas medidas. Os projetos profissionais permanecem confidenciais.",
    featured: "Destaque",
    kind: { demo: "Demo ao vivo", code: "Código aberto", soon: "Publicação em breve" },
    soonNote: "Repositório em preparação",
    cta: { demo: "Abrir demo", code: "Ver código" },
    seeAll: "Todos os repositórios no GitHub",
    demoNote:
      "As demos rodam no Hugging Face Spaces (plano gratuito): se estiverem dormindo, levam cerca de um minuto para acordar.",
    labels: { providers: "modelos", tools: "ferramentas" },
    items: {
      mafia: {
        title: "máfia game",
        description:
          "Partida de Lobisomem (Mafia) onde cada jogador é um agente LLM com papel oculto. LangGraph orquestra as fases noite → discussão → voto com contexto isolado por jogador. Gate de regeneração com 19 detectores específicos contra alucinação — atribuição falsa, phantom corpse, fake-claim, confusão de fase.",
        flow: ["noite", "discussão", "voto"],
        highlight: "19 detectores anti-alucinação",
        diagram: { input: "um agente LLM por jogador · papel oculto", loop: "↺ nova rodada" },
      },
      "calc-tutor": {
        title: "tutor de Cálculo I",
        description:
          "Tutor adaptativo com três modos (diagnóstico, consolidação Bloom e flashcards). LangGraph multi-agente com supervisor e handoff A2A entre subgrafos, checkpoint com interrupt/resume, MCP server com 10 tools, fallback Gemini → OpenAI com retry e Langfuse instrumentando 100% das chamadas LLM. 131 testes, cobertura ≥ 84%.",
        flow: ["supervisor", "subgrafos", "handoff A2A"],
        highlight: "131 testes · cobertura ≥ 84%",
        stages: [
          { step: "agents", detail: "supervisor + 3 subgrafos" },
          { step: "MCP", detail: "10 tools · 2 resources" },
          { step: "obs", detail: "Langfuse + Prometheus" },
        ],
      },
      "rag-chatbot": {
        title: "rag-chatbot",
        description:
          "Pipeline RAG com LangGraph orquestrando retrieve → rerank → generate. Hybrid retrieval BM25 + semantic com RRF, cross-encoder re-ranking, FastAPI streaming e harness de evals com LLM-as-judge (relevância, faithfulness, completeness).",
        flow: ["retrieve", "rerank", "generate"],
        highlight: "evals com LLM-as-judge",
        stages: [
          { step: "retrieve", detail: "BM25 + semântico · RRF" },
          { step: "rerank", detail: "cross-encoder" },
          { step: "generate", detail: "FastAPI streaming" },
        ],
      },
      "agents-ai": {
        title: "agents-AI",
        description:
          "Projeto executável de agents de IA: MCP server customizado com 4 ferramentas expostas via stdio, LangGraph HITL e multi-provider (Ollama / Claude / OpenAI).",
        flow: ["MCP server", "LangGraph", "HITL"],
        highlight: "multi-provider",
      },
      "semantic-search": {
        title: "semantic-search-arxiv",
        description:
          "Busca semântica em PT-BR ou inglês sobre 74 papers seminais de IA, 100% local: embeddings multilingual-e5 + BM25 fundidos por RRF. O cross-encoder foi testado e removido porque o eval mostrou que não ajudava neste corpus.",
        flow: ["e5 + BM25", "RRF", "top-k"],
        highlight: "Recall@5 97% · ~12 ms/query",
      },
      "mcp-tools-server": {
        title: "mcp-tools-server",
        description:
          "MCP server customizado com 6 ferramentas utilitárias expostas via stdio: datetime, calculate, text_stats, json_extract, search_knowledge e http_get. Compatível com Claude Desktop e qualquer cliente MCP.",
        flow: ["cliente MCP", "stdio", "6 tools"],
        highlight: "compatível com Claude Desktop",
      },
      "anomaly-detection": {
        title: "industrial-anomaly-detection",
        description:
          "Detecção de falha em rolamentos (dataset IMS/NASA) treinada só com dados saudáveis, sem rótulo de falha. IsolationForest, OC-SVM e AutoEncoder comparados com intervalo de confiança, limiar p99 por rolamento, explicação SHAP e dashboard Streamlit.",
        flow: ["features", "IsolationForest", "limiar p99"],
        highlight: "AUC 0.87 · 47 h de antecedência",
      },
    },
  },
  experience: {
    eyebrow: "Experiência",
    title: "Do front-end à indústria — e agora, agents em produção.",
    intro:
      "Cada barra é um período, como os spans de um trace. O que está em andamento segue aberto até hoje.",
    now: "hoje",
    present: "atual",
    legend: { current: "atual", past: "anterior", education: "formação" },
    items: {
      miqueloti: { title: "miqueloti.tech", org: "Pessoa jurídica (PJ)" },
      cruzeiro: {
        title: "AI Engineer",
        org: "Cruzeiro do Sul",
        summary: "Deploy e orquestração de agents em produção.",
      },
      tamy: {
        title: "AI Engineer",
        org: "Tamy AI",
        summary:
          "Agents HITL e RAG sobre bases internas, automatizando decisões financeiras e operacionais.",
      },
      weg: { title: "WEG", org: "Tempo integral" },
      "weg-ds": {
        title: "Data Scientist",
        org: "WEG",
        summary: "ML aplicado à automação e otimização de processos industriais.",
      },
      birmind: {
        title: "Analista de sistemas",
        org: "BirminD · Grupo WEG",
        summary: "Indústria 4.0 — Python, Git, Looker, suporte e análise.",
      },
      "melhor-escola": {
        title: "Estágio web",
        org: "Melhor Escola",
        summary: "Front-end e suporte.",
      },
      degree: {
        title: "Computer & Information Sciences",
        org: "Bacharelado",
      },
    },
  },
  skills: {
    eyebrow: "Stack",
    title: "Ferramentas do dia a dia",
    intro:
      "Listas ordenadas por frequência de uso. Os primeiros itens fazem parte do meu dia a dia; os demais entram conforme o projeto.",
    categories: {
      agents: "Agents e orquestração",
      llm: "LLMs",
      rag: "RAG e retrieval",
      ml: "ML e dados",
      ops: "MLOps e observabilidade",
      infra: "Backend e infra",
    },
  },
  contact: {
    eyebrow: "Contato",
    title: "Vamos conversar.",
    body: "Aberto a conversas sobre AI Engineering — pleno/sênior, contratação PJ, remoto a partir do Brasil.",
    ctaEmail: "Enviar e-mail",
    copy: "Copiar",
    copied: "Copiado",
    copyLabel: "Copiar endereço de e-mail",
    elsewhere: "ou me encontre em",
  },
  footer: {
    build: "build",
    updated: "atualizado em",
    backToTop: "Voltar ao topo",
    secret: "psst — aperte {key} para abrir o terminal",
    openTerminal: "Abrir o terminal secreto",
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
      uptime: "∞ desde 2018",
    },
    cvTitle: "Trajetória · Renan Miqueloti",
    degree: "bacharelado em Computer & Information Sciences (2019–2023)",
    greet: "oi! tente `help`, `neofetch` ou pergunte sobre projetos.",
    tool: "tool",
    persona: {
      location: "Brasil · remoto",
      focus: "agents, RAG e AI Ops",
      approach: "evals e observabilidade como padrão",
      available: "aberto a contratos PJ",
      langs: "pt-br (nativo) · en (B2)",
    },
  },
};
