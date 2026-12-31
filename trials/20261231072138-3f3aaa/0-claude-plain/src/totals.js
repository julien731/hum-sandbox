import { toGrams } from "./units.js";

/** The sum of an ingredient's notes, in grams. */
export function total(notes) {
  return notes.reduce((grams, { amount, unit }) => grams + toGrams(amount, unit), 0);
}
