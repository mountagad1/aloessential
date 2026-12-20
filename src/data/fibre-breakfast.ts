/*
 * High-fibre breakfasts (the "high-fibre breakfast" article): the breakfast
 * ideas of src/data/breakfast.ts that reach HIGH_FIBRE_MIN grams of fibre,
 * and the foods that add the most fibre at breakfast, from the fibre table.
 * HIGH_FIBRE_MIN is Aloessential's benchmark for the list, stated as such on
 * the page; there is no official fibre reference for breakfast alone.
 */
export const HIGH_FIBRE_MIN = 8;

/** Breakfast foods from the fibre table (src/data/foods.json), by Ciqual code. */
export const FIBRE_BOOSTERS = [
  "9621", // wheat bran
  "15047", // chia seeds
  "15034", // linseeds
  "13015", // raspberries
  "13029", // blackberries
  "13013", // dried figs
  "13042", // prunes
  "32140", // rolled oats
  "32004", // muesli
  "7110", // wholemeal bread
  "7340", // wholewheat rusks
  "13037", // pear, with skin
  "13021", // kiwi
  "15000", // almonds
] as const;

/** Ideas reaching the threshold, comparisons excluded, richest first. */
export function highFibreBreakfasts<T extends { fibre: number; category: string }>(ideas: T[]): T[] {
  return ideas.filter((i) => i.category !== "comparison" && i.fibre >= HIGH_FIBRE_MIN).sort((a, b) => b.fibre - a.fibre);
}
