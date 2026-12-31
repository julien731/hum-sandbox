import { toGrams } from "./units.js";

/** The grams of one ingredient that its notes hold. */
export function total(notes) {
  return notes.reduce((grams, note) => grams + toGrams(note.amount, note.unit), 0);
}
