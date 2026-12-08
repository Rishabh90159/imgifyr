import type { Metadata } from "next";
import Link from "next/link";
import { RequirementSummary } from "@/components/requirements/requirement-summary";
import { PrivacyNote, ToolPageShell } from "@/components/tool-page/tool-page-shell";
import { RequirementPhotoTool } from "@/components/tools/requirement-photo-tool";
import { APPLICATIONS } from "@/lib/requirements/applications";
import { pageMetadata } from "@/lib/seo/metadata";
import type { FaqItem } from "@/lib/seo/schema";
import { getTool } from "@/lib/tools/registry";

const tool = getTool("rsmssb-photo");
const app = APPLICATIONS.rssb;

const description =
  "RSMSSB photo size: 3.5 × 4.5 cm JPEG of 50–100 KB, and a 7 × 2 cm signature of 20–50 KB, within RSSB's pixel limits. Free Rajasthan photo and signature resizer.";

export const metadata: Metadata = pageMetadata({
  title: "RSMSSB Photo Size and Signature Size – RSSB Rajasthan",
  description,
  path: tool.path,
});

const faqs: FaqItem[] = [
  {
    question: "What is the RSMSSB photo size?",
    answer:
      "A JPEG of 3.5 × 4.5 cm, between 240 × 320 and 480 × 640 pixels, 50–100 KB. The tool saves 360 × 480, inside that range.",
  },
  {
    question: "What is the RSMSSB signature size?",
    answer: "Sign in a 7 × 2 cm box and upload a JPEG between 280 × 80 and 560 × 160 pixels, 20–50 KB. The tool saves 420 × 120.",
  },
  {
    question: "Can I use a mobile photo?",
    answer:
      "RSSB asks for a recent colour photo, not a mobile or self-composed one, and a scanned signature: a phone photo of the signature isn't accepted.",
  },
  {
    question: "Is RSSB the same as RSMSSB?",
    answer: "Yes. The Rajasthan Subordinate and Ministerial Services Selection Board is now the Rajasthan Staff Selection Board (RSSB).",
  },
  {
    question: "Does it work for Patwari, LDC and CET forms?",
    answer: "These are RSSB recruitments, and the sizes here are RSSB's general upload guidelines. Check your post's advertisement as well in case it adds anything.",
  },
];

export default function RsmssbPhotoPage() {
  return (
    <ToolPageShell
      tool={tool}
      h1="RSMSSB (RSSB) Photo Size and Signature Size"
      schemaDescription={description}
      faqs={faqs}
      content={
        <>
          <h2>Make your RSSB photo and signature</h2>
          <ol>
            <li>Use a studio or scanned colour photo on a white background; crop so the face fills at least half.</li>
            <li>Sign inside a 7 × 2 cm box on white paper with a black or blue pen, and scan it.</li>
            <li>Add each one above, pick Photograph or Signature and save; check both sizes in the list.</li>
          </ol>

          <h2>Rajasthan recruitment portal</h2>
          <p>
            Apply with your SSO ID on recruitment.rajasthan.gov.in. A background that isn&apos;t plain? Fix it with the{" "}
            <Link href="/tools/white-background-photo">white background photo</Link> tool first. Applying in Uttar Pradesh too?
            See the <Link href="/tools/uppsc-photo">UPPSC photo</Link> page.
          </p>

          <PrivacyNote>
            <p>Your photo and signature are processed in your browser and never uploaded here.</p>
          </PrivacyNote>
        </>
      }
    >
      <div className="space-y-6">
        <RequirementPhotoTool tool="rsmssb-photo" sets={app.sets} setLabel="RSSB" appName="RSSB" />
        <RequirementSummary heading="RSMSSB Photo and Signature Size at a Glance" app={app} />
      </div>
    </ToolPageShell>
  );
}
