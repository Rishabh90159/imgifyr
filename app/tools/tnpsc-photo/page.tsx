import type { Metadata } from "next";
import Link from "next/link";
import { RequirementSummary } from "@/components/requirements/requirement-summary";
import { PrivacyNote, ToolPageShell } from "@/components/tool-page/tool-page-shell";
import { NameDateTool } from "@/components/tools/name-date-tool";
import { RequirementPhotoTool } from "@/components/tools/requirement-photo-tool";
import { APPLICATIONS } from "@/lib/requirements/applications";
import { pageMetadata } from "@/lib/seo/metadata";
import type { FaqItem } from "@/lib/seo/schema";
import { getTool } from "@/lib/tools/registry";

const tool = getTool("tnpsc-photo");
const app = APPLICATIONS.tnpsc;
// The photo needs a printed name and date, which the name-and-date tool makes; this tool makes the signature.
const signatureSets = app.sets.map(({ photo: _photo, ...set }) => set);

const description =
  "TNPSC photo size: 130 × 170 px, 20–50 KB, name and photo date at the bottom, plus the 230 × 75 px signature. Free TNPSC photo and signature compressor.";

export const metadata: Metadata = pageMetadata({
  title: "TNPSC Photo Size with Name and Date, and Signature Size",
  description,
  path: tool.path,
});

const faqs: FaqItem[] = [
  {
    question: "What is the TNPSC photo size?",
    answer:
      "3.5 cm × 4.5 cm, which is 130 × 170 pixels, as a JPG of 20–50 KB at 200 DPI. The face fills the top 115 pixels and your name and photo date the bottom 55.",
  },
  {
    question: "What is the TNPSC signature size?",
    answer: "Sign inside a 6.0 × 2.0 cm box drawn on white paper. The file is 230 × 75 pixels, 10–20 KB, 200 DPI, saved as Signature.jpg.",
  },
  {
    question: "How do I add name and date on a TNPSC photo?",
    answer:
      "Add your studio photo to the first tool, type your name and the date it was taken (on or after the notification date). It prints both in the bottom strip at the exact size.",
  },
  {
    question: "Is it the same for TNPSC Group 4 and Group 2?",
    answer: "Yes. All TNPSC recruitments use the One Time Registration photo and signature, so one pair of files works for every group.",
  },
  {
    question: "Can I upload a mobile phone photo or selfie?",
    answer: "No. TNPSC asks for a colour studio photo on a white background; phone photos, selfies and photocopies can get the application rejected.",
  },
];

export default function TnpscPhotoPage() {
  return (
    <ToolPageShell
      tool={tool}
      h1="TNPSC Photo with Name and Date, and Signature Size"
      schemaDescription={description}
      faqs={faqs}
      content={
        <>
          <h2>Make your TNPSC photo and signature</h2>
          <ol>
            <li>Get a colour passport photo taken at a studio, on a white background, and scan or photograph the print.</li>
            <li>Add it to the first tool, type your name and the photo date, and save the 130 × 170 JPG.</li>
            <li>Sign inside a 6 × 2 cm box on white paper, then add it to the signature tool.</li>
          </ol>

          <h2>TNPSC Group 4, Group 2 and every recruitment</h2>
          <p>
            The One Time Registration on apply.tnpscexams.in keeps both files for Group 1, 2, 2A, 4 and other direct
            recruitments, so you upload them once. Kerala&apos;s commission wants a different size:{" "}
            <Link href="/tools/kerala-psc-photo">Kerala PSC photo</Link>. Other notices with a caption rule can use the{" "}
            <Link href="/tools/add-name-and-date-on-photo">name and date on photo</Link> tool.
          </p>

          <PrivacyNote>
            <p>Both TNPSC files are processed on your own device; nothing is sent to our servers.</p>
          </PrivacyNote>
        </>
      }
    >
      <div className="space-y-8">
        <section aria-labelledby="tnpsc-photo-heading" className="space-y-3">
          <h2 id="tnpsc-photo-heading" className="text-lg font-semibold text-ink">
            1. Studio photo with its caption strip (130 × 170)
          </h2>
          <NameDateTool tool="tnpsc-photo" preset="tnpsc" />
        </section>
        <section aria-labelledby="tnpsc-signature-heading" className="space-y-3">
          <h2 id="tnpsc-signature-heading" className="text-lg font-semibold text-ink">
            2. Signature (230 × 75)
          </h2>
          <RequirementPhotoTool tool="tnpsc-photo" sets={signatureSets} setLabel="TNPSC" appName="TNPSC" />
        </section>
        <RequirementSummary heading="TNPSC Photo and Signature Size at a Glance" app={app} />
      </div>
    </ToolPageShell>
  );
}
