import { test } from "node:test";
import assert from "node:assert/strict";
import { simulate, type SimInputs } from "../../src/lib/calculations/forecast";

const base: SimInputs = { opps: 6000, is_: 30, ctr: 4, cpc: 1.5, cvr: 3, qr: 30, sale: 2, avg: 400000, months: 3, budget: 0, consult: 100, creative: 50, other: 25 };

test("formula chain matches the documented definitions", () => {
  const o = simulate(base);
  assert.equal(o.impressions, 5400);
  assert.ok(Math.abs(o.potentialClicks - 216) < 1e-9);
  assert.ok(Math.abs(o.spend - 324) < 1e-9);
  assert.ok(Math.abs(o.leads - 6.48) < 1e-9);
  assert.ok(Math.abs(o.qualified - 1.944) < 1e-9);
  assert.ok(Math.abs(o.sales - 0.03888) < 1e-9);
  assert.ok(Math.abs(o.gross - 15552) < 1e-6);
  assert.ok(Math.abs(o.programCost - (324 + 175)) < 1e-9);
  assert.equal(o.budgetLimited, false);
});

test("media budget caps clicks", () => {
  const o = simulate({ ...base, budget: 150 });
  assert.equal(o.budgetLimited, true);
  assert.ok(Math.abs(o.clicks - 100) < 1e-9);
  assert.ok(Math.abs(o.spend - 150) < 1e-9);
});

test("no division by zero", () => {
  const o = simulate({ ...base, cvr: 0, cpc: 0 });
  assert.equal(o.cpl, null);
  assert.equal(o.cpql, null);
  assert.equal(o.spend, 0);
  const z = simulate({ ...base, opps: 0 });
  assert.equal(z.impressions, 0);
  assert.equal(z.cpl, null);
});

test("invalid / negative inputs are treated as zero", () => {
  const o = simulate({ ...base, opps: -5, ctr: Number.NaN });
  assert.equal(o.clicks, 0);
});
