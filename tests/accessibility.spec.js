import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { PAGES } from "./pages.js";

// Aucune violation axe des règles WCAG 2.2 niveaux A et AA.
for (const page of PAGES) {
  test(`accessibilité de la page ${page.name}`, async ({ page: tab }) => {
    await tab.goto(page.url);
    const results = await new AxeBuilder({ page: tab })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(results.violations).toEqual([]);
  });

  test(`pas de défilement horizontal sur ${page.name}`, async ({
    page: tab,
  }) => {
    await tab.goto(page.url);
    const overflows = await tab.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(overflows).toBe(false);
  });
}
