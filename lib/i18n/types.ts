import type {
  ExperienceId,
  ProjectId,
  SectionId,
  ServiceId,
  StackId,
} from "../profile";

export type Locale = "pt" | "en";

export type TerminalMessages = {
  title: string;
  hint: string;
  inputLabel: string;
  placeholder: string;
  suggestionsLabel: string;
  logLabel: string;
  thinking: string;
  boot: string[];
  greeting: string;
  helpTitle: string;
  helpGroups: [string, string][];
  helpFooter: string;
  notFound: string; // {cmd}
  intent: string; // {q} {cmd}
  catNotFound: string; // {file}
  lsTip: string;
  historyEmpty: string;
  historyTitle: string;
  exit: [string, string];
  sudoDenied: string;
  sudoReadonly: string;
  hireOpening: string;
  projectsTitle: string;
  allRepos: string;
  contactTitle: string;
  skillsTitle: string;
  nowTitle: string;
  focus: [string, string][];
  fortunes: string[];
  fortuneAuthor: string;
  whoami: string[];
  neofetch: { mode: string; status: string; uptime: string };
  cvTitle: string;
  degree: string;
  greet: string;
  tool: string;
  persona: {
    location: string;
    focus: string;
    approach: string;
    available: string;
    langs: string;
  };
};

export type Messages = {
  meta: {
    title: string;
    description: string;
    ogLocale: string;
    ogImageAlt: string;
    personDescription: string;
  };
  a11y: {
    skipToContent: string;
    primaryNav: string;
    openMenu: string;
    closeMenu: string;
    switchLocale: string;
    newTab: string;
    home: string;
  };
  header: {
    nav: Record<SectionId, string>;
    cta: string;
    localeShort: string;
    altLocaleShort: string;
  };
  hero: {
    status: string;
    role: string;
    lead: string;
    ctaEmail: string;
    ctaProjects: string;
    emailSubject: string;
    photoAlt: string;
    location: string;
    localTime: string;
    /** Tiles do bento logo abaixo do hero. `big` destaca o valor em tamanho grande. */
    tiles: { label: string; value: string; detail: string; big?: boolean }[];
  };
  services: {
    eyebrow: string;
    title: string;
    items: Record<ServiceId, { title: string; body: string; tools: string[] }>;
  };
  projects: {
    eyebrow: string;
    title: string;
    intro: string;
    featured: string;
    kind: { demo: string; code: string; soon: string };
    cta: { demo: string; code: string };
    /** Rodapé do card "soon" (sem link). */
    soonNote: string;
    seeAll: string;
    demoNote: string;
    labels: { providers: string; tools: string };
    items: Record<
      ProjectId,
      {
        title: string;
        description: string;
        flow: string[];
        highlight: string;
        /** Diagrama do card em destaque: entrada do grafo e o laço de rodadas. */
        diagram?: { input: string; loop: string };
        /** Pipeline vertical com o detalhe de cada etapa. */
        stages?: { step: string; detail: string }[];
      }
    >;
  };
  experience: {
    eyebrow: string;
    title: string;
    intro: string;
    now: string;
    present: string;
    legend: { current: string; past: string; education: string };
    items: Record<ExperienceId, { title: string; org: string; summary?: string }>;
  };
  skills: {
    eyebrow: string;
    title: string;
    intro: string;
    categories: Record<StackId, string>;
  };
  contact: {
    eyebrow: string;
    title: string;
    body: string;
    ctaEmail: string;
    copy: string;
    copied: string;
    copyLabel: string;
    elsewhere: string;
  };
  footer: {
    build: string;
    updated: string;
    backToTop: string;
    /** "psst — aperte {key} para abrir o terminal" */
    secret: string;
    openTerminal: string;
  };
  terminalDialog: {
    title: string;
    subtitle: string;
    close: string;
    consoleHint: string;
  };
  notFound: {
    title: string;
    body: string;
    back: string;
  };
  terminal: TerminalMessages;
};
