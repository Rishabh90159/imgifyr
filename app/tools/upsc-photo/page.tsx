import type { Metadata } from "next";
import Link from "next/link";
import { RequirementSummary } from "@/components/requirements/requirement-summary";
import { PrivacyNote, ToolPageShell } from "@/components/tool-page/tool-page-shell";
import { RequirementPhotoTool } from "@/components/tools/requirement-photo-tool";
import { APPLICATIONS } from "@/lib/requirements/applications";
import { pageMetadata } from "@/lib/seo/metadata";
import type { FaqItem } from "@/lib/seo/schema";
import { getTool } from "@/lib/tools/registry";

const tool = getTool("upsc-photo");
const app = APPLICATIONS.upsc;

const description =
  "UPSC photo size: a colour JPG of 20–200 KB with the face filling 75% on a white background, plus a triple signature of 20–100 KB and 350–500 px. UPSC photo resizer.";

export const metadata: Metadata = pageMetadata({
  title: "UPSC Photo Size and Triple Signature – UPSC Photo Resizer",
  description,
  path: tool.path,
});

const faqs: FaqItem[] = [
  {
    question: "What is the UPSC photo size?",
    answer:
      "A recent colour JPG of 20–200 KB named ‘photo’, with your face covering at least 75% of it on a plain white background. UPSC gives no pixel size for the photo.",
  },
  {
    question: "What is the UPSC triple signature?",
    answer:
      "Sign three times, one below the other, in black ink on white paper, and upload one JPG of all three: 20–100 KB and 350–500 pixels.",
  },
  {
    question: "Do I also need a live photo?",
    answer:
      "Yes. The Common Application Form makes you capture a live photo with your camera or phone, and it is matched with the uploaded photo.",
  },
  {
    question: "Is it the same for NDA, CDS and Civil Services?",
    answer: "Yes. Every UPSC exam uses the same Common Application Form and the same photo and signature rules.",
  },
  {
    question: "What happens if the photo or signature is wrong?",
    answer:
      "Signature files outside the limits are rejected, a photo that doesn't match the live photo stops the application, and an incorrect photo or signature can lead to disciplinary action.",
  },
];

export default function UpscPhotoPage() {
  return (
    <ToolPageShell
      tool={tool}
      h1="UPSC Photo Size and Triple Signature"
      schemaDescription={description}
      faqs={faqs}
      content={
        <>
          <h2>Make your UPSC photo and signature</h2>
          <ol>
            <li>Use a recent colour photo on a plain white background and crop so your face fills about 3/4 of it.</li>
            <li>Sign three times in a column on white paper, photograph it straight on and choose Signature.</li>
            <li>Create each file and check the list: the photo 20–200 KB, the signature 20–100 KB at 400 × 500 px.</li>
          </ol>

          <h2>Common reasons UPSC rejects files</h2>
          <ul>
            <li>The face is too small in the photo, turned, or the ears are hidden.</li>
            <li>Only one signature, or three side by side instead of one below the other.</li>
            <li>An old photo that doesn&apos;t match the live photo taken in the form.</li>
          </ul>
          <p>
            Applying for NDA or CDS? See the <Link href="/tools/nda-cds-photo">NDA and CDS photo</Link> page. To change a
            background to white, use the <Link href="/tools/white-background-photo">white background tool</Link>. Category,
            disability and other certificates in the form are PDFs of 50–300 KB; <Link href="/tools/compress-pdf-to-300kb">compress PDF to 300KB</Link>{" "}
            if one is larger.
          </p>

          <PrivacyNote>
            <p>The UPSC photo resize happens in your browser: your photo and signature are never uploaded here.</p>
          </PrivacyNote>
        </>
      }
    >
      <div className="space-y-6">
        <RequirementPhotoTool tool="upsc-photo" sets={app.sets} setLabel="UPSC application" appName="UPSC" />
        <RequirementSummary heading="UPSC Photo and Signature Size at a Glance" app={app} />
      </div>
    </ToolPageShell>
  );
}
