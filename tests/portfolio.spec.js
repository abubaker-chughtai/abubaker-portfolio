import fs from "node:fs";
import path from "node:path";
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const METRICS = JSON.parse(
  fs.readFileSync(path.resolve("src/data/metrics.json"), "utf8"),
);
const BC = METRICS.buildcalcs;
const POS = METRICS.positioning;

const STALE_METRICS = [
  "41 guides",
  "41 how-to guides",
  "1,129",
  "1,151",
  "147 E2E",
  "147 end-to-end",
  "151 E2E",
  "151 Playwright",
  "2,330",
  "2,503",
  "96–100",
  "undefined",
];

const FORBIDDEN_ABSOLUTE_CLAIMS = [
  "is a guarantee",
  "guarantees tenant",
  "ever lost",
  "one school never sees another",
  "powering both buildcalcs.app and the open-source",
];

const ROUTES = [
  "/",
  "/work/schoolos-ai/",
  "/work/buildcalcs/",
  "/work/skybizz/",
  "/notes/",
  "/notes/how-tests-keep-48-calculators-honest/",
  "/notes/keeping-every-schools-data-separate/",
  "/resume.html",
];
const WIDTHS = [320, 375, 414, 768, 1024, 1280, 1366, 1920];

test.describe("Portfolio Prerendering, Roles, SEO & Assets", () => {
  test("every route returns HTTP 200 with prerendered HTML, valid SEO tags, corrected roles, and zero Google Fonts", async ({
    request,
    page,
  }) => {
    for (const route of ROUTES) {
      const res = await request.get(route);
      expect(res.status(), `${route} status`).toBe(200);
      const html = await res.text();

      expect(html).not.toContain("fonts.googleapis.com");
      expect(html).not.toContain("fonts.gstatic.com");
      expect(html.toLowerCase()).not.toContain("lead product and engineering");
      expect(html.toLowerCase()).not.toContain("lead its product and technical work");

      for (const stale of STALE_METRICS) {
        expect(html, `${route} has no stale metric "${stale}"`).not.toContain(stale);
      }
      for (const forbidden of FORBIDDEN_ABSOLUTE_CLAIMS) {
        expect(html.toLowerCase(), `${route} has no overclaim "${forbidden}"`).not.toContain(forbidden);
      }

      const titleMatch = html.match(/<title>([^<]+)<\/title>/);
      expect(titleMatch, `${route} has <title>`).toBeTruthy();
      const decodedTitle = titleMatch[1].replace(/&amp;/g, "&");
      expect(decodedTitle.length, `${route} title <= 60 chars (${decodedTitle})`).toBeLessThanOrEqual(60);

      const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]+)"/i);
      expect(descMatch, `${route} has meta description`).toBeTruthy();
      const decodedDesc = descMatch[1].replace(/&amp;/g, "&");
      expect(decodedDesc.length, `${route} description >= 70 chars`).toBeGreaterThanOrEqual(70);
      expect(decodedDesc.length, `${route} description <= 160 chars`).toBeLessThanOrEqual(160);

      expect(html).toContain('rel="canonical"');
      expect(html).toContain('property="og:image"');

      const ogMatch = html.match(/property="og:image"\s+content="https:\/\/abubakerchughtai\.me([^"]+)"/);
      expect(ogMatch, `${route} OG image URL`).toBeTruthy();
      const ogRes = await request.get(ogMatch[1]);
      expect(ogRes.status(), `${ogMatch[1]} returns 200`).toBe(200);
    }

    const homeHtml = await (await request.get("/")).text();
    const googleVerifications = homeHtml.match(/name="google-site-verification"/g) || [];
    expect(googleVerifications.length).toBe(3);
    expect(homeHtml).toContain("Taking on freelance builds · Open to engineering roles");
    expect(homeHtml.replace(/<[^>]+>/g, "")).toContain(POS.heroHeadline);
    expect(homeHtml).toContain(POS.roleTitle.replace(/&/g, "&amp;"));
    expect(homeHtml).not.toContain("&amp;amp;");

    const jsonLdMatch = homeHtml.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
    expect(jsonLdMatch, "home JSON-LD present").toBeTruthy();
    const homeSchema = JSON.parse(jsonLdMatch[1]);
    const person = homeSchema["@graph"].find((n) => n["@type"] === "Person");
    expect(person, "Person schema node exists").toBeTruthy();
    expect(person.jobTitle).toContain(POS.roleTitle);
    expect(person.jobTitle).toContain("Co-Founder & Technical Lead, SchoolOS AI");
    expect(person.jobTitle).toContain("Co-Founder & Product Lead, SkyBizz Technologies");
    expect(person.alumniOf).toBeUndefined();
    expect(person.affiliation?.name).toBe("University of Management and Technology");
    expect(person.affiliation?.description.toLowerCase()).toContain("currently enrolled");

    // Case study prerendered static HTML checks
    const soHtml = await (await request.get("/work/schoolos-ai/")).text();
    expect(soHtml).toContain("SchoolOS AI — School Management Platform");
    expect(soHtml).toContain("Technical challenges &amp; solutions");
    expect(soHtml).toContain("Current status &amp; readiness");
    expect(soHtml).toContain("Public product preview");
    expect(soHtml).not.toContain("Outcome with numbers");
    expect(soHtml).toContain("aazibshahbaz.me");

    const bcHtml = await (await request.get("/work/buildcalcs/")).text();
    expect(bcHtml).toContain(`${BC.calculators} free`);
    expect(bcHtml).toContain(`${BC.guides} guides`);
    expect(bcHtml).toContain(BC.unitTestsFormatted);
    expect(bcHtml).toContain(`${BC.unitTestFiles} files`);
    expect(bcHtml).toContain(`${BC.gscIndexedUrls} indexed URLs`);
    expect(bcHtml).toContain(`Performance ${BC.lighthouseMobilePerfRange}`);
    expect(bcHtml).toContain(`${BC.formulaAuditDate}`);
    expect(bcHtml).toContain(`${BC.e2eTests}`);
    expect(bcHtml).not.toContain("1,116");
    expect(bcHtml).toContain("buildcalcs-diagram-desktop");
    expect(bcHtml).toContain('"@type":"BreadcrumbList"');
    expect(bcHtml).toContain('"@type":"SoftwareSourceCode"');
    expect(bcHtml).toContain("https://github.com/abubaker-chughtai/buildcalcs-js");

    const resumeHtml = await (await request.get("/resume.html")).text();
    expect(resumeHtml).toContain(POS.roleTitle.replace(/&/g, "&amp;"));
    expect(resumeHtml).not.toContain("&amp;amp;");
    await page.goto("/resume.html");
    const resumeVisibleText = await page.locator("main").innerText();
    expect(resumeVisibleText).toContain(POS.roleTitle);
    expect(resumeVisibleText).toContain(METRICS.schoolos.status);
    for (const token of [
      String(BC.calculators),
      String(BC.guides),
      BC.unitTestsFormatted,
      String(BC.e2eTests),
      BC.lighthouseMobilePerfRange,
      BC.lighthouseAuditDate,
    ]) {
      expect(resumeVisibleText, `/resume.html visible text contains ${token}`).toContain(token);
    }

    const sbHtml = await (await request.get("/work/skybizz/")).text();
    expect(sbHtml).toContain("SkyBizz · ERP for trading businesses");
    expect(sbHtml).toContain("SkyBizz Desktop");
    expect(sbHtml).toContain("SkyBizz Cloud");
    expect(sbHtml).toContain("Sample data");
    expect(sbHtml).toContain("skybizz-desktop-dashboard.webp");
    expect(sbHtml).toContain("skybizz-desktop-new-sale.webp");
    expect(sbHtml).toContain("skybizz-desktop-reports.webp");
    expect(sbHtml).toContain("skybizz-desktop-new-grn.webp");
    expect(sbHtml).toContain("SkyBizz Desktop v1.0.3, sample screen");
    expect(sbHtml).toContain("no shared production infrastructure");
    expect(sbHtml).toContain("https://aazibshahbaz.me/work/skybizz-desktop");
    expect(sbHtml).toContain("https://aazibshahbaz.me/work/skybizz-cloud");
    expect(sbHtml).toContain('"@type":"BreadcrumbList"');
    expect(sbHtml).toContain('href="/images/work/skybizz-desktop-dashboard.avif"');

    const notesHtml = await (await request.get("/notes/")).text();
    expect(notesHtml).toContain('"@type":"BreadcrumbList"');
    expect(notesHtml).toContain("How 1,100+ Tests Keep 48 Calculators Honest");
    expect(notesHtml).toContain("Keeping Every School");
    expect(notesHtml).toContain("/notes/how-tests-keep-48-calculators-honest/");
    expect(notesHtml).toContain("/notes/keeping-every-schools-data-separate/");

    for (const articleRoute of [
      "/notes/how-tests-keep-48-calculators-honest/",
      "/notes/keeping-every-schools-data-separate/",
    ]) {
      const aHtml = await (await request.get(articleRoute)).text();
      expect(aHtml).toContain('"@type":"Article"');
      expect(aHtml).toContain('"@type":"BreadcrumbList"');
      expect(aHtml).toContain('"datePublished":"2026-12-14"');
      expect(aHtml).toContain("Back to notes");
    }

    const sitemapXml = await (await request.get("/sitemap.xml")).text();
    expect(sitemapXml).toContain("https://abubakerchughtai.me/work/skybizz/");
    expect(sitemapXml).toContain("https://abubakerchughtai.me/notes/");
    expect(sitemapXml).toContain("https://abubakerchughtai.me/notes/how-tests-keep-48-calculators-honest/");
    expect(sitemapXml).toContain("https://abubakerchughtai.me/notes/keeping-every-schools-data-separate/");
    expect((await request.get("/Abubaker-Chughtai-Resume.pdf")).status()).toBe(200);
    expect((await request.get("/robots.txt")).status()).toBe(200);
  });

  test("/resume and /resume/ return 301 to /resume.html and unknown URLs return 404 with custom noindex page", async ({
    request,
    page,
  }) => {
    for (const oldPath of ["/resume", "/resume/"]) {
      const res = await request.get(oldPath, { maxRedirects: 0 });
      expect(res.status(), `${oldPath} status`).toBe(301);
      expect(res.headers()["location"]).toBe("/resume.html");
    }

    const ogOldRes = await request.get("/og-image.jpg", { maxRedirects: 0 });
    expect(ogOldRes.status()).toBe(301);
    expect(ogOldRes.headers()["location"]).toBe("/og/home.png");

    const notFoundRes = await request.get("/this-does-not-exist");
    expect(notFoundRes.status()).toBe(404);
    const notFoundHtml = await notFoundRes.text();
    expect(notFoundHtml).toContain('<meta name="robots" content="noindex"');
    expect(notFoundHtml).not.toContain("index, follow");
    expect(notFoundHtml).toContain("Page not found.");

    const navRes = await page.goto("/this-does-not-exist");
    expect(navRes.status()).toBe(404);
    await expect(page.getByRole("heading", { level: 1, name: "Page not found." })).toBeVisible();
    await expect(page.locator("h1")).toHaveCount(1);

    const recoveryNav = page.getByRole("navigation", { name: "Recovery navigation" });
    await expect(recoveryNav.getByRole("link", { name: "Home" })).toHaveAttribute("href", "/");
    await expect(recoveryNav.getByRole("link", { name: "Work" })).toHaveAttribute("href", "/#work");
    await expect(recoveryNav.getByRole("link", { name: "Notes" })).toHaveAttribute("href", "/notes/");
    await expect(recoveryNav.getByRole("link", { name: "Contact" })).toHaveAttribute("href", "/#contact");
  });

  test("every internal link resolves to 200 and co-founder links point to valid aazibshahbaz.me pages", async ({
    page,
    request,
  }) => {
    const allowedAazibUrls = new Set([
      "https://aazibshahbaz.me",
      "https://aazibshahbaz.me/",
      "https://aazibshahbaz.me/work/schoolos-ai",
      "https://aazibshahbaz.me/work/skybizz-desktop",
      "https://aazibshahbaz.me/work/skybizz-cloud",
    ]);
    const seenInternalPaths = new Set();
    let totalAazibLinks = 0;

    for (const route of ROUTES) {
      await page.goto(route);
      const hrefs = await page.evaluate(() =>
        Array.from(document.querySelectorAll("a[href]")).map((a) => a.getAttribute("href")),
      );
      for (const href of hrefs) {
        if (!href || href.startsWith("mailto:") || href.startsWith("tel:") || href.startsWith("#")) {
          continue;
        }
        if (href.includes("aazibshahbaz.me")) {
          expect(allowedAazibUrls.has(href), `valid Aazib URL: ${href}`).toBe(true);
          totalAazibLinks += 1;
        } else if (href.startsWith("/")) {
          const cleanPath = href.split("#")[0] || "/";
          seenInternalPaths.add(cleanPath);
        }
      }
    }

    expect(totalAazibLinks).toBeGreaterThanOrEqual(6);
    for (const internalPath of seenInternalPaths) {
      const res = await request.get(internalPath);
      expect(res.status(), `internal path ${internalPath} returns 200`).toBe(200);
    }
  });
});

test.describe("Hero, Work Order & Responsive Widths", () => {
  for (const [w, h] of [
    [1920, 1080],
    [1536, 640],
    [1366, 768],
    [1280, 800],
    [768, 1024],
    [375, 812],
  ]) {
    test(`Hero masthead fills viewport and fits above the fold at ${w}x${h} without 'internship' or broken 'real-world'`, async ({
      page,
    }) => {
      await page.setViewportSize({ width: w, height: h });
      await page.goto("/");

      const heroText = await page.locator("section#top").innerText();
      expect(heroText.toLowerCase()).not.toContain("internship");

      const contactText = await page.locator("section#contact").innerText();
      expect(contactText.toLowerCase()).toContain("internships");

      const nonBreakingRects = await page.locator("section#top h1 span").evaluate((el) => {
        const range = document.createRange();
        range.selectNodeContents(el);
        return range.getClientRects().length;
      });
      expect(nonBreakingRects, `'real-world' stays unbroken at ${w}x${h}`).toBe(1);

      for (const locator of [
        page.getByRole("heading", {
          level: 1,
          name: /I build reliable software for real-world workflows/i,
        }),
        page.getByText("Taking on freelance builds · Open to engineering roles"),
        page.getByRole("link", { name: /See my work/i }),
        page.getByRole("link", { name: /Contact me/i }),
        page.getByRole("link", { name: /Download resume/i }),
      ]) {
        await expect(locator).toBeVisible();
        const box = await locator.boundingBox();
        expect(box, "element has bounding box").toBeTruthy();
        expect(box.y + box.height, `element bottom <= ${h}px at ${w}x${h}`).toBeLessThanOrEqual(h);
      }

      const headerContact = page.locator("header").getByRole("link", { name: "Contact" });
      await expect(headerContact).toBeVisible();
      const hcBox = await headerContact.boundingBox();
      expect(hcBox.x + hcBox.width, `header Contact button stays inside ${w}px width`).toBeLessThanOrEqual(w);

      if (w >= 1024) {
        const portrait = page.locator("section#top figure img");
        await expect(portrait).toBeVisible();
        const pBox = await portrait.boundingBox();
        expect(pBox.width, `desktop portrait width 320-380px at ${w}x${h}`).toBeGreaterThanOrEqual(320);
        expect(pBox.width, `desktop portrait width 320-380px at ${w}x${h}`).toBeLessThanOrEqual(380);
        expect(pBox.y + pBox.height, `portrait fits above fold at ${w}x${h}`).toBeLessThanOrEqual(h);
      }

      const workBox = await page.locator("section#work").boundingBox();
      expect(workBox, "Selected Work section has bounding box").toBeTruthy();
      expect(workBox.y, `Selected Work starts after ${h}px fold at ${w}x${h}`).toBeGreaterThanOrEqual(
        h - 1,
      );
    });
  }

  test("compact mobile viewport (320x568) lets Hero expand naturally without clipping CTAs or horizontal overflow", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 320, height: 568 });
    await page.goto("/");

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);

    const heroBox = await page.locator("section#top").boundingBox();
    expect(heroBox.height).toBeGreaterThan(568 - 65);

    for (const ctaName of [/See my work/i, /Contact me/i, /Download resume/i]) {
      const link = page.getByRole("link", { name: ctaName });
      await link.scrollIntoViewIfNeeded();
      await expect(link).toBeVisible();
    }
  });

  test("Selected Work cards, compact Other work list, Engineering notes block, and product images render cleanly", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(page.locator("section#work h2")).toHaveText("Selected Work");
    const headings = await page.locator("section#work article h3").allInnerTexts();
    expect(headings).toHaveLength(4);
    expect(headings[0]).toContain("BuildCalcs — Free DIY Material Calculators");
    expect(headings[1]).toContain("SchoolOS AI");
    expect(headings[2]).toContain("SkyBizz — ERP for Trading Businesses");
    expect(headings[3]).toContain("buildcalcs — Open-Source npm Package");

    const buildcalcsCard = page.locator("section#work article").nth(0);
    const buildcalcsText = await buildcalcsCard.innerText();
    expect(buildcalcsText).toContain(`${BC.calculators} calculators and ${BC.guides} guides`);
    await expect(buildcalcsCard.getByText("Live public product", { exact: true })).toBeVisible();
    for (const evidence of [
      `${BC.calculators} calculators · ${BC.guides} guides`,
      `${BC.unitTestsFormatted} unit · ${BC.e2eTests} E2E tests`,
      `Mobile Perf ${BC.lighthouseMobilePerfRange} · A11y/BP/SEO ${BC.lighthouseMobileOtherScore}`,
    ]) {
      await expect(buildcalcsCard.getByText(evidence, { exact: true })).toBeVisible();
    }

    const otherWorkText = await page.locator("section#work").innerText();
    expect(otherWorkText).toContain("Other work");
    expect(otherWorkText).toContain("Full-Stack Sentiment Analysis");
    expect(otherWorkText).toContain("LibTrack — Library Management Database");
    expect(otherWorkText).not.toMatch(/\bclicks\b/i);

    const notesSectionText = await page.locator("section#notes").innerText();
    expect(notesSectionText).toContain("Engineering notes");
    expect(notesSectionText).toContain("How 1,100+ Tests Keep 48 Calculators Honest");
    expect(notesSectionText).toContain("Keeping Every School's Data Separate in SchoolOS AI");

    for (const route of ["/", "/work/buildcalcs/", "/work/skybizz/"]) {
      await page.goto(route);
      await page.evaluate(async () => {
        document.querySelectorAll('img[loading="lazy"]').forEach((img) => {
          img.loading = "eager";
        });
        await Promise.all(
          Array.from(document.images).map((img) =>
            img.complete ? Promise.resolve() : img.decode().catch(() => {}),
          ),
        );
      });
      const broken = await page.evaluate(() =>
        Array.from(document.images)
          .filter((img) => !img.complete || img.naturalWidth === 0)
          .map((img) => img.src),
      );
      expect(broken, `broken images on ${route}`).toEqual([]);
      if (route === "/work/buildcalcs/") {
        const mainText = await page.locator("main").innerText();
        expect(mainText).not.toMatch(/\bclicks\b/i);
      }
    }
  });

  test("every page has exactly one H1 and availability dot is green in light and dark themes", async ({
    page,
  }) => {
    for (const route of [...ROUTES.filter((r) => r !== "/resume.html"), "/this-does-not-exist"]) {
      await page.goto(route);
      await expect(page.locator("h1"), `${route} H1 count`).toHaveCount(1);
    }

    // Even when the command menu is open, the document keeps a single H1
    await page.goto("/");
    await expect(page.locator("html.js-ready")).toBeAttached();
    await page.keyboard.press("Control+k");
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.getByRole("heading", { level: 2, name: "Command Menu" })).toBeVisible();
    await page.keyboard.press("Escape");

    // Light theme green dot
    const lightDotColor = await page
      .getByTestId("availability-dot")
      .evaluate((el) => getComputedStyle(el).backgroundColor);
    expect(lightDotColor).toBe("rgb(21, 128, 61)");

    // Dark theme green dot
    await page.getByRole("button", { name: /Switch to dark theme/i }).click();
    const darkDotColor = await page
      .getByTestId("availability-dot")
      .evaluate((el) => getComputedStyle(el).backgroundColor);
    expect(darkDotColor).toBe("rgb(34, 197, 94)");
  });

  test("no horizontal scroll across 320, 375, 414, 768, 1024, 1280, 1366, and 1920 px on all routes", async ({
    page,
  }) => {
    for (const route of [...ROUTES, "/this-does-not-exist"]) {
      await page.goto(route);
      for (const width of WIDTHS) {
        await page.setViewportSize({ width, height: 820 });
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth - window.innerWidth,
        );
        expect(overflow, `${route} at ${width}px has zero horizontal overflow`).toBeLessThanOrEqual(0);
      }
    }
  });
});

test.describe("Accessibility (axe 0 violations in Light and Dark)", () => {
  for (const theme of ["light", "dark"]) {
    for (const route of [...ROUTES, "/this-does-not-exist"]) {
      test(`axe 0 violations on ${route} in ${theme} theme`, async ({ page }) => {
        await page.addInitScript((t) => {
          localStorage.setItem("portfolio-theme", t);
        }, theme);
        await page.setViewportSize({ width: 1280, height: 800 });
        await page.goto(route);
        await page.evaluate(() => {
          document.querySelectorAll(".nb-reveal").forEach((el) => el.classList.add("is-visible"));
        });
        const results = await new AxeBuilder({ page }).analyze();
        expect(results.violations, JSON.stringify(results.violations, null, 2)).toEqual([]);
      });
    }
  }
});

test.describe("Keyboard Command Menu, Theme Persistence & Contact Form", () => {
  test("command menu opens with Ctrl+K, navigates to SkyBizz case study, and closes on Escape", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(page.locator("html.js-ready")).toBeAttached();
    await page.keyboard.press("Control+k");

    const combobox = page.getByRole("combobox", { name: /Search sections/i });
    await expect(combobox).toBeVisible();
    await expect(combobox).toBeFocused();

    await page.keyboard.type("SkyBizz");
    await page.keyboard.press("Enter");

    await expect(page).toHaveURL(/\/work\/skybizz\/$/);
    await expect(
      page.getByRole("heading", { level: 1, name: /SkyBizz · ERP for trading businesses/i }),
    ).toBeVisible();

    await page.keyboard.press("Control+k");
    await expect(combobox).toBeVisible();
    const modalAxe = await new AxeBuilder({ page }).analyze();
    expect(modalAxe.violations).toEqual([]);
    await page.keyboard.press("Escape");
    await expect(combobox).toBeHidden();
  });

  test("theme toggle switches between light and dark and persists across reload", async ({
    page,
  }) => {
    await page.goto("/");
    const initialTheme = await page.evaluate(() => document.documentElement.dataset.theme);
    const expectedNext = initialTheme === "dark" ? "light" : "dark";

    await page.getByRole("button", { name: /Switch to (dark|light) theme/i }).click();
    await expect
      .poll(() => page.evaluate(() => document.documentElement.dataset.theme))
      .toBe(expectedNext);

    await page.reload();
    const afterReload = await page.evaluate(() => document.documentElement.dataset.theme);
    expect(afterReload).toBe(expectedNext);
  });

  test("contact form validates inputs and handles mocked Web3Forms success and error states", async ({
    page,
  }) => {
    await page.goto("/");
    await page.waitForTimeout(900);

    await page.getByRole("button", { name: /Send message/i }).click();
    await expect(page.getByText("Please enter your name.")).toBeVisible();

    await page.getByLabel("Name", { exact: true }).fill("Sara Ahmed");
    await page.getByLabel("Email", { exact: true }).fill("sara@example.com");
    await page.getByLabel("Topic", { exact: true }).selectOption("SkyBizz");
    await page.getByLabel("Message", { exact: true }).fill("Too short");
    await page.getByRole("button", { name: /Send message/i }).click();
    await expect(page.getByText(/at least 20 characters/i)).toBeVisible();

    let capturedPayload = null;
    let submitCount = 0;
    await page.route("https://api.web3forms.com/submit", async (route) => {
      submitCount += 1;
      capturedPayload = JSON.parse(route.request().postData() || "{}");
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({ success: true, message: "Email sent" }),
      });
    });

    await page
      .getByLabel("Message", { exact: true })
      .fill("Hello Abubaker, we would like a demo of SkyBizz Desktop for our distribution office.");
    await page.getByRole("button", { name: /Send message/i }).click();

    await expect(page.getByTestId("contact-success")).toBeVisible();
    expect(capturedPayload.subject).toContain("SkyBizz");
    expect(capturedPayload.subject).toContain("Sara Ahmed");
    expect(submitCount).toBe(1);

    // Identical rapid resubmission should be blocked locally without another fetch
    await page.getByLabel("Name", { exact: true }).fill("Sara Ahmed");
    await page.getByLabel("Email", { exact: true }).fill("sara@example.com");
    await page.getByLabel("Topic", { exact: true }).selectOption("SkyBizz");
    await page
      .getByLabel("Message", { exact: true })
      .fill("Hello Abubaker, we would like a demo of SkyBizz Desktop for our distribution office.");
    await page.getByRole("button", { name: /Send message/i }).click();

    await expect(page.getByTestId("contact-duplicate")).toBeVisible();
    expect(submitCount).toBe(1);

    await page.unroute("https://api.web3forms.com/submit");
    await page.route("https://api.web3forms.com/submit", async (route) => {
      await route.fulfill({
        status: 500,
        contentType: "application/json",
        body: JSON.stringify({ success: false, message: "Server error" }),
      });
    });

    await page.getByLabel("Name", { exact: true }).fill("Ali Raza");
    await page.getByLabel("Email", { exact: true }).fill("ali@example.com");
    await page.getByLabel("Topic", { exact: true }).selectOption("Hiring / internship");
    await page
      .getByLabel("Message", { exact: true })
      .fill("Reaching out regarding a software engineering role in Lahore.");
    await page.getByRole("button", { name: /Send message/i }).click();

    await expect(page.getByTestId("contact-error")).toBeVisible();
  });

  test("Interactive product demonstrations behave accurately, validate inputs, and stay accessible", async ({
    page,
  }) => {
    // 1. BuildCalcs Concrete Slab interactive demo
    await page.goto("/work/buildcalcs/", { waitUntil: "networkidle" });
    await expect(page.locator("html.js-ready")).toBeAttached();
    const slabOutput = page.getByTestId("slab-demo-output");
    await expect(slabOutput).toContainText("2.72 cu yd");
    await expect(slabOutput).toContainText("123 bags");
    await expect(slabOutput).toContainText("163 bags");

    await page.getByRole("button", { name: "10 × 10 ft Pad" }).click();
    await expect(slabOutput).toContainText("1.23 cu yd");
    await expect(slabOutput).toContainText("56 bags");

    // Audit reproduction: 12 x 12 ft, 4 in thick, 5% waste must stay invariant across unit switches
    await page.getByRole("button", { name: "12 × 12 ft Shed" }).click();
    await page.getByRole("button", { name: "5%", exact: true }).click();
    for (const expected of ["1.87 cu yd", "84 bags", "112 bags", "7,200 lb"]) {
      await expect(slabOutput).toContainText(expected);
    }

    await page.getByRole("button", { name: "Meters / cm" }).click();
    await expect(page.getByLabel("Length (m)")).toBeVisible();
    for (const expected of ["1.87 cu yd", "84 bags", "112 bags", "7,200 lb"]) {
      await expect(slabOutput).toContainText(expected);
    }

    await page.getByRole("button", { name: "Feet / Inches" }).click();
    await expect(page.getByLabel("Length (ft)")).toHaveValue("12");
    for (const expected of ["1.87 cu yd", "84 bags", "112 bags", "7,200 lb"]) {
      await expect(slabOutput).toContainText(expected);
    }

    await page.getByRole("button", { name: "Meters / cm" }).click();
    await page.getByLabel("Length (m)").fill("0");
    await expect(page.getByRole("alert")).toContainText("Enter a length between");

    // Verify self-referential filler copy was removed from homepage Skills section
    await page.goto("/");
    const skillsText = await page.locator("section#skills").innerText();
    expect(skillsText.toLowerCase()).not.toContain("arbitrary percentages");
    expect(skillsText.toLowerCase()).not.toContain("progress bars");

    // 2. SkyBizz interactive synthetic-data workflow stepper
    await page.goto("/work/skybizz/", { waitUntil: "networkidle" });
    await expect(page.locator("html.js-ready")).toBeAttached();
    const sbDemo = page.getByTestId("skybizz-workflow-demo");
    await expect(sbDemo).toContainText("Synthetic Sample Data Only");
    const sbState = page.getByTestId("skybizz-demo-state");
    await expect(sbState).toContainText("10 -> 20 cartons");

    await sbDemo.getByRole("button", { name: /Next step/i }).click();
    await expect(sbState).toContainText("Rs. 1,100 / carton");
    await sbDemo.getByRole("button", { name: /Next step/i }).click();
    await expect(sbState).toContainText("Rs. 7,500 (Approved credit)");
    await sbDemo.getByRole("button", { name: /Next step/i }).click();
    await expect(sbState).toContainText("Rs. 11,500 (+Rs. 7,500)");

    await sbDemo.getByRole("button", { name: "Cash Sale" }).click();
    await expect(sbState).toContainText("Rs. 7,500 (Paid in cash)");
    await expect(sbState).toContainText("Rs. 4,000 (unchanged — new bill paid in cash)");

    // 3. SchoolOS AI explanatory RLS boundary explorer
    await page.goto("/work/schoolos-ai/", { waitUntil: "networkidle" });
    await expect(page.locator("html.js-ready")).toBeAttached();
    const soDemo = page.getByTestId("schoolos-workflow-demo");
    await expect(soDemo).toContainText("No live school data");
    await soDemo.getByRole("button", { name: "Accountant" }).click();
    await expect(page.getByTestId("schoolos-demo-output")).toContainText("PKR fee challans");
    await soDemo.getByRole("button", { name: "Parent" }).click();
    await expect(page.getByTestId("schoolos-demo-output")).toContainText("guardian_student link");
  });

  test("Flagship case studies render collapsible mobile TOC, SkyBizz architecture diagram, and accessible image lightbox", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/work/buildcalcs/", { waitUntil: "networkidle" });
    const mobileToc = page.locator("details.nb-toc-mobile");
    await expect(mobileToc).toBeVisible();
    await expect(mobileToc).not.toHaveAttribute("open", "");
    await mobileToc.locator("summary").click();
    await expect(mobileToc).toHaveAttribute("open", "");
    await expect(mobileToc.getByRole("link", { name: "Executive summary" })).toBeVisible();

    await page.setViewportSize({ width: 1366, height: 768 });
    await page.goto("/work/skybizz/", { waitUntil: "networkidle" });
    await expect(page.locator("html.js-ready")).toBeAttached();
    await expect(
      page.getByRole("img", { name: "SkyBizz Product Line Architecture (Separate Codebases)" }),
    ).toBeVisible();

    // Open image enlargement dialog, verify 0 axe violations while open, and close via Escape
    const enlargeBtn = page.getByRole("button", { name: /Enlarge/i }).first();
    await enlargeBtn.click();
    const lightbox = page.locator("dialog.nb-lightbox[open]");
    await expect(lightbox).toBeVisible();
    await expect(lightbox).toContainText("SkyBizz Desktop v1.0.3 · Sample data");
    const modalAxe = await new AxeBuilder({ page }).analyze();
    expect(modalAxe.violations).toEqual([]);
    await page.keyboard.press("Escape");
    await expect(lightbox).toBeHidden();
  });

  test("resume.html prints cleanly onto 1 A4 page", async ({ page }) => {
    await page.goto("/resume.html", { waitUntil: "networkidle" });
    const pdfBuffer = await page.pdf({ format: "A4", printBackground: true });
    const pdfText = pdfBuffer.toString("latin1");
    const pageMatches = pdfText.match(/\/Type\s*\/Page\b/g) || [];
    expect(pageMatches.length).toBe(1);
  });
});
