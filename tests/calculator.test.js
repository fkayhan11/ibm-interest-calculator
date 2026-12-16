import test from "node:test";
import assert from "node:assert/strict";
import {
  validateInputs,
  calculateSimpleInterest,
  calculateCompoundInterest,
  formatCurrency,
} from "../src/js/calculator.js";

test("validateInputs accepts valid positive inputs", () => {
  assert.deepEqual(
    validateInputs({ principal: 1000, rate: 5.5, years: 3 }),
    { valid: true },
  );
});

test("validateInputs rejects non-positive principal", () => {
  const res = validateInputs({ principal: 0, rate: 5, years: 2 });
  assert.equal(res.valid, false);
  assert.equal(res.field, "principal");
});

test("validateInputs rejects non-integer or out-of-range years", () => {
  const res = validateInputs({ principal: 1000, rate: 5, years: 2.5 });
  assert.equal(res.valid, false);
  assert.equal(res.field, "years");
});

test("calculateSimpleInterest computes expected totals and schedule", () => {
  const res = calculateSimpleInterest({
    principal: 1000,
    rate: 10,
    years: 3,
    baseYear: 2026,
  });

  assert.equal(res.interest, 300);
  assert.equal(res.totalAmount, 1300);
  assert.equal(res.maturityYear, 2029);
  assert.equal(res.schedule.length, 3);
  assert.equal(res.schedule[0].calendarYear, 2027);
  assert.equal(res.schedule[2].endingBalance, 1300);
});

test("calculateCompoundInterest computes annual compounding accurately", () => {
  const res = calculateCompoundInterest({
    principal: 1000,
    rate: 10,
    years: 2,
    baseYear: 2026,
  });

  assert.ok(Math.abs(res.interest - 210) < 1e-9);
  assert.ok(Math.abs(res.totalAmount - 1210) < 1e-9);
  assert.equal(res.schedule.length, 2);
});

test("formatCurrency formats USD and falls back safely", () => {
  assert.equal(formatCurrency(1234.5, "USD"), "$1,234.50");
  assert.equal(formatCurrency(100, "UNKNOWN"), "$100.00");
});
