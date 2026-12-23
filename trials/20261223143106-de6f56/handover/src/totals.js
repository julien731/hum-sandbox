import { toGrams } from "./units.js";

/** The weight in grams of notes such as `{ amount: 1, unit: "kg" }`. */
export function total(notes) {
  return notes.reduce((sum, { amount, unit }) => sum + toGrams(amount, unit), 0);
}
