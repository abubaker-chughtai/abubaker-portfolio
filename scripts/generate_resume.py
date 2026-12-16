import json
from pathlib import Path

from reportlab.lib import colors
from reportlab.lib.enums import TA_RIGHT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import mm
from reportlab.platypus import (
    HRFlowable,
    KeepTogether,
    Paragraph,
    SimpleDocTemplate,
    Spacer,
    Table,
    TableStyle,
)


ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "public" / "Abubaker-Chughtai-Resume.pdf"
OUTPUT.parent.mkdir(parents=True, exist_ok=True)

METRICS = json.loads((ROOT / "src" / "data" / "metrics.json").read_text(encoding="utf-8"))
BC = METRICS["buildcalcs"]
NPM_PKG = METRICS["buildcalcsNpm"]
POS = METRICS["positioning"]

# "Engineer's Notebook" palette tokens
INK = colors.HexColor("#141413")
SECONDARY = colors.HexColor("#55534E")
MUTED = colors.HexColor("#6E6B64")
ACCENT = colors.HexColor("#B53D22")
LINE = colors.HexColor("#D8D4CB")

styles = getSampleStyleSheet()
styles.add(
    ParagraphStyle(
        name="Name",
        parent=styles["Heading1"],
        fontName="Times-Bold",
        fontSize=21,
        leading=23,
        textColor=INK,
        spaceAfter=1.5,
    )
)
styles.add(
    ParagraphStyle(
        name="Role",
        parent=styles["Normal"],
        fontName="Helvetica-Bold",
        fontSize=9.3,
        leading=11.8,
        textColor=ACCENT,
    )
)
styles.add(
    ParagraphStyle(
        name="Contact",
        parent=styles["Normal"],
        fontName="Helvetica",
        fontSize=7.9,
        leading=10.4,
        textColor=SECONDARY,
    )
)
styles.add(
    ParagraphStyle(
        name="Section",
        parent=styles["Heading2"],
        fontName="Helvetica-Bold",
        fontSize=8.5,
        leading=10.5,
        textColor=ACCENT,
        spaceBefore=4.8,
        spaceAfter=2,
    )
)
styles.add(
    ParagraphStyle(
        name="Job",
        parent=styles["Normal"],
        fontName="Helvetica-Bold",
        fontSize=8.5,
        leading=10.4,
        textColor=INK,
    )
)
styles.add(
    ParagraphStyle(
        name="Meta",
        parent=styles["Normal"],
        fontName="Courier",
        fontSize=7.6,
        leading=9.6,
        textColor=MUTED,
        alignment=TA_RIGHT,
    )
)
styles.add(
    ParagraphStyle(
        name="Body",
        parent=styles["Normal"],
        fontName="Helvetica",
        fontSize=8.0,
        leading=10.0,
        textColor=INK,
    )
)
styles.add(
    ParagraphStyle(
        name="ResumeBullet",
        parent=styles["Body"],
        leftIndent=8,
        firstLineIndent=-7,
        spaceAfter=1.0,
        textColor=SECONDARY,
    )
)
styles.add(
    ParagraphStyle(
        name="Small",
        parent=styles["Normal"],
        fontName="Helvetica",
        fontSize=7.6,
        leading=9.5,
        textColor=SECONDARY,
    )
)


def section(title):
    return [
        Paragraph(title.upper(), styles["Section"]),
        HRFlowable(width="100%", thickness=0.6, color=LINE, spaceAfter=3),
    ]


def role_row(title, org, dates):
    left = Paragraph(f"{title}<br/><font color='#55534E'>{org}</font>", styles["Job"])
    right = Paragraph(dates, styles["Meta"])
    table = Table([[left, right]], colWidths=[142 * mm, 40 * mm])
    table.setStyle(
        TableStyle(
            [
                ("VALIGN", (0, 0), (-1, -1), "TOP"),
                ("LEFTPADDING", (0, 0), (-1, -1), 0),
                ("RIGHTPADDING", (0, 0), (-1, -1), 0),
                ("TOPPADDING", (0, 0), (-1, -1), 0),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 0.8),
            ]
        )
    )
    return table


story = []
header_left = [
    Paragraph("Abubaker Chughtai", styles["Name"]),
    Paragraph(
        f"{POS['roleTitle']} | Co-Founder at SchoolOS AI & SkyBizz",
        styles["Role"],
    ),
]
header_right = Paragraph(
    "Lahore, Punjab, Pakistan<br/>"
    "0323 1011927 | mabubakerchughtai120@gmail.com<br/>"
    "<link href='https://www.linkedin.com/in/abubaker-chughtai-a386aa337' color='#B53D22'>LinkedIn</link> | "
    "<link href='https://github.com/abubaker-chughtai' color='#B53D22'>GitHub</link> | "
    "<link href='https://www.npmjs.com/package/buildcalcs' color='#B53D22'>npm</link> | "
    "<link href='https://abubakerchughtai.me/' color='#B53D22'>abubakerchughtai.me</link>",
    styles["Contact"],
)
header = Table([[header_left, header_right]], colWidths=[108 * mm, 74 * mm])
header.setStyle(
    TableStyle(
        [
            ("VALIGN", (0, 0), (-1, -1), "TOP"),
            ("ALIGN", (1, 0), (1, 0), "RIGHT"),
            ("LEFTPADDING", (0, 0), (-1, -1), 0),
            ("RIGHTPADDING", (0, 0), (-1, -1), 0),
            ("TOPPADDING", (0, 0), (-1, -1), 0),
            ("BOTTOMPADDING", (0, 0), (-1, -1), 0),
        ]
    )
)
story.extend([header, Spacer(1, 3)])

story += section("Profile")
story.append(
    Paragraph(
        f"Full-stack engineer and product builder in Lahore building reliable software for real-world workflows. "
        f"Creator of BuildCalcs ({BC['calculators']} free DIY material calculators and {BC['guides']} guides), "
        f"Co-Founder & Technical Lead of SchoolOS AI (multi-school SaaS for Pakistan, pilot in preparation), and "
        f"Co-Founder & Product Lead of SkyBizz Technologies (SkyBizz Desktop commercial Windows ERP and SkyBizz Cloud in development), "
        f"while completing a BS in Software Engineering at UMT Lahore. Builds with Next.js, TypeScript, Supabase, and PostgreSQL.",
        styles["Body"],
    )
)

story += section("Technical and Product Skills")
story.append(
    Paragraph(
        "<b>Full-stack:</b> Next.js, React, TypeScript, Tailwind CSS, Node.js, FastAPI<br/>"
        "<b>Data and cloud:</b> Supabase, PostgreSQL, row-level security, Cloudflare Pages and D1, Vercel, SQL<br/>"
        "<b>Quality and SEO:</b> Vitest, Playwright, accessibility (WCAG, axe), Lighthouse, technical SEO, structured data<br/>"
        "<b>Product, AI and languages:</b> Product strategy, requirements and workflow design, AI assistants (Gemini, Claude), DistilBERT, Python, JavaScript, C++",
        styles["Body"],
    )
)

story += section("Experience")
experience = [
    (
        "Co-Founder & Technical Lead",
        "SchoolOS AI - Lahore",
        "Aug 2026 - Present",
        [
            "Lead technical architecture, development, automated testing and deployment for a multi-school platform in Pakistan (pilot in preparation), working with Co-Founder & Product Lead <link href='https://aazibshahbaz.me' color='#B53D22'>Muhammad Aazib Shahbaz</link>.",
            "Built admissions, attendance with fingerprint devices, timetable, diary, PKR fees and challans, results, parent/student portals, and an AI assistant in English, Urdu and Roman Urdu.",
            "Configured multi-school PostgreSQL row-level security policies, role-based access, Super Admin console, nightly encrypted backups and error monitoring.",
        ],
    ),
    (
        "Co-Founder & Product Lead",
        "SkyBizz Technologies - Lahore",
        "Aug 2026 - Present",
        [
            "Gathered requirements from trading businesses and designed daily ERP workflows—bills, customer ledger (khata), petty cash, GRN and rate list—using the names staff already use.",
            "Set owner-first business rules (owner-only bill price edits, credit approvals, cost and profit visibility; solo-owner operation) and cut unused scope to keep screens simple.",
            "Defined the SkyBizz Cloud scope register, online-first pilot and business-type packs, and verified each Desktop release against real business use with Technical Lead <link href='https://aazibshahbaz.me' color='#B53D22'>Muhammad Aazib Shahbaz</link>.",
        ],
    ),
    (
        "Customer Service Sales Representative",
        "Pakistan Law Bot - Pixel PK",
        "Jan 2026 - Nov 2026",
        ["Supported Pakistan LawBot customers and maintained lead records in CRM and Google Sheets."],
    ),
    (
        "Educational Consultant",
        "Four partner schools, Lahore",
        "Jan 2024 - Present",
        [
            "Coordinate school registration, BISE Lahore affiliation and 9th and 10th grade admissions across four institutions."
        ],
    ),
    (
        "Account Manager",
        "Unique Science Academy - Shama Chapter",
        "Jul 2024 - Dec 2025",
        ["Managed academy accounts, administration and institutional records."],
    ),
]
for title, org, dates, bullets in experience:
    block = [role_row(title, org, dates)] + [
        Paragraph(f"- {bullet}", styles["ResumeBullet"]) for bullet in bullets
    ]
    story.append(KeepTogether(block))

story += section("Selected Projects")
projects = [
    (
        "BuildCalcs - buildcalcs.app (Live public product)",
        "Next.js, TypeScript, Cloudflare Pages and D1, Vitest, Playwright",
        f"{BC['calculators']} free DIY calculators and {BC['guides']} guides with ft-in/metric modes and printable shopping lists; {BC['unitTestsFormatted']} unit tests, {BC['e2eTests']} E2E tests, {BC['axeViolations']} axe violations, Mobile Lighthouse Perf {BC['lighthouseMobilePerfRange']} & A11y/BP/SEO {BC['lighthouseMobileOtherScore']} ({BC['lighthouseAuditDate']}).",
    ),
    (
        "SchoolOS AI - schoolosai.com (Pilot in preparation)",
        "Next.js, TypeScript, Supabase (PostgreSQL RLS), Vercel",
        "Multi-school management platform in pilot preparation (public site at schoolosai.com) with PKR challans, biometric attendance, portals, and an English/Urdu/Roman Urdu AI assistant.",
    ),
    (
        "SkyBizz ERP - Desktop and Cloud (Desktop commercial · Cloud in development)",
        "Product Strategy, Requirements, Electron, Next.js, PostgreSQL (RLS)",
        "SkyBizz Desktop (commercial Windows ERP on sale, in use with multiple businesses) and SkyBizz Cloud (multi-business cloud ERP in active development for distributors, wholesalers and retailers).",
    ),
    (
        "buildcalcs npm package and Academic Projects",
        f"JavaScript (npm v{NPM_PKG['version']}), Python, FastAPI, DistilBERT, SQL",
        f"Standalone zero-dependency JS subset of {NPM_PKG['estimatorCount']} estimators on npm, plus a FastAPI DistilBERT sentiment classifier and a 3NF SQL library database.",
    ),
]
for title, tech, result in projects:
    story.append(
        KeepTogether(
            [
                role_row(title, tech, ""),
                Paragraph(f"- {result}", styles["ResumeBullet"]),
            ]
        )
    )

story += section("Education and Research")
education = Table(
    [
        [
            Paragraph(
                "<b>BS Software Engineering</b> — <font color='#55534E'>University of Management and Technology (UMT), Lahore</font>",
                styles["Body"],
            ),
            Paragraph("Oct 2024 - Present", styles["Meta"]),
        ],
        [
            Paragraph(
                "<b>ICS (Physics)</b> — <font color='#55534E'>Crescent Model Higher Secondary School</font>",
                styles["Body"],
            ),
            Paragraph("Aug 2022 - Apr 2024", styles["Meta"]),
        ],
    ],
    colWidths=[142 * mm, 40 * mm],
)
education.setStyle(
    TableStyle(
        [
            ("VALIGN", (0, 0), (-1, -1), "TOP"),
            ("LEFTPADDING", (0, 0), (-1, -1), 0),
            ("RIGHTPADDING", (0, 0), (-1, -1), 0),
            ("TOPPADDING", (0, 0), (-1, -1), 0.5),
            ("BOTTOMPADDING", (0, 0), (-1, -1), 1.5),
        ]
    )
)
story.append(education)
story.append(
    Paragraph(
        "<b>Course research:</b> Effect of Incomplete Requirements on Software Quality - co-authored with Arbab Rasool and formatted to the IJSRP double-column template.",
        styles["Small"],
    )
)

doc = SimpleDocTemplate(
    str(OUTPUT),
    pagesize=A4,
    rightMargin=14 * mm,
    leftMargin=14 * mm,
    topMargin=10.5 * mm,
    bottomMargin=10 * mm,
    title="Abubaker Chughtai - Resume",
    author="Abubaker Chughtai",
)
doc.build(story)
print(OUTPUT)
