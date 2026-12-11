type Props = {
  /** id da seção — o título recebe `${id}-title` para aria-labelledby */
  id: string;
  eyebrow: string;
  title: string;
  intro?: string;
};

export const SectionHeading = ({ id, eyebrow, title, intro }: Props) => (
  <div className="reveal max-w-3xl">
    <p className="eyebrow">{eyebrow}</p>
    <h2
      id={`${id}-title`}
      className="mt-4 text-[clamp(1.9rem,4vw,2.75rem)] font-semibold leading-[1.06] tracking-display text-fg"
    >
      {title}
    </h2>
    {intro && <p className="mt-4 max-w-2xl text-pretty text-[17px] leading-relaxed text-fg-2">{intro}</p>}
  </div>
);

export default SectionHeading;
