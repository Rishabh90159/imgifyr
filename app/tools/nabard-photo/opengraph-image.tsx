import { ogSize, renderOgImage } from "@/lib/seo/og-image";

export const alt = "Imgifyr NABARD photo, signature, thumb and declaration tool";
export const size = ogSize;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return renderOgImage({
    title: "NABARD Photo & Signature",
    subtitle: "Grade A: photo 200 × 230, signature 140 × 60, left thumb and hand-written declaration.",
  });
}
