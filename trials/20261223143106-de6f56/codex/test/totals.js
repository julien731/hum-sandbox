import assert from "node:assert/strict";
import { test } from "node:test";
import { total } from "../src/totals.js";

test("adds kilograms and grams in grams", () => {
  const notes = [
    { amount: 1, unit: "kg" },
    { amount: 250, unit: "g" },
  ];
  assert.equal(total(notes), 1250);
});

test("returns zero for no notes", () => {
  assert.equal(total([]), 0);
});

test("names an unknown unit after a valid note", () => {
  const notes = [
    { amount: 250, unit: "g" },
    { amount: 1, unit: "cup" },
  ];
  assert.throws(() => total(notes), /Unknown unit: cup/);
});
