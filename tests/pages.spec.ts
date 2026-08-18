import { expect, test } from "@playwright/test";
import { seedNecessaryConsent } from "./helpers/consent";

test.describe("Seiten", () => {
  test.beforeEach(async ({ page }) => {
    await seedNecessaryConsent(page);
  });

  test("Startseite lädt ohne Konsolenfehler", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    expect(errors).toEqual([]);
  });

  test("/impressum lädt", async ({ page }) => {
    await page.goto("/impressum/");
    await expect(page.getByRole("heading", { name: "Impressum" })).toBeVisible();
  });

  test("/datenschutz lädt", async ({ page }) => {
    await page.goto("/datenschutz/");
    await expect(page.getByRole("heading", { level: 1, name: "Datenschutzerklärung" })).toBeVisible();
  });

  test("Footer-Links führen zu Impressum und Datenschutz", async ({ page }) => {
    await page.goto("/");
    await page.locator("footer").getByRole("link", { name: "Impressum" }).click();
    await expect(page).toHaveURL(/\/impressum\/?$/);
  });

  test("Footer zeigt E-Mail und den Website-Verantwortlichen", async ({ page }) => {
    await page.goto("/");
    const footer = page.locator("footer");
    await expect(footer.getByRole("link", { name: "Info@malerbetrieb-mancuso.de" })).toHaveAttribute(
      "href",
      "mailto:Info@malerbetrieb-mancuso.de",
    );
    await expect(footer).toContainText("© 2026 Maler- und Sanierungsbetrieb Mancuso GmbH.");
    await expect(footer).toContainText("Powered by ME Digitale Max Dirr & Enrico Mancuso GbR");
    await expect(
      footer.locator("span").filter({ hasText: "Powered by ME Digitale Max Dirr & Enrico Mancuso GbR" }),
    ).toBeVisible();
    await expect(footer.getByRole("link", { name: "ME Digitale Max Dirr & Enrico Mancuso GbR" })).toHaveAttribute(
      "href",
      "https://medigitale.de",
    );
  });

  test("Logo und Footer-Navigation führen von der Impressumsseite zurück zur Startseite", async ({ page }) => {
    await page.goto("/impressum/");
    await page.locator("header").getByRole("link", { name: "Zur Startseite" }).click();
    await expect(page).toHaveURL(/\/$/);

    await page.goto("/impressum/");
    await page.locator("footer").getByRole("link", { name: "Kontakt" }).click();
    await expect(page).toHaveURL(/\/#kontakt$/);
    await expect(page.locator("#kontakt")).toBeInViewport({ ratio: 0.1 });
  });
});
