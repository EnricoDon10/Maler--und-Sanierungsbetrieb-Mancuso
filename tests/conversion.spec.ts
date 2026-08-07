import { expect, test } from "@playwright/test";

test.describe("Conversion-Elemente", () => {
  test("Header-CTA verlinkt auf den Kontaktbereich", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto("/");
    const cta = page.locator("header").getByRole("link", { name: "Projekt anfragen" });
    await expect(cta).toHaveAttribute("href", "#kontakt");
  });

  test("Telefonlink im Footer nutzt tel:-Protokoll", async ({ page }) => {
    await page.goto("/");
    const telLink = page.locator('footer a[href^="tel:"]').first();
    await expect(telLink).toHaveAttribute("href", /^tel:/);
  });

  test("WhatsApp-Link erscheint nur, wenn konfiguriert", async ({ page }) => {
    await page.goto("/");
    const whatsappLinks = page.locator('a[href*="wa.me"], a[href^="https://api.whatsapp.com"]');
    // In der Basiskonfiguration ist keine WhatsApp-Nummer hinterlegt (siehe src/config/site.ts).
    await expect(whatsappLinks).toHaveCount(0);
  });

  test("Kontaktformular validiert Pflichtfelder", async ({ page }) => {
    await page.goto("/#kontakt");
    const form = page.locator("form");
    await form.getByRole("button", { name: "Anfrage senden" }).click();
    await expect(form.getByText("Bitte geben Sie Ihren Namen an.")).toBeVisible();
    await expect(form.getByText("Bitte geben Sie eine gültige E-Mail-Adresse an.")).toBeVisible();
  });

  test("Kontaktformular zeigt nach gültiger Eingabe eine Rückmeldung", async ({ page }) => {
    await page.goto("/#kontakt");
    const form = page.locator("form");
    const nameInput = form.locator('input[autocomplete="name"]');
    const emailInput = form.locator('input[autocomplete="email"]');
    const messageInput = form.locator("textarea");

    await nameInput.fill("Max Mustermann");
    await emailInput.fill("max@example.com");
    await messageInput.fill("Ich interessiere mich für einen Innenanstrich in meiner Wohnung.");
    await form.locator('input[type="checkbox"]').check();

    // WebKit greift bei mehreren Identitätsfeldern (autocomplete="name"/"email") in einem
    // Formular gelegentlich mit nativer Autofill-Heuristik ein und leert bereits befüllte
    // Felder erneut. Vor dem Absenden werden die Werte deshalb defensiv geprüft.
    if ((await nameInput.inputValue()) === "") await nameInput.fill("Max Mustermann");
    if ((await emailInput.inputValue()) === "") await emailInput.fill("max@example.com");
    if ((await messageInput.inputValue()) === "") {
      await messageInput.fill("Ich interessiere mich für einen Innenanstrich in meiner Wohnung.");
    }

    await form.getByRole("button", { name: "Anfrage senden" }).click();
    await expect(page.getByText("Versand noch nicht angebunden")).toBeVisible({ timeout: 10_000 });
  });
});
