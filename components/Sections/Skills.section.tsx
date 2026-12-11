// components/Sections/Skills.section.tsx — stack (id="skills")

import { STACK } from "../../lib/profile";
import { useT } from "../../lib/useLocale";
import { SectionHeading } from "../Misc/SectionHeading.component";

const Skills = () => {
  const t = useT();
  const s = t.skills;

  return (
    <section id="skills" aria-labelledby="skills-title" className="py-16 sm:py-24">
      <div className="container-page">
        <SectionHeading id="skills" eyebrow={s.eyebrow} title={s.title} intro={s.intro} />

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {STACK.map((cat) => (
            <div key={cat.id} className="card reveal p-6">
              <h3 className="text-[16px] font-semibold tracking-tight text-fg">{s.categories[cat.id]}</h3>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {cat.items.map((item, j) => (
                  <li
                    key={item}
                    className={
                      j < 3
                        ? "inline-flex items-center rounded-full border border-accent/20 bg-accent-soft px-2.5 py-1 text-[12.5px] font-medium leading-none text-accent"
                        : "chip"
                    }
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
