import type { ReactNode } from "react";

type SectionIntroProps = {
  eyebrow?: string;
  title: string;
  text: string;
  children?: ReactNode;
};

export function SectionIntro({ eyebrow, title, text, children }: SectionIntroProps) {
  return (
    <section className="section-shell pt-12">
      {eyebrow ? (
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8f6038]">{eyebrow}</p>
      ) : null}
      <h1 className="mt-3 font-[var(--font-heading)] text-4xl leading-tight md:text-5xl">{title}</h1>
      <p className="mt-5 max-w-2xl text-lg text-[#3b2b21]/85">{text}</p>
      {children ? <div className="mt-8">{children}</div> : null}
    </section>
  );
}
