/*
 * Aloe vera repotting calculator (backlog EAM-09), shown inside the "grow aloe
 * vera in a pot" article in every locale (front matter `tool: repotting`).
 *
 * Every rule restates the article and its sources, checked on 2026-12-30:
 * - new pot: 1 to 1.5 inches (2.5 to 3.8 cm) between the root ball and the
 *   edge of the pot (Penn State Extension, "Aloes as Houseplants"), and never
 *   more than two pot sizes up (UF/IFAS Gardening Solutions, "Aloe Vera");
 * - compost: multipurpose peat-free compost mixed with 50% sand and/or grit
 *   (RHS, "Aloe plants including Aloe vera", Indoor plants resources);
 * - when: replanting every two years refreshes the soil (Penn State); offsets
 *   are separated in spring or early summer (RHS), the season the article
 *   gives for repotting.
 * The pot volume is geometry, not a source: a pot as tall as it is wide whose
 * base is three quarters of its top, unless the reader gives the height.
 * Free of data imports: the browser script uses it directly.
 */

export const SOURCES_CHECKED = "2026-12-30";

/** Gap between the root ball and the pot wall, in cm (1 and 1.5 inches). */
export const GAP_CM = { min: 2.5, max: 3.8 } as const;

/** Share of grit or coarse sand in the RHS mix, by volume. */
export const GRIT_SHARE = 0.5;

/** Base diameter of a pot as a share of its top diameter (assumption). */
export const BASE_RATIO = 0.75;

/** Months (1–12) of spring and early summer in Europe: March to July. */
export const SEASON_MONTHS = [3, 4, 5, 6, 7] as const;

/** Diameters shown in the static table, in cm. */
export const TABLE_DIAMETERS = [9, 12, 14, 17, 20, 24, 28] as const;

export const SHAPES = ["round", "square"] as const;
export type Shape = (typeof SHAPES)[number];

/** Why the reader thinks about repotting. */
export const REASONS = ["roots", "tipping", "oldSoil", "offsets"] as const;
export type Reason = (typeof REASONS)[number];

/** now: repot now; wait: wait for spring; notNeeded: no reason to repot. */
export type Timing = "now" | "wait" | "notNeeded";

/** Range of the new pot's top diameter for a root ball (≈ the current pot), in whole cm. */
export function newPotRange(rootBallCm: number): { min: number; max: number } | null {
  if (!Number.isFinite(rootBallCm) || rootBallCm <= 0) return null;
  return { min: Math.round(rootBallCm + 2 * GAP_CM.min), max: Math.round(rootBallCm + 2 * GAP_CM.max) };
}

/** Volume of a pot in litres: a truncated cone (round) or pyramid (square). */
export function potVolumeLitres(topCm: number, shape: Shape, heightCm?: number): number | null {
  if (!Number.isFinite(topCm) || topCm <= 0) return null;
  const h = heightCm && Number.isFinite(heightCm) && heightCm > 0 ? heightCm : topCm;
  const a = topCm;
  const b = topCm * BASE_RATIO;
  const cm3 = shape === "round" ? (Math.PI * h * (a * a + a * b + b * b)) / 12 : (h * (a * a + a * b + b * b)) / 3;
  return cm3 / 1000;
}

/** Litres rounded to one decimal under 10 L, to the litre above. */
export function roundLitres(l: number): number {
  return l < 10 ? Math.round(l * 10) / 10 : Math.round(l);
}

/** The compost and grit of the RHS mix for a volume, in litres, halving the rounded volume shown. */
export function mix(litres: number): { compost: number; grit: number } {
  const shown = roundLitres(litres);
  return { compost: roundLitres(shown * (1 - GRIT_SHARE)), grit: roundLitres(shown * GRIT_SHARE) };
}

export function timing(reasons: readonly Reason[], month: number): Timing {
  if (reasons.length === 0) return "notNeeded";
  return (SEASON_MONTHS as readonly number[]).includes(month) ? "now" : "wait";
}

export interface Plan {
  timing: Timing;
  pot: { min: number; max: number };
  /** Litres of mix for the smallest and largest pot of the range (the most you need). */
  litres: { min: number; max: number };
  mix: { compost: number; grit: number };
  offsets: boolean;
}

export function plan(input: { rootBallCm: number; shape: Shape; heightCm?: number; reasons: readonly Reason[]; month: number }): Plan | null {
  const pot = newPotRange(input.rootBallCm);
  if (!pot) return null;
  // A given height belongs to the current pot; the new one grows in proportion.
  const scale = (d: number) => (input.heightCm ? (input.heightCm * d) / input.rootBallCm : undefined);
  const min = potVolumeLitres(pot.min, input.shape, scale(pot.min))!;
  const max = potVolumeLitres(pot.max, input.shape, scale(pot.max))!;
  return {
    timing: timing(input.reasons, input.month),
    pot,
    litres: { min: roundLitres(min), max: roundLitres(max) },
    mix: mix(max),
    offsets: input.reasons.includes("offsets"),
  };
}
