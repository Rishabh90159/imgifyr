"use client";

import { useEffect, useId, useState } from "react";
import { ResultPanel, type ResultImage } from "@/components/before-after/result-panel";
import { PrintSheet } from "./print-sheet";
import { ImageCropper } from "@/components/cropper/image-cropper";
import { OrientationControls } from "@/components/cropper/orientation-controls";
import { useCropState } from "@/components/cropper/use-crop";
import { Alert } from "@/components/controls/alert";
import { FieldLabel, inputClass, Segmented } from "@/components/controls/fields";
import { track } from "@/lib/analytics";
import { toImageToolError } from "@/lib/image-processing/errors";
import { FORMATS, RASTER_INPUT_FORMATS } from "@/lib/image-processing/formats";
import type { BackgroundCleanup } from "@/lib/image-processing/types";
import { formatKbRange, IMAGE_KINDS, type ImageKind, type ImageSpec, type RequirementSet, pixelsMeetSpec, rangeText } from "@/lib/requirements/types";
import type { ToolId } from "@/lib/tools/registry";
import { formatBytes, formatDimensions, KB, outputFileName, sizeBucket } from "@/lib/utils/format";
import { useJobRunner, useSourceImage, useToolOpen, type SourceImage } from "./hooks";
import { growToMinimum, runSpec, type OutputSpec } from "./spec-runner";
import { ActionButton, ToolWorkspace } from "./tool-workspace";

const CUSTOM = "custom";

interface CustomSpec {
  width: string;
  height: string;
  minKB: string;
  maxKB: string;
}

interface Made {
  key: string;
  kind: ImageKind;
  image: ResultImage;
  spec: OutputSpec;
  overMax: boolean;
  underMin: boolean;
  /** Bytes added to reach the minimum file size, with the pixels unchanged. */
  paddedBytes?: number;
  /** Set when the user chose to enlarge a "preferred" pixel size, or an image whose source states no pixel size, to reach the minimum KB. */
  grownFrom?: { width: number; height: number };
}

export interface RequirementPhotoToolProps {
  tool: ToolId;
  sets: RequirementSet[];
  /** Label for the first picker when sets are grouped (e.g. "Country"). Sets need a `group`. */
  groupLabel?: string;
  /** Label for the requirement picker, e.g. "Exam / notification". */
  setLabel: string;
  /** Short name used in messages, e.g. "IBPS". */
  appName: string;
}

function parseOptional(value: string): number | undefined | null {
  if (!value.trim()) return undefined;
  const n = Number(value.trim());
  return Number.isFinite(n) && n > 0 ? n : null;
}

function customToSpec(c: CustomSpec): { spec: OutputSpec | null; error: string | null } {
  const w = parseOptional(c.width);
  const h = parseOptional(c.height);
  const min = parseOptional(c.minKB);
  const max = parseOptional(c.maxKB);
  if (w === null || h === null || min === null || max === null) return { spec: null, error: "Use positive numbers, or leave a field empty." };
  if ((w === undefined) !== (h === undefined)) return { spec: null, error: "Enter both width and height in pixels, or leave both empty." };
  if (w !== undefined && h !== undefined && (!Number.isInteger(w) || !Number.isInteger(h) || w < 20 || h < 20 || w > 6000 || h > 6000)) {
    return { spec: null, error: "Width and height must be whole numbers between 20 and 6000 pixels." };
  }
  if (max !== undefined && max < 2) return { spec: null, error: "The maximum file size must be at least 2 KB." };
  if (min !== undefined && max !== undefined && min >= max) return { spec: null, error: "The minimum file size must be smaller than the maximum." };
  return { spec: { widthPx: w, heightPx: h, minKB: min, maxKB: max }, error: null };
}

function specToOutput(spec: ImageSpec): OutputSpec {
  return { widthPx: spec.widthPx, heightPx: spec.heightPx, minKB: spec.minKB, maxKB: spec.maxKB, dpi: spec.dpi };
}

/**
 * Prepares a photo or signature for a specific application from verified
 * requirement data. Every value comes from `sets`; when none applies, the user
 * enters the numbers from their own notification.
 */
export function RequirementPhotoTool(props: RequirementPhotoToolProps) {
  // Anchor target for the "jump to the tool" link in the requirement summary.
  return (
    <div id="prepare" className="scroll-mt-4">
      <RequirementPhotoToolInner {...props} />
    </div>
  );
}

/** What the size check can't judge, per kind of image. */
const CANT_CHECK: Record<ImageKind, string> = {
  photo: "It can't check pose, lighting, expression, background or how recent the photo is.",
  signature: "It can't check that the signature is yours, matches your usual signature, or isn't in capital letters.",
  thumb: "It can't check that the ridges are clear or that the right finger was used. Zoom in on the result before uploading.",
  declaration: "It can't check the wording, your handwriting or capital letters. Read the result once before uploading.",
};

const KIND_TEXT: Record<ImageKind, { option: string; prompt: string; button: string; busy: string; crop: string; heading: string }> = {
  photo: { option: "Photograph", prompt: "Drop your photo", button: "Create photo file", busy: "Preparing photo…", crop: "Photo crop area", heading: "Your photo file" },
  signature: {
    option: "Signature",
    prompt: "Drop a photo or scan of your signature",
    button: "Create signature file",
    busy: "Preparing signature…",
    crop: "Signature crop area",
    heading: "Your signature file",
  },
  thumb: {
    option: "Thumb impression",
    prompt: "Drop a photo or scan of your thumb impression",
    button: "Create thumb impression file",
    busy: "Preparing thumb impression…",
    crop: "Thumb impression crop area",
    heading: "Your thumb impression file",
  },
  declaration: {
    option: "Declaration",
    prompt: "Drop a photo or scan of your hand-written declaration",
    button: "Create declaration file",
    busy: "Preparing declaration…",
    crop: "Declaration crop area",
    heading: "Your declaration file",
  },
};

// Some forms ask for index finger impressions instead of a thumb (UP B.Ed JEE); the thumb slot then says "finger".
const FINGER_TEXT: (typeof KIND_TEXT)["thumb"] = {
  option: "Finger impression",
  prompt: "Drop a photo or scan of your finger impression",
  button: "Create finger impression file",
  busy: "Preparing finger impression…",
  crop: "Finger impression crop area",
  heading: "Your finger impression file",
};

// Forms that want the signature twice, in English and in Hindi (Bihar Police, CSBC): the signature slot holds the
// English one and the declaration slot, labelled "Signature in Hindi", holds the Hindi one.
function signatureText(language: string): (typeof KIND_TEXT)["signature"] {
  const lower = language.toLowerCase();
  return {
    option: `${language} signature`,
    prompt: `Drop a photo or scan of your signature in ${language}`,
    button: `Create ${lower} signature file`,
    busy: `Preparing ${lower} signature…`,
    crop: `${language} signature crop area`,
    heading: `Your ${lower} signature file`,
  };
}

// Agniveervayu asks for a parent's signature from candidates under 18; the declaration slot then holds it.
const PARENT_SIGNATURE_TEXT: (typeof KIND_TEXT)["signature"] = {
  option: "Parent's signature",
  prompt: "Drop a photo or scan of your parent's signature",
  button: "Create parent's signature file",
  busy: "Preparing parent's signature…",
  crop: "Parent's signature crop area",
  heading: "Your parent's signature file",
};

/** A declaration slot labelled as a signature (Hindi signature, parent's signature) is checked like a signature. */
function cantCheck(kind: ImageKind, label?: string): string {
  return kind === "declaration" && label && /signature/i.test(label) ? CANT_CHECK.signature : CANT_CHECK[kind];
}

function RequirementPhotoToolInner({ tool, sets, groupLabel, setLabel, appName }: RequirementPhotoToolProps) {
  useToolOpen(tool);
  const { source, loading, error, select, clear, setError } = useSourceImage({ tool, accept: RASTER_INPUT_FORMATS });
  const runner = useJobRunner();
  const groupId = useId();
  const setId = useId();
  const thresholdId = useId();

  const groups = groupLabel ? [...new Set(sets.map((s) => s.group ?? ""))] : [];
  const [group, setGroup] = useState(groups[0] ?? "");
  const visibleSets = groupLabel ? sets.filter((s) => (s.group ?? "") === group) : sets;
  const [selected, setSelected] = useState<string>(visibleSets[0]?.id ?? CUSTOM);
  const set = visibleSets.find((s) => s.id === selected) ?? null;

  const kinds: ImageKind[] = set ? IMAGE_KINDS.filter((k) => set[k]) : ["photo", "signature"];
  const [kindChoice, setKindChoice] = useState<ImageKind>("photo");
  const kind = kinds.includes(kindChoice) ? kindChoice : kinds[0];
  const imageSpec = set ? set[kind] : undefined;

  const [custom, setCustom] = useState<CustomSpec>({ width: "", height: "", minKB: "", maxKB: "" });
  const customResult = set ? null : customToSpec(custom);
  const output: OutputSpec | null = imageSpec ? specToOutput(imageSpec) : (customResult?.spec ?? null);
  const specError = customResult?.error ?? null;

  // Ink on paper gets a white background by default; a thumb impression doesn't, because a strong clean-up can erase its ridges.
  const [cleanBgByKind, setCleanBgByKind] = useState<Record<ImageKind, boolean>>({ photo: false, signature: true, thumb: false, declaration: true });
  const cleanBg = cleanBgByKind[kind];
  const setCleanBg = (value: boolean) => setCleanBgByKind((current) => ({ ...current, [kind]: value }));
  const [threshold, setThreshold] = useState(190);
  const cleanup: BackgroundCleanup | undefined = kind !== "photo" && cleanBg ? { threshold, to: "white" } : undefined;
  const kindText = (k: ImageKind) => {
    const label = set?.[k]?.label ?? "";
    if (k === "thumb" && /finger/i.test(label)) return FINGER_TEXT;
    if ((k === "signature" || k === "declaration") && /parent/i.test(label)) return PARENT_SIGNATURE_TEXT;
    const language = label.match(/signature in (English|Hindi)/i)?.[1];
    if ((k === "signature" || k === "declaration") && language) return signatureText(language[0].toUpperCase() + language.slice(1).toLowerCase());
    return KIND_TEXT[k];
  };
  const text = kindText(kind);
  // NTA's "80% of the photo is the face" rule gets its own crop guide and a hint on how to use it.
  const faceRule = kind === "photo" && imageSpec?.faceCoverage === 80;

  const aspect = imageSpec?.aspect ?? (output?.widthPx && output.heightPx ? output.widthPx / output.heightPx : null);
  const cropState = useCropState(source, aspect);
  const [made, setMade] = useState<Made | null>(null);
  // A just-chosen photo waiting to be made without a tap (see the effect below).
  const [autoFor, setAutoFor] = useState<string | null>(null);

  const presetName = set?.id ?? CUSTOM;
  const settingsKey = source && output ? JSON.stringify([source.id, presetName, kind, output, cropState.transform, cleanup]) : "";
  const current = made?.key === settingsKey ? made : null;

  const changeGroup = (value: string) => {
    setGroup(value);
    setSelected(sets.find((s) => (s.group ?? "") === value)?.id ?? CUSTOM);
  };

  const onFile = async (file: File) => {
    runner.cancel();
    const loaded = await select(file);
    if (!loaded) return;
    setMade(null);
    setAutoFor(loaded.id);
    track("application_photo_started", { tool, preset: presetName, mode: kind, input_format: FORMATS[loaded.mime].label });
  };

  const reset = () => {
    runner.cancel();
    clear();
    setMade(null);
    setAutoFor(null);
  };

  const create = async (image: SourceImage, spec: OutputSpec) => {
    setError(null);
    try {
      const result = await runSpec(runner.run, image, spec, cropState.transform, cleanup);
      if (!result) return;
      setMade({
        key: settingsKey,
        kind,
        image: { blob: result.blob, width: result.width, height: result.height, mime: "image/jpeg" },
        spec,
        overMax: result.overMax,
        underMin: result.underMin,
        paddedBytes: result.paddedBytes,
      });
      track("application_photo_completed", {
        tool,
        preset: presetName,
        mode: kind,
        size_bucket: sizeBucket(image.size),
        outcome: result.overMax ? "over-max" : result.underMin ? "under-min" : result.paddedBytes ? "met-padded" : "met",
      });
    } catch (caught) {
      const normalized = toImageToolError(caught);
      setError(normalized);
      track("processing_failed", { tool, error_code: normalized.code });
    }
  };

  // Make the file without a tap when there is nothing to frame: the requirement sets a shape and the photo
  // already has it, so the crop is the whole photo. Otherwise the person positions the crop and taps.
  const fitsShape = Boolean(source && aspect && Math.abs(source.width / source.height - aspect) / aspect <= 0.01);
  useEffect(() => {
    if (!source || autoFor !== source.id) return;
    if (!output || !fitsShape) {
      setAutoFor(null);
      return;
    }
    // Wait until the crop has been reset for this photo (it may still hold the previous photo's crop).
    if (cropState.crop.width < 0.999 || cropState.crop.height < 0.999 || cropState.rotation !== 0) return;
    setAutoFor(null);
    void create(source, output);
    // create reads the current settings; it runs once per chosen photo.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [source, autoFor, output, fitsShape, cropState.crop, cropState.rotation]);

  const grow = async (image: SourceImage, spec: OutputSpec) => {
    setError(null);
    try {
      const grown = await growToMinimum(runner.run, image, spec, cropState.transform, cleanup);
      if (!grown) return;
      setMade({
        key: settingsKey,
        kind,
        image: { blob: grown.result.blob, width: grown.result.width, height: grown.result.height, mime: "image/jpeg" },
        spec: grown.spec,
        overMax: grown.result.overMax,
        underMin: grown.result.underMin,
        grownFrom: spec.widthPx && spec.heightPx ? { width: spec.widthPx, height: spec.heightPx } : undefined,
      });
      track("application_photo_completed", { tool, preset: presetName, mode: `${kind}-enlarged`, outcome: grown.result.underMin ? "under-min" : "met" });
    } catch (caught) {
      const normalized = toImageToolError(caught);
      setError(normalized);
      track("processing_failed", { tool, error_code: normalized.code });
    }
  };

  // The picker's parts: before a photo is added, the kind choice (and the country, for passports) sits above the upload
  // box and the notice settings below it; afterwards all of them sit together beside the crop preview.
  const groupPicker = groupLabel ? (
        <div>
          <FieldLabel htmlFor={groupId}>{groupLabel}</FieldLabel>
          <select id={groupId} value={group} onChange={(e) => changeGroup(e.target.value)} className={`${inputClass} mt-1.5`}>
            {groups.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
        </div>
      ) : null;

  const kindPicker =
    kinds.length > 1 ? (
      <Segmented<ImageKind>
        legend="What are you preparing?"
        value={kind}
        onChange={setKindChoice}
        options={kinds.map((k) => ({ value: k, label: kindText(k).option }))}
      />
    ) : null;

  const noticePicker = (
    <>
      <div>
        {/* The full table, rules and official notice sit right below the tool; the link shares the notice label's row. */}
        <div className="flex flex-wrap items-center justify-between gap-x-3">
          <FieldLabel htmlFor={setId}>{setLabel}</FieldLabel>
          <a href="#requirements-heading" className="inline-flex min-h-11 items-center gap-1 text-sm font-medium text-accent underline underline-offset-2 hover:text-accent-hover">
            Full requirements
            <svg width="12" height="12" viewBox="0 0 14 14" aria-hidden="true">
              <path d="M7 2v9M3 7.5l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
        <select id={setId} value={set ? set.id : CUSTOM} onChange={(e) => setSelected(e.target.value)} className={inputClass}>
          {visibleSets.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
          <option value={CUSTOM}>Other – enter the requirement from my notification</option>
        </select>
      </div>

      {/* A one-line note, not a boxed alert: the intro says the same, and the upload box should stay on the first screen. */}
      {set?.livePhotoCapture && !set.photo ? (
        <p className="text-sm leading-snug text-ink-soft">
          <strong className="font-semibold text-ink">The photo is captured live, not uploaded</strong>: the {appName} form takes
          it with your camera. Prepare your signature here.
        </p>
      ) : null}
    </>
  );

  // The size being applied depends on the kind, so it always follows the kind choice.
  const specPicker =
    set && imageSpec ? <SpecLine spec={imageSpec} /> : !set ? <CustomFields value={custom} onChange={setCustom} error={specError} /> : null;

  const picker = (
    <div className="space-y-4">
      {groupPicker}
      {noticePicker}
      {kindPicker}
      {specPicker}
    </div>
  );

  if (!source) {
    return (
      <div className="space-y-4">
        {groupPicker || kindPicker ? (
          <div className="space-y-4">
            {groupPicker}
            {kindPicker}
          </div>
        ) : null}
        <ToolWorkspace
          accept={RASTER_INPUT_FORMATS}
          source={null}
          loading={loading}
          error={error}
          onFile={onFile}
          onReset={reset}
          prompt={text.prompt}
          controls={null}
        />
        <div className="space-y-4 rounded-lg border border-line bg-canvas p-4 shadow-sm sm:p-5">
          {noticePicker}
          {specPicker}
        </div>
      </div>
    );
  }

  const controls = (
    <>
      {picker}
      <OrientationControls onRotate={cropState.rotate} onFlip={cropState.flip} flipped={cropState.flipH} />
      {faceRule ? (
        <p className="rounded-md border border-accent/20 bg-accent-soft px-3 py-2.5 text-sm text-ink-soft">
          <strong className="font-semibold text-ink">Face about 80% of the photo:</strong> crop close, so your face fills the
          dashed oval from forehead to chin, as the {appName} instructions ask.
        </p>
      ) : null}
      {kind !== "photo" ? (
        <div className="space-y-3">
          <label className="flex items-start gap-3 text-sm font-medium text-ink">
            <input
              type="checkbox"
              checked={cleanBg}
              onChange={(e) => setCleanBg(e.target.checked)}
              className="mt-0.5 h-5 w-5 shrink-0 accent-[var(--color-accent)]"
            />
            <span>
              Clean the paper background to white
              <span className="mt-0.5 block text-xs font-normal text-muted">
                {kind === "thumb"
                  ? "Use a light setting: a strong clean-up can erase the ridges, which must stay clearly visible."
                  : "Removes grey paper tones and shadows; keeps the ink."}
              </span>
            </span>
          </label>
          {cleanBg ? (
            <div>
              <div className="flex items-baseline justify-between gap-4">
                <FieldLabel htmlFor={thresholdId}>Clean-up strength</FieldLabel>
                <output htmlFor={thresholdId} className="font-mono text-sm tabular-nums text-ink">
                  {threshold}
                </output>
              </div>
              <input
                id={thresholdId}
                type="range"
                min={120}
                max={250}
                value={threshold}
                onChange={(e) => setThreshold(Number(e.target.value))}
                className="mt-2 h-2 w-full cursor-pointer accent-[var(--color-accent)]"
              />
            </div>
          ) : null}
        </div>
      ) : null}
      <ActionButton
        onClick={() => output && create(source, output)}
        busy={runner.busy}
        busyLabel={text.busy}
        progress={runner.progress}
        disabled={!output}
      >
        {current ? "Create again" : text.button}
      </ActionButton>
    </>
  );

  return (
    <ToolWorkspace
      accept={RASTER_INPUT_FORMATS}
      source={source}
      loading={loading}
      error={error}
      onFile={onFile}
      onReset={reset}
      prompt="Drop your photo"
      widePreview
      preview={
        <ImageCropper
          src={source.url}
          imageWidth={cropState.dims.width}
          imageHeight={cropState.dims.height}
          rotation={cropState.rotation}
          flipH={cropState.flipH}
          aspect={aspect}
          crop={cropState.crop}
          onChange={cropState.setCrop}
          guide={kind === "photo" ? (faceRule ? "face80" : "portrait") : "thirds"}
          label={text.crop}
        />
      }
      controls={controls}
      result={
        current ? (
          <>
          <ResultPanel
            tool={tool}
            heading={text.heading}
            original={source}
            output={current.image}
            fileName={imageSpec?.fileName ?? outputFileName(source.name, `${appName.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${kind}`, "jpg")}
            downloadLabel={`Download JPG (${formatBytes(current.image.blob.size)})`}
            downloadEvent="photo_downloaded"
            status={
              <Checklist
                made={current}
                spec={imageSpec}
                appName={appName}
                busy={runner.busy}
                onGrow={
                  current.underMin && !current.grownFrom && (imageSpec?.pixelBasis === "preferred" || imageSpec?.pixelBasis === "minimum" || !imageSpec?.widthPx) && output
                    ? // With no pixel size in the source, enlarging starts from the size just made.
                      () => grow(source, imageSpec?.widthPx ? output : { ...output, widthPx: current.image.width, heightPx: current.image.height })
                    : undefined
                }
              />
            }
          />
          {/* Printed passport photos (sizes in mm, converted at a known DPI) can be printed several to a sheet. */}
          {kind === "photo" && imageSpec?.pixelBasis === "derived" && imageSpec.dpi && imageSpec.widthPx && imageSpec.heightPx ? (
            <PrintSheet
              tool={tool}
              photo={current.image.blob}
              widthPx={imageSpec.widthPx}
              heightPx={imageSpec.heightPx}
              dpi={imageSpec.dpi}
              baseName={outputFileName(source.name, `${appName.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-photo`, "jpg").replace(/.jpg$/, "")}
            />
          ) : null}
          </>
        ) : null
      }
    />
  );
}

function SpecLine({ spec }: { spec: ImageSpec }) {
  const parts = [
    spec.pixelBasis === "range" && spec.pixelRange && spec.widthPx && spec.heightPx
      ? `${spec.widthPx} × ${spec.heightPx} px (within the accepted ${rangeText(spec)})`
      : spec.widthPx && spec.heightPx
      ? `${spec.widthPx} × ${spec.heightPx} px${spec.pixelBasis === "preferred" ? " (preferred)" : spec.pixelBasis === "minimum" ? " (minimum accepted)" : ""}`
      : spec.physical
        ? `${spec.physical}`
        : "Any pixel size (none specified)",
    formatKbRange(spec),
    spec.format,
  ].filter(Boolean);
  return (
    <p className="rounded-md border border-line bg-surface px-3 py-2 text-sm text-ink-soft">
      Applying: <span className="font-medium text-ink">{parts.join(" · ")}</span>
    </p>
  );
}

function Checklist({
  made,
  spec,
  appName,
  onGrow,
  busy,
}: {
  made: Made;
  spec?: ImageSpec;
  appName: string;
  onGrow?: () => void;
  busy: boolean;
}) {
  const { image, spec: out } = made;
  const size = image.blob.size;
  const checks: { label: string; ok: boolean; detail: string }[] = [];
  if (made.grownFrom && !spec?.widthPx) {
    checks.push({
      label: "Pixel size",
      ok: true,
      detail: `${formatDimensions(image.width, image.height)}, enlarged from ${made.grownFrom.width} × ${made.grownFrom.height} to reach the minimum file size; no pixel size is specified`,
    });
  } else if (made.grownFrom) {
    checks.push({
      label: "Pixel size",
      ok: image.width === out.widthPx && image.height === out.heightPx,
      detail: `${formatDimensions(image.width, image.height)}, enlarged from the ${spec?.pixelBasis === "minimum" ? "minimum" : "preferred"} ${made.grownFrom.width} × ${made.grownFrom.height} to reach the minimum file size`,
    });
  } else if (spec?.pixelBasis === "range" && spec.pixelRange) {
    const ok = pixelsMeetSpec(spec, image.width, image.height);
    checks.push({ label: "Pixel size", ok, detail: `${formatDimensions(image.width, image.height)} (accepted ${rangeText(spec)})` });
  } else if (out.widthPx && out.heightPx) {
    const ok = spec?.pixelBasis === "minimum" ? image.width >= out.widthPx && image.height >= out.heightPx : image.width === out.widthPx && image.height === out.heightPx;
    const word = spec?.pixelBasis === "preferred" ? "preferred" : spec?.pixelBasis === "minimum" ? "at least" : "required";
    checks.push({ label: "Pixel size", ok, detail: `${formatDimensions(image.width, image.height)} (${word} ${out.widthPx} × ${out.heightPx})` });
  } else {
    checks.push({ label: "Pixel size", ok: true, detail: `${formatDimensions(image.width, image.height)}; no pixel size is specified` });
  }
  if (out.minKB || out.maxKB) {
    const ok = (!out.minKB || size >= out.minKB * KB) && (!out.maxKB || size <= out.maxKB * KB);
    const padNote = made.paddedBytes ? `; filled up to the minimum with bytes image viewers ignore, so the picture and pixel size are unchanged` : "";
    checks.push({ label: "File size", ok, detail: `${formatBytes(size)} (required ${formatKbRange({ minKB: out.minKB, maxKB: out.maxKB })})${padNote}` });
  }
  checks.push({
    label: "Format",
    ok: !spec?.format || /jp(e)?g/i.test(spec.format),
    detail: spec?.format ? `JPG (accepted: ${spec.format})` : "JPG",
  });
  const allOk = checks.every((c) => c.ok);

  return (
    <>
      <ul className="divide-y divide-line rounded-md border border-line" aria-label="Requirement check">
        {checks.map((c) => (
          <li key={c.label} className="flex items-start gap-3 px-4 py-2.5 text-sm">
            <span aria-hidden="true" className={`mt-0.5 font-semibold ${c.ok ? "text-success-ink" : "text-warning"}`}>
              {c.ok ? "✓" : "!"}
            </span>
            <span>
              <span className="font-medium text-ink">
                {c.label}: <span className="sr-only">{c.ok ? "meets the requirement" : "does not meet the requirement"}. </span>
              </span>
              <span className="text-ink-soft">{c.detail}</span>
            </span>
          </li>
        ))}
      </ul>
      {made.overMax ? (
        <Alert tone="warning" title={`Couldn't get under ${out.maxKB} KB at this size`}>
          The smallest file at {formatDimensions(image.width, image.height)} is {formatBytes(size)}. A plainer background or a
          tighter crop compresses better.
        </Alert>
      ) : made.underMin ? (
        <Alert tone="warning" title={`The file is below the ${out.minKB} KB minimum`}>
          Even at maximum quality this image is {formatBytes(size)} at {formatDimensions(image.width, image.height)}. Portals usually
          reject files below their minimum.{" "}
          {onGrow && !spec?.widthPx
            ? "The notification sets no pixel size, so a larger image with the same shape can reach the minimum."
            : onGrow
            ? `The notification lists ${out.widthPx} × ${out.heightPx} px as preferred, not mandatory, so a slightly larger image with the same shape can reach the minimum.`
            : "Use a more detailed image, turn off the background clean-up, or check the notification for an alternative size."}
          {onGrow ? (
            <span className="mt-2 block">
              <button
                type="button"
                onClick={onGrow}
                disabled={busy}
                className="inline-flex min-h-11 items-center rounded-md border border-line-strong bg-canvas px-4 text-sm font-medium text-ink hover:bg-surface disabled:opacity-55"
              >
                {busy ? "Enlarging…" : `Make it larger to reach ${out.minKB} KB`}
              </button>
            </span>
          ) : null}
        </Alert>
      ) : allOk ? (
        <Alert tone="success" title="Meets the size and file limits shown above">
          This tool checks dimensions, file size and format only. {cantCheck(made.kind, spec?.label)}
        </Alert>
      ) : null}
      <Alert tone="info" title="Verify before submitting">
        Application requirements can change. Always verify the final image against the latest official {appName} notification or
        application portal before submitting.
      </Alert>
    </>
  );
}

function CustomFields({ value, onChange, error }: { value: CustomSpec; onChange: (v: CustomSpec) => void; error: string | null }) {
  const set = (patch: Partial<CustomSpec>) => onChange({ ...value, ...patch });
  const field = (id: keyof CustomSpec, label: string, placeholder: string) => (
    <div>
      <FieldLabel htmlFor={`req-${id}`}>{label}</FieldLabel>
      <input
        id={`req-${id}`}
        inputMode="decimal"
        placeholder={placeholder}
        value={value[id]}
        onChange={(e) => set({ [id]: e.target.value })}
        aria-invalid={Boolean(error)}
        className={`${inputClass} mt-1.5`}
      />
    </div>
  );
  return (
    <div className="space-y-3">
      <p className="text-sm text-muted">Copy the numbers from your official notification. Leave any field empty if it isn&apos;t specified.</p>
      <div className="grid grid-cols-2 gap-3">
        {field("width", "Width (px)", "Optional")}
        {field("height", "Height (px)", "Optional")}
        {field("minKB", "Min size (KB)", "Optional")}
        {field("maxKB", "Max size (KB)", "Optional")}
      </div>
      {error ? (
        <p className="text-sm font-medium text-danger-ink" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
