import assert from "node:assert/strict";
import { test } from "node:test";
import { total } from "../src/totals.js";

test("adds notes of one ingredient up in grams", () => {
  assert.equal(
    total([
      { amount: 1, unit: "kg" },
      { amount: 250, unit: "g" },
    ]),
    1250,
  );
});
