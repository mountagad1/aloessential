/*
 * Liver and digestion supplement label checker (backlog EAM-11), shown inside
 * the "digestion, liver, detox: what supplements can really promise" article
 * in every locale (front matter `tool: liverCheck`).
 *
 * For each ingredient found in "liver", "digestion" or "detox" supplements,
 * what EU law lets a label claim, and the amount the claim needs. Wordings
 * and conditions checked on 2026-12-30 against the Great Britain nutrition
 * and health claims register (spreadsheet of 19 May 2026, gov.uk), which
 * retains the EU list of Regulation (EU) No 432/2012 unchanged:
 *   - choline: liver function, lipid metabolism, homocysteine metabolism, at
 *     least 82.5 mg per single portion;
 *   - vitamin B6: normal cysteine synthesis; molybdenum: normal sulphur amino
 *     acid metabolism; calcium: normal function of digestive enzymes; each
 *     for at least a "source", 15 % of the NRV per daily dose of a supplement
 *     (Regulation (EU) No 1169/2011, annex XIII);
 *   - activated charcoal: reducing excessive flatulence after eating, 1 g per
 *     portion, 1 g at least 30 minutes before and 1 g shortly after the meal;
 *   - lactulose: acceleration of intestinal transit, 10 g in a single portion.
 * Lactic bacteria ("probiotics") and liver plants have no authorised claim;
 * the botanical claims are "on hold" at EU level, as the article explains.
 * Free of data imports: the browser script uses it directly.
 */

export const CHECKED_ON = "2026-12-30";

/** Share of the NRV per daily dose for a "source" (and so for a claim). */
export const SOURCE_SHARE = 0.15;

export type Status = "authorised" | "none";

export interface Ingredient {
  id: string;
  status: Status;
  /** Minimum amount per daily dose (or portion) for the claim, with its unit. */
  min?: { value: number; unit: "mg" | "µg" | "g" };
  /** Nutrient reference value, when the minimum is 15 % of it. */
  nrv?: number;
  /** Why there is no claim: rejected by EFSA, or on hold (plants). */
  reason?: "bacteria" | "onHold";
}

const source = (nrv: number) => Math.round(nrv * SOURCE_SHARE * 1000) / 1000;

export const INGREDIENTS: Ingredient[] = [
  { id: "choline", status: "authorised", min: { value: 82.5, unit: "mg" } },
  { id: "vitaminB6", status: "authorised", nrv: 1.4, min: { value: source(1.4), unit: "mg" } },
  { id: "molybdenum", status: "authorised", nrv: 50, min: { value: source(50), unit: "µg" } },
  { id: "calcium", status: "authorised", nrv: 800, min: { value: source(800), unit: "mg" } },
  { id: "charcoal", status: "authorised", min: { value: 1, unit: "g" } },
  { id: "lactulose", status: "authorised", min: { value: 10, unit: "g" } },
  { id: "bacteria", status: "none", reason: "bacteria" },
  { id: "milkThistle", status: "none", reason: "onHold" },
  { id: "artichoke", status: "none", reason: "onHold" },
  { id: "otherPlants", status: "none", reason: "onHold" },
];

export const ingredient = (id: string) => INGREDIENTS.find((i) => i.id === id);

/** Words on the pack, from the article's "read the label" section. */
export const WORDS = ["detox", "probiotic", "plantLiver", "fastResults", "disease"] as const;
export type Word = (typeof WORDS)[number];

/** good: the claim may be made; check: look further; stop: not allowed. */
export type Level = "good" | "check" | "stop";

export interface Finding {
  /** Ingredient id or word. */
  key: string;
  kind: "ingredient" | "word";
  level: Level;
  /**
   * Explanation key: "enough", "tooLittle", "noAmount" for authorised
   * ingredients; "bacteria", "onHold" for the others; the word for words.
   */
  note: string;
}

/**
 * Checks the ticked ingredients (with amounts per daily dose in the unit of
 * their minimum, when given) and the words found on the pack.
 */
export function checkLabel(ticked: Record<string, number | undefined>, words: readonly Word[]): Finding[] {
  const out: Finding[] = [];
  for (const i of INGREDIENTS) {
    if (!(i.id in ticked)) continue;
    if (i.status === "none") {
      out.push({ key: i.id, kind: "ingredient", level: "check", note: i.reason! });
      continue;
    }
    const amount = ticked[i.id];
    if (amount === undefined || !Number.isFinite(amount) || amount <= 0) out.push({ key: i.id, kind: "ingredient", level: "check", note: "noAmount" });
    else if (amount >= i.min!.value) out.push({ key: i.id, kind: "ingredient", level: "good", note: "enough" });
    else out.push({ key: i.id, kind: "ingredient", level: "stop", note: "tooLittle" });
  }
  for (const w of WORDS) {
    if (!words.includes(w)) continue;
    out.push({ key: w, kind: "word", level: w === "disease" || w === "detox" ? "stop" : "check", note: w });
  }
  return out;
}

/** The most serious level among the findings, or null when nothing was ticked. */
export function verdict(findings: Finding[]): Level | null {
  if (findings.length === 0) return null;
  if (findings.some((f) => f.level === "stop")) return "stop";
  if (findings.some((f) => f.level === "check")) return "check";
  return "good";
}
