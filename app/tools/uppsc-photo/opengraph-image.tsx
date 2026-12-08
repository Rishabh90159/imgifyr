import { ogSize, renderOgImage } from "@/lib/seo/og-image";

export const alt = "Imgifyr UPPSC photo and signature tool";
export const size = ogSize;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return renderOgImage({
    title: "UPPSC Photo & Signature Size",
    subtitle: "Photo 5 × 6 cm under 50 KB, signature 6 × 3 cm under 30 KB, 200 DPI.",
  });
}
