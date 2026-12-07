// End-to-end tests for the Kerala PSC page in a real browser (Edge by default): the photo with name and date
// (150 × 200, at most 30 KB) and the 150 × 100 signature, both made on the page.
// Usage: start the production server (npm run build && npx next start -p 3100), then
//   node tests/e2e/kerala-psc.mjs
import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright-core";
import { generateFixtures } from "./fixtures.mjs";

const BASE = process.env.BASE_URL || "http://localhost:3100";
const CHANNEL = process.env.BROWSER_CHANNEL || "msedge";
const FIX = "tests/fixtures/generated";
const OUT = "tests/e2e/output/kerala-psc";
const KB = 1024;
fs.mkdirSync(OUT, { recursive: true });

const results = [];
function check(name, ok, detail = "") {
  results.push({ name, ok: Boolean(ok), detail });
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}${detail ? `  — ${detail}` : ""}`);
}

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

async function save(page, link) {
  const [download] = await Promise.all([page.waitForEvent("download"), link.click()]);
  const target = path.join(OUT, download.suggestedFilename());
  await download.saveAs(target);
  return fs.readFileSync(target);
}

const page = await context.newPage();
page.on("pageerror", (e) => consoleErrors.push(e.message));
page.on("console", (m) => m.type() === "error" && consoleErrors.push(m.text()));
await page.goto(`${BASE}/tools/kerala-psc-photo`, { waitUntil: "networkidle" });

const summary = await page.locator('section[aria-labelledby="requirements-heading"]').evaluate((el) => el.textContent ?? "");
check("Kerala PSC: official instructions linked", (await page.locator('a[href^="https://www.keralapsc.gov.in/"]').count()) >= 1);
check("Kerala PSC: 150 × 200, 150 × 100 and the name-and-date rule shown", /150 × 200/.test(summary) && /150 × 100/.test(summary) && /name and the date/.test(summary));

// 1. Photo with name and date.
const photoTool = page.locator('section[aria-labelledby="kerala-photo-heading"]');
await photoTool.locator('input[type="file"]').first().setInputFiles(path.join(FIX, "portrait.jpg"));
await page.locator('[aria-label^="Photo crop area"]').first().waitFor();
await page.locator("#nd-name").fill("ANJALI KRISHNAN");
await page.locator("#nd-date").fill("2026-12-01");
await photoTool.getByRole("button", { name: "Add name and date" }).click();
const photoLink = photoTool.getByRole("link", { name: "Download JPG" });
await photoLink.waitFor({ timeout: 60_000 });
const photo = await save(page, photoLink);
const ps = jpegSize(photo);
check("photo: 150 × 200 JPG with caption, at most 30 KB", ps?.width === 150 && ps?.height === 200 && photo.length <= 30 * KB, `${ps?.width}×${ps?.height}, ${(photo.length / KB).toFixed(1)} KB`);

// 2. Signature.
const signTool = page.locator('section[aria-labelledby="kerala-signature-heading"]');
await signTool.locator('input[type="file"]').first().setInputFiles(path.join(FIX, "signature.jpg"));
await signTool.getByRole("button", { name: "Create signature file" }).click();
const result = signTool.locator('section[aria-labelledby="result-heading"]');
await result.waitFor({ timeout: 60_000 });
const sign = await save(page, result.getByRole("link", { name: /^Download JPG/ }));
const ss = jpegSize(sign);
check("signature: 150 × 100 JPG, at most 30 KB", ss?.width === 150 && ss?.height === 100 && sign.length <= 30 * KB, `${ss?.width}×${ss?.height}, ${(sign.length / KB).toFixed(1)} KB`);
await page.close();

const mobile = await browser.newContext({ viewport: { width: 375, height: 812 } });
const m = await mobile.newPage();
await m.goto(`${BASE}/tools/kerala-psc-photo`, { waitUntil: "networkidle" });
const overflow = await m.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
check("mobile: no horizontal scroll", overflow <= 0, `${overflow}px`);
await mobile.close();

check("no requests to other origins and no uploads (POST)", offending.length === 0, offending.slice(0, 5).join(", "));
check("no console errors", consoleErrors.length === 0, consoleErrors.slice(0, 5).join(" || "));
await browser.close();
const failed = results.filter((r) => !r.ok);
console.log(`\n${results.length - failed.length}/${results.length} checks passed`);
process.exit(failed.length ? 1 : 0);
