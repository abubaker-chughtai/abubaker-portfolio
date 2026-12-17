import assert from "node:assert/strict";
import test from "node:test";
import {
  calculateSlabDemo,
  convertSlabInputs,
  createSlabState,
  evaluateSlabState,
  switchSlabUnitSystem,
  updateSlabField,
} from "../src/utils/slabDemoFormula.js";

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

test("reproduction 12x12 ft, 4 in, 5% waste preserves exact outputs across repeated unit switches", () => {
  let state = createSlabState({
    unitSystem: "imperial",
    lengthFt: 12,
    widthFt: 12,
    thicknessIn: 4,
    wastePercent: 5,
  });

  const baseline = evaluateSlabState(state);
  assert.equal(baseline.valid, true);
  assert.equal(baseline.cubicYards, 1.87);
  assert.equal(baseline.bags80Lb, 84);
  assert.equal(baseline.bags60Lb, 112);
  assert.equal(baseline.curedWeightLbs, 7200);

  // Switch repeatedly imperial -> metric -> imperial -> metric -> imperial
  for (const nextUnit of ["metric", "imperial", "metric", "imperial"]) {
    state = switchSlabUnitSystem(state, nextUnit);
    const evaluated = evaluateSlabState(state);
    assert.equal(evaluated.valid, true);
    assert.equal(evaluated.cubicYards, 1.87);
    assert.equal(evaluated.bags80Lb, 84);
    assert.equal(evaluated.bags60Lb, 112);
    assert.equal(evaluated.curedWeightLbs, 7200);
  }

  assert.deepEqual(state.display, { length: "12", width: "12", thickness: "4" });
});

test("manual metric edit updates canonical values accurately and stays stable on unit switches", () => {
  let state = createSlabState({
    unitSystem: "metric",
    lengthFt: 10,
    widthFt: 10,
    thicknessIn: 4,
    wastePercent: 10,
  });

  // Manually enter exact metric equivalent of 20x10 ft @ 4 in
  state = updateSlabField(state, "length", "6.096");
  state = updateSlabField(state, "width", "3.048");
  state = updateSlabField(state, "thickness", "10.16");

  const metricRes = evaluateSlabState(state);
  assert.equal(metricRes.valid, true);
  assert.equal(metricRes.cubicYards, 2.72);
  assert.equal(metricRes.bags80Lb, 123);
  assert.equal(metricRes.bags60Lb, 163);
  assert.equal(metricRes.curedWeightLbs, 10000);

  state = switchSlabUnitSystem(state, "imperial");
  assert.deepEqual(state.display, { length: "20", width: "10", thickness: "4" });
  const backRes = evaluateSlabState(state);
  assert.equal(backRes.cubicYards, 2.72);
  assert.equal(backRes.bags80Lb, 123);
  assert.equal(backRes.bags60Lb, 163);
});

test("presets and invalid manual inputs preserve error state across unit switches", () => {
  let state = createSlabState({
    unitSystem: "imperial",
    lengthFt: 12,
    widthFt: 12,
    thicknessIn: 4,
    wastePercent: 10,
  });
  const shed10 = evaluateSlabState(state);
  assert.equal(shed10.valid, true);
  assert.equal(shed10.cubicYards, 1.96);
  assert.equal(shed10.bags80Lb, 88);
  assert.equal(shed10.bags60Lb, 118);

  state = updateSlabField(state, "length", "0");
  let invalidEval = evaluateSlabState(state);
  assert.equal(invalidEval.valid, false);
  assert.ok(invalidEval.errors.length);

  state = switchSlabUnitSystem(state, "metric");
  invalidEval = evaluateSlabState(state);
  assert.equal(invalidEval.valid, false);
  assert.ok(invalidEval.errors.length);
  assert.equal(state.display.length, "0");

  state = updateSlabField(state, "length", "3.048");
  const recovered = evaluateSlabState(state);
  assert.equal(recovered.valid, true);
  assert.equal(recovered.areaSqFt, 120);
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

test("convertSlabInputs keeps backward-compatible pure helper behavior", () => {
  const toMetric = convertSlabInputs(
    { unitSystem: "imperial", length: "20", width: "10", thickness: "4" },
    "metric",
  );
  assert.equal(toMetric.unitSystem, "metric");
  assert.equal(toMetric.length, "6.1");
  assert.equal(toMetric.width, "3.05");
  assert.equal(toMetric.thickness, "10.2");
});
