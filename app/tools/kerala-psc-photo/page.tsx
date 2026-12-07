import type { Metadata } from "next";
import Link from "next/link";
import { RequirementSummary } from "@/components/requirements/requirement-summary";
import { PrivacyNote, ToolPageShell } from "@/components/tool-page/tool-page-shell";
import { NameDateTool } from "@/components/tools/name-date-tool";
import { RequirementPhotoTool } from "@/components/tools/requirement-photo-tool";
import { APPLICATIONS } from "@/lib/requirements/applications";
import { pageMetadata } from "@/lib/seo/metadata";
import type { FaqItem } from "@/lib/seo/schema";
import { getTool } from "@/lib/tools/registry";

const tool = getTool("kerala-psc-photo");
const app = APPLICATIONS.keralaPsc;
// The photo needs a printed name and date, which the name-and-date tool above makes; this tool makes the signature.
const signatureSets = app.sets.map(({ photo: _photo, ...set }) => set);

const description =
  "Kerala PSC photo size: 150 × 200 px, under 30 KB, with your name and the photo date at the bottom, plus the 150 × 100 px signature. A free Kerala PSC photo editor.";

export const metadata: Metadata = pageMetadata({
  title: "Kerala PSC Photo Size with Name and Date – Photo Editor",
  description,
  path: tool.path,
});

const faqs: FaqItem[] = [
  {
    question: "What is the Kerala PSC photo size?",
    answer: "150 pixels wide × 200 pixels high, as a JPG of at most 30 KB, with your name and the date the photo was taken at the bottom.",
  },
  {
    question: "How do I add name and date on a Kerala PSC photo?",
    answer:
      "Add your photo to the first tool, type your name as in your profile and pick the photo date. It prints both on a white strip at the bottom and saves 150 × 200 under 30 KB.",
  },
  {
    question: "What is the Kerala PSC signature size?",
    answer: "150 pixels wide × 100 pixels high and at most 30 KB. Sign in dark ink on white paper and make it with the signature tool on this page.",
  },
  {
    question: "How long is a Kerala PSC photo valid?",
    answer: "10 years from the date it was taken, which is why the date must be printed on it. Upload a new photo before then.",
  },
  {
    question: "Can I upload a photo with a cap or a coloured background?",
    answer: "No. Use a white or light background; caps (except religious headwear), goggles and side-on photos are not accepted.",
  },
];

export default function KeralaPscPhotoPage() {
  return (
    <ToolPageShell
      tool={tool}
      h1="Kerala PSC Photo with Name and Date, and Signature"
      schemaDescription={description}
      faqs={faqs}
      content={
        <>
          <h2>Make your Kerala PSC photo and signature</h2>
          <ol>
            <li>Photo: add it to the first tool, type your name and the photo date, then save the 150 × 200 JPG.</li>
            <li>Signature: photograph your signature on white paper and add it to the signature tool.</li>
            <li>Upload both in your One Time Registration profile on thulasi.psc.kerala.gov.in.</li>
          </ol>

          <h2>Fix the photo first if needed</h2>
          <p>
            A busy or dark background? Make it white with the <Link href="/tools/white-background-photo">white background
            photo</Link> tool, then add the name and date. For a name and date on other forms, use{" "}
            <Link href="/tools/add-name-and-date-on-photo">add name and date on photo</Link> with a custom size.
          </p>

          <PrivacyNote>
            <p>Your photo and signature are made in your browser and never uploaded here.</p>
          </PrivacyNote>
        </>
      }
    >
      <div className="space-y-8">
        <section aria-labelledby="kerala-photo-heading" className="space-y-3">
          <h2 id="kerala-photo-heading" className="text-lg font-semibold text-ink">
            1. Photo with name and date
          </h2>
          <NameDateTool tool="kerala-psc-photo" />
        </section>
        <section aria-labelledby="kerala-signature-heading" className="space-y-3">
          <h2 id="kerala-signature-heading" className="text-lg font-semibold text-ink">
            2. Signature (150 × 100)
          </h2>
          <RequirementPhotoTool tool="kerala-psc-photo" sets={signatureSets} setLabel="Kerala PSC" appName="Kerala PSC" />
        </section>
        <RequirementSummary heading="Kerala PSC Photo and Signature Size at a Glance" app={app} />
      </div>
    </ToolPageShell>
  );
}
