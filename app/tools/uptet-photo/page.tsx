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

const tool = getTool("uptet-photo");
const app = APPLICATIONS.uptet;

const description =
  "UPTET photo and signature size for the 2027 exam: a passport-size photo and signature as JPG files of 10–100 KB, uploaded in the UPESSC OTR. UPTET photo resizer, free.";

export const metadata: Metadata = pageMetadata({
  title: "UPTET Photo and Signature Size 2027 – Resizer, 10–100 KB",
  description,
  path: tool.path,
});

// Regenerated daily so the application dates below drop the day after the window closes.
export const revalidate = 86400;

const faqs: FaqItem[] = [
  {
    question: "What is the UPTET photo size?",
    answer:
      "A passport-size photo in JPG or JPEG (advertisement para 5.12), of 10–100 KB, the limit of the UPESSC OTR where it is uploaded. No pixel size is given.",
  },
  {
    question: "What is the UPTET signature size?",
    answer: "A clear signature, also a 10–100 KB JPG or JPEG. Sign in dark ink on white paper and crop close to the signature.",
  },
  {
    question: "Is there a UPTET live photo?",
    answer:
      "Yes. Creating the OTR account takes a live photo with your camera, or your phone through “Live QR”. It is used on the admit card; the passport-size photo is uploaded separately.",
  },
  {
    question: "Can a wrong photo get my form rejected?",
    answer:
      "Yes. Para 5.6 rejects applications without a photo of the prescribed size, a clear signature and the accepted declaration.",
  },
  {
    question: "What is the last date for UPTET 2027?",
    answer: "Apply and pay by 23 December 2026; corrections are open until 27 December. The exam is on 26 and 27 February 2027.",
  },
];

export default function UptetPhotoPage() {
  return (
    <ToolPageShell
      tool={tool}
      h1="UPTET Photo and Signature Size 2027"
      schemaDescription={description}
      faqs={faqs}
      content={
        <>
          <h2>Make your UPTET photo and signature</h2>
          <ol>
            <li>Add a recent passport-size photo: plain light background, face and both ears visible.</li>
            <li>Choose Photograph, crop head to shoulders and save the JPG between 10 and 100 KB.</li>
            <li>Repeat with your signature, then with the hand-written declaration myOTR asks for.</li>
          </ol>

          <WhileOpen closes="2026-12-23">
            <h2>UPTET February 2027 dates</h2>
            <p>
              Register in the OTR and apply on upessc.up.gov.in from 24 November to 23 December 2026, with corrections until 27
              December. Practise the camera step with the <Link href="/tools/live-photo-practice">live photo practice</Link>{" "}
              tool first.
            </p>
          </WhileOpen>

          <p>
            Certificates go in as PDF; <Link href="/tools/compress-pdf-to-200kb">compress PDF to 200KB</Link> shrinks a big
            scan. Already registered for a TGT form? Your <Link href="/tools/upessc-photo">UPESSC OTR files</Link> are the same
            ones.
          </p>

          <PrivacyNote>
            <p>Your photo and signature are made in your browser and never uploaded here.</p>
          </PrivacyNote>
        </>
      }
    >
      <div className="space-y-6">
        <RequirementPhotoTool tool="uptet-photo" sets={app.sets} setLabel="UPTET exam" appName="UPTET" />
        <RequirementSummary heading="UPTET Photo and Signature Size at a Glance" app={app} />
      </div>
    </ToolPageShell>
  );
}
