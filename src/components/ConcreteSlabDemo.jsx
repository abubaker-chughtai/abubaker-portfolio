import { useId, useState } from "react";
import { ArrowUpRight, Calculator } from "lucide-react";
import {
  createSlabState,
  evaluateSlabState,
  switchSlabUnitSystem,
  updateSlabField,
} from "../utils/slabDemoFormula.js";

const PRESETS = [
  { label: "20 × 10 ft Patio", lengthFt: 20, widthFt: 10, thicknessIn: 4, wastePercent: 10 },
  { label: "10 × 10 ft Pad", lengthFt: 10, widthFt: 10, thicknessIn: 4, wastePercent: 0 },
  { label: "12 × 12 ft Shed", lengthFt: 12, widthFt: 12, thicknessIn: 4, wastePercent: 10 },
];

const WASTE_OPTIONS = [0, 5, 10];

export default function ConcreteSlabDemo() {
  const uid = useId();
  const [slabState, setSlabState] = useState(() =>
    createSlabState({
      unitSystem: "imperial",
      lengthFt: 20,
      widthFt: 10,
      thicknessIn: 4,
      wastePercent: 10,
    }),
  );

  const result = evaluateSlabState(slabState);

  const handleUnitChange = (nextUnit) => {
    setSlabState((prev) => switchSlabUnitSystem(prev, nextUnit));
  };

  const handlePreset = (preset) => {
    setSlabState((prev) =>
      createSlabState({
        unitSystem: prev.unitSystem,
        lengthFt: preset.lengthFt,
        widthFt: preset.widthFt,
        thicknessIn: preset.thicknessIn,
        wastePercent: preset.wastePercent,
      }),
    );
  };

  const lenLabel = slabState.unitSystem === "metric" ? "Length (m)" : "Length (ft)";
  const widLabel = slabState.unitSystem === "metric" ? "Width (m)" : "Width (ft)";
  const thkLabel = slabState.unitSystem === "metric" ? "Thickness (cm)" : "Thickness (in)";

  const lenErrId = `${uid}-len-err`;
  const widErrId = `${uid}-wid-err`;
  const thkErrId = `${uid}-thk-err`;

  return (
    <div
      id="interactive-slab-demo"
      className="mt-6 rounded-[4px] border border-[var(--border-neutral)] bg-[var(--bg-surface)] p-5 sm:p-7"
      data-testid="buildcalcs-interactive-demo"
    >
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
        <div>
          <p className="nb-mono inline-flex items-center gap-1.5 text-[var(--accent)]">
            <Calculator size={14} aria-hidden="true" />
            <span>Illustrative Portfolio Demo · Verified BuildCalcs Formula</span>
          </p>
          <h3 className="mt-1 text-[1.15rem] font-medium text-[var(--text-ink)]">
            Interactive Concrete Slab Estimator
          </h3>
          <p className="mt-1 max-w-[60ch] text-[0.9375rem] leading-[1.55] text-[var(--text-secondary)]">
            Simplified interactive demonstration using BuildCalcs volume, ACI 318 cured density, and retail 80 lb / 60 lb bag yield formulas.
          </p>
        </div>

        <a
          href="https://buildcalcs.app/concrete-slab-calculator/"
          target="_blank"
          rel="noreferrer"
          className="nb-link inline-flex min-h-[2.75rem] shrink-0 items-center gap-1 text-[0.9375rem] font-medium"
        >
          <span>Open full calculator on buildcalcs.app</span>
          <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </div>

      {/* Controls: Unit toggle + Quick Presets */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div
          role="group"
          aria-label="Measurement units"
          className="inline-flex rounded-md border border-[var(--border-strong)] bg-[var(--bg-paper)] p-0.5"
        >
          <button
            type="button"
            aria-pressed={slabState.unitSystem === "imperial"}
            onClick={() => handleUnitChange("imperial")}
            className={`min-h-[2.75rem] cursor-pointer rounded px-3 nb-mono transition-colors ${
              slabState.unitSystem === "imperial"
                ? "bg-[var(--btn-primary-bg)] font-medium text-[var(--btn-primary-text)]"
                : "bg-transparent text-[var(--text-ink)] hover:bg-[var(--bg-subtle)]"
            }`}
          >
            Feet / Inches
          </button>
          <button
            type="button"
            aria-pressed={slabState.unitSystem === "metric"}
            onClick={() => handleUnitChange("metric")}
            className={`min-h-[2.75rem] cursor-pointer rounded px-3 nb-mono transition-colors ${
              slabState.unitSystem === "metric"
                ? "bg-[var(--btn-primary-bg)] font-medium text-[var(--btn-primary-text)]"
                : "bg-transparent text-[var(--text-ink)] hover:bg-[var(--bg-subtle)]"
            }`}
          >
            Meters / cm
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Sample slab presets">
          {PRESETS.map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => handlePreset(preset)}
              className="min-h-[2.75rem] cursor-pointer rounded border border-[var(--border-hairline)] bg-[var(--bg-paper)] px-3 nb-mono text-[var(--text-ink)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-subtle)]"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* Numeric Inputs + Waste Allowance */}
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="min-w-0">
          <label htmlFor={`${uid}-len`} className="nb-mono block text-[var(--text-ink)]">
            {lenLabel}
          </label>
          <input
            id={`${uid}-len`}
            type="number"
            step="any"
            value={slabState.display.length}
            aria-invalid={Boolean(result.errors.length)}
            aria-describedby={result.errors.length ? lenErrId : undefined}
            onChange={(e) => setSlabState((prev) => updateSlabField(prev, "length", e.target.value))}
            className="nb-input mt-1.5"
          />
          {result.errors.length ? (
            <p id={lenErrId} role="alert" className="mt-1 text-[0.875rem] text-[var(--accent)]">
              {result.errors.length}
            </p>
          ) : null}
        </div>

        <div className="min-w-0">
          <label htmlFor={`${uid}-wid`} className="nb-mono block text-[var(--text-ink)]">
            {widLabel}
          </label>
          <input
            id={`${uid}-wid`}
            type="number"
            step="any"
            value={slabState.display.width}
            aria-invalid={Boolean(result.errors.width)}
            aria-describedby={result.errors.width ? widErrId : undefined}
            onChange={(e) => setSlabState((prev) => updateSlabField(prev, "width", e.target.value))}
            className="nb-input mt-1.5"
          />
          {result.errors.width ? (
            <p id={widErrId} role="alert" className="mt-1 text-[0.875rem] text-[var(--accent)]">
              {result.errors.width}
            </p>
          ) : null}
        </div>

        <div className="min-w-0">
          <label htmlFor={`${uid}-thk`} className="nb-mono block text-[var(--text-ink)]">
            {thkLabel}
          </label>
          <input
            id={`${uid}-thk`}
            type="number"
            step="any"
            value={slabState.display.thickness}
            aria-invalid={Boolean(result.errors.thickness)}
            aria-describedby={result.errors.thickness ? thkErrId : undefined}
            onChange={(e) => setSlabState((prev) => updateSlabField(prev, "thickness", e.target.value))}
            className="nb-input mt-1.5"
          />
          {result.errors.thickness ? (
            <p id={thkErrId} role="alert" className="mt-1 text-[0.875rem] text-[var(--accent)]">
              {result.errors.thickness}
            </p>
          ) : null}
        </div>

        <div className="min-w-0">
          <span className="nb-mono block text-[var(--text-ink)]" id={`${uid}-waste-label`}>
            Waste allowance
          </span>
          <div
            role="group"
            aria-labelledby={`${uid}-waste-label`}
            className="mt-1.5 grid grid-cols-3 gap-1.5"
          >
            {WASTE_OPTIONS.map((pct) => (
              <button
                key={pct}
                type="button"
                aria-pressed={slabState.wastePercent === pct}
                onClick={() => setSlabState((prev) => ({ ...prev, wastePercent: pct }))}
                className={`min-h-[2.875rem] cursor-pointer rounded border px-2 nb-mono transition-colors ${
                  slabState.wastePercent === pct
                    ? "border-[var(--btn-primary-bg)] bg-[var(--btn-primary-bg)] font-medium text-[var(--btn-primary-text)]"
                    : "border-[var(--border-strong)] bg-[var(--bg-paper)] text-[var(--text-ink)] hover:bg-[var(--bg-subtle)]"
                }`}
              >
                {pct}%
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Live Output Ledger */}
      <div
        role="region"
        aria-live="polite"
        aria-label="Concrete slab estimate readout"
        data-testid="slab-demo-output"
        className="mt-5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-paper)] p-4 sm:p-5"
      >
        {result.valid ? (
          <dl className="m-0 grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div>
              <dt className="nb-mono text-[var(--text-muted)]">Concrete Volume</dt>
              <dd className="m-0 mt-1 font-editorial text-[1.5rem] font-medium text-[var(--text-ink)]">
                {result.cubicYards} cu yd
                <span className="nb-mono mt-0.5 block text-[var(--text-secondary)]">
                  {result.cubicMeters} m³ ({result.areaSqFt} sq ft)
                </span>
              </dd>
            </div>
            <div>
              <dt className="nb-mono text-[var(--text-muted)]">80 lb Pre-Mix Bags</dt>
              <dd className="m-0 mt-1 font-editorial text-[1.5rem] font-medium text-[var(--text-ink)]">
                {result.bags80Lb} bags
                <span className="nb-mono mt-0.5 block text-[var(--text-secondary)]">
                  0.60 cu ft / bag yield
                </span>
              </dd>
            </div>
            <div>
              <dt className="nb-mono text-[var(--text-muted)]">60 lb Alternative</dt>
              <dd className="m-0 mt-1 font-editorial text-[1.5rem] font-medium text-[var(--text-ink)]">
                {result.bags60Lb} bags
                <span className="nb-mono mt-0.5 block text-[var(--text-secondary)]">
                  0.45 cu ft / bag yield
                </span>
              </dd>
            </div>
            <div>
              <dt className="nb-mono text-[var(--text-muted)]">Est. Cured Weight</dt>
              <dd className="m-0 mt-1 font-editorial text-[1.5rem] font-medium text-[var(--text-ink)]">
                {result.curedWeightLbs.toLocaleString("en-US")} lb
                <span className="nb-mono mt-0.5 block text-[var(--text-secondary)]">
                  {result.curedWeightTons} US tons · 150 lb/cu ft
                </span>
              </dd>
            </div>
          </dl>
        ) : (
          <p className="m-0 nb-mono text-[var(--accent)]">
            Fix the highlighted slab dimensions above to recompute volume and bag estimates.
          </p>
        )}
      </div>
    </div>
  );
}
