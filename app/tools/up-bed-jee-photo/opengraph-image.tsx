import { ogSize, renderOgImage } from "@/lib/seo/og-image";

export const alt = "Imgifyr UP B.Ed JEE photo and signature tool";
export const size = ogSize;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return renderOgImage({
    title: "UP B.Ed JEE Photo & Signature",
    subtitle: "Photo 35 × 45 mm, signature and both index fingers: JPG files of up to 50 KB.",
  });
}
