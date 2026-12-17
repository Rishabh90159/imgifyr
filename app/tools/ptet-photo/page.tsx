import type { Metadata } from "next";
import Link from "next/link";
import { RequirementSummary } from "@/components/requirements/requirement-summary";
import { PrivacyNote, ToolPageShell } from "@/components/tool-page/tool-page-shell";
import { RequirementPhotoTool } from "@/components/tools/requirement-photo-tool";
import { APPLICATIONS } from "@/lib/requirements/applications";
import { pageMetadata } from "@/lib/seo/metadata";
import type { FaqItem } from "@/lib/seo/schema";
import { getTool } from "@/lib/tools/registry";

const tool = getTool("ptet-photo");
const app = APPLICATIONS.ptet;

const description =
  "Rajasthan PTET photo size, signature and thumb impression: three separate JPG files of up to 100 KB each, as the PTET guidelines ask. PTET photo resizer, free.";

export const metadata: Metadata = pageMetadata({
  title: "Rajasthan PTET Photo Size, Signature & Thumb – 100 KB JPG",
  description,
  path: tool.path,
});

const faqs: FaqItem[] = [
  {
    question: "What is the PTET photo size?",
    answer: "The PTET guidelines ask for a recent passport-size colour photo in JPG or JPEG, no larger than 100 KB, and set no pixel dimensions.",
  },
  {
    question: "What is the PTET signature size?",
    answer: "A separate JPG or JPEG up to 100 KB. Use a dark pen on plain white paper, then trim the empty margins away.",
  },
  {
    question: "Does PTET need a thumb impression?",
    answer: "Yes. Scan your thumb impression as its own JPG or JPEG, also at most 100 KB.",
  },
  {
    question: "Can I fill the PTET form at an e-Mitra kiosk?",
    answer: "Yes. The form is online; fill it yourself or through an e-Mitra kiosk, with the three image files ready.",
  },
  {
    question: "What happens if my PTET form has a mistake?",
    answer:
      "The guidelines warn that errors can keep you out of the exam, or make you ineligible even after the result. Check every detail and image before you submit.",
  },
];

export default function PtetPhotoPage() {
  return (
    <ToolPageShell
      tool={tool}
      h1="Rajasthan PTET Photo, Signature and Thumb Impression Size"
      schemaDescription={description}
      faqs={faqs}
      content={
        <>
          <h2>Prepare the three PTET images</h2>
          <ol>
            <li>Pick a recent passport-style colour photo with a plain pale background.</li>
            <li>Select Photograph, frame your head and shoulders, then download the JPG (below 100 KB).</li>
            <li>Switch to Signature, then Thumb impression, and do the same for each scan.</li>
          </ol>

          <p>
            Thumb mark too faint? The <Link href="/tools/thumb-impression-resizer">thumb impression resizer</Link> cleans it
            up. Keep your mark sheets and certificates handy while you fill the form.
          </p>

          <PrivacyNote>
            <p>Everything is processed on your own device; none of the three images leaves it.</p>
          </PrivacyNote>
        </>
      }
    >
      <div className="space-y-6">
        <RequirementPhotoTool tool="ptet-photo" sets={app.sets} setLabel="PTET" appName="PTET" />
        <RequirementSummary heading="PTET Photo and Signature Size at a Glance" app={app} />
      </div>
    </ToolPageShell>
  );
}
