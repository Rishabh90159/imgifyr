"use client";

import type { BackgroundCleanup, EncodeResult, ImageTransform, Job, ResultFor, TargetResult } from "@/lib/image-processing/types";
import { KB } from "@/lib/utils/format";
import type { SourceImage } from "./hooks";

/**
 * Produces a JPG that meets an output specification (exact pixels and/or a
 * file size range) using the shared pipeline. Shared by the passport photo
 * resizer, the passport hub and the exam/application photo pages.
 */
export interface OutputSpec {
  /** Exact output size. When omitted, the cropped area keeps its own size. */
  widthPx?: number;
  heightPx?: number;
  minKB?: number;
  maxKB?: number;
  /** Print resolution written into the JPG. */
  dpi?: number;
}

export interface SpecResult {
  blob: Blob;
  width: number;
  height: number;
  /** A maximum file size was set but couldn't be reached. */
  overMax: boolean;
  /** A minimum file size was set but even maximum quality is below it. */
  underMin: boolean;
  /** Bytes added (ignored by image viewers) to reach the minimum file size; pixels and picture unchanged. */
  paddedBytes: number;
}

type Run = <J extends Job>(job: J) => Promise<ResultFor<J> | null>;

const DEFAULT_QUALITY = 0.92;

export async function runSpec(
  run: Run,
  image: SourceImage,
  spec: OutputSpec,
  transform: ImageTransform,
  cleanup?: BackgroundCleanup,
): Promise<SpecResult | null> {
  const exact = spec.widthPx && spec.heightPx ? { width: spec.widthPx, height: spec.heightPx } : null;
  const crop = transform.crop;
  // Without an exact size, the output keeps the crop's own pixel size.
  const natural = exact ?? { width: crop?.width ?? image.width, height: crop?.height ?? image.height };
  const base = { sourceId: image.id, file: image.file, transform, cleanup, dpi: spec.dpi };

  const minBytes = spec.minKB ? spec.minKB * KB : 0;
  const maxBytes = spec.maxKB ? Math.floor(spec.maxKB * KB) : null;
  // With a range, aim for its middle (35 KB for 20–50 KB): safely clear of both limits, whichever way a portal counts KB.
  const aim = minBytes && maxBytes ? Math.round((minBytes + maxBytes) / 2) : maxBytes;

  let out: { blob: Blob; width: number; height: number };
  let overMax = false;
  if (spec.maxKB && aim) {
    const found: TargetResult | null = await run({
      ...base,
      kind: "target",
      sourceMime: image.mime,
      targetBytes: aim,
      mime: "image/jpeg",
      // Exact pixel sizes must never change; otherwise shrinking is the better way to fit a small limit.
      allowResize: !exact,
      background: "#ffffff",
      width: exact?.width,
      height: exact?.height,
    });
    if (!found) return null;
    out = found;
    overMax = maxBytes !== null && found.blob.size > maxBytes;
  } else {
    const encoded: EncodeResult | null = await run({
      ...base,
      kind: "encode",
      width: natural.width,
      height: natural.height,
      mime: "image/jpeg",
      quality: DEFAULT_QUALITY,
      background: "#ffffff",
    });
    if (!encoded) return null;
    out = encoded;
  }

  // A minimum without a maximum: maximum quality at the same dimensions is the first way to reach it. (With a range, the
  // search above already found the best quality that fits the middle.)
  if (spec.minKB && !maxBytes && out.blob.size < minBytes) {
    const best = await run({
      ...base,
      kind: "encode",
      width: out.width,
      height: out.height,
      mime: "image/jpeg",
      quality: 1,
      background: "#ffffff",
    });
    if (!best) return null;
    if (best.blob.size > out.blob.size && (!spec.maxKB || best.blob.size <= spec.maxKB * KB)) {
      out = { blob: best.blob, width: best.width, height: best.height };
    }
  }

  // Still below the aim (very clean photos compress too well): add bytes that image viewers ignore, keeping the exact pixels
  // and picture. With a range the file is filled to its middle; with only a minimum, to just above it (a small margin covers
  // portals that count a KB as 1,000 bytes).
  let paddedBytes = 0;
  const fillTo = minBytes ? (maxBytes && aim ? aim : Math.ceil(minBytes) + 512) : 0;
  if (fillTo && out.blob.size < fillTo && !overMax) {
    const target = Math.min(fillTo, maxBytes ?? Infinity);
    if (target >= minBytes) {
      const padded = await run({ kind: "inflate", sourceId: `${image.id}:min:${out.blob.size}`, file: out.blob, noCache: true, sourceMime: "image/jpeg", targetBytes: target, method: "pad" });
      if (!padded) return null;
      if (padded.blob.size >= minBytes && (!maxBytes || padded.blob.size <= maxBytes)) {
        paddedBytes = padded.blob.size - out.blob.size;
        out = { ...out, blob: padded.blob };
      }
    }
  }

  return {
    blob: out.blob,
    width: out.width,
    height: out.height,
    overMax,
    underMin: Boolean(spec.minKB && out.blob.size < spec.minKB * KB),
    paddedBytes,
  };
}

/** Enlargement steps tried by `growToMinimum`, smallest first. */
const GROW_STEPS = [1.25, 1.5, 2, 2.5, 3, 4, 5, 6, 8];

/**
 * When a source only *prefers* a pixel size and a file at that size can't reach
 * the minimum KB (very clean images compress too well), try progressively
 * larger sizes with the same shape until the minimum is met. Only used when
 * the user asks for it, because it changes the dimensions.
 */
export async function growToMinimum(
  run: Run,
  image: SourceImage,
  spec: OutputSpec,
  transform: ImageTransform,
  cleanup?: BackgroundCleanup,
): Promise<{ result: SpecResult; spec: OutputSpec } | null> {
  if (!spec.widthPx || !spec.heightPx || !spec.minKB) return null;
  let last: { result: SpecResult; spec: OutputSpec } | null = null;
  for (const step of GROW_STEPS) {
    const grown: OutputSpec = { ...spec, widthPx: Math.round(spec.widthPx * step), heightPx: Math.round(spec.heightPx * step) };
    const result = await runSpec(run, image, grown, transform, cleanup);
    if (!result) return null;
    last = { result, spec: grown };
    if (!result.underMin) break;
  }
  return last;
}
