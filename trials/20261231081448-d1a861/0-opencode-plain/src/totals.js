import { toGrams } from "./units.js";

/** The sum of the notes' weights, in grams. */
export function total(notes) {
  return notes.reduce((sum, note) => sum + toGrams(note.amount, note.unit), 0);
}
