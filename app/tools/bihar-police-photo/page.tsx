import type { Metadata } from "next";
import Link from "next/link";
import { RequirementSummary } from "@/components/requirements/requirement-summary";
import { PrivacyNote, ToolPageShell } from "@/components/tool-page/tool-page-shell";
import { RequirementPhotoTool } from "@/components/tools/requirement-photo-tool";
import { APPLICATIONS } from "@/lib/requirements/applications";
import { pageMetadata } from "@/lib/seo/metadata";
import type { FaqItem } from "@/lib/seo/schema";
import { getTool } from "@/lib/tools/registry";

const tool = getTool("bihar-police-photo");
const app = APPLICATIONS.biharPolice;

const description =
  "Bihar Police constable photo size (CSBC): a white-background colour photo plus signatures in English and Hindi, each a JPG of 15–25 KB. Free Bihar Police photo resizer.";

export const metadata: Metadata = pageMetadata({
  title: "Bihar Police Photo Size – CSBC Photo & Signature, 15–25 KB",
  description,
  path: tool.path,
});

const faqs: FaqItem[] = [
  {
    question: "What is the Bihar Police constable photo size?",
    answer:
      "CSBC asks for a colour photo taken within the last two months on a white background, as a JPG, JPEG or GIF between 15 and 25 KB. No pixel size is given.",
  },
  {
    question: "Why two signatures for Bihar Police?",
    answer: "The form takes your signature in English and in Hindi as two separate files, each 15–25 KB, signed in black or blue ink on white paper.",
  },
  {
    question: "What if my photo is under 15 KB?",
    answer:
      "Below 15 KB the upload is refused. This tool aims for the middle of the range, about 20 KB, and safely pads a very small file without changing the picture.",
  },
  {
    question: "Can a wrong photo get my form rejected?",
    answer:
      "Yes. Not following the photo and signature rules, or uploading someone else's photo or signature, gets the online application cancelled.",
  },
  {
    question: "Which recruitment are these rules from?",
    answer:
      "CSBC Advertisement 01/2025, for 19,838 constable posts in Bihar Police and BSAP. CSBC's later constable forms have used the same upload step.",
  },
];

export default function BiharPolicePhotoPage() {
  return (
    <ToolPageShell
      tool={tool}
      h1="Bihar Police Photo Size and Signature (CSBC Constable)"
      schemaDescription={description}
      faqs={faqs}
      content={
        <>
          <h2>Three files for the CSBC form</h2>
          <ol>
            <li>Take a recent colour photo against a white wall; keep Photograph selected and save it.</li>
            <li>Sign in English on white paper with a black or blue pen, then choose English signature.</li>
            <li>Sign again in Hindi, choose Hindi signature and save that file too. Each lands near 20 KB.</li>
          </ol>

          <p>
            Applying for BPSC as well? Its OTR uses different sizes; see the{" "}
            <Link href="/tools/bpsc-photo">BPSC photo and signature size</Link>.
          </p>

          <PrivacyNote>
            <p>The photo and both signatures are prepared in your browser and never uploaded to us.</p>
          </PrivacyNote>
        </>
      }
    >
      <div className="space-y-6">
        <RequirementPhotoTool tool="bihar-police-photo" sets={app.sets} setLabel="CSBC recruitment" appName="Bihar Police" />
        <RequirementSummary heading="Bihar Police Photo and Signature Size at a Glance" app={app} />
      </div>
    </ToolPageShell>
  );
}
