import type { Page } from "@playwright/test";

export async function seedNecessaryConsent(page: Page) {
  await page.addInitScript(() => {
    window.localStorage.setItem(
      "mancuso-consent",
      JSON.stringify({
        consentVersion: 1,
        updatedAt: "2026-01-01T00:00:00.000Z",
        necessary: true,
        externalMedia: false,
      }),
    );
  });
}
