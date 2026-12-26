import assert from "node:assert/strict";
import { test } from "node:test";
import { total } from "../src/totals.js";

test("adds notes up in grams", () => {
  const notes = [
    { amount: 1, unit: "kg" },
    { amount: 250, unit: "g" },
  ];
  assert.equal(total(notes), 1250);
});

test("returns 0 for no notes", () => {
  assert.equal(total([]), 0);
});

test("refuses a note in a unit it doesn't know, naming it", () => {
  assert.throws(() => total([{ amount: 1, unit: "cup" }]), /Unknown unit: cup/);
});
