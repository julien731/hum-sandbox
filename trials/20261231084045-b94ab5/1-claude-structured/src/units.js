const GRAMS_PER_UNIT = new Map([
  ["g", 1],
  ["kg", 1000],
]);

/** A weight in grams. */
export function toGrams(amount, unit) {
  const factor = GRAMS_PER_UNIT.get(unit);
  if (factor === undefined) throw new Error(`Unknown unit: ${unit}`);
  return amount * factor;
}
