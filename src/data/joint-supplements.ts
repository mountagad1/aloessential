/*
 * Joint supplement ingredient checker, shown inside the "joint health and
 * mobility" article in every locale.
 *
 * For each ingredient found in "joint" supplements, what EU law lets a label
 * claim about joints, bones, cartilage or muscles. Statuses checked on
 * 2026-12-07 against:
 *   - the Great Britain nutrition and health claims register (spreadsheet of
 *     19 May 2026, gov.uk), which retains the EU list of Regulation (EU)
 *     No 432/2012 for claims authorised before 2021, wording unchanged;
 *   - the EFSA opinions on glucosamine and chondroitin (EFSA Journal
 *     2009;7(9):1264), hyaluronic acid (1266), MSM (1268) and collagen
 *     hydrolysate (2011;9(7):2291): "a cause and effect relationship has not
 *     been established".
 * Plant extracts (other than the curcumin claim, rejected) have no assessed
 * claim: most botanical claims are "on hold" at EU level.
 *
 * Nutrient reference values (NRV): Regulation (EU) No 1169/2011, annex XIII.
 * A claim for a vitamin or mineral needs at least a "source" of it, that is
 * 15 % of the NRV in the daily dose of a supplement.
 */

export const CHECKED_ON = "2026-12-07";

export type Status = "authorised" | "rejected" | "plant";

/** Body functions an authorised claim may name. */
export type Target = "cartilage" | "bones" | "muscles" | "connective";

export interface Ingredient {
  id: string;
  status: Status;
  /** Authorised targets (status "authorised" only). */
  targets?: Target[];
  /** Nutrient reference value and its unit, for the %NRV calculator. */
  nrv?: { value: number; unit: "mg" | "µg" | "g" };
  /** Source of the status: an EFSA opinion or the register. */
  source: "register" | "efsa1264" | "efsa1266" | "efsa1268" | "efsa2291" | "plants";
  /** Allergen or interaction warning key, if any. */
  caution?: "shellfish" | "anticoagulants" | "shellfishAnticoagulants";
}

export const INGREDIENTS: Ingredient[] = [
  // Authorised claims (Regulation (EU) No 432/2012, retained in GB).
  { id: "vitaminC", status: "authorised", targets: ["cartilage", "bones"], nrv: { value: 80, unit: "mg" }, source: "register" },
  { id: "vitaminD", status: "authorised", targets: ["bones", "muscles"], nrv: { value: 5, unit: "µg" }, source: "register" },
  { id: "calcium", status: "authorised", targets: ["bones", "muscles"], nrv: { value: 800, unit: "mg" }, source: "register" },
  { id: "magnesium", status: "authorised", targets: ["bones", "muscles"], nrv: { value: 375, unit: "mg" }, source: "register" },
  { id: "manganese", status: "authorised", targets: ["bones", "connective"], nrv: { value: 2, unit: "mg" }, source: "register" },
  { id: "copper", status: "authorised", targets: ["connective"], nrv: { value: 1, unit: "mg" }, source: "register" },
  { id: "zinc", status: "authorised", targets: ["bones"], nrv: { value: 10, unit: "mg" }, source: "register" },
  { id: "vitaminK", status: "authorised", targets: ["bones"], nrv: { value: 75, unit: "µg" }, source: "register" },
  // Joint claims assessed and not authorised.
  { id: "glucosamine", status: "rejected", source: "efsa1264", caution: "shellfishAnticoagulants" },
  { id: "chondroitin", status: "rejected", source: "efsa1264" },
  { id: "msm", status: "rejected", source: "efsa1268" },
  { id: "hyaluronic", status: "rejected", source: "efsa1266" },
  { id: "collagen", status: "rejected", source: "efsa2291" },
  { id: "omega3", status: "rejected", source: "register" },
  { id: "krill", status: "rejected", source: "register", caution: "shellfish" },
  { id: "greenLippedMussel", status: "rejected", source: "register", caution: "shellfish" },
  { id: "curcumin", status: "rejected", source: "register" },
  // Plants: no assessed claim.
  { id: "boswellia", status: "plant", source: "plants" },
  { id: "devilsClaw", status: "plant", source: "plants" },
  { id: "ginger", status: "plant", source: "plants" },
];

export function ingredient(id: string): Ingredient {
  const i = INGREDIENTS.find((x) => x.id === id);
  if (!i) throw new Error(`Unknown ingredient ${id}`);
  return i;
}

/** Share of a supplement's daily dose in the reference value, whole percent. */
export function nrvPercent(amount: number, nrv: number): number {
  return nrv > 0 ? Math.round((amount / nrv) * 100) : 0;
}

/** "Source of" a vitamin or mineral: at least 15 % of the NRV per daily dose. */
export const SOURCE_THRESHOLD = 15;

export interface Assessment {
  /** Targets the label may lawfully name, through the nutrients that reach the threshold. */
  allowedTargets: Target[];
  /** Authorised nutrients present but below the threshold (or with no amount given). */
  belowThreshold: string[];
  /** Ingredients with no authorised joint claim. */
  noClaim: string[];
  cautions: NonNullable<Ingredient["caution"]>[];
}

/**
 * What a label with these ingredients may claim. `amounts` gives the quantity
 * per daily dose, in the ingredient's NRV unit, for authorised nutrients.
 */
export function assess(ids: string[], amounts: Record<string, number | undefined> = {}): Assessment {
  const allowed = new Set<Target>();
  const belowThreshold: string[] = [];
  const noClaim: string[] = [];
  const cautions = new Set<NonNullable<Ingredient["caution"]>>();
  for (const id of ids) {
    const i = ingredient(id);
    if (i.caution) cautions.add(i.caution);
    if (i.status !== "authorised") {
      noClaim.push(id);
      continue;
    }
    const amount = amounts[id];
    if (amount !== undefined && i.nrv && nrvPercent(amount, i.nrv.value) >= SOURCE_THRESHOLD) {
      for (const t of i.targets ?? []) allowed.add(t);
    } else {
      belowThreshold.push(id);
    }
  }
  const order: Target[] = ["cartilage", "bones", "connective", "muscles"];
  return { allowedTargets: order.filter((t) => allowed.has(t)), belowThreshold, noClaim, cautions: [...cautions] };
}
