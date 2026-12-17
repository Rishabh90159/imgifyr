import { ogSize, renderOgImage } from "@/lib/seo/og-image";

export const alt = "Imgifyr BSTC Pre D.El.Ed photo and signature tool";
export const size = ogSize;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return renderOgImage({
    title: "BSTC Pre D.El.Ed Photo & Signature",
    subtitle: "Photo, signature and thumb mark: JPG files of up to 100 KB each.",
  });
}
