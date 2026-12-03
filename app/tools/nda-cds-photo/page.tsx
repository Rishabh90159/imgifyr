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

const tool = getTool("nda-cds-photo");
const app = APPLICATIONS.upsc;

const description =
  "NDA photo size and CDS photo size for 2027: a colour JPG of 20–200 KB on white, face 75%, a live photo, and a triple signature of 20–100 KB. NDA photo resizer, free.";

export const metadata: Metadata = pageMetadata({
  title: "NDA Photo Size and CDS Photo Size 2027 – Signature Too",
  description,
  path: tool.path,
});

// Regenerated daily so the application dates below drop the day after the window closes.
export const revalidate = 86400;

const faqs: FaqItem[] = [
  {
    question: "What is the NDA photo size in KB?",
    answer:
      "20–200 KB, as a colour JPG named ‘photo’. The face must cover at least 75% of the photo, on a plain white background. No pixel size is set.",
  },
  {
    question: "What is the NDA signature size?",
    answer:
      "Three signatures one below the other, in black ink, in one JPG of 20–100 KB and 350–500 pixels. The tool saves it at 400 × 500.",
  },
  {
    question: "Is the CDS photo size different?",
    answer: "No. NDA and CDS are both applied for through UPSC's Common Application Form, with the same photo and signature rules.",
  },
  {
    question: "Can I wear my NCC or school uniform in the photo?",
    answer: "No. UPSC does not accept photos in uniform, with a dark background, or with dark or coloured glasses.",
  },
  {
    question: "What is the NDA-I 2027 last date?",
    answer: "22 December 2026, 6 pm, on upsconline.nic.in (Notice 03/2027-NDA-I). The exam is on 11 April 2027. For CDS, check its own notice on upsc.gov.in.",
  },
];

export default function NdaCdsPhotoPage() {
  return (
    <ToolPageShell
      tool={tool}
      h1="NDA and CDS Photo and Signature Size"
      schemaDescription={description}
      faqs={faqs}
      content={
        <>
          <h2>Make your NDA or CDS files</h2>
          <ol>
            <li>Photo: civilian clothes, plain white wall, look straight at the camera; crop so your face fills 3/4.</li>
            <li>Signature: sign three times in a column, leave a gap between them, and choose Signature.</li>
            <li>Before applying, try the camera step on the <Link href="/tools/live-photo-practice">live photo practice</Link> page.</li>
          </ol>

          <WhileOpen closes="2026-12-22">
            <h2>NDA &amp; NA (I) 2027</h2>
            <p>
              Apply on upsconline.nic.in by 22 December 2026, 6 pm, for 394 vacancies (370 for men, 24 for women). The written
              exam is on 11 April 2027.
            </p>
          </WhileOpen>

          <p>
            The same files work for every UPSC exam; see the <Link href="/tools/upsc-photo">UPSC photo</Link> page. Going for
            the Air Force through AFCAT instead? Use the <Link href="/tools/afcat-photo">AFCAT photo</Link> tool.
          </p>

          <PrivacyNote>
            <p>Your photo and signature never leave your device.</p>
          </PrivacyNote>
        </>
      }
    >
      <div className="space-y-6">
        <RequirementPhotoTool tool="nda-cds-photo" sets={app.sets} setLabel="UPSC application" appName="NDA / CDS" />
        <RequirementSummary heading="NDA and CDS Photo and Signature Size at a Glance" app={app} />
      </div>
    </ToolPageShell>
  );
}
