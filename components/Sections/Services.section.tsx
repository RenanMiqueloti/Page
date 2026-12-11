// components/Sections/Services.section.tsx — o que eu faço (id="services")

import { SERVICE_IDS, type ServiceId } from "../../lib/profile";
import { useT } from "../../lib/useLocale";
import { Activity, Nodes, Search } from "../Icons";
import { SectionHeading } from "../Misc/SectionHeading.component";

const ICONS: Record<ServiceId, typeof Nodes> = {
  agents: Nodes,
  rag: Search,
  observability: Activity,
};

const Services = () => {
  const t = useT();
  const s = t.services;

  return (
    <section id="services" aria-labelledby="services-title" className="py-16 sm:py-24">
      <div className="container-page">
        <SectionHeading id="services" eyebrow={s.eyebrow} title={s.title} />

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {SERVICE_IDS.map((id) => {
            const item = s.items[id];
            const Icon = ICONS[id];
            return (
              <article key={id} className="card reveal flex flex-col p-6 sm:p-7">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent-soft text-accent">
                  <Icon size={22} />
                </span>
                <h3 className="mt-6 text-[19px] font-semibold tracking-tight text-fg">{item.title}</h3>
                <p className="mt-2.5 flex-1 text-[15px] leading-relaxed text-fg-2">{item.body}</p>
                <ul className="mt-6 flex flex-wrap gap-1.5">
                  {item.tools.map((tool) => (
                    <li key={tool} className="chip">
                      {tool}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
