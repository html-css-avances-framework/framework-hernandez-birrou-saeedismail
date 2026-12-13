import { test, expect } from "@playwright/test";
import { PAGES } from "./pages.js";

// Régression visuelle : chaque page est comparée à sa capture
// de référence, page entière, pour chaque taille d'écran.
for (const page of PAGES) {
  test(`rendu de la page ${page.name}`, async ({ page: tab }) => {
    await tab.goto(page.url);
    // Attendre les polices : sinon la capture varie d'un essai à l'autre
    await tab.evaluate(() => document.fonts.ready);
    await tab.evaluate(async () => {
      const images = [...document.images];
      images.forEach((image) => {
        image.loading = "eager";
      });
      await Promise.all(images.map((image) => image.decode()));
    });
    await expect(tab).toHaveScreenshot(`${page.name}.png`, {
      fullPage: true,
    });
  });
}
