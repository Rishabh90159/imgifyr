import type { Metadata } from "next";
import Link from "next/link";
import { RequirementSummary } from "@/components/requirements/requirement-summary";
import { PrivacyNote, ToolPageShell } from "@/components/tool-page/tool-page-shell";
import { RequirementPhotoTool } from "@/components/tools/requirement-photo-tool";
import { APPLICATIONS } from "@/lib/requirements/applications";
import { pageMetadata } from "@/lib/seo/metadata";
import type { FaqItem } from "@/lib/seo/schema";
import { getTool } from "@/lib/tools/registry";

const tool = getTool("dcece-photo");
const app = APPLICATIONS.dcece;

const description =
  "DCECE photo size for Bihar Polytechnic and Paramedical: a 3.5 × 4.5 cm colour photo taken with a name and date placard, plus your signature. Free DCECE photo resizer.";

export const metadata: Metadata = pageMetadata({
  title: "DCECE Photo Size – Placard Photo and Signature, Bihar",
  description,
  path: tool.path,
});

const faqs: FaqItem[] = [
  {
    question: "What is the DCECE photo size?",
    answer:
      "Passport size, 3.5 cm × 4.5 cm, in colour with high contrast (prospectus para 11.2). This tool saves it at 276 × 354 pixels.",
  },
  {
    question: "What is the DCECE placard photo?",
    answer:
      "A studio photo in which you hold a placard (तख्ती) showing your name and the date the photo was taken. The date may not be before 1 January 2026.",
  },
  {
    question: "Why can a DCECE photo be rejected?",
    answer: "If the ears are hidden, it is over- or under-exposed or too dark, or you wear a cap or dark glasses, the form is cancelled.",
  },
  {
    question: "Does DCECE take a live photo?",
    answer: "Yes. Besides the placard photo, a live photograph is captured while you fill in the application.",
  },
  {
    question: "What is the DCECE photo file size limit?",
    answer:
      "The prospectus does not state one; the portal shows it at the upload step. If your file is too big, use Resize image to KB.",
  },
];

export default function DcecePhotoPage() {
  return (
    <ToolPageShell
      tool={tool}
      h1="DCECE Photo Size and Signature (Bihar Polytechnic, Paramedical)"
      schemaDescription={description}
      faqs={faqs}
      content={
        <>
          <h2>Placard photo and signature, step by step</h2>
          <ol>
            <li>Have a studio photo taken holding a placard with your name and the date.</li>
            <li>Crop it so your face, both ears and the placard show, and save it at 3.5 × 4.5 cm.</li>
            <li>Sign in Hindi or English on white paper, then make the signature file.</li>
          </ol>

          <p>
            If the portal says a file is too large, bring it down with{" "}
            <Link href="/tools/resize-image-to-kb">resize image to KB</Link>.
          </p>

          <PrivacyNote>
            <p>Processing stays on your phone or computer; this site never receives your picture.</p>
          </PrivacyNote>
        </>
      }
    >
      <div className="space-y-6">
        <RequirementPhotoTool tool="dcece-photo" sets={app.sets} setLabel="DCECE" appName="DCECE" />
        <RequirementSummary heading="DCECE Photo and Signature Size at a Glance" app={app} />
      </div>
    </ToolPageShell>
  );
}
