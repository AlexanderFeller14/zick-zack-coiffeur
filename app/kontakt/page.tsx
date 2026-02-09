import type { Metadata } from "next";
import { LocalBusinessJsonLd } from "@/components/local-business-jsonld";
import { SectionIntro } from "@/components/section-intro";
import { business } from "@/data/site";

export const metadata: Metadata = {
  title: "Kontakt",
  description:
    "Kontaktieren Sie Coiffeur ZickZack in Büren zum Hof per Telefon oder E-Mail."
};

export default function ContactPage() {
  return (
    <>
      <LocalBusinessJsonLd path="/kontakt" />
      <SectionIntro
        eyebrow="Kontakt"
        title="Kontaktinformationen"
        text="Rufen Sie uns an oder schreiben Sie uns eine E-Mail. Alle wichtigen Infos zum Salon finden Sie hier."
      />

      <section className="section-shell py-10">
        <article className="card p-6 md:p-8">
          <h2 className="font-[var(--font-heading)] text-3xl">Saloninformationen</h2>
          <p className="mt-4 text-sm text-[#3b2b21]/80">
            {business.address.street}
            <br />
            {business.address.postalCode} {business.address.city}
          </p>
          <p className="mt-4 text-sm">
            <a className="focus-ring font-semibold hover:text-[#8f6038]" href={`tel:${business.phoneHref}`}>
              {business.phoneDisplay}
            </a>
          </p>
          <p className="mt-2 text-sm">
            <a className="focus-ring hover:text-[#8f6038]" href={`mailto:${business.email}`}>
              {business.email}
            </a>
          </p>

          <h3 className="mt-8 text-base font-semibold">Öffnungszeiten</h3>
          <ul className="mt-3 space-y-2 text-sm text-[#3b2b21]/80">
            {business.openingHours.map((slot) => (
              <li key={slot.days}>
                <span className="font-medium text-[#2e2017]">{slot.days}:</span> {slot.hours}
              </li>
            ))}
          </ul>

          <p className="mt-8 text-sm">
            <a
              href={business.mapUrl}
              className="focus-ring font-semibold text-[#8f6038] underline decoration-2 underline-offset-4"
            >
              Route in Google Maps öffnen
            </a>
          </p>
        </article>

        <article className="card mt-6 overflow-hidden">
          <h2 className="sr-only">Google Maps Standort</h2>
          <iframe
            title="Google Maps - Coiffeur ZickZack"
            src={business.mapEmbedUrl}
            className="h-[420px] w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </article>
      </section>
    </>
  );
}
