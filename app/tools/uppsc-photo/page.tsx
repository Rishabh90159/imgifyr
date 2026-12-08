import type { Metadata } from "next";
import Link from "next/link";
import { RequirementSummary } from "@/components/requirements/requirement-summary";
import { PrivacyNote, ToolPageShell } from "@/components/tool-page/tool-page-shell";
import { RequirementPhotoTool } from "@/components/tools/requirement-photo-tool";
import { APPLICATIONS } from "@/lib/requirements/applications";
import { pageMetadata } from "@/lib/seo/metadata";
import type { FaqItem } from "@/lib/seo/schema";
import { getTool } from "@/lib/tools/registry";

const tool = getTool("uppsc-photo");
const app = APPLICATIONS.uppsc;

const description =
  "UPPSC photo and signature size for the OTR: photo 5 × 6 cm under 50 KB, signature 6 × 3 cm under 30 KB, both 200 DPI. Free UPPSC photo resizer, no upload.";

export const metadata: Metadata = pageMetadata({
  title: "UPPSC Photo Size and Signature Size – OTR Photo Resizer",
  description,
  path: tool.path,
});

const faqs: FaqItem[] = [
  {
    question: "What is the UPPSC photo size?",
    answer:
      "5 cm wide × 6 cm high at 200 DPI, in true colour, less than 50 KB. UPPSC gives no pixel size; at 200 DPI that is 394 × 472 pixels, which the tool saves.",
  },
  {
    question: "What is the UPPSC signature size?",
    answer: "6 cm wide × 3 cm high at 200 DPI, less than 30 KB: 472 × 236 pixels. Sign in full, not in capital letters and not with initials.",
  },
  {
    question: "Is it the same for UPPSC PCS, RO/ARO and lecturer forms?",
    answer: "Yes. All UPPSC advertisements use your One Time Registration, so the same photo and signature files work for each.",
  },
  {
    question: "Why must my signature match?",
    answer: "It is printed on your hall ticket. If the signature on your answer script doesn't match it, UPPSC disqualifies the candidate.",
  },
  {
    question: "Is UPPSC the same as UPSSSC or UPESSC?",
    answer: "No. Each Uttar Pradesh commission has its own registration and limits; see the UPSSSC and UPESSC pages for theirs.",
  },
];

export default function UppscPhotoPage() {
  return (
    <ToolPageShell
      tool={tool}
      h1="UPPSC Photo Size and Signature Size (OTR)"
      schemaDescription={description}
      faqs={faqs}
      content={
        <>
          <h2>Make your UPPSC photo and signature</h2>
          <ol>
            <li>Add a recent colour photo, crop head to shoulders, and save the 5 × 6 cm file under 50 KB.</li>
            <li>Sign in full on white paper, photograph it straight on, choose Signature and save the 6 × 3 cm file.</li>
            <li>Upload both in your OTR profile at otr.pariksha.nic.in.</li>
          </ol>

          <h2>Three UP commissions, three sets of rules</h2>
          <p>
            UPPSC is not UPSSSC or UPESSC. For Group C forms use the <Link href="/tools/upsssc-photo">UPSSSC photo</Link> page; for
            teacher posts, the <Link href="/tools/upessc-photo">UPESSC</Link> or <Link href="/tools/uptet-photo">UPTET</Link>{" "}
            pages. Need another centimetre size? Try <Link href="/tools/resize-image-in-cm">resize image in cm</Link>.
          </p>

          <PrivacyNote>
            <p>Your photo and signature are resized in your browser and never uploaded here.</p>
          </PrivacyNote>
        </>
      }
    >
      <div className="space-y-6">
        <RequirementPhotoTool tool="uppsc-photo" sets={app.sets} setLabel="UPPSC" appName="UPPSC" />
        <RequirementSummary heading="UPPSC Photo and Signature Size at a Glance" app={app} />
      </div>
    </ToolPageShell>
  );
}
