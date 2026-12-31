import assert from "node:assert/strict";
import { test } from "node:test";
import { total } from "../src/totals.js";

test("adds notes up in grams", () => {
  assert.equal(
    total([{ amount: 1, unit: "kg" }, { amount: 250, unit: "g" }]),
    1250,
  );
});

test("totals no notes as nothing", () => {
  assert.equal(total([]), 0);
});

test("refuses a note in a unit it doesn't know", () => {
  assert.throws(
    () => total([{ amount: 1, unit: "cup" }]),
    /Unknown unit: cup/,
  );
});
