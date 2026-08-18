import { expect, test } from "@playwright/test";
import { seedNecessaryConsent } from "./helpers/consent";

test.describe("Navigation", () => {
  test.beforeEach(async ({ page }) => {
    await seedNecessaryConsent(page);
  });

  test("Homepage lädt mit Hero-Headline", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Ihr Haus in besten Händen");
  });

  test("Desktop-Navigation springt zu Sektionen", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto("/");
    await page.getByRole("navigation", { name: "Hauptnavigation" }).getByRole("link", { name: "Kontakt" }).click();
    await expect(page.locator("#kontakt")).toBeInViewport({ ratio: 0.1 });
  });

  test("Mobiles Menü öffnet und zeigt Navigationslinks", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    await page.getByRole("button", { name: "Navigation öffnen" }).click();
    const dialog = page.getByRole("dialog", { name: "Hauptnavigation" });
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole("link", { name: "Leistungen" })).toBeVisible();
  });

  test("Mobiles Menü schließt über den Schließen-Button", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    await page.getByRole("button", { name: "Navigation öffnen" }).click();
    await expect(page.getByRole("dialog", { name: "Hauptnavigation" })).toBeVisible();
    await page.getByRole("button", { name: "Navigation schließen" }).click();
    await expect(page.getByRole("dialog", { name: "Hauptnavigation" })).toBeHidden();
  });

  test("Escape schließt das mobile Menü", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    await page.getByRole("button", { name: "Navigation öffnen" }).click();
    const dialog = page.getByRole("dialog", { name: "Hauptnavigation" });
    await expect(dialog).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
  });
});
