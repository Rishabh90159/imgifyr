import { ogSize, renderOgImage } from "@/lib/seo/og-image";

export const alt = "Imgifyr UPTET photo and signature tool";
export const size = ogSize;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return renderOgImage({
    title: "UPTET Photo & Signature",
    subtitle: "Passport-size photo and signature, JPG of 10–100 KB, for the UPESSC OTR.",
  });
}
