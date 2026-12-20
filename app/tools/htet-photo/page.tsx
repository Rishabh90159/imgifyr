import type { Metadata } from "next";
import Link from "next/link";
import { RequirementSummary } from "@/components/requirements/requirement-summary";
import { PrivacyNote, ToolPageShell } from "@/components/tool-page/tool-page-shell";
import { RequirementPhotoTool } from "@/components/tools/requirement-photo-tool";
import { APPLICATIONS } from "@/lib/requirements/applications";
import { pageMetadata } from "@/lib/seo/metadata";
import type { FaqItem } from "@/lib/seo/schema";
import { getTool } from "@/lib/tools/registry";

const tool = getTool("htet-photo");
const app = APPLICATIONS.htet;

const description =
  "HTET photo size: a 3.5 × 4.5 cm white-background photo of 20–50 KB, signature of 10–20 KB and thumb impression of 10–30 KB, all JPG. Free Haryana TET photo resizer.";

export const metadata: Metadata = pageMetadata({
  title: "HTET Photo Size – Signature & Thumb Impression, 20–50 KB",
  description,
  path: tool.path,
});

const faqs: FaqItem[] = [
  {
    question: "What is the HTET photo size?",
    answer:
      "BSEH asks for a latest colour photo, 3.5 cm wide and 4.5 cm high, on a white background, as a JPG between 20 and 50 KB. This tool makes it 276 × 354 pixels.",
  },
  {
    question: "What is the HTET signature size?",
    answer: "The signature is a separate JPG of 10–20 KB. Sign on white paper with a dark pen so it stays clearly visible.",
  },
  {
    question: "What size is the HTET thumb impression?",
    answer: "A JPG of 10–30 KB. Ink the thumb properly, not too much or too little, press it on white paper and photograph it.",
  },
  {
    question: "What if my file is below the minimum KB?",
    answer:
      "The portal will not accept it. Our HTET photo resizer targets a size inside each range and, if a scan comes out too light, adds harmless padding so it still reaches the minimum.",
  },
  {
    question: "Why does the HTET photo matter after the exam?",
    answer:
      "The photo is matched with you at the exam centre, and the photo and signature from the admit card are printed on your HTET certificate.",
  },
];

export default function HtetPhotoPage() {
  return (
    <ToolPageShell
      tool={tool}
      h1="HTET Photo Size, Signature and Thumb Impression"
      schemaDescription={description}
      faqs={faqs}
      content={
        <>
          <h2>Using the HTET photo resizer</h2>
          <ol>
            <li>Upload a new colour photo with a plain white background; the tool crops it to 3.5 × 4.5 cm.</li>
            <li>Switch to Signature, add a picture of your sign on white paper and download the 10–20 KB JPG.</li>
            <li>Switch to Thumb impression for the inked thumb mark and download the 10–30 KB JPG.</li>
          </ol>

          <p>
            Also writing the central TET? See the <Link href="/tools/ctet-photo">CTET photo and signature size</Link>.
          </p>

          <PrivacyNote>
            <p>All three HTET images are resized on your own device; nothing is sent to our servers.</p>
          </PrivacyNote>
        </>
      }
    >
      <div className="space-y-6">
        <RequirementPhotoTool tool="htet-photo" sets={app.sets} setLabel="HTET exam" appName="HTET" />
        <RequirementSummary heading="HTET Photo, Signature and Thumb Size at a Glance" app={app} />
      </div>
    </ToolPageShell>
  );
}
