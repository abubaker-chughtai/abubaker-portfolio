import { mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const OUT_DIR = path.resolve("public/og");
await mkdir(OUT_DIR, { recursive: true });

function escapeXml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function buildOgSvg({ kicker, titleLines, subtitle, footerLeft, footerRight }) {
  const titleSvg = titleLines
    .map(
      (line, idx) =>
        `<text x="84" y="${238 + idx * 70}" fill="#141413" font-family="Georgia, 'Times New Roman', serif" font-size="56" font-weight="600" letter-spacing="-1.1">${escapeXml(
          line,
        )}</text>`,
    )
    .join("\n");

  const subY = 238 + titleLines.length * 70 + 22;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#F6F4EF" />
  <rect x="40" y="40" width="1120" height="550" rx="8" fill="#FFFFFF" stroke="#141413" stroke-opacity="0.12" stroke-width="1.5" />

  <!-- Top Notebook Masthead -->
  <circle cx="94" cy="108" r="6" fill="#B53D22" />
  <text x="114" y="114" fill="#B53D22" font-family="Consolas, 'Courier New', monospace" font-size="18" font-weight="600" letter-spacing="0.8">${escapeXml(
    kicker,
  )}</text>
  <text x="1116" y="114" text-anchor="end" fill="#6E6B64" font-family="Consolas, 'Courier New', monospace" font-size="17">abubakerchughtai.me</text>
  <line x1="84" y1="146" x2="1116" y2="146" stroke="#141413" stroke-opacity="0.10" stroke-width="1" />

  <!-- Editorial Headline -->
  ${titleSvg}

  <!-- Subtitle -->
  <text x="84" y="${subY}" fill="#55534E" font-family="'Segoe UI', Arial, sans-serif" font-size="24" font-weight="400">${escapeXml(
    subtitle,
  )}</text>

  <!-- Bottom Metadata Bar -->
  <line x1="84" y1="496" x2="1116" y2="496" stroke="#141413" stroke-opacity="0.10" stroke-width="1" />
  <text x="84" y="540" fill="#141413" font-family="Consolas, 'Courier New', monospace" font-size="18" font-weight="600">${escapeXml(
    footerLeft,
  )}</text>
  <text x="1116" y="540" text-anchor="end" fill="#6E6B64" font-family="Consolas, 'Courier New', monospace" font-size="18">${escapeXml(
    footerRight,
  )}</text>
</svg>`;
}

const cards = [
  {
    file: "home.png",
    kicker: "TAKING ON FREELANCE BUILDS · OPEN TO ENGINEERING ROLES",
    titleLines: ["Abubaker Chughtai", "Software Office Staff Trust"],
    subtitle: "Co-founder of SchoolOS AI & SkyBizz Technologies · Creator of BuildCalcs.",
    footerLeft: "3 SHIPPED PRODUCTS · CO-FOUNDER OF 2 COMPANIES",
    footerRight: "LAHORE, PAKISTAN",
  },
  {
    file: "work-schoolos-ai.png",
    kicker: "CASE STUDY 01 · CO-FOUNDER & TECHNICAL LEAD",
    titleLines: ["SchoolOS AI — School", "Management Platform"],
    subtitle: "Multi-school operations in PKR with PostgreSQL RLS & Urdu/English AI assistant.",
    footerLeft: "NEXT.JS · TYPESCRIPT · SUPABASE · POSTGRESQL · VERCEL",
    footerRight: "schoolosai.com",
  },
  {
    file: "work-buildcalcs.png",
    kicker: "CASE STUDY 02 · LIVE PRODUCT",
    titleLines: ["BuildCalcs — Free DIY", "Material Calculators"],
    subtitle: "48 free calculators · 1,116 Vitest tests · 147 Playwright tests · Lighthouse 96–100.",
    footerLeft: "NEXT.JS · TYPESCRIPT · CLOUDFLARE PAGES & D1 · NPM",
    footerRight: "buildcalcs.app",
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
    file: "resume.png",
    kicker: "CURRICULUM VITAE · ONE-PAGE RESUME",
    titleLines: ["Abubaker Chughtai", "Software Engineering Resume"],
    subtitle: "Co-Founder at SchoolOS AI & SkyBizz Technologies · Creator of BuildCalcs.",
    footerLeft: "BS SOFTWARE ENGINEERING @ UMT LAHORE",
    footerRight: "abubakerchughtai.me/resume.html",
  },
];

for (const card of cards) {
  const svg = buildOgSvg(card);
  const outPath = path.join(OUT_DIR, card.file);
  await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(outPath);
  console.log(`Generated OG image: public/og/${card.file}`);
}
