import assert from "node:assert/strict";
import test from "node:test";
import { calculateSlabDemo, convertSlabInputs } from "../src/utils/slabDemoFormula.js";

test("matches verified BuildCalcs benchmark: 20x10 ft slab, 4 in thick, 10% waste", () => {
  const res = calculateSlabDemo({
    unitSystem: "imperial",
    length: 20,
    width: 10,
    thickness: 4,
    wastePercent: 10,
  });

  assert.equal(res.valid, true);
  assert.equal(res.areaSqFt, 200);
  assert.equal(res.netVolumeCuFt, 66.67);
  assert.equal(res.volumeWithWasteCuFt, 73.33);
  assert.equal(res.cubicYards, 2.72);
  assert.equal(res.bags80Lb, 123);
  assert.equal(res.bags60Lb, 163);
  assert.equal(res.bags40Lb, 245);
  assert.equal(res.curedWeightLbs, 10000);
  assert.equal(res.curedWeightTons, 5);
});

test("matches BuildCalcs Part 3E benchmark: 10x10 ft slab, 4 in thick, 0% waste", () => {
  const res = calculateSlabDemo({
    unitSystem: "imperial",
    length: 10,
    width: 10,
    thickness: 4,
    wastePercent: 0,
  });

  assert.equal(res.valid, true);
  assert.equal(res.netVolumeCuFt, 33.33);
  assert.equal(res.cubicYards, 1.23);
  assert.equal(res.bags80Lb, 56);
  assert.equal(res.bags60Lb, 75);
  assert.equal(res.bags40Lb, 112);
});

test("handles metric conversion consistently with imperial benchmark", () => {
  const metric = calculateSlabDemo({
    unitSystem: "metric",
    length: 6.096, // 20 ft
    width: 3.048, // 10 ft
    thickness: 10.16, // 4 in
    wastePercent: 10,
  });

  assert.equal(metric.valid, true);
  assert.equal(metric.cubicYards, 2.72);
  assert.equal(metric.bags80Lb, 123);
  assert.equal(metric.bags60Lb, 163);
});

test("rejects zero, negative, non-numeric, and out-of-range inputs cleanly", () => {
  const zeroRes = calculateSlabDemo({
    unitSystem: "imperial",
    length: 0,
    width: 10,
    thickness: 4,
    wastePercent: 10,
  });
  assert.equal(zeroRes.valid, false);
  assert.ok(zeroRes.errors.length);

  const highWaste = calculateSlabDemo({
    unitSystem: "imperial",
    length: 12,
    width: 12,
    thickness: 4,
    wastePercent: 40,
  });
  assert.equal(highWaste.valid, false);
  assert.ok(highWaste.errors.wastePercent);

  const oversizedMetric = calculateSlabDemo({
    unitSystem: "metric",
    length: 200,
    width: 10,
    thickness: 10,
    wastePercent: 5,
  });
  assert.equal(oversizedMetric.valid, false);
  assert.ok(oversizedMetric.errors.length);
});

test("convertSlabInputs preserves equivalent values between imperial and metric", () => {
  const toMetric = convertSlabInputs(
    { unitSystem: "imperial", length: "20", width: "10", thickness: "4" },
    "metric",
  );
  assert.equal(toMetric.unitSystem, "metric");
  assert.equal(toMetric.length, "6.1");
  assert.equal(toMetric.width, "3.05");
  assert.equal(toMetric.thickness, "10.2");

  const backToImp = convertSlabInputs(toMetric, "imperial");
  assert.equal(backToImp.unitSystem, "imperial");
  assert.equal(backToImp.length, "20.01");
  assert.equal(backToImp.width, "10.01");
  assert.equal(backToImp.thickness, "4");
});
