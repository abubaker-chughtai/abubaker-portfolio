/**
 * Adapted pure formula helper for the BuildCalcs Concrete Slab portfolio demonstration.
 * Verified against D:\Projects\Tool Website\src\lib\formulas\concrete-slab.ts
 * (ACI 318 cured density ~150 lb/cu ft; Quikrete #1101 bag yields).
 */

const CUBIC_FEET_PER_CUBIC_YARD = 27;
const SQ_METERS_PER_SQ_FOOT = 0.09290304;
const CU_METERS_PER_CU_FOOT = 0.0283168466;
const METERS_PER_FOOT = 0.3048;
const FEET_PER_METER = 1 / METERS_PER_FOOT;
const CM_PER_INCH = 2.54;
const INCHES_PER_CM = 1 / CM_PER_INCH;
const BAG_YIELD_80_LB_CU_FT = 0.6;
const BAG_YIELD_60_LB_CU_FT = 0.45;
const BAG_YIELD_40_LB_CU_FT = 0.3;

const FIELD_LIMITS = {
  imperial: {
    length: { max: 500, unit: "ft", label: "length" },
    width: { max: 500, unit: "ft", label: "width" },
    thickness: { max: 48, unit: "in", label: "thickness" },
  },
  metric: {
    length: { max: 150, unit: "m", label: "length" },
    width: { max: 150, unit: "m", label: "width" },
    thickness: { max: 122, unit: "cm", label: "thickness" },
  },
};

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

export function validateSlabField(unitSystem, field, rawValue) {
  const limits = FIELD_LIMITS[unitSystem]?.[field];
  if (!limits) return "";
  const trimmed = String(rawValue ?? "").trim();
  const num = trimmed === "" ? NaN : Number(trimmed);
  if (!Number.isFinite(num) || num <= 0 || num > limits.max) {
    return `Enter a ${limits.label} between 0.1 and ${limits.max} ${limits.unit}.`;
  }
  return "";
}

export function validateSlabInputs({ unitSystem = "imperial", length, width, thickness, wastePercent }) {
  const errors = {};
  const lenErr = validateSlabField(unitSystem, "length", length);
  if (lenErr) errors.length = lenErr;
  const widErr = validateSlabField(unitSystem, "width", width);
  if (widErr) errors.width = widErr;
  const thkErr = validateSlabField(unitSystem, "thickness", thickness);
  if (thkErr) errors.thickness = thkErr;

  const wst = Number(wastePercent);
  if (!Number.isFinite(wst) || wst < 0 || wst > 25) {
    errors.wastePercent = "Waste must be between 0% and 25%.";
  }
  return errors;
}

export function formatCanonicalField(canonicalValue, unitSystem, field) {
  if (unitSystem === "metric") {
    return field === "thickness"
      ? String(roundTo(canonicalValue * CM_PER_INCH, 1))
      : String(roundTo(canonicalValue * METERS_PER_FOOT, 2));
  }
  return field === "thickness"
    ? String(roundTo(canonicalValue, 2))
    : String(roundTo(canonicalValue, 2));
}

export function formatCanonicalDisplay(canonical, unitSystem) {
  return {
    length: formatCanonicalField(canonical.lengthFt, unitSystem, "length"),
    width: formatCanonicalField(canonical.widthFt, unitSystem, "width"),
    thickness: formatCanonicalField(canonical.thicknessIn, unitSystem, "thickness"),
  };
}

/**
 * Pure concrete slab calculator operating directly on canonical imperial dimensions
 * (lengthFt, widthFt, thicknessIn) so display rounding never feeds back into outputs.
 */
export function calculateSlabFromCanonical({ lengthFt, widthFt, thicknessIn, wastePercent = 10 }) {
  const lenFt = Number(lengthFt);
  const widFt = Number(widthFt);
  const thkIn = Number(thicknessIn);
  const wstNum = Number(wastePercent);

  const areaSqFtRaw = lenFt * widFt;
  const areaSqMRaw = areaSqFtRaw * SQ_METERS_PER_SQ_FOOT;
  const netVolumeCuFtRaw = areaSqFtRaw * (thkIn / 12);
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

export function createSlabState({
  unitSystem = "imperial",
  lengthFt = 20,
  widthFt = 10,
  thicknessIn = 4,
  wastePercent = 10,
} = {}) {
  const canonical = { lengthFt, widthFt, thicknessIn };
  return {
    unitSystem,
    canonical,
    display: formatCanonicalDisplay(canonical, unitSystem),
    errors: {},
    wastePercent,
  };
}

/**
 * Switches displayed units while keeping canonical dimensions untouched.
 * Invalid user-edited fields retain their raw text and error state rather than resetting silently.
 */
export function switchSlabUnitSystem(state, nextUnitSystem) {
  if (state.unitSystem === nextUnitSystem) return state;

  const display = {
    length: state.errors.length
      ? state.display.length
      : formatCanonicalField(state.canonical.lengthFt, nextUnitSystem, "length"),
    width: state.errors.width
      ? state.display.width
      : formatCanonicalField(state.canonical.widthFt, nextUnitSystem, "width"),
    thickness: state.errors.thickness
      ? state.display.thickness
      : formatCanonicalField(state.canonical.thicknessIn, nextUnitSystem, "thickness"),
  };

  const errors = { ...state.errors };
  for (const field of ["length", "width", "thickness"]) {
    if (errors[field]) {
      errors[field] = validateSlabField(nextUnitSystem, field, display[field]) || errors[field];
    }
  }

  return {
    ...state,
    unitSystem: nextUnitSystem,
    display,
    errors,
  };
}

export function updateSlabField(state, field, rawValue) {
  const nextDisplay = { ...state.display, [field]: rawValue };
  const err = validateSlabField(state.unitSystem, field, rawValue);
  const nextErrors = { ...state.errors };

  if (err) {
    nextErrors[field] = err;
    return {
      ...state,
      display: nextDisplay,
      errors: nextErrors,
    };
  }

  delete nextErrors[field];
  const numericVal = Number(rawValue);
  const nextCanonical = { ...state.canonical };

  if (field === "length") {
    nextCanonical.lengthFt =
      state.unitSystem === "metric" ? numericVal * FEET_PER_METER : numericVal;
  } else if (field === "width") {
    nextCanonical.widthFt =
      state.unitSystem === "metric" ? numericVal * FEET_PER_METER : numericVal;
  } else if (field === "thickness") {
    nextCanonical.thicknessIn =
      state.unitSystem === "metric" ? numericVal * INCHES_PER_CM : numericVal;
  }

  return {
    ...state,
    canonical: nextCanonical,
    display: nextDisplay,
    errors: nextErrors,
  };
}

export function evaluateSlabState(state) {
  const errors = { ...state.errors };
  const wst = Number(state.wastePercent);
  if (!Number.isFinite(wst) || wst < 0 || wst > 25) {
    errors.wastePercent = "Waste must be between 0% and 25%.";
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    errors: {},
    unitSystem: state.unitSystem,
    ...calculateSlabFromCanonical({
      ...state.canonical,
      wastePercent: wst,
    }),
  };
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

  const lengthFt = unitSystem === "metric" ? lenNum * FEET_PER_METER : lenNum;
  const widthFt = unitSystem === "metric" ? widNum * FEET_PER_METER : widNum;
  const thicknessIn = unitSystem === "metric" ? thkNum * INCHES_PER_CM : thkNum;

  return {
    valid: true,
    errors: {},
    unitSystem,
    ...calculateSlabFromCanonical({ lengthFt, widthFt, thicknessIn, wastePercent }),
  };
}

export function convertSlabInputs(values, toUnitSystem) {
  if (values.unitSystem === toUnitSystem) return values;

  const len = Number(values.length);
  const wid = Number(values.width);
  const thk = Number(values.thickness);

  if (toUnitSystem === "metric") {
    return {
      ...values,
      unitSystem: "metric",
      length: Number.isFinite(len) && len > 0 ? String(roundTo(len * METERS_PER_FOOT, 2)) : values.length,
      width: Number.isFinite(wid) && wid > 0 ? String(roundTo(wid * METERS_PER_FOOT, 2)) : values.width,
      thickness:
        Number.isFinite(thk) && thk > 0 ? String(roundTo(thk * CM_PER_INCH, 1)) : values.thickness,
    };
  }

  return {
    ...values,
    unitSystem: "imperial",
    length: Number.isFinite(len) && len > 0 ? String(roundTo(len * FEET_PER_METER, 2)) : values.length,
    width: Number.isFinite(wid) && wid > 0 ? String(roundTo(wid * FEET_PER_METER, 2)) : values.width,
    thickness: Number.isFinite(thk) && thk > 0 ? String(roundTo(thk * INCHES_PER_CM, 1)) : values.thickness,
  };
}
