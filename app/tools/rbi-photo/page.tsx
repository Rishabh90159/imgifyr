import type { Metadata } from "next";
import Link from "next/link";
import { RequirementSummary } from "@/components/requirements/requirement-summary";
import { WhileOpen } from "@/components/requirements/while-open";
import { PrivacyNote, ToolPageShell } from "@/components/tool-page/tool-page-shell";
import { RequirementPhotoTool } from "@/components/tools/requirement-photo-tool";
import { APPLICATIONS } from "@/lib/requirements/applications";
import { pageMetadata } from "@/lib/seo/metadata";
import type { FaqItem } from "@/lib/seo/schema";
import { getTool } from "@/lib/tools/registry";

const tool = getTool("rbi-photo");
const app = APPLICATIONS.rbi;

const description =
  "RBI photo and signature size for Grade A 2026: photo 200 × 230 px (20–50 KB), signature 140 × 60 px (10–20 KB), left thumb and declaration. Make all four here, free.";

export const metadata: Metadata = pageMetadata({
  title: "RBI Photo Size, Signature & Declaration – Grade A 2026",
  description,
  path: tool.path,
});

// Regenerated daily so the application dates below drop the day after the window closes.
export const revalidate = 86400;

const faqs: FaqItem[] = [
  {
    question: "What is the RBI photo size?",
    answer:
      "A recent passport-size colour photo, 4.5 cm × 3.5 cm, preferably 200 × 230 pixels, as a 20–50 KB JPG, on a light background.",
  },
  {
    question: "What is the RBI signature size?",
    answer: "140 × 60 pixels preferred, 10–20 KB, signed in black ink on white paper. A signature in capital letters is not accepted.",
  },
  {
    question: "What size are the RBI thumb impression and declaration?",
    answer:
      "Left thumb: 240 × 240 pixels at 200 DPI, 20–50 KB. Hand-written declaration: 800 × 400 pixels at 200 DPI, 50–100 KB, in English.",
  },
  {
    question: "Is there a live photo as well?",
    answer: "Yes. Besides the uploaded photo, the form captures a live photo with your webcam or phone, against a light background.",
  },
  {
    question: "Is it the same for RBI Grade B and Assistant?",
    answer:
      "This page follows the Grade A 2026 advertisement. Each RBI recruitment publishes its own upload guidelines in an appendix, so check the one for your post.",
  },
];

export default function RbiPhotoPage() {
  return (
    <ToolPageShell
      tool={tool}
      h1="RBI Photo, Signature, Thumb and Declaration Size"
      schemaDescription={description}
      faqs={faqs}
      content={
        <>
          <h2>Make your four RBI files</h2>
          <ol>
            <li>Photo: crop head to shoulders on a light background; it saves at 200 × 230.</li>
            <li>Signature in black ink, and the left thumb in black or blue ink, each on white paper.</li>
            <li>Copy the declaration text above by hand, not in capitals, then choose Hand-written declaration.</li>
          </ol>

          <WhileOpen closes="2026-12-24">
            <h2>RBI Grade A 2026 dates</h2>
            <p>
              Apply on rbi.org.in from 4 to 24 December 2026 for 40 Officer in Grade &lsquo;A&rsquo; (General) posts. The
              online exam is on 18 January 2027.
            </p>
          </WhileOpen>

          <p>
            The sizes match the <Link href="/tools/ibps-photo">IBPS photo</Link> rules. For a thumb impression on its own, use
            the <Link href="/tools/thumb-impression-resizer">thumb impression resizer</Link>.
          </p>

          <PrivacyNote>
            <p>All four files are made in your browser and never uploaded here.</p>
          </PrivacyNote>
        </>
      }
    >
      <div className="space-y-6">
        <RequirementPhotoTool tool="rbi-photo" sets={app.sets} setLabel="RBI recruitment" appName="RBI" />
        <RequirementSummary heading="RBI Photo and Signature Size at a Glance" app={app} />
      </div>
    </ToolPageShell>
  );
}
