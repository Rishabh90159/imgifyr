import type { Metadata } from "next";
import Link from "next/link";
import { RequirementSummary } from "@/components/requirements/requirement-summary";
import { PrivacyNote, ToolPageShell } from "@/components/tool-page/tool-page-shell";
import { RequirementPhotoTool } from "@/components/tools/requirement-photo-tool";
import { APPLICATIONS } from "@/lib/requirements/applications";
import { pageMetadata } from "@/lib/seo/metadata";
import type { FaqItem } from "@/lib/seo/schema";
import { getTool } from "@/lib/tools/registry";

const tool = getTool("mpsc-photo");
const app = APPLICATIONS.mpsc;

const description =
  "MPSC photo and signature size: photo 3.5 × 4.5 cm and signature 3.5 × 1.5 cm, each a JPG under 50 KB with a short file name. Size in pixels and a free resizer.";

export const metadata: Metadata = pageMetadata({
  title: "MPSC Photo Size and Signature Size in Pixels – Free Resizer",
  description,
  path: tool.path,
});

const faqs: FaqItem[] = [
  {
    question: "What is the MPSC photo size?",
    answer: "3.5 cm wide × 4.5 cm high, a JPG or JPEG of at most 50 KB, in formals on a solid-colour background (preferably blue, green or red).",
  },
  {
    question: "What is the MPSC photo size in pixels?",
    answer:
      "MPSC gives centimetres, not pixels. At 200 DPI the photo is 276 × 354 pixels and the signature 276 × 118, which is what this tool saves.",
  },
  {
    question: "What is the MPSC signature size?",
    answer: "3.5 cm wide × 1.5 cm high, at most 50 KB, JPG or JPEG. Sign in black ink on plain white paper and scan it.",
  },
  {
    question: "Why does MPSC reject my file name?",
    answer: "File names may have at most 10 characters. The tool saves photo.jpg and sign.jpg, which fit.",
  },
  {
    question: "Can my photo have a white background?",
    answer:
      "MPSC asks for a solid-colour background and prefers blue, green or red. The photo background changer can switch a plain background to blue.",
  },
];

export default function MpscPhotoPage() {
  return (
    <ToolPageShell
      tool={tool}
      h1="MPSC Photo Size and Signature Size (in Pixels)"
      schemaDescription={description}
      faqs={faqs}
      content={
        <>
          <h2>Make your MPSC photo and signature</h2>
          <ol>
            <li>Use a formal passport photo on a blue, green or red background; crop to the full face.</li>
            <li>Sign in black ink on white paper, photograph or scan it, then choose Signature.</li>
            <li>Save both and upload them in step 6 of your profile on mpsconline.gov.in.</li>
          </ol>

          <h2>Blue background and short file names</h2>
          <p>
            Need a coloured background? Change it with the <Link href="/tools/photo-background-changer">photo background
            changer</Link> before resizing. The downloads are named photo.jpg and sign.jpg because MPSC allows at most 10
            characters. Applying for MHT CET instead? Use the <Link href="/tools/mht-cet-photo">MHT CET photo</Link> page.
          </p>

          <PrivacyNote>
            <p>Your photo and signature are resized on your device and never uploaded here.</p>
          </PrivacyNote>
        </>
      }
    >
      <div className="space-y-6">
        <RequirementPhotoTool tool="mpsc-photo" sets={app.sets} setLabel="MPSC" appName="MPSC" />
        <RequirementSummary heading="MPSC Photo and Signature Size at a Glance" app={app} />
      </div>
    </ToolPageShell>
  );
}
