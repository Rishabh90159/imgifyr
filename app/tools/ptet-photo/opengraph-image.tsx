import { ogSize, renderOgImage } from "@/lib/seo/og-image";

export const alt = "Imgifyr Rajasthan PTET photo and signature tool";
export const size = ogSize;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return renderOgImage({
    title: "Rajasthan PTET Photo & Signature",
    subtitle: "Photo, signature and thumb impression: separate JPG files of up to 100 KB.",
  });
}
