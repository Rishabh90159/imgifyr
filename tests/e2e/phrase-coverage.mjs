// Keeps the wording people actually search on the pages that target it. The phrases below come from Search
// Console (28 days to 15 Nov 2026) and Google India autocomplete; when copy is shortened or reworded, these must
// survive somewhere in the visible text (title, description, headings, FAQ or body). A site-wide floor also stops the
// keyword map and the pages drifting apart again (it was 36% before the 17 Nov coverage pass).
// Usage: start the production server (npm run build && npx next start -p 3100), then
//   node tests/e2e/phrase-coverage.mjs
import fs from "node:fs";

const BASE = process.env.BASE_URL || "http://localhost:3100";
const SITE_FLOOR = 0.4;

const SEARCHED = {
  "/tools/resize-image-to-kb": ["photo size reducer in kb", "image size reducer in kb", "reduce photo size in kb", "photo size reducer", "image size reducer"],
  "/tools/50kb-photo": ["resize image to 50kb", "reduce photo size to 50kb", "photo size reducer 50kb", "photo resize 50 kb", "photo resizer 50kb"],
  "/tools/100kb-photo": ["resize image to 100kb", "reduce photo size to 100kb", "reduce image size to 100kb", "100 kb photo size", "image size less than 100kb"],
  "/tools/200kb-photo": ["resize image to 200kb", "reduce photo size to 200kb", "reduce image size to 200kb", "compress image to 200kb", "200 kb photo size", "increase jpg size to 200kb"],
  "/tools/20kb-photo": ["resize image to 20kb", "reduce photo size to 20kb", "20kb photo size reducer"],
  "/tools/compress-pdf": ["pdf size reducer", "compress pdf"],
  "/tools/photo-background-changer": ["photo background change", "photo background changer", "change photo background", "blue background photo", "passport size"],
  "/tools/gujarat-police-photo": ["gujarat police photo size", "photo and signature size", "ojas photo size", "15 kb", "lokrakshak"],
  "/tools/uksssc-photo": ["uksssc photo size", "photo and signature size", "thumb impression", "150 × 100", "live photo"],
  "/tools/up-bed-jee-photo": ["up b.ed jee photo size", "up bed photo resizer", "signature", "index finger", "35 × 45 mm", "50 kb"],
  "/tools/ptet-photo": ["rajasthan ptet photo size", "ptet photo resizer", "thumb impression", "100 kb", "jpg"],
  "/tools/bstc-photo": ["bstc photo size", "bstc photo resizer", "pre d.el.ed", "thumb", "100 kb"],
  "/tools/bihar-bed-cet-photo": ["bihar b.ed cet photo size", "bihar b.ed photo resizer", "35 × 45 mm", "black", "100 kb"],
  "/tools/dcece-photo": ["dcece photo size", "dcece photo resizer", "placard", "3.5 × 4.5 cm", "live photo"],
  "/tools/htet-photo": ["htet photo size", "htet photo resizer", "thumb impression", "3.5 cm", "20–50 kb", "white background"],
  "/tools/bihar-police-photo": ["bihar police photo size", "bihar police photo resizer", "hindi", "15–25 kb", "white background"],
  "/tools/uptet-photo": ["uptet photo and signature size", "uptet photo resizer", "live photo", "10–100 kb", "jpg"],
  "/tools/army-agniveer-photo": ["army agniveer photo size", "agniveer photo resizer", "5–20 kb", "5–10 kb", "digilocker"],
  "/tools/agniveer-vayu-photo": ["agniveer vayu photo size", "agniveer vayu photo resizer", "slate", "100–200 kb", "parent's signature"],
  "/tools/nabard-photo": ["nabard photo size", "nabard grade a photo size", "nabard photo resizer", "200 × 230", "declaration"],
  "/tools/rbi-photo": ["rbi photo size", "rbi photo and signature size", "rbi signature size", "200 × 230", "declaration"],
  "/tools/kerala-psc-photo": ["kerala psc photo size", "name and date", "kerala psc signature size", "150 × 200", "30 kb"],
  "/tools/tnpsc-photo": ["tnpsc photo size", "tnpsc photo and signature size", "tnpsc signature size", "group 4", "130 × 170"],
  "/tools/bpsc-photo": ["bpsc photo size", "bpsc signature size", "live photo", "hindi", "20 kb"],
  "/tools/uppsc-photo": ["uppsc photo size", "uppsc photo and signature size", "uppsc signature size", "50 kb", "200 dpi"],
  "/tools/rsmssb-photo": ["rsmssb photo size", "rsmssb signature size", "rssb", "50–100 kb", "3.5 × 4.5 cm"],
  "/tools/mpsc-photo": ["mpsc photo size", "mpsc photo and signature size", "mpsc signature size", "in pixels", "50 kb"],
  "/tools/document-scanner": ["document scanner online", "scan document to pdf", "camscanner alternative", "phone photo to scanned pdf", "scan a certificate to a 200 kb pdf"],
  "/tools/compress-pdf-to-100kb": ["compress pdf to 100kb", "reduce pdf size to 100kb", "pdf size reducer 100 kb", "pdf reducer for 100 kb", "compress a pdf under 100kb"],
  "/tools/compress-pdf-to-200kb": ["compress pdf to 200kb", "reduce pdf size to 200kb", "pdf size reducer to 200kb"],
  "/tools/compress-pdf-to-500kb": ["compress pdf to 500kb", "reduce pdf size to 500kb", "pdf compressor for 500 kb"],
  "/tools/compress-pdf-to-50kb": ["compress pdf to 50kb", "50 kb to 100 kb", "below 50 kb"],
  "/tools/compress-pdf-to-300kb": ["compress pdf to 300kb", "reduce pdf size to 300kb without losing quality", "pdf size reducer for 300 kb", "online free"],
  "/tools/compress-pdf-to-2mb": ["compress pdf to 2mb", "reduce pdf size to 2mb", "reduce pdf size to 2 mb online"],
  "/tools/photo-to-pdf-in-kb": ["photo to pdf in kb", "image to pdf in kb", "photo to pdf in 100 kb", "150 kb"],
  "/tools/compress-pdf-to-1mb": ["compress pdf to 1mb", "reduce a large pdf", "compress pdf to 1mb free", "compress a pdf file below 1mb", "1 mb pdf converter", "below 1 mb", "less than 1 mb", "pdf to 1 mb converter"],
  "/tools/jpg-to-pdf": ["jpg to pdf under 200 kb or 1 mb", "150 kb"],
  "/tools/photo-to-pdf": ["photo to pdf", "image to pdf", "jpg to pdf", "convert photo to pdf", "convert picture to pdf", "photo to pdf 200kb"],
  "/tools/ssc-photo": ["ssc signature size", "ssc photo size", "ssc signature resize", "ssc gd signature size"],
  "/tools/upsc-photo": ["upsc photo size", "upsc photo resize", "upsc photo resizer", "upsc photo and signature size", "triple signature"],
  "/tools/nda-cds-photo": ["nda photo size", "cds photo size", "nda photo resizer", "nda signature size", "20–200 kb", "live photo"],
  "/tools/rrb-photo": ["rrb ntpc photo size", "rrb ntpc signature size", "rrb photo resizer", "rrb ntpc photo and signature size"],
  "/tools/sbi-photo": ["sbi po photo size", "sbi image resizer"],
  "/tools/signature-resizer": ["signature resize", "signature resizer in kb", "signature resize for ssc"],
  "/tools/passport-photo": ["passport size photo size in cm", "passport size photo size in pixels", "passport size photo dimensions"],
  "/tools/change-image-dpi": ["change dpi of image", "dpi converter", "image dpi converter", "change dpi to 300", "check the dpi or ppi of an image online"],
  "/tools/image-size-increase": ["increase image size", "increase photo size in kb", "photo size increase"],
  "/tools/exam-photo-checker": ["exam photo checker", "why is my photo rejected", "photo rejected in ssc form", "signature checker", "photo rejected in exam form"],
  "/tools/live-photo-practice": ["live photo capture", "live photo capture practice", "ssc live photo", "live photo practice"],
  "/tools/all-exam-photo-signature": ["all exam photo resizer", "photo and signature resizer for all exams", "photo resizer for all exams", "all exam photo and signature resizer"],
  "/tools/india-visa-photo": ["indian visa photo size", "india visa photo requirements", "india e visa photo", "indian visa photo resize"],
  "/tools/pan-card-photo": ["pan card photo size", "pan card signature size", "pan card photo size in kb", "nsdl pan photo size", "pan card photo resize"],
  "/tools/youtube-thumbnail": ["youtube thumbnail size", "youtube thumbnail size maker", "youtube shorts thumbnail size", "thumbnail without cropping"],
  "/tools/whatsapp-dp-without-crop": ["whatsapp dp without crop", "full dp for whatsapp", "whatsapp dp maker", "whatsapp dp size converter"],
};

const results = [];
function check(name, ok, detail = "") {
  results.push({ name, ok: Boolean(ok), detail });
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}${detail ? `  — ${detail}` : ""}`);
}
/** Visible words only (scripts other than JSON-LD removed), lower case, punctuation as spaces: "100 KB" ≠ "100kb". */
const words = (html) =>
  ` ${html
    .toLowerCase()
    .replace(/<script(?![^>]*ld\+json)[\s\S]*?<\/script>/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&[a-z#0-9]+;/g, " ")
    .replace(/[^a-z0-9]+/g, " ")} `;
const phrase = (p) => ` ${p.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim()} `;
const page = async (path) => words(await (await fetch(BASE + path)).text());

for (const [path, phrases] of Object.entries(SEARCHED)) {
  const text = await page(path);
  const missing = phrases.filter((p) => !text.includes(phrase(p)));
  check(`${path}: searched phrases on the page`, missing.length === 0, missing.length ? `missing: ${missing.join(" | ")}` : `${phrases.length}/${phrases.length}`);
}

// Site-wide: the share of keyword-map secondary phrases that appear on their pages.
const src = fs.readFileSync("lib/seo/keyword-map.ts", "utf8");
const entries = [...src.matchAll(/path: "([^"]+)",\s*primary: "[^"]+",[\s\S]*?secondary: \[([\s\S]*?)\]/g)].map((m) => ({
  path: m[1],
  secondary: [...m[2].matchAll(/"([^"]+)"/g)].map((x) => x[1]),
}));
let total = 0;
let present = 0;
for (const e of entries) {
  const text = await page(e.path);
  total += e.secondary.length;
  present += e.secondary.filter((p) => text.includes(phrase(p))).length;
}
check(`keyword map: at least ${SITE_FLOOR * 100}% of target phrases appear on their pages`, present / total >= SITE_FLOOR, `${present}/${total} (${Math.round((present / total) * 100)}%)`);

const failed = results.filter((r) => !r.ok);
console.log(`\n${results.length - failed.length}/${results.length} checks passed`);
process.exit(failed.length ? 1 : 0);
