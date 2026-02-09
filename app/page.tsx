import Image from "next/image";
import Link from "next/link";
import { CtaButton } from "@/components/cta-button";
import { LocalBusinessJsonLd } from "@/components/local-business-jsonld";
import { business, services } from "@/data/site";

export default function HomePage() {
  return (
    <>
      <LocalBusinessJsonLd path="/" />

      <section className="section-shell grid items-center gap-10 pb-10 pt-14 md:grid-cols-[1.08fr_0.92fr]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8f6038]">Salon für Stil & Persönlichkeit</p>
          <h1 className="mt-4 font-[var(--font-heading)] text-5xl leading-[1.03] md:text-7xl">{business.slogan}</h1>
          <p className="mt-6 max-w-xl text-lg text-[#3b2b21]/85">{business.description}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <CtaButton href="/kontakt">Termin anfragen</CtaButton>
            <CtaButton href={`tel:${business.phoneHref}`} variant="secondary">
              Jetzt anrufen
            </CtaButton>
          </div>        </div>

        <div className="card relative overflow-hidden border-[#8f6038]/25">
          <Image
            src="/hero-coiffeur.svg"
            alt="Coiffeur-Werkzeuge im Salon"
            width={1200}
            height={860}
            className="h-full w-full object-cover"
            priority
          />
        </div>
      </section>

      <section className="section-shell py-6">
        <div className="card grid gap-8 p-8 md:grid-cols-2">
          <div>
            <h2 className="font-[var(--font-heading)] text-3xl">Öffnungszeiten</h2>
            <ul className="mt-4 space-y-3 text-sm">
              {business.openingHours.map((slot) => (
                <li key={slot.days}>
                  <p className="font-semibold text-[#2e2017]">{slot.days}</p>
                  <p className="text-[#3b2b21]/80">{slot.hours}</p>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-[var(--font-heading)] text-3xl">Direkter Kontakt</h2>
            <p className="mt-4 text-sm text-[#3b2b21]/80">
              {business.address.street}, {business.address.postalCode} {business.address.city}
            </p>
            <p className="mt-2 text-sm">
              <a href={`tel:${business.phoneHref}`} className="focus-ring font-semibold hover:text-[#8f6038]">
                {business.phoneDisplay}
              </a>
            </p>
            <p className="mt-1 text-sm">
              <a href={`mailto:${business.email}`} className="focus-ring hover:text-[#8f6038]">
                {business.email}
              </a>
            </p>
            <p className="mt-5">
              <Link
                href="/kontakt"
                className="focus-ring font-semibold text-[#8f6038] underline decoration-2 underline-offset-4"
              >
                Alle Kontaktinfos ansehen
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section className="section-shell py-10">
        <h2 className="font-[var(--font-heading)] text-4xl">Leistungen im Salon</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {services.map((service) => (
            <article key={service.title} className="card p-6">
              <h3 className="text-xl font-semibold text-[#2d2018]">{service.title}</h3>
              <p className="mt-3 text-sm text-[#3b2b21]/80">{service.text}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
