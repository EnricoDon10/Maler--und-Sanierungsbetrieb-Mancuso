import { expect, test } from "@playwright/test";

test.describe("UI-Elemente", () => {
  test("FAQ-Accordion öffnet und schließt Einträge einzeln", async ({ page }) => {
    await page.goto("/#faq");
    const faqSection = page.locator("#faq");
    const firstQuestion = faqSection.getByRole("button", { name: /Wie läuft eine Anfrage ab/ });
    const secondQuestion = faqSection.getByRole("button", { name: /Wie schnell erhalte ich ein Angebot/ });

    await expect(firstQuestion).toHaveAttribute("aria-expanded", "true");
    await secondQuestion.click();
    await expect(secondQuestion).toHaveAttribute("aria-expanded", "true");
    await expect(firstQuestion).toHaveAttribute("aria-expanded", "false");
  });

  test("Vorher/Nachher-Regler ist per Tastatur bedienbar", async ({ page }) => {
    await page.goto("/");
    const slider = page.getByRole("slider", { name: "Vorher/Nachher-Vergleich" });
    await slider.scrollIntoViewIfNeeded();
    await expect(slider).toHaveAttribute("aria-valuenow", "50");
    await slider.focus();
    await page.keyboard.press("ArrowRight");
    const value = await slider.getAttribute("aria-valuenow");
    expect(Number(value)).toBeGreaterThan(50);
  });

  test("Farbwelten-Auswahl wechselt die aktive Farbe", async ({ page }) => {
    await page.goto("/#farbwelten");
    const section = page.locator("#farbwelten");
    const terracottaButton = section.getByRole("button", { name: "Terracotta" });
    await terracottaButton.click();
    await expect(terracottaButton).toHaveAttribute("aria-pressed", "true");
  });

  test("Keine horizontale Overbreite auf Mobile", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/");
    const hasOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
    );
    expect(hasOverflow).toBe(false);
  });

  test("Keine horizontale Overbreite auf Desktop", async ({ page }) => {
    await page.setViewportSize({ width: 1920, height: 1080 });
    await page.goto("/");
    const hasOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
    );
    expect(hasOverflow).toBe(false);
  });
});
