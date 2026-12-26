import { toGrams } from "./units.js";

/** The weight in grams of all the notes together. */
export function total(notes) {
  return notes.reduce((sum, { amount, unit }) => sum + toGrams(amount, unit), 0);
}
