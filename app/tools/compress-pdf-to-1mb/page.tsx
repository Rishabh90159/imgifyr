import type { Metadata } from "next";
import Link from "next/link";
import { CompressPdfTool } from "@/components/documents/compress-pdf-tool";
import { PrivacyNote, ToolPageShell } from "@/components/tool-page/tool-page-shell";
import { pageMetadata } from "@/lib/seo/metadata";
import type { FaqItem } from "@/lib/seo/schema";
import { getTool } from "@/lib/tools/registry";

const tool = getTool("compress-pdf-to-1mb");

const description =
  "Compress PDF to 1MB free for visa, bank and job portals or email: reduce a large PDF below 1 MB with this 1 MB PDF converter, in your browser, no upload.";

export const metadata: Metadata = pageMetadata({
  title: "Compress PDF to 1MB Free – 1 MB PDF Converter, Below 1 MB",
  description,
  path: tool.path,
});

const faqs: FaqItem[] = [
  {
    question: "How do I compress a PDF file below 1MB?",
    answer: "Add the file here with 1 MB selected and press Compress. Save it once the result shows a size below 1 MB.",
  },
  {
    question: "How do I compress a PDF to less than 1 MB?",
    answer: "Use this PDF to 1 MB converter, a PDF size reducer with the target already set to 1 MB: the file comes back under 1 MB, ready for any portal that caps uploads there.",
  },
  {
    question: "Is 1 MB 1,000 KB or 1,024 KB?",
    answer: "This tool counts 1 MB as 1,024 KB, as most upload forms do. If a portal still refuses the file, set a custom target of 950 KB.",
  },
  {
    question: "My phone scan is 8 MB. Can it reach 1 MB?",
    answer:
      "Usually, yes. Phone scans are large photos, and saving each page as a well-compressed JPG removes most of that size while keeping it readable.",
  },
  {
    question: "Can I compress a PDF to 1MB for email?",
    answer: "Yes. A 1 MB PDF attaches easily to any email service and opens quickly on phones.",
  },
  {
    question: "Does my file leave my computer?",
    answer: "No. It's compressed by your browser on your own device; nothing is sent to us.",
  },
];

export default function CompressPdfTo1mbPage() {
  return (
    <ToolPageShell
      tool={tool}
      h1="Compress PDF to 1MB"
      intro={<p>Turn a large PDF, such as a phone scan or a photo-heavy file, into one under 1 MB for portals and email.</p>}
      schemaDescription={description}
      faqs={faqs}
      content={
        <>
          <h2>Steps to compress or resize a PDF to 1MB</h2>
          <ol>
            <li>Open the PDF; the 1 MB target is preselected.</li>
            <li>
              Tap <strong>Compress</strong>: re-saving is tried first, page images only if needed.
            </li>
            <li>Download the file once it shows under 1 MB.</li>
          </ol>

          <h2>1 MB PDF converter for visa, bank and job portals</h2>
          <p>
            When a portal allows 1 MB per document, that is usually plenty for bank statements, passport copies and
            multi-page forms. Have photos instead of a PDF? Combine them with <Link href="/tools/photo-to-pdf">photo to PDF</Link>. For a
            stricter limit, use <Link href="/tools/compress-pdf-to-500kb">compress PDF to 500KB</Link> or the{" "}
            <Link href="/tools/compress-pdf">PDF compressor</Link> with your own size.
          </p>

          <PrivacyNote>
            <p>The PDF is compressed locally and never uploaded.</p>
          </PrivacyNote>
        </>
      }
    >
      <CompressPdfTool tool="compress-pdf-to-1mb" defaultKB={1024} />
    </ToolPageShell>
  );
}
