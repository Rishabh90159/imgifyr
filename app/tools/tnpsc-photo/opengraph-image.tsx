import { ogSize, renderOgImage } from "@/lib/seo/og-image";

export const alt = "Imgifyr TNPSC photo with name and date, and signature tool";
export const size = ogSize;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return renderOgImage({
    title: "TNPSC Photo & Signature",
    subtitle: "130 × 170 photo with name and date (20–50 KB), and 230 × 75 signature.",
  });
}
