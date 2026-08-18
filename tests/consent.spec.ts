import { expect, test } from "@playwright/test";

test.describe("Consent und externe Medien", () => {
  test("zeigt beim ersten Besuch Banner und blockiert die Karte", async ({ page }) => {
    await page.goto("/");

    await expect(page.getByTestId("consent-layer")).toBeVisible();
    await expect(page.getByRole("button", { name: "Nur notwendige" })).toBeVisible();
    await expect(page.getByTestId("map-placeholder")).toBeVisible();
    await expect(page.getByTestId("map-embed")).toHaveCount(0);
  });

  test("lädt Google Maps erst nach ausdrücklicher Freigabe", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Alle akzeptieren" }).click();

    await expect(page.getByTestId("consent-layer")).toHaveCount(0);
    await expect(page.getByTestId("map-embed")).toBeVisible();
    await expect
      .poll(() => page.evaluate(() => JSON.parse(window.localStorage.getItem("mancuso-consent") ?? "null").externalMedia))
      .toBe(true);
  });

  test("speichert nur notwendige Auswahl und erlaubt spätere Änderung", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Nur notwendige" }).click();
    await expect(page.getByTestId("map-placeholder")).toBeVisible();
    await expect(page.getByTestId("map-embed")).toHaveCount(0);

    await page.locator("footer").getByRole("button", { name: "Cookie-Einstellungen" }).click();
    await expect(page.getByRole("heading", { name: "Datenschutzeinstellungen" })).toBeVisible();
    await page.getByRole("checkbox", { name: "Externe Medien aktivieren" }).check();
    await page.getByRole("button", { name: "Auswahl speichern" }).click();
    await expect(page.getByTestId("map-embed")).toBeVisible();
  });

  test("Cookie-Einstellungen bleiben als Button unten links erreichbar", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Nur notwendige" }).click();

    const floatingButton = page.getByTestId("floating-consent-settings");
    await expect(floatingButton).toBeVisible();
    await expect(floatingButton).toHaveCSS("position", "fixed");
    await expect(floatingButton).toHaveAttribute("aria-label", "Cookie-Einstellungen öffnen");
    await expect(floatingButton.locator("svg")).toBeVisible();
    await expect(floatingButton).toHaveText("");
    await floatingButton.click();
    await expect(page.getByRole("heading", { name: "Datenschutzeinstellungen" })).toBeVisible();
  });
});
