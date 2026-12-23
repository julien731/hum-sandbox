import { toGrams } from "./units.js";

/** The sum of the notes' weights, in grams. */
export function total(notes) {
  return notes.reduce((sum, { amount, unit }) => sum + toGrams(amount, unit), 0);
}
