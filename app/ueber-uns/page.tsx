import Image from "next/image";
import type { Metadata } from "next";
import { CtaButton } from "@/components/cta-button";
import { LocalBusinessJsonLd } from "@/components/local-business-jsonld";
import { SectionIntro } from "@/components/section-intro";
import { business } from "@/data/site";

export const metadata: Metadata = {
  title: "Über uns",
  description:
    "Über Coiffeur ZickZack in Büren zum Hof: Inhaberin Caroline Tüscher und ein Team mit laufender Weiterbildung."
};

export default function AboutPage() {
  return (
    <>
      <LocalBusinessJsonLd path="/ueber-uns" />
      <SectionIntro
        eyebrow="Über uns"
        title="Coiffeur mit Leidenschaft und Weiterbildung"
        text="Inhaberin Caroline Tüscher führt Coiffeur ZickZack mit dem Anspruch, jede Kundin und jeden Kunden typgerecht, ehrlich und trendorientiert zu beraten."
      >
        <CtaButton href="/kontakt">Termin anfragen</CtaButton>
      </SectionIntro>

      <section className="section-shell py-10">
        <article className="card p-7">
          <div className="grid items-start gap-8 md:grid-cols-[260px_1fr]">
            <div className="overflow-hidden rounded-xl border border-[#8f6038]/20 bg-white/50">
            <Image
              src="/caroline-tuescher.jpg"
              alt="Caroline Tüscher, Coiffeur ZickZack"
              width={255}
              height={340}
              className="h-auto w-full object-cover"
            />
            <p className="px-4 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#6b4a30]">
              Caroline Tüscher, Geschäftsführerin
            </p>
            </div>

            <div>
              <h2 className="font-[var(--font-heading)] text-3xl">Unser Anspruch</h2>
              <p className="mt-4 text-sm leading-7 text-ink/80">
                Bei Coiffeur ZickZack steht nicht nur der Haarschnitt im Mittelpunkt, sondern der gesamte Eindruck, den Sie mit
                nach Hause nehmen. Wir nehmen uns bewusst Zeit für eine persönliche Beratung, hören zu und empfehlen nur, was
                wirklich zu Ihrem Typ, Ihrem Alltag und Ihrer Haarstruktur passt.
              </p>
              <p className="mt-4 text-sm leading-7 text-ink/80">
                Unser Ziel ist ein Ergebnis, das am Termin überzeugt und in den Tagen danach genauso gut funktioniert: präzise
                Schnitte, stimmige Farben, ehrliche Empfehlungen und ein Look, der Ihre Persönlichkeit unterstreicht, statt sie zu
                überdecken.
              </p>
              <p className="mt-4 text-sm leading-7 text-ink/80">
                Qualität bedeutet für uns ausserdem Konstanz: sauberes Handwerk, respektvoller Umgang und eine Atmosphäre, in der
                Sie sich entspannt beraten lassen können.
              </p>
            </div>
          </div>
        </article>

        <article className="card mt-6 p-7">
          <h2 className="font-[var(--font-heading)] text-3xl">Standort & Betreuung</h2>
          <p className="mt-4 text-sm leading-7 text-ink/80">
            Unser Salon liegt zentral in {business.address.city}. Wir betreuen Kundschaft aus Büren zum Hof und dem
            umliegenden Seeland.
          </p>
        </article>
      </section>
    </>
  );
}
