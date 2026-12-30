import { test, expect } from "./fixtures";
import { QUESTIONS, checkGel, verdict, type Answers } from "../src/data/gel-check";
import { GEL_CHECK_HEADINGS, GEL_CHECK_UI } from "../src/i18n/gel-check-ui";
import { articlePath, type Locale } from "../src/i18n/locales";

/* Homemade aloe gel checker (backlog EAM-10), inside the gel article in every locale. */

const ARTICLES: Record<Locale, string> = {
  fr: "gel-aloe-vera-maison",
  en: "using-aloe-vera-gel-from-your-plant",
  es: "gel-de-aloe-vera-de-tu-planta",
  de: "aloe-vera-gel-aus-der-eigenen-pflanze",
  it: "gel-di-aloe-vera-fatto-in-casa",
  "pt-pt": "gel-de-aloe-vera-da-tua-planta",
  pl: "zel-z-wlasnego-aloesu",
};

const safe: Answers = {
  use: "skin",
  skin: "intact",
  drained: "yes",
  treated: "no",
  patch: "clear",
  kept: "fresh",
  changed: "no",
  pregnant: "no",
};

test.describe("gel rules", () => {
  test.beforeEach(({}, testInfo) => {
    test.skip(testInfo.project.name !== "desktop", "pure functions run once");
  });

  test("a well-prepared gel on intact skin is fine; the most serious answer sets the verdict", () => {
    expect(verdict(checkGel(safe))).toBe("good");
    expect(verdict(checkGel({ ...safe, patch: "notYet" }))).toBe("fix");
    expect(verdict(checkGel({ ...safe, drained: "no", use: "mouth" }))).toBe("stop");
  });

  test("the article's stop cases stop", () => {
    for (const change of [{ use: "mouth" }, { skin: "broken" }, { treated: "yes" }, { patch: "reaction" }, { kept: "longer" }, { changed: "yes" }] as Partial<Answers>[]) {
      expect(verdict(checkGel({ ...safe, ...change })), JSON.stringify(change)).toBe("stop");
    }
    expect(verdict(checkGel({ ...safe, skin: "afterSun" }))).toBe("good");
    expect(verdict(checkGel({ ...safe, pregnant: "yes" }))).toBe("fix");
  });

  test("every answer has a label and an explanation in every locale", () => {
    for (const [locale, ui] of Object.entries(GEL_CHECK_UI)) {
      for (const [q, answers] of Object.entries(QUESTIONS)) {
        for (const answer of answers) {
          expect((ui.checker.options as Record<string, Record<string, string>>)[q][answer], `${locale} ${q} ${answer}`).toBeTruthy();
          expect((ui.checker.explanations as Record<string, Record<string, string>>)[q][answer], `${locale} ${q} ${answer}`).toBeTruthy();
        }
      }
    }
  });
});

test.describe("gel checker in the article", () => {
  for (const [locale, slug] of Object.entries(ARTICLES) as [Locale, string][]) {
    const g = GEL_CHECK_UI[locale];
    test(`${locale}: ${slug} shows the table and checks a gel`, async ({ page }) => {
      await page.goto(articlePath(locale, slug));
      await expect(page.locator(".gel-latex-table tbody tr")).toHaveCount(5);
      await expect(page.locator(`.toc a[href="#${GEL_CHECK_HEADINGS.checker}"]`)).toHaveCount(1);

      const checker = page.locator("[data-gel-check]");
      await expect(checker).toBeVisible();
      await expect(checker.locator("[data-gel-clock]")).toHaveText("10:00");

      const answers: Answers = { ...safe, use: "mouth", patch: "notYet" };
      for (const [q, v] of Object.entries(answers)) await checker.locator(`input[name="${q}"][value="${v}"]`).check();
      await checker.locator("[data-gel-form] button").click();

      await expect(checker.locator("[data-gel-verdict]")).toHaveText(g.checker.verdicts.stop);
      const findings = checker.locator("[data-gel-findings] li");
      await expect(findings).toHaveCount(8);
      await expect(findings.first()).toHaveAttribute("data-level", "stop");
      await expect(findings.first()).toContainText(g.checker.explanations.use.mouth);
      await expect(findings.nth(1)).toHaveAttribute("data-level", "fix");
    });
  }

  test("the drain timer counts down and resets", async ({ page }) => {
    await page.clock.install();
    await page.goto(articlePath("en", ARTICLES.en));
    const checker = page.locator("[data-gel-check]");
    await checker.locator("[data-gel-start]").click();
    await expect(checker.locator("[data-gel-start]")).toBeHidden();
    await expect(checker.locator("[data-gel-reset]")).toBeVisible();
    await page.clock.runFor(61_000);
    await expect(checker.locator("[data-gel-clock]")).toHaveText("08:59");
    await page.clock.runFor(9 * 60_000);
    await expect(checker.locator("[data-gel-clock]")).toHaveText("00:00");
    await expect(checker.locator("[data-gel-done]")).toHaveText(GEL_CHECK_UI.en.checker.timer.done);
    await checker.locator("[data-gel-reset]").click();
    await expect(checker.locator("[data-gel-clock]")).toHaveText("10:00");
    await expect(checker.locator("[data-gel-start]")).toBeVisible();
    await expect(checker.locator("[data-gel-reset]")).toBeHidden();
  });
});

test.describe("gel checker without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("the table and method are readable; the checker stays hidden", async ({ page }) => {
    await page.goto(articlePath("it", ARTICLES.it));
    await expect(page.locator(".gel-latex-table tbody tr")).toHaveCount(5);
    await expect(page.locator("[data-gel-check]")).toBeHidden();
    await expect(page.getByRole("heading", { name: GEL_CHECK_UI.it.method.title })).toBeVisible();
  });
});
