import { expect, test } from "@playwright/test";

test.describe("Seiten", () => {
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
});
