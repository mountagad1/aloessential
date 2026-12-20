import { test, expect } from "./fixtures";
import { IDEA_TOTALS } from "../src/data/breakfast";
import { FOODS } from "../src/data/fibre";
import { FIBRE_BOOSTERS, HIGH_FIBRE_MIN, highFibreBreakfasts } from "../src/data/fibre-breakfast";
import { FIBRE_BREAKFAST_HEADINGS } from "../src/i18n/fibre-breakfast-ui";

/* High-fibre breakfast article (spoke of the breakfast hub), French source. */

const PATH = "/articles/petit-dejeuner-riche-en-fibres/";

test.describe("high-fibre breakfast data", () => {
  test.beforeEach(({}, testInfo) => {
    test.skip(testInfo.project.name !== "desktop", "data checks run once");
  });

  test("the list keeps ideas at the threshold or above, richest first, comparisons excluded", () => {
    const list = highFibreBreakfasts(IDEA_TOTALS);
    expect(list.length).toBeGreaterThan(0);
    for (const i of list) {
      expect(i.fibre).toBeGreaterThanOrEqual(HIGH_FIBRE_MIN);
      expect(i.category).not.toBe("comparison");
    }
    expect(list.map((i) => i.fibre)).toEqual([...list.map((i) => i.fibre)].sort((a, b) => b - a));
    const missed = IDEA_TOTALS.filter((i) => i.category !== "comparison" && i.fibre >= HIGH_FIBRE_MIN && !list.includes(i));
    expect(missed).toEqual([]);
  });

  test("every booster is in the fibre table", () => {
    for (const code of FIBRE_BOOSTERS) expect(FOODS.some((f) => f.code === code), code).toBe(true);
  });
});

test.describe("high-fibre breakfast page", () => {
  test("shows the measured list and the boosters, and links both ways with the hub", async ({ page }) => {
    await page.goto(PATH);
    await expect(page.locator(".fibre-breakfasts tbody tr")).toHaveCount(highFibreBreakfasts(IDEA_TOTALS).length);
    await expect(page.locator(".fibre-boosters tbody tr")).toHaveCount(FIBRE_BOOSTERS.length);
    await expect(page.locator(`.toc a[href="#${FIBRE_BREAKFAST_HEADINGS.boosters}"]`)).toHaveCount(1);
    await expect(page.locator('a[href="/articles/petit-dejeuner-equilibre/#breakfast-ideas-compared"]')).toHaveCount(1);

    await page.goto("/articles/petit-dejeuner-equilibre/");
    await expect(page.locator(`.breakfast-spoke a[href="${PATH}"]`)).toHaveCount(1);
  });

  test("the English spoke is published and linked from the English hub", async ({ page }) => {
    await page.goto("/en/articles/high-fibre-breakfast-ideas/");
    await expect(page.locator(".fibre-breakfasts tbody tr")).toHaveCount(highFibreBreakfasts(IDEA_TOTALS).length);
    await page.goto("/en/articles/healthy-breakfast-ideas/");
    await expect(page.locator('.breakfast-spoke a[href="/en/articles/high-fibre-breakfast-ideas/"]')).toHaveCount(1);
  });
});
