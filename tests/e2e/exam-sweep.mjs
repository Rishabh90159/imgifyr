// Sweep of every exam/application page that uses the requirement photo tool: for each notice option and each file type
// (photo, signature, thumb, declaration) it makes a file in a real browser and checks it against the size the page says
// it applies: pixels (exact, preferred, minimum, derived or range), the KB range (and the middle of a range), JPG format,
// and the page's own checklist. A requirement page that produces a file outside its own rules fails here.
// Usage: start the production server (npm run build && npx next start -p 3100), then
//   node tests/e2e/exam-sweep.mjs            (all pages)   node tests/e2e/exam-sweep.mjs rbi-photo ibps-photo   (some)
import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright-core";
import { generateFixtures } from "./fixtures.mjs";

const BASE = process.env.BASE_URL || "http://localhost:3100";
const CHANNEL = process.env.BROWSER_CHANNEL || "msedge";
const FIX = "tests/fixtures/generated";
const OUT = "tests/e2e/output/exam-sweep";
const KB = 1024;
fs.mkdirSync(OUT, { recursive: true });

const results = [];
function check(name, ok, detail = "") {
  results.push({ name, ok: Boolean(ok), detail });
  if (!ok || process.env.VERBOSE) console.log(`${ok ? "PASS" : "FAIL"}  ${name}${detail ? `  — ${detail}` : ""}`);
}

// Pages: every application tool in the registry, minus the ones without the requirement photo tool.
const registry = fs.readFileSync("lib/tools/registry.ts", "utf8").replace(/\r\n/g, "\n");
const allApplication = registry
  .split(/\n  "(?=[a-z0-9-]+": \{\n)/)
  .filter((block) => /\n\s+category: "application",/.test(block))
  .map((block) => block.match(/^([a-z0-9-]+)"/)?.[1])
  .filter(Boolean);
const SKIP = new Set(["application-photos", "all-exam-photo-signature", "exam-photo-checker", "live-photo-practice", "passport-photo"]);
const only = process.argv.slice(2);
const pages = (only.length ? only : allApplication).filter((id) => !SKIP.has(id));

function jpegInfo(b) {
  if (b[0] !== 0xff || b[1] !== 0xd8) return null;
  let i = 2;
  while (i < b.length) {
    const marker = b[i + 1];
    const len = (b[i + 2] << 8) | b[i + 3];
    if (marker >= 0xc0 && marker <= 0xc3) return { height: (b[i + 5] << 8) | b[i + 6], width: (b[i + 7] << 8) | b[i + 8] };
    i += 2 + len;
  }
  return null;
}

/** Reads the "Applying: …" line into a spec. */
function parseSpec(line) {
  const spec = { line };
  const range2 = line.match(/(\d+) × (\d+) px \(within the accepted width (\d+)–(\d+) px, height (\d+)–(\d+) px\)/);
  const range1 = line.match(/(\d+) × (\d+) px \(within the accepted (\d+)–(\d+) px each side\)/);
  const px = line.match(/(\d+) × (\d+) px( \((preferred|minimum accepted)\))?/);
  if (range2) Object.assign(spec, { w: +range2[1], h: +range2[2], basis: "range", wr: [+range2[3], +range2[4]], hr: [+range2[5], +range2[6]] });
  else if (range1) Object.assign(spec, { w: +range1[1], h: +range1[2], basis: "range", wr: [+range1[3], +range1[4]], hr: [+range1[3], +range1[4]] });
  else if (px) Object.assign(spec, { w: +px[1], h: +px[2], basis: px[4] === "preferred" ? "preferred" : px[4] ? "minimum" : "exact" });
  const toKB = (n, u) => (u === "MB" ? +n * 1024 : +n);
  const both = line.match(/([\d.]+) (KB|MB) – ([\d.]+) (KB|MB)/);
  const upTo = line.match(/up to ([\d.]+) (KB|MB)/);
  const atLeast = line.match(/at least ([\d.]+) (KB|MB)/);
  if (both) Object.assign(spec, { minKB: toKB(both[1], both[2]), maxKB: toKB(both[3], both[4]) });
  else if (upTo) spec.maxKB = toKB(upTo[1], upTo[2]);
  else if (atLeast) spec.minKB = toKB(atLeast[1], atLeast[2]);
  return spec;
}

const FIXTURE = { photo: "portrait.jpg", signature: "signature.jpg", thumb: "signature.jpg", declaration: "portrait.jpg" };
const KIND_BY_LABEL = { Photograph: "photo", Signature: "signature", "Thumb impression": "thumb", "Finger impression": "thumb", "English signature": "signature", "Hindi signature": "signature", "Parent's signature": "signature", Declaration: "declaration" };

const browser = await chromium.launch({ channel: CHANNEL, headless: true });
await generateFixtures(browser, FIX);
const context = await browser.newContext({ acceptDownloads: true, viewport: { width: 1280, height: 900 } });
const pageErrors = [];
let made = 0;

async function open(route) {
  const page = await context.newPage();
  page.on("pageerror", (e) => pageErrors.push(`${route}: ${e.message}`));
  await page.goto(BASE + route, { waitUntil: "networkidle" });
  return page;
}

for (const id of pages) {
  const route = `/tools/${id}`;
  let page = await open(route);
  // The notice picker is the select with the "Other – enter the requirement" option.
  const select = page.locator("select").filter({ has: page.locator("option", { hasText: "Other – enter the requirement" }) }).first();
  if (!(await select.count())) {
    console.log(`SKIP  ${route}: no requirement photo tool`);
    await page.close();
    continue;
  }
  const setIds = (await select.locator("option").evaluateAll((os) => os.map((o) => o.value))).filter((v) => !/custom/i.test(v) && v);
  await page.close();

  for (const setId of setIds) {
    page = await open(route);
    const sel = page.locator("select").filter({ has: page.locator("option", { hasText: "Other – enter the requirement" }) }).first();
    await sel.selectOption(setId);
    const kindLabels = await page.locator("fieldset", { hasText: "What are you preparing?" }).first().locator('input[type="radio"]').evaluateAll((rs) => rs.map((r) => r.closest("label")?.innerText.trim() ?? "")).catch(() => []);
    const kinds = kindLabels.filter((l) => KIND_BY_LABEL[l]);
    const runs = kinds.length ? kinds : ["(single)"];
    await page.close();

    for (const label of runs) {
      page = await open(route);
      const s = page.locator("select").filter({ has: page.locator("option", { hasText: "Other – enter the requirement" }) }).first();
      await s.selectOption(setId);
      if (label !== "(single)") await page.getByRole("radio", { name: label, exact: true }).check({ force: true });
      const applying = page.getByText(/^Applying:/).first();
      if (!(await applying.count())) {
        // Live photo only for this kind (no file to make).
        await page.close();
        continue;
      }
      const spec = parseSpec((await applying.innerText()).replace(/\s+/g, " "));
      const kind = KIND_BY_LABEL[label] ?? (/signature/i.test(await page.locator("body").innerText()) ? "signature" : "photo");
      const name = `${id} › ${setId} › ${label}`;
      try {
        // Pages with a name-and-date photo tool first (Kerala PSC, TNPSC) keep the requirement tool in a signature section.
        const sigSection = page.locator('section[aria-labelledby$="-signature-heading"]');
        const scope = (await sigSection.count()) ? sigSection.first() : page;
        await scope.locator('input[type="file"]').first().setInputFiles(path.join(FIX, FIXTURE[kind] ?? "portrait.jpg"));
        await scope.getByRole("button", { name: /^(Create .* file|Create again)$/ }).first().click({ timeout: 30_000 });
        const result = scope.locator('section[aria-labelledby="result-heading"]');
        await result.waitFor({ timeout: 90_000 });
        const text = (await result.innerText()).replace(/\s+/g, " ");
        const [download] = await Promise.all([page.waitForEvent("download"), result.getByRole("link", { name: /^Download JPG/ }).click()]);
        const bytes = fs.readFileSync(await download.path());
        made++;
        const info = jpegInfo(bytes);
        const kb = bytes.length / KB;
        const problems = [];
        if (!info) problems.push("not a JPG");
        if (info && spec.w) {
          const { width: w, height: h } = info;
          if (spec.basis === "exact" && (w !== spec.w || h !== spec.h)) problems.push(`pixels ${w}×${h}, needs ${spec.w}×${spec.h}`);
          if (spec.basis === "minimum" && (w < spec.w || h < spec.h)) problems.push(`pixels ${w}×${h}, needs at least ${spec.w}×${spec.h}`);
          if (spec.basis === "preferred" && !(w === spec.w && h === spec.h) && Math.abs(w / h - spec.w / spec.h) > 0.03) problems.push(`pixels ${w}×${h}, preferred ${spec.w}×${spec.h}`);
          if (spec.basis === "range" && !(w >= spec.wr[0] && w <= spec.wr[1] && h >= spec.hr[0] && h <= spec.hr[1])) problems.push(`pixels ${w}×${h} outside range`);
        }
        if (spec.minKB && kb < spec.minKB) problems.push(`${kb.toFixed(1)} KB below ${spec.minKB} KB`);
        if (spec.maxKB && kb > spec.maxKB) problems.push(`${kb.toFixed(1)} KB above ${spec.maxKB} KB`);
        if (spec.minKB && spec.maxKB) {
          const mid = (spec.minKB + spec.maxKB) / 2;
          if (kb < mid * 0.8 || kb > mid * 1.05) problems.push(`${kb.toFixed(1)} KB not near the middle (${mid} KB)`);
        }
        if (/does not meet the requirement/.test(text)) problems.push("checklist shows a failed check");
        check(name, problems.length === 0, `${info ? `${info.width}×${info.height}` : "?"}, ${kb.toFixed(1)} KB | ${spec.line.replace("Applying: ", "")}${problems.length ? " | " + problems.join("; ") : ""}`);
      } catch (e) {
        check(name, false, `error: ${e.message.split("\n")[0].slice(0, 160)}`);
      }
      await page.close();
    }
  }
}

check("no page errors", pageErrors.length === 0, pageErrors.slice(0, 3).join(" | "));
await browser.close();
const failed = results.filter((r) => !r.ok);
console.log(`\nFiles made and checked: ${made}. ${results.length - failed.length}/${results.length} checks passed`);
process.exit(failed.length ? 1 : 0);
