import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, "..");

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

const metrics = JSON.parse(
  await readFile(path.join(ROOT_DIR, "src/data/metrics.json"), "utf8"),
);
const template = await readFile(
  path.join(__dirname, "resume.template.html"),
  "utf8",
);

const bc = metrics.buildcalcs;
const npmPkg = metrics.buildcalcsNpm;

const replacements = {
  "{{ROLE_TITLE}}": escapeHtml(metrics.positioning.roleTitle),
  "{{BC_CALCULATORS}}": escapeHtml(bc.calculators),
  "{{BC_GUIDES}}": escapeHtml(bc.guides),
  "{{BC_UNIT_TESTS}}": escapeHtml(bc.unitTestsFormatted),
  "{{BC_E2E_TESTS}}": escapeHtml(bc.e2eTests),
  "{{BC_AXE_VIOLATIONS}}": escapeHtml(bc.axeViolations),
  "{{BC_LH_PERF}}": escapeHtml(bc.lighthouseMobilePerfRange),
  "{{BC_LH_OTHER}}": escapeHtml(bc.lighthouseMobileOtherScore),
  "{{BC_LH_DATE}}": escapeHtml(bc.lighthouseAuditDate),
  "{{BC_STATUS}}": escapeHtml(bc.status),
  "{{SO_STATUS}}": escapeHtml(metrics.schoolos.status),
  "{{SB_STATUS}}": escapeHtml(metrics.skybizz.status),
  "{{NPM_VERSION}}": escapeHtml(npmPkg.version),
  "{{NPM_ESTIMATORS}}": escapeHtml(npmPkg.estimatorCount),
};

let output = template;
for (const [token, value] of Object.entries(replacements)) {
  output = output.split(token).join(value);
}

const leftover = output.match(/\{\{[A-Z0-9_]+\}\}/g);
if (leftover) {
  throw new Error(`Unreplaced resume template tokens: ${leftover.join(", ")}`);
}

const outPath = path.join(ROOT_DIR, "public/resume.html");
await writeFile(outPath, output, "utf8");
console.log(`Generated ${path.relative(ROOT_DIR, outPath)} from metrics.json`);
