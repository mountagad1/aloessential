/*
 * "Water on your plate" counter (backlog EAM-12), shown inside the "water-rich
 * foods" article in every locale (front matter `tool: plateWater`), with the
 * fruit and vegetable lists of src/data/water-foods.ts (Anses Ciqual 2025).
 *
 * It adds up the water of the portions chosen (1 g of water ≈ 1 mL) and sets
 * it against the share of total water EFSA assumes food supplies (20–30 % of
 * the adequate intake, src/data/water.ts). Free of data imports beyond the
 * EFSA constants: the browser script uses it directly.
 */
import { ADEQUATE_INTAKE_ML, FOOD_SHARE, type Profile } from "./water";

export interface PlateItem {
  /** Grams (≈ mL) of water in one usual portion. */
  waterPerPortion: number;
  /** Number of portions, can be a fraction. */
  portions: number;
}

/** Water from the chosen portions, mL, rounded to 10 mL. */
export function plateWater(items: readonly PlateItem[]): number {
  const total = items.reduce((sum, i) => sum + (Number.isFinite(i.portions) && i.portions > 0 ? i.waterPerPortion * i.portions : 0), 0);
  return Math.round(total / 10) * 10;
}

/** Water EFSA assumes food supplies in a day for a profile, mL. */
export function foodWaterRange(profile: Profile): { min: number; max: number } {
  const ai = ADEQUATE_INTAKE_ML[profile];
  return { min: Math.round(ai * FOOD_SHARE.min), max: Math.round(ai * FOOD_SHARE.max) };
}

/** below, within or above the food share of the day. */
export type Band = "below" | "within" | "above";

export function band(ml: number, profile: Profile): Band {
  const r = foodWaterRange(profile);
  return ml < r.min ? "below" : ml > r.max ? "above" : "within";
}
