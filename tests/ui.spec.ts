import { expect, test } from "@playwright/test";
import { seedNecessaryConsent } from "./helpers/consent";

test.describe("UI-Elemente", () => {
  test.beforeEach(async ({ page }) => {
    await seedNecessaryConsent(page);
  });

  test("Hero bleibt auf eine klare Leistungsaktion fokussiert", async ({ page }) => {
    await page.goto("/");
    const hero = page.locator("#top");
    await expect(hero.getByRole("link", { name: "Leistungen ansehen" })).toBeVisible();
    await expect(hero.getByRole("link", { name: "Erstgespräch anfragen" })).toHaveCount(0);
    await expect(hero.getByText("Einzugsgebiet")).toHaveCount(0);
    await expect(hero.getByText("Erster Schritt")).toHaveCount(0);
  });

  test("Hero teasert die nächste Sektion an und FAQ ist entfernt", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto("/");
    const heroHeight = await page.locator("#top").evaluate((section) => Math.round(section.getBoundingClientRect().height));
    const nextSectionTop = await page.locator("#leistungen").evaluate((section) => Math.round(section.getBoundingClientRect().top));

    expect(heroHeight).toBeGreaterThanOrEqual(720);
    expect(heroHeight).toBeLessThan(900);
    expect(nextSectionTop).toBeGreaterThanOrEqual(720);
    expect(nextSectionTop).toBeLessThan(900);
    await expect(page.locator("#faq")).toHaveCount(0);
  });

  test("Kunden- und Partnerband zeigt Malzers und Brillux", async ({ page }) => {
    await page.goto("/");
    const band = page.getByRole("region", { name: "Kunden & Partner" });
    await expect(band).toBeVisible();
    await expect(band.getByRole("heading", { name: "Kunden & Partner" })).toHaveText("Kunden & Partner");
    await expect(band.getByRole("link")).toHaveCount(2);
    await expect(band.locator("canvas")).toHaveCount(0);
    await expect(band.getByAltText("MALZERS Backstube Logo")).toBeVisible();
    await expect(band.getByAltText("Brillux Logo")).toBeVisible();
    await expect(band.getByRole("link", { name: "MALZERS Backstube, Kunde" })).toBeVisible();
    await expect(band.getByRole("link", { name: "MALZERS Backstube, Kunde" })).toHaveAttribute("href", "https://malzers.de/");
    await expect(band.getByRole("link", { name: "Brillux, Partner" })).toBeVisible();
    await expect(band.getByRole("link", { name: "Brillux, Partner" })).toHaveAttribute("href", "https://www.brillux.de/");

    const colorWorldsTop = await page.locator("#farbwelten").evaluate((section) => section.getBoundingClientRect().top);
    const bandTop = await band.evaluate((section) => section.getBoundingClientRect().top);
    const referencesTop = await page.locator("#projekte").evaluate((section) => section.getBoundingClientRect().top);
    expect(referencesTop).toBeLessThan(bandTop);
    expect(bandTop).toBeLessThan(colorWorldsTop);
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

  test("Referenzgalerie wechselt per Pfeil zum nächsten Projekt", async ({ page }) => {
    await page.goto("/#projekte");
    const section = page.locator("#projekte");
    await expect(section.getByRole("heading", { name: "Wohnzimmer" })).toBeVisible();
    await section.locator('button[aria-label="Nächste Referenz"]:visible').click();
    await expect(section.getByRole("heading", { name: "Badezimmer" })).toBeVisible();
    await expect(section.getByText("02 / 03", { exact: true })).toBeVisible();
  });

  test("Farbwelten-Auswahl wechselt die aktive Farbe", async ({ page }) => {
    await page.goto("/#farbwelten");
    const section = page.locator("#farbwelten");
    const terracottaButton = section.getByRole("button", { name: "Terracotta" });
    await terracottaButton.click();
    await expect(terracottaButton).toHaveAttribute("aria-pressed", "true");
  });

  test("Farbwelten verändert nur die Wand im gerahmten Beispielraum", async ({ page }) => {
    await page.goto("/#farbwelten");
    const section = page.locator("#farbwelten");
    const wall = section.locator("svg rect").first();
    const sofa = section.locator('[data-furniture="sofa"] rect');
    const sectionBackground = await section.evaluate((element) => getComputedStyle(element).backgroundColor);
    const wallBefore = await wall.evaluate((element) => getComputedStyle(element).fill);
    const sofaBefore = await sofa.evaluateAll((elements) => elements.map((element) => getComputedStyle(element).fill));
    const sofaOpacity = await sofa.evaluateAll((elements) => elements.map((element) => getComputedStyle(element).opacity));

    await section.getByRole("button", { name: "Ultramarin" }).click();

    await expect(section.getByRole("button", { name: "Ultramarin" })).toHaveAttribute("aria-pressed", "true");
    const sectionBackgroundAfter = await section.evaluate((element) => getComputedStyle(element).backgroundColor);
    const sofaAfter = await sofa.evaluateAll((elements) => elements.map((element) => getComputedStyle(element).fill));
    expect(sectionBackgroundAfter).toBe(sectionBackground);
    await expect.poll(() => wall.evaluate((element) => getComputedStyle(element).fill)).not.toBe(wallBefore);
    const wallAfter = await wall.evaluate((element) => getComputedStyle(element).fill);
    expect(wallAfter).not.toBe(wallBefore);
    expect(sofaAfter).toEqual(sofaBefore);
    expect(sofaOpacity.every((opacity) => opacity === "1")).toBe(true);
    await expect(section.locator("figure")).toBeVisible();
  });

  test("Über uns zeigt die animierte Zahlenkarte statt Platzhaltertext", async ({ page }) => {
    await page.goto("/#ueber-uns");
    const section = page.locator("#ueber-uns");

    await expect(section.getByText("Dieser Text ist ein gut formulierter Platzhalter")).toHaveCount(0);
    await expect(section.getByText("Beispielwerte", { exact: true })).toHaveCount(0);
    await expect(section.getByText("Handwerk, das genau hinschaut.", { exact: true })).toHaveCount(0);
    const statsCard = section.locator("aside");
    await expect(statsCard).toBeVisible();
    await expect(statsCard.getByText("Über uns", { exact: true })).toHaveCount(0);
    await statsCard.scrollIntoViewIfNeeded();
    await expect(section.getByRole("group", { name: "4 Mitarbeitende" })).toContainText("4");
    await expect(section.getByRole("group", { name: "20 Jahre Erfahrung" })).toContainText("20");
    await expect(section.getByRole("group", { name: "250 zufriedene Kunden" })).toContainText("250");
  });

  test("Homepage zeigt keine Gedankenstriche in sichtbaren Texten", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("body")).not.toContainText("—");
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
