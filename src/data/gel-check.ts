/*
 * Homemade aloe gel checker (backlog EAM-10), shown inside the "using the gel
 * from your own aloe vera plant" article in every locale (front matter
 * `tool: gelCheck`).
 *
 * It turns the article's steps and precautions into questions and reports,
 * for each answer, a good sign, a point to fix first, or a reason not to use
 * the gel. Every rule restates the article and its sources (NCCIH, ASPCA,
 * IARC as cited there); none promises an effect on the skin. It also times
 * the latex drain the article describes (about ten minutes). Free of data
 * imports: the browser script uses it directly.
 */

/** The article's drain time for the latex, in minutes. */
export const DRAIN_MINUTES = 10;

export const QUESTIONS = {
  /** Skin only: the article says never to drink homemade gel. */
  use: ["skin", "mouth"],
  /** Intact or mildly sun-reddened skin; blisters, oozing, wounds or a large burn need a doctor. */
  skin: ["intact", "afterSun", "broken"],
  /** Latex drained about ten minutes, then leaf and gel rinsed until no yellow is left. */
  drained: ["yes", "no"],
  /** Gel from a plant sprayed with pesticides must not be used. */
  treated: ["no", "unsure", "yes"],
  /** Patch test: a little on the inside of the elbow, then 24 hours. */
  patch: ["clear", "notYet", "reaction"],
  /** Kept in the fridge in a small clean closed jar, used within a few days. */
  kept: ["fresh", "fridge", "longer"],
  /** Change of colour, smell or appearance. */
  changed: ["no", "yes"],
  /** Pregnancy or breastfeeding: never by mouth; on the skin, ask if in doubt. */
  pregnant: ["no", "yes"],
} as const;

export type Question = keyof typeof QUESTIONS;
export type Answers = { [Q in Question]: (typeof QUESTIONS)[Q][number] };

/** good: fine; fix: do this first; stop: do not use this gel. */
export type Level = "good" | "fix" | "stop";

export interface Finding {
  question: Question;
  answer: string;
  level: Level;
}

const LEVELS: { [Q in Question]: Record<Answers[Q], Level> } = {
  use: { skin: "good", mouth: "stop" },
  skin: { intact: "good", afterSun: "good", broken: "stop" },
  drained: { yes: "good", no: "fix" },
  treated: { no: "good", unsure: "fix", yes: "stop" },
  patch: { clear: "good", notYet: "fix", reaction: "stop" },
  kept: { fresh: "good", fridge: "good", longer: "stop" },
  changed: { no: "good", yes: "stop" },
  pregnant: { no: "good", yes: "fix" },
};

/** One finding per answered question, in question order. */
export function checkGel(answers: Partial<Answers>): Finding[] {
  return (Object.keys(QUESTIONS) as Question[]).flatMap((q) => {
    const a = answers[q];
    return a === undefined ? [] : [{ question: q, answer: a, level: (LEVELS[q] as Record<string, Level>)[a] }];
  });
}

/** The most serious level among the findings. */
export function verdict(findings: Finding[]): Level {
  if (findings.some((f) => f.level === "stop")) return "stop";
  if (findings.some((f) => f.level === "fix")) return "fix";
  return "good";
}
