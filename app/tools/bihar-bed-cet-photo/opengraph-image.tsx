import { ogSize, renderOgImage } from "@/lib/seo/og-image";

export const alt = "Imgifyr Bihar B.Ed CET photo and signature tool";
export const size = ogSize;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return renderOgImage({
    title: "Bihar B.Ed CET Photo & Signature",
    subtitle: "Photo at 35 × 45 mm and signature: JPG files of up to 100 KB.",
  });
}
