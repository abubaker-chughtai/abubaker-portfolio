import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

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
  }) => {
    for (const route of ROUTES) {
      const res = await request.get(route);
      expect(res.status(), `${route} status`).toBe(200);
      const html = await res.text();

      expect(html).not.toContain("fonts.googleapis.com");
      expect(html).not.toContain("fonts.gstatic.com");
      expect(html.toLowerCase()).not.toContain("lead product and engineering");
      expect(html.toLowerCase()).not.toContain("lead its product and technical work");

      const titleMatch = html.match(/<title>([^<]+)<\/title>/);
      expect(titleMatch, `${route} has <title>`).toBeTruthy();
      const decodedTitle = titleMatch[1].replace(/&amp;/g, "&");
      expect(decodedTitle.length, `${route} title <= 60 chars (${decodedTitle})`).toBeLessThanOrEqual(60);

      const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]+)"/i);
      expect(descMatch, `${route} has meta description`).toBeTruthy();
      expect(descMatch[1].length, `${route} description >= 70 chars`).toBeGreaterThanOrEqual(70);
      expect(descMatch[1].length, `${route} description <= 160 chars`).toBeLessThanOrEqual(160);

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
    expect(homeHtml).toContain("I build software that office staff trust without reading a manual.");
    expect(homeHtml).toContain("Co-Founder &amp; Technical Lead, SchoolOS AI · Co-Founder &amp; Product Lead, SkyBizz Technologies".replace(/&amp;/g, "&"));

    // Case study prerendered static HTML checks
    const soHtml = await (await request.get("/work/schoolos-ai/")).text();
    expect(soHtml).toContain("SchoolOS AI — School Management Platform");
    expect(soHtml).toContain("Technical challenges");
    expect(soHtml).toContain("aazibshahbaz.me");

    const bcHtml = await (await request.get("/work/buildcalcs/")).text();
    expect(bcHtml).toContain("48 free");
    expect(bcHtml).toContain("41 how-to guides");
    expect(bcHtml).toContain("1,129");
    expect(bcHtml).toContain("2,330 Google search impressions");
    expect(bcHtml).toContain("Dec 2026 audit");
    expect(bcHtml).toContain("147");
    expect(bcHtml).not.toContain("1,116");
    expect(bcHtml).toContain("buildcalcs-diagram-desktop");

    const sbHtml = await (await request.get("/work/skybizz/")).text();
    expect(sbHtml).toContain("SkyBizz · ERP for trading businesses");
    expect(sbHtml).toContain("SkyBizz Desktop");
    expect(sbHtml).toContain("SkyBizz Cloud");
    expect(sbHtml).toContain("Sample data");
    expect(sbHtml).toContain("skybizz-desktop-dashboard.webp");
    expect(sbHtml).toContain("skybizz-desktop-new-sale.webp");
    expect(sbHtml).toContain("skybizz-desktop-reports.webp");
    expect(sbHtml).toContain("skybizz-desktop-new-grn.webp");
    expect(sbHtml).toContain("SkyBizz Desktop, sample screen");
    expect(sbHtml).toContain("https://aazibshahbaz.me/work/skybizz-desktop");
    expect(sbHtml).toContain("https://aazibshahbaz.me/work/skybizz-cloud");

    const notesHtml = await (await request.get("/notes/")).text();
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
    [1366, 768],
    [1280, 800],
    [375, 812],
  ]) {
    test(`Hero elements fit above the fold at ${w}x${h} without 'internship' in hero`, async ({
      page,
    }) => {
      await page.setViewportSize({ width: w, height: h });
      await page.goto("/");

      const heroText = await page.locator("section#top").innerText();
      expect(heroText.toLowerCase()).not.toContain("internship");

      const contactText = await page.locator("section#contact").innerText();
      expect(contactText.toLowerCase()).toContain("internships");

      for (const locator of [
        page.getByRole("heading", {
          level: 1,
          name: /I build software that office staff trust without reading a manual/i,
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
    });
  }

  test("Selected Work cards, compact Other work list, Engineering notes block, and product images render cleanly", async ({
    page,
  }) => {
    await page.goto("/");
    const headings = await page.locator("section#work article h3").allInnerTexts();
    expect(headings).toHaveLength(4);
    expect(headings[0]).toContain("SchoolOS AI");
    expect(headings[1]).toContain("BuildCalcs — Free DIY Material Calculators");
    expect(headings[2]).toContain("SkyBizz — ERP for Trading Businesses");
    expect(headings[3]).toContain("buildcalcs — Open-Source npm Package");

    const buildcalcsCard = page.locator("section#work article").nth(1);
    const buildcalcsText = await buildcalcsCard.innerText();
    expect(buildcalcsText).toContain(
      "Free DIY material calculators for US homeowners, with an open-source npm package.",
    );
    for (const chip of [
      "48 calculators",
      "41 guides",
      "1,129 unit tests",
      "147 E2E tests",
      "2,330 Google impressions / 28 days",
      "Lighthouse 96–100",
    ]) {
      await expect(buildcalcsCard.getByText(chip, { exact: true })).toBeVisible();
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
    await page.route("https://api.web3forms.com/submit", async (route) => {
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

  test("resume.html prints cleanly onto 1 A4 page", async ({ page }) => {
    await page.goto("/resume.html", { waitUntil: "networkidle" });
    const pdfBuffer = await page.pdf({ format: "A4", printBackground: true });
    const pdfText = pdfBuffer.toString("latin1");
    const pageMatches = pdfText.match(/\/Type\s*\/Page\b/g) || [];
    expect(pageMatches.length).toBe(1);
  });
});
