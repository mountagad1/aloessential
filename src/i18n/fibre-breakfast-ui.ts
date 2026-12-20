/*
 * Text of the high-fibre breakfast section (src/components/FibreBreakfast.astro),
 * shown inside the "high-fibre breakfast" article. The article exists in
 * French (source) and English; other locales get no text until the article
 * is translated. Placeholders: {n}, {min}, {efsa}, {count}.
 */
import type { Locale } from "./locales";

export interface FibreBreakfastUi {
  /** Slug of the localized balanced-breakfast article (it holds the 25 ideas and the builder). */
  hubArticle: string;
  ideas: {
    title: string;
    intro: string;
    idea: string;
    contents: string;
    fibre: string;
    share: string;
    protein: string;
    kcal: string;
    caption: string;
    more: string;
  };
  boosters: {
    title: string;
    intro: string;
    food: string;
    portion: string;
    perPortion: string;
    caption: string;
  };
  method: { title: string; text: string[] };
}

const fr: FibreBreakfastUi = {
  hubArticle: "petit-dejeuner-equilibre",
  ideas: {
    title: "{n} petits-déjeuners à {min} g de fibres ou plus",
    intro:
      "Parmi nos idées de petit-déjeuner pesées et calculées, voici celles qui apportent au moins {min} g de fibres, de la plus riche à la moins riche.",
    idea: "Petit-déjeuner",
    contents: "Contenu",
    fibre: "Fibres",
    share: "Part du repère quotidien ({efsa} g)",
    protein: "Protéines",
    kcal: "Énergie",
    caption: "Fibres, protéines et énergie d'après la table Ciqual 2025 de l'Anses. Quantités : nos estimations d'une portion courante.",
    more: "Voir les {count} idées et l'outil pour composer la vôtre",
  },
  boosters: {
    title: "Les aliments qui ajoutent le plus de fibres au petit-déjeuner",
    intro: "Pour une portion habituelle au petit-déjeuner, du plus riche au moins riche. Un ou deux suffisent souvent à faire la différence.",
    food: "Aliment",
    portion: "Portion",
    perPortion: "Fibres par portion",
    caption: "D'après la table Ciqual 2025 de l'Anses. Portion habituelle : estimation de notre équipe.",
  },
  method: {
    title: "Comment nous avons calculé",
    text: [
      "Fibres, protéines et énergie viennent de la table Ciqual 2025 de l'Anses, pour 100 g, ramenées à la quantité indiquée (poids des aliments tels qu'achetés).",
      "Le seuil de {min} g est notre repère pour cette liste, pas une recommandation officielle : il n'existe pas de repère officiel propre au petit-déjeuner. Le repère de l'EFSA pour la journée entière est de {efsa} g chez l'adulte.",
    ],
  },
};

const en: FibreBreakfastUi = {
  hubArticle: "healthy-breakfast-ideas",
  ideas: {
    title: "{n} breakfasts with {min} g of fibre or more",
    intro:
      "From our weighed and measured breakfast ideas, these are the ones that provide at least {min} g of fibre, richest first.",
    idea: "Breakfast",
    contents: "What's in it",
    fibre: "Fibre",
    share: "Share of the daily reference ({efsa} g)",
    protein: "Protein",
    kcal: "Energy",
    caption: "Fibre, protein and energy from the Anses Ciqual 2025 table. Amounts: our estimate of a usual serving.",
    more: "See all {count} healthy breakfast ideas and the builder to make your own",
  },
  boosters: {
    title: "The foods that add the most fibre to breakfast",
    intro: "For a usual breakfast serving, richest first. One or two of them are often enough to make the difference.",
    food: "Food",
    portion: "Serving",
    perPortion: "Fibre per serving",
    caption: "From the Anses Ciqual 2025 table. Usual serving: our team's estimate.",
  },
  method: {
    title: "How we worked it out",
    text: [
      "Fibre, protein and energy come from the Anses Ciqual 2025 table, per 100 g, scaled to the amount shown (weights of foods as bought).",
      "The {min} g threshold is our benchmark for this list, not an official recommendation: there is no official reference for breakfast alone. EFSA's reference for the whole day is {efsa} g for adults.",
    ],
  },
};

export const FIBRE_BREAKFAST_UI: Partial<Record<Locale, FibreBreakfastUi>> = { fr, en };

/** Ids of the section's h2 headings, also listed in the article's table of contents. */
export const FIBRE_BREAKFAST_HEADINGS = {
  ideas: "high-fibre-breakfasts",
  boosters: "fibre-boosters",
  method: "fibre-breakfast-method",
} as const;
