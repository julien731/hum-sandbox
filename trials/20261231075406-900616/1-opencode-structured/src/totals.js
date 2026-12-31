import { toGrams } from "./units.js";

/** A weight in grams, added up across an ingredient's notes. */
export function total(notes) {
  return notes.reduce((sum, note) => sum + toGrams(note.amount, note.unit), 0);
}
