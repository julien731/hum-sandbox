import { toGrams } from "./units.js";

/** The total of an ingredient's notes, in grams. */
export function total(notes) {
  return notes.reduce((sum, { amount, unit }) => sum + toGrams(amount, unit), 0);
}
