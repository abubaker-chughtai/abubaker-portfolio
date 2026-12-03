import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const ROUTES = ["/", "/work/buildcalcs/", "/work/schoolos-ai/", "/resume.html"];
const APP_ROUTES = ["/", "/work/buildcalcs/", "/work/schoolos-ai/"];
const WIDTHS = [320, 375, 414, 768, 1024, 1366, 1920];

test.describe("Portfolio Prerendering, SEO & Assets", () => {
  test("every route returns HTTP 200 with prerendered static HTML, valid SEO tags, and zero Google Fonts", async ({
    request,
  }) => {
    for (const route of ROUTES) {
      const res = await request.get(route);
      expect(res.status(), `${route} status`).toBe(200);
      const html = await res.text();

      // Zero Google Fonts requests in markup
      expect(html).not.toContain("fonts.googleapis.com");
      expect(html).not.toContain("fonts.gstatic.com");

      // Title <= 60 chars & meta description <= 155 chars
      const titleMatch = html.match(/<title>([^<]+)<\/title>/);
      expect(titleMatch, `${route} has <title>`).toBeTruthy();
      expect(titleMatch[1].length, `${route} title <= 60 chars (${titleMatch[1]})`).toBeLessThanOrEqual(60);

      const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]+)"/i);
      expect(descMatch, `${route} has meta description`).toBeTruthy();
      expect(descMatch[1].length, `${route} description <= 155 chars`).toBeLessThanOrEqual(155);

      expect(html).toContain('rel="canonical"');
      expect(html).toContain('property="og:image"');

      // Verify OG image exists locally and returns 200
      const ogMatch = html.match(/property="og:image"\s+content="https:\/\/abubakerchughtai\.me([^"]+)"/);
      expect(ogMatch, `${route} OG image URL`).toBeTruthy();
      const ogRes = await request.get(ogMatch[1]);
      expect(ogRes.status(), `${ogMatch[1]} returns 200`).toBe(200);
    }

    // Home specific checks: 3 Google verification tags, prerendered content, JSON-LD worksFor
    const homeHtml = await (await request.get("/")).text();
    const googleVerifications = homeHtml.match(/name="google-site-verification"/g) || [];
    expect(googleVerifications.length).toBe(3);
    expect(homeHtml).toContain("Available for internships and freelance work");
    expect(homeHtml).toContain("SkyBizz Technologies");

    // Case studies prerendered static HTML
    const bcHtml = await (await request.get("/work/buildcalcs/")).text();
    expect(bcHtml).toContain("BuildCalcs — Free DIY Material Calculators");
    expect(bcHtml).toContain("Key decisions and trade-offs");

    const soHtml = await (await request.get("/work/schoolos-ai/")).text();
    expect(soHtml).toContain("SchoolOS AI — School Management Platform");
    expect(soHtml).toContain("Row-Level Security");

    // Resume PDF, sitemap, robots
    expect((await request.get("/Abubaker-Chughtai-Resume.pdf")).status()).toBe(200);
    expect((await request.get("/sitemap.xml")).status()).toBe(200);
    expect((await request.get("/robots.txt")).status()).toBe(200);
  });
});

test.describe("Hero Above-the-Fold & Responsive Widths", () => {
  for (const [w, h] of [
    [1366, 768],
    [375, 812],
  ]) {
    test(`Hero elements fit above the fold at ${w}x${h}`, async ({ page }) => {
      await page.setViewportSize({ width: w, height: h });
      await page.goto("/");

      for (const locator of [
        page.getByRole("heading", { level: 1, name: /Abubaker Chughtai/i }),
        page.getByText("Available for internships and freelance work"),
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

  test("no horizontal scroll across 320, 375, 414, 768, 1024, 1366, and 1920 px on all routes", async ({
    page,
  }) => {
    for (const route of ROUTES) {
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

  test("text >= 14px and interactive controls >= 44px touch target", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/");

    const minTextPx = await page.evaluate(() => {
      const els = Array.from(
        document.querySelectorAll("p, li, a, button, label, dt, dd, h1, h2, h3, figcaption, input, select, textarea"),
      ).filter((el) => {
        const style = window.getComputedStyle(el);
        const rect = el.getBoundingClientRect();
        return (
          style.display !== "none" &&
          style.visibility !== "hidden" &&
          !el.closest(".visually-hidden") &&
          rect.width > 2 &&
          rect.height > 2 &&
          el.textContent.trim().length > 0
        );
      });
      return Math.min(...els.map((el) => parseFloat(window.getComputedStyle(el).fontSize)));
    });
    expect(minTextPx).toBeGreaterThanOrEqual(14);

    // Check primary header and hero interactive buttons >= 44px height
    for (const btn of [
      page.getByRole("button", { name: /Open command menu/i }),
      page.getByRole("button", { name: /Switch to (dark|light) theme/i }),
      page.getByRole("link", { name: /See my work/i }),
      page.getByRole("link", { name: /Contact me/i }),
    ]) {
      const box = await btn.boundingBox();
      expect(box.height).toBeGreaterThanOrEqual(44);
      expect(box.width).toBeGreaterThanOrEqual(44);
    }
  });
});

test.describe("Accessibility (axe 0 violations in Light and Dark)", () => {
  for (const theme of ["light", "dark"]) {
    for (const route of ROUTES) {
      test(`axe 0 violations on ${route} in ${theme} theme`, async ({ page }) => {
        await page.addInitScript((t) => {
          localStorage.setItem("portfolio-theme", t);
        }, theme);
        await page.setViewportSize({ width: 1366, height: 768 });
        await page.goto(route);
        // Ensure progressive reveal completes so contrast is checked at full opacity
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
  test("command menu opens with Ctrl+K, navigates by keyboard, and closes on Escape", async ({
    page,
  }) => {
    await page.goto("/");
    await page.keyboard.press("Control+k");

    const combobox = page.getByRole("combobox", { name: /Search sections/i });
    await expect(combobox).toBeVisible();
    await expect(combobox).toBeFocused();

    await page.keyboard.type("BuildCalcs");
    await page.keyboard.press("Enter");

    await expect(page).toHaveURL(/\/work\/buildcalcs\/$/);
    await expect(
      page.getByRole("heading", { level: 1, name: /BuildCalcs — Free DIY Material Calculators/i }),
    ).toBeVisible();

    // Open again, verify 0 axe violations on open modal dialog, and dismiss with Escape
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

    // Wait > 800ms minimum time-on-form threshold
    await page.waitForTimeout(900);

    // 1. Validation errors on empty / short submission
    await page.getByRole("button", { name: /Send message/i }).click();
    await expect(page.getByText("Please enter your name.")).toBeVisible();

    await page.getByLabel("Name", { exact: true }).fill("Sara Ahmed");
    await page.getByLabel("Email", { exact: true }).fill("sara@example.com");
    await page.getByLabel("Topic", { exact: true }).selectOption("Freelance project");
    await page.getByLabel("Message", { exact: true }).fill("Too short");
    await page.getByRole("button", { name: /Send message/i }).click();
    await expect(page.getByText(/at least 20 characters/i)).toBeVisible();

    // 2. Mocked Web3Forms success response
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
      .fill("Hello Abubaker, we would love to discuss a Next.js + PostgreSQL project with you.");
    await page.getByRole("button", { name: /Send message/i }).click();

    await expect(page.getByTestId("contact-success")).toBeVisible();
    await expect(page.getByTestId("contact-success")).toContainText("1 to 2 days");
    expect(capturedPayload.subject).toContain("Freelance project");
    expect(capturedPayload.subject).toContain("Sara Ahmed");

    // 3. Mocked Web3Forms error response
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
      .fill("Reaching out regarding a software engineering internship role in Lahore.");
    await page.getByRole("button", { name: /Send message/i }).click();

    await expect(page.getByTestId("contact-error")).toBeVisible();
    await expect(page.getByTestId("contact-error")).toContainText("mabubakerchughtai120@gmail.com");
  });
});
