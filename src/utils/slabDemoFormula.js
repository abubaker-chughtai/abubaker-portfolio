/**
 * Adapted pure formula helper for the BuildCalcs Concrete Slab portfolio demonstration.
 * Verified against D:\Projects\Tool Website\src\lib\formulas\concrete-slab.ts
 * (ACI 318 cured density ~150 lb/cu ft; Quikrete #1101 bag yields).
 */

const CUBIC_FEET_PER_CUBIC_YARD = 27;
const SQ_METERS_PER_SQ_FOOT = 0.09290304;
const CU_METERS_PER_CU_FOOT = 0.0283168466;
const FEET_PER_METER = 1 / 0.3048;
const INCHES_PER_CM = 1 / 2.54;
const BAG_YIELD_80_LB_CU_FT = 0.6;
const BAG_YIELD_60_LB_CU_FT = 0.45;
const BAG_YIELD_40_LB_CU_FT = 0.3;

export function cleanNum(val, min = 0, fallback = 0) {
  const n = typeof val === "number" ? val : Number(val);
  if (!Number.isFinite(n)) return Math.max(min, fallback);
  return Math.max(min, n);
}

export function roundTo(val, decimals = 2) {
  if (!Number.isFinite(val)) return 0;
  const factor = Math.pow(10, decimals);
  return Math.round((val + Number.EPSILON) * factor) / factor;
}

export function validateSlabInputs({ unitSystem = "imperial", length, width, thickness, wastePercent }) {
  const errors = {};
  const len = Number(length);
  const wid = Number(width);
  const thk = Number(thickness);
  const wst = Number(wastePercent);

  const maxLen = unitSystem === "metric" ? 150 : 500;
  const maxThick = unitSystem === "metric" ? 122 : 48;
  const lenUnit = unitSystem === "metric" ? "m" : "ft";
  const thkUnit = unitSystem === "metric" ? "cm" : "in";

  if (!Number.isFinite(len) || len <= 0 || len > maxLen) {
    errors.length = `Enter a length between 0.1 and ${maxLen} ${lenUnit}.`;
  }
  if (!Number.isFinite(wid) || wid <= 0 || wid > maxLen) {
    errors.width = `Enter a width between 0.1 and ${maxLen} ${lenUnit}.`;
  }
  if (!Number.isFinite(thk) || thk <= 0 || thk > maxThick) {
    errors.thickness = `Enter a thickness between 0.1 and ${maxThick} ${thkUnit}.`;
  }
  if (!Number.isFinite(wst) || wst < 0 || wst > 25) {
    errors.wastePercent = "Waste must be between 0% and 25%.";
  }

  return errors;
}

export function calculateSlabDemo({
  unitSystem = "imperial",
  length,
  width,
  thickness,
  wastePercent = 10,
}) {
  const errors = validateSlabInputs({ unitSystem, length, width, thickness, wastePercent });
  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  const lenNum = Number(length);
  const widNum = Number(width);
  const thkNum = Number(thickness);
  const wstNum = Number(wastePercent);

  const lengthFt = unitSystem === "metric" ? lenNum * FEET_PER_METER : lenNum;
  const widthFt = unitSystem === "metric" ? widNum * FEET_PER_METER : widNum;
  const thicknessInches = unitSystem === "metric" ? thkNum * INCHES_PER_CM : thkNum;

  const areaSqFtRaw = lengthFt * widthFt;
  const areaSqMRaw = areaSqFtRaw * SQ_METERS_PER_SQ_FOOT;
  const netVolumeCuFtRaw = areaSqFtRaw * (thicknessInches / 12);
  const netVolumeCuMRaw = netVolumeCuFtRaw * CU_METERS_PER_CU_FOOT;
  const wasteMultiplier = 1 + wstNum / 100;
  const volumeWithWasteCuFtRaw = netVolumeCuFtRaw * wasteMultiplier;
  const cubicYardsRaw = volumeWithWasteCuFtRaw / CUBIC_FEET_PER_CUBIC_YARD;
  const cubicMetersRaw = volumeWithWasteCuFtRaw * CU_METERS_PER_CU_FOOT;

  const curedWeightLbs = Math.round(netVolumeCuFtRaw * 150);
  const curedWeightTons = roundTo(curedWeightLbs / 2000, 2);

  // Bag counts always round UP against two-decimal waste volume, matching BuildCalcs concrete-slab.ts
  const bagVolumeCuFt = roundTo(volumeWithWasteCuFtRaw, 2);
  const bags80Lb = Math.ceil(bagVolumeCuFt / BAG_YIELD_80_LB_CU_FT);
  const bags60Lb = Math.ceil(bagVolumeCuFt / BAG_YIELD_60_LB_CU_FT);
  const bags40Lb = Math.ceil(bagVolumeCuFt / BAG_YIELD_40_LB_CU_FT);

  return {
    valid: true,
    errors: {},
    unitSystem,
    areaSqFt: roundTo(areaSqFtRaw, 2),
    areaSqM: roundTo(areaSqMRaw, 2),
    netVolumeCuFt: roundTo(netVolumeCuFtRaw, 2),
    netVolumeCuM: roundTo(netVolumeCuMRaw, 2),
    volumeWithWasteCuFt: roundTo(volumeWithWasteCuFtRaw, 2),
    cubicYards: roundTo(cubicYardsRaw, 2),
    cubicMeters: roundTo(cubicMetersRaw, 2),
    bags80Lb,
    bags60Lb,
    bags40Lb,
    curedWeightLbs,
    curedWeightTons,
  };
}

export function convertSlabInputs(values, toUnitSystem) {
  const from = values.unitSystem;
  if (from === toUnitSystem) return values;

  const len = Number(values.length);
  const wid = Number(values.width);
  const thk = Number(values.thickness);

  if (toUnitSystem === "metric") {
    return {
      ...values,
      unitSystem: "metric",
      length: Number.isFinite(len) && len > 0 ? String(roundTo(len * 0.3048, 2)) : values.length,
      width: Number.isFinite(wid) && wid > 0 ? String(roundTo(wid * 0.3048, 2)) : values.width,
      thickness:
        Number.isFinite(thk) && thk > 0 ? String(roundTo(thk * 2.54, 1)) : values.thickness,
    };
  }

  return {
    ...values,
    unitSystem: "imperial",
    length:
      Number.isFinite(len) && len > 0 ? String(roundTo(len * FEET_PER_METER, 2)) : values.length,
    width:
      Number.isFinite(wid) && wid > 0 ? String(roundTo(wid * FEET_PER_METER, 2)) : values.width,
    thickness:
      Number.isFinite(thk) && thk > 0 ? String(roundTo(thk * INCHES_PER_CM, 1)) : values.thickness,
  };
}
