import type { Metadata } from "next";
import { CtaButton } from "@/components/cta-button";
import { LocalBusinessJsonLd } from "@/components/local-business-jsonld";
import { SectionIntro } from "@/components/section-intro";
import { services } from "@/data/site";

export const metadata: Metadata = {
  title: "Leistungen",
  description:
    "Leistungen von Coiffeur ZickZack in Büren zum Hof: Schnitt, Farbe, Styling und individuelle Pflegeberatung."
};

export default function ServicesPage() {
  return (
    <>
      <LocalBusinessJsonLd path="/leistungen" />
      <SectionIntro
        eyebrow="Leistungen"
        title="Typgerecht, modern und persönlich"
        text="Von präzisen Schnitten bis zu stimmigen Farbresultaten: Jede Leistung beginnt mit einer klaren Beratung und endet mit einem Look, der zu Ihnen passt."
      >
        <div className="flex flex-wrap gap-3">
          <CtaButton href="/kontakt">Termin anfragen</CtaButton>
          <CtaButton href="/ueber-uns" variant="secondary">
            Mehr über uns
          </CtaButton>
        </div>
      </SectionIntro>

      <section className="section-shell py-10">
        <div className="grid gap-5 md:grid-cols-2">
          {services.map((service) => (
            <article key={service.title} className="card p-7">
              <h2 className="font-[var(--font-heading)] text-3xl">{service.title}</h2>
              <p className="mt-4 text-sm leading-7 text-ink/80">{service.text}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
