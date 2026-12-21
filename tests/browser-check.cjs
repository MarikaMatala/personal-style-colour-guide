// Browser smoke and accessibility checks for the published static pages.
const assert = require("node:assert/strict");
const { chromium } = require("playwright");
const axeModule = require("@axe-core/playwright");
const AxeBuilder = axeModule.default || axeModule;

async function checkAccessibility(page, label) {
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();
  const blocking = results.violations.filter((item) =>
    ["critical", "serious"].includes(item.impact),
  );
  if (blocking.length) {
    const details = blocking.flatMap((item) => item.nodes.map((node) => `${item.id}: ${item.help} | ${node.target.join(", ")} | ${node.failureSummary || node.html}`)).join("\n");
    throw new Error(`${label}: axe found serious or critical accessibility issues:\n${details}`);
  }
  console.log(`Accessibility check passed: ${label} (${results.violations.length} non-blocking violation(s)).`);
}

(async () => {
  const browser = await chromium.launch({ headless: true });
  try {
    const context = await browser.newContext();
    const page = await context.newPage();
    const baseUrl = process.env.BASE_URL || "http://127.0.0.1:4173";

    await page.goto(baseUrl, { waitUntil: "networkidle" });
    assert.match(await page.title(), /Personal Style & Colour Guide/);
    await checkAccessibility(page, "main page");

    await page.locator("#language-toggle").click();
    assert.equal(await page.locator("html").getAttribute("lang"), "en");
    await page.locator("#colour-form button[type=submit]").click();
    await page.locator("#result").waitFor({ state: "visible" });
    assert.ok((await page.locator("#palette").innerText()).trim().length > 0);
    console.log("Main-page interactions passed: language switch and palette generation.");

    await page.goto(new URL("colour-families.html", baseUrl).toString(), { waitUntil: "networkidle" });
    assert.match(await page.locator("h1").first().innerText(), /väriperheisiin|colour families/i);
    await checkAccessibility(page, "colour families page");
    await page.locator("#builder-add").click();
    assert.match(await page.locator("#builder-count").innerText(), /^1\s*\/\s*12$/);
    console.log("Colour-family interactions passed: custom palette builder.");

    await page.goto(new URL("legal.html", baseUrl).toString(), { waitUntil: "networkidle" });
    assert.match(await page.locator("h1").first().innerText(), /Tietosuoja|Privacy/i);
    await checkAccessibility(page, "legal page");
  } finally {
    await browser.close();
  }
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
