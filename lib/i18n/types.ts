import type { ExperienceId, ProjectId, SectionId, StackId } from "../profile";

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
    switchLocale: string;
    newTab: string;
    home: string;
    theme: string;
    dark: string;
    light: string;
  };
  header: {
    nav: Record<SectionId, string>;
  };
  hero: {
    place: string;
    lead: string;
    ctaProjects: string;
    ctaContact: string;
    photoAlt: string;
  };
  summary: {
    label: string;
    items: { label: string; value: string; detail: string }[];
  };
  projects: {
    title: string;
    intro: string;
    featured: string;
    kind: { demo: string; code: string; soon: string };
    cta: { demo: string; code: string };
    seeAll: string;
    demoNote: string;
    items: Record<
      ProjectId,
      {
        title: string;
        description: string;
        /** Etapas curtas (usadas também pelo terminal). */
        flow: string[];
        /** Rótulos da figura animada do card, na ordem em que aparecem. */
        labels: string[];
        /** Descrição da figura para leitores de tela. */
        figAlt?: string;
        /** Números medidos: [valor, rótulo]. */
        stats?: [string, string][];
      }
    >;
  };
  experience: {
    title: string;
    intro: string;
    introMobile: string;
    now: string;
    present: string;
    axis: { work: string; education: string };
    legend: { web: string; data: string; ai: string; current: string };
    chartAlt: string;
    items: Record<
      ExperienceId,
      { title: string; org: string; years: string; summary?: string }
    >;
  };
  skills: {
    title: string;
    intro: string;
    categories: Record<StackId, string>;
  };
  contact: {
    title: string;
    body: string;
  };
  footer: {
    /** "aperte {key} para abrir o terminal" */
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
