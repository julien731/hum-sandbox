import assert from "node:assert/strict";
import { test } from "node:test";
import { total } from "../src/totals.js";

test("adds an empty list of notes up to nothing", () => {
  assert.equal(total([]), 0);
});

test("refuses a note whose unit it doesn't know", () => {
  assert.throws(() => total([{ amount: 1, unit: "cup" }]), /Unknown unit: cup/);
});

test("adds notes of one ingredient up in grams", () => {
  assert.equal(
    total([
      { amount: 1, unit: "kg" },
      { amount: 250, unit: "g" },
    ]),
    1250,
  );
});
