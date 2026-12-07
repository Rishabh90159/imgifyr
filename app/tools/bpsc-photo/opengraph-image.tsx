import { ogSize, renderOgImage } from "@/lib/seo/og-image";

export const alt = "Imgifyr BPSC signature and live photo tool";
export const size = ogSize;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return renderOgImage({
    title: "BPSC Photo & Signature Size",
    subtitle: "Live webcam photo; English and Hindi signatures up to 20 KB, 150–220 × 250–320 px.",
  });
}
