import { ogSize, renderOgImage } from "@/lib/seo/og-image";

export const alt = "Imgifyr Bihar Police photo and signature tool";
export const size = ogSize;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return renderOgImage({
    title: "Bihar Police Photo & Signature",
    subtitle: "CSBC constable: photo and English and Hindi signatures, 15–25 KB each.",
  });
}
