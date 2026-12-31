import { toGrams } from "./units.js";

/** The combined weight, in grams, of ingredient notes like { amount: 1, unit: "kg" }. */
export function total(notes) {
  return notes.reduce((sum, note) => sum + toGrams(note.amount, note.unit), 0);
}
