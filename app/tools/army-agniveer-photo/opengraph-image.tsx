import { ogSize, renderOgImage } from "@/lib/seo/og-image";

export const alt = "Imgifyr Army Agniveer photo and signature tool";
export const size = ogSize;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return renderOgImage({
    title: "Army Agniveer Photo & Signature",
    subtitle: "Join Indian Army: colour photo 5–20 KB and signature 5–10 KB.",
  });
}
