# Coiffeur ZickZack Website (Next.js + Tailwind + Playwright)

Conversion-orientierte Unternehmenswebsite für **Coiffeur ZickZack** mit App Router, TypeScript, Local SEO, CH-Impressum/Datenschutz (revDSG) und E2E-Tests.

## Lokal starten

```bash
npm install
npm run dev
```

Danach im Browser öffnen: [http://localhost:3000](http://localhost:3000)

## Qualität prüfen

```bash
npm run lint
npm run build
npm run test:e2e
```

Playwright-Report öffnen:

```bash
npx playwright show-report
```

## Vercel Deploy (exakter Flow)

1. Code in ein GitHub-Repository pushen.
2. In Vercel auf **New Project** klicken.
3. Das Repository importieren.
4. Framework automatisch als **Next.js** erkennen lassen.
5. Falls Umgebungsvariablen benötigt werden: Werte aus `.env.example` in Vercel unter **Environment Variables** eintragen.
6. Auf **Deploy** klicken.
7. Optional Domain verbinden:
   - In Vercel bei **Domains** die gewünschte Domain hinzufügen.
   - DNS beim Domain-Provider setzen:
     - `A`-Record auf `76.76.21.21` (Apex-Domain), oder
     - `CNAME` auf `cname.vercel-dns.com` (Subdomain, z. B. `www`).

## Projektstruktur

- `app/` Seiten und Routing
- `components/` UI-Komponenten
- `data/site.ts` zentrale Inhalts- und Unternehmensdaten
- `tests/e2e/` End-to-End-Tests
- `playwright.config.ts` Testkonfiguration
