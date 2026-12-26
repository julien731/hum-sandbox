import { toGrams } from "./units.js";

/** The sum in grams of notes shaped `{ amount, unit }`. */
export function total(notes) {
  return notes.reduce((sum, { amount, unit }) => sum + toGrams(amount, unit), 0);
}
