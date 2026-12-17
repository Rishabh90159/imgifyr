import type { Metadata } from "next";
import Link from "next/link";
import { RequirementSummary } from "@/components/requirements/requirement-summary";
import { PrivacyNote, ToolPageShell } from "@/components/tool-page/tool-page-shell";
import { RequirementPhotoTool } from "@/components/tools/requirement-photo-tool";
import { APPLICATIONS } from "@/lib/requirements/applications";
import { pageMetadata } from "@/lib/seo/metadata";
import type { FaqItem } from "@/lib/seo/schema";
import { getTool } from "@/lib/tools/registry";

const tool = getTool("bihar-bed-cet-photo");
const app = APPLICATIONS.biharBedCet;

const description =
  "Bihar B.Ed CET photo size and signature: a front-face colour photo at 35 × 45 mm and a black-pen signature, each a JPG under 100 KB. Free Bihar B.Ed photo resizer.";

export const metadata: Metadata = pageMetadata({
  title: "Bihar B.Ed CET Photo Size & Signature Size – 100 KB JPG",
  description,
  path: tool.path,
});

const faqs: FaqItem[] = [
  {
    question: "What is the Bihar B.Ed CET photo size?",
    answer:
      "The prospectus asks for a recent front-face colour photograph at 35 mm × 45 mm, in JPG and up to 100 KB. Here it is saved at 276 × 354 pixels.",
  },
  {
    question: "What is the Bihar B.Ed signature size?",
    answer: "Sign with a black ball pen on a white sheet and scan it; the JPG must be 100 KB or smaller.",
  },
  {
    question: "Is a thumb impression needed?",
    answer: "No. The Bihar B.Ed CET form takes only the photograph and the signature.",
  },
  {
    question: "Which file format is accepted?",
    answer: "JPG (JPEG) only, for both files. A PNG or HEIC photo from your phone is converted to JPG here.",
  },
  {
    question: "What should I keep ready before applying?",
    answer: "An e-mail ID, your mobile number, the scanned photo and signature, and your mark sheets and certificates.",
  },
];

export default function BiharBedCetPhotoPage() {
  return (
    <ToolPageShell
      tool={tool}
      h1="Bihar B.Ed CET Photo Size and Signature Size"
      schemaDescription={description}
      faqs={faqs}
      content={
        <>
          <h2>Getting both files ready</h2>
          <ol>
            <li>Use a fresh colour photo that shows your face straight on.</li>
            <li>With Photograph chosen, crop it and save: 35 × 45 mm in a JPG below 100 KB.</li>
            <li>Switch to Signature for the black-pen scan; it is kept under 100 KB too.</li>
          </ol>

          <p>
            Applying in UP as well? See the <Link href="/tools/up-bed-jee-photo">UP B.Ed JEE photo size</Link>, which has a
            lower 50 KB limit and finger impressions.
          </p>

          <PrivacyNote>
            <p>Both images are resized inside your browser; nothing is sent to a server.</p>
          </PrivacyNote>
        </>
      }
    >
      <div className="space-y-6">
        <RequirementPhotoTool tool="bihar-bed-cet-photo" sets={app.sets} setLabel="Bihar B.Ed CET" appName="Bihar B.Ed CET" />
        <RequirementSummary heading="Bihar B.Ed CET Photo and Signature Size at a Glance" app={app} />
      </div>
    </ToolPageShell>
  );
}
