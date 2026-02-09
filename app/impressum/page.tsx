import type { Metadata } from "next";
import { LocalBusinessJsonLd } from "@/components/local-business-jsonld";
import { SectionIntro } from "@/components/section-intro";
import { business } from "@/data/site";

export const metadata: Metadata = {
  title: "Impressum",
  description: "Impressum von Coiffeur ZickZack gemäss Schweizer Anforderungen."
};

export default function ImpressumPage() {
  return (
    <>
      <LocalBusinessJsonLd path="/impressum" />
      <SectionIntro
        eyebrow="Impressum"
        title="Anbieterkennzeichnung"
        text="Pflichtangaben gemäss den in der Schweiz üblichen Transparenzanforderungen für geschäftliche Online-Auftritte."
      />

      <section className="section-shell py-10">
        <article className="card space-y-5 p-7 text-sm leading-7 text-ink/85">
          <h2 className="text-xl font-semibold">Verantwortliche Anbieterin</h2>
          <p>
            {business.legalName}
            <br />
            Inhaberin: {business.owner}
            <br />
            {business.address.street}
            <br />
            {business.address.postalCode} {business.address.city}
            <br />
            Schweiz
          </p>

          <h2 className="text-xl font-semibold">Kontakt</h2>
          <p>
            Telefon: {business.phoneDisplay}
            <br />
            E-Mail: {business.email}
          </p>

          <h2 className="text-xl font-semibold">Haftungsausschluss</h2>
          <p>
            Trotz sorgfältiger inhaltlicher Kontrolle übernehmen wir keine Gewähr für die Aktualität, Richtigkeit und
            Vollständigkeit der bereitgestellten Informationen. Für Inhalte externer Links sind ausschliesslich deren Betreiber
            verantwortlich.
          </p>

          <h2 className="text-xl font-semibold">Urheberrechte</h2>
          <p>
            Die Inhalte und Werke auf dieser Website unterliegen dem schweizerischen Urheberrecht. Jede Verwertung ausserhalb der
            Grenzen des Urheberrechts bedarf der vorgängigen schriftlichen Zustimmung der Rechteinhaberin.
          </p>
        </article>
      </section>
    </>
  );
}
