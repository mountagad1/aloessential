import { test, expect } from "./fixtures";
import { readFileSync } from "node:fs";
import { BREAKFAST_FOODS, CATEGORIES, HEALTHY_IDEA_COUNT, IDEAS, IDEA_TOTALS, breakfastFood, dietsOf } from "../src/data/breakfast";
import { breakfastTotals, shareOf } from "../src/data/breakfast-calc";
import { BREAKFAST_HEADINGS, BREAKFAST_UI } from "../src/i18n/breakfast-ui";
import { FOODS } from "../src/data/fibre";
import { LOCALE_CODES, articlePath, type Locale } from "../src/i18n/locales";

/* Breakfast ideas table and builder, inside the balanced-breakfast article in every locale. */

const ARTICLES: Record<Locale, string> = {
  fr: "petit-dejeuner-equilibre",
  en: "healthy-breakfast-ideas",
  es: "desayuno-equilibrado-ideas-sencillas",
  de: "ausgewogenes-fruehstueck-ideen",
  it: "colazione-equilibrata-idee-semplici",
  "pt-pt": "pequeno-almoco-equilibrado-ideias-simples",
  pl: "zbilansowane-sniadanie-proste-pomysly",
};

test.describe("breakfast data", () => {
  test.beforeEach(({}, testInfo) => {
    test.skip(testInfo.project.name !== "desktop", "data checks run once");
  });

  test("every idea uses known foods, has a category and a name in every locale", () => {
    expect(new Set(IDEAS.map((i) => i.id)).size).toBe(IDEAS.length);
    for (const idea of IDEAS) {
      expect(CATEGORIES).toContain(idea.category);
      for (const item of idea.items) expect(() => breakfastFood(item.code)).not.toThrow();
      for (const l of LOCALE_CODES) expect(BREAKFAST_UI[l].ideaNames[idea.id], `${l} ${idea.id}`).toBeTruthy();
    }
    // The article's five ideas are all there.
    for (const id of ["overnightOats", "wholemealToast", "yoghurtBowl", "smoothie", "express"]) expect(IDEAS.some((i) => i.id === id)).toBe(true);
  });

  test("the English title promises exactly the number of healthy ideas listed", () => {
    expect(HEALTHY_IDEA_COUNT).toBe(IDEAS.length - 2);
    const md = readFileSync("src/content/articles/en/healthy-breakfast-ideas.md", "utf8");
    const title = md.match(/^title: "(\d+) /m)?.[1];
    expect(Number(title)).toBe(HEALTHY_IDEA_COUNT);
  });

  test("diet tags follow the ingredients", () => {
    expect(dietsOf([{ code: "32140" }, { code: "18900" }])).toEqual(["vegan", "eggFree", "dairyFree"]);
    expect(dietsOf([{ code: "19593" }])).toEqual(["eggFree"]);
    expect(dietsOf([{ code: "22010" }])).toEqual(["dairyFree"]);
    expect(dietsOf([{ code: "31008" }])).toEqual(["eggFree", "dairyFree"]); // honey: not vegan
    expect(dietsOf([{ code: "7603" }])).toEqual([]); // croissant: dairy and egg
    expect(IDEA_TOTALS.find((i) => i.id === "veganSmoothie")?.diets).toContain("vegan");
  });

  test("totals scale Ciqual values per 100 g and report the groups present", () => {
    const oats = breakfastFood("32140");
    const apple = breakfastFood("13039");
    const totals = breakfastTotals(
      [
        { code: "32140", grams: 40 },
        { code: "13039", grams: 150 },
        { code: "unknown", grams: 50 },
      ],
      BREAKFAST_FOODS,
    );
    expect(totals.fibre).toBeCloseTo((oats.fibre * 40 + apple.fibre * 150) / 100, 1);
    expect(totals.protein).toBe(Math.round((oats.protein * 40 + apple.protein * 150) / 100));
    expect(totals.kcal % 5).toBe(0);
    expect(Math.abs(totals.kcal - (oats.kcal * 40 + apple.kcal * 150) / 100)).toBeLessThanOrEqual(2.5);
    expect(totals.groups).toEqual(["cereal", "fruit"]);
    expect(breakfastTotals([], BREAKFAST_FOODS)).toEqual({ fibre: 0, kcal: 0, protein: 0, groups: [] });
    expect(shareOf(12.5, 25)).toBe(50);
  });

  test("the low-fibre comparisons come last and are the only ones in their group", () => {
    expect(IDEA_TOTALS.slice(-2).map((i) => i.id).sort()).toEqual(["cornflakes", "croissant"]);
    expect(IDEA_TOTALS.filter((i) => i.category === "comparison").map((i) => i.id).sort()).toEqual(["cornflakes", "croissant"]);
  });

  test("builder-only foods have Ciqual values and stay out of the fibre and water tables", () => {
    const egg = breakfastFood("22010");
    expect(egg.group).toBe("protein");
    expect(egg.protein).toBeGreaterThan(10);
    expect(breakfastFood("2070").group).toBeNull(); // juice does not count as fruit
    for (const f of BREAKFAST_FOODS) {
      expect(f.protein, f.code).toBeGreaterThanOrEqual(0);
      expect(f.kcal, f.code).toBeGreaterThan(0);
      for (const l of LOCALE_CODES) expect(f.names[l], `${f.code} ${l}`).toBeTruthy();
    }
    const tableCodes = new Set(FOODS.map((f) => f.code));
    expect(tableCodes.has("22010")).toBe(false);
    expect(tableCodes.has("19033")).toBe(false);
  });
});

test.describe("breakfast builder in the article", () => {
  for (const [locale, slug] of Object.entries(ARTICLES) as [Locale, string][]) {
    const b = BREAKFAST_UI[locale];
    test(`${locale}: ${slug} shows the ideas and builds a breakfast`, async ({ page }) => {
      await page.goto(articlePath(locale, slug));
      await expect(page.locator(".breakfast-ideas tbody tr")).toHaveCount(IDEAS.length);
      await expect(page.locator(`.toc a[href="#${BREAKFAST_HEADINGS.builder}"]`)).toHaveCount(1);

      await expect(page.locator(".breakfast-group h3")).toHaveCount(CATEGORIES.length);

      // Vegan filter keeps only vegan ideas; sorting by fibre puts the richest first.
      await page.locator("#ideas-diet").selectOption("vegan");
      const vegan = IDEA_TOTALS.filter((i) => i.diets.includes("vegan") && i.category !== "comparison").length;
      await expect(page.locator("tr[data-idea]:visible")).toHaveCount(vegan);
      await page.locator("#ideas-diet").selectOption("");
      await page.locator("#ideas-sort").selectOption("fibre");
      const richest = [...IDEA_TOTALS].filter((i) => i.category !== "comparison").sort((a, b) => b.fibre - a.fibre)[0];
      await expect(page.locator("tr[data-idea]:visible").first()).toHaveAttribute("data-idea", richest.id);
      await expect(page.locator("tr[data-idea]:visible")).toHaveCount(HEALTHY_IDEA_COUNT);
      await page.locator("#ideas-sort").selectOption("page");
      await expect(page.locator("tr[data-idea]:visible")).toHaveCount(IDEAS.length);

      // "Adjust in the builder" loads the idea into the builder.
      await page.locator('tr[data-idea="hummusToast"] .breakfast-try').click();
      await expect(page.locator("[data-breakfast-items] li")).toHaveCount(4);
      await page.locator("[data-breakfast-clear]").click();

      const builder = page.locator("[data-breakfast]");
      await expect(builder).toBeVisible();
      await expect(builder.locator("[data-breakfast-advice]")).toContainText(b.builder.tips.cereal);

      // Load an idea with the three elements.
      await page.locator("#breakfast-idea").selectOption("overnightOats");
      await builder.locator("[data-breakfast-load] button").click();
      await expect(builder.locator("[data-breakfast-items] li")).toHaveCount(4);
      await expect(builder.locator("[data-breakfast-advice]")).toHaveText(b.builder.complete);
      await expect(builder.locator("[data-breakfast-fibre]")).toHaveText(/\d/);
      await expect(builder.locator("[data-breakfast-protein]")).toHaveText(/\d/);

      // Remove everything, then add one food: its usual portion is filled in.
      await builder.locator("[data-breakfast-clear]").click();
      await expect(builder.locator("[data-breakfast-empty]")).toBeVisible();
      await page.locator("#breakfast-food").selectOption("32140");
      await expect(page.locator("#breakfast-grams")).toHaveValue(String(breakfastFood("32140").portion));
      await builder.locator("[data-breakfast-add] button").click();
      await expect(builder.locator('[data-breakfast-groups] [data-group="cereal"]')).toHaveClass("is-present");
      await expect(builder.locator('[data-breakfast-groups] [data-group="fruit"]')).toHaveClass("is-missing");
    });
  }
});

test.describe("breakfast builder without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("the ideas table, method and sources are readable; the builder stays hidden", async ({ page }) => {
    await page.goto(articlePath("en", ARTICLES.en));
    await expect(page.locator(".breakfast-ideas tbody tr")).toHaveCount(IDEAS.length);
    await expect(page.locator("[data-breakfast]")).toBeHidden();
    await expect(page.getByRole("heading", { name: BREAKFAST_UI.en.method.title })).toBeVisible();
    await expect(page.locator(".breakfast-sources a")).toHaveCount(4);
  });
});
