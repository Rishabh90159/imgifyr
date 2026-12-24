import { ogSize, renderOgImage } from "@/lib/seo/og-image";

export const alt = "Imgifyr Agniveer Vayu photo, signature and thumb impression tool";
export const size = ogSize;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return renderOgImage({
    title: "Agniveer Vayu Photo & Signature",
    subtitle: "Air Force slate photo 100–200 KB, signature 80–150 KB, left thumb 50–100 KB.",
  });
}
