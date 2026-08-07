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

  test("Kein WhatsApp-Link sichtbar, bevor das Formular abgesendet wurde", async ({ page }) => {
    await page.goto("/");
    const whatsappLinks = page.locator('a[href*="wa.me"]');
    // Die WhatsApp-Testnummer ist bewusst nur hinter dem Kontaktformular hinterlegt
    // (siehe src/components/sections/contact-form.tsx), nicht in Header/Footer/Bottom-Bar.
    await expect(whatsappLinks).toHaveCount(0);
  });

  test("Kontaktformular validiert Pflichtfelder", async ({ page }) => {
    await page.goto("/#kontakt");
    const form = page.locator("form");
    await form.getByRole("button", { name: "Anfrage per WhatsApp senden" }).click();
    await expect(form.getByText("Bitte geben Sie Ihren Namen an.")).toBeVisible();
    await expect(form.getByText("Bitte geben Sie eine gültige E-Mail-Adresse an.")).toBeVisible();
  });

  test("Kontaktformular öffnet WhatsApp mit vorausgefüllter Nachricht", async ({ page, context }) => {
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

    const [popup] = await Promise.all([
      context.waitForEvent("page", { timeout: 10_000 }),
      form.getByRole("button", { name: "Anfrage per WhatsApp senden" }).click(),
    ]);

    // wa.me leitet automatisch auf api.whatsapp.com weiter — beide Enden der
    // Weiterleitung tragen dieselbe Telefonnummer und denselben Nachrichtentext.
    // `+` steht im Query-String für ein Leerzeichen und wird von decodeURIComponent
    // nicht automatisch ersetzt.
    const decodedUrl = decodeURIComponent(popup.url().replace(/\+/g, " "));
    expect(decodedUrl).toContain("4915168488353");
    expect(decodedUrl).toContain("Max Mustermann");

    await expect(page.getByText("WhatsApp öffnet sich in einem neuen Tab.")).toBeVisible();
    await expect(page.getByRole("link", { name: /WhatsApp öffnen/ })).toHaveAttribute(
      "href",
      /wa\.me\/4915168488353/,
    );
  });
});
