// End-to-end tests for the MPSC page (mpsconline.gov.in profile) in a real browser (Edge by default).
// Usage: start the production server (npm run build && npx next start -p 3100), then
//   node tests/e2e/mpsc.mjs
import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright-core";
import { generateFixtures } from "./fixtures.mjs";

const BASE = process.env.BASE_URL || "http://localhost:3100";
const CHANNEL = process.env.BROWSER_CHANNEL || "msedge";
const FIX = "tests/fixtures/generated";
const OUT = "tests/e2e/output/mpsc";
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
await page.goto(`${BASE}/tools/mpsc-photo`, { waitUntil: "networkidle" });

const summary = await page.locator('section[aria-labelledby="requirements-heading"]').evaluate((el) => el.textContent ?? "");
check("MPSC: official instructions linked", (await page.locator('a[href^="https://mpsconline.gov.in/"]').count()) >= 1);
check("MPSC: cm sizes and background rule shown", summary.includes("3.5 cm (breadth) × 4.5 cm (height)") && summary.includes("preferably blue, green or red"));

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
  ["Photograph", "portrait.jpg", "Create photo file", 276, 354, 0, 50],
  ["Signature", "signature.jpg", "Create signature file", 276, 118, 0, 50],
];
for (const [kind, fixture, button, w, h, min, max] of cases) {
  await page.goto(`${BASE}/tools/mpsc-photo`, { waitUntil: "networkidle" });
  const out = await make(kind, fixture, button);
  const kb = out.bytes.length / KB;
  const exact = out.size?.width === w && out.size?.height === h;
  const sameShape = out.grown && out.size && Math.abs(out.size.width / out.size.height - w / h) < 0.02 && out.size.width > w;
  check(`${kind}: ${w} × ${h} preferred, ${min}–${max} KB`, (exact || sameShape) && kb >= min && kb <= max, `${out.size?.width}×${out.size?.height}${out.grown ? " (enlarged)" : ""}, ${kb.toFixed(1)} KB`);
}
await page.close();

check("MPSC: downloads named photo.jpg and sign.jpg (10 characters or fewer)", fs.existsSync(path.join(OUT, "photo.jpg")) && fs.existsSync(path.join(OUT, "sign.jpg")), fs.readdirSync(OUT).join(", "));

const mobile = await browser.newContext({ viewport: { width: 375, height: 812 } });
const m = await mobile.newPage();
await m.goto(`${BASE}/tools/mpsc-photo`, { waitUntil: "networkidle" });
const overflow = await m.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
check("mobile: no horizontal scroll", overflow <= 0, `${overflow}px`);
await mobile.close();

check("no requests to other origins and no uploads (POST)", offending.length === 0, offending.slice(0, 5).join(", "));
check("no console errors", consoleErrors.length === 0, consoleErrors.slice(0, 5).join(" || "));
await browser.close();
const failed = results.filter((r) => !r.ok);
console.log(`\n${results.length - failed.length}/${results.length} checks passed`);
process.exit(failed.length ? 1 : 0);
