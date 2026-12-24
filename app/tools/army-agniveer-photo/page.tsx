import type { Metadata } from "next";
import Link from "next/link";
import { RequirementSummary } from "@/components/requirements/requirement-summary";
import { PrivacyNote, ToolPageShell } from "@/components/tool-page/tool-page-shell";
import { RequirementPhotoTool } from "@/components/tools/requirement-photo-tool";
import { APPLICATIONS } from "@/lib/requirements/applications";
import { pageMetadata } from "@/lib/seo/metadata";
import type { FaqItem } from "@/lib/seo/schema";
import { getTool } from "@/lib/tools/registry";

const tool = getTool("army-agniveer-photo");
const app = APPLICATIONS.armyAgniveer;

const description =
  "Army Agniveer photo size: a recent colour passport-size photo of 5–20 KB and a signature of 5–10 KB for the Join Indian Army form. Free Agniveer photo resizer.";

export const metadata: Metadata = pageMetadata({
  title: "Army Agniveer Photo Size 20 KB & Signature Size 10 KB",
  description,
  path: tool.path,
});

const faqs: FaqItem[] = [
  {
    question: "What is the Army Agniveer photo size?",
    answer:
      "The Indian Army asks for a recent colour passport-size photograph between 5 and 20 KB. No pixel size is fixed; this tool shrinks your photo to about 12 KB.",
  },
  {
    question: "What is the Agniveer signature size?",
    answer: "A scanned signature of 5–10 KB. Sign on plain white paper with a dark pen and crop close around it.",
  },
  {
    question: "Why does my photo keep getting rejected?",
    answer:
      "Usually because the file is over 20 KB; a phone photo is often 2–5 MB. A file under 5 KB is also refused, so don't over-compress it elsewhere.",
  },
  {
    question: "When do I upload these files?",
    answer:
      "Right after the personal details in the Agniveer application on joinindianarmy.nic.in. You must have registered on the site first, through Aadhaar or your Class 10 certificate.",
  },
  {
    question: "Is it the same for Agniveer Vayu?",
    answer: "No. The Air Force asks for a slate photo of 100–200 KB and a thumb impression; use the Agniveer Vayu page for that form.",
  },
];

export default function ArmyAgniveerPhotoPage() {
  return (
    <ToolPageShell
      tool={tool}
      h1="Army Agniveer Photo and Signature Size"
      schemaDescription={description}
      faqs={faqs}
      content={
        <>
          <h2>Two files for the Agniveer form</h2>
          <ol>
            <li>Take a front-facing colour photo in good light, add it with Photograph selected and download the 5–20 KB file.</li>
            <li>Sign on white paper, pick Signature and save the 5–10 KB JPG.</li>
            <li>Keep both ready before you open the application; registration itself uses DigiLocker.</li>
          </ol>

          <p>
            Also applying to the Air Force? Its rules differ; see the{" "}
            <Link href="/tools/agniveer-vayu-photo">Agniveer Vayu photo size</Link>. Need any other exact size? Try the{" "}
            <Link href="/tools/20kb-photo">20 KB photo resizer</Link>.
          </p>

          <PrivacyNote>
            <p>Both files are shrunk right here in your browser; we never receive your photo or signature.</p>
          </PrivacyNote>
        </>
      }
    >
      <div className="space-y-6">
        <RequirementPhotoTool tool="army-agniveer-photo" sets={app.sets} setLabel="Agniveer application" appName="Army Agniveer" />
        <RequirementSummary heading="Army Agniveer Photo and Signature Size at a Glance" app={app} />
      </div>
    </ToolPageShell>
  );
}
