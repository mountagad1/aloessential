import { test, expect } from "./fixtures";
import { INGREDIENTS, SOURCE_THRESHOLD, assess, ingredient, nrvPercent } from "../src/data/joint-supplements";
import { JOINT_SUPPLEMENTS_HEADINGS, JOINT_SUPPLEMENTS_UI } from "../src/i18n/joint-supplements-ui";
import { articlePath, type Locale } from "../src/i18n/locales";

/* Joint supplement ingredient checker, inside the joint health article in every locale. */

const ARTICLES: Record<Locale, string> = {
  fr: "articulations-mobilite-quotidien",
  en: "joint-health-and-mobility-daily-habits",
  es: "articulaciones-y-movilidad-dia-a-dia",
  de: "gelenke-beweglichkeit-im-alltag",
  it: "articolazioni-mobilita-gesti-quotidiani",
  "pt-pt": "articulacoes-e-mobilidade-no-dia-a-dia",
  pl: "stawy-i-sprawnosc-na-co-dzien",
};

test.describe("joint supplement rules", () => {
  test.beforeEach(({}, testInfo) => {
    test.skip(testInfo.project.name !== "desktop", "pure functions run once");
  });

  test("statuses follow the register and EFSA", () => {
    expect(ingredient("vitaminC").targets).toEqual(["cartilage", "bones"]);
    for (const id of ["glucosamine", "chondroitin", "msm", "hyaluronic", "collagen", "omega3", "curcumin"]) expect(ingredient(id).status, id).toBe("rejected");
    for (const i of INGREDIENTS) {
      if (i.status === "authorised") expect(i.nrv, i.id).toBeDefined();
      else expect(i.targets, i.id).toBeUndefined();
    }
  });

  test("a claim needs 15% of the NRV per daily dose", () => {
    expect(nrvPercent(12, 80)).toBe(15);
    expect(SOURCE_THRESHOLD).toBe(15);
    expect(assess(["vitaminC"], { vitaminC: 12 }).allowedTargets).toEqual(["cartilage", "bones"]);
    expect(assess(["vitaminC"], { vitaminC: 11 }).allowedTargets).toEqual([]);
    expect(assess(["vitaminC"]).belowThreshold).toEqual(["vitaminC"]);
  });

  test("a typical glucosamine product: the claim rests on the vitamin only", () => {
    const a = assess(["glucosamine", "chondroitin", "vitaminC", "manganese"], { vitaminC: 80, manganese: 0.1 });
    expect(a.allowedTargets).toEqual(["cartilage", "bones"]);
    expect(a.belowThreshold).toEqual(["manganese"]);
    expect(a.noClaim).toEqual(["glucosamine", "chondroitin"]);
    expect(a.cautions).toEqual(["shellfishAnticoagulants"]);
  });

  test("every ingredient is named in every locale", () => {
    for (const [locale, ui] of Object.entries(JOINT_SUPPLEMENTS_UI))
      for (const i of INGREDIENTS) expect(ui.names[i.id], `${locale} ${i.id}`).toBeTruthy();
  });
});

test.describe("joint supplement checker in the article", () => {
  for (const [locale, slug] of Object.entries(ARTICLES) as [Locale, string][]) {
    const j = JOINT_SUPPLEMENTS_UI[locale];
    test(`${locale}: ${slug} shows the table and checks a product`, async ({ page }) => {
      await page.goto(articlePath(locale, slug));
      await expect(page.locator(".joint-table tbody tr")).toHaveCount(INGREDIENTS.length);
      await expect(page.locator(`.toc a[href="#${JOINT_SUPPLEMENTS_HEADINGS.checker}"]`)).toHaveCount(1);

      const checker = page.locator("[data-joint]");
      await expect(checker).toBeVisible();
      await expect(checker.locator("[data-joint-amounts]")).toBeHidden();
      await checker.locator('input[value="glucosamine"]').check();
      await checker.locator('input[value="vitaminC"]').check();
      await expect(page.locator("#joint-amount-vitaminC")).toBeVisible();
      await page.locator("#joint-amount-vitaminC").fill("40");
      await checker.locator("[data-joint-form] button").click();

      const allowed = checker.locator("[data-joint-allowed]");
      await expect(allowed).toContainText(j.targets.cartilage);
      await expect(checker.locator("[data-joint-lines]")).toContainText("50");
      await expect(checker.locator("[data-joint-lines]")).toContainText(j.names.glucosamine);
      await expect(checker.locator("[data-joint-lines]")).toContainText(j.cautions.shellfishAnticoagulants);
    });
  }
});

test.describe("joint supplement checker without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("the table, method and sources are readable; the checker stays hidden", async ({ page }) => {
    await page.goto(articlePath("en", ARTICLES.en));
    await expect(page.locator(".joint-table tbody tr")).toHaveCount(INGREDIENTS.length);
    await expect(page.locator("[data-joint]")).toBeHidden();
    await expect(page.locator(".joint-sources a")).toHaveCount(7);
  });
});
