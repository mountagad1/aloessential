import { test, expect } from "./fixtures";
import { INGREDIENTS, WORDS, checkLabel, ingredient, verdict } from "../src/data/liver-check";
import { LIVER_CHECK_HEADINGS, LIVER_CHECK_UI } from "../src/i18n/liver-check-ui";
import { articlePath, type Locale } from "../src/i18n/locales";

/* Liver and digestion supplement label checker (backlog EAM-11), inside the detox article in every locale. */

const ARTICLES: Record<Locale, string> = {
  fr: "digestion-foie-detox-complements",
  en: "digestion-liver-detox-supplements",
  es: "digestion-higado-detox-complementos",
  de: "verdauung-leber-detox-nahrungsergaenzung",
  it: "digestione-fegato-detox-integratori",
  "pt-pt": "digestao-figado-detox-suplementos",
  pl: "trawienie-watroba-detoks-suplementy",
};

test.describe("claim rules", () => {
  test.beforeEach(({}, testInfo) => {
    test.skip(testInfo.project.name !== "desktop", "pure functions run once");
  });

  test("minimum amounts follow the register and 15% of the NRV", () => {
    expect(ingredient("choline")?.min).toEqual({ value: 82.5, unit: "mg" });
    expect(ingredient("vitaminB6")?.min).toEqual({ value: 0.21, unit: "mg" });
    expect(ingredient("molybdenum")?.min).toEqual({ value: 7.5, unit: "µg" });
    expect(ingredient("calcium")?.min).toEqual({ value: 120, unit: "mg" });
    expect(ingredient("charcoal")?.min).toEqual({ value: 1, unit: "g" });
    expect(ingredient("lactulose")?.min).toEqual({ value: 10, unit: "g" });
  });

  test("an authorised claim needs the amount; bacteria and plants have none", () => {
    expect(checkLabel({ choline: 100 }, [])[0]).toMatchObject({ level: "good", note: "enough" });
    expect(checkLabel({ choline: 50 }, [])[0]).toMatchObject({ level: "stop", note: "tooLittle" });
    expect(checkLabel({ choline: undefined }, [])[0]).toMatchObject({ level: "check", note: "noAmount" });
    expect(checkLabel({ bacteria: undefined }, [])[0]).toMatchObject({ level: "check", note: "bacteria" });
    expect(checkLabel({ milkThistle: undefined }, [])[0]).toMatchObject({ level: "check", note: "onHold" });
  });

  test("detox and disease promises are not authorised; the worst finding sets the verdict", () => {
    expect(verdict(checkLabel({}, ["detox"]))).toBe("stop");
    expect(verdict(checkLabel({}, ["disease"]))).toBe("stop");
    expect(verdict(checkLabel({}, ["probiotic"]))).toBe("check");
    expect(verdict(checkLabel({ choline: 100, vitaminB6: 1 }, []))).toBe("good");
    expect(verdict(checkLabel({}, []))).toBeNull();
  });

  test("every ingredient and word has a text in every locale", () => {
    for (const [locale, ui] of Object.entries(LIVER_CHECK_UI)) {
      for (const i of INGREDIENTS) {
        const row = (ui.table.rows as Record<string, { name: string; claim: string }>)[i.id];
        expect(row?.name, `${locale} ${i.id}`).toBeTruthy();
        expect(row?.claim, `${locale} ${i.id}`).toBeTruthy();
      }
      for (const w of WORDS) {
        expect(ui.checker.words[w], `${locale} ${w}`).toBeTruthy();
        expect(ui.checker.wordNotes[w], `${locale} ${w}`).toBeTruthy();
      }
    }
  });
});

test.describe("label checker in the article", () => {
  for (const [locale, slug] of Object.entries(ARTICLES) as [Locale, string][]) {
    const l = LIVER_CHECK_UI[locale];
    test(`${locale}: ${slug} shows the table and checks a label`, async ({ page }) => {
      await page.goto(articlePath(locale, slug));
      await expect(page.locator(".liver-table tbody tr")).toHaveCount(INGREDIENTS.length);
      await expect(page.locator(`.toc a[href="#${LIVER_CHECK_HEADINGS.checker}"]`)).toHaveCount(1);

      const checker = page.locator("[data-liver-check]");
      await expect(checker).toBeVisible();
      await expect(page.locator("#liver-choline")).toBeHidden();
      await checker.locator('input[name="ingredient"][value="choline"]').check();
      await expect(page.locator("#liver-choline")).toBeVisible();
      await page.locator("#liver-choline").fill("40");
      await checker.locator('input[name="ingredient"][value="milkThistle"]').check();
      await checker.locator('input[name="word"][value="detox"]').check();
      await checker.locator("[data-liver-form] button").click();

      await expect(checker.locator("[data-liver-verdict]")).toHaveText(l.checker.verdicts.stop);
      const findings = checker.locator("[data-liver-findings] li");
      await expect(findings).toHaveCount(3);
      await expect(findings.first()).toHaveAttribute("data-level", "stop");
      await expect(checker.locator('[data-liver-findings] li[data-key="choline"]')).toContainText("82");
      await expect(checker.locator('[data-liver-findings] li[data-key="detox"]')).toContainText(l.checker.wordNotes.detox);

      await page.locator("#liver-choline").fill("100");
      await checker.locator('input[name="word"][value="detox"]').uncheck();
      await checker.locator('input[name="ingredient"][value="milkThistle"]').uncheck();
      await checker.locator("[data-liver-form] button").click();
      await expect(checker.locator("[data-liver-verdict]")).toHaveText(l.checker.verdicts.good);
    });
  }
});

test.describe("label checker without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("the table and method are readable; the checker stays hidden", async ({ page }) => {
    await page.goto(articlePath("en", ARTICLES.en));
    await expect(page.locator(".liver-table tbody tr")).toHaveCount(INGREDIENTS.length);
    await expect(page.locator("[data-liver-check]")).toBeHidden();
    await expect(page.getByRole("heading", { name: LIVER_CHECK_UI.en.method.title })).toBeVisible();
  });
});
