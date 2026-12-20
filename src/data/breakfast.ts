/*
 * Breakfast builder of the balanced-breakfast article (all locales): a table
 * of breakfast ideas with their fibre, protein and energy, and a browser tool
 * to build one's own breakfast.
 *
 * Values: Anses Ciqual 2025 through src/data/foods.ts: the foods of the fibre
 * table plus a few that only the builder offers (src/data/breakfast-foods.json:
 * milk, egg, honey…). Coffee and tea without milk are not counted, and the
 * page says so. Server-side only: the browser script receives the few numbers
 * it needs from the page.
 */
import { BREAKFAST_ONLY_DATA, FOOD_DATA, type FoodData } from "./foods";
import { DAILY_REFERENCES, FIBRE_SOURCES } from "./fibre";
import { breakfastTotals, type BreakfastFood, type Group } from "./breakfast-calc";

export { GROUPS, breakfastTotals, type BreakfastFood, type Group } from "./breakfast-calc";

/*
 * Foods offered in the builder, by Ciqual code, with their group. The groups
 * follow the article's rule (fibre, protein, fruit): a cereal or bread, a
 * fruit or vegetable, and a protein food (dairy, egg, ham, nuts or seeds).
 * Juice does not count as fruit: the article recommends the whole fruit.
 */
const BREAKFAST_GROUPS: Record<string, Group | null> = {
  // Cereals and breads
  "32140": "cereal", // rolled oats
  "32004": "cereal", // muesli
  "32014": "cereal", // cornflakes
  "7110": "cereal", // wholemeal bread
  "7115": "cereal", // bran bread
  "7125": "cereal", // rye and wheat bread
  "7002": "cereal", // sourdough bread
  "7001": "cereal", // baguette
  "7340": "cereal", // wholewheat rusks
  "9621": "cereal", // wheat bran
  "7603": "cereal", // croissant
  // Fruit and vegetables
  "13005": "fruit", // banana
  "13039": "fruit", // apple
  "13037": "fruit", // pear
  "13021": "fruit", // kiwi
  "13034": "fruit", // orange
  "13024": "fruit", // clementines
  "13015": "fruit", // raspberries
  "13028": "fruit", // blueberries
  "13014": "fruit", // strawberries
  "13025": "fruit", // mango
  "13004": "fruit", // avocado
  "20276": "fruit", // tomato
  "20059": "fruit", // raw spinach
  "20019": "fruit", // cucumber
  "20045": "fruit", // radishes
  "20041": "fruit", // bell pepper
  "13042": "fruit", // prunes
  "13001": "fruit", // dried apricots
  "13011": "fruit", // dates
  "13046": "fruit", // raisins
  // Protein foods
  "19593": "protein", // plain yoghurt
  "19501": "protein", // fromage frais
  "19033": "protein", // semi-skimmed milk
  "18900": "protein", // soya drink
  "22010": "protein", // hard-boiled egg
  "12115": "protein", // emmental
  "28900": "protein", // cooked ham
  "15000": "protein", // almonds
  "15005": "protein", // walnuts
  "15004": "protein", // hazelnuts
  "15202": "protein", // peanut butter
  "15047": "protein", // chia seeds
  "15034": "protein", // linseeds
  "15064": "protein", // pumpkin seeds
  "25621": "protein", // hummus (chickpeas)
  // Extras: in none of the three groups
  "18899": null, // oat drink (little protein)
  "2070": null, // orange juice
  "31008": null, // honey
  "31006": null, // jam
  "16400": null, // butter
  "17270": null, // olive oil
  "18100": null, // unsweetened cocoa
  "31074": null, // dark chocolate
};

export interface BreakfastFoodData extends BreakfastFood {
  names: FoodData["names"];
  /** Usual portion, grams. */
  portion: number;
}

const byCode = new Map([...FOOD_DATA, ...BREAKFAST_ONLY_DATA].map((f) => [f.code, f]));

export const BREAKFAST_FOODS: BreakfastFoodData[] = Object.entries(BREAKFAST_GROUPS).map(([code, group]) => {
  const f = byCode.get(code);
  if (!f) throw new Error(`Breakfast food ${code} is in neither src/data/foods.json nor src/data/breakfast-foods.json`);
  return { code, group, fibre: f.fibre, kcal: f.kcal, protein: f.protein, names: f.names, portion: f.portion };
});

/*
 * What each food rules out, for the diet filters: dairy, egg, meat, or an
 * animal product (honey). Conservative: a croissant counts as dairy and egg,
 * dark chocolate as possibly dairy.
 */
const DIET_FLAGS: Record<string, ("dairy" | "egg" | "meat" | "animal")[]> = {
  "19593": ["dairy"], // yoghurt
  "19501": ["dairy"], // fromage frais
  "19033": ["dairy"], // milk
  "12115": ["dairy"], // emmental
  "16400": ["dairy"], // butter
  "31074": ["dairy"], // dark chocolate (may contain milk)
  "7603": ["dairy", "egg"], // croissant
  "22010": ["egg"], // egg
  "28900": ["meat"], // ham
  "31008": ["animal"], // honey
};

export const DIETS = ["vegan", "eggFree", "dairyFree"] as const;
export type Diet = (typeof DIETS)[number];

export function dietsOf(items: { code: string }[]): Diet[] {
  const flags = new Set(items.flatMap((i) => DIET_FLAGS[i.code] ?? []));
  const out: Diet[] = [];
  if (flags.size === 0) out.push("vegan");
  if (!flags.has("egg")) out.push("eggFree");
  if (!flags.has("dairy")) out.push("dairyFree");
  return out;
}

/** How the ideas are grouped on the page, in this order. "comparison" ideas are not counted as healthy ideas. */
export const CATEGORIES = ["quick", "makeAhead", "savoury", "bowls", "onTheGo", "comparison"] as const;
export type Category = (typeof CATEGORIES)[number];

export type IdeaId =
  | "yoghurtBowl"
  | "fromageKiwi"
  | "peanutToast"
  | "muesli"
  | "fromageStrawberries"
  | "rusksOrange"
  | "overnightOats"
  | "chiaPudding"
  | "bircher"
  | "veganOats"
  | "eggsRye"
  | "wholemealToast"
  | "avocadoToast"
  | "hummusToast"
  | "hamCheeseToast"
  | "eggSpinach"
  | "radishRye"
  | "eggSoldiers"
  | "porridgePrunes"
  | "branBowl"
  | "smoothie"
  | "veganSmoothie"
  | "cocoaOats"
  | "express"
  | "bananaAlmonds"
  | "croissant"
  | "cornflakes";

const g = (code: string, grams: number) => ({ code, grams });

/**
 * Breakfast ideas: grams of each food, as bought (raw weights). The article's
 * five are overnightOats, wholemealToast, yoghurtBowl, smoothie and express;
 * the two "comparison" ideas show a low-fibre breakfast for contrast.
 */
export const IDEAS: { id: IdeaId; category: Category; items: { code: string; grams: number }[] }[] = [
  // Ready in five minutes
  { id: "yoghurtBowl", category: "quick", items: [g("19593", 125), g("15047", 10), g("13037", 150), g("31008", 5)] },
  { id: "fromageKiwi", category: "quick", items: [g("19501", 100), g("13021", 160), g("15034", 10)] },
  { id: "peanutToast", category: "quick", items: [g("7110", 60), g("15202", 15), g("13005", 120)] },
  { id: "muesli", category: "quick", items: [g("32004", 40), g("19033", 150), g("13028", 100)] },
  { id: "fromageStrawberries", category: "quick", items: [g("19501", 150), g("13014", 150), g("15005", 15)] },
  { id: "rusksOrange", category: "quick", items: [g("7340", 20), g("15202", 15), g("13034", 150)] },
  // Made the night before
  { id: "overnightOats", category: "makeAhead", items: [g("32140", 40), g("19033", 150), g("13015", 100), g("15000", 15)] },
  { id: "chiaPudding", category: "makeAhead", items: [g("15047", 20), g("18900", 150), g("13025", 100)] },
  { id: "bircher", category: "makeAhead", items: [g("32140", 40), g("19593", 100), g("13039", 100), g("15004", 10), g("13046", 15)] },
  { id: "veganOats", category: "makeAhead", items: [g("32140", 40), g("18900", 150), g("13005", 100), g("15202", 10)] },
  { id: "eggsRye", category: "makeAhead", items: [g("22010", 100), g("7125", 50), g("20276", 120)] },
  // Savoury
  { id: "wholemealToast", category: "savoury", items: [g("7110", 60), g("22010", 50), g("20276", 120), g("17270", 5)] },
  { id: "avocadoToast", category: "savoury", items: [g("7125", 60), g("13004", 75), g("20276", 120)] },
  { id: "hummusToast", category: "savoury", items: [g("7002", 60), g("25621", 50), g("20019", 80), g("15064", 10)] },
  { id: "hamCheeseToast", category: "savoury", items: [g("7110", 60), g("28900", 40), g("12115", 20), g("20276", 120)] },
  { id: "eggSpinach", category: "savoury", items: [g("22010", 100), g("20059", 30), g("7002", 50), g("17270", 5)] },
  { id: "radishRye", category: "savoury", items: [g("7125", 60), g("19501", 80), g("20045", 50), g("20041", 60)] },
  { id: "eggSoldiers", category: "savoury", items: [g("22010", 50), g("7110", 40), g("16400", 5), g("13034", 150)] },
  // Bowls and smoothies
  { id: "porridgePrunes", category: "bowls", items: [g("32140", 40), g("19033", 200), g("13042", 30), g("15005", 15)] },
  { id: "branBowl", category: "bowls", items: [g("19593", 150), g("9621", 10), g("32140", 20), g("13015", 100)] },
  { id: "smoothie", category: "bowls", items: [g("13005", 120), g("20059", 30), g("19593", 125), g("32140", 20)] },
  { id: "veganSmoothie", category: "bowls", items: [g("18900", 200), g("13005", 120), g("32140", 20), g("15034", 10), g("13028", 80)] },
  { id: "cocoaOats", category: "bowls", items: [g("32140", 40), g("19033", 150), g("18100", 5), g("13005", 100), g("15004", 10)] },
  // To take with you
  { id: "express", category: "onTheGo", items: [g("15000", 30), g("13039", 150)] },
  { id: "bananaAlmonds", category: "onTheGo", items: [g("13005", 120), g("15000", 20), g("13001", 30)] },
  // For comparison
  { id: "croissant", category: "comparison", items: [g("7603", 60), g("2070", 150)] },
  { id: "cornflakes", category: "comparison", items: [g("32014", 30), g("19033", 150)] },
];

/** Number of healthy ideas (comparisons excluded), shown in titles. */
export const HEALTHY_IDEA_COUNT = IDEAS.filter((i) => i.category !== "comparison").length;

/** Thresholds of the filters, per breakfast: plain facts, not claims. */
export const FILTERS = { protein: 20, fibre: 8, kcal: 300 } as const;

const foodsByCode = new Map(BREAKFAST_FOODS.map((f) => [f.code, f]));

export function breakfastFood(code: string): BreakfastFoodData {
  const f = foodsByCode.get(code);
  if (!f) throw new Error(`Unknown breakfast food ${code}`);
  return f;
}

/** Ideas with their totals and diets, in page order (by category, then as listed). */
export const IDEA_TOTALS = IDEAS.map((idea) => ({
  ...idea,
  ...breakfastTotals(idea.items, BREAKFAST_FOODS),
  diets: dietsOf(idea.items),
}));

export { DAILY_REFERENCES };

/** Ciqual and the daily fibre references (EFSA, SACN), as on the fibre table, plus the EU labelling rule for protein. */
export const BREAKFAST_SOURCES = [
  ...FIBRE_SOURCES.filter((s) => !s.url.includes("eur-lex")),
  {
    publisher: "European Union",
    title: "Regulation (EU) No 1169/2011 on the provision of food information to consumers, annex I (protein = nitrogen × 6.25)",
    url: "https://eur-lex.europa.eu/eli/reg/2011/1169/oj",
  },
];
