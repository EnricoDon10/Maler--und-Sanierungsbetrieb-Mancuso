import { expect, test } from "@playwright/test";
import { seedNecessaryConsent } from "./helpers/consent";

test.describe("Conversion-Elemente", () => {
  test.beforeEach(async ({ page }) => {
    await seedNecessaryConsent(page);
  });

  test("Header-CTA verlinkt auf den Kontaktbereich", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto("/");
    const cta = page.locator("header").getByRole("link", { name: "Projekt anfragen" });
    await expect(cta).toHaveAttribute("href", "/#kontakt");
  });

  test("Telefonlink im Footer nutzt tel:-Protokoll", async ({ page }) => {
    await page.goto("/");
    const telLink = page.locator('footer a[href^="tel:"]').first();
    await expect(telLink).toHaveAttribute("href", /^tel:/);
  });

  test("Kein WhatsApp-Link sichtbar, bevor das Formular abgesendet wurde", async ({ page }) => {
    await page.goto("/");
    const whatsappLinks = page.locator('a[href*="wa.me"]');
    // WhatsApp ist aktuell nicht als Produktionskanal konfiguriert und darf
    // deshalb weder im Header, Footer noch in der Bottom-Bar auftauchen.
    await expect(whatsappLinks).toHaveCount(0);
  });

  test("Kontaktformular validiert Pflichtfelder", async ({ page }) => {
    await page.goto("/#kontakt");
    const form = page.locator("form");
    await form.getByRole("button", { name: "Anfrage senden" }).click();
    await expect(form.getByText("Bitte geben Sie Ihren Namen an.")).toBeVisible();
    await expect(form.getByText("Bitte geben Sie eine gültige E-Mail-Adresse an.")).toBeVisible();
  });

  test("Kontaktformular bereitet eine E-Mail-Anfrage vor", async ({ page }) => {
    await page.goto("/#kontakt");
    const form = page.locator("form");
    const nameInput = form.locator('input[autocomplete="name"]');
    const emailInput = form.locator('input[autocomplete="email"]');
    const messageInput = form.locator("textarea");

    await nameInput.fill("Max Mustermann");
    await emailInput.fill("max@example.com");
    await messageInput.fill("Ich interessiere mich für einen Innenanstrich in meiner Wohnung.");
    if ((await nameInput.inputValue()) === "") await nameInput.fill("Max Mustermann");
    if ((await emailInput.inputValue()) === "") await emailInput.fill("max@example.com");
    if ((await messageInput.inputValue()) === "") {
      await messageInput.fill("Ich interessiere mich für einen Innenanstrich in meiner Wohnung.");
    }
    await form.getByRole("button", { name: "Anfrage senden" }).click();

    await expect(page.getByText("Ihr E-Mail-Programm wird geöffnet.")).toBeVisible();
    await expect(page.getByText("erst dann werden die Angaben übertragen")).toBeVisible();
  });
});
