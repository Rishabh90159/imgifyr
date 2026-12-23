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

const tool = getTool("nabard-photo");
const app = APPLICATIONS.nabard;

const description =
  "NABARD Grade A photo size: 200 × 230 px, 20–50 KB; signature 140 × 60 px, 10–20 KB; plus left thumb and hand-written declaration. Free NABARD photo resizer.";

// Regenerated daily so the application dates below drop the day after the window closes.
export const revalidate = 86400;

export const metadata: Metadata = pageMetadata({
  title: "NABARD Photo Size – Grade A Signature, Thumb & Declaration",
  description,
  path: tool.path,
});

const faqs: FaqItem[] = [
  {
    question: "What is the NABARD Grade A photo size?",
    answer:
      "A recent colour passport-style photo, 4.5 cm × 3.5 cm, 200 × 230 pixels preferred, as a JPG of 20–50 KB with your face clearly visible.",
  },
  {
    question: "What is the NABARD signature size?",
    answer: "140 × 60 pixels preferred and 10–20 KB, signed in black ink on white paper. Capital letters are rejected.",
  },
  {
    question: "What sizes do the thumb and declaration need?",
    answer:
      "The left thumb impression is 240 × 240 pixels at 200 DPI, 20–50 KB. The hand-written declaration is 800 × 400 pixels at 200 DPI, 50–100 KB.",
  },
  {
    question: "What do I write in the NABARD declaration?",
    answer:
      "Copy the text shown in the size table on this page, in English and in your own running handwriting. A declaration written by someone else makes the form invalid.",
  },
  {
    question: "Is there a live photo in the NABARD form?",
    answer: "Yes. Besides the uploaded photo, the 2026-27 form captures a live photo with your webcam or phone, against a light background.",
  },
];

export default function NabardPhotoPage() {
  return (
    <ToolPageShell
      tool={tool}
      h1="NABARD Grade A Photo, Signature, Thumb and Declaration Size"
      schemaDescription={description}
      faqs={faqs}
      content={
        <>
          <h2>How to use the NABARD photo resizer</h2>
          <ol>
            <li>Pick Photograph, add a clear face photo with a light plain background and download the 200 × 230 file.</li>
            <li>Change the file type to Signature, then Left thumb impression, using a sheet of white paper for each.</li>
            <li>Write out the declaration by hand on plain paper, take a picture and save it as the 800 × 400 file.</li>
          </ol>

          <WhileOpen closes="2027-01-11">
            <h2>NABARD Grade A 2026-27 dates</h2>
            <p>
              Apply on nabard.org from 23 December 2026 to 11 January 2027 for 158 Assistant Manager posts in RDBS, Rajbhasha
              and Protocol &amp; Security.
            </p>
          </WhileOpen>

          <p>
            Also applying to the Reserve Bank? Its files are the same size; see the{" "}
            <Link href="/tools/rbi-photo">RBI photo and signature size</Link>.
          </p>

          <PrivacyNote>
            <p>Each of the four NABARD images is resized on your phone or computer; nothing leaves your device.</p>
          </PrivacyNote>
        </>
      }
    >
      <div className="space-y-6">
        <RequirementPhotoTool tool="nabard-photo" sets={app.sets} setLabel="NABARD recruitment" appName="NABARD" />
        <RequirementSummary heading="NABARD Photo and Signature Size at a Glance" app={app} />
      </div>
    </ToolPageShell>
  );
}
