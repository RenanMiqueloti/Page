// components/Sections/Projects.section.tsx — trabalho selecionado (id="projects")
// Bento: cada card tem um painel visual com a arquitetura do projeto (fluxo,
// grafo ou ferramentas) + texto. Todos os projetos visíveis, sem carrossel.

import { track } from "../../lib/analytics";
import { PROJECTS, type ProjectId, type ProjectMeta } from "../../lib/profile";
import { PERSON } from "../../lib/site";
import { useT } from "../../lib/useLocale";
import { ArrowUpRight, Github } from "../Icons";
import { SectionHeading } from "../Misc/SectionHeading.component";

// Pipeline em uma linha. A seta fica presa ao passo anterior, então quando a
// linha quebra no celular nunca sobra conector solto no começo da linha.
const Flow = ({ steps }: { steps: string[] }) => (
  <p className="flex flex-wrap items-center gap-y-2">
    <span className="sr-only">{steps.join(" → ")}</span>
    {steps.map((step, i) => (
      <span key={step} aria-hidden="true" className="flex items-center whitespace-nowrap">
        <span className="node">{step}</span>
        {i < steps.length - 1 && <span className="px-2 text-[13px] text-accent">→</span>}
      </span>
    ))}
  </p>
);

// Diagrama do destaque: entrada → grafo LangGraph com laço de rodadas → gate.
const FeaturedDiagram = ({
  steps,
  input,
  loop,
  gate,
}: {
  steps: string[];
  input: string;
  loop: string;
  gate: string;
}) => (
  <figure className="m-0 flex flex-col items-start font-mono text-[12px]">
    <span className="rounded-lg border border-line bg-surface px-2.5 py-1.5 text-fg-2">{input}</span>
    <span aria-hidden="true" className="ml-6 h-5 w-px bg-accent/50" />
    <div className="relative w-full rounded-xl border border-dashed border-line-strong bg-surface/60 px-4 pb-4 pt-6">
      <span className="absolute -top-2.5 left-3 rounded bg-surface-2 px-1.5 text-[11px] font-medium uppercase tracking-[0.12em] text-fg-3">
        LangGraph
      </span>
      <Flow steps={steps} />
      <p className="mt-3 text-fg-3">{loop}</p>
    </div>
    <span aria-hidden="true" className="ml-6 h-5 w-px bg-accent/50" />
    <span className="rounded-lg border border-accent/25 bg-accent-soft px-2.5 py-1.5 font-medium text-accent">
      {gate}
    </span>
  </figure>
);

// Pipeline vertical: etapa (nó) + detalhe ao lado, ligados por uma guia.
const Stages = ({ stages, highlight }: { stages: { step: string; detail: string }[]; highlight: string }) => (
  <div className="flex flex-col">
    <ol className="relative flex flex-col gap-3 before:absolute before:bottom-4 before:left-[13px] before:top-4 before:w-px before:bg-accent/40">
      {stages.map((s) => (
        <li key={s.step} className="relative flex items-center gap-3">
          <span className="relative z-[1] grid h-7 w-7 shrink-0 place-items-center rounded-full border border-line bg-surface">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-accent" />
          </span>
          <span className="node">{s.step}</span>
          <span className="truncate text-[13px] text-fg-2">{s.detail}</span>
        </li>
      ))}
    </ol>
    <p className="mt-4 inline-flex items-center gap-2 border-t border-line pt-3.5 font-mono text-[12px] font-medium text-accent">
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
      {highlight}
    </p>
  </div>
);

const Visual = ({ project }: { project: ProjectMeta }) => {
  const t = useT();
  const labels = t.projects.labels;
  const item = t.projects.items[project.id];

  let body;
  if (item.diagram) {
    body = (
      <FeaturedDiagram
        steps={item.flow}
        input={item.diagram.input}
        loop={item.diagram.loop}
        gate={item.highlight}
      />
    );
  } else if (item.stages) {
    body = <Stages stages={item.stages} highlight={item.highlight} />;
  } else if (project.tools) {
    body = (
      <div className="flex flex-col gap-3">
        <Flow steps={item.flow} />
        <p className="label mt-1">{labels.tools}</p>
        <ul className="grid grid-cols-2 gap-1.5 font-mono text-[12px]">
          {project.tools.map((tool) => (
            <li key={tool} className="truncate rounded-md bg-surface px-2 py-1 text-fg-2 ring-1 ring-line">
              {tool}()
            </li>
          ))}
        </ul>
      </div>
    );
  } else if (project.providers) {
    body = (
      <div className="flex flex-col gap-3">
        <Flow steps={item.flow} />
        <p className="label mt-1">{labels.providers}</p>
        <ul className="flex flex-wrap gap-1.5">
          {project.providers.map((prov) => (
            <li key={prov} className="rounded-lg bg-surface px-3 py-1.5 text-[13px] font-medium text-fg ring-1 ring-line">
              {prov}
            </li>
          ))}
        </ul>
        <p className="inline-flex items-center gap-2 font-mono text-[12px] font-medium text-accent">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
          {item.highlight}
        </p>
      </div>
    );
  } else {
    body = (
      <div className="flex flex-col gap-3">
        <Flow steps={item.flow} />
        <p className="inline-flex items-center gap-2 font-mono text-[12px] font-medium text-accent">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
          {item.highlight}
        </p>
      </div>
    );
  }

  return <div className="rounded-2xl border border-line bg-surface-2/70 p-5">{body}</div>;
};

const ProjectCard = ({ project, className = "" }: { project: ProjectMeta; className?: string }) => {
  const t = useT();
  const p = t.projects;
  const item = p.items[project.id];
  const featured = Boolean(project.featured);
  // "soon" = ainda sem publicar: card estático, sem link nem hover.
  const linked = project.kind !== "soon" && Boolean(project.url);
  const dot = { demo: "bg-success-dot", code: "bg-fg-3", soon: "bg-accent" }[project.kind];

  return (
    <article
      className={`${linked ? "card-link group" : "card"} reveal relative flex flex-col gap-6 p-5 sm:p-6 ${className}`}
    >
      <Visual project={project} />

      <div className="flex flex-1 flex-col px-1">
        <div className="flex flex-wrap items-center gap-2 text-[12.5px] font-medium">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-2.5 py-0.5 text-fg-2">
            <span
              aria-hidden="true"
              className={`h-1.5 w-1.5 rounded-full ${dot}`}
            />
            {p.kind[project.kind]}
          </span>
          {featured && <span className="rounded-full bg-accent-soft px-2.5 py-0.5 text-accent">{p.featured}</span>}
        </div>

        <h3
          className={`mt-4 font-semibold tracking-tight text-fg ${featured ? "text-[clamp(1.5rem,2.6vw,1.9rem)]" : "text-[20px]"}`}
        >
          {linked && project.kind !== "soon" ? (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track("project_click", { id: project.id, title: item.title, featured })}
              className="outline-none after:absolute after:inset-0 after:rounded-[20px] focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-accent"
            >
              {item.title}
              <span className="sr-only"> — {p.cta[project.kind]} ({t.a11y.newTab})</span>
            </a>
          ) : (
            item.title
          )}
        </h3>

        <p className={`mt-2.5 leading-relaxed text-fg-2 ${featured ? "text-[16px]" : "text-[15px]"}`}>
          {item.description}
        </p>

        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Stack">
          {project.tags.map((tag) => (
            <li key={tag} className="chip">
              {tag}
            </li>
          ))}
        </ul>

        {project.kind === "soon" ? (
          <p className="mt-auto pt-6 text-[14px] font-medium text-fg-3">{p.soonNote}</p>
        ) : (
          <div aria-hidden="true" className="mt-auto flex items-center gap-1.5 pt-6 text-[14px] font-medium text-accent">
            {p.cta[project.kind]}
            <ArrowUpRight className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </div>
        )}
      </div>
    </article>
  );
};

// Larguras do bento (12 colunas no desktop), na ordem de PROJECTS:
// destaque 7 + tutor 5 · RAG 5 + agents 7 · busca, MCP e ML em terços.
const SPANS: Record<ProjectId, string> = {
  mafia: "lg:col-span-7",
  "calc-tutor": "lg:col-span-5",
  "rag-chatbot": "lg:col-span-5",
  "agents-ai": "lg:col-span-7",
  "semantic-search": "lg:col-span-4",
  "mcp-tools-server": "lg:col-span-4",
  "anomaly-detection": "lg:col-span-4",
};

const Projects = () => {
  const t = useT();
  const p = t.projects;

  return (
    <section id="projects" aria-labelledby="projects-title" className="py-16 sm:py-24">
      <div className="container-page">
        <SectionHeading id="projects" eyebrow={p.eyebrow} title={p.title} intro={p.intro} />

        <div className="mt-10 grid gap-4 lg:grid-cols-12">
          {PROJECTS.map((proj) => (
            <ProjectCard key={proj.id} project={proj} className={SPANS[proj.id]} />
          ))}
        </div>

        <div className="reveal mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <a
            href={PERSON.github}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track("projects_see_all_click")}
            className="btn-secondary self-start"
          >
            <Github size={16} />
            {p.seeAll}
            <ArrowUpRight size={15} className="text-fg-3" />
            <span className="sr-only">({t.a11y.newTab})</span>
          </a>
          <p className="max-w-md text-[13px] leading-relaxed text-fg-3 sm:text-right">{p.demoNote}</p>
        </div>
      </div>
    </section>
  );
};

export default Projects;
