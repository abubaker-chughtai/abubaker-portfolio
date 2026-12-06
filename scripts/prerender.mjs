import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { createServer } from "vite";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BUILD_TIME = new Date().toISOString().replace(/\.\d{3}Z$/, "+00:00");
const DIST_DIR = path.resolve(__dirname, "../dist");

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function buildHeadMarkup(meta) {
  return `<!--HEAD_START-->
    <title>${escapeHtml(meta.title)}</title>
    <meta name="description" content="${escapeHtml(meta.description)}" />
    <link rel="preload" as="image" href="${escapeHtml(meta.preloadImage.href)}" type="${escapeHtml(meta.preloadImage.type)}" fetchpriority="high" />
    <link rel="canonical" href="${escapeHtml(meta.canonical)}" />
    <link rel="alternate" hreflang="en" href="${escapeHtml(meta.canonical)}" />
    <link rel="alternate" hreflang="x-default" href="${escapeHtml(meta.canonical)}" />
    <meta property="og:title" content="${escapeHtml(meta.title)}" />
    <meta property="og:description" content="${escapeHtml(meta.description)}" />
    <meta property="og:type" content="${escapeHtml(meta.ogType)}" />
    <meta property="og:locale" content="en_PK" />
    <meta property="og:site_name" content="Abubaker Chughtai" />
    <meta property="og:url" content="${escapeHtml(meta.canonical)}" />
    <meta property="og:image" content="${escapeHtml(meta.ogImage)}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="${escapeHtml(meta.ogAlt)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(meta.title)}" />
    <meta name="twitter:description" content="${escapeHtml(meta.description)}" />
    <meta name="twitter:image" content="${escapeHtml(meta.ogImage)}" />
    <meta name="twitter:image:alt" content="${escapeHtml(meta.ogAlt)}" />
    <script type="application/ld+json">${JSON.stringify(meta.jsonLd)}</script>
    <!--HEAD_END-->`;
}

const ROUTES = [
  {
    route: "/",
    outFile: path.join(DIST_DIR, "index.html"),
    meta: {
      title: "Abubaker Chughtai — Full-Stack Developer",
      description:
        "Full-stack developer in Lahore building SchoolOS AI and BuildCalcs with Next.js, TypeScript, Supabase, and PostgreSQL. BSSE at UMT.",
      canonical: "https://abubakerchughtai.me/",
      ogType: "website",
      ogImage: "https://abubakerchughtai.me/og/home.png",
      ogAlt: "Abubaker Chughtai — Full-stack developer building SchoolOS AI and BuildCalcs",
      preloadImage: { href: "/abubaker-profile.webp", type: "image/webp" },
      jsonLd: {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "ProfilePage",
            "@id": "https://abubakerchughtai.me/#profile-page",
            url: "https://abubakerchughtai.me/",
            name: "Abubaker Chughtai — Full-Stack Developer",
            description:
              "Full-stack developer in Lahore building SchoolOS AI and BuildCalcs with Next.js, TypeScript, Supabase, and PostgreSQL.",
            inLanguage: "en-PK",
            dateModified: BUILD_TIME,
            mainEntity: { "@id": "https://abubakerchughtai.me/#person" },
            isPartOf: { "@id": "https://abubakerchughtai.me/#website" },
          },
          {
            "@type": "WebSite",
            "@id": "https://abubakerchughtai.me/#website",
            url: "https://abubakerchughtai.me/",
            name: "Abubaker Chughtai",
            alternateName: "Hafiz Muhammad Abubakar Chughtai",
            inLanguage: "en-PK",
            publisher: { "@id": "https://abubakerchughtai.me/#person" },
          },
          {
            "@type": "Person",
            "@id": "https://abubakerchughtai.me/#person",
            name: "Abubaker Chughtai",
            alternateName: "Hafiz Muhammad Abubakar Chughtai",
            url: "https://abubakerchughtai.me/",
            image: {
              "@type": "ImageObject",
              url: "https://abubakerchughtai.me/abubaker-profile.webp",
              width: 1024,
              height: 1024,
            },
            jobTitle: "Full-Stack Developer & Co-Founder of SchoolOS AI",
            description:
              "Full-stack developer and BS Software Engineering student at UMT Lahore. Co-founder and technical lead of SchoolOS AI, co-founder of SkyBizz Technologies, and builder of BuildCalcs.",
            email: "mailto:mabubakerchughtai120@gmail.com",
            telephone: "+92-323-1011927",
            address: {
              "@type": "PostalAddress",
              addressLocality: "Lahore",
              addressRegion: "Punjab",
              addressCountry: "PK",
            },
            alumniOf: {
              "@type": "CollegeOrUniversity",
              name: "University of Management and Technology",
              alternateName: "UMT Lahore",
              description: "BS Software Engineering",
            },
            worksFor: [
              {
                "@type": "Organization",
                name: "SchoolOS AI",
                url: "https://www.schoolosai.com",
              },
              {
                "@type": "Organization",
                name: "SkyBizz Technologies",
              },
            ],
            knowsAbout: [
              "Next.js",
              "TypeScript",
              "React",
              "Supabase",
              "PostgreSQL",
              "Row-Level Security",
              "Cloudflare Pages",
              "Cloudflare D1",
              "Vitest",
              "Playwright",
              "Technical SEO",
              "Python",
              "FastAPI",
            ],
            sameAs: [
              "https://www.linkedin.com/in/abubaker-chughtai-a386aa337",
              "https://github.com/abubaker-chughtai",
              "https://buildcalcs.app/author/abubaker-chughtai/",
              "https://www.npmjs.com/package/buildcalcs",
              "https://www.facebook.com/share/18eg42Yd5H/",
              "https://www.instagram.com/abubakerchughtai07",
            ],
          },
        ],
      },
    },
  },
  {
    route: "/work/buildcalcs/",
    outFile: path.join(DIST_DIR, "work/buildcalcs/index.html"),
    meta: {
      title: "BuildCalcs Case Study — Abubaker Chughtai",
      description:
        "How I built BuildCalcs: 36 free DIY material calculators in Next.js and TypeScript with 853 unit tests, 102 Playwright tests, and Lighthouse 97–100.",
      canonical: "https://abubakerchughtai.me/work/buildcalcs/",
      ogType: "article",
      ogImage: "https://abubakerchughtai.me/og/work-buildcalcs.png",
      ogAlt: "BuildCalcs Case Study by Abubaker Chughtai",
      preloadImage: { href: "/images/work/buildcalcs-desktop.avif", type: "image/avif" },
      jsonLd: {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "CreativeWork",
            "@id": "https://abubakerchughtai.me/work/buildcalcs/#case-study",
            url: "https://abubakerchughtai.me/work/buildcalcs/",
            name: "BuildCalcs — Free DIY Material Calculators (Case Study)",
            headline: "BuildCalcs — Free DIY Material Calculators",
            description:
              "Engineering case study of BuildCalcs: 36 home-improvement material calculators built with Next.js, TypeScript, Cloudflare Pages and D1, 853 unit tests, and 102 Playwright tests.",
            dateModified: BUILD_TIME,
            inLanguage: "en-PK",
            author: {
              "@type": "Person",
              "@id": "https://abubakerchughtai.me/#person",
              name: "Abubaker Chughtai",
              url: "https://abubakerchughtai.me/",
            },
            about: { "@id": "https://buildcalcs.app/#software" },
          },
          {
            "@type": "SoftwareApplication",
            "@id": "https://buildcalcs.app/#software",
            name: "BuildCalcs",
            url: "https://buildcalcs.app",
            applicationCategory: "UtilitiesApplication",
            operatingSystem: "Web",
            description:
              "Free website with 36 home-improvement calculators with feet-and-inches input, metric mode, and printable shopping lists.",
            author: {
              "@type": "Person",
              name: "Abubaker Chughtai",
              url: "https://abubakerchughtai.me/",
            },
            offers: {
              "@type": "Offer",
              price: "0",
              priceCurrency: "USD",
            },
          },
        ],
      },
    },
  },
  {
    route: "/work/schoolos-ai/",
    outFile: path.join(DIST_DIR, "work/schoolos-ai/index.html"),
    meta: {
      title: "SchoolOS AI Case Study — Abubaker Chughtai",
      description:
        "How I built SchoolOS AI: multi-school SaaS in Next.js, TypeScript, and Supabase PostgreSQL with RLS, PKR challans, and an Urdu/English AI assistant.",
      canonical: "https://abubakerchughtai.me/work/schoolos-ai/",
      ogType: "article",
      ogImage: "https://abubakerchughtai.me/og/work-schoolos-ai.png",
      ogAlt: "SchoolOS AI Case Study by Abubaker Chughtai",
      preloadImage: { href: "/images/work/schoolos-desktop.avif", type: "image/avif" },
      jsonLd: {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "CreativeWork",
            "@id": "https://abubakerchughtai.me/work/schoolos-ai/#case-study",
            url: "https://abubakerchughtai.me/work/schoolos-ai/",
            name: "SchoolOS AI — School Management Platform (Case Study)",
            headline: "SchoolOS AI — School Management Platform",
            description:
              "Engineering case study of SchoolOS AI: multi-school management platform for private schools in Pakistan built with Next.js, TypeScript, and Supabase PostgreSQL with Row-Level Security.",
            dateModified: BUILD_TIME,
            inLanguage: "en-PK",
            author: {
              "@type": "Person",
              "@id": "https://abubakerchughtai.me/#person",
              name: "Abubaker Chughtai",
              url: "https://abubakerchughtai.me/",
            },
            about: { "@id": "https://www.schoolosai.com/#software" },
          },
          {
            "@type": "SoftwareApplication",
            "@id": "https://www.schoolosai.com/#software",
            name: "SchoolOS AI",
            url: "https://www.schoolosai.com",
            applicationCategory: "BusinessApplication",
            operatingSystem: "Web",
            description:
              "Multi-school management platform for private schools in Pakistan covering admissions, biometric attendance, PKR fee challans, portals, and an English/Urdu/Roman Urdu AI assistant.",
            creator: {
              "@type": "Person",
              name: "Abubaker Chughtai",
              url: "https://abubakerchughtai.me/",
            },
          },
        ],
      },
    },
  },
];

const server = await createServer({
  appType: "custom",
  server: { middlewareMode: true },
});

try {
  const { default: App } = await server.ssrLoadModule("/src/App.jsx");
  const baseTemplate = await readFile(path.join(DIST_DIR, "index.html"), "utf8");

  if (!baseTemplate.includes('<div id="root"></div>')) {
    throw new Error("Prerender target <div id=\"root\"></div> was not found in dist/index.html");
  }

  const headBlockRegex = /<!--HEAD_START-->[\s\S]*?<!--HEAD_END-->/;
  if (!headBlockRegex.test(baseTemplate)) {
    throw new Error("HEAD_START / HEAD_END markers were not found in dist/index.html");
  }

  for (const item of ROUTES) {
    const appHtml = renderToString(createElement(App, { initialPath: item.route }));
    const headHtml = buildHeadMarkup(item.meta);

    const finalHtml = baseTemplate
      .replace(headBlockRegex, headHtml)
      .replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);

    await mkdir(path.dirname(item.outFile), { recursive: true });
    await writeFile(item.outFile, finalHtml, "utf8");
    console.log(`Prerendered ${item.route} -> ${path.relative(DIST_DIR, item.outFile)}`);
  }
} finally {
  await server.close();
}
