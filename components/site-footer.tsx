import Link from "next/link";
import { business, legalItems, navItems } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-[#9a7755]/25 bg-[#1e1815] py-14 text-[#f3e8dd]">
      <div className="section-shell grid gap-10 md:grid-cols-3">
        <section>
          <h2 className="font-[var(--font-heading)] text-2xl">Coiffeur ZickZack</h2>
          <p className="mt-3 max-w-sm text-sm text-[#f3e8dd]/80">{business.description}</p>
          <p className="mt-4 text-sm text-[#f3e8dd]/90">
            {business.address.street}
            <br />
            {business.address.postalCode} {business.address.city}
          </p>
        </section>

        <nav aria-label="Footer Navigation">
          <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#d7bc9e]">Seiten</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="focus-ring hover:text-[#d7bc9e]">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Rechtliches">
          <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#d7bc9e]">Rechtliches</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {legalItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="focus-ring hover:text-[#d7bc9e]">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm">
            <a className="focus-ring hover:text-[#d7bc9e]" href={`tel:${business.phoneHref}`}>
              {business.phoneDisplay}
            </a>
            <br />
            <a className="focus-ring hover:text-[#d7bc9e]" href={`mailto:${business.email}`}>
              {business.email}
            </a>
          </p>
        </nav>
      </div>
    </footer>
  );
}
