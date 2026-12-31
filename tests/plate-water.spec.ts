import { test, expect } from "./fixtures";
import { band, foodWaterRange, plateWater } from "../src/data/plate-water";
import { WATER_FOODS } from "../src/data/water-foods";
import { PLATE_WATER_HEADINGS, PLATE_WATER_UI } from "../src/i18n/plate-water-ui";
import { WATER_UI } from "../src/i18n/water-ui";
import { articlePath, type Locale } from "../src/i18n/locales";

/* Water-rich fruit and vegetable lists and "water on your plate" counter (backlog EAM-12). */

const ARTICLES: Record<Locale, string> = {
  fr: "hydratation-aliments-riches-en-eau",
  en: "hydration-water-rich-foods",
  es: "alimentos-ricos-en-agua",
  de: "wasserreiche-lebensmittel",
  it: "idratazione-alimenti-ricchi-di-acqua",
  "pt-pt": "alimentos-ricos-em-agua",
  pl: "produkty-bogate-w-wode",
};

const fruits = WATER_FOODS.filter((f) => f.category === "fruits");
const vegetables = WATER_FOODS.filter((f) => f.category === "vegetables");

test.describe("plate water rules", () => {
  test.beforeEach(({}, testInfo) => {
    test.skip(testInfo.project.name !== "desktop", "pure functions run once");
  });

  test("adds up the water of the portions, to the nearest 10 mL", () => {
    expect(plateWater([{ waterPerPortion: 95, portions: 1 }, { waterPerPortion: 228, portions: 2 }])).toBe(550);
    expect(plateWater([{ waterPerPortion: 95, portions: 0 }, { waterPerPortion: 100, portions: Number.NaN }])).toBe(0);
  });

  test("food supplies 20 to 30% of EFSA's adequate intake", () => {
    expect(foodWaterRange("woman")).toEqual({ min: 400, max: 600 });
    expect(foodWaterRange("man")).toEqual({ min: 500, max: 750 });
    expect(band(300, "woman")).toBe("below");
    expect(band(500, "woman")).toBe("within");
    expect(band(800, "woman")).toBe("above");
  });

  test("the lists hold the water-rich fruit and vegetables, richest first", () => {
    expect(fruits.length).toBeGreaterThan(10);
    expect(vegetables.length).toBeGreaterThan(10);
    for (const list of [fruits, vegetables]) {
      for (let i = 1; i < list.length; i++) expect(list[i - 1].water).toBeGreaterThanOrEqual(list[i].water);
    }
  });
});

test.describe("plate water in the article", () => {
  for (const [locale, slug] of Object.entries(ARTICLES) as [Locale, string][]) {
    const p = PLATE_WATER_UI[locale];
    test(`${locale}: ${slug} shows the lists and counts the water on a plate`, async ({ page }) => {
      await page.goto(articlePath(locale, slug));
      await expect(page.locator(`[data-list="${PLATE_WATER_HEADINGS.fruits}"] tbody tr`)).toHaveCount(fruits.length);
      await expect(page.locator(`[data-list="${PLATE_WATER_HEADINGS.vegetables}"] tbody tr`)).toHaveCount(vegetables.length);
      await expect(page.locator(`.toc a[href="#${PLATE_WATER_HEADINGS.counter}"]`)).toHaveCount(1);

      const counter = page.locator("[data-plate-water]");
      await expect(counter).toBeVisible();
      // Watermelon (250 g, 228 mL) twice and cucumber (100 g, 95 mL) once: 551 mL, shown as 550.
      const watermelon = WATER_FOODS.find((f) => f.names.fr === "Pastèque")!;
      const cucumber = WATER_FOODS.find((f) => f.names.fr === "Concombre, cru")!;
      await page.locator("#plate-food-0").selectOption(watermelon.code);
      await page.locator("#plate-portions-0").fill("2");
      await page.locator("#plate-food-1").selectOption(cucumber.code);
      await counter.locator("[data-plate-add]").click();
      await expect(counter.locator("[data-plate-row]")).toHaveCount(4);
      await expect(page.locator("#plate-food-3")).toBeFocused();
      await page.locator("#plate-profile").selectOption("woman");
      await counter.locator("[data-plate-form] button[type=submit]").click();

      const expected = 2 * watermelon.waterPerPortion + cucumber.waterPerPortion;
      const shown = new Intl.NumberFormat(locale === "pt-pt" ? "pt-PT" : locale).format(Math.round(expected / 10) * 10);
      await expect(counter.locator("[data-plate-total]")).toContainText(shown);
      await expect(counter.locator("[data-plate-range]")).toContainText(WATER_UI[locale].profiles.woman);
      await expect(counter.locator("[data-plate-band]")).toHaveAttribute("data-band", "within");
      await expect(counter.locator("[data-plate-band]")).toHaveText(p.counter.bands.within);
      await expect(counter.locator(`a[href="${WATER_UI[locale].path}"]`)).toHaveCount(1);
    });
  }
});

test.describe("plate water without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("the lists and method are readable; the counter stays hidden", async ({ page }) => {
    await page.goto(articlePath("de", ARTICLES.de));
    await expect(page.locator(`[data-list="${PLATE_WATER_HEADINGS.fruits}"] tbody tr`)).toHaveCount(fruits.length);
    await expect(page.locator("[data-plate-water]")).toBeHidden();
    await expect(page.getByRole("heading", { name: PLATE_WATER_UI.de.method.title })).toBeVisible();
  });
});
