import { test, expect } from "./fixtures";
import { REASONS, TABLE_DIAMETERS, mix, newPotRange, plan, potVolumeLitres, timing } from "../src/data/repotting";
import { REPOTTING_HEADINGS, REPOTTING_UI } from "../src/i18n/repotting-ui";
import { articlePath, type Locale } from "../src/i18n/locales";

/* Aloe vera repotting calculator (backlog EAM-09), inside the grow-in-a-pot article in every locale. */

const ARTICLES: Record<Locale, string> = {
  fr: "cultiver-aloe-vera-en-pot",
  en: "how-to-grow-aloe-vera-in-a-pot",
  es: "cultivar-aloe-vera-en-maceta",
  de: "aloe-vera-im-topf-pflegen",
  it: "coltivare-aloe-vera-in-vaso",
  "pt-pt": "cultivar-aloe-vera-em-vaso",
  pl: "uprawa-aloesu-w-doniczce",
};

test.describe("repotting rules", () => {
  test.beforeEach(({}, testInfo) => {
    test.skip(testInfo.project.name !== "desktop", "pure functions run once");
  });

  test("the new pot leaves 2.5 to 3.8 cm all round the root ball", () => {
    expect(newPotRange(14)).toEqual({ min: 19, max: 22 });
    expect(newPotRange(9)).toEqual({ min: 14, max: 17 });
    expect(newPotRange(0)).toBeNull();
    expect(newPotRange(Number.NaN)).toBeNull();
  });

  test("pot volumes follow the geometry", () => {
    // Round pot 20 cm wide and tall, base 15 cm: π·20/12·(400 + 300 + 225) cm³ ≈ 4.84 L.
    expect(potVolumeLitres(20, "round")).toBeCloseTo(4.843, 2);
    // Square: 20/3·925 cm³ ≈ 6.17 L, larger than the round pot.
    expect(potVolumeLitres(20, "square")).toBeCloseTo(6.167, 2);
    // A shallower pot holds less.
    expect(potVolumeLitres(20, "round", 10)!).toBeLessThan(potVolumeLitres(20, "round")!);
  });

  test("the mix is half compost, half grit", () => {
    expect(mix(6)).toEqual({ compost: 3, grit: 3 });
  });

  test("repot in spring or early summer, only for a reason", () => {
    expect(timing([], 4)).toBe("notNeeded");
    expect(timing(["roots"], 4)).toBe("now");
    expect(timing(["roots"], 11)).toBe("wait");
    expect(timing(["offsets"], 7)).toBe("now");
    expect(timing(["oldSoil"], 2)).toBe("wait");
  });

  test("a plan scales a given height to the new pot", () => {
    const tall = plan({ rootBallCm: 14, heightCm: 20, shape: "round", reasons: ["roots"], month: 4 })!;
    const standard = plan({ rootBallCm: 14, shape: "round", reasons: ["roots"], month: 4 })!;
    expect(tall.pot).toEqual(standard.pot);
    expect(tall.litres.max).toBeGreaterThan(standard.litres.max);
    expect(standard.offsets).toBe(false);
  });

  test("every reason and timing has a text in every locale", () => {
    for (const [locale, ui] of Object.entries(REPOTTING_UI)) {
      for (const reason of REASONS) expect(ui.calc.reasons[reason], `${locale} ${reason}`).toBeTruthy();
      for (const t of ["now", "wait", "notNeeded"] as const) expect(ui.calc.timings[t], `${locale} ${t}`).toBeTruthy();
      expect(ui.calc.offsetSteps.length, locale).toBe(2);
    }
  });
});

test.describe("repotting calculator in the article", () => {
  for (const [locale, slug] of Object.entries(ARTICLES) as [Locale, string][]) {
    const r = REPOTTING_UI[locale];
    test(`${locale}: ${slug} shows the table and plans a repotting`, async ({ page }) => {
      await page.goto(articlePath(locale, slug));
      await expect(page.locator(".repotting-table tbody tr")).toHaveCount(TABLE_DIAMETERS.length);
      await expect(page.locator(`.toc a[href="#${REPOTTING_HEADINGS.calculator}"]`)).toHaveCount(1);

      const calc = page.locator("[data-repotting]");
      await expect(calc).toBeVisible();
      await page.locator("#repot-diameter").fill("14");
      await calc.locator('input[name="reason"][value="roots"]').check();
      await calc.locator('input[name="reason"][value="offsets"]').check();
      await page.locator("#repot-month").selectOption("4");
      await calc.locator("[data-repotting-form] button").click();

      await expect(calc.locator("[data-repotting-timing]")).toHaveText(r.calc.timings.now);
      await expect(calc.locator("[data-repotting-pot]")).toContainText("19");
      await expect(calc.locator("[data-repotting-pot]")).toContainText("22");
      await expect(calc.locator("[data-repotting-offset]").first()).toBeVisible();
      await expect(calc.locator(`a[href="${r.wateringPath}"]`)).toHaveCount(1);

      await page.locator("#repot-month").selectOption("11");
      await calc.locator('input[name="reason"][value="offsets"]').uncheck();
      await calc.locator("[data-repotting-form] button").click();
      await expect(calc.locator("[data-repotting-timing]")).toHaveText(r.calc.timings.wait);
      await expect(calc.locator("[data-repotting-offset]").first()).toBeHidden();
    });
  }
});

test.describe("repotting calculator without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("the table and method are readable; the calculator stays hidden", async ({ page }) => {
    await page.goto(articlePath("es", ARTICLES.es));
    await expect(page.locator(".repotting-table tbody tr")).toHaveCount(TABLE_DIAMETERS.length);
    await expect(page.locator("[data-repotting]")).toBeHidden();
    await expect(page.getByRole("heading", { name: REPOTTING_UI.es.method.title })).toBeVisible();
  });
});
