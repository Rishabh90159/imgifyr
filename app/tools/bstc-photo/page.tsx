import type { Metadata } from "next";
import Link from "next/link";
import { RequirementSummary } from "@/components/requirements/requirement-summary";
import { PrivacyNote, ToolPageShell } from "@/components/tool-page/tool-page-shell";
import { RequirementPhotoTool } from "@/components/tools/requirement-photo-tool";
import { APPLICATIONS } from "@/lib/requirements/applications";
import { pageMetadata } from "@/lib/seo/metadata";
import type { FaqItem } from "@/lib/seo/schema";
import { getTool } from "@/lib/tools/registry";

const tool = getTool("bstc-photo");
const app = APPLICATIONS.bstc;

const description =
  "BSTC photo size for the Rajasthan Pre D.El.Ed form: colour photo, thumb mark and signature, each a JPG/JPEG of no more than 100 KB. BSTC photo resizer, free.";

export const metadata: Metadata = pageMetadata({
  title: "BSTC Photo Size – Pre D.El.Ed Signature & Thumb, 100 KB JPG",
  description,
  path: tool.path,
});

const faqs: FaqItem[] = [
  {
    question: "What is the BSTC photo size?",
    answer: "VMOU's Pre D.El.Ed guidelines want your latest passport-size colour photo as a JPG/JPEG file of 100 KB or less. Pixels aren't fixed.",
  },
  {
    question: "How big can the BSTC signature be?",
    answer: "Up to 100 KB, JPG/JPEG, scanned on its own. A short, dark signature on blank paper keeps it clear when it's shrunk.",
  },
  {
    question: "Is a thumb mark needed for Pre D.El.Ed?",
    answer: "Yes, a third file: your thumb mark (अंगूठा निशानी), again JPG/JPEG at no more than 100 KB.",
  },
  {
    question: "Are BSTC and PTET files the same?",
    answer:
      "VMOU uses the same three-file rule for both: photo, thumb mark and signature, each 100 KB at most. Keep the files; the PTET page makes the same set.",
  },
  {
    question: "Who conducts Pre D.El.Ed?",
    answer: "Vardhman Mahaveer Open University (VMOU), Kota ran the 2026 exam and published these guidelines on its Pre D.El.Ed portal.",
  },
];

export default function BstcPhotoPage() {
  return (
    <ToolPageShell
      tool={tool}
      h1="BSTC (Pre D.El.Ed) Photo, Signature and Thumb Size"
      schemaDescription={description}
      faqs={faqs}
      content={
        <>
          <h2>Three files for the Pre D.El.Ed form</h2>
          <ol>
            <li>Start with your newest colour passport photo; a clean, even background works best.</li>
            <li>Leave Photograph selected, set the crop and download it: the file stays within 100 KB.</li>
            <li>Now pick Signature and then Thumb impression for the two remaining scans.</li>
          </ol>

          <p>
            Also applying for B.Ed? The <Link href="/tools/ptet-photo">PTET photo tool</Link> follows the same VMOU limits.
          </p>

          <PrivacyNote>
            <p>No upload happens: the photo, thumb mark and signature are resized right on this device.</p>
          </PrivacyNote>
        </>
      }
    >
      <div className="space-y-6">
        <RequirementPhotoTool tool="bstc-photo" sets={app.sets} setLabel="Pre D.El.Ed" appName="BSTC" />
        <RequirementSummary heading="BSTC Photo and Signature Size at a Glance" app={app} />
      </div>
    </ToolPageShell>
  );
}
