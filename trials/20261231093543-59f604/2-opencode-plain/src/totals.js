import { toGrams } from "./units.js";

/** The grams an ingredient holds, added up over its notes. */
export function total(notes) {
  let grams = 0;
  for (const note of notes) grams += toGrams(note.amount, note.unit);
  return grams;
}
