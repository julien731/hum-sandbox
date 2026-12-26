import { toGrams } from "./units.js";

/** The sum in grams of notes. An unreadable note throws (T4A33020/BR-2). */
export function total(notes) {
  return notes.reduce((sum, { amount, unit }) => sum + toGrams(amount, unit), 0);
}
