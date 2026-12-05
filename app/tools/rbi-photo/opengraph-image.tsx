import { ogSize, renderOgImage } from "@/lib/seo/og-image";

export const alt = "Imgifyr RBI photo, signature, thumb and declaration tool";
export const size = ogSize;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return renderOgImage({
    title: "RBI Photo & Signature Size",
    subtitle: "Photo 200 × 230 (20–50 KB), signature 140 × 60 (10–20 KB), thumb and declaration.",
  });
}
