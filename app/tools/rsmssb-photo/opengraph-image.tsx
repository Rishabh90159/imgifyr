import { ogSize, renderOgImage } from "@/lib/seo/og-image";

export const alt = "Imgifyr RSMSSB (RSSB) photo and signature tool";
export const size = ogSize;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return renderOgImage({
    title: "RSMSSB Photo & Signature Size",
    subtitle: "Photo 3.5 × 4.5 cm, 50–100 KB; signature 7 × 2 cm, 20–50 KB.",
  });
}
