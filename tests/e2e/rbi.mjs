// End-to-end tests for the RBI page (Grade A 2026, Appendix-I) in a real browser (Edge by default).
// Usage: start the production server (npm run build && npx next start -p 3100), then
//   node tests/e2e/rbi.mjs
import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright-core";
import { generateFixtures } from "./fixtures.mjs";

const BASE = process.env.BASE_URL || "http://localhost:3100";
const CHANNEL = process.env.BROWSER_CHANNEL || "msedge";
const FIX = "tests/fixtures/generated";
const OUT = "tests/e2e/output/rbi";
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
await page.goto(`${BASE}/tools/rbi-photo`, { waitUntil: "networkidle" });

const summary = await page.locator('section[aria-labelledby="requirements-heading"]').evaluate((el) => el.textContent ?? "");
check("RBI: official Appendix-I linked", (await page.locator('a[href^="https://rbidocs.rbi.org.in/"]').count()) >= 1);
check("RBI: 200 × 230, 140 × 60 and declaration text shown", /200 × 230/.test(summary) && /140 × 60/.test(summary) && summary.includes("hereby declare"));

async function make(kind, fixture, button) {
  if (kind !== "Photograph") await page.getByRole("radio", { name: kind }).check({ force: true });
  await page.locator('input[type="file"]').first().setInputFiles(path.join(FIX, fixture));
  await page.getByRole("button", { name: button }).click();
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
  ["Photograph", "portrait.jpg", "Create photo file", 200, 230, 20, 50],
  ["Signature", "signature.jpg", "Create signature file", 140, 60, 10, 20],
  ["Thumb impression", "signature.jpg", "Create thumb impression file", 240, 240, 20, 50],
  ["Declaration", "portrait.jpg", "Create declaration file", 800, 400, 50, 100],
];
for (const [kind, fixture, button, w, h, min, max] of cases) {
  await page.goto(`${BASE}/tools/rbi-photo`, { waitUntil: "networkidle" });
  const out = await make(kind, fixture, button);
  const kb = out.bytes.length / KB;
  const exact = out.size?.width === w && out.size?.height === h;
  const sameShape = out.grown && out.size && Math.abs(out.size.width / out.size.height - w / h) < 0.02 && out.size.width > w;
  check(`${kind}: ${w} × ${h} preferred, ${min}–${max} KB`, (exact || sameShape) && kb >= min && kb <= max, `${out.size?.width}×${out.size?.height}${out.grown ? " (enlarged)" : ""}, ${kb.toFixed(1)} KB`);
  const mid = (min + max) / 2;
  check(`${kind}: near the middle of the range (~${mid} KB)`, kb >= mid * 0.85 && kb <= mid * 1.02, `${kb.toFixed(1)} KB`);
}
// A very plain photo compresses below 20 KB even at maximum quality; the tool must still reach 20 KB at exactly 200 × 230.
{
  await page.goto(`${BASE}/tools/rbi-photo`, { waitUntil: "networkidle" });
  const plain = Buffer.from(await page.evaluate(async () => {
    const c = document.createElement("canvas"); c.width = 600; c.height = 690;
    const x = c.getContext("2d"); x.fillStyle = "#eef2f7"; x.fillRect(0, 0, 600, 690);
    x.fillStyle = "#c9a27e"; x.beginPath(); x.ellipse(300, 280, 120, 150, 0, 0, Math.PI * 2); x.fill();
    const blob = await new Promise((r) => c.toBlob(r, "image/jpeg", 0.9));
    return [...new Uint8Array(await blob.arrayBuffer())];
  }));
  await page.locator('input[type="file"]').first().setInputFiles({ name: "plain.jpg", mimeType: "image/jpeg", buffer: plain });
  await page.getByRole("button", { name: /^(Create photo file|Create again)/ }).first().click();
  const result = page.locator('section[aria-labelledby="result-heading"]');
  await result.waitFor({ timeout: 60_000 });
  const text = await result.innerText();
  const [download] = await Promise.all([page.waitForEvent("download"), result.getByRole("link", { name: /^Download JPG/ }).click()]);
  const bytes = fs.readFileSync(await download.path());
  const sz = jpegSize(bytes);
  check("plain photo: still exactly 200 × 230, about 35 KB (middle of 20–50)", sz?.width === 200 && sz?.height === 230 && bytes.length >= 30 * KB && bytes.length <= 36 * KB, `${sz?.width}×${sz?.height}, ${(bytes.length / KB).toFixed(1)} KB`);
  check("plain photo: no under-minimum warning, padding explained", !/below the 20 KB minimum/.test(text) && /bytes image viewers ignore/.test(text));
}
await page.close();

const mobile = await browser.newContext({ viewport: { width: 375, height: 812 } });
const m = await mobile.newPage();
await m.goto(`${BASE}/tools/rbi-photo`, { waitUntil: "networkidle" });
const overflow = await m.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
check("mobile: no horizontal scroll", overflow <= 0, `${overflow}px`);
await mobile.close();

check("no requests to other origins and no uploads (POST)", offending.length === 0, offending.slice(0, 5).join(", "));
check("no console errors", consoleErrors.length === 0, consoleErrors.slice(0, 5).join(" || "));
await browser.close();
const failed = results.filter((r) => !r.ok);
console.log(`\n${results.length - failed.length}/${results.length} checks passed`);
process.exit(failed.length ? 1 : 0);
