import { ogSize, renderOgImage } from "@/lib/seo/og-image";

export const alt = "Imgifyr NDA and CDS photo and signature tool";
export const size = ogSize;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return renderOgImage({
    title: "NDA & CDS Photo Size",
    subtitle: "Photo JPG 20–200 KB on white, live photo, triple signature 20–100 KB.",
  });
}
