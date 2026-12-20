import { ogSize, renderOgImage } from "@/lib/seo/og-image";

export const alt = "Imgifyr HTET photo, signature and thumb impression tool";
export const size = ogSize;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return renderOgImage({
    title: "HTET Photo, Signature & Thumb",
    subtitle: "Haryana TET: photo 3.5 × 4.5 cm at 20–50 KB, signature 10–20 KB, thumb 10–30 KB.",
  });
}
