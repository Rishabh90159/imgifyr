import type { Metadata } from "next";
import Link from "next/link";
import { RequirementSummary } from "@/components/requirements/requirement-summary";
import { PrivacyNote, ToolPageShell } from "@/components/tool-page/tool-page-shell";
import { RequirementPhotoTool } from "@/components/tools/requirement-photo-tool";
import { APPLICATIONS } from "@/lib/requirements/applications";
import { pageMetadata } from "@/lib/seo/metadata";
import type { FaqItem } from "@/lib/seo/schema";
import { getTool } from "@/lib/tools/registry";

const tool = getTool("agniveer-vayu-photo");
const app = APPLICATIONS.agniveerVayu;

const description =
  "Agniveer Vayu photo size: a slate photo of 100–200 KB, signature 80–150 KB, left thumb 50–100 KB and parent's signature, all JPG. Free Air Force Agniveer photo resizer.";

export const metadata: Metadata = pageMetadata({
  title: "Agniveer Vayu Photo Size – Slate Photo, Signature & Thumb",
  description,
  path: tool.path,
});

const faqs: FaqItem[] = [
  {
    question: "What is the Agniveer Vayu photo size?",
    answer:
      "A recent passport-size colour photo as a JPG of 100–200 KB. No pixel size is fixed, so the tool keeps your photo sharp and only sets the file size.",
  },
  {
    question: "What is the slate photo for Agniveervayu?",
    answer:
      "You hold a black slate in front of your chest with your name and the date of the photo written in white chalk, in capital letters. It must be in the actual photo, not typed on later.",
  },
  {
    question: "What are the signature and thumb sizes?",
    answer: "Your signature is a JPG of 80–150 KB and the left thumb impression a JPG of 50–100 KB, each on plain white paper.",
  },
  {
    question: "When is a parent's signature needed?",
    answer: "Only if you are under 18 on the day you apply. It is uploaded separately, also as a JPG of 80–150 KB.",
  },
  {
    question: "Is there a live photo too?",
    answer:
      "Yes. A live image is taken with your webcam while you register, and you can submit only if it matches the face in your slate photo.",
  },
];

export default function AgniveerVayuPhotoPage() {
  return (
    <ToolPageShell
      tool={tool}
      h1="Agniveer Vayu Photo Size, Signature and Thumb Impression"
      schemaDescription={description}
      faqs={faqs}
      content={
        <>
          <h2>Using the Agniveer Vayu photo resizer</h2>
          <ol>
            <li>Write your name and today&apos;s date on a black slate in chalk capitals, hold it at your chest and take the photo.</li>
            <li>Add it above with Photograph selected, crop head to slate and download the 100–200 KB JPG.</li>
            <li>Repeat for Signature, Left thumb impression and, if you are under 18, Parent&apos;s signature.</li>
          </ol>

          <p>
            Applying to the Army instead? See the <Link href="/tools/army-agniveer-photo">Army Agniveer photo size</Link>; for
            officer entry, the <Link href="/tools/afcat-photo">AFCAT photo and signature size</Link>.
          </p>

          <PrivacyNote>
            <p>Your slate photo, signatures and thumb impression stay on your device; this page never uploads them.</p>
          </PrivacyNote>
        </>
      }
    >
      <div className="space-y-6">
        <RequirementPhotoTool tool="agniveer-vayu-photo" sets={app.sets} setLabel="Agniveervayu registration" appName="Agniveervayu" />
        <RequirementSummary heading="Agniveer Vayu Photo and Signature Size at a Glance" app={app} />
      </div>
    </ToolPageShell>
  );
}
