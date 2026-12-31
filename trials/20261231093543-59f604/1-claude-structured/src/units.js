const GRAMS_PER_UNIT = { g: 1, kg: 1000 };

/** A weight in grams. */
export function toGrams(amount, unit) {
  if (!Object.hasOwn(GRAMS_PER_UNIT, unit)) throw new Error(`Unknown unit: ${unit}`);
  return amount * GRAMS_PER_UNIT[unit];
}
