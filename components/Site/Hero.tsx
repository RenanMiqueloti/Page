// components/Site/Hero.tsx
// Nome, uma frase e a ilustração com "traço vivo" (3 quadros em loop).

import { track } from "../../lib/analytics";
import { useLocale } from "../../lib/useLocale";

const FRAMES = ["/assets/avatar/boil-1.webp", "/assets/avatar/boil-2.webp", "/assets/avatar/boil-3.webp"];

const Avatar = () => {
  const { t } = useLocale();
  return (
    <figure className="k-fd2 relative m-0 h-[200px] w-[200px] justify-self-center md:h-[340px] md:w-[340px]">
      <svg
        aria-hidden="true"
        viewBox="0 0 364 364"
        className="absolute overflow-visible"
        style={{ left: "-6.6%", top: "-6.6%", width: "113.2%", height: "113.2%" }}
      >
        <circle cx="182" cy="182" r="180" style={{ fill: "none", stroke: "var(--k-bsub)", strokeWidth: 1 }} />
        <circle
          className="ring"
          cx="182"
          cy="182"
          r="180"
          style={{
            fill: "none",
            stroke: "var(--k-acc)",
            strokeWidth: 2,
            strokeDasharray: "136 1131",
            transformOrigin: "182px 182px",
          }}
        />
      </svg>
      <div role="img" aria-label={t.hero.photoAlt} className="relative h-full w-full">
        {FRAMES.map((src, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={src}
            className={`boil b${i + 1} absolute inset-0 block h-full w-full rounded-full`}
            src={src}
            alt=""
            width={340}
            height={340}
            fetchPriority={i === 0 ? "high" : undefined}
            decoding="async"
          />
        ))}
      </div>
    </figure>
  );
};

const Hero = () => {
  const { t } = useLocale();
  const h = t.hero;
  return (
    <section
      id="about"
      className="grid items-center gap-10 pb-8 pt-10 md:grid-cols-2 md:gap-12 md:pb-14 md:pt-[72px]"
    >
      <div>
        <p className="k-fd k-label">{h.place}</p>
        <h1 className="k-h1 k-cond">
          <span className="k-ln">
            <span>Renan</span>
          </span>
          <span className="k-ln">
            <span>
              Miqueloti<span style={{ color: "var(--k-acc)" }}>.</span>
            </span>
          </span>
        </h1>
        <p className="k-fd mt-5 max-w-[540px] text-[17px] font-light leading-[1.45] md:mt-7 md:text-[20px]">
          {h.lead}
        </p>
        <div className="k-fd2 mt-6 flex flex-col gap-px sm:flex-row sm:flex-wrap md:mt-8">
          <a
            href="#projects"
            className="k-btn k-primary sm:min-w-[200px]"
            onClick={() => track("cta_click", { cta: "projects" })}
          >
            <span>{h.ctaProjects}</span>
            <span className="k-ar" aria-hidden="true">
              ↓
            </span>
          </a>
          <a
            href="#contact"
            className="k-btn sm:min-w-[200px]"
            onClick={() => track("cta_click", { cta: "contact" })}
          >
            <span>{h.ctaContact}</span>
            <span className="k-ar" aria-hidden="true">
              →
            </span>
          </a>
        </div>
      </div>
      <Avatar />
    </section>
  );
};

export const Summary = () => {
  const { t } = useLocale();
  return (
    <section aria-label={t.summary.label} className="k-grid k-rv md:grid-cols-3">
      {t.summary.items.map((it) => (
        <div key={it.label} className="p-6" style={{ background: "var(--k-bg)" }}>
          <p className="k-label">{it.label}</p>
          <p className="m-0 mt-2 text-[16px]">{it.value}</p>
          <p className="m-0 mt-1 text-[13px]" style={{ color: "var(--k-tx2)" }}>
            {it.detail}
          </p>
        </div>
      ))}
    </section>
  );
};

export default Hero;
