import { toGrams } from "./units.js";

export function total(notes) {
  let sum = 0;
  for (const { amount, unit } of notes) {
    sum += toGrams(amount, unit);
  }
  return sum;
}
