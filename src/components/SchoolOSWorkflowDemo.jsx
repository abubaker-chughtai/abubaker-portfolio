import { useState } from "react";
import { ShieldCheck } from "lucide-react";

const ROLES = [
  {
    id: "owner",
    label: "Owner",
    workspaces: "Full campus overview, admissions, PKR fees, payroll/expenses, exams, Action Center, audit trail, SchoolOS Assistant",
    rlsScope: "Authenticated queries scoped strictly by school_id = jwt_school_id() across operational tables.",
    blocked: "Cross-school rows in the shared PostgreSQL database remain invisible under RLS; platform-wide Super Admin actions remain isolated.",
  },
  {
    id: "principal",
    label: "Principal",
    workspaces: "Attendance monitoring, academics, class diary, exams, result publishing, notices, assistant operational queries",
    rlsScope: "Scoped to assigned school_id and Principal role permissions; academic changes logged to audit history.",
    blocked: "Cannot alter another school's data or modify billing configuration outside delegated principal permissions.",
  },
  {
    id: "accountant",
    label: "Accountant",
    workspaces: "PKR fee challans, online/counter collections, defaulter follow-ups, school expenses, fee reports",
    rlsScope: "Scoped to finance and challan tables for signed-in school_id; all fee adjustments generate immutable audit entries.",
    blocked: "Blocked from altering academic exam grades or reading confidential staff/HR records outside accounts scope.",
  },
  {
    id: "teacher",
    label: "Teacher",
    workspaces: "Class attendance (alongside biometric terminal sync), class diary, exam marks entry for assigned classes",
    rlsScope: "Row-level predicates filter queries by both school_id and assigned teacher/class relationships.",
    blocked: "Blocked from viewing school-wide PKR revenue totals, issuing fee challans, or viewing unassigned classrooms.",
  },
  {
    id: "parent",
    label: "Parent Portal",
    workspaces: "Linked child attendance summary, fee challan status, class diary, notices, published exam report cards",
    rlsScope: "Database policy enforces guardian_student link matching auth.uid() within the student's school_id.",
    blocked: "Blocked from viewing any other family's fee balance, attendance history, or internal staff workflows.",
  },
];

export default function SchoolOSWorkflowDemo() {
  const [roleId, setRoleId] = useState("owner");
  const activeRole = ROLES.find((r) => r.id === roleId) || ROLES[0];

  return (
    <div
      id="schoolos-role-model"
      className="mt-6 rounded-[4px] border border-[var(--border-neutral)] bg-[var(--bg-surface)] p-5 sm:p-7"
      data-testid="schoolos-workflow-demo"
    >
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
        <div>
          <p className="nb-mono inline-flex items-center gap-1.5 text-[var(--accent)]">
            <ShieldCheck size={15} aria-hidden="true" />
            <span>Explanatory Architecture Model · Verified Role Boundaries</span>
          </p>
          <h3 className="mt-1 text-[1.15rem] font-medium text-[var(--text-ink)]">
            Multi-School Workspace &amp; PostgreSQL RLS Boundary Explorer
          </h3>
          <p className="mt-1 max-w-[62ch] text-[0.9375rem] leading-[1.55] text-[var(--text-secondary)]">
            Inspect how SchoolOS AI partitions workflows and database query boundaries across school roles—no live student records or simulated AI answers are rendered here.
          </p>
        </div>

        <span className="nb-mono rounded border border-[var(--border-strong)] bg-[var(--bg-paper)] px-2.5 py-1 text-[var(--text-ink)]">
          No live school data
        </span>
      </div>

      {/* Role Selector */}
      <div
        role="group"
        aria-label="SchoolOS AI role selector"
        className="mt-4 flex flex-wrap gap-2"
      >
        {ROLES.map((role) => {
          const isSelected = role.id === roleId;
          return (
            <button
              key={role.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => setRoleId(role.id)}
              className={`min-h-[2.75rem] cursor-pointer rounded border px-3.5 nb-mono transition-colors ${
                isSelected
                  ? "border-[var(--btn-primary-bg)] bg-[var(--btn-primary-bg)] font-medium text-[var(--btn-primary-text)]"
                  : "border-[var(--border-strong)] bg-[var(--bg-paper)] text-[var(--text-ink)] hover:bg-[var(--bg-subtle)]"
              }`}
            >
              {role.label}
            </button>
          );
        })}
      </div>

      {/* Selected Role Specification */}
      <div
        role="region"
        aria-live="polite"
        aria-label="Selected role permissions and database scope"
      >
        <dl
          data-testid="schoolos-demo-output"
          className="mt-4 grid gap-4 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-paper)] p-4 sm:grid-cols-3 sm:p-5"
        >
          <div className="min-w-0">
            <dt className="nb-mono text-[var(--accent)]">Permitted Workspaces</dt>
            <dd className="m-0 mt-1.5 text-[0.9375rem] leading-[1.58] text-[var(--text-ink)]">
              {activeRole.workspaces}
            </dd>
          </div>

          <div className="min-w-0">
            <dt className="nb-mono text-[var(--text-muted)]">PostgreSQL RLS Scope</dt>
            <dd className="m-0 mt-1.5 text-[0.9375rem] leading-[1.58] text-[var(--text-secondary)]">
              {activeRole.rlsScope}
            </dd>
          </div>

          <div className="min-w-0">
            <dt className="nb-mono text-[var(--text-muted)]">Explicitly Blocked</dt>
            <dd className="m-0 mt-1.5 text-[0.9375rem] leading-[1.58] text-[var(--text-secondary)]">
              {activeRole.blocked}
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
