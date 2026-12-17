import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

const STEPS = [
  {
    id: 0,
    code: "01 · Purchase (GRN)",
    title: "Supplier stock received once",
    summary:
      "A supplier delivery of 10 cartons (Sample Item A) at Rs. 1,200/carton is posted via Goods Receiving Note (GRN), adding to an opening stock of 10 cartons valued at Rs. 1,000/carton.",
    rule: "GRN saves atomically: supplier payable (+Rs. 12,000) and stock receipt post together.",
  },
  {
    id: 1,
    code: "02 · Stock & Weighted Cost",
    title: "Inventory & average cost updated",
    summary:
      "On-hand stock becomes 20 cartons automatically, and weighted average cost recalculates: (10 × Rs. 1,000 + 10 × Rs. 1,200) / 20 = Rs. 1,100/carton.",
    rule: "Owner-only margin visibility stays accurate when supplier purchase prices change.",
  },
  {
    id: 2,
    code: "03 · Sales Invoice (Bill)",
    title: "Fast counter bill posted",
    summary:
      "Counter staff scan barcode or use F2/F10 shortcuts to bill 6 cartons to Sample Trader Account at Rs. 1,250/carton (Rs. 7,500 invoice total). Stock decreases from 20 to 14 cartons.",
    rule: "Price overrides require Owner permission; counter staff cannot discount below owner rate rules.",
  },
  {
    id: 3,
    code: "04 · Customer Khata Ledger",
    title: "Receivable balance reconciled",
    summary:
      "Customer ledger updates immediately based on settlement mode: Approved Credit adds Rs. 7,500 to Sample Trader Account (Rs. 4,000 opening -> Rs. 11,500); Cash settles the new Rs. 7,500 invoice immediately, leaving the prior Rs. 4,000 receivable unchanged.",
    rule: "Previous balance + bill - payment received keeps shop khata exact without evening paper totals.",
  },
];

export default function SkyBizzWorkflowDemo() {
  const [stepIdx, setStepIdx] = useState(0);
  const [paymentMode, setPaymentMode] = useState("credit"); // "credit" | "cash"

  const step = STEPS[stepIdx];

  const stockQty = stepIdx === 0 ? "10 -> 20 cartons" : stepIdx === 1 ? "20 cartons" : "14 cartons";
  const avgCost = stepIdx === 0 ? "Recalculating..." : "Rs. 1,100 / carton";
  const invoiceState =
    stepIdx < 2
      ? "Not billed yet"
      : paymentMode === "credit"
        ? "Rs. 7,500 (Approved credit)"
        : "Rs. 7,500 (Paid in cash)";
  const khataBalance =
    stepIdx < 3
      ? "Rs. 4,000 opening"
      : paymentMode === "credit"
        ? "Rs. 11,500 (+Rs. 7,500)"
        : "Rs. 4,000 (unchanged — new bill paid in cash)";

  return (
    <div
      id="walkthrough"
      className="mt-6 rounded-[4px] border border-[var(--border-neutral)] bg-[var(--bg-surface)] p-5 sm:p-7"
      data-testid="skybizz-workflow-demo"
    >
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
        <div>
          <p className="nb-mono text-[var(--accent)]">
            Illustrative Workflow Demo · Synthetic Sample Data Only
          </p>
          <h3 className="mt-1 text-[1.15rem] font-medium text-[var(--text-ink)]">
            Goods Receiving → Weighted Cost → Billing → Khata Balance
          </h3>
          <p className="mt-1 max-w-[62ch] text-[0.9375rem] leading-[1.55] text-[var(--text-secondary)]">
            Interactive state walkthrough using invented sample figures (Sample Item A and Sample Trader Account)—illustrating business rules, not the live SkyBizz application.
          </p>
        </div>

        <span className="nb-mono rounded border border-[var(--border-strong)] bg-[var(--bg-paper)] px-2.5 py-1 text-[var(--text-ink)]">
          Sample data
        </span>
      </div>

      {/* Step Tabs */}
      <div
        role="group"
        aria-label="Workflow steps"
        className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4"
      >
        {STEPS.map((item, idx) => {
          const isCurrent = idx === stepIdx;
          return (
            <button
              key={item.code}
              type="button"
              aria-pressed={isCurrent}
              onClick={() => setStepIdx(idx)}
              className={`min-h-[3.25rem] cursor-pointer rounded border p-3 text-left transition-colors ${
                isCurrent
                  ? "border-[var(--accent)] bg-[var(--bg-paper)] text-[var(--text-ink)]"
                  : "border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-ink)]"
              }`}
            >
              <span className="nb-mono block text-[var(--accent)]">{item.code}</span>
              <span className="mt-0.5 block text-[0.9375rem] font-medium text-[var(--text-ink)]">
                {item.title}
              </span>
            </button>
          );
        })}
      </div>

      {/* Payment Mode Control (for Steps 3-4 comparison) */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded border border-[var(--border-hairline)] bg-[var(--bg-paper)] px-4 py-3">
        <div>
          <span className="nb-mono text-[var(--text-ink)]" id="sb-pay-mode-label">
            Invoice settlement mode (Steps 03–04):
          </span>
          <span className="ml-2 text-[0.9375rem] text-[var(--text-secondary)]">
            Toggle to inspect khata balance impact.
          </span>
        </div>

        <div
          role="group"
          aria-labelledby="sb-pay-mode-label"
          className="inline-flex rounded border border-[var(--border-strong)] bg-[var(--bg-surface)] p-0.5"
        >
          <button
            type="button"
            aria-pressed={paymentMode === "credit"}
            onClick={() => setPaymentMode("credit")}
            className={`min-h-[2.75rem] cursor-pointer rounded px-3 nb-mono transition-colors ${
              paymentMode === "credit"
                ? "bg-[var(--btn-primary-bg)] font-medium text-[var(--btn-primary-text)]"
                : "text-[var(--text-ink)] hover:bg-[var(--bg-subtle)]"
            }`}
          >
            Approved Credit
          </button>
          <button
            type="button"
            aria-pressed={paymentMode === "cash"}
            onClick={() => setPaymentMode("cash")}
            className={`min-h-[2.75rem] cursor-pointer rounded px-3 nb-mono transition-colors ${
              paymentMode === "cash"
                ? "bg-[var(--btn-primary-bg)] font-medium text-[var(--btn-primary-text)]"
                : "text-[var(--text-ink)] hover:bg-[var(--bg-subtle)]"
            }`}
          >
            Cash Sale
          </button>
        </div>
      </div>

      {/* Live Step Explanation + Synthetic State Readout */}
      <div
        role="region"
        aria-live="polite"
        aria-label="Current workflow step state"
        className="mt-4 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-paper)] p-4 sm:p-5"
      >
        <p className="nb-mono text-[var(--accent)]">{step.code}</p>
        <h4 className="mt-1 text-[1.125rem] font-medium text-[var(--text-ink)]">{step.title}</h4>
        <p className="mt-1.5 max-w-[65ch] text-[0.96875rem] leading-[1.6] text-[var(--text-secondary)]">
          {step.summary}
        </p>
        <p className="mt-2.5 text-[0.9375rem] text-[var(--text-ink)]">
          <strong className="font-medium">Owner / data rule:</strong> {step.rule}
        </p>

        <dl
          data-testid="skybizz-demo-state"
          className="mt-4 grid grid-cols-2 gap-3 border-t border-[var(--border-hairline)] pt-4 sm:grid-cols-4"
        >
          <div>
            <dt className="nb-mono text-[var(--text-muted)]">Sample Stock</dt>
            <dd className="m-0 mt-1 text-[0.96875rem] font-medium text-[var(--text-ink)]">
              {stockQty}
            </dd>
          </div>
          <div>
            <dt className="nb-mono text-[var(--text-muted)]">Weighted Avg Cost</dt>
            <dd className="m-0 mt-1 text-[0.96875rem] font-medium text-[var(--text-ink)]">
              {avgCost}
            </dd>
          </div>
          <div>
            <dt className="nb-mono text-[var(--text-muted)]">Bill #SAMPLE-01</dt>
            <dd className="m-0 mt-1 text-[0.96875rem] font-medium text-[var(--text-ink)]">
              {invoiceState}
            </dd>
          </div>
          <div>
            <dt className="nb-mono text-[var(--text-muted)]">Khata Receivable</dt>
            <dd className="m-0 mt-1 text-[0.96875rem] font-medium text-[var(--text-ink)]">
              {khataBalance}
            </dd>
          </div>
        </dl>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-3.5">
          <button
            type="button"
            disabled={stepIdx === 0}
            onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
            className="nb-btn-secondary min-h-[2.75rem] disabled:cursor-not-allowed disabled:opacity-45"
          >
            <ArrowLeft size={15} aria-hidden="true" />
            <span>Previous step</span>
          </button>

          <button
            type="button"
            disabled={stepIdx === STEPS.length - 1}
            onClick={() => setStepIdx((i) => Math.min(STEPS.length - 1, i + 1))}
            className="nb-btn-primary min-h-[2.75rem] disabled:cursor-not-allowed disabled:opacity-45"
          >
            <span>Next step</span>
            <ArrowRight size={15} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
