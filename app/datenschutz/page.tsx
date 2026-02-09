import type { Metadata } from "next";
import { LocalBusinessJsonLd } from "@/components/local-business-jsonld";
import { SectionIntro } from "@/components/section-intro";
import { business } from "@/data/site";

export const metadata: Metadata = {
  title: "Datenschutzerklärung",
  description: "Datenschutzerklärung von Coiffeur ZickZack mit Bezug zum schweizerischen revDSG."
};

export default function PrivacyPage() {
  return (
    <>
      <LocalBusinessJsonLd path="/datenschutz" />
      <SectionIntro
        eyebrow="Datenschutz"
        title="Datenschutzerklärung (revDSG)"
        text="Diese Datenschutzerklärung erläutert, wie Personendaten im Zusammenhang mit dieser Website gemäss dem revidierten Datenschutzgesetz der Schweiz (revDSG) bearbeitet werden."
      />

      <section className="section-shell py-10">
        <article className="card space-y-5 p-7 text-sm leading-7 text-ink/85">
          <h2 className="text-xl font-semibold">1. Verantwortliche Stelle</h2>
          <p>
            Verantwortlich für die Datenbearbeitung über diese Website ist:
            <br />
            {business.legalName}, {business.address.street}, {business.address.postalCode} {business.address.city}, Schweiz
            <br />
            E-Mail: {business.email}
          </p>

          <h2 className="text-xl font-semibold">2. Bearbeitete Personendaten</h2>
          <p>
            Beim Besuch dieser Website können technische Daten (z. B. IP-Adresse, Datum/Uhrzeit, Browserinformationen) sowie
            freiwillig übermittelte Angaben bei der Kontaktaufnahme (Name, E-Mail, Telefonnummer, Nachricht) bearbeitet werden.
          </p>

          <h2 className="text-xl font-semibold">3. Zweck der Bearbeitung</h2>
          <p>
            Die Bearbeitung erfolgt zur Bereitstellung der Website, zur Beantwortung von Kontaktanfragen, zur Terminabstimmung
            sowie zur Sicherstellung eines stabilen und sicheren Betriebs.
          </p>

          <h2 className="text-xl font-semibold">4. Rechtsgrundlagen nach revDSG</h2>
          <p>
            Die Bearbeitung erfolgt im Rahmen zulässiger Bearbeitungsgründe nach revDSG, insbesondere aufgrund berechtigter
            Interessen an Kommunikation, Dienstleistungserbringung und IT-Sicherheit.
          </p>

          <h2 className="text-xl font-semibold">5. Weitergabe an Dritte</h2>
          <p>
            Eine Weitergabe an Dritte erfolgt nur, wenn dies für den Betrieb der Website oder die Bearbeitung von Anfragen
            erforderlich ist (z. B. Hosting-Provider), oder wenn eine gesetzliche Pflicht besteht.
          </p>

          <h2 className="text-xl font-semibold">6. Speicherdauer</h2>
          <p>
            Personendaten werden nur so lange aufbewahrt, wie dies für die genannten Zwecke erforderlich ist oder gesetzliche
            Aufbewahrungspflichten bestehen.
          </p>

          <h2 className="text-xl font-semibold">7. Rechte betroffener Personen</h2>
          <p>
            Sie haben im Rahmen des revDSG insbesondere das Recht auf Auskunft, Berichtigung sowie unter bestimmten Voraussetzungen
            auf Löschung oder Einschränkung der Bearbeitung Ihrer Daten. Anfragen richten Sie bitte an {business.email}.
          </p>

          <h2 className="text-xl font-semibold">8. Datensicherheit</h2>
          <p>
            Es werden angemessene technische und organisatorische Massnahmen getroffen, um Personendaten vor unbefugtem Zugriff,
            Verlust oder Missbrauch zu schützen.
          </p>

          <h2 className="text-xl font-semibold">9. Änderungen</h2>
          <p>
            Diese Datenschutzerklärung kann bei Bedarf angepasst werden. Massgeblich ist die jeweils auf dieser Seite
            veröffentlichte Fassung.
          </p>
        </article>
      </section>
    </>
  );
}
