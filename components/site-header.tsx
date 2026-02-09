import Link from "next/link";
import { navItems } from "@/data/site";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-[#2b2017]/15 bg-[#fff8f1]/88 backdrop-blur-md">
      <div className="section-shell py-4">
        <div className="flex items-center justify-between gap-4">
          <Link href="/" className="focus-ring">
            <p className="font-[var(--font-heading)] text-2xl tracking-wide">Coiffeur ZickZack</p>
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#7f5a3a]">Büren zum Hof</p>
          </Link>

          <nav aria-label="Hauptnavigation Desktop" className="hidden items-center gap-7 md:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="focus-ring text-xs font-semibold uppercase tracking-[0.18em] text-[#3b2b21] hover:text-[#a06b3b]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <Link
            href="/kontakt"
            className="focus-ring rounded-full bg-[#1f1713] px-4 py-2 text-xs font-semibold uppercase tracking-[0.13em] text-white hover:bg-[#3c2a20]"
          >
            Termin
          </Link>
        </div>

        <nav aria-label="Hauptnavigation Mobil" className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs md:hidden">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="focus-ring font-semibold uppercase tracking-[0.13em] text-[#3b2b21] hover:text-[#a06b3b]"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
