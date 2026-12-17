import { mkdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const METRICS = JSON.parse(
  await readFile(path.resolve(__dirname, "../src/data/metrics.json"), "utf8"),
);
const m = METRICS.buildcalcs;

const OUT_DIR = path.resolve(__dirname, "../public/og");
await mkdir(OUT_DIR, { recursive: true });

function escapeXml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function buildOgSvg({ kicker, titleLines, subtitle, footerLeft, footerRight, includePortrait }) {
  const titleSvg = titleLines
    .map(
      (line, idx) =>
        `<text x="84" y="${238 + idx * 70}" fill="#24211E" font-family="Georgia, 'Times New Roman', serif" font-size="${
          includePortrait ? 52 : 56
        }" font-weight="600" letter-spacing="-1.1">${escapeXml(
          line,
        )}</text>`,
    )
    .join("\n");

  const subY = 238 + titleLines.length * 70 + 22;
  const subFontSize = includePortrait ? 21 : 24;
  const portraitBorder = includePortrait
    ? `<rect x="890" y="182" width="228" height="284" rx="8" fill="none" stroke="#C8B8A6" stroke-width="2" />`
    : "";

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <clipPath id="card-clip">
      <rect x="40" y="40" width="1120" height="550" rx="6" />
    </clipPath>
  </defs>
  <rect width="1200" height="630" fill="#F5F1E8" />
  <rect x="40" y="40" width="1120" height="550" rx="6" fill="#FCF9F3" stroke="#C8B8A6" stroke-width="1.5" />
  <rect x="40" y="40" width="8" height="550" fill="#24211E" clip-path="url(#card-clip)" />

  <!-- Top Editorial Masthead -->
  <circle cx="94" cy="108" r="5.5" fill="#24211E" />
  <text x="112" y="114" fill="#24211E" font-family="Consolas, 'Courier New', monospace" font-size="18" font-weight="600" letter-spacing="0.8">${escapeXml(
    kicker,
  )}</text>
  <text x="1116" y="114" text-anchor="end" fill="#5E564E" font-family="Consolas, 'Courier New', monospace" font-size="17">abubakerchughtai.me</text>
  <line x1="84" y1="146" x2="1116" y2="146" stroke="#C8B8A6" stroke-width="1.2" />

  <!-- Editorial Headline -->
  ${titleSvg}

  <!-- Subtitle -->
  <text x="84" y="${subY}" fill="#544D46" font-family="'Segoe UI', Arial, sans-serif" font-size="${subFontSize}" font-weight="400">${escapeXml(
    subtitle,
  )}</text>

  ${portraitBorder}

  <!-- Bottom Metadata Bar -->
  <line x1="84" y1="496" x2="1116" y2="496" stroke="#C8B8A6" stroke-width="1.2" />
  <text x="84" y="540" fill="#24211E" font-family="Consolas, 'Courier New', monospace" font-size="18" font-weight="600">${escapeXml(
    footerLeft,
  )}</text>
  <text x="1116" y="540" text-anchor="end" fill="#5E564E" font-family="Consolas, 'Courier New', monospace" font-size="18">${escapeXml(
    footerRight,
  )}</text>
</svg>`;
}

const cards = [
  {
    file: "home.png",
    kicker: "FULL-STACK ENGINEER & PRODUCT BUILDER",
    titleLines: ["Abubaker Chughtai", "Full-Stack Engineer"],
    subtitle: METRICS.positioning.heroHeadline,
    footerLeft: "BUILDCALCS · SCHOOLOS AI · SKYBIZZ",
    footerRight: "LAHORE, PAKISTAN",
    includePortrait: true,
  },
  {
    file: "work-buildcalcs.png",
    kicker: "CASE STUDY 01 · LIVE PUBLIC PRODUCT",
    titleLines: ["BuildCalcs — Free DIY", "Material Calculators"],
    subtitle: `${m.calculators} calculators & ${m.guides} guides · ${m.unitTestsFormatted} Vitest · ${m.e2eTests} Playwright.`,
    footerLeft: "NEXT.JS · TYPESCRIPT · CLOUDFLARE PAGES & D1",
    footerRight: "buildcalcs.app",
  },
  {
    file: "work-schoolos-ai.png",
    kicker: "CASE STUDY 02 · CO-FOUNDER & TECHNICAL LEAD",
    titleLines: ["SchoolOS AI — School", "Management Platform"],
    subtitle: "Multi-school operations in PKR with PostgreSQL RLS & Urdu/English AI assistant.",
    footerLeft: "NEXT.JS · TYPESCRIPT · SUPABASE · POSTGRESQL · VERCEL",
    footerRight: "schoolosai.com",
  },
  {
    file: "work-skybizz.png",
    kicker: "CASE STUDY 03 · CO-FOUNDER & PRODUCT LEAD",
    titleLines: ["SkyBizz — ERP for", "Trading Businesses"],
    subtitle: "SkyBizz Desktop on sale (one-time license) & SkyBizz Cloud in development.",
    footerLeft: "PRODUCT STRATEGY · WORKFLOWS · ELECTRON · POSTGRESQL RLS",
    footerRight: "abubakerchughtai.me/work/skybizz",
  },
  {
    file: "notes.png",
    kicker: "ENGINEERING NOTES · TECHNICAL WRITE-UPS",
    titleLines: ["Engineering Notes", "Testing & Data Isolation"],
    subtitle: "Short notes on formula integrity in BuildCalcs and multi-school isolation in SchoolOS AI.",
    footerLeft: "BUILDCALCS · SCHOOLOS AI",
    footerRight: "abubakerchughtai.me/notes",
  },
  {
    file: "notes-how-tests-keep-48-calculators-honest.png",
    kicker: "ENGINEERING NOTE 01 · DEC 14, 2026",
    titleLines: ["How 1,100+ Tests Keep", "48 Calculators Honest"],
    subtitle: "Locking every BuildCalcs calculator, guide, and diagram to one TypeScript formula engine.",
    footerLeft: `${m.unitTestsFormatted} VITEST · ${m.e2eTests} PLAYWRIGHT · ${m.calculators} CALCULATORS`,
    footerRight: "abubakerchughtai.me/notes",
  },
  {
    file: "notes-keeping-every-schools-data-separate.png",
    kicker: "ENGINEERING NOTE 02 · DEC 14, 2026",
    titleLines: ["Keeping Every School's", "Data Separate"],
    subtitle: "Scoping multi-school records in SchoolOS AI with PostgreSQL Row-Level Security.",
    footerLeft: "POSTGRESQL RLS · SUPABASE · SCHOOLOS AI",
    footerRight: "abubakerchughtai.me/notes",
  },
  {
    file: "resume.png",
    kicker: "CURRICULUM VITAE · ONE-PAGE RESUME",
    titleLines: ["Abubaker Chughtai", "Full-Stack Engineer"],
    subtitle: "BuildCalcs, SchoolOS AI & SkyBizz · Lahore, PK",
    footerLeft: "BS SOFTWARE ENGINEERING @ UMT LAHORE",
    footerRight: "abubakerchughtai.me/resume.html",
    includePortrait: true,
  },
];

const portraitPath = path.resolve(__dirname, "../public/abubaker-profile.jpg");
const portraitW = 224;
const portraitH = 280;
const roundedMask = Buffer.from(
  `<svg width="${portraitW}" height="${portraitH}" xmlns="http://www.w3.org/2000/svg">
    <rect x="0" y="0" width="${portraitW}" height="${portraitH}" rx="8" ry="8" fill="#fff" />
  </svg>`,
);
const portraitBuffer = await sharp(portraitPath)
  .rotate()
  .resize(portraitW, portraitH, { fit: "cover", position: "attention" })
  .composite([{ input: roundedMask, blend: "dest-in" }])
  .png()
  .toBuffer();

for (const card of cards) {
  const svg = buildOgSvg(card);
  const outPath = path.join(OUT_DIR, card.file);
  const base = sharp(Buffer.from(svg));
  if (card.includePortrait) {
    base.composite([{ input: portraitBuffer, left: 892, top: 184 }]);
  }
  await base.png({ compressionLevel: 9 }).toFile(outPath);
  console.log(`Generated OG image: public/og/${card.file}`);
}
