import { expect, test } from "@playwright/test";

const pages = [
  { path: "/", h1: '"Wir haben das Glück, dass unser Beruf eines von unseren liebsten Hobbys ist"' },
  { path: "/leistungen", h1: "Typgerecht, modern und persönlich" },
  { path: "/ueber-uns", h1: "Coiffeur mit Leidenschaft und Weiterbildung" },
  { path: "/kontakt", h1: "Kontaktinformationen" },
  { path: "/impressum", h1: "Anbieterkennzeichnung" },
  { path: "/datenschutz", h1: "Datenschutzerklärung (revDSG)" }
];

test.describe("Seiten, Navigation und SEO", () => {
  for (const pageDef of pages) {
    test(`lädt ${pageDef.path} ohne Fehler`, async ({ page }) => {
      const response = await page.goto(pageDef.path);
      expect(response?.ok()).toBeTruthy();

      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page.locator("h1")).toContainText(pageDef.h1);

      await expect(page).toHaveTitle(/Coiffeur ZickZack/);
      const description = page.locator('head meta[name="description"]');
      await expect(description).toHaveAttribute("content", /.+/);
    });
  }

  test("Header- und Footer-Navigation funktionieren", async ({ page }) => {
    await page.goto("/");

    await page.getByRole("link", { name: "Leistungen" }).first().click();
    await expect(page).toHaveURL(/\/leistungen$/);

    await page.getByRole("link", { name: "Über uns" }).first().click();
    await expect(page).toHaveURL(/\/ueber-uns$/);

    await page.getByRole("link", { name: "Kontakt" }).first().click();
    await expect(page).toHaveURL(/\/kontakt$/);

    await page.getByRole("link", { name: "Impressum" }).first().click();
    await expect(page).toHaveURL(/\/impressum$/);

    await page.getByRole("link", { name: "Datenschutz" }).first().click();
    await expect(page).toHaveURL(/\/datenschutz$/);
  });

  test("interne Links erzeugen keine sichtbare 404", async ({ page }) => {
    for (const pageDef of pages) {
      await page.goto(pageDef.path);
      await expect(page.getByText("404")).toHaveCount(0);
      await expect(page.getByText("This page could not be found")).toHaveCount(0);
    }
  });
});

test.describe("CTAs", () => {
  test("CTA-Buttons funktionieren", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: "Termin anfragen" }).first().click();
    await expect(page).toHaveURL(/\/kontakt$/);

    await page.goto("/");
    const callLink = page.getByRole("link", { name: "Jetzt anrufen" }).first();
    await expect(callLink).toHaveAttribute("href", /^tel:/);
  });
});

test.describe("Accessibility-Basis", () => {
  test("Kontaktseite zeigt wesentliche Kontaktdaten", async ({ page }) => {
    await page.goto("/kontakt");
    const mainContent = page.locator("main");
    await expect(mainContent.getByText("031 767 83 20")).toBeVisible();
    await expect(mainContent.getByText("coiffeurzickzack3313@gmail.com")).toBeVisible();
    await expect(mainContent.getByText("Chapf 15")).toBeVisible();
  });

  test("interaktive Elemente sind fokussierbar", async ({ page }) => {
    await page.goto("/");
    const firstInteractive = page.locator("a[href]").first();
    await expect(firstInteractive).toBeVisible();
    await firstInteractive.focus();
    await expect(firstInteractive).toBeFocused();
  });

  test("Bilder haben sinnvolle Alt-Texte", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator('img[alt="Friseurstuhl im Salon"]')).toBeVisible();

    await page.goto("/ueber-uns");
    await expect(page.locator('img[alt="Werkzeuge für Styling und Coloration"]')).toBeVisible();
  });
});
