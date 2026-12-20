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

const tool = getTool("up-police-photo");
const app = APPLICATIONS.upPolice;

const description =
  "UP Police Constable, SI and ASI 2026 forms take a live photo and a 30–50 KB JPG signature, 140 × 60 px or 50 × 20 mm, in black pen. Make the signature file here, free.";

// Regenerated daily so the application dates below drop the day after the window closes.
export const revalidate = 86400;

export const metadata: Metadata = pageMetadata({
  title: "UP Police Photo & Signature Size 2026 – Constable, SI, ASI",
  description,
  path: tool.path,
});

const faqs: FaqItem[] = [
  {
    question: "What is the UP Police photo size?",
    answer:
      "There is no photo file to upload: the form takes a live photo with your webcam or phone camera. No cap, nothing covering the face, no uniform, and no glare on glasses.",
  },
  {
    question: "What is the UP Police signature size?",
    answer: "A JPG/JPEG of 30–50 KB, sized 50 mm × 20 mm or 140 × 60 pixels, signed in black pen on white paper.",
  },
  {
    question: "Why is a 140 × 60 signature hard to get to 30 KB?",
    answer:
      "A 140 × 60 image is tiny and compresses to a few KB. The tool keeps it at exactly 140 × 60 and fills the file to about 40 KB, the middle of the 30–50 KB range, with bytes image viewers ignore.",
  },
  {
    question: "Is it the same for UP Police SI and ASI 2026?",
    answer: "Yes. The SI 2026 and the SI (Confidential) / ASI (Clerk, Accounts) 2026 notices use the same live photo rules and 30–50 KB, 140 × 60 signature as Constable 2026.",
  },
  {
    question: "Can I sign in capital letters?",
    answer: "No. The board asks for running (joined) letters, not block letters.",
  },
  {
    question: "Can I wear a uniform in the live photo?",
    answer:
      "No. A photo in any uniform isn't accepted, and no uniform may be worn at any stage of the recruitment, including the written exam.",
  },
];

export default function UpPolicePhotoPage() {
  return (
    <ToolPageShell
      tool={tool}
      h1="UP Police Photo Size and Signature Size (Constable, SI and ASI 2026)"
      schemaDescription={description}
      faqs={faqs}
      content={
        <>
          <h2>Make your UP Police signature</h2>
          <ol>
            <li>Draw a 50 mm × 20 mm box on white paper and sign inside it with a black pen, in joined letters.</li>
            <li>Photograph it straight on, add it above and fit the crop box around the signature.</li>
            <li>Create the file: it comes out at 140 × 60 and about 40 KB, inside the 30–50 KB range.</li>
          </ol>
          <p>
            Just need an exact 140 × 60 file for another form? Use the{" "}
            <Link href="/tools/140x60-signature">140 × 60 signature resizer</Link>.
          </p>

          <WhileOpen closes="2027-01-10">
            <h2>UP Police 2026 dates</h2>
            <p>
              Constable 2026 (2,954 posts): apply from 11 December 2026 to 10 January 2027. Sub Inspector 2026 (1,668 posts):
              5 December 2026 to 4 January 2027. Register on the board&apos;s OTR first.
            </p>
          </WhileOpen>

          <WhileOpen closes="2027-01-17">
            <h2>UP Police SI (Confidential) and ASI 2026 dates</h2>
            <p>
              SI (Confidential), ASI (Clerk) and ASI (Accounts) 2026 (151 posts): apply and pay the fee from 18 December 2026 to
              17 January 2027, after OTR.
            </p>
          </WhileOpen>

          <h2>Before the live photo</h2>
          <p>
            Sit in even light facing the camera, without cap, mask or uniform, with your hair off your face. Tilt your glasses
            slightly if they reflect the light.
          </p>

          <PrivacyNote>
            <p>Your signature is processed in your browser and never uploaded here.</p>
          </PrivacyNote>
        </>
      }
    >
      <div className="space-y-6">
        <RequirementPhotoTool tool="up-police-photo" sets={app.sets} setLabel="UP Police recruitment" appName="UP Police" />
        <RequirementSummary heading="UP Police Signature Size and Photo Rules at a Glance" app={app} />
      </div>
    </ToolPageShell>
  );
}
