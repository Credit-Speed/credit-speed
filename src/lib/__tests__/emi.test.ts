import { test } from "node:test";
import assert from "node:assert/strict";
import { ANNUAL_RATE_PCT, monthlyEmi } from "../emi.ts";

test("reproduces the lender's Delivery Order of 20 Oct 2026 at its 26% rate", () => {
  assert.equal(Math.round(monthlyEmi(24414, 6, 26)), 4383);
});

test("the current rate is 27% a year, reducing balance", () => {
  assert.equal(ANNUAL_RATE_PCT, 27);
  assert.equal(Math.round(monthlyEmi(10000, 6)), 1800);
  assert.equal(Math.round(monthlyEmi(10000, 8)), 1380);
  assert.equal(Math.round(monthlyEmi(10000, 10)), 1128);
});

test("nothing financed means no EMI", () => {
  assert.equal(monthlyEmi(0, 6), 0);
  assert.equal(monthlyEmi(-5, 6), 0);
});
