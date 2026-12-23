import { toGrams } from "./units.js";

export function total(notes) {
  return notes.reduce((sum, { amount, unit }) => sum + toGrams(amount, unit), 0);
}
