const fs = require("node:fs");
const path = require("node:path");
const { chromium } = require("C:/Users/vasil/.claude/skills/playwright-skill/node_modules/playwright");

const targetUrl = process.env.TARGET_URL || "http://127.0.0.1:4180/";
const projectRoot = path.resolve(__dirname, "..");
const artifactDir = path.join(projectRoot, "reports", "screenshots");
const resultPath = path.join(projectRoot, "reports", "qa-results.json");

const viewports = [
  { name: "320x800", width: 320, height: 800 },
  { name: "360x800", width: 360, height: 800 },
  { name: "390x844", width: 390, height: 844 },
  { name: "430x932", width: 430, height: 932 },
  { name: "768x1024", width: 768, height: 1024 },
  { name: "1024x768", width: 1024, height: 768 },
  { name: "1440x900", width: 1440, height: 900 },
  { name: "1920x1080", width: 1920, height: 1080 },
];

async function inspectViewport(browser, viewport) {
  const context = await browser.newContext({ viewport });
  const page = await context.newPage();
  page.setDefaultTimeout(8000);
  const consoleErrors = [];
  const pageErrors = [];
  const failedRequests = [];
  const errorResponses = [];

  page.on("console", (message) => {
    if (message.type() === "error") consoleErrors.push(message.text());
  });
  page.on("pageerror", (error) => pageErrors.push(error.message));
  page.on("requestfailed", (request) => {
    failedRequests.push({ url: request.url(), error: request.failure()?.errorText || "unknown" });
  });
  page.on("response", (response) => {
    if (response.status() >= 400) errorResponses.push({ url: response.url(), status: response.status() });
  });

  const response = await page.goto(targetUrl, { waitUntil: "domcontentloaded" });
  await page.locator("h1").waitFor();
  await page.locator("img").evaluateAll((images) => images.forEach((image) => { image.loading = "eager"; }));
  await page.evaluate(async () => {
    const step = Math.max(320, Math.floor(window.innerHeight * 0.7));
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((resolve) => setTimeout(resolve, 35));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForFunction(() => [...document.images].every((image) => image.complete), null, { timeout: 8000 });

  const measurements = await page.evaluate(() => {
    const root = document.documentElement;
    const visible = (element) => {
      const style = getComputedStyle(element);
      const rect = element.getBoundingClientRect();
      return style.display !== "none" && style.visibility !== "hidden" && rect.width > 0 && rect.height > 0;
    };
    const primaryControls = [...document.querySelectorAll(".button, .menu-toggle, input, select, textarea")]
      .filter(visible)
      .map((element) => {
        const rect = element.getBoundingClientRect();
        return {
          label: element.getAttribute("aria-label") || element.textContent?.trim() || element.getAttribute("placeholder") || element.tagName,
          width: Math.round(rect.width * 10) / 10,
          height: Math.round(rect.height * 10) / 10,
        };
      });
    return {
      title: document.title,
      h1Count: document.querySelectorAll("h1").length,
      mainCount: document.querySelectorAll("main").length,
      overflow: Math.max(0, root.scrollWidth - root.clientWidth),
      viewportWidth: innerWidth,
      clientWidth: root.clientWidth,
      pageHeight: root.scrollHeight,
      noindex: document.querySelector('meta[name="robots"]')?.content || null,
      brokenImages: [...document.images]
        .filter((image) => image.complete && image.naturalWidth === 0)
        .map((image) => image.getAttribute("src")),
      unnamedButtons: [...document.querySelectorAll("button")]
        .filter((button) => visible(button) && !(button.getAttribute("aria-label") || button.textContent.trim()))
        .length,
      emptyImageAlts: [...document.querySelectorAll("img")]
        .filter((image) => !image.hasAttribute("alt"))
        .map((image) => image.getAttribute("src")),
      primaryControlsUnder44: primaryControls.filter((control) => control.width < 44 || control.height < 44),
      phoneHrefs: [...document.querySelectorAll('a[href^="tel:"]')].map((link) => link.getAttribute("href")),
    };
  });

  let interactions = null;
  if (viewport.width === 390) {
    const menuButton = page.getByRole("button", { name: "Atvērt izvēlni" });
    await menuButton.click();
    await page.waitForTimeout(50);
    const openedMenu = await page.evaluate(() => ({
      expanded: document.querySelector("[data-menu-toggle]")?.getAttribute("aria-expanded"),
      height: Math.round(document.querySelector("[data-mobile-menu]")?.getBoundingClientRect().height || 0),
      focusText: document.activeElement?.textContent?.trim() || "",
      mainInert: document.querySelector("main")?.hasAttribute("inert"),
    }));
    await page.keyboard.press("Escape");
    await page.waitForTimeout(260);
    const closedMenu = await page.evaluate(() => ({
      expanded: document.querySelector("[data-menu-toggle]")?.getAttribute("aria-expanded"),
      hidden: document.querySelector("[data-mobile-menu]")?.hidden,
      mainInert: document.querySelector("main")?.hasAttribute("inert"),
    }));

    await page.locator('[data-tab="electric"]').click();
    const clickedPanel = await page.locator('[role="tabpanel"]:visible').getAttribute("id");
    await page.locator('[data-tab="electric"]').press("ArrowRight");
    const keyboardPanel = await page.locator('[role="tabpanel"]:visible').getAttribute("id");

    await page.locator("#pieteikums").scrollIntoViewIfNeeded();
    await page.getByLabel("Kas vajadzīgs?").selectOption("diagnostics");
    await page.getByLabel("Kas noticis ar auto?").fill("Deg brīdinājuma lampiņa");
    await page.getByLabel("Vārds").fill("QA tests");
    await page.getByLabel("Tālrunis").fill("+371 20000000");
    await page.getByRole("button", { name: "Parādīt nākamo soli" }).click();
    const formStatus = await page.locator("[data-form-status]").textContent();

    await page.getByRole("button", { name: "Par demonstrāciju" }).click();
    const dialogOpen = await page.getByRole("dialog").isVisible();
    await page.getByRole("button", { name: "Aizvērt" }).click();
    const dialogClosed = !(await page.getByRole("dialog").isVisible());

    interactions = { openedMenu, closedMenu, clickedPanel, keyboardPanel, formStatus: formStatus?.trim(), dialogOpen, dialogClosed };
  }

  await page.screenshot({ path: path.join(artifactDir, `${viewport.name}.jpg`), fullPage: true, type: "jpeg", quality: 76 });
  await context.close();

  return {
    viewport,
    status: response?.status() || null,
    finalUrl: response?.url() || null,
    measurements,
    interactions,
    consoleErrors,
    pageErrors,
    failedRequests,
    errorResponses,
  };
}

(async () => {
  fs.mkdirSync(artifactDir, { recursive: true });
  const browser = await chromium.launch({ headless: true });
  try {
    const results = [];
    for (const viewport of viewports) results.push(await inspectViewport(browser, viewport));
    const robotsResponse = await fetch(new URL("robots.txt", targetUrl));
    const robotsText = await robotsResponse.text();
    const report = { targetUrl, generatedAt: new Date().toISOString(), robots: { status: robotsResponse.status, text: robotsText }, results };
    fs.writeFileSync(resultPath, `${JSON.stringify(report, null, 2)}\n`);
    console.log(JSON.stringify(report, null, 2));
  } finally {
    await browser.close();
  }
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
