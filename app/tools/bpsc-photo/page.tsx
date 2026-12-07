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

const tool = getTool("bpsc-photo");
const app = APPLICATIONS.bpsc;

const description =
  "BPSC photo and signature size for the OTR: a live webcam photo, plus English and Hindi signatures up to 20 KB, 150–220 px wide and 250–320 px high. Free resizer.";

export const metadata: Metadata = pageMetadata({
  title: "BPSC Photo and Signature Size – OTR, Hindi & English Sign",
  description,
  path: tool.path,
});

// Regenerated daily so the application dates below drop the day after the window closes.
export const revalidate = 86400;

const faqs: FaqItem[] = [
  {
    question: "What is the BPSC photo size?",
    answer:
      "There is no photo file. In One Time Registration Step 6 your photo is taken live with a web camera, so sit facing the camera in good light.",
  },
  {
    question: "What is the BPSC signature size in KB?",
    answer: "At most 20 KB, with a width of 150–220 pixels and a height of 250–320 pixels. The tool saves 200 × 300, inside both ranges.",
  },
  {
    question: "Why two signatures?",
    answer: "BPSC asks for one signature in English and one in Hindi. Make each file separately with the tool above.",
  },
  {
    question: "Do I register again for every BPSC exam?",
    answer: "No. The OTR on bpsconline.bihar.gov.in is valid for all future BPSC advertisements; if you already have one, just apply.",
  },
  {
    question: "What is the BPSC AEDO last date?",
    answer: "Apply online from 1 to 31 December 2026 and pay the fee by 30 December 2026 (Advt. 16/2026, 935 posts).",
  },
];

export default function BpscPhotoPage() {
  return (
    <ToolPageShell
      tool={tool}
      h1="BPSC Photo Size and Signature Size (OTR)"
      schemaDescription={description}
      faqs={faqs}
      content={
        <>
          <h2>Make your two BPSC signatures</h2>
          <ol>
            <li>Sign in English on white paper with a dark pen; sign in Hindi on another sheet.</li>
            <li>Photograph each one straight on and add it above.</li>
            <li>Fit the crop box around the signature and save; repeat for the second one.</li>
          </ol>

          <WhileOpen closes="2026-12-31">
            <h2>BPSC AEDO 2026</h2>
            <p>
              Assistant Education Development Officer, 935 posts, open to graduates: apply from 1 to 31 December 2026. Try the
              webcam step first on the <Link href="/tools/live-photo-practice">live photo practice</Link> page.
            </p>
          </WhileOpen>

          <p>
            Prefer to sign on screen? Draw it with the <Link href="/tools/signature-maker">signature maker</Link>, then resize it
            here.
          </p>

          <PrivacyNote>
            <p>Your signatures are prepared in your browser and never uploaded here.</p>
          </PrivacyNote>
        </>
      }
    >
      <div className="space-y-6">
        <RequirementPhotoTool tool="bpsc-photo" sets={app.sets} setLabel="BPSC" appName="BPSC" />
        <RequirementSummary heading="BPSC Photo and Signature Size at a Glance" app={app} />
      </div>
    </ToolPageShell>
  );
}
