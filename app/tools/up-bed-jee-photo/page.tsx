import type { Metadata } from "next";
import Link from "next/link";
import { RequirementSummary } from "@/components/requirements/requirement-summary";
import { PrivacyNote, ToolPageShell } from "@/components/tool-page/tool-page-shell";
import { RequirementPhotoTool } from "@/components/tools/requirement-photo-tool";
import { APPLICATIONS } from "@/lib/requirements/applications";
import { pageMetadata } from "@/lib/seo/metadata";
import type { FaqItem } from "@/lib/seo/schema";
import { getTool } from "@/lib/tools/registry";

const tool = getTool("up-bed-jee-photo");
const app = APPLICATIONS.upBedJee;

const description =
  "UP B.Ed JEE photo size, signature and both index finger impressions: JPG files of up to 50 KB, the photo at 35 × 45 mm. UP BEd photo resizer, free and private.";

export const metadata: Metadata = pageMetadata({
  title: "UP B.Ed JEE Photo Size & Signature Size – 50 KB JPG Resizer",
  description,
  path: tool.path,
});

const faqs: FaqItem[] = [
  {
    question: "What is the UP B.Ed JEE photo size?",
    answer:
      "A recent colour, front-facing photo at 35 mm × 45 mm, saved as a JPG of at most 50 KB (brochure, instruction 16). This tool makes it 276 × 354 pixels.",
  },
  {
    question: "What is the UP B.Ed JEE signature size?",
    answer: "A clear signature as a JPG of at most 50 KB. Sign in dark ink on white paper and crop close to the signature.",
  },
  {
    question: "Which finger impressions does UP B.Ed JEE ask for?",
    answer:
      "Both index fingers, each as its own JPG of at most 50 KB. If you have no index finger, use another finger or the thumb of the same hand.",
  },
  {
    question: "Why can my UP B.Ed JEE form be rejected?",
    answer: "A blurred photo, or one taken with dark glasses, is not accepted and the form can be rejected. The signature and finger marks must be clear too.",
  },
  {
    question: "What do I do with the photo on the admit card?",
    answer:
      "Paste the same photo you uploaded on the printed admit card, sign it and put both index finger impressions where marked. Bring two copies on exam day.",
  },
];

export default function UpBedJeePhotoPage() {
  return (
    <ToolPageShell
      tool={tool}
      h1="UP B.Ed JEE Photo Size, Signature and Finger Impressions"
      schemaDescription={description}
      faqs={faqs}
      content={
        <>
          <h2>Make your UP B.Ed JEE files</h2>
          <ol>
            <li>Add a recent colour photo, face to the front, without dark glasses.</li>
            <li>Choose Photograph and save it: 35 × 45 mm, under 50 KB.</li>
            <li>Repeat with your signature, then each index finger pressed on an ink pad and then on white paper.</li>
          </ol>

          <p>
            Each finger is a separate file; the <Link href="/tools/thumb-impression-resizer">thumb impression resizer</Link>{" "}
            works for finger marks too. A photo ID card is also uploaded with the form.
          </p>

          <PrivacyNote>
            <p>Your photo, signature and finger impressions are made in your browser and never uploaded here.</p>
          </PrivacyNote>
        </>
      }
    >
      <div className="space-y-6">
        <RequirementPhotoTool tool="up-bed-jee-photo" sets={app.sets} setLabel="UP B.Ed JEE" appName="UP B.Ed JEE" />
        <RequirementSummary heading="UP B.Ed JEE Photo and Signature Size at a Glance" app={app} />
      </div>
    </ToolPageShell>
  );
}
