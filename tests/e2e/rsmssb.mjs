// End-to-end tests for the RSMSSB (RSSB, Rajasthan) page in a real browser (Edge by default).
// Usage: start the production server (npm run build && npx next start -p 3100), then
//   node tests/e2e/rsmssb.mjs
import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright-core";
import { generateFixtures } from "./fixtures.mjs";

const BASE = process.env.BASE_URL || "http://localhost:3100";
const CHANNEL = process.env.BROWSER_CHANNEL || "msedge";
const FIX = "tests/fixtures/generated";
const OUT = "tests/e2e/output/rsmssb";
const KB = 1024;
fs.mkdirSync(OUT, { recursive: true });

const results = [];
function check(name, ok, detail = "") {
  results.push({ name, ok: Boolean(ok), detail });
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}${detail ? `  — ${detail}` : ""}`);
}

const browser = await chromium.launch({ channel: CHANNEL, headless: true });
await generateFixtures(browser, FIX);
const origin = new URL(BASE).origin;
const offending = [];
const consoleErrors = [];
const context = await browser.newContext({ acceptDownloads: true, viewport: { width: 1280, height: 900 } });
context.on("request", (req) => {
  const url = req.url();
  if (/^https?:/.test(url) && (new URL(url).origin !== origin || req.method() !== "GET")) offending.push(`${req.method()} ${url}`);
});

function jpegSize(bytes) {
  let i = 2;
  while (i < bytes.length) {
    const marker = bytes[i + 1];
    const length = (bytes[i + 2] << 8) | bytes[i + 3];
    if (marker >= 0xc0 && marker <= 0xc3) return { height: (bytes[i + 5] << 8) | bytes[i + 6], width: (bytes[i + 7] << 8) | bytes[i + 8] };
    i += 2 + length;
  }
  return null;
}

const page = await context.newPage();
page.on("pageerror", (e) => consoleErrors.push(e.message));
page.on("console", (m) => m.type() === "error" && consoleErrors.push(m.text()));
await page.goto(`${BASE}/tools/rsmssb-photo`, { waitUntil: "networkidle" });

const summary = await page.locator('section[aria-labelledby="requirements-heading"]').evaluate((el) => el.textContent ?? "");
check("RSSB: official guidelines linked", (await page.locator('a[href^="https://rssb.rajasthan.gov.in/"]').count()) >= 1);
check("RSSB: pixel ranges shown", summary.includes("width 240–480 px, height 320–640 px") && summary.includes("width 280–560 px, height 80–160 px"));

async function make(kind, fixture, button) {
  if (kind !== "Photograph") await page.getByRole("radio", { name: kind }).check({ force: true });
  await page.locator('input[type="file"]').first().setInputFiles(path.join(FIX, fixture));
  await page.getByRole("button", { name: new RegExp(`^(${button}|Create again)`) }).first().click();
  const result = page.locator('section[aria-labelledby="result-heading"]');
  await result.waitFor({ timeout: 60_000 });
  // Below the minimum KB at the preferred size, the tool offers to enlarge the image (as the guidelines allow).
  const grow = result.getByRole("button", { name: /^Make it larger/ });
  const grown = (await grow.count()) > 0;
  if (grown) {
    await grow.first().click();
    await page.waitForFunction(() => /enlarged from/.test(document.querySelector('section[aria-labelledby="result-heading"]')?.textContent ?? ""), null, { timeout: 60_000 });
  }
  const [download] = await Promise.all([page.waitForEvent("download"), result.getByRole("link", { name: /^Download JPG/ }).click()]);
  const target = path.join(OUT, download.suggestedFilename());
  await download.saveAs(target);
  const bytes = fs.readFileSync(target);
  return { bytes, size: jpegSize(bytes), grown };
}

const cases = [
  ["Photograph", "portrait.jpg", "Create photo file", 360, 480, 50, 100],
  ["Signature", "signature.jpg", "Create signature file", 420, 120, 20, 50],
];
for (const [kind, fixture, button, w, h, min, max] of cases) {
  await page.goto(`${BASE}/tools/rsmssb-photo`, { waitUntil: "networkidle" });
  const out = await make(kind, fixture, button);
  const kb = out.bytes.length / KB;
  const inW = kind === "Photograph" ? (x) => x >= 240 && x <= 480 : (x) => x >= 280 && x <= 560;
  const inH = kind === "Photograph" ? (x) => x >= 320 && x <= 640 : (x) => x >= 80 && x <= 160;
  check(`${kind}: inside RSSB pixel range, ${min}–${max} KB`, inW(out.size?.width) && inH(out.size?.height) && kb >= min && kb <= max, `${out.size?.width}×${out.size?.height}, ${kb.toFixed(1)} KB`);
}
await page.close();

const mobile = await browser.newContext({ viewport: { width: 375, height: 812 } });
const m = await mobile.newPage();
await m.goto(`${BASE}/tools/rsmssb-photo`, { waitUntil: "networkidle" });
const overflow = await m.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
check("mobile: no horizontal scroll", overflow <= 0, `${overflow}px`);
await mobile.close();

check("no requests to other origins and no uploads (POST)", offending.length === 0, offending.slice(0, 5).join(", "));
check("no console errors", consoleErrors.length === 0, consoleErrors.slice(0, 5).join(" || "));
await browser.close();
const failed = results.filter((r) => !r.ok);
console.log(`\n${results.length - failed.length}/${results.length} checks passed`);
process.exit(failed.length ? 1 : 0);
