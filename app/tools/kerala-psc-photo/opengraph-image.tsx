import { ogSize, renderOgImage } from "@/lib/seo/og-image";

export const alt = "Imgifyr Kerala PSC photo with name and date, and signature tool";
export const size = ogSize;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return renderOgImage({
    title: "Kerala PSC Photo & Signature",
    subtitle: "150 × 200 photo with name and date under 30 KB, and 150 × 100 signature.",
  });
}
