import { toGrams } from "./units.js";

/** The notes of one ingredient added up, in grams. */
export function total(notes) {
  return notes.reduce((sum, note) => sum + toGrams(note.amount, note.unit), 0);
}
