// components/Site/Stack.tsx

import { STACK } from "../../lib/profile";
import { useLocale } from "../../lib/useLocale";

const Stack = () => {
  const { t } = useLocale();
  return (
    <section id="skills" className="k-section pb-16 md:pb-28">
      <div className="k-head k-rv">
        <h2 className="k-h2 k-cond">{t.skills.title}</h2>
        <p className="k-intro">{t.skills.intro}</p>
      </div>
      <div className="k-grid md:grid-cols-2 lg:grid-cols-3">
        {STACK.map((s) => (
          <div key={s.id} className="k-tile k-rv md:!p-7">
            <h3 className="k-label k-acc">{t.skills.categories[s.id]}</h3>
            <ul className="k-tags">
              {s.items.map((x) => (
                <li key={x} className="k-tag">
                  {x}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Stack;
