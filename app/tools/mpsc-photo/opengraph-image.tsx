import { ogSize, renderOgImage } from "@/lib/seo/og-image";

export const alt = "Imgifyr MPSC photo and signature tool";
export const size = ogSize;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return renderOgImage({
    title: "MPSC Photo & Signature Size",
    subtitle: "Photo 3.5 × 4.5 cm and signature 3.5 × 1.5 cm, JPG under 50 KB.",
  });
}
