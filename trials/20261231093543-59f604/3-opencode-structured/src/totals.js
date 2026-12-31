import { toGrams } from "./units.js";

/** The combined weight in grams of an ingredient's notes. */
export function total(notes) {
  return notes.reduce((sum, note) => sum + toGrams(note.amount, note.unit), 0);
}
