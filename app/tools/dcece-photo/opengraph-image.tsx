import { ogSize, renderOgImage } from "@/lib/seo/og-image";

export const alt = "Imgifyr DCECE photo and signature tool";
export const size = ogSize;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return renderOgImage({
    title: "DCECE Photo & Signature",
    subtitle: "3.5 × 4.5 cm placard photo and signature for Bihar Polytechnic and Paramedical.",
  });
}
