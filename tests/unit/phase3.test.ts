import { describe, expect, it } from "vitest";
import { QUALITY, searchTargetSize, type ScaledEncoder } from "@/lib/image-processing/target-size";
import { APPLICATIONS } from "@/lib/requirements/applications";
import { PASSPORT_NOT_VERIFIED, PASSPORT_REQUIREMENTS } from "@/lib/requirements/passports";
import { formatKbRange, latestVerification, type RequirementSet } from "@/lib/requirements/types";
import { allTools, getTool, navGroupOf, toolsIn, type ToolId } from "@/lib/tools/registry";

/** Hosts we accept as official sources. Anything else fails the build. */
const OFFICIAL_HOSTS = [
  "gprb.gujarat.gov.in",
  // OJAS, where GPRB publishes its detailed advertisements.
  "ojas.gujarat.gov.in",
  "www.ibps.in",
  "sbi.bank.in",
  "afcat.edcil.co.in",
  "iafrecruitment.edcil.co.in",
  "joinindianarmy.nic.in",
  "cdn.s3waas.gov.in",
  "uppbpb.gov.in",
  "indiapost.gov.in",
  "cetcell.mahacet.org",
  "www.rrbcdg.gov.in",
  "ssc.gov.in",
  "neet.nta.nic.in",
  "rrb.indianrailways.gov.in",
  "upsssc.gov.in",
  "dsssb.delhi.gov.in",
  // NTA's JEE Main bulletin is hosted on the government S3WaaS CDN and linked from jeemain.nta.nic.in.
  "cdnbbsr.s3waas.gov.in",
  // UPESSC's myOTR portal, linked from upessc.up.gov.in.
  "apply.upessc.org",
  // UPESSC's own site, which hosts the UPTET advertisement.
  "upessc.up.gov.in",
  // Bundelkhand University, Jhansi, which runs UP B.Ed JEE.
  "bujhansi.ac.in",
  // VMOU Kota's PTET 2026 site.
  "ptetvmoukota2026.in",
  // VMOU Kota's Pre D.El.Ed (BSTC) 2026 site.
  "predeledraj2026.com",
  // Bihar CET-B.Ed portal's document CDN, linked from biharcetbed-brabu.in.
  "d16rxdsdysn1nu.cloudfront.net",
  // BCECE Board (DCECE).
  "bceceboard.bihar.gov.in",
  // Central Selection Board of Constable, Bihar.
  "csbc.bihar.gov.in",
  "htet2026.org",
  // UPSC Common Application Form instructions.
  "upsconline.nic.in",
  // RBI's document server (recruitment advertisements and appendices).
  "rbidocs.rbi.org.in",
  "www.nabard.org",
  "www.keralapsc.gov.in",
  "tnpsc.gov.in",
  "bpsc.bihar.gov.in",
  "uppsc.up.nic.in",
  "rssb.rajasthan.gov.in",
  "mpsconline.gov.in",
  "www.rrccr.com",
  "indianbank.bank.in",
  // KEA's notices, linked from cetonline.karnataka.gov.in/kea.
  "cetonline.karnataka.gov.in",
  "sarathi.parivahan.gov.in",
  "voters.eci.gov.in",
  "tin.tin.proteantech.in",
  "indianvisaonline.gov.in",
  "www.passportindia.gov.in",
  "www.gov.uk",
  "www.canada.ca",
  "eforms.state.gov",
  "mzv.gov.cz",
];

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
const allSets: RequirementSet[] = [...Object.values(APPLICATIONS).flatMap((app) => app.sets), ...PASSPORT_REQUIREMENTS];

describe("requirement data", () => {
  it("every requirement cites an official https source with a real verification date", () => {
    for (const set of allSets) {
      const url = new URL(set.source.url);
      expect(url.protocol, set.id).toBe("https:");
      expect(OFFICIAL_HOSTS, `${set.id}: ${url.host}`).toContain(url.host);
      expect(set.source.lastVerified, set.id).toMatch(ISO_DATE);
      expect(Date.parse(set.source.lastVerified), `${set.id} verified in the future`).toBeLessThanOrEqual(Date.now());
      expect(set.source.title.length, set.id).toBeGreaterThan(5);
      expect(set.source.publisher.length, set.id).toBeGreaterThan(2);
    }
  });

  it("ids are unique", () => {
    const ids = allSets.map((s) => s.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("size ranges and shapes are internally consistent", () => {
    for (const set of allSets) {
      for (const spec of [set.photo, set.signature]) {
        if (!spec) continue;
        if (spec.minKB && spec.maxKB) expect(spec.minKB, set.id).toBeLessThan(spec.maxKB);
        expect((spec.widthPx === undefined) === (spec.heightPx === undefined), `${set.id}: width and height go together`).toBe(true);
        if (spec.widthPx && spec.heightPx && spec.aspect) {
          expect(spec.aspect, set.id).toBeCloseTo(spec.widthPx / spec.heightPx, 3);
        }
        if (spec.widthPx) expect(spec.pixelBasis, `${set.id}: pixel sizes must say how they relate to the source`).toBeDefined();
        expect(spec.rules.length, set.id).toBeGreaterThan(0);
      }
      expect(set.photo || set.signature || set.livePhotoCapture, set.id).toBeTruthy();
    }
  });

  // Regression guards: these values are deliberately absent because the sources don't state them.
  it("doesn't invent values the official sources don't state", () => {
    const neet = APPLICATIONS.neet.sets[0];
    expect(neet.photo?.widthPx).toBeUndefined();
    expect(neet.photo?.aspect).toBeUndefined();
    expect(neet.photo).toMatchObject({ minKB: 10, maxKB: 200 });
    expect(neet.signature).toMatchObject({ minKB: 10, maxKB: 100 });

    for (const ssc of APPLICATIONS.ssc.sets) {
      expect(ssc.photo, "SSC 2026 captures the photo live; there is no upload spec").toBeUndefined();
      expect(ssc.livePhotoCapture).toBeDefined();
      expect(ssc.signature).toMatchObject({ minKB: 10, maxKB: 20 });
      expect(ssc.signature?.widthPx).toBeUndefined();
    }

    const jee = APPLICATIONS.jee.sets[0];
    expect(jee.photo).toMatchObject({ format: "JPG/JPEG", minKB: 10, maxKB: 200 });
    expect(jee.signature).toMatchObject({ format: "JPG/JPEG", minKB: 10, maxKB: 100 });
    expect(jee.photo?.widthPx, "the JEE (Main) 2027 bulletin gives no pixel size").toBeUndefined();
    expect(jee.signature?.widthPx).toBeUndefined();

    const upessc = APPLICATIONS.upessc.sets[0];
    for (const spec of [upessc.photo, upessc.signature, upessc.declaration]) {
      expect(spec, "UPESSC myOTR: photo, signature and declaration are each JPG or PNG, 10–100 KB").toMatchObject({ format: "JPG or PNG", minKB: 10, maxKB: 100 });
      expect(spec?.widthPx).toBeUndefined();
    }

    const upsc = APPLICATIONS.upsc.sets[0];
    expect(upsc.photo, "UPSC CAF: colour JPG 20–200 KB, face 75%, no pixel size").toMatchObject({ minKB: 20, maxKB: 200, faceCoverage: 75 });
    expect(upsc.photo?.widthPx).toBeUndefined();
    expect(upsc.signature, "UPSC CAF: triple signature 20–100 KB, 350–500 px").toMatchObject({ minKB: 20, maxKB: 100, pixelBasis: "range", pixelRange: { min: 350, max: 500 } });
    expect(upsc.livePhotoCapture).toBeTruthy();

    for (const set of [...APPLICATIONS.ibps.sets, ...APPLICATIONS.sbi.sets]) {
      expect(set.photo).toMatchObject({ widthPx: 200, heightPx: 230, minKB: 20, maxKB: 50, pixelBasis: "preferred" });
      expect(set.signature).toMatchObject({ widthPx: 140, heightPx: 60, minKB: 10, maxKB: 20, pixelBasis: "preferred" });
    }
  });

  it("passport data covers only verified countries and lists the rest as unverified", () => {
    const countries = new Set(PASSPORT_REQUIREMENTS.map((s) => s.group));
    expect([...countries].sort()).toEqual(["Canada", "India", "Schengen visa", "United Kingdom", "United States"]);
    for (const item of PASSPORT_NOT_VERIFIED) expect(countries.has(item.country)).toBe(false);
    const india = PASSPORT_REQUIREMENTS.find((s) => s.id === "india-passport-print")!;
    expect(india.photo).toMatchObject({ widthPx: 413, heightPx: 531, pixelBasis: "derived", dpi: 300 });
    expect(india.photo?.format).toBeUndefined();
  });

  it("formats KB ranges for display", () => {
    expect(formatKbRange({ minKB: 20, maxKB: 50 })).toBe("20 KB – 50 KB");
    expect(formatKbRange({ minKB: 50, maxKB: 10240 })).toBe("50 KB – 10 MB");
    expect(formatKbRange({ maxKB: 20 })).toBe("up to 20 KB");
    expect(formatKbRange({})).toBeNull();
  });
});

describe("registry and freshness", () => {
  const pages: Record<string, RequirementSet[]> = {
    "ssc-photo": APPLICATIONS.ssc.sets,
    "ibps-photo": APPLICATIONS.ibps.sets,
    "sbi-photo": APPLICATIONS.sbi.sets,
    "neet-photo": APPLICATIONS.neet.sets,
    "rrb-photo": APPLICATIONS.rrb.sets,
    "upsssc-photo": APPLICATIONS.upsssc.sets,
    "dsssb-photo": APPLICATIONS.dsssb.sets,
    "jee-main-photo": APPLICATIONS.jee.sets,
    "upessc-photo": APPLICATIONS.upessc.sets,
    "uptet-photo": APPLICATIONS.uptet.sets,
    "up-bed-jee-photo": APPLICATIONS.upBedJee.sets,
    "ptet-photo": APPLICATIONS.ptet.sets,
    "bstc-photo": APPLICATIONS.bstc.sets,
    "bihar-bed-cet-photo": APPLICATIONS.biharBedCet.sets,
    "dcece-photo": APPLICATIONS.dcece.sets,
    "bihar-police-photo": APPLICATIONS.biharPolice.sets,
    "htet-photo": APPLICATIONS.htet.sets,
    "upsc-photo": APPLICATIONS.upsc.sets,
    "nda-cds-photo": APPLICATIONS.upsc.sets,
    "rrc-apprentice-photo": APPLICATIONS.rrc.sets,
    "indian-bank-photo": APPLICATIONS.indianBank.sets,
    "rbi-photo": APPLICATIONS.rbi.sets,
    "nabard-photo": APPLICATIONS.nabard.sets,
    "agniveer-vayu-photo": APPLICATIONS.agniveerVayu.sets,
    "army-agniveer-photo": APPLICATIONS.armyAgniveer.sets,
    "kerala-psc-photo": APPLICATIONS.keralaPsc.sets,
    "tnpsc-photo": APPLICATIONS.tnpsc.sets,
    "bpsc-photo": APPLICATIONS.bpsc.sets,
    "uppsc-photo": APPLICATIONS.uppsc.sets,
    "rsmssb-photo": APPLICATIONS.rssb.sets,
    "mpsc-photo": APPLICATIONS.mpsc.sets,
    "kea-photo": APPLICATIONS.kea.sets,
    "driving-licence-photo": APPLICATIONS.sarathi.sets,
    "voter-id-photo": APPLICATIONS.eci.sets,
    "pan-card-photo": APPLICATIONS.pan.sets,
    "india-visa-photo": APPLICATIONS.indiaVisa.sets,
    "passport-photo": PASSPORT_REQUIREMENTS,
  };

  it("a page's lastmod is never older than its newest verified requirement", () => {
    for (const [id, sets] of Object.entries(pages)) {
      const latest = latestVerification(sets)!;
      expect(getTool(id as ToolId).updated >= latest, `${id}: updated ${getTool(id as ToolId).updated} < verified ${latest}`).toBe(true);
    }
  });

  it("has 114 tools in five navigation groups, each related list pointing to other existing tools", () => {
    expect(allTools).toHaveLength(124);
    expect(toolsIn("size").map((t) => t.id)).toEqual(["10kb-photo", "20kb-photo", "30kb-photo", "50kb-photo", "100kb-photo", "200kb-photo", "500kb-photo", "200x230-photo", "413x531-photo", "630x810-photo", "600x600-photo", "140x60-signature", "20kb-signature", "30kb-signature", "mb-to-kb-converter"]);
    expect(toolsIn("application")).toHaveLength(49);
    expect(toolsIn("image")).toHaveLength(32);
    expect(toolsIn("convert")).toHaveLength(14);
    expect(toolsIn("pdf").map((t) => t.id)).toEqual(["word-to-pdf", "pdf-to-word", "merge-pdf", "compress-pdf", "compress-pdf-to-50kb", "compress-pdf-to-100kb", "compress-pdf-to-200kb", "compress-pdf-to-300kb", "compress-pdf-to-500kb", "compress-pdf-to-1mb", "compress-pdf-to-2mb", "document-scanner", "pdf-to-jpg", "pdf-to-png"]);
    const ids = new Set(allTools.map((t) => t.id));
    for (const tool of allTools) {
      expect(tool.related.length, tool.id).toBeGreaterThanOrEqual(3);
      expect(tool.related.length, tool.id).toBeLessThanOrEqual(6);
      expect(tool.related, tool.id).not.toContain(tool.id);
      for (const r of tool.related) expect(ids.has(r), `${tool.id} → ${r}`).toBe(true);
      expect(navGroupOf(tool)).toBeTruthy();
    }
  });
});

describe("quality ceiling in the target search", () => {
  const encoder: ScaledEncoder = async (scale, quality) => {
    const w = Math.round(1000 * scale);
    const h = Math.round(800 * scale);
    const size = Math.round(600 + w * h * 0.4 * (0.08 + 0.92 * quality ** 2.2));
    return { blob: new Blob([new Uint8Array(size)]), width: w, height: h };
  };

  it("never exceeds the cap, even when a higher quality would fit", async () => {
    const result = await searchTargetSize(encoder, { targetBytes: 10_000_000, allowResize: true, minScale: 0.05, maxQuality: 0.6 });
    expect(result.outcome).toBe("met");
    expect(result.attempt.quality).toBeLessThanOrEqual(0.6);
    expect(result.attempt.scale).toBe(1);
  });

  it("without a cap behaves as before", async () => {
    const result = await searchTargetSize(encoder, { targetBytes: 10_000_000, allowResize: true, minScale: 0.05 });
    expect(result.attempt.quality).toBe(QUALITY.max);
  });

  it("still meets a tight target with a cap", async () => {
    const result = await searchTargetSize(encoder, { targetBytes: 30_000, allowResize: true, minScale: 0.05, maxQuality: 0.5 });
    expect(result.outcome).toBe("met");
    expect(result.attempt.blob.size).toBeLessThanOrEqual(30_000);
    expect(result.attempt.quality).toBeLessThanOrEqual(0.5);
  });
});

describe("scaled size limits (regression: 63 MP image on a KB page)", () => {
  it("never rounds over the 50 MP canvas limit", async () => {
    const { scaledSize } = await import("@/lib/image-processing/core");
    const { LIMITS } = await import("@/lib/image-processing/formats");
    for (const [W, H] of [[9000, 7000], [16000, 12000], [12345, 6789], [10000, 10000]]) {
      const scale = Math.min(1, Math.sqrt(LIMITS.maxOutputPixels / (W * H)));
      const { width, height } = scaledSize(W, H, scale);
      expect(width * height, `${W}×${H}`).toBeLessThanOrEqual(LIMITS.maxOutputPixels);
      expect(width * height, `${W}×${H}`).toBeGreaterThan(LIMITS.maxOutputPixels * 0.998);
    }
    expect(scaledSize(4000, 3000, 0.25)).toEqual({ width: 1000, height: 750 });
  });
});
